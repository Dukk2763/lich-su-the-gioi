import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  deletePgTableRow,
  fetchPgRowDetail,
  fetchPgStatus,
  fetchPgTableRows,
  PgDatabaseStatus,
  PgPaginatedTableResponse,
  PgTableMeta,
  triggerPgReseed,
  upsertPgTableRow,
} from '../utils/pgClient';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  Eye,
  Layers,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Server,
  ShieldCheck,
  Trash2,
  X,
  Zap,
} from 'lucide-react';

interface PostgresDatabaseViewProps {
  onNavigatePath?: (path: string) => void;
}

function buildAppDeepLinkForRow(
  tableId: string,
  row: Record<string, any>
): string | null {
  const id = String(row?.id || '');
  if (!id) return null;
  switch (tableId) {
    case 'wars':
      return `/chien-tranh/${id}`;
    case 'war_battles': {
      const warId = row.war_id || id.split('::')[0];
      const bIdx = row.battle_index ?? 0;
      return warId ? `/chien-tranh/${warId}?tran=${bIdx}` : null;
    }
    case 'commanders':
      return `/danh-tuong/${id}`;
    case 'famous_armies':
      return `/doi-quan-huyen-thoai/${id}`;
    case 'military_treatises':
    case 'battle_formations':
      return `/binh-phap-tran-do/${id}`;
    case 'countries':
      return `/quoc-gia/${id}`;
    case 'country_rulers': {
      const cId = row.country_id || id.split('::')[0];
      const mIdx = row.milestone_idx ?? 0;
      const dIdx =
        row.dynasty_idx !== undefined && Number(row.dynasty_idx) >= 0
          ? row.dynasty_idx
          : 'plain';
      const rIdx = row.ruler_idx ?? 0;
      return cId
        ? `/quoc-gia/${cId}?moc=${mIdx}&trieu=${dIdx}&vua=${rIdx}`
        : null;
    }
    case 'genealogy_trees':
      return `/pha-he-ke-vi/${id}${
        row.country_iso ? `?quoc-gia=${row.country_iso}` : ''
      }`;
    case 'genealogy_nodes': {
      const treeId = row.tree_id || id.split('::')[0];
      const nodeId = row.node_id || id.split('::')[1];
      const iso = row.country_iso ? `quoc-gia=${row.country_iso}&` : '';
      return treeId && nodeId
        ? `/pha-he-ke-vi/${treeId}?${iso}nhan-vat=${nodeId}`
        : null;
    }
    case 'tactical_scenarios':
      return `/sa-ban-tran-danh/${id}`;
    case 'historical_capitals':
      return `/co-do-lich-su/${id}`;
    case 'weapons_doctrines':
      return `/vu-khi-chien-thuat/${id}`;
    case 'historical_empires':
      return `/atlas-de-che/${id}`;
    case 'trade_routes':
      return `/giao-thuong-tham-hiem/${id}`;
    case 'historical_eras':
      return `/ky-nguyen/${id}`;
    case 'world_wonders':
      return `/ky-quan/${id}`;
    case 'human_achievements':
      return `/thanh-tuu/${id}`;
    case 'architectural_wonders':
      return `/kien-truc/${id}`;
    case 'cultural_milestones':
      return `/van-hoa/${id}`;
    case 'religions':
      return `/ton-giao/${id}`;
    case 'historical_treaties':
      return `/hiep-uoc-lich-su/${id}`;
    case 'historical_cataclysms':
      return `/dai-dich-khi-hau/${id}`;
    case 'economic_milestones':
      return `/kinh-te-tien-te/${id}`;
    case 'immortal_documents':
      return `/van-kien-lich-su/${id}`;
    case 'literature_works':
      return `/van-hoc-kinh-dien/${id}`;
    case 'literature_chapters': {
      const workId = row.work_id || id.split('::')[0];
      const chNo = row.chapter_no || id.split('::')[1] || 1;
      return workId ? `/van-hoc-kinh-dien/${workId}/chuong/${chNo}` : null;
    }
    case 'curated_journeys':
      return `/hanh-trinh-lich-su/${id}`;
    case 'espionage_stratagems':
      return `/tinh-bao-muu-luoc/${id}`;
    case 'historical_lexicon':
      return `/tu-dien-lich-su/${id}`;
    default:
      return null;
  }
}

export const PostgresDatabaseView: React.FC<PostgresDatabaseViewProps> = ({
  onNavigatePath,
}) => {
  const [status, setStatus] = useState<PgDatabaseStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [selectedTableId, setSelectedTableId] = useState<string>('wars');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [filterVal, setFilterVal] = useState<string>('ALL');
  const [page, setPage] = useState<number>(1);
  const [tableData, setTableData] = useState<PgPaginatedTableResponse | null>(
    null
  );
  const [loadingRows, setLoadingRows] = useState(false);
  const [reseeding, setReseeding] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Row Inspector & JSON Editor Modal
  const [inspectingRow, setInspectingRow] = useState<Record<string, any> | null>(
    null
  );
  const [isNewRowMode, setIsNewRowMode] = useState(false);
  const [jsonDraft, setJsonDraft] = useState<string>('');
  const [savingRow, setSavingRow] = useState(false);
  const [rowError, setRowError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3800);
  };

  const loadStatus = useCallback(async () => {
    setLoadingStatus(true);
    const st = await fetchPgStatus();
    setStatus(st);
    setLoadingStatus(false);
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 220);
    return () => window.clearTimeout(t);
  }, [searchQuery]);

  const loadRows = useCallback(async () => {
    if (!status?.connected) return;
    setLoadingRows(true);
    try {
      const res = await fetchPgTableRows(selectedTableId, {
        page,
        limit: 20,
        q: debouncedQuery,
        filter: filterVal,
      });
      setTableData(res);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi tải bảng');
    } finally {
      setLoadingRows(false);
    }
  }, [status?.connected, selectedTableId, page, debouncedQuery, filterVal]);

  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const groupedTables = useMemo(() => {
    const groups = new Map<string, PgTableMeta[]>();
    for (const tb of status?.tables || []) {
      const list = groups.get(tb.group) || [];
      list.push(tb);
      groups.set(tb.group, list);
    }
    return Array.from(groups.entries());
  }, [status?.tables]);

  const activeTableMeta = useMemo(
    () => status?.tables?.find((t) => t.id === selectedTableId) || null,
    [status?.tables, selectedTableId]
  );

  const handleSelectTable = (tableId: string) => {
    setSelectedTableId(tableId);
    setPage(1);
    setFilterVal('ALL');
    setSearchQuery('');
    setDebouncedQuery('');
  };

  const handleOpenInspectRow = async (rowId: string) => {
    setRowError(null);
    setIsNewRowMode(false);
    try {
      const full = await fetchPgRowDetail(selectedTableId, rowId);
      setInspectingRow(full);
      setJsonDraft(JSON.stringify(full, null, 2));
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Không tải được chi tiết dòng');
    }
  };

  const handleOpenNewRow = () => {
    if (!activeTableMeta) return;
    const template: Record<string, any> = { id: `${selectedTableId}-new-1` };
    activeTableMeta.listColumns.forEach((col) => {
      if (col !== 'id') template[col] = '';
    });
    activeTableMeta.jsonColumns.forEach((jc) => {
      template[jc] = [];
    });
    setIsNewRowMode(true);
    setRowError(null);
    setInspectingRow(template);
    setJsonDraft(JSON.stringify(template, null, 2));
  };

  const handleSaveRow = async () => {
    setRowError(null);
    let parsed: Record<string, any>;
    try {
      parsed = JSON.parse(jsonDraft);
    } catch {
      setRowError('Định dạng JSON không hợp lệ. Vui lòng kiểm tra dấu phẩy và ngoặc kép.');
      return;
    }
    setSavingRow(true);
    try {
      await upsertPgTableRow(selectedTableId, parsed);
      setInspectingRow(null);
      showToast(
        `Đã lưu bản ghi "${parsed.id}" vào database ${status?.database || 'world_history'} (${status?.schema || 'public'}.${selectedTableId})`
      );
      await Promise.all([loadStatus(), loadRows()]);
    } catch (err) {
      setRowError(err instanceof Error ? err.message : 'Lỗi lưu vào PostgreSQL');
    } finally {
      setSavingRow(false);
    }
  };

  const handleDeleteRow = async (rowId: string) => {
    if (
      !window.confirm(
        `Xác nhận xóa bản ghi "${rowId}" khỏi database PostgreSQL ${status?.database || 'world_history'} (${status?.schema || 'public'}.${selectedTableId})?`
      )
    ) {
      return;
    }
    try {
      await deletePgTableRow(selectedTableId, rowId);
      setInspectingRow(null);
      showToast(
        `Đã xóa "${rowId}" khỏi ${status?.database || 'world_history'} (${status?.schema || 'public'}.${selectedTableId})`
      );
      await Promise.all([loadStatus(), loadRows()]);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi xóa bản ghi');
    }
  };

  const handleReseedAll = async () => {
    setReseeding(true);
    try {
      const res = await triggerPgReseed();
      setStatus(res.status);
      await loadRows();
      showToast(
        `Đồng bộ hoàn tất ${res.status.totalRows?.toLocaleString('vi-VN')} bản ghi vào database "${res.status.database || 'world_history'}"!`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Lỗi đồng bộ PostgreSQL');
    } finally {
      setReseeding(false);
    }
  };

  const totalPages = tableData
    ? Math.max(1, Math.ceil(tableData.total / tableData.limit))
    : 1;

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[80] rounded-2xl border border-emerald-400/50 bg-slate-950/95 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-200 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Hero PostgreSQL & Dedicated Database Header */}
      <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-[#0e2022] via-[#0e1526] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Database className="w-3.5 h-3.5" />
              <span>
                Quản Trị Cơ Sở Dữ Liệu PostgreSQL • Database Độc Lập: {status?.database || 'world_history'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Trung Tâm Cơ Sở Dữ Liệu PostgreSQL & Bộ Đệm Redis (CHRONOS & STRATEGOS)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Vận hành trên cụm máy chủ PostgreSQL cục bộ (<code className="text-amber-300">127.0.0.1:55432</code>) tương tự dự án{' '}
              <strong className="text-amber-300">Lịch sử áo bóng đá (database: footballheritage)</strong> nhưng được khởi tạo thành một{' '}
              <strong className="text-emerald-300">Database hoàn toàn riêng biệt</strong> mang tên{' '}
              <code className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold">
                world_history
              </code>{' '}
              (schema chuẩn <code className="text-sky-300">{status?.schema || 'public'}</code>). Toàn bộ 100% dữ liệu bách khoa được chuẩn hóa thành{' '}
              <strong className="text-white">{status?.totalTables || 29} bảng quan hệ & JSONB</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={loadStatus}
              disabled={loadingStatus}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingStatus ? 'animate-spin' : ''}`}
              />
              Làm mới trạng thái
            </button>
            <button
              type="button"
              onClick={handleReseedAll}
              disabled={reseeding}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-lg transition"
            >
              {reseeding ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Zap className="w-3.5 h-3.5" />
              )}
              {reseeding
                ? 'Đang nạp 29 bảng PostgreSQL...'
                : 'Đồng bộ / Seed lại toàn bộ CSDL'}
            </button>
          </div>
        </div>

        {/* Live Telemetry Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
            <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              Máy chủ PostgreSQL
            </div>
            <div className="text-sm sm:text-base font-extrabold text-emerald-300 mt-1 flex items-center gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  status?.connected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'
                }`}
              />
              {status?.connected
                ? `Online • PG ${status.serverVersion}`
                : loadingStatus
                ? 'Đang kết nối...'
                : 'Chưa kết nối'}
            </div>
            <div className="text-[11px] font-mono-num text-slate-400 mt-0.5">
              {status?.host || '127.0.0.1:55432'} • Schema: {status?.schema || 'public'}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-3.5">
            <div className="text-[11px] font-bold text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Database Độc Lập
            </div>
            <div className="text-base sm:text-lg font-black text-white font-mono-num mt-1">
              {status?.database || 'world_history'}
            </div>
            <div className="text-[11px] text-emerald-200/80 mt-0.5">
              Tách rời DB footballheritage
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
            <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Tổng Số Bảng
            </div>
            <div className="text-lg sm:text-xl font-black text-amber-300 font-mono-num mt-1">
              {status?.totalTables ?? 29} bảng
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Dung lượng DB: {status?.databaseSize || '—'}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
            <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-sky-400" />
              Tổng Bản Ghi Đã Nạp
            </div>
            <div className="text-lg sm:text-xl font-black text-sky-300 font-mono-num mt-1">
              {(status?.totalRows ?? 0).toLocaleString('vi-VN')} dòng
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              100% dữ liệu toàn trang web
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 col-span-2 lg:col-span-1">
            <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              Redis & Các DB Trên Cụm
            </div>
            <div className="text-sm font-extrabold text-violet-300 mt-1">
              {status?.redis?.connected
                ? `Redis Online (${status.redis.activeKeys} khóa)`
                : 'PostgreSQL Trực tiếp'}
            </div>
            <div className="text-[10.5px] text-slate-400 mt-0.5 truncate" title={status?.clusterDatabases?.map((d) => `${d.database} (${d.size})`).join(' • ')}>
              {status?.clusterDatabases
                ?.map((d) => `${d.database} (${d.size})`)
                .join(' • ') || 'DB: world_history & footballheritage'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Workspace: Left 29-Table Directory | Right Interactive Table Explorer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 4 Cols: All 29 Tables Grouped */}
        <aside className="xl:col-span-4 rounded-3xl border border-slate-800 bg-[#0b101c] p-4 space-y-4 shadow-xl xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Danh mục {status?.totalTables ?? 30} Bảng (DB: {status?.database || 'world_history'})
            </span>
            <span className="text-[11px] font-mono-num text-slate-400">
              {(status?.totalRows ?? 0).toLocaleString('vi-VN')} dòng
            </span>
          </div>

          {groupedTables.map(([groupTitle, list]) => (
            <div key={groupTitle} className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300/90 px-1">
                {groupTitle}
              </div>
              <div className="space-y-1">
                {list.map((tb) => {
                  const active = tb.id === selectedTableId;
                  return (
                    <button
                      key={tb.id}
                      type="button"
                      onClick={() => handleSelectTable(tb.id)}
                      className={`w-full text-left rounded-xl px-3 py-2 border transition flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-md'
                          : 'bg-slate-950/75 text-slate-200 border-slate-800/80 hover:border-slate-600'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {tb.label}
                        </div>
                        <div
                          className={`text-[10.5px] font-mono-num truncate ${
                            active ? 'text-slate-900/80' : 'text-slate-400'
                          }`}
                        >
                          {tb.qualifiedName}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-mono-num font-extrabold shrink-0 ${
                          active
                            ? 'bg-slate-950 text-amber-300'
                            : 'bg-slate-900 text-amber-300 border border-slate-700'
                        }`}
                      >
                        {tb.count.toLocaleString('vi-VN')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Right 8 Cols: Active Table Rows, Search, Filter & CRUD */}
        <section className="xl:col-span-8 rounded-3xl border border-slate-800 bg-[#0b101c] p-4 sm:p-6 shadow-xl space-y-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
            <div>
              <div className="text-[11px] font-mono-num font-bold text-emerald-300">
                DB {status?.database || 'world_history'} • SELECT * FROM {status?.schema || 'public'}.{selectedTableId}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                {activeTableMeta?.label || selectedTableId}{' '}
                <span className="text-sm font-mono-num text-amber-300">
                  ({(tableData?.total ?? 0).toLocaleString('vi-VN')} bản ghi)
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleOpenNewRow}
                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm bản ghi mới
              </button>
              <button
                type="button"
                onClick={loadRows}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingRows ? 'animate-spin' : ''}`}
                />
                Tải lại
              </button>
            </div>
          </div>

          {/* Search & Column Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Truy vấn ILIKE trong bảng ${selectedTableId} (${
                  activeTableMeta?.searchColumns.join(', ') || 'id'
                })...`}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            {activeTableMeta?.filterColumn &&
              activeTableMeta.filterOptions.length > 0 && (
                <select
                  aria-label="Lọc theo cột"
                  value={filterVal}
                  onChange={(e) => {
                    setFilterVal(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-amber-200 focus:border-amber-400 focus:outline-none"
                >
                  <option value="ALL">
                    Lọc {activeTableMeta.filterColumn}: Tất cả
                  </option>
                  {activeTableMeta.filterOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )}
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/90">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/90 text-[11px] uppercase tracking-wider text-amber-300">
                  {(tableData?.columns || activeTableMeta?.listColumns || ['id']).map(
                    (col) => (
                      <th key={col} className="px-3 py-2.5 font-extrabold whitespace-nowrap">
                        {col}
                      </th>
                    )
                  )}
                  <th className="px-3 py-2.5 font-extrabold text-right whitespace-nowrap">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {loadingRows ? (
                  <tr>
                    <td
                      colSpan={(tableData?.columns?.length || 4) + 1}
                      className="py-12 text-center text-slate-400"
                    >
                      <Loader2 className="w-5 h-5 animate-spin text-amber-400 inline mr-2" />
                      Đang truy vấn trực tiếp PostgreSQL ({status?.schema}.{selectedTableId})...
                    </td>
                  </tr>
                ) : !tableData || tableData.items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={(tableData?.columns?.length || 4) + 1}
                      className="py-12 text-center text-slate-400"
                    >
                      Không có bản ghi nào khớp với điều kiện lọc hiện tại.
                    </td>
                  </tr>
                ) : (
                  tableData.items.map((row) => {
                    const deepLink = buildAppDeepLinkForRow(selectedTableId, row);
                    return (
                      <tr
                        key={String(row.id)}
                        className="hover:bg-slate-900/75 transition"
                      >
                        {(tableData.columns || ['id']).map((col) => {
                          const val = row[col];
                          const display =
                            typeof val === 'number'
                              ? val.toLocaleString('vi-VN')
                              : typeof val === 'object' && val !== null
                              ? JSON.stringify(val)
                              : String(val ?? '');
                          return (
                            <td
                              key={col}
                              className={`px-3 py-2.5 max-w-[230px] truncate ${
                                col === 'id'
                                  ? 'font-mono-num text-emerald-300 font-bold'
                                  : 'text-slate-200'
                              }`}
                              title={display}
                            >
                              {display}
                            </td>
                          );
                        })}
                        <td className="px-3 py-2 text-right whitespace-nowrap space-x-1.5">
                          {deepLink && onNavigatePath && (
                            <button
                              type="button"
                              onClick={() => onNavigatePath(deepLink)}
                              title="Mở & trỏ trực tiếp tới hồ sơ này trên giao diện Web"
                              className="px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-400/40 font-bold inline-flex items-center gap-1 cursor-pointer transition"
                            >
                              <ExternalLink className="w-3 h-3" />
                              Xem Web
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleOpenInspectRow(String(row.id))}
                            className="px-2 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 font-bold inline-flex items-center gap-1 cursor-pointer transition"
                          >
                            <Eye className="w-3 h-3" />
                            JSON / Sửa
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-400">
            <span>
              Trang <strong className="text-white">{page}</strong> /{' '}
              <strong className="text-white">{totalPages}</strong> • Tổng{' '}
              <strong className="text-amber-300">
                {(tableData?.total ?? 0).toLocaleString('vi-VN')}
              </strong>{' '}
              dòng trong <code className="text-emerald-300">{status?.database || 'world_history'} ({status?.schema || 'public'}.{selectedTableId})</code>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-slate-200 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Trước
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-slate-200 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                Sau <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Row JSONB Inspector & Direct PostgreSQL Upsert/Delete Modal */}
      {inspectingRow && (
        <div
          onClick={() => setInspectingRow(null)}
          className="fixed inset-0 z-[78] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl border border-amber-500/45 bg-[#0d1322] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono-num font-bold text-emerald-300">
                  DB {status?.database || 'world_history'} • {isNewRowMode ? 'INSERT INTO' : 'UPDATE'}{' '}
                  {status?.schema || 'public'}.{selectedTableId}
                </div>
                <h4 className="text-base sm:text-lg font-extrabold text-white">
                  {isNewRowMode
                    ? `Thêm Bản Ghi Mới Vào ${selectedTableId}`
                    : `Hồ Sơ PostgreSQL: ${inspectingRow.id}`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setInspectingRow(null)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1">
              {rowError && (
                <div className="rounded-xl border border-rose-500/50 bg-rose-950/40 p-3 text-xs font-bold text-rose-200">
                  {rowError}
                </div>
              )}
              <div className="text-xs text-slate-400">
                Chỉnh sửa trực tiếp cấu trúc cột & JSONB bên dưới rồi nhấn{' '}
                <strong className="text-emerald-300">Lưu vào PostgreSQL</strong>:
              </div>
              <textarea
                aria-label="Nội dung bản ghi JSON PostgreSQL"
                value={jsonDraft}
                onChange={(e) => setJsonDraft(e.target.value)}
                rows={18}
                spellCheck={false}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 p-3.5 font-mono text-xs text-emerald-200 leading-relaxed focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-2">
              {!isNewRowMode ? (
                <button
                  type="button"
                  onClick={() => handleDeleteRow(String(inspectingRow.id))}
                  className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Xóa khỏi PostgreSQL
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInspectingRow(null)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  disabled={savingRow}
                  onClick={handleSaveRow}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  {savingRow ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  Lưu vào PostgreSQL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  HardDrive,
  LayoutDashboard,
  Loader2,
  RefreshCw,
  Server,
  Shield,
  Terminal,
  Trash2,
  AlertCircle,
  Zap,
} from 'lucide-react';
import {
  fetchPgStatus,
  PgDatabaseStatus,
  triggerPgReseed,
} from '../utils/pgClient';
import { readBookmarks, readNotebookThesis } from '../utils/bookmarks';
import { clearRecentViews, readRecentViews } from '../utils/recentHistory';
import { PostgresDatabaseView } from './PostgresDatabaseView';

export type AdminSection = 'overview' | 'database' | 'storage' | 'diagnostics';

interface AdminPortalViewProps {
  onExitAdmin: () => void;
  onNavigatePath: (path: string) => void;
}

interface DiagnosticResult {
  endpoint: string;
  ok: boolean;
  status: number;
  ms: number;
  preview: string;
}

const DATASET_SUMMARY = [
  { label: 'Quốc gia & Lãnh thổ', count: '242', path: '/quoc-gia' },
  { label: 'Chiến dịch Quân sự', count: '100', path: '/chien-tranh' },
  { label: 'Danh tướng & Chỉ huy', count: '1.077', path: '/danh-tuong' },
  { label: 'Phả hệ Vương triều', count: '748', path: '/pha-he-ke-vi' },
  { label: 'Tác phẩm Văn học', count: '80', path: '/van-hoc-kinh-dien' },
  { label: 'Cố đô & Thiên đô', count: '89', path: '/co-do-lich-su' },
  { label: 'Binh pháp & Trận đồ', count: '52', path: '/binh-phap-tran-do' },
  { label: 'Đội quân Huyền thoại', count: '48', path: '/doi-quan-huyen-thoai' },
  { label: 'Sa bàn Trận đánh', count: '36', path: '/sa-ban-tran-danh' },
  { label: 'Từ điển Quan chế', count: '34', path: '/tu-dien-lich-su' },
  { label: 'Kỳ quan Thế giới', count: '30', path: '/ky-quan' },
  { label: 'Thành tựu Nhân loại', count: '24', path: '/thanh-tuu' },
];

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  onExitAdmin,
  onNavigatePath,
}) => {
  const [section, setSection] = useState<AdminSection>('overview');
  const [status, setStatus] = useState<PgDatabaseStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [reseeding, setReseeding] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const [diagResults, setDiagResults] = useState<DiagnosticResult[]>([]);
  const [runningDiag, setRunningDiag] = useState(false);
  const [storageTick, setStorageTick] = useState(0);

  const refreshStatus = useCallback(async () => {
    setLoadingStatus(true);
    try {
      const s = await fetchPgStatus();
      setStatus(s);
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const handleReseed = async () => {
    if (
      !window.confirm(
        'Đồng bộ & nạp lại toàn bộ dữ liệu từ mã nguồn vào PostgreSQL (world_history)? Quá trình có thể mất 10–30 giây.'
      )
    ) {
      return;
    }
    setReseeding(true);
    setActionMsg(null);
    try {
      await triggerPgReseed();
      await refreshStatus();
      setActionMsg('Đã đồng bộ lại dữ liệu PostgreSQL thành công.');
    } catch (err) {
      setActionMsg(
        `Lỗi đồng bộ PostgreSQL: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setReseeding(false);
    }
  };

  const runDiagnostics = async () => {
    setRunningDiag(true);
    const endpoints = [
      '/api/db/status',
      '/api/db/tables',
      '/api/db/search?q=Tran&limit=3',
      '/api/db/bookmarks',
    ];
    const results: DiagnosticResult[] = [];
    for (const ep of endpoints) {
      const t0 = performance.now();
      try {
        const res = await fetch(ep);
        const text = await res.text();
        const ms = Math.round(performance.now() - t0);
        results.push({
          endpoint: ep,
          ok: res.ok,
          status: res.status,
          ms,
          preview: text.slice(0, 260) + (text.length > 260 ? '…' : ''),
        });
      } catch (err) {
        results.push({
          endpoint: ep,
          ok: false,
          status: 0,
          ms: Math.round(performance.now() - t0),
          preview: err instanceof Error ? err.message : String(err),
        });
      }
    }
    setDiagResults(results);
    setRunningDiag(false);
  };

  const handleExportLocalBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      bookmarks: readBookmarks(),
      recentViews: readRecentViews(),
      notebookThesis: readNotebookThesis(),
      literatureProgress: (() => {
        try {
          return JSON.parse(
            window.localStorage.getItem('chronos_literature_reading_progress_v1') || '{}'
          );
        } catch {
          return {};
        }
      })(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lich-su-the-gioi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setActionMsg('Đã xuất file sao lưu JSON dữ liệu cá nhân.');
  };

  const handleClearPwaCaches = async () => {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      setActionMsg(`Đã xóa ${keys.length} bộ nhớ đệm Service Worker / PWA.`);
    } else {
      setActionMsg('Trình duyệt hiện tại không có Cache Storage.');
    }
  };

  const bookmarksCount = readBookmarks().length;
  const recentCount = readRecentViews().length;
  const localStorageSizeKb = (() => {
    if (typeof window === 'undefined') return '0.0';
    let bytes = 0;
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i) || '';
      const v = window.localStorage.getItem(k) || '';
      bytes += (k.length + v.length) * 2;
    }
    return (bytes / 1024).toFixed(1);
  })();
  void storageTick;

  const NAV_ITEMS: { id: AdminSection; label: string; icon: React.ReactNode }[] = [
    {
      id: 'overview',
      label: 'Tổng quan hệ thống',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'database',
      label: 'Quản lý CSDL PostgreSQL',
      icon: <Database className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'storage',
      label: 'Dữ liệu cục bộ & Cache',
      icon: <HardDrive className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'diagnostics',
      label: 'Kiểm tra API & Endpoint',
      icon: <Terminal className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0e0e0d] text-stone-100 flex flex-col">
      {/* Standalone Admin Top Bar */}
      <header className="sticky top-0 z-40 h-14 border-b border-stone-800 bg-[#121110]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="text-sm font-bold text-stone-100 truncate">
              Trang Quản Trị (Admin Console)
            </div>
            <div className="text-[11px] text-stone-400 font-mono-num truncate">
              Web Admin Độc Lập (127.0.0.1:5174) • PostgreSQL ({status?.database || 'world_history'})
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={refreshStatus}
            disabled={loadingStatus}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191815] hover:bg-[#23211c] border border-stone-800 text-xs font-medium text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingStatus ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Làm mới</span>
          </button>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Mở web công khai</span>
          </button>
        </div>
      </header>

      {/* Admin Body: Sidebar + Workspace */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 xl:col-span-2 space-y-4">
          <nav className="rounded-xl border border-stone-800 bg-[#141311] p-2 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-500/15 text-amber-200 border border-amber-500/40'
                      : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800/50 border border-transparent'
                  }`}
                >
                  <span className={active ? 'text-amber-400' : 'text-stone-500'}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Live Connection Card */}
          <div className="rounded-xl border border-stone-800 bg-[#141311] p-3.5 space-y-2.5 text-xs">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              Trạng thái máy chủ
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-400">PostgreSQL</span>
              {loadingStatus ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-stone-400" />
              ) : status?.connected ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Online
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-rose-400 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" /> Offline
                </span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-400">Redis Cache</span>
              <span
                className={`font-semibold ${
                  status?.redis?.connected ? 'text-emerald-400' : 'text-stone-500'
                }`}
              >
                {status?.redis?.connected ? 'Connected' : 'Off'}
              </span>
            </div>
            {status?.databaseSize && (
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Dung lượng DB</span>
                <span className="font-mono-num text-stone-200">{status.databaseSize}</span>
              </div>
            )}
          </div>
        </aside>

        {/* Main Workspace */}
        <section className="lg:col-span-9 xl:col-span-10 space-y-5 min-w-0">
          {actionMsg && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between gap-3">
              <span>{actionMsg}</span>
              <button
                type="button"
                onClick={() => setActionMsg(null)}
                className="text-amber-300 hover:text-white cursor-pointer"
              >
                Đóng
              </button>
            </div>
          )}

          {/* SECTION 1: OVERVIEW */}
          {section === 'overview' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-stone-100">
                    Tổng Quan Quản Trị Hệ Thống & Cơ Sở Dữ Liệu
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-400 mt-1">
                    Quản lý tập trung PostgreSQL, Redis cache, dữ liệu 34 chuyên mục lịch sử và công cụ kiểm thử API.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSection('database')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1d1c19] hover:bg-[#262420] border border-stone-700 text-xs font-semibold text-stone-100 cursor-pointer"
                  >
                    <Database className="w-3.5 h-3.5 text-amber-400" />
                    Mở trình quản lý bảng
                  </button>
                  <button
                    type="button"
                    onClick={handleReseed}
                    disabled={reseeding || !status?.connected}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 text-xs font-bold cursor-pointer"
                  >
                    {reseeding ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Zap className="w-3.5 h-3.5" />
                    )}
                    <span>{reseeding ? 'Đang đồng bộ...' : 'Đồng bộ / Seed DB'}</span>
                  </button>
                </div>
              </div>

              {/* 4 Key Infrastructure Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-stone-800 bg-[#151412] p-4">
                  <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-amber-400" /> Tổng số bảng DB
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-stone-100 mt-1">
                    {status?.totalTables ?? '—'}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    Schema: {status?.schema || 'public'}
                  </div>
                </div>

                <div className="rounded-xl border border-stone-800 bg-[#151412] p-4">
                  <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-amber-400" /> Tổng bản ghi SQL
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-amber-300 mt-1">
                    {status?.totalRows !== undefined
                      ? status.totalRows.toLocaleString('vi-VN')
                      : '—'}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    {status?.databaseSize || 'Chưa kết nối'}
                  </div>
                </div>

                <div className="rounded-xl border border-stone-800 bg-[#151412] p-4">
                  <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" /> Redis Active Keys
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-stone-100 mt-1">
                    {status?.redis?.activeKeys ?? 0}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    {status?.redis?.connected ? status.redis.namespace : 'Chế độ không dùng Redis'}
                  </div>
                </div>

                <div className="rounded-xl border border-stone-800 bg-[#151412] p-4">
                  <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-amber-400" /> Lưu trữ trình duyệt
                  </div>
                  <div className="text-2xl font-bold font-mono-num text-stone-100 mt-1">
                    {localStorageSizeKb} KB
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">
                    {bookmarksCount} ghim • {recentCount} vừa xem
                  </div>
                </div>
              </div>

              {/* Encyclopedic Datasets Quick Jump */}
              <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-stone-100">
                    Kho dữ liệu 34 chuyên mục
                  </h2>
                  <span className="text-[11px] text-stone-400">
                    Nhấp để mở nhanh ngoài giao diện người dùng
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                  {DATASET_SUMMARY.map((ds) => (
                    <button
                      key={ds.path}
                      type="button"
                      onClick={() => onNavigatePath(ds.path)}
                      className="text-left rounded-lg border border-stone-800 bg-[#11100f] hover:border-amber-500/45 px-3.5 py-2.5 transition-colors cursor-pointer"
                    >
                      <div className="text-base font-bold font-mono-num text-amber-300">
                        {ds.count}
                      </div>
                      <div className="text-xs text-stone-300 truncate mt-0.5">
                        {ds.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: FULL POSTGRESQL CRUD & TABLE MANAGER */}
          {section === 'database' && (
            <PostgresDatabaseView onNavigatePath={onNavigatePath} />
          )}

          {/* SECTION 3: LOCAL DATA & PWA CACHE */}
          {section === 'storage' && (
            <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-stone-100">
                  Quản Lý Dữ Liệu Cục Bộ & Bộ Nhớ Đệm (PWA / LocalStorage)
                </h2>
                <p className="text-xs sm:text-sm text-stone-400 mt-1">
                  Sao lưu dữ liệu nghiên cứu cá nhân hoặc dọn dẹp cache offline khi cập nhật dữ liệu mới.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="rounded-lg border border-stone-800 bg-[#11100f] p-4 space-y-3">
                  <div className="text-sm font-semibold text-stone-100">
                    Sao lưu dữ liệu người dùng
                  </div>
                  <p className="text-xs text-stone-400">
                    Xuất toàn bộ Tủ hồ sơ ({bookmarksCount}), Lịch sử xem ({recentCount}), Đề cương ghi chú và tiến độ đọc truyện ra tệp JSON.
                  </p>
                  <button
                    type="button"
                    onClick={handleExportLocalBackup}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Tải file JSON Backup
                  </button>
                </div>

                <div className="rounded-lg border border-stone-800 bg-[#11100f] p-4 space-y-3">
                  <div className="text-sm font-semibold text-stone-100">
                    Xóa cache Service Worker (PWA)
                  </div>
                  <p className="text-xs text-stone-400">
                    Dọn sạch các bản JS/CSS/GeoJSON đã lưu offline để trình duyệt tải bản mới nhất từ server.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearPwaCaches}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1b18] hover:bg-[#262420] border border-stone-700 text-stone-200 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-amber-400" />
                    Xóa Cache PWA
                  </button>
                </div>

                <div className="rounded-lg border border-stone-800 bg-[#11100f] p-4 space-y-3">
                  <div className="text-sm font-semibold text-stone-100">
                    Xóa lịch sử vừa xem
                  </div>
                  <p className="text-xs text-stone-400">
                    Đặt lại danh sách {recentCount} mục vừa xem gần đây trong trình duyệt hiện tại.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      clearRecentViews();
                      setStorageTick((t) => t + 1);
                      setActionMsg('Đã xóa toàn bộ lịch sử vừa xem.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1b18] hover:bg-rose-950/50 border border-stone-700 hover:border-rose-500/50 text-stone-200 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    Xóa lịch sử xem
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: API DIAGNOSTICS */}
          {section === 'diagnostics' && (
            <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-stone-100">
                    Kiểm Tra Sức Khỏe API Backend (`/api/db/*`)
                  </h2>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Đo độ trễ (ms) và kiểm tra phản hồi JSON trực tiếp từ các endpoint PostgreSQL & Redis.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={runDiagnostics}
                  disabled={runningDiag}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer"
                >
                  {runningDiag ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Terminal className="w-3.5 h-3.5" />
                  )}
                  <span>{runningDiag ? 'Đang kiểm tra...' : 'Chạy kiểm tra API'}</span>
                </button>
              </div>

              {diagResults.length === 0 ? (
                <div className="rounded-lg border border-stone-800 bg-[#11100f] p-8 text-center text-xs text-stone-400">
                  Nhấn <strong>Chạy kiểm tra API</strong> để đo tốc độ phản hồi các endpoint hệ thống.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {diagResults.map((r) => (
                    <div
                      key={r.endpoint}
                      className="rounded-lg border border-stone-800 bg-[#11100f] p-3.5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono-num font-semibold text-stone-200">
                          GET {r.endpoint}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded font-mono-num text-[11px] font-bold ${
                              r.ok
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-rose-500/15 text-rose-300'
                            }`}
                          >
                            HTTP {r.status || 'ERR'}
                          </span>
                          <span className="font-mono-num text-[11px] text-amber-300">
                            {r.ms} ms
                          </span>
                        </div>
                      </div>
                      <pre className="text-[11px] font-mono-num text-stone-400 overflow-x-auto whitespace-pre-wrap break-all bg-[#0c0c0b] p-2 rounded border border-stone-800/80">
                        {r.preview}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

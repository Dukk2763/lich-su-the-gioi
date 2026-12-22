import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ARMY_CATEGORY_META,
  ArmyBranchCategory,
  FAMOUS_ARMIES,
  FamousArmyRecord,
} from '../data/famousArmies';
import { HISTORICAL_ERAS } from '../data/eras';
import { ALL_WARS } from '../data/wars';
import type { CommanderProfile } from '../data/commanders';
import {
  getCachedCommanders,
  loadCommanders,
  useIdleDataset,
} from '../utils/lazyData';

const EMPTY_COMMANDERS: CommanderProfile[] = [];
import { FLAG_REGISTRY } from '../data/warFlags';
import { MediaItem } from '../data/mediaCatalog';
import { EraId, WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import { pushUrlPath } from '../utils/router';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Flame,
  Maximize2,
  Scale,
  Search,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';

interface FamousArmiesViewProps {
  initialArmyId?: string | null;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (cmd: CommanderProfile) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

const RATING_LABELS: {
  key: keyof FamousArmyRecord['combatRatings'];
  label: string;
  barClass: string;
}[] = [
  { key: 'mobility', label: 'Cơ động & Tốc độ', barClass: 'from-sky-500 to-cyan-300' },
  { key: 'firepower', label: 'Hỏa lực & Đột kích', barClass: 'from-rose-500 to-orange-400' },
  { key: 'defense', label: 'Phòng ngự & Giáp trụ', barClass: 'from-amber-500 to-yellow-300' },
  { key: 'discipline', label: 'Kỷ luật & Huấn luyện', barClass: 'from-emerald-500 to-teal-300' },
  { key: 'logistics', label: 'Tổ chức & Hậu cần', barClass: 'from-violet-500 to-fuchsia-300' },
];

function computeTotalScore(r: FamousArmyRecord['combatRatings']): number {
  return Math.round(
    (r.mobility + r.firepower + r.defense + r.discipline + r.logistics) / 5
  );
}

export const FamousArmiesView: React.FC<FamousArmiesViewProps> = ({
  initialArmyId = null,
  onSelectWar,
  onSelectCommander,
  onOpenLightbox,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<ArmyBranchCategory | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [sortBy, setSortBy] = useState<'chronological-asc' | 'chronological-desc' | 'score-desc'>(
    'chronological-asc'
  );
  const [showComparator, setShowComparator] = useState(false);
  const [isDirectoryExpanded, setIsDirectoryExpanded] = useState(true);
  const [compareIdA, setCompareIdA] = useState<string>('roman-legions');
  const [compareIdB, setCompareIdB] = useState<string>('mongol-keshig-tumens');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialArmyId);
  const timerRef = useRef<number | null>(null);

  const eraMap = useMemo(
    () => Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e])),
    []
  );
  const warMap = useMemo(
    () => Object.fromEntries(ALL_WARS.map((w) => [w.id, w])),
    []
  );
  const commandersList = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );
  const cmdMap = useMemo(
    () => Object.fromEntries(commandersList.map((c) => [c.id, c])),
    [commandersList]
  );

  useEffect(() => {
    if (!initialArmyId) return;
    setCategoryFilter('all');
    setEraFilter('all');
    setSearchQuery('');
    setHighlightedId(initialArmyId);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === initialArmyId ? null : prev));
    }, 4200);
    window.setTimeout(() => {
      document
        .getElementById(`famous-army-${initialArmyId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [initialArmyId]);

  const filteredArmies = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    const list = FAMOUS_ARMIES.filter((a) => {
      if (categoryFilter !== 'all' && a.category !== categoryFilter) return false;
      if (eraFilter !== 'all' && a.eraId !== eraFilter) return false;
      if (q) {
        const hay = [
          a.name,
          a.shortName || '',
          a.originalName,
          a.mottoOrNickname,
          a.polityName,
          a.activePeriod,
          a.unitStructure,
          a.tacticalDoctrine,
          ...a.signatureWeapons,
          ...a.greatestVictories,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'chronological-desc') return b.startYear - a.startYear;
      if (sortBy === 'score-desc') {
        return computeTotalScore(b.combatRatings) - computeTotalScore(a.combatRatings);
      }
      return a.startYear - b.startYear;
    });
  }, [categoryFilter, eraFilter, deferredSearchQuery, sortBy]);

  const getArmyId = useCallback((a: FamousArmyRecord) => a.id, []);
  const progressive = useProgressiveSlice(
    filteredArmies,
    12,
    highlightedId,
    getArmyId
  );

  const armyA = useMemo(
    () => FAMOUS_ARMIES.find((a) => a.id === compareIdA) || FAMOUS_ARMIES[0],
    [compareIdA]
  );
  const armyB = useMemo(
    () => FAMOUS_ARMIES.find((a) => a.id === compareIdB) || FAMOUS_ARMIES[1],
    [compareIdB]
  );

  const handleQuickJump = (target: FamousArmyRecord) => {
    const isHidden =
      (categoryFilter !== 'all' && target.category !== categoryFilter) ||
      (eraFilter !== 'all' && target.eraId !== eraFilter) ||
      Boolean(searchQuery.trim());

    if (isHidden) {
      setCategoryFilter('all');
      setEraFilter('all');
      setSearchQuery('');
    }
    pushUrlPath(`/doi-quan-huyen-thoai/${target.id}`, true);
    setHighlightedId(target.id);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === target.id ? null : prev));
    }, 4200);
    window.setTimeout(
      () => {
        document
          .getElementById(`famous-army-${target.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      isHidden ? 80 : 20
    );
  };

  return (
    <div className="space-y-7">
      {/* Section Hero Header */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#231710] via-[#101626] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="flex-1 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Shield className="w-3.5 h-3.5" />
              <span>Bách Khoa Lực Lượng Tinh Nhuệ • 1550 TCN – 12/2026</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Các Đội Quân Huyền Thoại Trong Lịch Sử Thế Giới ({FAMOUS_ARMIES.length} Đạo Quân)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Tổng hợp toàn diện <strong>{FAMOUS_ARMIES.length} đội quân & binh chủng kiệt xuất nhất</strong> từ{' '}
              <em>Chiến xa Ai Cập, Sparta, Thánh quân Thebes, Quân Bất Tử Ba Tư, Phalanx Macedonia, Tượng binh Hannibal, Hổ Lang Chi Sư nhà Tần, Lê dương & Cấm vệ Praetorian La Mã</em>,{' '}
              tới <em>Huyền Giáp Quân nhà Đường, Kỵ binh Rashidun, Thủy bộ Nhà Lý – Nhà Trần – Lam Sơn – Tây Sơn, Kỵ cung Mông Cổ, Thiết Phù Đồ Đại Kim, Hiệp sĩ Thập tự, Lính giáo Thụy Sĩ, Landsknecht, Samurai, Tercio, Thiết kỵ Có cánh Ba Lan, Bát Kỳ, Cossack, Impi Zulu, Gurkha, Lê dương Pháp, Panzer, Hồng quân Liên Xô, Quân đội Nhân dân Việt Nam</em>{' '}
              và <em>Binh chủng Không người lái UAV/AI năm 2026</em>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowComparator((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                showComparator
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-950/90 text-amber-200 border-amber-500/45 hover:border-amber-300'
              }`}
            >
              <Scale className="w-4 h-4" />
              {showComparator ? 'Ẩn Bàn cân Đối đầu 2 Đội quân' : 'So sánh Đối đầu 2 Đội quân'}
            </button>
          </div>
        </div>

        {/* Symmetrical 7-Button Category Filter Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 pt-1">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-between gap-1.5 ${
              categoryFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                : 'bg-slate-950/85 text-slate-200 border-slate-800 hover:border-slate-600'
            }`}
          >
            <span>Tất cả</span>
            <span className="font-mono-num text-[11px] opacity-85">{FAMOUS_ARMIES.length}</span>
          </button>
          {(Object.keys(ARMY_CATEGORY_META) as ArmyBranchCategory[]).map((cat) => {
            const meta = ARMY_CATEGORY_META[cat];
            const cnt = FAMOUS_ARMIES.filter((a) => a.category === cat).length;
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(active ? 'all' : cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-between gap-1.5 text-left ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-slate-950/85 text-slate-200 border-slate-800 hover:border-amber-500/50'
                }`}
              >
                <span className="leading-tight">{meta.shortLabel}</span>
                <span className="font-mono-num text-[11px] opacity-85 shrink-0">{cnt}</span>
              </button>
            );
          })}
        </div>

        {/* Search, Era & Sort Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm đội quân, vũ khí, chiến thuật (VD: Sparta, Sát Thát, Lê dương, Samurai, Gurkha, Tây Sơn, Bộ đội Cụ Hồ)..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950/90 pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <select
              aria-label="Lọc theo kỷ nguyên"
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2.5 text-xs sm:text-sm text-slate-200 font-semibold focus:border-amber-400 focus:outline-none"
            >
              <option value="all">Tất cả 8 Kỷ nguyên</option>
              {HISTORICAL_ERAS.map((era) => (
                <option key={era.id} value={era.id}>
                  {era.order}. {era.shortName}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              aria-label="Sắp xếp đội quân"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:border-amber-400 focus:outline-none"
            >
              <option value="chronological-asc">Niên đại: Cổ đại → 12/2026</option>
              <option value="chronological-desc">Niên đại: 12/2026 → Cổ đại</option>
              <option value="score-desc">Chỉ số Tác chiến Tổng hợp: Cao → Thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Head-to-Head 2 Famous Armies Comparator */}
      {showComparator && (
        <div className="rounded-3xl border border-amber-500/40 bg-[#0e1424] p-5 sm:p-6 shadow-2xl space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-amber-300 flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Bàn Cân Đối Chiếu Năng Lực Tác Chiến 2 Đội Quân Huyền Thoại
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Đặt hai lực lượng quân sự bất kỳ lên cùng mặt phẳng định lượng 5 trụ cột tác chiến, biên chế, vũ khí và điểm yếu khắc chế.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                side: 'Đội quân A',
                val: compareIdA,
                setVal: setCompareIdA,
                rec: armyA,
                accent: 'border-sky-500/45 text-sky-300',
              },
              {
                side: 'Đội quân B',
                val: compareIdB,
                setVal: setCompareIdB,
                rec: armyB,
                accent: 'border-rose-500/45 text-rose-300',
              },
            ].map(({ side, val, setVal, rec, accent }) => {
              const fl = FLAG_REGISTRY[rec.flagCode];
              return (
                <div
                  key={side}
                  className={`rounded-2xl border bg-slate-950/85 p-4 space-y-3 ${accent}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      {side}
                    </span>
                    <span className="text-xs font-mono-num font-bold text-amber-300">
                      Điểm TB: {computeTotalScore(rec.combatRatings)}/100
                    </span>
                  </div>
                  <select
                    aria-label={side}
                    value={val}
                    onChange={(e) => setVal(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-amber-400"
                  >
                    {FAMOUS_ARMIES.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.shortName || a.name} ({a.activePeriod})
                      </option>
                    ))}
                  </select>

                  <div className="rounded-xl bg-[#070a12] p-2 border border-slate-800/80">
                    <img
                      src={rec.imageUrl}
                      alt={rec.name}
                      className="w-full h-auto max-h-56 object-contain mx-auto rounded-lg"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    {fl && (
                      <img
                        src={fl.url}
                        alt={fl.countryName}
                        className="w-7 h-5 rounded object-cover border border-white/25 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="font-bold text-white">{rec.polityName}</div>
                      <div className="text-[11px] text-slate-400">
                        {rec.activePeriod} • {rec.peakStrength}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 5 Parallel Metric Comparison Bars */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 space-y-3">
            {RATING_LABELS.map((rl) => {
              const vA = armyA.combatRatings[rl.key];
              const vB = armyB.combatRatings[rl.key];
              return (
                <div key={rl.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="font-mono-num text-sky-300">{vA}/100</span>
                    <span className="text-slate-200">{rl.label}</span>
                    <span className="font-mono-num text-rose-300">{vB}/100</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 items-center">
                    <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden flex justify-end">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-sky-400 to-sky-600"
                        style={{ width: `${vA}%` }}
                      />
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-400 to-rose-600"
                        style={{ width: `${vB}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[armyA, armyB].map((rec) => (
              <div
                key={`cmp-detail-${rec.id}`}
                className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 space-y-2"
              >
                <div className="font-extrabold text-amber-300">{rec.name}</div>
                <p className="text-slate-300 leading-relaxed">
                  <strong className="text-white">Học thuyết:</strong> {rec.tacticalDoctrine}
                </p>
                <p className="text-rose-200/90 leading-relaxed">
                  <strong className="text-rose-300">Khắc chế / Điểm yếu:</strong>{' '}
                  {rec.achillesHeelOrDecline}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Symmetrical Non-Truncated 4-Column Quick-Jump Matrix */}
      <div className="rounded-3xl border border-slate-800 bg-[#0b101d] p-4 sm:p-5 space-y-3 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              Mục Lục Nhảy Nhanh ({filteredArmies.length} / {FAMOUS_ARMIES.length} Đội Quân Đang Hiển Thị)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsDirectoryExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer transition"
          >
            {isDirectoryExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
                <span>Thu gọn mục lục</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
                <span>Mở mục lục {filteredArmies.length} đội quân</span>
              </>
            )}
          </button>
        </div>

        {isDirectoryExpanded && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
            {filteredArmies.map((a, idx) => {
              const fl = FLAG_REGISTRY[a.flagCode];
              const isHi = highlightedId === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => handleQuickJump(a)}
                  className={`w-full text-left rounded-xl px-3 py-2.5 border transition flex items-center gap-2.5 cursor-pointer min-h-[3.35rem] ${
                    isHi
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg font-extrabold'
                      : 'bg-slate-950/90 text-slate-100 border-slate-800/90 hover:border-amber-400/60 hover:bg-slate-900'
                  }`}
                >
                  <span
                    className={`font-mono-num text-[11px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                      isHi
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-slate-900 text-amber-300 border border-slate-800'
                    }`}
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  {fl && (
                    <img
                      src={fl.url}
                      alt={fl.countryName}
                      title={fl.countryName}
                      className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold leading-snug">
                      {a.shortName || a.name}
                    </div>
                    <div
                      className={`text-[10.5px] font-mono-num mt-0.5 ${
                        isHi ? 'text-slate-900/80 font-bold' : 'text-slate-400'
                      }`}
                    >
                      {a.activePeriod}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Army Dossiers List — Full Uncropped Artwork Display Outside */}
      <div className="space-y-7">
        {filteredArmies.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-10 text-center text-sm text-slate-400">
            Không tìm thấy đội quân nào khớp với điều kiện lọc hiện tại.
          </div>
        ) : (
          <>
          {progressive.visibleItems.map((army, idx) => {
            const catMeta = ARMY_CATEGORY_META[army.category];
            const era = eraMap[army.eraId];
            const flag = FLAG_REGISTRY[army.flagCode];
            const avgScore = computeTotalScore(army.combatRatings);
            const isHighlighted = highlightedId === army.id;
            const linkedWars = army.relatedWarIds
              .map((wid) => warMap[wid])
              .filter(Boolean);
            const linkedCmds = army.relatedCommanderIds
              .map((cid) => cmdMap[cid])
              .filter(Boolean);

            const mediaItem: MediaItem = {
              url: army.imageUrl,
              title: army.name,
              caption: army.imageCaption,
              source: army.imageSource,
            };

            const audioText = `${army.name}. Khẩu hiệu hoặc danh xưng: ${army.mottoOrNickname}. Trực thuộc ${army.polityName}, hoạt động giai đoạn ${army.activePeriod}, quân số đỉnh cao ${army.peakStrength}. Cơ cấu tổ chức: ${army.unitStructure}. Tuyển quân và huấn luyện: ${army.recruitmentAndTraining}. Nghệ thuật tác chiến: ${army.tacticalDoctrine}. Di sản lịch sử: ${army.historicalLegacy}`;

            return (
              <article
                key={army.id}
                id={`famous-army-${army.id}`}
                className={`cv-auto-card rounded-3xl border bg-gradient-to-b from-[#111728] to-[#0a0e18] overflow-hidden shadow-xl transition-all scroll-mt-6 ${
                  isHighlighted
                    ? 'border-amber-400 ring-2 ring-amber-400/35'
                    : 'border-slate-800/90 hover:border-amber-500/45'
                }`}
              >
                {/* Clean Unobstructed Card Header Bar */}
                <div className="px-5 sm:px-6 py-3.5 bg-slate-950/90 border-b border-slate-800/85 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono-num text-xs font-extrabold">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${catMeta.badgeClass}`}
                    >
                      {catMeta.label}
                    </span>
                    {era && (
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-slate-900 text-amber-200 border border-slate-700">
                        {era.shortName}
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-num font-bold text-sky-300">
                      {army.activePeriod}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-400/40 text-xs font-mono-num font-extrabold text-emerald-300">
                      Chỉ số Tác chiến TB: {avgScore}/100
                    </span>
                    <AudioGuideButton text={audioText} compact />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left 5 Columns: FULL Uncropped Historical Army Image + 5 Combat Rating Bars */}
                  <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col justify-between bg-[#070a12]">
                    <div>
                      {/* Museum Frame Showing 100% Full Uncropped Image Outside (Zero badges/overlays covering artwork!) */}
                      <figure className="p-3 sm:p-4 bg-[#05080f] border-b border-slate-800/75">
                        <div
                          onClick={() => onOpenLightbox([mediaItem], 0)}
                          title="Nhấp nếu muốn mở chế độ toàn màn hình"
                          className="rounded-2xl border border-slate-800/90 bg-[#090d18] p-2 flex items-center justify-center cursor-zoom-in group"
                        >
                          <img
                            src={army.imageUrl}
                            alt={army.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto max-h-[540px] object-contain rounded-xl block mx-auto"
                          />
                        </div>
                        <figcaption className="mt-2.5 flex items-start justify-between gap-2 text-[11.5px] text-slate-300 leading-relaxed">
                          <div>
                            {army.imageCaption}{' '}
                            <span className="text-slate-500">({army.imageSource})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenLightbox([mediaItem], 0)}
                            title="Mở ảnh toàn màn hình"
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-amber-500 text-slate-400 hover:text-slate-950 border border-slate-800 shrink-0 cursor-pointer transition"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </figcaption>
                      </figure>
                    </div>

                    {/* 5 Quantitative Combat Rating Bars */}
                    <div className="p-5 space-y-3 bg-slate-950/65">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center justify-between">
                        <span>Định Lượng 5 Trụ Cột Tác Chiến</span>
                        <span className="font-mono-num text-emerald-300">{avgScore}/100</span>
                      </div>
                      <div className="space-y-2.5">
                        {RATING_LABELS.map((rl) => {
                          const val = army.combatRatings[rl.key];
                          return (
                            <div key={rl.key} className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-slate-300">
                                  {rl.label}
                                </span>
                                <span className="font-mono-num font-extrabold text-white">
                                  {val}/100
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                                <div
                                  className={`h-full rounded-full bg-gradient-to-r ${rl.barClass}`}
                                  style={{ width: `${val}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right 7 Columns: Deep Historical Military Analysis & Cross-Links */}
                  <div className="lg:col-span-7 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      {/* Polity Flag & Title */}
                      <div className="space-y-1.5">
                        {flag && (
                          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-xs font-bold text-amber-200">
                            <img
                              src={flag.url}
                              alt={flag.countryName}
                              className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                            />
                            <span>{army.polityName}</span>
                          </div>
                        )}
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                          {army.name}
                        </h3>
                        <div className="text-xs text-slate-400 font-medium">
                          {army.originalName}
                        </div>
                      </div>

                      {/* Motto / Historical Quote Banner */}
                      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs sm:text-sm font-bold italic text-amber-200">
                        {army.mottoOrNickname}
                      </div>

                      {/* Strength, Organization & Recruitment Symmetrical Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-1.5">
                          <div className="font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 shrink-0" />
                            <span>Quân số Đỉnh cao & Biên chế</span>
                          </div>
                          <div className="font-bold text-white leading-snug">
                            {army.peakStrength}
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {army.unitStructure}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-1.5">
                          <div className="font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 shrink-0" />
                            <span>Chế độ Tuyển quân & Huấn luyện</span>
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {army.recruitmentAndTraining}
                          </p>
                        </div>
                      </div>

                      {/* Signature Weapons & Armor */}
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-2 text-xs">
                        <div className="font-extrabold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
                          <Crosshair className="w-3.5 h-3.5 shrink-0" />
                          <span>Vũ khí, Giáp trụ & Khí tài Biểu tượng</span>
                        </div>
                        <ul className="space-y-1.5 text-slate-200">
                          {army.signatureWeapons.map((wp, i) => (
                            <li key={i} className="flex items-start gap-2 leading-relaxed">
                              <span className="text-amber-400 font-extrabold mt-0.5">•</span>
                              <span>{wp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tactical Doctrine */}
                      <div className="rounded-2xl border border-amber-500/25 bg-slate-950/85 p-3.5 space-y-1.5 text-xs">
                        <div className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                          <Swords className="w-3.5 h-3.5 shrink-0" />
                          <span>Nghệ thuật Tác chiến & Học thuyết Quân sự Đặc trưng</span>
                        </div>
                        <p className="text-slate-200 leading-relaxed">
                          {army.tacticalDoctrine}
                        </p>
                      </div>

                      {/* Greatest Victories & Achilles Heel / Historical Legacy */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-3.5 space-y-1.5">
                          <div className="font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>Chiến công & Trận đánh Đỉnh cao</span>
                          </div>
                          <ul className="space-y-1.5 text-slate-200">
                            {army.greatestVictories.map((v, vIdx) => (
                              <li key={vIdx} className="leading-relaxed">
                                • {v}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-rose-500/25 bg-rose-950/15 p-3.5 space-y-2">
                          <div>
                            <div className="font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5 mb-1">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>Khắc chế / Suy tàn & Chuyển đổi</span>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                              {army.achillesHeelOrDecline}
                            </p>
                          </div>
                          <div className="pt-1.5 border-t border-rose-500/20">
                            <div className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-0.5">
                              <Flame className="w-3.5 h-3.5 shrink-0" />
                              <span>Di sản Quân sự Nhân loại</span>
                            </div>
                            <p className="text-slate-200 leading-relaxed">
                              {army.historicalLegacy}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Cross-Links to Related Wars & Famous Commanders */}
                    {(linkedWars.length > 0 || linkedCmds.length > 0) && (
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
                        {linkedWars.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => onSelectWar(w)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-500/40 font-bold transition cursor-pointer"
                          >
                            <Swords className="w-3.5 h-3.5 shrink-0" />
                            <span>Chiến dịch: {w.name.split('(')[0].trim()}</span>
                          </button>
                        ))}
                        {linkedCmds.map((c) => {
                          const cFlag = FLAG_REGISTRY[c.flagCode];
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => onSelectCommander(c)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-400/40 font-bold transition cursor-pointer"
                            >
                              {c.portraitUrl ? (
                                <img
                                  src={c.portraitUrl}
                                  alt={c.name}
                                  className="w-4 h-4 rounded-full object-cover object-top border border-amber-300 shrink-0"
                                />
                              ) : cFlag ? (
                                <img
                                  src={cFlag.url}
                                  alt={cFlag.countryName}
                                  className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                                />
                              ) : null}
                              <span>Tướng lĩnh: {c.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <ProgressiveListFooter
            hasMore={progressive.hasMore}
            visibleCount={progressive.visibleCount}
            totalCount={progressive.totalCount}
            remainingCount={progressive.remainingCount}
            pageSize={progressive.pageSize}
            sentinelRef={progressive.sentinelRef}
            onLoadMore={progressive.loadMore}
            onShowAll={progressive.showAllNow}
            unitLabel="đội quân huyền thoại"
          />
          </>
        )}
      </div>
    </div>
  );
};

import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BATTLE_FORMATIONS,
  BattleFormationRecord,
  FORMATION_CATEGORY_META,
  FORMATION_COUNTER_PAIRS,
  FormationCategory,
} from '../data/battleFormations';
import {
  MILITARY_TREATISES,
  MilitaryTreatiseRecord,
  TREATISE_TRADITION_META,
  TreatiseTradition,
} from '../data/militaryTreatises';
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
import { EraId, WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import { TacticalFormationDiagram } from './TacticalFormationDiagram';
import { pushUrlPath } from '../utils/router';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Flame,
  Layers,
  MapPin,
  Quote,
  Scale,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';

interface MilitaryArtAndFormationsViewProps {
  initialItemId?: string | null;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (cmd: CommanderProfile) => void;
}

type ActiveSectionMode = 'all' | 'formations' | 'treatises' | 'counters';

export const MilitaryArtAndFormationsView: React.FC<
  MilitaryArtAndFormationsViewProps
> = ({ initialItemId = null, onSelectWar, onSelectCommander }) => {
  const [sectionMode, setSectionMode] = useState<ActiveSectionMode>('all');
  const [formationCat, setFormationCat] = useState<FormationCategory | 'all'>('all');
  const [treatiseTrad, setTreatiseTrad] = useState<TreatiseTradition | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [isDirectoryExpanded, setIsDirectoryExpanded] = useState(true);
  const [highlightedId, setHighlightedId] = useState<string | null>(initialItemId);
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
    if (!initialItemId) return;
    const isFormation = BATTLE_FORMATIONS.some((f) => f.id === initialItemId);
    const isTreatise = MILITARY_TREATISES.some((t) => t.id === initialItemId);
    setFormationCat('all');
    setTreatiseTrad('all');
    setEraFilter('all');
    setSearchQuery('');
    if (isFormation && sectionMode === 'treatises') setSectionMode('all');
    if (isTreatise && sectionMode === 'formations') setSectionMode('all');

    setHighlightedId(initialItemId);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === initialItemId ? null : prev));
    }, 4500);

    window.setTimeout(() => {
      document
        .getElementById(`military-art-${initialItemId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [initialItemId]);

  const filteredFormations = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return BATTLE_FORMATIONS.filter((f) => {
      if (formationCat !== 'all' && f.category !== formationCat) return false;
      if (eraFilter !== 'all' && f.eraId !== eraFilter) return false;
      if (q) {
        const hay = [
          f.name,
          f.shortName,
          f.originalOrAltName,
          f.originAndStrategists,
          f.idealTerrain,
          f.corePrinciple,
          f.formationStructure,
          f.weaknessesAndCounters,
          ...f.strengths,
          ...f.famousBattlesApplied,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [formationCat, eraFilter, deferredSearchQuery]);

  const filteredTreatises = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return MILITARY_TREATISES.filter((t) => {
      if (treatiseTrad !== 'all' && t.tradition !== treatiseTrad) return false;
      if (eraFilter !== 'all' && t.eraId !== eraFilter) return false;
      if (q) {
        const hay = [
          t.title,
          t.shortName,
          t.originalTitle,
          t.author,
          t.polityOrCivilization,
          t.immortalMaxim,
          t.corePhilosophy,
          t.structureAndChapters,
          ...t.strategicPillars,
          ...t.battlefieldApplications,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [treatiseTrad, eraFilter, deferredSearchQuery]);

  const getFormationId = useCallback((f: BattleFormationRecord) => f.id, []);
  const getTreatiseId = useCallback((t: MilitaryTreatiseRecord) => t.id, []);
  const formationsProgressive = useProgressiveSlice(
    filteredFormations,
    10,
    highlightedId,
    getFormationId
  );
  const treatisesProgressive = useProgressiveSlice(
    filteredTreatises,
    12,
    highlightedId,
    getTreatiseId
  );

  const jumpToItem = (id: string, kind: 'formation' | 'treatise') => {
    if (sectionMode === 'counters') {
      setSectionMode(kind === 'formation' ? 'formations' : 'treatises');
    } else if (sectionMode === 'treatises' && kind === 'formation') {
      setSectionMode('all');
    } else if (sectionMode === 'formations' && kind === 'treatise') {
      setSectionMode('all');
    }
    setFormationCat('all');
    setTreatiseTrad('all');
    setEraFilter('all');
    setSearchQuery('');

    pushUrlPath(`/binh-phap-tran-do/${id}`, true);
    setHighlightedId(id);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === id ? null : prev));
    }, 4500);

    window.setTimeout(() => {
      document
        .getElementById(`military-art-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 70);
  };

  const directoryItems = useMemo(() => {
    const out: {
      id: string;
      kind: 'formation' | 'treatise';
      shortName: string;
      period: string;
      flagCode: string;
    }[] = [];

    if (sectionMode === 'all' || sectionMode === 'formations') {
      for (const f of filteredFormations) {
        out.push({
          id: f.id,
          kind: 'formation',
          shortName: f.shortName,
          period: f.activePeriod,
          flagCode: f.flagCode,
        });
      }
    }
    if (sectionMode === 'all' || sectionMode === 'treatises') {
      for (const t of filteredTreatises) {
        out.push({
          id: t.id,
          kind: 'treatise',
          shortName: t.shortName,
          period: t.composedPeriod,
          flagCode: t.flagCode,
        });
      }
    }
    return out;
  }, [sectionMode, filteredFormations, filteredTreatises]);

  const renderCrossLinks = (warIds: string[], cmdIds: string[]) => {
    const wars = warIds.map((wid) => warMap[wid]).filter(Boolean);
    const cmds = cmdIds.map((cid) => cmdMap[cid]).filter(Boolean);
    if (wars.length === 0 && cmds.length === 0) return null;

    return (
      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
        {wars.map((w) => (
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
        {cmds.map((c) => {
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
              <span>Danh tướng: {c.name}</span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-7">
      {/* Hero Header */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#23190f] via-[#0f1628] to-[#080c15] p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="max-w-4xl space-y-2.5">
          <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
            <Compass className="w-3.5 h-3.5" />
            <span>Tinh Hoa Trí Tuệ Quân Sự Nhân Loại • Cổ Đại – 12/2026</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            Tổng Hợp Đại Điển Binh Pháp & Chiến Thuật Bày Trận ({BATTLE_FORMATIONS.length} Trận Đồ • {MILITARY_TREATISES.length} Bộ Binh Thư)
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Hệ thống hóa trọn vẹn hai trụ cột nghệ thuật quân sự thế giới và Việt Nam:{' '}
            <strong>{BATTLE_FORMATIONS.length} Trận Đồ & Chiến Thuật Bày Trận</strong> (kèm{' '}
            <em>Sa bàn SVG diễn hoạt 3 pha</em> hiển thị trực tiếp bên ngoài từ{' '}
            <em>Cọc ngầm Bạch Đằng, Chi Lăng, Ngọc Hồi, Chiến hào Điện Biên Phủ, Bát Trận Đồ Khổng Minh, Trường Xà, Nhị Long, Lục Hoa, Khước Nguyệt, Thập Diện Mai Phục, Trận Uyên Ương</em>{' '}
            đến <em>Phalanx Búa – Đe, Đội hình Chéo, Trăng Khuyết Cannae, Bàn Cờ Mai Rùa La Mã, Tercio, Cắt Chữ T Hải Chiến, Blitzkrieg, Tác Chiến Chiều Sâu & Bầy Đàn UAV 2026</em>) cùng{' '}
            <strong>{MILITARY_TREATISES.length} Bộ Binh Pháp Bất Hủ</strong> (<em>Binh Thư Yếu Lược, Tâm Công Nguyễn Trãi, Hổ Trướng Khu Cơ, Chiến Tranh Nhân Dân Việt Nam, Tôn Tử, Ngô Tử, Tôn Tẫn, Lục Thao, 36 Kế, Arthashastra, Vegetius, Strategikon, Clausewitz, Jomini, Mahan, OODA & Đa Miền AI</em>).
          </p>
        </div>

        {/* Symmetrical 4-Tab Primary Mode Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            {
              id: 'all' as const,
              label: 'Tất Cả Tổng Hợp',
              count: `${BATTLE_FORMATIONS.length + MILITARY_TREATISES.length}`,
              icon: <Layers className="w-4 h-4 shrink-0" />,
            },
            {
              id: 'formations' as const,
              label: 'Chiến Thuật Bày Trận & Trận Đồ',
              count: `${BATTLE_FORMATIONS.length} sa bàn`,
              icon: <Crosshair className="w-4 h-4 shrink-0" />,
            },
            {
              id: 'treatises' as const,
              label: 'Các Bộ Binh Pháp Kinh Điển',
              count: `${MILITARY_TREATISES.length} bộ`,
              icon: <ScrollText className="w-4 h-4 shrink-0" />,
            },
            {
              id: 'counters' as const,
              label: 'Bàn Cờ Khắc Chế Trận Đồ',
              count: `${FORMATION_COUNTER_PAIRS.length} cặp`,
              icon: <Scale className="w-4 h-4 shrink-0" />,
            },
          ].map((m) => {
            const active = sectionMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSectionMode(m.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-950/90 text-slate-100 border-slate-800 hover:border-amber-400/60'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {m.icon}
                  <span>{m.label}</span>
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded font-mono-num text-[11px] shrink-0 ${
                    active
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-900 text-amber-300 border border-slate-800'
                  }`}
                >
                  {m.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        {sectionMode !== 'counters' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm trận đồ hoặc bộ binh pháp (VD: Bát trận đồ, Bạch Đằng, Điện Biên Phủ, Tôn Tử, Hổ trướng khu cơ, Cannae, Clausewitz, UAV)..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div className="md:col-span-4">
                <select
                  aria-label="Lọc theo kỷ nguyên"
                  value={eraFilter}
                  onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:border-amber-400 focus:outline-none"
                >
                  <option value="all">Tất cả Kỷ nguyên Lịch sử</option>
                  {HISTORICAL_ERAS.map((era) => (
                    <option key={era.id} value={era.id}>
                      {era.order}. {era.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sub-category Symmetrical 5-Column Filter when viewing Formations or Treatises */}
            {(sectionMode === 'formations' || sectionMode === 'all') && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => setFormationCat('all')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                    formationCat === 'all'
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-emerald-400/50'
                  }`}
                >
                  <span>Mọi Trường phái Trận đồ</span>
                  <span className="font-mono-num text-[11px]">{BATTLE_FORMATIONS.length}</span>
                </button>
                {(Object.keys(FORMATION_CATEGORY_META) as FormationCategory[]).map(
                  (fc) => {
                    const meta = FORMATION_CATEGORY_META[fc];
                    const cnt = BATTLE_FORMATIONS.filter((x) => x.category === fc).length;
                    const active = formationCat === fc;
                    return (
                      <button
                        key={fc}
                        type="button"
                        onClick={() => setFormationCat(active ? 'all' : fc)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                            : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-emerald-400/50'
                        }`}
                      >
                        <span>{meta.shortLabel}</span>
                        <span className="font-mono-num text-[11px]">{cnt}</span>
                      </button>
                    );
                  }
                )}
              </div>
            )}

            {(sectionMode === 'treatises' || sectionMode === 'all') && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => setTreatiseTrad('all')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                    treatiseTrad === 'all'
                      ? 'bg-amber-400 text-slate-950 border-amber-200'
                      : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <span>Mọi Truyền thống Binh thư</span>
                  <span className="font-mono-num text-[11px]">{MILITARY_TREATISES.length}</span>
                </button>
                {(Object.keys(TREATISE_TRADITION_META) as TreatiseTradition[]).map(
                  (tr) => {
                    const meta = TREATISE_TRADITION_META[tr];
                    const cnt = MILITARY_TREATISES.filter((x) => x.tradition === tr).length;
                    const active = treatiseTrad === tr;
                    return (
                      <button
                        key={tr}
                        type="button"
                        onClick={() => setTreatiseTrad(active ? 'all' : tr)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-amber-400 text-slate-950 border-amber-200'
                            : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-amber-400/50'
                        }`}
                      >
                        <span>{meta.shortLabel}</span>
                        <span className="font-mono-num text-[11px]">{cnt}</span>
                      </button>
                    );
                  }
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Symmetrical 4-Column Quick-Jump Matrix (Zero Ellipsis Truncation!) */}
      {sectionMode !== 'counters' && directoryItems.length > 0 && (
        <div className="rounded-3xl border border-slate-800 bg-[#0b101d] p-4 sm:p-5 space-y-3 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                Mục Lục Tra Cứu Nhanh ({directoryItems.length} Trận Đồ & Bộ Binh Pháp Đang Hiển Thị)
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
                  <span>Mở mục lục {directoryItems.length} chuyên mục</span>
                </>
              )}
            </button>
          </div>

          {isDirectoryExpanded && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {directoryItems.map((it, idx) => {
                const fl = FLAG_REGISTRY[it.flagCode];
                const isHi = highlightedId === it.id;
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => jumpToItem(it.id, it.kind)}
                    className={`w-full text-left rounded-xl px-3 py-2.5 border transition flex items-center gap-2.5 cursor-pointer min-h-[3.5rem] ${
                      isHi
                        ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg font-extrabold'
                        : 'bg-slate-950/90 text-slate-100 border-slate-800/90 hover:border-amber-400/60 hover:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`font-mono-num text-[10.5px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                        isHi
                          ? 'bg-slate-950/20 text-slate-950'
                          : it.kind === 'formation'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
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
                        {it.shortName}
                      </div>
                      <div
                        className={`text-[10.5px] font-mono-num mt-0.5 ${
                          isHi ? 'text-slate-900/80 font-bold' : 'text-slate-400'
                        }`}
                      >
                        {it.kind === 'formation' ? 'Trận đồ' : 'Binh pháp'} • {it.period}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== SECTION I: 24 BATTLE FORMATIONS & 3-PHASE SANDBOXES ==================== */}
      {(sectionMode === 'all' || sectionMode === 'formations') && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-300 flex items-center gap-2.5">
                <Crosshair className="w-6 h-6 text-emerald-400 shrink-0" />
                <span>
                  Phần I — Sa Bàn {BATTLE_FORMATIONS.length} Chiến Thuật Bày Trận & Trận Đồ Kinh Điển ({filteredFormations.length})
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Mỗi trận đồ hiển thị trọn vẹn sơ đồ chiến thuật ngay bên ngoài; bấm <strong>Pha 1 / Pha 2 / Pha 3</strong> hoặc <strong>Diễn hoạt 3 pha</strong> để quan sát cách biến trận và hợp vây.
              </p>
            </div>
          </div>

          {filteredFormations.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-8 text-center text-sm text-slate-400">
              Không có trận đồ bày trận nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="space-y-7">
              {formationsProgressive.visibleItems.map((fm: BattleFormationRecord, idx) => {
                const catMeta = FORMATION_CATEGORY_META[fm.category];
                const era = eraMap[fm.eraId];
                const flag = FLAG_REGISTRY[fm.flagCode];
                const isHi = highlightedId === fm.id;

                const audioText = `${fm.name}. Khởi nguồn: ${fm.originAndStrategists}. Nguyên lý cốt lõi: ${fm.corePrinciple}. Cấu trúc bày trận: ${fm.formationStructure}. Điểm yếu và cách khắc chế: ${fm.weaknessesAndCounters}.`;

                return (
                  <article
                    key={fm.id}
                    id={`military-art-${fm.id}`}
                    className={`cv-auto-card rounded-3xl border bg-gradient-to-b from-[#101829] to-[#090d17] overflow-hidden shadow-xl transition-all scroll-mt-6 ${
                      isHi
                        ? 'border-amber-400 ring-2 ring-amber-400/35'
                        : 'border-slate-800/90 hover:border-emerald-500/45'
                    }`}
                  >
                    {/* Top Clean Header Bar */}
                    <div className="px-5 sm:px-6 py-3.5 bg-slate-950/90 border-b border-slate-800/85 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono-num text-xs font-extrabold">
                          TRẬN ĐỒ #{String(idx + 1).padStart(2, '0')}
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
                          {fm.activePeriod}
                        </span>
                      </div>
                      <AudioGuideButton text={audioText} compact />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Left 6 Columns: 100% Full Uncropped Interactive 3-Phase SVG Tactical Sandbox */}
                      <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col justify-between bg-[#060912]">
                        <TacticalFormationDiagram
                          formationId={fm.id}
                          terrainPreset={fm.terrainPreset}
                          phases={fm.phases}
                        />

                        <div className="p-4 bg-slate-950/70 space-y-2 text-xs">
                          <div className="font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>Địa Hình Phát Huy Cực Đại</span>
                          </div>
                          <p className="text-slate-300 leading-relaxed">
                            {fm.idealTerrain}
                          </p>
                        </div>
                      </div>

                      {/* Right 6 Columns: Deep Tactical Breakdown */}
                      <div className="lg:col-span-6 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            {flag && (
                              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-xs font-bold text-amber-200">
                                <img
                                  src={flag.url}
                                  alt={flag.countryName}
                                  className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                                />
                                <span>{fm.originAndStrategists}</span>
                              </div>
                            )}
                            <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                              {fm.name}
                            </h4>
                            <div className="text-xs text-slate-400 font-medium">
                              {fm.originalOrAltName}
                            </div>
                          </div>

                          {/* Core Principle */}
                          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 space-y-1 text-xs">
                            <div className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 shrink-0" />
                              <span>Nguyên Lý Cốt Lõi & Cơ Chế Bày Trận</span>
                            </div>
                            <p className="text-slate-100 leading-relaxed">
                              {fm.corePrinciple}
                            </p>
                          </div>

                          {/* Formation Structure */}
                          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-1 text-xs">
                            <div className="font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                              <Shield className="w-3.5 h-3.5 shrink-0" />
                              <span>Biên Chế Tổ Chức Các Cánh Quân</span>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                              {fm.formationStructure}
                            </p>
                          </div>

                          {/* Strengths & Counter/Weaknesses */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-3.5 space-y-1.5">
                              <div className="font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                <span>Ưu Thế Sát Thương & Thực Chiến</span>
                              </div>
                              <ul className="space-y-1.5 text-slate-200">
                                {fm.strengths.map((st, sIdx) => (
                                  <li key={sIdx} className="leading-relaxed">
                                    • {st}
                                  </li>
                                ))}
                              </ul>
                              <div className="pt-2 border-t border-emerald-500/20 space-y-1">
                                <div className="font-extrabold text-amber-300">
                                  Trận đánh tiêu biểu:
                                </div>
                                {fm.famousBattlesApplied.map((bt, bIdx) => (
                                  <p key={bIdx} className="text-slate-300 leading-relaxed">
                                    {bt}
                                  </p>
                                ))}
                              </div>
                            </div>

                            <div className="rounded-2xl border border-rose-500/25 bg-rose-950/15 p-3.5 space-y-1.5">
                              <div className="font-extrabold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                <span>Tử Huyệt & Phép Phá Trận</span>
                              </div>
                              <p className="text-slate-200 leading-relaxed">
                                {fm.weaknessesAndCounters}
                              </p>
                            </div>
                          </div>
                        </div>

                        {renderCrossLinks(fm.relatedWarIds, fm.relatedCommanderIds)}
                      </div>
                    </div>
                  </article>
                );
              })}

              <ProgressiveListFooter
                hasMore={formationsProgressive.hasMore}
                visibleCount={formationsProgressive.visibleCount}
                totalCount={formationsProgressive.totalCount}
                remainingCount={formationsProgressive.remainingCount}
                pageSize={formationsProgressive.pageSize}
                sentinelRef={formationsProgressive.sentinelRef}
                onLoadMore={formationsProgressive.loadMore}
                onShowAll={formationsProgressive.showAllNow}
                unitLabel="sa bàn trận đồ"
              />
            </div>
          )}
        </section>
      )}

      {/* ==================== SECTION II: 24 IMMORTAL MILITARY TREATISES ==================== */}
      {(sectionMode === 'all' || sectionMode === 'treatises') && (
        <section className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-amber-300 flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-amber-400 shrink-0" />
                <span>
                  Phần II — Tàng Kinh Các {MILITARY_TREATISES.length} Bộ Binh Pháp & Lý Luận Quân Sự Bất Hủ ({filteredTreatises.length})
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Đúc kết tư tưởng chiến lược, cấu trúc thiên chương, châm ngôn bất hủ và ứng dụng chiến trường của các bộ binh thư vĩ đại nhất Việt Nam, phương Đông và phương Tây.
              </p>
            </div>
          </div>

          {filteredTreatises.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-8 text-center text-sm text-slate-400">
              Không có bộ binh pháp nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {treatisesProgressive.visibleItems.map((tr: MilitaryTreatiseRecord, idx) => {
                const tradMeta = TREATISE_TRADITION_META[tr.tradition];
                const era = eraMap[tr.eraId];
                const flag = FLAG_REGISTRY[tr.flagCode];
                const isHi = highlightedId === tr.id;

                const audioText = `${tr.title}. Tác giả: ${tr.author}, thời kỳ ${tr.composedPeriod}. Châm ngôn bất hủ: ${tr.immortalMaxim}. Tư tưởng cốt lõi: ${tr.corePhilosophy}. Tầm ảnh hưởng lịch sử: ${tr.historicalInfluence}`;

                return (
                  <article
                    key={tr.id}
                    id={`military-art-${tr.id}`}
                    className={`cv-auto-card rounded-3xl border bg-gradient-to-b from-[#14192b] to-[#090d17] overflow-hidden shadow-xl flex flex-col justify-between transition-all scroll-mt-6 ${
                      isHi
                        ? 'border-amber-400 ring-2 ring-amber-400/35'
                        : 'border-slate-800/90 hover:border-amber-500/45'
                    }`}
                  >
                    <div>
                      {/* Treatise Card Header */}
                      <div className="px-5 py-3.5 bg-slate-950/90 border-b border-slate-800/85 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono-num text-xs font-extrabold">
                            BINH THƯ #{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${tradMeta.badgeClass}`}
                          >
                            {tradMeta.shortLabel}
                          </span>
                          {era && (
                            <span className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-900 text-slate-300 border border-slate-700">
                              {era.shortName}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-num font-bold text-sky-300">
                            {tr.composedPeriod}
                          </span>
                          <AudioGuideButton text={audioText} compact />
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 space-y-4">
                        {/* Title & Author */}
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {flag && (
                              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-xs font-bold text-amber-200">
                                <img
                                  src={flag.url}
                                  alt={flag.countryName}
                                  className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                                />
                                <span>{tr.polityOrCivilization}</span>
                              </span>
                            )}
                          </div>
                          <h4 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                            {tr.title}
                          </h4>
                          <div className="text-xs text-amber-300/90 font-bold">
                            Tác giả / Người sáng lập: {tr.author}
                          </div>
                          <div className="text-[11.5px] text-slate-400">
                            {tr.originalTitle}
                          </div>
                        </div>

                        {/* Immortal Maxim Quote */}
                        <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-r from-amber-500/15 to-amber-900/10 p-3.5 flex items-start gap-2.5">
                          <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-[13px] font-bold italic text-amber-100 leading-relaxed">
                            {tr.immortalMaxim}
                          </p>
                        </div>

                        {/* Structure & Core Philosophy */}
                        <div className="grid grid-cols-1 gap-3 text-xs">
                          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-1">
                            <div className="font-extrabold uppercase tracking-wider text-sky-300">
                              Cấu Trúc & Thiên Chương
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                              {tr.structureAndChapters}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-1">
                            <div className="font-extrabold uppercase tracking-wider text-amber-300">
                              Triết Lý Chiến Lược Trọng Tâm
                            </div>
                            <p className="text-slate-200 leading-relaxed">
                              {tr.corePhilosophy}
                            </p>
                          </div>
                        </div>

                        {/* Strategic Pillars */}
                        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-3.5 space-y-1.5 text-xs">
                          <div className="font-extrabold uppercase tracking-wider text-emerald-300">
                            Các Nguyên Tắc & Luận Điểm Bất Hủ
                          </div>
                          <ul className="space-y-1.5 text-slate-200">
                            {tr.strategicPillars.map((pl, pIdx) => (
                              <li key={pIdx} className="leading-relaxed">
                                • {pl}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Applications & Legacy */}
                        <div className="rounded-2xl border border-violet-500/25 bg-violet-950/15 p-3.5 space-y-2 text-xs">
                          <div>
                            <div className="font-extrabold uppercase tracking-wider text-violet-300 mb-1">
                              Ứng Dụng Thực Chiến Điển Hình
                            </div>
                            {tr.battlefieldApplications.map((app, aIdx) => (
                              <p
                                key={aIdx}
                                className="text-slate-200 leading-relaxed mb-1"
                              >
                                • {app}
                              </p>
                            ))}
                          </div>
                          <div className="pt-1.5 border-t border-violet-500/20">
                            <span className="font-extrabold text-amber-300">
                              Tầm ảnh hưởng hậu thế:{' '}
                            </span>
                            <span className="text-slate-300 leading-relaxed">
                              {tr.historicalInfluence}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5">
                      {renderCrossLinks(tr.relatedWarIds, tr.relatedCommanderIds)}
                    </div>
                  </article>
                );
              })}
            </div>

            <ProgressiveListFooter
              hasMore={treatisesProgressive.hasMore}
              visibleCount={treatisesProgressive.visibleCount}
              totalCount={treatisesProgressive.totalCount}
              remainingCount={treatisesProgressive.remainingCount}
              pageSize={treatisesProgressive.pageSize}
              sentinelRef={treatisesProgressive.sentinelRef}
              onLoadMore={treatisesProgressive.loadMore}
              onShowAll={treatisesProgressive.showAllNow}
              unitLabel="bộ binh pháp kinh điển"
            />
            </>
          )}
        </section>
      )}

      {/* ==================== SECTION III: 12 TACTICAL COUNTER-PAIRS MATRIX ==================== */}
      {(sectionMode === 'all' || sectionMode === 'counters') && (
        <section className="space-y-5 pt-2">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-xl sm:text-2xl font-extrabold text-rose-300 flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-rose-400 shrink-0" />
              <span>
                Phần III — Bàn Cờ Khắc Chế Chiến Thuật: 12 Cặp "Phá Trận" Kinh Điển Trong Lịch Sử
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Trong lịch sử quân sự không có trận đồ nào bất bại vĩnh viễn — mỗi đội hình thống trị đều thúc đẩy đối phương sáng tạo ra một trận pháp khắc chế trực diện.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {FORMATION_COUNTER_PAIRS.map((cp, idx) => {
              const linkedWar = cp.warId ? warMap[cp.warId] : undefined;
              return (
                <div
                  key={cp.id}
                  className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#13192c] to-[#090d18] p-5 space-y-3.5 shadow-lg flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 font-mono-num font-extrabold">
                        KHẮC CHẾ #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-amber-300 font-bold text-right">
                        {cp.historicalShowdown}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-3 space-y-1">
                        <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-rose-300">
                          Thế Trận Bị Hóa Giải
                        </div>
                        {cp.dominantId ? (
                          <button
                            type="button"
                            onClick={() => jumpToItem(cp.dominantId!, 'formation')}
                            className="text-left font-extrabold text-white hover:text-amber-300 underline decoration-dotted cursor-pointer leading-snug"
                          >
                            {cp.dominantFormationName}
                          </button>
                        ) : (
                          <div className="font-extrabold text-white leading-snug">
                            {cp.dominantFormationName}
                          </div>
                        )}
                      </div>

                      <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/25 p-3 space-y-1">
                        <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-300">
                          Trận Đồ Phá Giải Chiến Thắng
                        </div>
                        {cp.counterId ? (
                          <button
                            type="button"
                            onClick={() => jumpToItem(cp.counterId!, 'formation')}
                            className="text-left font-extrabold text-emerald-200 hover:text-amber-300 underline decoration-dotted cursor-pointer leading-snug"
                          >
                            {cp.counterFormationName}
                          </button>
                        ) : (
                          <div className="font-extrabold text-emerald-200 leading-snug">
                            {cp.counterFormationName}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-amber-200">Cơ chế phá trận: </strong>
                      {cp.mechanismOfCounter}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
                    {cp.counterId && (
                      <button
                        type="button"
                        onClick={() => jumpToItem(cp.counterId!, 'formation')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-200 hover:text-slate-950 border border-emerald-500/40 font-bold transition cursor-pointer"
                      >
                        <Crosshair className="w-3.5 h-3.5" />
                        <span>Xem Sa bàn 3 pha</span>
                      </button>
                    )}
                    {linkedWar && (
                      <button
                        type="button"
                        onClick={() => onSelectWar(linkedWar)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-500/40 font-bold transition cursor-pointer"
                      >
                        <Swords className="w-3.5 h-3.5" />
                        <span>Hồ sơ: {linkedWar.name.split('(')[0].trim()}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

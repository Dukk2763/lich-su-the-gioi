import React, { useEffect, useState } from 'react';
import { EraId, WarRecord } from '../types/history';
import { HISTORICAL_ERAS } from '../data/eras';
import { ALL_WARS, WAR_SCALE_META } from '../data/wars';
import { CULTURAL_MILESTONES } from '../data/culture';
import { ARCHITECTURAL_WONDERS } from '../data/architecture';
import { RELIGION_TRADITIONS } from '../data/religions';
import {
  Users,
  Cpu,
  Swords,
  Landmark,
  BookOpen,
  Sparkles,
  Calendar,
  ChevronRight,
} from 'lucide-react';

interface ErasTimelineViewProps {
  initialEraId?: string | null;
  onSelectWar: (war: WarRecord) => void;
  onJumpToModule: (tab: 'wars' | 'culture' | 'architecture' | 'religion') => void;
}

const CATEGORY_BADGES: Record<
  'war' | 'culture' | 'architecture' | 'religion' | 'politics',
  { label: string; classes: string }
> = {
  war: {
    label: '⚔ Quân sự & Chiến tranh',
    classes: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  culture: {
    label: '📜 Văn hóa & Khoa học',
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  architecture: {
    label: '🏛 Kiến trúc',
    classes: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  religion: {
    label: '☸ Tín ngưỡng & Tôn giáo',
    classes: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
  },
  politics: {
    label: '👑 Biến cố Đế chế',
    classes: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
};

export const ErasTimelineView: React.FC<ErasTimelineViewProps> = ({
  initialEraId = null,
  onSelectWar,
  onJumpToModule,
}) => {
  const [selectedEraId, setSelectedEraId] = useState<EraId>(() => {
    const found = HISTORICAL_ERAS.find((e) => e.id === initialEraId);
    return found ? found.id : 'stone-age';
  });
  const [eventCategoryFilter, setEventCategoryFilter] = useState<
    'all' | 'war' | 'culture' | 'architecture' | 'religion' | 'politics'
  >('all');

  useEffect(() => {
    if (initialEraId) {
      const found = HISTORICAL_ERAS.find((e) => e.id === initialEraId);
      if (found) {
        setSelectedEraId(found.id);
        setEventCategoryFilter('all');
      }
    }
  }, [initialEraId]);

  const activeEra =
    HISTORICAL_ERAS.find((e) => e.id === selectedEraId) || HISTORICAL_ERAS[0];

  const eraWars = ALL_WARS.filter((w) => w.eraId === activeEra.id);
  const eraCulture = CULTURAL_MILESTONES.filter((c) => c.eraId === activeEra.id);
  const eraArch = ARCHITECTURAL_WONDERS.filter((a) => a.eraId === activeEra.id);
  const eraReligions = RELIGION_TRADITIONS.filter((r) => r.eraId === activeEra.id);

  const visibleEvents = activeEra.timelineEvents.filter(
    (ev) => eventCategoryFilter === 'all' || ev.category === eventCategoryFilter
  );

  return (
    <div className="space-y-8">
      {/* 8-Era Master Horizontal Selector */}
      <div className="rounded-3xl border border-amber-500/25 bg-[#0d121f] p-4 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Trục Phân Kỳ 8 Đại Kỷ Nguyên Nhân Loại (3.300.000 TCN – 12/2026)
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Chọn một kỷ nguyên để khám phá toàn diện Chiến tranh – Văn hóa – Kiến trúc – Tôn giáo
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
          {HISTORICAL_ERAS.map((era) => {
            const isSelected = era.id === selectedEraId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => {
                  setSelectedEraId(era.id);
                  setEventCategoryFilter('all');
                }}
                className={`text-left rounded-2xl p-3 border transition-all ${
                  isSelected
                    ? 'bg-gradient-to-b from-amber-500/20 to-slate-900 border-amber-400 shadow-lg ring-1 ring-amber-400/40'
                    : 'bg-slate-950/75 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono-num text-amber-400 font-bold mb-1">
                  <span>KỶ NGUYÊN 0{era.order}</span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: era.accentHex }}
                  />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                  {era.shortName}
                </div>
                <div className="text-[10px] font-mono-num text-slate-400 mt-1 line-clamp-1">
                  {era.periodDisplay}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Era Portrait */}
      <div
        id="active-dossier-workspace"
        className="scroll-mt-24 rounded-3xl border border-slate-800 bg-gradient-to-br from-[#131a2c] via-[#0e1320] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-7"
      >
        {/* Era Title & Dates */}
        <div className="border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-mono-num font-bold mb-3">
            Kỷ nguyên {activeEra.order}/8 • {activeEra.periodDisplay}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {activeEra.name}
          </h2>
          <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-1.5">
            {activeEra.subtitle}
          </p>
          <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed">
            {activeEra.summary}
          </p>
        </div>

        {/* 3 Civilizational Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
              <Users className="w-4 h-4" />
              Quy mô Dân số Thế giới
            </div>
            <p className="text-sm font-semibold text-white leading-relaxed">
              {activeEra.worldPopulation}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1.5">
              <Cpu className="w-4 h-4" />
              Công nghệ & Nền tảng Kỹ thuật
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {activeEra.dominantTech}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 mb-1.5">
              <Swords className="w-4 h-4" />
              Hình thái Chiến tranh Chủ đạo
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {activeEra.militaryParadigm}
            </p>
          </div>
        </div>

        {/* 3 Sub-Periods Breakdown */}
        <div>
          <h3 className="text-base sm:text-lg font-bold text-amber-300 mb-3">
            Phân Kỳ Chi Tiết Trong Kỷ Nguyên
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {activeEra.subPeriods.map((sp, idx) => (
              <div
                key={sp.name}
                className="rounded-2xl bg-[#111726] border border-slate-800/90 p-5"
              >
                <div className="text-xs font-mono-num font-bold text-amber-400 mb-1">
                  Giai đoạn {activeEra.order}.{idx + 1} • {sp.range}
                </div>
                <h4 className="text-base font-bold text-white mb-2">{sp.name}</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {sp.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Synchronized Multi-Track Timeline of the Era */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Biên Niên Sự Kiện Đa Lĩnh Vực ({visibleEvents.length} cột mốc tiêu biểu)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                ['all', 'war', 'culture', 'architecture', 'religion', 'politics'] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setEventCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    eventCategoryFilter === cat
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {cat === 'all'
                    ? 'Tất cả'
                    : cat === 'war'
                    ? '⚔ Chiến tranh'
                    : cat === 'culture'
                    ? '📜 Văn hóa'
                    : cat === 'architecture'
                    ? '🏛 Kiến trúc'
                    : cat === 'religion'
                    ? '☸ Tôn giáo'
                    : '👑 Chính trị'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative pl-6 border-l-2 border-amber-500/35 space-y-4">
            {visibleEvents.map((ev, i) => {
              const badge = CATEGORY_BADGES[ev.category];
              return (
                <div
                  key={`${ev.title}-${i}`}
                  className="relative rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 hover:border-amber-500/40 transition"
                >
                  <span
                    className="absolute -left-[31px] top-5 w-3.5 h-3.5 rounded-full border-2 border-slate-950"
                    style={{ backgroundColor: activeEra.accentHex }}
                  />
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono-num text-xs font-extrabold text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/25">
                      {ev.yearDisplay}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.classes}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    {ev.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    {ev.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Linked Dossiers within this Era */}
        <div className="pt-4 border-t border-slate-800 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-rose-300 flex items-center gap-2">
                <Swords className="w-4 h-4" />
                Các Cuộc Chiến Tranh Thuộc {activeEra.shortName} ({eraWars.length} hồ sơ có bản đồ)
              </h3>
              <button
                type="button"
                onClick={() => onJumpToModule('wars')}
                className="text-xs text-amber-400 hover:underline font-semibold inline-flex items-center gap-1"
              >
                Mở Kho Chiến tranh <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {eraWars.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWar(w)}
                  className="text-left rounded-xl bg-slate-950/90 border border-slate-800 hover:border-rose-500/60 p-3.5 transition group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        WAR_SCALE_META[w.scale].badgeClass
                      }`}
                    >
                      {WAR_SCALE_META[w.scale].shortLabel}
                    </span>
                    <span className="text-[11px] font-mono-num text-slate-400">
                      {w.durationDays < 1 ? '38 phút' : w.dateDisplay.slice(0, 18)}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-amber-300 transition line-clamp-1">
                    {w.name}
                  </div>
                  <div className="text-xs text-rose-300 mt-1 truncate">
                    Thương vong: {w.stats.totalDeathsEstimate}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Linked Culture, Architecture, Religion Pills */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Văn hóa & Tri thức ({eraCulture.length})
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToModule('culture')}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  Xem hết →
                </button>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {eraCulture.map((c) => (
                  <li key={c.id} className="truncate">
                    • {c.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5" />
                  Tuyệt tác Kiến trúc ({eraArch.length})
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToModule('architecture')}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  Xem hết →
                </button>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {eraArch.map((a) => (
                  <li key={a.id} className="truncate">
                    • {a.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Tín ngưỡng & Tôn giáo ({eraReligions.length})
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToModule('religion')}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  Xem hết →
                </button>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {eraReligions.map((r) => (
                  <li key={r.id} className="truncate">
                    • {r.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

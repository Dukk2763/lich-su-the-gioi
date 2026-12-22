import React, { useMemo, useState } from 'react';
import {
  Clock,
  Plus,
  Search,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';
import type { CommanderProfile } from '../data/commanders';
import type { WarRecord } from '../types/history';
import {
  getCachedCommanders,
  getCachedWars,
  loadAllWars,
  loadCommanders,
  useIdleDataset,
} from '../utils/lazyData';
import { formatYearVi, normalizeSearchVi, parsePeriodRangeVi } from '../utils/yearParser';

interface HistoricalOverlapViewProps {
  onSelectCommander: (cmd: CommanderProfile) => void;
  onSelectWar: (war: WarRecord) => void;
}

interface ParsedFigure {
  cmd: CommanderProfile;
  birth: number;
  death: number;
  searchNorm: string;
}

const EMPTY_COMMANDERS: CommanderProfile[] = [];
const EMPTY_WARS: WarRecord[] = [];

const PRESET_GROUPS: { label: string; keywords: string[] }[] = [
  {
    label: 'Quang Trung • Napoleon • Washington',
    keywords: ['quang trung', 'napoleon bonaparte', 'george washington'],
  },
  {
    label: 'Trần Hưng Đạo • Hốt Tất Liệt • Edward I',
    keywords: ['tran hung dao', 'hot tat liet', 'edward i'],
  },
  {
    label: 'Tào Tháo • Gia Cát Lượng • Lưu Bị • Tôn Quyền',
    keywords: ['tao thao', 'gia cat luong', 'luu bi', 'ton quyen'],
  },
  {
    label: 'Võ Nguyên Giáp • Zhukov • Patton • Montgomery',
    keywords: ['vo nguyen giap', 'georgy zhukov', 'george s patton', 'bernard montgomery'],
  },
  {
    label: 'Julius Caesar • Pompey • Cleopatra',
    keywords: ['julius caesar', 'pompey', 'cleopatra'],
  },
  {
    label: 'Lý Thường Kiệt • William the Conqueror • Nhạc Phi',
    keywords: ['ly thuong kiet', 'william', 'nhac phi'],
  },
];

const BAR_COLORS = [
  { bg: 'bg-amber-500/80', border: 'border-amber-400', text: 'text-amber-300' },
  { bg: 'bg-sky-500/80', border: 'border-sky-400', text: 'text-sky-300' },
  { bg: 'bg-emerald-500/80', border: 'border-emerald-400', text: 'text-emerald-300' },
  { bg: 'bg-rose-500/80', border: 'border-rose-400', text: 'text-rose-300' },
  { bg: 'bg-violet-500/80', border: 'border-violet-400', text: 'text-violet-300' },
];

export const HistoricalOverlapView: React.FC<HistoricalOverlapViewProps> = ({
  onSelectCommander,
  onSelectWar,
}) => {
  const commanders = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );
  const allWars = useIdleDataset(getCachedWars, loadAllWars, EMPTY_WARS);

  const figures: ParsedFigure[] = useMemo(() => {
    const out: ParsedFigure[] = [];
    for (const cmd of commanders) {
      const range = parsePeriodRangeVi(cmd.lifespan);
      if (!range) continue;
      const [birth, death] = range;
      if (death <= birth || death - birth > 125 || death - birth < 10) continue;
      out.push({
        cmd,
        birth,
        death,
        searchNorm: normalizeSearchVi(
          `${cmd.name} ${cmd.originalOrAltName} ${cmd.allegiance} ${cmd.title}`
        ),
      });
    }
    return out;
  }, [commanders]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  // Auto-seed default comparison once dataset loads
  const effectiveIds = useMemo(() => {
    if (selectedIds.length > 0) return selectedIds;
    if (figures.length === 0) return [];
    const defaultKeys = PRESET_GROUPS[0].keywords;
    const found: string[] = [];
    for (const kw of defaultKeys) {
      const hit = figures.find((f) => f.searchNorm.includes(kw));
      if (hit && !found.includes(hit.cmd.id)) found.push(hit.cmd.id);
    }
    return found.length >= 2
      ? found
      : figures.slice(0, 3).map((f) => f.cmd.id);
  }, [selectedIds, figures]);

  const selectedFigures = useMemo(
    () =>
      effectiveIds
        .map((id) => figures.find((f) => f.cmd.id === id))
        .filter((x): x is ParsedFigure => Boolean(x)),
    [effectiveIds, figures]
  );

  const searchMatches = useMemo(() => {
    const q = normalizeSearchVi(search);
    if (!q) return [];
    return figures
      .filter(
        (f) => f.searchNorm.includes(q) && !effectiveIds.includes(f.cmd.id)
      )
      .slice(0, 10);
  }, [search, figures, effectiveIds]);

  const applyPreset = (keywords: string[]) => {
    const found: string[] = [];
    for (const kw of keywords) {
      const hit = figures.find((f) => f.searchNorm.includes(kw));
      if (hit && !found.includes(hit.cmd.id)) found.push(hit.cmd.id);
    }
    if (found.length > 0) setSelectedIds(found);
  };

  const addFigure = (id: string) => {
    if (effectiveIds.includes(id) || effectiveIds.length >= 5) return;
    setSelectedIds([...effectiveIds, id]);
    setSearch('');
  };

  const removeFigure = (id: string) => {
    const next = effectiveIds.filter((x) => x !== id);
    if (next.length > 0) setSelectedIds(next);
  };

  // Timeline axis bounds & shared intersection
  const timelineMetrics = useMemo(() => {
    if (selectedFigures.length === 0) {
      return null;
    }
    const minBirth = Math.min(...selectedFigures.map((f) => f.birth));
    const maxDeath = Math.max(...selectedFigures.map((f) => f.death));
    const pad = Math.max(5, Math.round((maxDeath - minBirth) * 0.06));
    const axisMin = minBirth - pad;
    const axisMax = maxDeath + pad;
    const span = Math.max(1, axisMax - axisMin);

    const commonStart = Math.max(...selectedFigures.map((f) => f.birth));
    const commonEnd = Math.min(...selectedFigures.map((f) => f.death));
    const commonYears = commonEnd >= commonStart ? commonEnd - commonStart : 0;

    // Pairwise overlaps
    const pairs: {
      a: ParsedFigure;
      b: ParsedFigure;
      overlapYears: number;
      start: number;
      end: number;
      gapYears: number;
    }[] = [];

    for (let i = 0; i < selectedFigures.length; i++) {
      for (let j = i + 1; j < selectedFigures.length; j++) {
        const a = selectedFigures[i];
        const b = selectedFigures[j];
        const s = Math.max(a.birth, b.birth);
        const e = Math.min(a.death, b.death);
        if (e >= s) {
          pairs.push({ a, b, overlapYears: e - s, start: s, end: e, gapYears: 0 });
        } else {
          pairs.push({ a, b, overlapYears: 0, start: 0, end: 0, gapYears: s - e });
        }
      }
    }

    // Wars that took place during the combined span
    const concurrentWars = allWars
      .filter((w) => w.endYear >= minBirth && w.startYear <= maxDeath)
      .slice(0, 8);

    return {
      axisMin,
      axisMax,
      span,
      commonStart,
      commonEnd,
      commonYears,
      pairs,
      concurrentWars,
    };
  }, [selectedFigures, allWars]);

  return (
    <div className="space-y-6">
      {/* Editorial Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
            <Clock className="w-3.5 h-3.5" />
            <span>Đối chiếu Giao thời Nhân vật Lịch sử</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-100">
            Họ Có Sống Cùng Thời Không?
          </h2>
          <p className="text-sm text-stone-400 max-w-3xl">
            Chọn tối đa 5 danh tướng hoặc nhân vật lịch sử để đối chiếu trực quan quãng đời, số năm sống cùng thời và các cuộc chiến lớn xảy ra trong khoảng giao thời đó.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-800/80">
          <span className="text-[11px] font-semibold text-stone-400 inline-flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-amber-400" /> Gợi ý thú vị:
          </span>
          {PRESET_GROUPS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.keywords)}
              className="px-2.5 py-1 rounded-md bg-[#1b1a17] hover:bg-amber-500/15 border border-stone-800 hover:border-amber-500/45 text-xs text-stone-300 hover:text-amber-200 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Search & Add Figure */}
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              effectiveIds.length >= 5
                ? 'Đã đạt tối đa 5 nhân vật (bỏ bớt 1 người để thêm mới)...'
                : 'Thêm nhân vật để so sánh (vd: Trần Hưng Đạo, Napoleon, Quang Trung, Alexander...)'
            }
            disabled={effectiveIds.length >= 5}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#11100f] border border-stone-800 text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500/60"
          />
          {searchMatches.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1 z-30 rounded-lg border border-stone-700 bg-[#181715] shadow-xl max-h-64 overflow-y-auto divide-y divide-stone-800/80">
              {searchMatches.map((f) => (
                <button
                  key={f.cmd.id}
                  type="button"
                  onClick={() => addFigure(f.cmd.id)}
                  className="w-full text-left px-3 py-2 hover:bg-amber-500/15 flex items-center justify-between gap-2 text-xs cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-stone-100 truncate">
                      {f.cmd.name}
                    </div>
                    <div className="text-[11px] text-stone-400 truncate">
                      {f.cmd.allegiance} • {f.cmd.lifespan}
                    </div>
                  </div>
                  <Plus className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Lifespan Gantt Chart */}
      {!timelineMetrics ? (
        <div className="rounded-xl border border-stone-800 bg-[#151412] p-10 text-center text-sm text-stone-400">
          Đang tải dữ liệu niên đại nhân vật lịch sử...
        </div>
      ) : (
        <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-5">
          {/* Overall Verdict Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <Users className="w-4 h-4 text-amber-400 shrink-0" />
              {timelineMetrics.commonYears > 0 ? (
                <div className="text-sm text-stone-200">
                  Cả <strong className="text-amber-300">{selectedFigures.length} nhân vật</strong>{' '}
                  cùng sống chung trên Trái Đất trong{' '}
                  <strong className="text-emerald-300 font-mono-num">
                    {timelineMetrics.commonYears} năm
                  </strong>{' '}
                  ({formatYearVi(timelineMetrics.commonStart)} –{' '}
                  {formatYearVi(timelineMetrics.commonEnd)})
                </div>
              ) : (
                <div className="text-sm text-stone-300">
                  Cả {selectedFigures.length} nhân vật <strong>không cùng sống chung</strong> một thời điểm duy nhất (xem chi tiết từng cặp bên dưới).
                </div>
              )}
            </div>
            <div className="text-xs font-mono-num text-stone-400">
              Khung trục: {formatYearVi(timelineMetrics.axisMin)} →{' '}
              {formatYearVi(timelineMetrics.axisMax)}
            </div>
          </div>

          {/* Visual Lifespan Bars */}
          <div className="relative space-y-3 py-2">
            {/* Shared overlap highlight column */}
            {timelineMetrics.commonYears > 0 && (
              <div
                className="pointer-events-none hidden sm:block absolute top-0 bottom-0 bg-emerald-500/10 border-x border-emerald-500/35 z-0"
                style={{
                  left: `${
                    ((timelineMetrics.commonStart - timelineMetrics.axisMin) /
                      timelineMetrics.span) *
                    100
                  }%`,
                  width: `${
                    (timelineMetrics.commonYears / timelineMetrics.span) * 100
                  }%`,
                }}
              />
            )}

            {selectedFigures.map((fig, idx) => {
              const color = BAR_COLORS[idx % BAR_COLORS.length];
              const leftPct =
                ((fig.birth - timelineMetrics.axisMin) / timelineMetrics.span) *
                100;
              const widthPct = Math.max(
                2,
                ((fig.death - fig.birth) / timelineMetrics.span) * 100
              );

              return (
                <div key={fig.cmd.id} className="relative z-10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectCommander(fig.cmd)}
                      className="inline-flex items-center gap-2 font-semibold text-stone-100 hover:text-amber-300 transition-colors cursor-pointer min-w-0"
                    >
                      <span className={`font-mono-num ${color.text}`}>
                        #{idx + 1}
                      </span>
                      <span className="truncate">{fig.cmd.name}</span>
                      <span className="text-[11px] font-mono-num text-stone-400 shrink-0">
                        ({formatYearVi(fig.birth)} – {formatYearVi(fig.death)}, {fig.death - fig.birth} tuổi)
                      </span>
                    </button>
                    {selectedFigures.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeFigure(fig.cmd.id)}
                        className="p-1 rounded text-stone-500 hover:text-rose-400 cursor-pointer"
                        title="Bỏ khỏi so sánh"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="relative h-7 rounded-md bg-[#100f0e] border border-stone-800/90 overflow-hidden">
                    <div
                      className={`absolute top-1 bottom-1 rounded ${color.bg} border ${color.border} flex items-center px-2 overflow-hidden`}
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                      }}
                    >
                      <span className="text-[10px] font-bold text-stone-950 truncate">
                        {fig.cmd.allegiance}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pairwise Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-3 border-t border-stone-800">
            {timelineMetrics.pairs.map((p, i) => (
              <div
                key={i}
                className="rounded-lg border border-stone-800 bg-[#11100f] p-3 text-xs space-y-1"
              >
                <div className="font-semibold text-stone-200 truncate">
                  {p.a.cmd.name} ↔ {p.b.cmd.name}
                </div>
                {p.overlapYears > 0 ? (
                  <div className="text-emerald-400 font-medium">
                    Sống cùng thời <strong className="font-mono-num">{p.overlapYears} năm</strong> ({formatYearVi(p.start)} – {formatYearVi(p.end)})
                  </div>
                ) : (
                  <div className="text-stone-400">
                    Cách nhau <strong className="font-mono-num text-amber-300">{p.gapYears} năm</strong> (không giao thời)
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Concurrent Wars */}
          {timelineMetrics.concurrentWars.length > 0 && (
            <div className="pt-3 border-t border-stone-800 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 inline-flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5 text-amber-400" />
                Chiến dịch lớn diễn ra trong khung thời gian này:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {timelineMetrics.concurrentWars.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWar(w)}
                    className="px-2.5 py-1 rounded-md bg-[#1a1916] hover:bg-amber-500/15 border border-stone-800 hover:border-amber-500/45 text-xs text-stone-200 hover:text-amber-200 transition-colors cursor-pointer"
                  >
                    {w.name} <span className="text-stone-500 font-mono-num">({w.dateDisplay})</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

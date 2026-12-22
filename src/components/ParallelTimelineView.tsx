import React, { useEffect, useMemo, useState } from 'react';
import {
  CONTINENT_META,
  ContinentId,
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { ALL_WARS } from '../data/wars';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import { WORLD_WONDERS } from '../data/worldWonders';
import { HISTORICAL_ERAS } from '../data/eras';
import { WarRecord } from '../types/history';
import {
  formatYearVi,
  parsePeriodRangeVi,
  resolveMonarchPersonalSpan,
} from '../utils/yearParser';
import {
  classifyActiveRulersHeadingAtYear,
  classifyCountryTerminology,
  isIndividualRulerRoyal,
} from '../utils/polityTerminology';
import {
  Clock,
  Crown,
  Flame,
  Gem,
  Globe2,
  Lightbulb,
  Swords,
  ChevronLeft,
  ChevronRight,
  Layers,
  Landmark,
} from 'lucide-react';

interface ParallelTimelineViewProps {
  initialYear?: number;
  onYearChange?: (year: number) => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onSelectWar: (war: WarRecord) => void;
  onNavigateTab: (tab: 'achievements' | 'wonders') => void;
}

interface ParsedMonarchSpan {
  name: string;
  reign: string;
  title: string;
  achievement: string;
  start: number;
  end: number;
  isMacroPeriod: boolean;
}

interface ParsedDynastySpan {
  dynastyName: string;
  period: string;
  start: number;
  end: number;
  monarchs: ParsedMonarchSpan[];
}

interface ParsedMilestoneSpan {
  eraOrDynastyName: string;
  period: string;
  highlights: string;
  start: number;
  end: number;
  dynasties: ParsedDynastySpan[];
  plainRulers: ParsedMonarchSpan[];
}

interface ParsedCountryTimeline {
  country: CountryHistoryRecord;
  milestones: ParsedMilestoneSpan[];
}

const KEY_CIVILIZATION_IDS = [
  'VNM', // Việt Nam
  'CHN', // Trung Quốc
  'JPN', // Nhật Bản
  'KOR', // Hàn Quốc / Triều Tiên
  'IND', // Ấn Độ
  'IRN', // Iran / Ba Tư
  'EGY', // Ai Cập
  'TUR', // Thổ Nhĩ Kỳ / Anatolia / Ottoman
  'GRC', // Hy Lạp / Đông La Mã
  'ITA', // Ý / La Mã
  'FRA', // Pháp
  'GBR', // Vương quốc Anh
  'DEU', // Đức / La Mã Thần thánh
  'RUS', // Nga
  'USA', // Hoa Kỳ
  'MEX', // Mexico / Maya – Aztec
];

const YEAR_PRESETS: { year: number; label: string; highlight: string }[] = [
  {
    year: -2560,
    label: '2560 TCN',
    highlight: 'Pharaoh Khufu xây Đại Kim tự tháp Giza • Văn minh Lưỡng Hà & Hồng Bàng cổ đại',
  },
  {
    year: -506,
    label: '506 TCN',
    highlight: 'Xuân Thu (Tôn Vũ phá Sở trận Bá Cử, Khổng Tử) • Phật Thích Ca • Dân chủ Athens • Đế chế Ba Tư Darius I',
  },
  {
    year: -221,
    label: '221 TCN',
    highlight: 'Tần Thủy Hoàng thống nhất Trung Hoa • Âu Lạc An Dương Vương • Đêm trước Chiến tranh Punic II (Hannibal vs La Mã)',
  },
  {
    year: 40,
    label: 'Năm 40',
    highlight: 'Hai Bà Trưng khởi nghĩa giành độc lập tại Lĩnh Nam • Hoàng đế Caligula (La Mã) • Hán Quang Vũ Đế (Đông Hán)',
  },
  {
    year: 938,
    label: 'Năm 938',
    highlight: 'Ngô Quyền đại thắng Bạch Đằng chấm dứt Bắc thuộc • Ngũ Đại Thập Quốc • Đế quốc Byzantine • Kỷ nguyên Viking',
  },
  {
    year: 1077,
    label: 'Năm 1077',
    highlight: 'Lý Thường Kiệt đại thắng Như Nguyệt • Tống Thần Tông (Vương An Thạch) • Vua Anh William Kẻ Chinh Phạt',
  },
  {
    year: 1288,
    label: 'Năm 1288',
    highlight: 'Trần Nhân Tông & Hưng Đạo Vương đại thắng Bạch Đằng • Hốt Tất Liệt Nhà Nguyên • Mạc phủ Kamakura • Vua Edward I (Anh)',
  },
  {
    year: 1428,
    label: 'Năm 1428',
    highlight: 'Lê Lợi đăng cơ lập Nhà Hậu Lê • Nhà Minh Tuyên Đức • Jeanne d’Arc trong Chiến tranh Trăm Năm • Đế chế Aztec & Inca trỗi dậy',
  },
  {
    year: 1453,
    label: 'Năm 1453',
    highlight: 'Sultan Mehmed II hạ thành Constantinople • Kết thúc Chiến tranh Trăm Năm Anh – Pháp • Lê Nhân Tông (Đại Việt)',
  },
  {
    year: 1789,
    label: 'Năm 1789',
    highlight: 'Quang Trung đại phá 29 vạn quân Thanh • Đại Cách mạng Pháp bùng nổ • George Washington làm Tổng thống đầu tiên của Mỹ',
  },
  {
    year: 1868,
    label: 'Năm 1868',
    highlight: 'Minh Trị Duy Tân tại Nhật Bản • Vua Tự Đức (Nhà Nguyễn) • Bismarck thống nhất Đức • Thời kỳ Tái thiết Mỹ',
  },
  {
    year: 1914,
    label: 'Năm 1914',
    highlight: 'Chiến tranh Thế giới Thứ nhất bùng nổ • Khánh thành Kênh đào Panama',
  },
  {
    year: 1945,
    label: 'Năm 1945',
    highlight: 'Cách mạng Tháng Tám & Khai sinh Nước Việt Nam Dân chủ Cộng hòa • Kết thúc Thế chiến II • Bình minh Kỷ nguyên Hạt nhân',
  },
  {
    year: 2026,
    label: '12/2026',
    highlight: 'Thế giới Đương đại 2026 • Kỷ nguyên Trí tuệ Nhân tạo Đa phương thức, Điện toán Lượng tử & Kiến trúc Địa chính trị Đa cực',
  },
];

export const ParallelTimelineView: React.FC<ParallelTimelineViewProps> = ({
  initialYear = 1288,
  onYearChange,
  onSelectCountry,
  onSelectWar,
  onNavigateTab,
}) => {
  const [selectedYear, setSelectedYear] = useState<number>(initialYear);
  const [manualNumber, setManualNumber] = useState<string>(
    String(Math.abs(initialYear))
  );
  const [manualEra, setManualEra] = useState<'TCN' | 'SCN'>(
    initialYear < 0 ? 'TCN' : 'SCN'
  );
  const [showAllCountries, setShowAllCountries] = useState<boolean>(false);
  const [continentFilter, setContinentFilter] = useState<ContinentId | 'all'>('all');

  useEffect(() => {
    setSelectedYear(initialYear);
    setManualNumber(String(Math.abs(initialYear)));
    setManualEra(initialYear < 0 ? 'TCN' : 'SCN');
  }, [initialYear]);

  const applyYear = (yr: number) => {
    const clamped = Math.max(-3000, Math.min(2026, Math.round(yr)));
    setSelectedYear(clamped);
    setManualNumber(String(Math.abs(clamped)));
    setManualEra(clamped < 0 ? 'TCN' : 'SCN');
    onYearChange?.(clamped);
  };

  const handleManualJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(manualNumber, 10);
    if (Number.isNaN(num)) return;
    const signed = manualEra === 'TCN' ? -Math.abs(num) : Math.abs(num);
    applyYear(signed);
  };

  // Pre-parse all 242 country timelines once
  const parsedCatalog = useMemo<Record<string, ParsedCountryTimeline>>(() => {
    const out: Record<string, ParsedCountryTimeline> = {};
    for (const c of WORLD_COUNTRIES_HISTORY) {
      const milestones: ParsedMilestoneSpan[] = c.timeline.map((ms) => {
        const msBounds = parsePeriodRangeVi(ms.period) || [-3500, 2026];
        const dynasties: ParsedDynastySpan[] = (ms.dynasties || []).map((d) => {
          const dBounds = parsePeriodRangeVi(d.period) || msBounds;
          const monarchs: ParsedMonarchSpan[] = d.monarchs
            .map((m) => {
              const rSpan = resolveMonarchPersonalSpan(
                m.reign,
                m.name,
                m.achievement
              );
              if (!rSpan) return null;
              return {
                name: m.name,
                reign: m.reign,
                title: m.title,
                achievement: m.achievement,
                start: rSpan.start,
                end: rSpan.end,
                isMacroPeriod: rSpan.isMacroPeriod,
              };
            })
            .filter((x): x is ParsedMonarchSpan => x !== null);
          return {
            dynastyName: d.dynastyName,
            period: d.period,
            start: dBounds[0],
            end: dBounds[1],
            monarchs,
          };
        });

        const plainRulers: ParsedMonarchSpan[] = (ms.rulers || [])
          .map((m) => {
            const rSpan = resolveMonarchPersonalSpan(
              m.reign,
              m.name,
              m.achievement
            );
            if (!rSpan) return null;
            return {
              name: m.name,
              reign: m.reign,
              title: m.title,
              achievement: m.achievement,
              start: rSpan.start,
              end: rSpan.end,
              isMacroPeriod: rSpan.isMacroPeriod,
            };
          })
          .filter((x): x is ParsedMonarchSpan => x !== null);

        return {
          eraOrDynastyName: ms.eraOrDynastyName,
          period: ms.period,
          highlights: ms.highlights,
          start: msBounds[0],
          end: msBounds[1],
          dynasties,
          plainRulers,
        };
      });

      out[c.id] = { country: c, milestones };
    }
    return out;
  }, []);

  // Resolve snapshot for a single country at selectedYear
  const resolveCountryAtYear = (countryId: string, year: number) => {
    const entry = parsedCatalog[countryId];
    if (!entry) return null;

    const activeMilestones = entry.milestones.filter(
      (m) => year >= m.start && year <= m.end
    );
    const chosenMs =
      activeMilestones[activeMilestones.length - 1] ||
      entry.milestones.find((m) => year >= m.start - 50 && year <= m.end + 50) ||
      null;

    const activeDynasties: ParsedDynastySpan[] = [];
    const exactMonarchs: { monarch: ParsedMonarchSpan; dynastyLabel: string }[] = [];
    const macroPeriodMonarchs: {
      monarch: ParsedMonarchSpan;
      dynastyLabel: string;
    }[] = [];

    for (const ms of entry.milestones) {
      for (const d of ms.dynasties) {
        const dynastyMatchesYear = year >= d.start && year <= d.end;
        if (dynastyMatchesYear) {
          activeDynasties.push(d);
        }
        for (const m of d.monarchs) {
          if (year >= m.start && year <= m.end) {
            if (!m.isMacroPeriod) {
              exactMonarchs.push({ monarch: m, dynastyLabel: d.dynastyName });
            } else if (dynastyMatchesYear) {
              macroPeriodMonarchs.push({
                monarch: m,
                dynastyLabel: d.dynastyName,
              });
            }
          }
        }
      }
      if (ms.dynasties.length === 0) {
        for (const m of ms.plainRulers) {
          if (year >= m.start && year <= m.end) {
            if (!m.isMacroPeriod) {
              exactMonarchs.push({
                monarch: m,
                dynastyLabel: ms.eraOrDynastyName,
              });
            } else {
              macroPeriodMonarchs.push({
                monarch: m,
                dynastyLabel: ms.eraOrDynastyName,
              });
            }
          }
        }
      }
    }

    return {
      country: entry.country,
      milestone: chosenMs,
      activeDynasties,
      activeMonarchs: exactMonarchs,
      macroPeriodMonarchs,
    };
  };

  const keySnapshots = useMemo(
    () =>
      KEY_CIVILIZATION_IDS.map((id) => resolveCountryAtYear(id, selectedYear)).filter(
        (x): x is NonNullable<ReturnType<typeof resolveCountryAtYear>> => x !== null
      ),
    [selectedYear, parsedCatalog]
  );

  const otherCountrySnapshots = useMemo(() => {
    if (!showAllCountries) return [];
    const keySet = new Set(KEY_CIVILIZATION_IDS);
    return WORLD_COUNTRIES_HISTORY.filter(
      (c) =>
        !keySet.has(c.id) &&
        (continentFilter === 'all' || c.continentId === continentFilter)
    )
      .map((c) => resolveCountryAtYear(c.id, selectedYear))
      .filter(
        (x): x is NonNullable<ReturnType<typeof resolveCountryAtYear>> =>
          x !== null && (x.milestone !== null || x.activeMonarchs.length > 0)
      );
  }, [showAllCountries, continentFilter, selectedYear, parsedCatalog]);

  const activeEra = useMemo(
    () =>
      HISTORICAL_ERAS.find(
        (e) => selectedYear >= e.startYear && selectedYear <= e.endYear
      ) || HISTORICAL_ERAS[HISTORICAL_ERAS.length - 1],
    [selectedYear]
  );

  // Wars active RIGHT AT selectedYear, or close within ±20 years
  const activeOrNearbyWars = useMemo(() => {
    const exact = ALL_WARS.filter(
      (w) => selectedYear >= w.startYear && selectedYear <= w.endYear
    );
    const nearby = ALL_WARS.filter(
      (w) =>
        !(selectedYear >= w.startYear && selectedYear <= w.endYear) &&
        Math.min(
          Math.abs(selectedYear - w.startYear),
          Math.abs(selectedYear - w.endYear)
        ) <= (selectedYear < 0 ? 60 : 18)
    );
    return { exact, nearby: nearby.slice(0, 6) };
  }, [selectedYear]);

  // Nearby Human Achievements & World Wonders built up to / around selectedYear
  const nearbyAchievementsAndWonders = useMemo(() => {
    const windowSpan = selectedYear < 0 ? 350 : selectedYear < 1500 ? 120 : 40;
    const achs = HUMAN_ACHIEVEMENTS.filter(
      (a) => Math.abs(a.yearNumeric - selectedYear) <= windowSpan
    );
    const wonders = WORLD_WONDERS.filter(
      (w) =>
        w.category !== 'natural-7' &&
        Math.abs(w.sortYear - selectedYear) <= windowSpan
    );
    return { achs, wonders };
  }, [selectedYear]);

  const activePreset = YEAR_PRESETS.find((p) => p.year === selectedYear);

  return (
    <div className="space-y-7">
      {/* Hero & Interactive Time Machine Controller */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#1f170d] via-[#101627] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-3">
              <Clock className="w-3.5 h-3.5" />
              Cỗ Máy Đối Chiếu Lịch Sử Đồng Thời Đông – Tây
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Trục Thời Gian Song Song Toàn Cầu (3.000 TCN – 12/2026)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Chọn bất kỳ một năm trong 5.000 năm văn minh để nhìn toàn cảnh thế giới cùng thời khắc đó:
              mỗi quốc gia Đông – Tây đang thuộc vương triều hay thể chế nào, vị Vua, Hoàng đế, Tổng thống,
              Thủ tướng hay Thủ lĩnh nào đang cầm quyền, cùng những cuộc chiến và thành tựu diễn ra song hành.
            </p>
          </div>

          {/* Giant Current Year Display */}
          <div className="rounded-2xl bg-slate-950/90 border border-amber-400/50 px-5 py-3.5 text-center shrink-0 shadow-lg">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300/90">
              Thời điểm đang đối chiếu
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono-num text-amber-300 mt-0.5">
              {formatYearVi(selectedYear)}
            </div>
            <div className="text-[11px] text-sky-300 font-semibold mt-0.5">
              {activeEra.shortName}
            </div>
          </div>
        </div>

        {/* Time Slider + Step Buttons + Direct Year Input */}
        <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { delta: -100, label: '-100 năm' },
                { delta: -10, label: '-10 năm' },
                { delta: -1, label: '-1 năm' },
                { delta: 1, label: '+1 năm' },
                { delta: 10, label: '+10 năm' },
                { delta: 100, label: '+100 năm' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => applyYear(selectedYear + btn.delta)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-xs font-mono-num font-bold text-slate-200 hover:text-amber-300 transition cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleManualJump}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-xs text-slate-400 font-semibold">
                Nhập năm bất kỳ:
              </span>
              <input
                type="number"
                min={1}
                max={3000}
                value={manualNumber}
                onChange={(e) => setManualNumber(e.target.value)}
                className="w-24 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-num font-bold text-white focus:outline-none focus:border-amber-400"
              />
              <select
                value={manualEra}
                onChange={(e) => setManualEra(e.target.value as 'TCN' | 'SCN')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-amber-300 focus:outline-none"
              >
                <option value="SCN">SCN (Sau Công Nguyên)</option>
                <option value="TCN">TCN (Trước Công Nguyên)</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer"
              >
                Nhảy tới năm
              </button>
            </form>
          </div>

          {/* Range Slider */}
          <div className="space-y-1.5">
            <input
              type="range"
              min={-3000}
              max={2026}
              step={1}
              value={selectedYear}
              onChange={(e) => applyYear(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer h-2.5 rounded-lg bg-slate-800"
            />
            <div className="flex justify-between text-[10px] font-mono-num text-slate-400">
              <span>3000 TCN</span>
              <span>1500 TCN</span>
              <span>500 TCN</span>
              <span>1 SCN</span>
              <span>500</span>
              <span>1000</span>
              <span>1500</span>
              <span>1900</span>
              <span>12/2026</span>
            </div>
          </div>

          {/* 14 Iconic Historical Crossroads Presets */}
          <div className="pt-2 border-t border-slate-800/80">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-2">
              Mốc giao thoa Đông – Tây kinh điển (Nhấn chọn nhanh):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {YEAR_PRESETS.map((p) => (
                <button
                  key={p.year}
                  type="button"
                  onClick={() => applyYear(p.year)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono-num font-bold border transition cursor-pointer ${
                    selectedYear === p.year
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-400/50 hover:text-amber-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            {activePreset && (
              <div className="mt-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 text-xs text-amber-100">
                <strong className="text-amber-300">Tiêu điểm {activePreset.label}:</strong>{' '}
                {activePreset.highlight}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section 1: Active & Nearby Wars Around Selected Year */}
      <div className="rounded-2xl border border-rose-500/30 bg-[#0d121f] p-5 sm:p-6 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold text-rose-300 flex items-center gap-2">
            <Swords className="w-5 h-5" />
            Chiến Sự & Xung Đột Quân Sự Trên Thế Giới Vào {formatYearVi(selectedYear)}
          </h3>
          <span className="text-xs font-mono-num text-slate-400">
            {activeOrNearbyWars.exact.length} cuộc chiến đúng năm này •{' '}
            {activeOrNearbyWars.nearby.length} chiến dịch lân cận
          </span>
        </div>

        {activeOrNearbyWars.exact.length === 0 &&
        activeOrNearbyWars.nearby.length === 0 ? (
          <div className="text-xs sm:text-sm text-slate-400 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
            Không có chiến dịch lớn nào trong danh mục 67 hồ sơ diễn ra sát năm{' '}
            <strong className="text-amber-300">{formatYearVi(selectedYear)}</strong>. Bạn có thể
            nhấn các mốc giao thoa phía trên (VD: 506 TCN, 221 TCN, 938, 1288, 1428, 1789, 1945, 2026)
            để xem bản đồ chiến sự trực tiếp.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeOrNearbyWars.exact.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectWar(w)}
                className="text-left rounded-2xl bg-gradient-to-br from-rose-950/45 to-slate-950 border border-rose-500/50 hover:border-amber-400 p-4 space-y-1.5 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/40 text-[10px] font-extrabold uppercase">
                    <Flame className="w-3 h-3" />
                    Đang diễn ra năm {formatYearVi(selectedYear)}
                  </span>
                  <span className="text-[11px] font-mono-num text-amber-300 font-bold">
                    {w.dateDisplay}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-white group-hover:text-amber-200 leading-snug">
                  {w.name}
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  {w.belligerents.sideA.badge} vs {w.belligerents.sideB.badge} • {w.region}
                </div>
              </button>
            ))}

            {activeOrNearbyWars.nearby.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectWar(w)}
                className="text-left rounded-2xl bg-slate-950/85 border border-slate-800 hover:border-rose-400/60 p-4 space-y-1.5 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-700 text-[10px] font-bold">
                    Chiến dịch cùng thời đại
                  </span>
                  <span className="text-[11px] font-mono-num text-amber-300 font-bold">
                    {w.dateDisplay}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-100 group-hover:text-amber-200 leading-snug">
                  {w.name}
                </div>
                <div className="text-xs text-slate-400 leading-relaxed">
                  {w.belligerents.sideA.badge} vs {w.belligerents.sideB.badge} • {w.region}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: 16 Major East-West Civilizations Side-by-Side Matrix */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-amber-400" />
              Đối Chiếu Đồng Thời 16 Trung Tâm Văn Minh Đông – Tây ({formatYearVi(selectedYear)})
            </h3>
            <p className="text-xs text-slate-400">
              Nhấp vào bất kỳ quốc gia nào để mở toàn bộ biên niên sử và thế thứ đầy đủ các đời vua
            </p>
          </div>
        </div>

        {/* Subgrid 4-Track Aligned Matrix: Header | Dynasty/Period | Reigning Rulers | Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-3.5 gap-y-4">
          {keySnapshots.map(
            ({
              country,
              milestone,
              activeDynasties,
              activeMonarchs,
              macroPeriodMonarchs,
            }) => {
              const isVietnam = country.id === 'VNM';
              return (
                <button
                  key={country.id}
                  type="button"
                  onClick={() =>
                    onSelectCountry(COUNTRY_BY_ID[country.id] || country)
                  }
                  className={`text-left rounded-2xl border p-4 grid grid-cols-1 min-w-0 overflow-hidden row-span-4 grid-rows-subgrid gap-y-3 transition cursor-pointer group ${
                    isVietnam
                      ? 'bg-gradient-to-br from-amber-950/45 via-[#131b2e] to-[#0c111d] border-amber-400/70 ring-1 ring-amber-400/25'
                      : 'bg-gradient-to-b from-[#12192b] to-[#0b101b] border-slate-800 hover:border-amber-500/50'
                  }`}
                >
                  {/* TRACK 1: Country Flag, Name & ISO (Aligned horizontally across row, full text) */}
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-800/80 self-start">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={country.flagUrl}
                        alt={country.name}
                        className="w-8 h-5 rounded object-cover border border-white/20 shrink-0"
                      />
                      <span className="text-sm font-extrabold text-white group-hover:text-amber-300 break-words leading-snug">
                        {country.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono-num px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 shrink-0">
                      {country.id}
                    </span>
                  </div>

                  {/* TRACK 2: Active Dynasty / Historical Period (Full uncut text, aligned horizontally across row) */}
                  <div className="space-y-1.5 self-start">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300/95 flex items-center gap-1">
                      <Landmark className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>
                        {classifyCountryTerminology(country).hasMonarchy
                          ? 'Vương triều / Thời kỳ lịch sử:'
                          : 'Thể chế / Thời kỳ lịch sử:'}
                      </span>
                    </div>

                    {activeDynasties.length > 0 ? (
                      <div className="space-y-1.5">
                        {activeDynasties.map((d, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-2.5 py-2"
                          >
                            <div className="text-[11.5px] font-extrabold text-amber-200 leading-snug break-words">
                              {d.dynastyName}
                            </div>
                            <div className="text-[10px] font-mono-num text-amber-300/85 mt-0.5">
                              {d.period}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : milestone ? (
                      <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-2.5 py-2 space-y-1">
                        <div className="text-[11.5px] font-bold text-slate-200 leading-snug break-words">
                          {milestone.eraOrDynastyName}
                        </div>
                        <div className="text-[10px] font-mono-num text-sky-300">
                          {milestone.period}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-slate-950/70 border border-slate-800/80 px-2.5 py-2 text-[11px] text-slate-400 italic leading-relaxed">
                        Thời kỳ tiền sử / bộ lạc bản địa trước mốc lập quốc thành văn
                      </div>
                    )}
                  </div>

                  {/* TRACK 3: Reigning Monarch(s) / Active President or Leaders at selectedYear (Context-Aware!) */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/60 self-start">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1">
                      <Crown className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>
                        {classifyActiveRulersHeadingAtYear(
                          (activeMonarchs.length > 0
                            ? activeMonarchs
                            : macroPeriodMonarchs
                          ).map((x) => ({
                            name: x.monarch.name,
                            title: x.monarch.title,
                            dynastyName: x.dynastyLabel,
                          })),
                          formatYearVi(selectedYear)
                        )}
                      </span>
                    </div>

                    {activeMonarchs.length > 0 ? (
                      <div className="space-y-1.5">
                        {activeMonarchs.map(({ monarch }, mIdx) => (
                          <div
                            key={mIdx}
                            className="rounded-lg bg-slate-950/90 border border-slate-800 px-2.5 py-2 space-y-0.5"
                          >
                            <div className="text-xs font-extrabold text-white leading-snug break-words">
                              {monarch.name}
                            </div>
                            <div className="text-[10px] font-mono-num text-sky-300 break-words">
                              {monarch.reign} • {monarch.title}
                            </div>
                            {monarch.achievement && (
                              <p className="text-[11px] text-slate-300 leading-relaxed pt-0.5">
                                {monarch.achievement}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : macroPeriodMonarchs.length > 0 ? (
                      <div className="rounded-lg bg-slate-950/80 border border-slate-800/90 px-2.5 py-2 space-y-1.5">
                        <div className="text-[10px] font-semibold text-amber-300/90">
                          {macroPeriodMonarchs.some((x) =>
                            isIndividualRulerRoyal(x.monarch)
                          )
                            ? 'Quân chủ tiêu biểu thuộc thời kỳ này:'
                            : 'Thủ lĩnh / Nhân vật tiêu biểu thuộc thời kỳ này:'}
                        </div>
                        <div className="text-[11.5px] text-slate-200 leading-relaxed break-words">
                          {macroPeriodMonarchs
                            .map((x) => `${x.monarch.name} (${x.monarch.title})`)
                            .join(' • ')}
                        </div>
                        {milestone && (
                          <p className="text-[11px] text-slate-300 leading-relaxed pt-1 border-t border-slate-800/80">
                            {milestone.highlights}
                          </p>
                        )}
                      </div>
                    ) : milestone ? (
                      <div className="rounded-lg bg-slate-950/75 border border-slate-800/80 px-2.5 py-2">
                        <p className="text-[11.5px] text-slate-200 leading-relaxed break-words">
                          {milestone.highlights}
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-lg bg-slate-950/60 border border-slate-800/70 px-2.5 py-2 text-[11px] text-slate-500 italic leading-relaxed">
                        Chưa có danh xưng quân chủ cá nhân thành văn ở mốc năm này
                      </div>
                    )}
                  </div>

                  {/* TRACK 4: Footer Action (Aligned horizontally across row) */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-amber-300 font-bold self-end">
                    <span>Xem hồ sơ {country.name}</span>
                    <span>→</span>
                  </div>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Section 3: Expandable Global Snapshot Across All Remaining 226 Countries */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              Mở Rộng Đối Chiếu Toàn Bộ 242 Quốc Gia & Vùng Lãnh Thổ Khác ({formatYearVi(selectedYear)})
            </h4>
            <p className="text-xs text-slate-400">
              Tra cứu đồng thời tình hình tại Đông Nam Á, Trung Á, Bắc Âu, Đông Âu, Châu Phi, Châu Mỹ & Châu Đại Dương
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllCountries((v) => !v)}
            className="px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-xs font-bold text-sky-200 transition cursor-pointer"
          >
            {showAllCountries
              ? 'Thu gọn danh sách mở rộng'
              : 'Xem thêm toàn bộ các quốc gia khác trên thế giới'}
          </button>
        </div>

        {showAllCountries && (
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setContinentFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  continentFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 border-amber-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800'
                }`}
              >
                Tất cả châu lục ({otherCountrySnapshots.length})
              </button>
              {(Object.keys(CONTINENT_META) as ContinentId[]).map((cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => setContinentFilter(cid)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    continentFilter === cid
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  {CONTINENT_META[cid].shortLabel}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-3.5 max-h-[540px] overflow-y-auto pr-1">
              {otherCountrySnapshots.map(
                ({ country, milestone, activeDynasties, activeMonarchs }) => (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() =>
                      onSelectCountry(COUNTRY_BY_ID[country.id] || country)
                    }
                    className="text-left rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/50 p-3 grid grid-cols-1 min-w-0 overflow-hidden row-span-3 grid-rows-subgrid gap-y-1.5 transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2 self-start">
                      <span className="inline-flex items-center gap-2 font-bold text-xs text-white break-words leading-snug">
                        <img
                          src={country.flagUrl}
                          alt={country.name}
                          className="w-5 h-3.5 rounded-[2px] object-cover border border-white/20 shrink-0"
                        />
                        {country.name}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {country.subregion}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-amber-200 leading-snug break-words self-start">
                      {activeDynasties.map((d) => d.dynastyName).join(' • ') ||
                        milestone?.eraOrDynastyName ||
                        'Giai đoạn lịch sử bản địa'}
                    </div>
                    <div className="text-[11px] text-sky-300 leading-relaxed break-words self-start">
                      {activeMonarchs.length > 0
                        ? activeMonarchs
                            .map((x) => `👑 ${x.monarch.name} (${x.monarch.reign})`)
                            .join(' • ')
                        : milestone
                        ? `${milestone.period} — ${milestone.highlights}`
                        : 'Thời kỳ tiền sử / bản địa'}
                    </div>
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* Section 4: Contemporaneous Human Achievements & World Wonders */}
      {(nearbyAchievementsAndWonders.achs.length > 0 ||
        nearbyAchievementsAndWonders.wonders.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-cyan-500/30 bg-[#0d121f] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Thành Tựu Khoa Học – Công Nghệ Quanh Thời Đại Này
              </h4>
              <button
                type="button"
                onClick={() => onNavigateTab('achievements')}
                className="text-xs text-amber-300 hover:underline cursor-pointer font-semibold"
              >
                Mở trang Thành tựu →
              </button>
            </div>
            {nearbyAchievementsAndWonders.achs.length === 0 ? (
              <p className="text-xs text-slate-400">
                Chưa có cột mốc phát minh nằm sát khung năm này.
              </p>
            ) : (
              <div className="space-y-2">
                {nearbyAchievementsAndWonders.achs.map((a) => (
                  <div
                    key={a.id}
                    onClick={() => onNavigateTab('achievements')}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-400/50 p-3 flex items-center gap-3 cursor-pointer transition"
                  >
                    <img
                      src={a.imageUrl}
                      alt={a.title}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-white leading-snug break-words">
                        {a.title}
                      </div>
                      <div className="text-[11px] text-cyan-300 font-mono-num">
                        {a.dateDisplay} • {a.civilizationOrOrigin}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-violet-500/30 bg-[#0d121f] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-violet-300 uppercase tracking-wider flex items-center gap-2">
                <Gem className="w-4 h-4" />
                Kỳ Quan Thế Giới Kiến Tạo Quanh Thời Đại Này
              </h4>
              <button
                type="button"
                onClick={() => onNavigateTab('wonders')}
                className="text-xs text-amber-300 hover:underline cursor-pointer font-semibold"
              >
                Mở trang Kỳ quan →
              </button>
            </div>
            {nearbyAchievementsAndWonders.wonders.length === 0 ? (
              <p className="text-xs text-slate-400">
                Không có kỳ quan kiến trúc mới khởi công ngay sát khung năm này.
              </p>
            ) : (
              <div className="space-y-2">
                {nearbyAchievementsAndWonders.wonders.map((w) => (
                  <div
                    key={w.id}
                    onClick={() => onNavigateTab('wonders')}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 hover:border-violet-400/50 p-3 flex items-center gap-3 cursor-pointer transition"
                  >
                    <img
                      src={w.imageUrl}
                      alt={w.name}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-white leading-snug break-words">
                        {w.name}
                      </div>
                      <div className="text-[11px] text-violet-300 font-mono-num break-words">
                        {w.country} • {w.dateBuiltOrAge}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Prev / Next Era Stepper Footer */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
        <button
          type="button"
          onClick={() => applyYear(selectedYear - 50)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Lùi 50 năm
        </button>
        <span>
          Mẹo: Nhấp vào bất kỳ quốc gia hoặc chiến dịch nào trên bảng để mở hồ sơ chi tiết
        </span>
        <button
          type="button"
          onClick={() => applyYear(selectedYear + 50)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold cursor-pointer"
        >
          Tiến 50 năm
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

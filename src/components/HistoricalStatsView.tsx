import React, { useMemo } from 'react';
import { ALL_WARS, WAR_SCALE_META } from '../data/wars';
import { HISTORICAL_EMPIRES } from '../data/historicalEmpires';
import { HISTORICAL_COMMANDERS } from '../data/commanders';
import { HISTORICAL_ERAS } from '../data/eras';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import { WORLD_WONDERS } from '../data/worldWonders';
import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { WarRecord } from '../types/history';
import {
  parsePeriodRangeVi,
  resolveMonarchPersonalSpan,
} from '../utils/yearParser';
import {
  BarChart3,
  Clock,
  Crown,
  Flame,
  Globe,
  Skull,
  Swords,
  TrendingUp,
  Users,
  Zap,
  Award,
} from 'lucide-react';

interface HistoricalStatsViewProps {
  onSelectWar: (war: WarRecord) => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onSelectEmpireOnAtlas: (empireId: string) => void;
}

function extractEmpireAreaMillionKm2(areaStr: string): number {
  const numMatch = areaStr.match(/(\d+(?:[.,]\d+)?)/);
  if (!numMatch) return 0;
  const val = parseFloat(numMatch[1].replace(',', '.'));
  if (areaStr.includes('triệu')) return val;
  // e.g. "400.000 - 570.000 km2" -> 0.57 million km2
  if (areaStr.includes('.000')) {
    const nums = [...areaStr.matchAll(/(\d{3})\.000/g)].map((m) =>
      parseInt(m[1], 10)
    );
    return nums.length > 0 ? Math.max(...nums) / 1000 : val / 1000;
  }
  return val;
}

export const HistoricalStatsView: React.FC<HistoricalStatsViewProps> = ({
  onSelectWar,
  onSelectCountry,
  onSelectEmpireOnAtlas,
}) => {
  // 1. Macro Totals
  const macroStats = useMemo(() => {
    let dynastyTables = 0;
    let totalRulers = 0;
    for (const c of WORLD_COUNTRIES_HISTORY) {
      for (const ms of c.timeline) {
        if (ms.dynasties && ms.dynasties.length > 0) {
          dynastyTables += ms.dynasties.length;
          for (const d of ms.dynasties) totalRulers += d.monarchs.length;
        } else {
          dynastyTables += 1;
          totalRulers += ms.rulers.length;
        }
      }
    }
    const totalBattles = ALL_WARS.reduce(
      (acc, w) => acc + w.keyBattles.length,
      0
    );
    return {
      dynastyTables,
      totalRulers,
      totalBattles,
    };
  }, []);

  // 2. Top 12 Wars by Mobilized Troops
  const topWarsByTroops = useMemo(
    () =>
      [...ALL_WARS]
        .sort((a, b) => b.stats.troopsNumeric - a.stats.troopsNumeric)
        .slice(0, 12),
    []
  );

  // 3. Top 12 Deadliest Wars in Human History
  const topWarsByDeaths = useMemo(
    () =>
      [...ALL_WARS]
        .sort((a, b) => b.stats.deathsNumeric - a.stats.deathsNumeric)
        .slice(0, 12),
    []
  );

  // 4. Shortest Lightning Wars vs Longest Multi-Decade/Century Wars
  const durationExtremes = useMemo(() => {
    const valid = ALL_WARS.filter((w) => w.durationDays >= 0);
    const shortest = [...valid]
      .sort((a, b) => a.durationDays - b.durationDays)
      .slice(0, 7);
    const longest = [...valid]
      .sort((a, b) => b.durationDays - a.durationDays)
      .slice(0, 7);
    return { shortest, longest };
  }, []);

  // 5. Top 12 Historical Empires Ranked by Peak Territorial Area
  const rankedEmpires = useMemo(
    () =>
      HISTORICAL_EMPIRES.map((e) => ({
        empire: e,
        millionKm2: extractEmpireAreaMillionKm2(e.peakAreaDisplay),
      })).sort((a, b) => b.millionKm2 - a.millionKm2),
    []
  );

  // 6. Longest-Reigning Verified Monarchs & Longest-Enduring Dynasties Across 242 Countries
  const dynastyAndMonarchRecords = useMemo(() => {
    const monarchs: {
      name: string;
      reign: string;
      title: string;
      years: number;
      dynastyName: string;
      country: CountryHistoryRecord;
    }[] = [];

    const dynasties: {
      dynastyName: string;
      period: string;
      years: number;
      monarchCount: number;
      country: CountryHistoryRecord;
    }[] = [];

    const seenMonarchKey = new Set<string>();

    for (const c of WORLD_COUNTRIES_HISTORY) {
      for (const ms of c.timeline) {
        if (ms.dynasties && ms.dynasties.length > 0) {
          for (const d of ms.dynasties) {
            const dRange = parsePeriodRangeVi(d.period);
            if (dRange) {
              const span = dRange[1] - dRange[0];
              // Exclude prehistoric multi-millennia anthropological groupings (>1200 yrs) to rank true historical dynasties
              if (
                span >= 150 &&
                span <= 1150 &&
                !/truyền thuyết|thời kỳ|bắc thuộc|thuộc địa/i.test(d.dynastyName)
              ) {
                dynasties.push({
                  dynastyName: d.dynastyName,
                  period: d.period,
                  years: span,
                  monarchCount: d.monarchs.length,
                  country: c,
                });
              }
            }

            for (const m of d.monarchs) {
              // Skip composite or legendary entries
              if (
                /truyền thuyết|hùng vương|đời|toàn quyền|nhóm|hội đồng/i.test(
                  `${m.name} ${m.reign}`
                )
              ) {
                continue;
              }
              const sp = resolveMonarchPersonalSpan(
                m.reign,
                m.name,
                m.achievement
              );
              if (!sp || sp.isMacroPeriod) continue;
              const yrs = sp.end - sp.start;
              // Historical human monarch personal reigns (up to ~82 years, e.g. Louis XIV 72, Rama IX 70, Elizabeth II 70, Franz Joseph 68, Khang Hy 61, Lý Nhân Tông 56)
              if (yrs >= 45 && yrs <= 85 && sp.start > -1600) {
                const dedup = `${c.id}:${m.name.slice(0, 18)}`;
                if (seenMonarchKey.has(dedup)) continue;
                seenMonarchKey.add(dedup);
                monarchs.push({
                  name: m.name,
                  reign: m.reign,
                  title: m.title,
                  years: yrs,
                  dynastyName: d.dynastyName,
                  country: c,
                });
              }
            }
          }
        }
      }
    }

    monarchs.sort((a, b) => b.years - a.years);
    dynasties.sort((a, b) => b.years - a.years);

    return {
      topMonarchs: monarchs.slice(0, 14),
      topDynasties: dynasties.slice(0, 10),
    };
  }, []);

  // 7. Breakdown Across 8 Historical Eras
  const eraBreakdown = useMemo(
    () =>
      HISTORICAL_ERAS.map((era) => ({
        era,
        warCount: ALL_WARS.filter((w) => w.eraId === era.id).length,
        cmdCount: HISTORICAL_COMMANDERS.filter((c) => c.eraId === era.id).length,
        achCount: HUMAN_ACHIEVEMENTS.filter((a) => a.eraId === era.id).length,
      })),
    []
  );

  const maxTroops = topWarsByTroops[0]?.stats.troopsNumeric || 1;
  const maxDeaths = topWarsByDeaths[0]?.stats.deathsNumeric || 1;
  const maxEmpireArea = rankedEmpires[0]?.millionKm2 || 35.5;
  const maxMonarchYears = dynastyAndMonarchRecords.topMonarchs[0]?.years || 72;

  return (
    <div className="space-y-8">
      {/* Hero Banner — Full-Width Symmetrical Editorial Layout */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#1f1728] via-[#101626] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="space-y-4">
          <div className="max-w-5xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5">
              <BarChart3 className="w-3.5 h-3.5" />
              Phân Tích Định Lượng & Kỷ Lục Lịch Sử Thế Giới
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Biểu Đồ Thống Kê & Xếp Hạng Kỷ Lục Lịch Sử Nhân Loại (Đồ Đá – 12/2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Tổng hợp trực quan từ toàn bộ cơ sở dữ liệu: xếp hạng các cuộc chiến huy động quân số
              và thương vong lớn nhất, cực trị thời gian chiến sự (từ 38 phút đến hàng thế kỷ),
              diện tích 12 siêu đế chế, các vị quân chủ & nguyên thủ cầm quyền lâu nhất cùng sự tăng tốc của văn minh qua 8 đại kỷ nguyên.
            </p>
          </div>

          {/* 4 Full-Width Symmetrical Macro Counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/85 border border-amber-500/35 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-amber-300">
                {macroStats.dynastyTables}
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Triều đại & Thể chế
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-sky-500/35 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-sky-300">
                {macroStats.totalRulers.toLocaleString('vi-VN')}
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Vua, Tổng thống & Lãnh đạo
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-rose-500/35 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-rose-300">
                {macroStats.totalBattles}
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Trận đánh định vị
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/35 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-emerald-300">
                {WORLD_WONDERS.length + HUMAN_ACHIEVEMENTS.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Kỳ quan & Thành tựu
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 1: Top Mobilized Troops vs Top Deadliest Wars */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Chart 1: Largest Military Mobilizations */}
        <div className="rounded-3xl border border-sky-500/30 bg-[#0d121f] p-5 sm:p-6 shadow-xl space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-sky-300 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Top 12 Cuộc Chiến Huy Động Quân Số Lớn Nhất Lịch Sử
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Nhấp vào bất kỳ thanh nào để mở Bản đồ Chiến sự & Hồ sơ lực lượng hai bên
            </p>
          </div>

          <div className="space-y-2.5">
            {topWarsByTroops.map((w, idx) => {
              const pct = Math.max(
                4,
                (w.stats.troopsNumeric / maxTroops) * 100
              );
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWar(w)}
                  className="w-full text-left group rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800/90 hover:border-sky-400/60 p-3 space-y-1.5 transition cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <span className="font-bold text-white group-hover:text-amber-300 leading-snug">
                      <span className="text-sky-400 font-mono-num mr-1.5">
                        #{idx + 1}
                      </span>
                      {w.name}
                    </span>
                    <span className="font-mono-num text-[11px] font-extrabold text-sky-300 shrink-0">
                      {w.stats.troopsNumeric.toLocaleString('vi-VN')} quân
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-slate-400">
                    <span>{w.dateDisplay}</span>
                    <span className="truncate max-w-[65%]">
                      {w.stats.totalTroopsMobilized}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Deadliest Wars */}
        <div className="rounded-3xl border border-rose-500/30 bg-[#0d121f] p-5 sm:p-6 shadow-xl space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-rose-300 flex items-center gap-2">
              <Skull className="w-5 h-5" />
              Top 12 Cuộc Chiến Thiệt Hại Sinh Mạng Lớn Nhất Lịch Sử
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Bao gồm cả thương vong quân sự và tổn thất dân thường do chiến sự, nạn đói & dịch bệnh đi kèm
            </p>
          </div>

          <div className="space-y-2.5">
            {topWarsByDeaths.map((w, idx) => {
              const pct = Math.max(
                4,
                (w.stats.deathsNumeric / maxDeaths) * 100
              );
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWar(w)}
                  className="w-full text-left group rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800/90 hover:border-rose-400/60 p-3 space-y-1.5 transition cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <span className="font-bold text-white group-hover:text-amber-300 leading-snug">
                      <span className="text-rose-400 font-mono-num mr-1.5">
                        #{idx + 1}
                      </span>
                      {w.name}
                    </span>
                    <span className="font-mono-num text-[11px] font-extrabold text-rose-300 shrink-0">
                      ~{w.stats.deathsNumeric.toLocaleString('vi-VN')} người
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] text-slate-400">
                    <span>{w.dateDisplay}</span>
                    <span className="truncate max-w-[65%]">
                      {w.stats.totalDeathsEstimate}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 2: 12 Historical Super-Empires Ranked by Territorial Area */}
      <div className="rounded-3xl border border-amber-500/30 bg-[#0d121f] p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Xếp Hạng Quy Mô Lãnh Thổ 12 Đại Đế Chế Lịch Sử (Triệu km²)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Nhấp vào bất kỳ đế chế nào để mở trực tiếp Lớp phủ Bản đồ Cương vực trên Atlas Toàn cầu
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {rankedEmpires.map(({ empire, millionKm2 }, idx) => {
            const pct = Math.max(4, (millionKm2 / maxEmpireArea) * 100);
            return (
              <button
                key={empire.id}
                type="button"
                onClick={() => onSelectEmpireOnAtlas(empire.id)}
                className="text-left group rounded-2xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/60 p-3.5 space-y-2 transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2 text-xs">
                  <div className="font-extrabold text-white group-hover:text-amber-300 leading-snug">
                    <span className="text-amber-400 font-mono-num mr-1.5">
                      #{idx + 1}
                    </span>
                    {empire.name}
                  </div>
                  <span className="font-mono-num font-bold text-amber-300 shrink-0">
                    {empire.peakAreaDisplay}
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: empire.colorHex,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Đỉnh cao: {empire.peakYearDisplay}</span>
                  <span className="text-amber-300 font-semibold">
                    Xem cương vực Atlas →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 3: Shortest Lightning Wars vs Longest Multi-Generation Wars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-emerald-500/30 bg-[#0d121f] p-5 sm:p-6 space-y-3.5">
          <h3 className="text-base font-extrabold text-emerald-300 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Top 7 Cuộc Chiến Chớp Nhoáng Ngắn Nhất Lịch Sử
          </h3>
          <div className="space-y-2">
            {durationExtremes.shortest.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectWar(w)}
                className="w-full text-left rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-emerald-400/60 p-3 flex items-center justify-between gap-3 transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-white">
                    #{i + 1}. {w.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {w.dateDisplay} • {WAR_SCALE_META[w.scale].shortLabel}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-mono-num text-xs font-extrabold shrink-0">
                  {w.durationDisplay}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-orange-500/30 bg-[#0d121f] p-5 sm:p-6 space-y-3.5">
          <h3 className="text-base font-extrabold text-orange-300 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Top 7 Cuộc Chiến Kéo Dài Bền Bỉ Nhất Trong Kho Hồ Sơ
          </h3>
          <div className="space-y-2">
            {durationExtremes.longest.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectWar(w)}
                className="w-full text-left rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-orange-400/60 p-3 flex items-center justify-between gap-3 transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-white">
                    #{i + 1}. {w.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {w.dateDisplay} • {w.region}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/35 text-orange-300 font-mono-num text-xs font-extrabold shrink-0">
                  {w.durationDisplay}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Longest-Reigning Monarchs & Longest-Enduring Dynasties */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-purple-500/30 bg-[#0d121f] p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-purple-300 flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              Kỷ Lục Các Vị Vua & Nữ Vương Trị Vì Lâu Nhất Thế Giới
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Trích xuất tự động từ 6.488 hồ sơ quân chủ xác thực trong kho dữ liệu 242 quốc gia
            </p>
          </div>

          <div className="space-y-2">
            {dynastyAndMonarchRecords.topMonarchs.map((rec, idx) => {
              const pct = Math.max(
                15,
                (rec.years / maxMonarchYears) * 100
              );
              return (
                <button
                  key={`${rec.country.id}-${rec.name}-${idx}`}
                  type="button"
                  onClick={() =>
                    onSelectCountry(
                      COUNTRY_BY_ID[rec.country.id] || rec.country
                    )
                  }
                  className="w-full text-left rounded-xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-purple-400/60 p-3 space-y-1.5 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-extrabold text-white min-w-0">
                      <img
                        src={rec.country.flagUrl}
                        alt={rec.country.name}
                        className="w-5 h-3.5 rounded-[2px] object-cover border border-white/20 shrink-0"
                      />
                      <span className="break-words">
                        #{idx + 1}. {rec.name} ({rec.country.name})
                      </span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono-num text-[11px] font-extrabold shrink-0">
                      {rec.years} năm ({rec.reign})
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Era Acceleration Breakdown */}
        <div className="rounded-3xl border border-cyan-500/30 bg-[#0d121f] p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-cyan-300 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Mật Độ Chiến Sự, Danh Tướng, Thành Tựu & Dân Số Qua 8 Đại Kỷ Nguyên
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Sự tăng tốc theo hàm mũ của quy mô dân số toàn cầu, công nghệ và xung đột quân sự
            </p>
          </div>

          <div className="space-y-2.5">
            {eraBreakdown.map(({ era, warCount, cmdCount, achCount }) => (
              <div
                key={era.id}
                className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-white">
                    {era.order}. {era.shortName}{' '}
                    <span className="text-xs font-mono-num text-amber-300">
                      ({era.periodDisplay})
                    </span>
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-300">
                    Dân số: {era.worldPopulation}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="rounded-lg bg-slate-900 border border-slate-800 py-1.5">
                    <span className="font-mono-num font-extrabold text-rose-300">
                      {warCount}
                    </span>{' '}
                    <span className="text-slate-400">chiến dịch</span>
                  </div>
                  <div className="rounded-lg bg-slate-900 border border-slate-800 py-1.5">
                    <span className="font-mono-num font-extrabold text-sky-300">
                      {cmdCount}
                    </span>{' '}
                    <span className="text-slate-400">danh tướng</span>
                  </div>
                  <div className="rounded-lg bg-slate-900 border border-slate-800 py-1.5">
                    <span className="font-mono-num font-extrabold text-cyan-300">
                      {achCount}
                    </span>{' '}
                    <span className="text-slate-400">thành tựu</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bonus Top Enduring Dynasties Strip */}
          {dynastyAndMonarchRecords.topDynasties.length > 0 && (
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="text-xs font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                Một số Vương triều / Hoàng tộc trường tồn tiêu biểu:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {dynastyAndMonarchRecords.topDynasties.slice(0, 6).map((d, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onSelectCountry(d.country)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-[11px] text-slate-200 cursor-pointer transition"
                  >
                    <strong>{d.country.name}:</strong> {d.dynastyName.split('(')[0].trim()} (~{d.years} năm)
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { classifyCountryTerminology } from '../utils/polityTerminology';
import {
  CommanderProfile,
  HISTORICAL_COMMANDERS,
} from '../data/commanders';
import { ALL_WARS, WAR_SCALE_META } from '../data/wars';
import { FLAG_REGISTRY, getFlagsForWarSide } from '../data/warFlags';
import { WarRecord } from '../types/history';
import { normalizeSearchVi } from '../utils/yearParser';
import {
  ArrowLeftRight,
  Crown,
  Globe,
  Scale,
  Shield,
  Swords,
  Users,
  Skull,
  Clock,
  Sparkles,
} from 'lucide-react';

type CompareMode = 'countries' | 'commanders' | 'wars';

interface ComparisonArenaViewProps {
  initialMode?: CompareMode;
  onModeChange?: (mode: CompareMode) => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onSelectWar: (war: WarRecord) => void;
}

function findCommanderIdByKeyword(kw: string, fallbackIdx: number): string {
  const norm = normalizeSearchVi(kw);
  const found = HISTORICAL_COMMANDERS.find((c) =>
    normalizeSearchVi(`${c.id} ${c.name} ${c.originalOrAltName}`).includes(norm)
  );
  return (
    found?.id ||
    HISTORICAL_COMMANDERS[fallbackIdx % HISTORICAL_COMMANDERS.length].id
  );
}

export const ComparisonArenaView: React.FC<ComparisonArenaViewProps> = ({
  initialMode = 'countries',
  onModeChange,
  onSelectCountry,
  onSelectCommander,
  onSelectWar,
}) => {
  const [mode, setMode] = useState<CompareMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const switchMode = (next: CompareMode) => {
    setMode(next);
    onModeChange?.(next);
  };

  // Countries state
  const [countryAId, setCountryAId] = useState<string>('VNM');
  const [countryBId, setCountryBId] = useState<string>('JPN');

  // Commanders state (resolved safely against actual commander registry)
  const defaultCmdPairs = useMemo(
    () => [
      {
        label: 'Trần Hưng Đạo vs Hốt Tất Liệt',
        a: findCommanderIdByKeyword('tran hung dao', 0),
        b: findCommanderIdByKeyword('kublai khan', 1),
      },
      {
        label: 'Alexander Đại Đế vs Napoleon',
        a: findCommanderIdByKeyword('alexander', 2),
        b: findCommanderIdByKeyword('napoleon', 3),
      },
      {
        label: 'Tôn Vũ vs Gia Cát Lượng',
        a: findCommanderIdByKeyword('sun-tzu-sun-wu', 4),
        b: findCommanderIdByKeyword('gia cat luong', 5),
      },
      {
        label: 'Hoắc Khứ Bệnh vs Thành Cát Tư Hãn',
        a: findCommanderIdByKeyword('huo-qubing', 6),
        b: findCommanderIdByKeyword('thanh cat tu han', 7),
      },
      {
        label: 'Võ Nguyên Giáp vs Georgy Zhukov',
        a: findCommanderIdByKeyword('vo nguyen giap', 8),
        b: findCommanderIdByKeyword('zhukov', 9),
      },
    ],
    []
  );

  const [cmdAId, setCmdAId] = useState<string>(() => defaultCmdPairs[0].a);
  const [cmdBId, setCmdBId] = useState<string>(() => defaultCmdPairs[0].b);
  const [cmdFilterA, setCmdFilterA] = useState('');
  const [cmdFilterB, setCmdFilterB] = useState('');

  // Wars state
  const [warAId, setWarAId] = useState<string>('dai-viet-mongol-wars');
  const [warBId, setWarBId] = useState<string>('han-xiongnu-war');

  const countryA =
    COUNTRY_BY_ID[countryAId] || WORLD_COUNTRIES_HISTORY[0];
  const countryB =
    COUNTRY_BY_ID[countryBId] || WORLD_COUNTRIES_HISTORY[1];

  const commanderA = useMemo(
    () =>
      HISTORICAL_COMMANDERS.find((c) => c.id === cmdAId) ||
      HISTORICAL_COMMANDERS[0],
    [cmdAId]
  );
  const commanderB = useMemo(
    () =>
      HISTORICAL_COMMANDERS.find((c) => c.id === cmdBId) ||
      HISTORICAL_COMMANDERS[1],
    [cmdBId]
  );

  const warA = useMemo(
    () => ALL_WARS.find((w) => w.id === warAId) || ALL_WARS[0],
    [warAId]
  );
  const warB = useMemo(
    () => ALL_WARS.find((w) => w.id === warBId) || ALL_WARS[1],
    [warBId]
  );

  const filteredCmdOptionsA = useMemo(() => {
    const q = normalizeSearchVi(cmdFilterA);
    if (!q) return HISTORICAL_COMMANDERS;
    return HISTORICAL_COMMANDERS.filter((c) =>
      normalizeSearchVi(`${c.name} ${c.allegiance} ${c.title}`).includes(q)
    );
  }, [cmdFilterA]);

  const filteredCmdOptionsB = useMemo(() => {
    const q = normalizeSearchVi(cmdFilterB);
    if (!q) return HISTORICAL_COMMANDERS;
    return HISTORICAL_COMMANDERS.filter((c) =>
      normalizeSearchVi(`${c.name} ${c.allegiance} ${c.title}`).includes(q)
    );
  }, [cmdFilterB]);

  const summarizeCountryMetrics = (c: CountryHistoryRecord) => {
    let dynastyCount = 0;
    let rulerCount = 0;
    const topDynasties: { name: string; period: string; count: number }[] = [];

    for (const ms of c.timeline) {
      if (ms.dynasties && ms.dynasties.length > 0) {
        dynastyCount += ms.dynasties.length;
        for (const d of ms.dynasties) {
          rulerCount += d.monarchs.length;
          topDynasties.push({
            name: d.dynastyName,
            period: d.period,
            count: d.monarchs.length,
          });
        }
      } else {
        dynastyCount += 1;
        rulerCount += ms.rulers.length;
        topDynasties.push({
          name: ms.eraOrDynastyName,
          period: ms.period,
          count: ms.rulers.length,
        });
      }
    }

    return {
      milestoneCount: c.timeline.length,
      dynastyCount,
      rulerCount,
      topDynasties,
    };
  };

  const metricsA = useMemo(() => summarizeCountryMetrics(countryA), [countryA]);
  const metricsB = useMemo(() => summarizeCountryMetrics(countryB), [countryB]);

  return (
    <div className="space-y-7">
      {/* Hero Banner & Mode Switcher — Full-Width Symmetrical Editorial Layout */}
      <div className="rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-[#141731] via-[#101526] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="max-w-5xl">
          <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5">
            <Scale className="w-3.5 h-3.5" />
            Phân Tích & Đặt Lên Bàn Cân Lịch Sử Trực Quan
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Bàn Cân So Sánh Đối Chiếu: Quốc Gia • Danh Tướng • Chiến Dịch
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Đặt hai quốc gia, hai vị danh tướng kiệt xuất hoặc hai chiến dịch quân sự cạnh nhau
            theo từng hạng mục ngang hàng để đối chiếu tiến trình vương triều – thể chế, các đời quân chủ / tổng thống / nguyên thủ, quân số, thương vong và học thuyết chiến thuật.
          </p>
        </div>

        {/* 3 Full-Width Symmetrical Arena Mode Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => switchMode('countries')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              mode === 'countries'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Globe className="w-4 h-4" />
            So Sánh 2 Quốc Gia
          </button>
          <button
            type="button"
            onClick={() => switchMode('commanders')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              mode === 'commanders'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Shield className="w-4 h-4" />
            So Sánh 2 Danh Tướng
          </button>
          <button
            type="button"
            onClick={() => switchMode('wars')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              mode === 'wars'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Swords className="w-4 h-4" />
            So Sánh 2 Chiến Dịch
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* ARENA 1: COMPARE 2 COUNTRIES                                          */}
      {/* ===================================================================== */}
      {mode === 'countries' && (
        <div className="space-y-5">
          {/* Selectors + Quick Pairings */}
          <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-amber-300 font-bold mr-1">Cặp đối chiếu gợi ý:</span>
              {[
                { label: 'Việt Nam vs Nhật Bản', a: 'VNM', b: 'JPN' },
                { label: 'Trung Quốc vs Ý (La Mã)', a: 'CHN', b: 'ITA' },
                { label: 'Anh vs Pháp', a: 'GBR', b: 'FRA' },
                { label: 'Hoa Kỳ vs Nga', a: 'USA', b: 'RUS' },
                { label: 'Ai Cập vs Iran (Ba Tư)', a: 'EGY', b: 'IRN' },
              ].map((pair) => (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => {
                    setCountryAId(pair.a);
                    setCountryBId(pair.b);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-slate-200 font-semibold transition cursor-pointer"
                >
                  {pair.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
              <div className="md:col-span-5">
                <label className="block text-[11px] font-bold uppercase text-sky-300 mb-1">
                  Quốc gia A ({WORLD_COUNTRIES_HISTORY.length} quốc gia & lãnh thổ)
                </label>
                <select
                  value={countryA.id}
                  onChange={(e) => setCountryAId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-sky-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {WORLD_COUNTRIES_HISTORY.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.englishName} • {c.id})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setCountryAId(countryB.id);
                    setCountryBId(countryA.id);
                  }}
                  title="Đổi bên A ⇄ B"
                  className="p-2.5 rounded-full bg-slate-900 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-slate-700 transition cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              <div className="md:col-span-5">
                <label className="block text-[11px] font-bold uppercase text-rose-300 mb-1">
                  Quốc gia B ({WORLD_COUNTRIES_HISTORY.length} quốc gia & lãnh thổ)
                </label>
                <select
                  value={countryB.id}
                  onChange={(e) => setCountryBId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-rose-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {WORLD_COUNTRIES_HISTORY.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.englishName} • {c.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Side-by-Side Country Comparison Cards (Always 2 Parallel Columns + Row-Aligned) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {[
              { c: countryA, m: metricsA, accent: 'sky' as const },
              { c: countryB, m: metricsB, accent: 'rose' as const },
            ].map(({ c, m, accent }, idx) => (
              <div
                key={`${c.id}-${idx}`}
                className={`rounded-3xl border p-3 sm:p-6 grid grid-cols-1 min-w-0 overflow-hidden row-span-4 grid-rows-subgrid gap-y-3 sm:gap-y-4 bg-gradient-to-b from-[#12192c] to-[#0a0f1a] ${
                  accent === 'sky' ? 'border-sky-500/40' : 'border-rose-500/40'
                }`}
              >
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0 self-start">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <img
                      src={c.flagUrl}
                      alt={c.name}
                      className="w-16 h-11 rounded-lg object-contain bg-slate-950 border border-white/20 shrink-0"
                    />
                    <div className="w-11 h-11 rounded-lg bg-white/95 p-1 flex items-center justify-center shrink-0">
                      <img
                        src={c.coatOfArmsUrl}
                        alt={`Quốc huy ${c.name}`}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg sm:text-xl font-extrabold text-white break-words leading-snug">
                        {c.name}
                      </h3>
                      <div className="text-xs text-slate-400 break-words">
                        Thủ đô: <strong className="text-slate-200">{c.capital}</strong> •{' '}
                        {c.subregion}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCountry(c)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer shrink-0"
                  >
                    Mở hồ sơ →
                  </button>
                </div>

                {/* Numeric Stats Row */}
                {(() => {
                  const cTerms = classifyCountryTerminology(c);
                  return (
                    <>
                      <div className="grid grid-cols-3 gap-2.5 text-center min-w-0 self-start">
                        <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 min-w-0">
                          <div className="text-lg font-extrabold font-mono-num text-amber-300">
                            {m.dynastyCount}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {cTerms.comparePolityLabel}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 min-w-0">
                          <div className="text-lg font-extrabold font-mono-num text-sky-300">
                            {m.rulerCount}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {cTerms.compareLeaderLabel}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 min-w-0">
                          <div className="text-lg font-extrabold font-mono-num text-rose-300">
                            {c.relatedWarIds.length}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Chiến sự liên quan
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-1.5 min-w-0 self-stretch">
                        <div className="text-xs font-bold uppercase text-amber-300 flex items-center gap-1.5">
                          <Crown className="w-3.5 h-3.5 shrink-0" />
                          <span>{cTerms.lineageBannerTitle}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed break-words">
                          {c.feudalDynastiesSummary}
                        </p>
                      </div>

                      <div className="space-y-2 min-w-0 self-start">
                        <div className="text-xs font-bold uppercase text-slate-300">
                          {cTerms.hasMonarchy
                            ? `Danh sách Vương triều / Thể chế & Số đời (${m.topDynasties.length}):`
                            : `Danh sách Thời kỳ Thể chế & Lãnh đạo (${m.topDynasties.length}):`}
                        </div>
                        <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
                          {m.topDynasties.map((d, dIdx) => (
                            <div
                              key={dIdx}
                              className="rounded-xl bg-slate-950/90 border border-slate-800/90 px-3 py-2 flex items-start justify-between gap-2.5 text-xs min-w-0"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="font-bold text-white break-words leading-snug">
                                  {d.name}
                                </div>
                                <div className="text-[11px] font-mono-num text-slate-400 mt-0.5 break-words">
                                  {d.period}
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 font-mono-num font-bold shrink-0 mt-0.5">
                                {cTerms.hasMonarchy
                                  ? `${d.count} đời`
                                  : `${d.count} vị`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ARENA 2: COMPARE 2 COMMANDERS                                         */}
      {/* ===================================================================== */}
      {mode === 'commanders' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-amber-300 font-bold mr-1">Cặp danh tướng kinh điển:</span>
              {defaultCmdPairs.map((pair) => (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => {
                    setCmdAId(pair.a);
                    setCmdBId(pair.b);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-slate-200 font-semibold transition cursor-pointer"
                >
                  {pair.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
              <div className="md:col-span-5 space-y-1.5">
                <label className="block text-[11px] font-bold uppercase text-sky-300">
                  Danh tướng A ({HISTORICAL_COMMANDERS.length} hồ sơ)
                </label>
                <input
                  type="text"
                  value={cmdFilterA}
                  onChange={(e) => setCmdFilterA(e.target.value)}
                  placeholder="Lọc nhanh tên tướng A..."
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                />
                <select
                  value={commanderA.id}
                  onChange={(e) => setCmdAId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-sky-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {filteredCmdOptionsA.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.allegiance} ({c.lifespan})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setCmdAId(commanderB.id);
                    setCmdBId(commanderA.id);
                  }}
                  title="Đổi bên A ⇄ B"
                  className="p-2.5 rounded-full bg-slate-900 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-slate-700 transition cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              <div className="md:col-span-5 space-y-1.5">
                <label className="block text-[11px] font-bold uppercase text-rose-300">
                  Danh tướng B ({HISTORICAL_COMMANDERS.length} hồ sơ)
                </label>
                <input
                  type="text"
                  value={cmdFilterB}
                  onChange={(e) => setCmdFilterB(e.target.value)}
                  placeholder="Lọc nhanh tên tướng B..."
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                />
                <select
                  value={commanderB.id}
                  onChange={(e) => setCmdBId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-rose-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {filteredCmdOptionsB.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.allegiance} ({c.lifespan})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {[
              { cmd: commanderA, accent: 'sky' as const },
              { cmd: commanderB, accent: 'rose' as const },
            ].map(({ cmd, accent }, idx) => {
              const flag = FLAG_REGISTRY[cmd.flagCode];
              return (
                <div
                  key={`${cmd.id}-${idx}`}
                  className={`rounded-3xl border p-3 sm:p-6 grid grid-cols-1 min-w-0 overflow-hidden row-span-4 grid-rows-subgrid gap-y-3 sm:gap-y-4 bg-gradient-to-b from-[#12192c] to-[#0a0f1a] ${
                    accent === 'sky' ? 'border-sky-500/40' : 'border-rose-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {cmd.portraitUrl ? (
                        <img
                          src={cmd.portraitUrl}
                          alt={cmd.name}
                          className="w-20 h-24 rounded-2xl object-cover object-top border border-amber-400/50 shrink-0"
                        />
                      ) : (
                        <div className="w-20 h-24 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-amber-400 shrink-0">
                          <Shield className="w-8 h-8" />
                        </div>
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {flag && (
                            <img
                              src={flag.url}
                              alt={flag.countryName}
                              className="w-6 h-4 rounded-[2px] object-cover border border-white/25"
                            />
                          )}
                          <span className="text-xs font-mono-num font-bold text-amber-300">
                            {cmd.lifespan}
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-white mt-1">
                          {cmd.name}
                        </h3>
                        <div className="text-xs text-sky-300 font-semibold">
                          {cmd.title}
                        </div>
                        <div className="text-xs text-slate-400">{cmd.allegiance}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCommander(cmd)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer shrink-0"
                    >
                      Tiểu sử →
                    </button>
                  </div>

                  <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3.5">
                    <div className="text-[11px] font-bold uppercase text-amber-300 mb-1">
                      Đỉnh Cao Sự Nghiệp Quân Sự
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                      {cmd.careerHighlight}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
                    <div className="text-[11px] font-bold uppercase text-sky-300 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Dấu Ấn Nghệ Thuật Chiến Thuật & Chỉ Huy
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {cmd.tacticalSignature}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase text-slate-300">
                      Tổng hợp Chiến công ({cmd.campaignsAndDeeds.length} dấu mốc):
                    </div>
                    <ul className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                      {cmd.campaignsAndDeeds.map((deed, dIdx) => (
                        <li
                          key={dIdx}
                          className="rounded-xl bg-slate-950/90 border border-slate-800/90 p-2.5 text-xs text-slate-200 leading-relaxed flex items-start gap-2"
                        >
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono-num text-[10px] font-bold shrink-0">
                            #{dIdx + 1}
                          </span>
                          <span>{deed}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ARENA 3: COMPARE 2 MILITARY CAMPAIGNS / WARS                          */}
      {/* ===================================================================== */}
      {mode === 'wars' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-amber-300 font-bold mr-1">Cặp chiến dịch đối chiếu:</span>
              {[
                {
                  label: 'Đại Việt kháng Nguyên Mông vs Tây Hán đánh Hung Nô',
                  a: 'dai-viet-mongol-wars',
                  b: 'han-xiongnu-war',
                },
                {
                  label: 'Thế chiến I vs Thế chiến II',
                  a: 'world-war-i',
                  b: 'world-war-ii',
                },
                {
                  label: 'Tam Quốc Xích Bích vs Chiến Quốc Nhật Bản',
                  a: 'three-kingdoms-war',
                  b: 'sengoku-jidai-sekigahara',
                },
                {
                  label: 'Chiến dịch Tĩnh Nan vs Chiến tranh Trăm Năm',
                  a: 'jingnan-campaign',
                  b: 'hundred-years-war',
                },
                {
                  label: 'Bạch Đằng 938 vs Sông Phì Thủy 383',
                  a: 'bach-dang-938',
                  b: 'battle-of-fei-river-383',
                },
              ].map((pair) => (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => {
                    setWarAId(pair.a);
                    setWarBId(pair.b);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-slate-200 font-semibold transition cursor-pointer"
                >
                  {pair.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
              <div className="md:col-span-5">
                <label className="block text-[11px] font-bold uppercase text-sky-300 mb-1">
                  Chiến dịch A ({ALL_WARS.length} hồ sơ chiến sự)
                </label>
                <select
                  value={warA.id}
                  onChange={(e) => setWarAId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-sky-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {ALL_WARS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({w.dateDisplay})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setWarAId(warB.id);
                    setWarBId(warA.id);
                  }}
                  title="Đổi bên A ⇄ B"
                  className="p-2.5 rounded-full bg-slate-900 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-slate-700 transition cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              <div className="md:col-span-5">
                <label className="block text-[11px] font-bold uppercase text-rose-300 mb-1">
                  Chiến dịch B ({ALL_WARS.length} hồ sơ chiến sự)
                </label>
                <select
                  value={warB.id}
                  onChange={(e) => setWarBId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-rose-500/40 text-sm font-bold text-white focus:outline-none"
                >
                  {ALL_WARS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({w.dateDisplay})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            {[
              { w: warA, accent: 'sky' as const },
              { w: warB, accent: 'rose' as const },
            ].map(({ w, accent }, idx) => {
              const fa = getFlagsForWarSide(w.id, 'sideA');
              const fb = getFlagsForWarSide(w.id, 'sideB');
              const maxTroops = Math.max(
                1,
                warA.stats.troopsNumeric,
                warB.stats.troopsNumeric
              );
              const maxDeaths = Math.max(
                1,
                warA.stats.deathsNumeric,
                warB.stats.deathsNumeric
              );

              return (
                <div
                  key={`${w.id}-${idx}`}
                  className={`rounded-3xl border p-3 sm:p-6 grid grid-cols-1 min-w-0 overflow-hidden row-span-5 grid-rows-subgrid gap-y-3 sm:gap-y-4 bg-gradient-to-b from-[#12192c] to-[#0a0f1a] ${
                    accent === 'sky' ? 'border-sky-500/40' : 'border-rose-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${WAR_SCALE_META[w.scale].badgeClass}`}
                        >
                          {WAR_SCALE_META[w.scale].label}
                        </span>
                        <span className="text-xs font-mono-num font-bold text-amber-300">
                          {w.dateDisplay}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-white leading-snug">
                        {w.name}
                      </h3>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Chiến trường: {w.region}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectWar(w)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer shrink-0"
                    >
                      Bản đồ →
                    </button>
                  </div>

                  {/* Belligerents Flags Row */}
                  <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                        PHE A
                      </span>
                      {fa.slice(0, 3).map((fl) => (
                        <img
                          key={fl.code}
                          src={fl.url}
                          alt={fl.countryName}
                          title={fl.countryName}
                          className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                        />
                      ))}
                      <span className="text-slate-200 font-semibold break-words min-w-0">
                        {w.belligerents.sideA.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px] shrink-0">
                        PHE B
                      </span>
                      {fb.slice(0, 3).map((fl) => (
                        <img
                          key={fl.code}
                          src={fl.url}
                          alt={fl.countryName}
                          title={fl.countryName}
                          className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shrink-0"
                        />
                      ))}
                      <span className="text-slate-200 font-semibold break-words min-w-0">
                        {w.belligerents.sideB.badge}
                      </span>
                    </div>
                  </div>

                  {/* Quantitative Bars */}
                  <div className="space-y-3 rounded-2xl bg-slate-950/85 border border-slate-800 p-4 text-xs">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sky-300 font-bold inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" /> Tổng quân số huy động
                        </span>
                        <span className="font-mono-num text-white font-bold">
                          {w.stats.totalTroopsMobilized}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className="h-full bg-sky-400 rounded-full"
                          style={{
                            width: `${Math.max(
                              4,
                              (w.stats.troopsNumeric / maxTroops) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-rose-300 font-bold inline-flex items-center gap-1">
                          <Skull className="w-3.5 h-3.5" /> Tổng sinh mạng thiệt hại
                        </span>
                        <span className="font-mono-num text-rose-200 font-bold">
                          {w.stats.totalDeathsEstimate}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className="h-full bg-rose-500 rounded-full"
                          style={{
                            width: `${Math.max(
                              4,
                              (w.stats.deathsNumeric / maxDeaths) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        Thời lượng: <strong>{w.durationDisplay}</strong>
                      </span>
                      <span className="text-amber-300 font-bold">
                        {w.keyBattles.length} trận đánh trọng điểm
                      </span>
                    </div>
                  </div>

                  {/* Weapons & Tactics */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold uppercase text-amber-300">
                      Vũ khí & Chiến thuật đặc trưng:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {w.weaponsAndTactics.slice(0, 5).map((wt, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-200"
                        >
                          {wt}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Outcome */}
                  <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-3.5 text-xs text-slate-200 leading-relaxed">
                    <strong className="text-emerald-300">Kết cục & Hệ quả: </strong>
                    {w.outcome}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

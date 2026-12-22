import React, { useDeferredValue, useMemo, useState } from 'react';
import { EraId, WarRecord, WarScale } from '../types/history';
import { ALL_WARS, WAR_SCALE_META } from '../data/wars';
import { HISTORICAL_ERAS } from '../data/eras';
import { WAR_MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import type { CommanderProfile } from '../data/commanders';
import {
  getCachedCommanders,
  loadCommanders,
  useIdleDataset,
} from '../utils/lazyData';
import { getFlagsForWarSide } from '../data/warFlags';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import {
  Search,
  Swords,
  BarChart3,
  Scale,
  ArrowUpDown,
  MapPin,
  Users,
  Skull,
  Clock,
  Flame,
  Filter,
  Camera,
  ZoomIn,
  Compass,
} from 'lucide-react';

interface WarArchiveViewProps {
  onSelectWar: (war: WarRecord) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
  initialEraFilter?: EraId | 'all';
}

type SortKey =
  | 'chronological-asc'
  | 'chronological-desc'
  | 'deaths-desc'
  | 'deaths-asc'
  | 'troops-desc'
  | 'duration-asc'
  | 'duration-desc';

function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(num % 1_000_000 === 0 ? 0 : 2)} triệu`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(num % 1_000 === 0 ? 0 : 1)} nghìn`;
  }
  return num.toLocaleString('vi-VN');
}

// Pre-computed O(1) lookup maps for 60fps rendering of War Cards
const WAR_ERA_BY_ID = Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e]));
const EMPTY_COMMANDERS: CommanderProfile[] = [];
const WAR_SEARCH_HAYSTACK: Record<string, string> = Object.fromEntries(
  ALL_WARS.map((w) => [
    w.id,
    [
      w.name,
      w.englishName,
      w.region,
      w.dateDisplay,
      w.belligerents.sideA.name,
      w.belligerents.sideB.name,
      ...w.belligerents.sideA.commanders,
      ...w.belligerents.sideB.commanders,
      ...w.keyBattles.map((b) => b.name),
      ...w.weaponsAndTactics,
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

/**
 * Renders an authentic cartographic tactical war map thumbnail from the war's
 * real coordinates (`keyBattles` & `mapConfig.vectors`) whenever a war lacks
 * external photography or if an image fails to load, ensuring every war card
 * always displays a crisp `h-52` visual banner.
 */
const WarTacticalMapBanner: React.FC<{ war: WarRecord }> = ({ war }) => {
  const geo = useMemo(() => {
    const pts: { lat: number; lng: number }[] = [];
    war.keyBattles.forEach((b) => pts.push({ lat: b.lat, lng: b.lng }));
    (war.mapConfig.theaters || []).forEach((th) =>
      pts.push({ lat: th.lat, lng: th.lng })
    );
    (war.mapConfig.movements || []).forEach((mv) => {
      pts.push({ lat: mv.from[0], lng: mv.from[1] });
      (mv.waypoints || []).forEach((wp) =>
        pts.push({ lat: wp[0], lng: wp[1] })
      );
      pts.push({ lat: mv.to[0], lng: mv.to[1] });
    });
    (war.mapConfig.frontline?.coordinates || []).forEach(([la, ln]) =>
      pts.push({ lat: la, lng: ln })
    );
    if (pts.length === 0) {
      pts.push({
        lat: war.mapConfig.center[0],
        lng: war.mapConfig.center[1],
      });
    }

    let minLat = Infinity;
    let maxLat = -Infinity;
    let minLng = Infinity;
    let maxLng = -Infinity;
    pts.forEach((p) => {
      if (p.lat < minLat) minLat = p.lat;
      if (p.lat > maxLat) maxLat = p.lat;
      if (p.lng < minLng) minLng = p.lng;
      if (p.lng > maxLng) maxLng = p.lng;
    });

    const midLat = (minLat + maxLat) / 2;
    const cosLat = Math.max(0.28, Math.cos((midLat * Math.PI) / 180));
    const latSpan = Math.max(1.4, (maxLat - minLat) * 1.45);
    const lngSpan = Math.max(2.4, (maxLng - minLng) * 1.45);

    const W = 640;
    const H = 220;
    const padX = 56;
    const padY = 34;
    const usableW = W - padX * 2;
    const usableH = H - padY * 2;

    const scaleX = usableW / (lngSpan * cosLat);
    const scaleY = usableH / latSpan;
    const scale = Math.min(scaleX, scaleY);
    const midLng = (minLng + maxLng) / 2;

    const project = (lat: number, lng: number): [number, number] => {
      const x = W / 2 + (lng - midLng) * cosLat * scale;
      const y = H / 2 - (lat - midLat) * scale;
      return [
        Math.max(24, Math.min(W - 24, x)),
        Math.max(22, Math.min(H - 22, y)),
      ];
    };

    const frontlineD =
      war.mapConfig.frontline && war.mapConfig.frontline.coordinates.length > 1
        ? war.mapConfig.frontline.coordinates
            .map(([la, ln], i) => {
              const [x, y] = project(la, ln);
              return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
            })
            .join(' ')
        : '';

    const vectorPaths = (war.mapConfig.movements || []).map((mv, idx) => {
      const chain: [number, number][] = [
        mv.from,
        ...(mv.waypoints || []),
        mv.to,
      ].map(([la, ln]) => project(la, ln));
      const d = chain
        .map(
          ([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
        )
        .join(' ');
      return {
        key: `${war.id}-vec-${idx}`,
        d,
        side: mv.side,
      };
    });

    const battlePins = war.keyBattles.map((b, idx) => {
      const [x, y] = project(b.lat, b.lng);
      const shortName = b.name.split('(')[0].trim();
      return {
        key: `${war.id}-bp-${idx}`,
        num: idx + 1,
        x,
        y,
        label: shortName.length > 26 ? `${shortName.slice(0, 25)}…` : shortName,
      };
    });

    return { W, H, midLat, midLng, frontlineD, vectorPaths, battlePins };
  }, [war]);

  return (
    <svg
      viewBox={`0 0 ${geo.W} ${geo.H}`}
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full select-none"
      aria-label={`Bản đồ chiến sự ${war.name}`}
    >
      <defs>
        <radialGradient id={`bg-${war.id}`} cx="50%" cy="45%" r="72%">
          <stop offset="0%" stopColor="#162642" />
          <stop offset="60%" stopColor="#0d1729" />
          <stop offset="100%" stopColor="#070c16" />
        </radialGradient>
        <marker
          id={`arr-a-${war.id}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8" />
        </marker>
        <marker
          id={`arr-b-${war.id}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185" />
        </marker>
      </defs>

      <rect width={geo.W} height={geo.H} fill={`url(#bg-${war.id})`} />

      {/* Cartographic Latitude / Longitude Graticule */}
      {[44, 88, 132, 176].map((y) => (
        <line
          key={`gy-${y}`}
          x1={0}
          y1={y}
          x2={geo.W}
          y2={y}
          stroke="#334155"
          strokeOpacity="0.32"
          strokeDasharray="3 5"
        />
      ))}
      {[80, 160, 240, 320, 400, 480, 560].map((x) => (
        <line
          key={`gx-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={geo.H}
          stroke="#334155"
          strokeOpacity="0.28"
          strokeDasharray="3 5"
        />
      ))}

      {/* Optional Frontline Path */}
      {geo.frontlineD && (
        <path
          d={geo.frontlineD}
          fill="none"
          stroke="#f59e0b"
          strokeOpacity="0.55"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
      )}

      {/* Tactical Radar Contours around Key Battles */}
      {geo.battlePins.map((bp) => (
        <g key={`${bp.key}-ring`}>
          <circle
            cx={bp.x}
            cy={bp.y}
            r={28}
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <circle
            cx={bp.x}
            cy={bp.y}
            r={16}
            fill="#f59e0b"
            fillOpacity="0.08"
            stroke="#f59e0b"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Troop Movement Vectors (Phe A Cyan, Phe B Rose) */}
      {geo.vectorPaths.map((vp) => (
        <g key={vp.key}>
          <path
            d={vp.d}
            fill="none"
            stroke={vp.side === 'A' ? '#38bdf8' : '#fb7185'}
            strokeOpacity="0.22"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={vp.d}
            fill="none"
            stroke={vp.side === 'A' ? '#38bdf8' : '#fb7185'}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd={`url(#arr-${vp.side === 'A' ? 'a' : 'b'}-${war.id})`}
          />
        </g>
      ))}

      {/* Numbered Key Battle Markers & Place Labels */}
      {geo.battlePins.map((bp, idx) => {
        const labelAbove = idx % 2 === 0;
        return (
          <g key={bp.key}>
            <circle
              cx={bp.x}
              cy={bp.y}
              r={9.5}
              fill="#090d16"
              stroke="#fbbf24"
              strokeWidth="2"
            />
            <text
              x={bp.x}
              y={bp.y + 3.4}
              textAnchor="middle"
              fill="#fde68a"
              fontSize="9.5"
              fontWeight="800"
            >
              {bp.num}
            </text>
            <text
              x={bp.x}
              y={labelAbove ? Math.max(14, bp.y - 13) : Math.min(geo.H - 8, bp.y + 21)}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="9.5"
              fontWeight="700"
              stroke="#070c16"
              strokeWidth="3"
              paintOrder="stroke"
            >
              {bp.label}
            </text>
          </g>
        );
      })}

      {/* Coordinate Watermark */}
      <text
        x={geo.W - 14}
        y={geo.H - 36}
        textAnchor="end"
        fill="#64748b"
        fontSize="8.5"
        fontFamily="monospace"
      >
        {`${Math.abs(geo.midLat).toFixed(1)}°${geo.midLat >= 0 ? 'B' : 'N'} • ${Math.abs(
          geo.midLng
        ).toFixed(1)}°${geo.midLng >= 0 ? 'Đ' : 'T'}`}
      </text>
    </svg>
  );
};

export const WarArchiveView: React.FC<WarArchiveViewProps> = ({
  onSelectWar,
  onOpenLightbox,
  initialEraFilter = 'all',
}) => {
  const [scaleFilter, setScaleFilter] = useState<WarScale | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>(initialEraFilter);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active2026'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('chronological-asc');
  const [activeToolTab, setActiveToolTab] = useState<'chart' | 'compare' | 'none'>('chart');
  const [chartMetric, setChartMetric] = useState<'deaths' | 'troops'>('deaths');

  const [compareIdA, setCompareIdA] = useState<string>('anglo-zanzibar-war');
  const [compareIdB, setCompareIdB] = useState<string>('world-war-ii');
  const [brokenHeroIds, setBrokenHeroIds] = useState<Record<string, boolean>>({});

  // Load 3.1MB commanders dataset in idle time after first paint
  const commandersList = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );
  const warCommandersIndex = useMemo(() => {
    const acc: Record<string, { total: number; pictured: CommanderProfile[] }> = {};
    for (const c of commandersList) {
      for (const wid of c.relatedWarIds) {
        if (!acc[wid]) acc[wid] = { total: 0, pictured: [] };
        acc[wid].total += 1;
        if (c.portraitUrl) acc[wid].pictured.push(c);
      }
    }
    return acc;
  }, [commandersList]);

  const warA = useMemo(
    () => ALL_WARS.find((w) => w.id === compareIdA) || ALL_WARS[0],
    [compareIdA]
  );
  const warB = useMemo(
    () => ALL_WARS.find((w) => w.id === compareIdB) || ALL_WARS[ALL_WARS.length - 1],
    [compareIdB]
  );

  const scaleCounts = useMemo(() => {
    const counts: Record<WarScale, number> = {
      micro: 0,
      regional: 0,
      major: 0,
      world: 0,
    };
    ALL_WARS.forEach((w) => {
      counts[w.scale]++;
    });
    return counts;
  }, []);

  const deferredSearchQuery = useDeferredValue(searchQuery);

  const filteredWars = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    const result = ALL_WARS.filter((w) => {
      if (scaleFilter !== 'all' && w.scale !== scaleFilter) return false;
      if (eraFilter !== 'all' && w.eraId !== eraFilter) return false;
      if (statusFilter === 'active2026' && w.status === 'concluded') return false;
      if (q && !(WAR_SEARCH_HAYSTACK[w.id] || '').includes(q)) return false;
      return true;
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'chronological-asc':
          return a.startYear - b.startYear;
        case 'chronological-desc':
          return b.startYear - a.startYear;
        case 'deaths-desc':
          return b.stats.deathsNumeric - a.stats.deathsNumeric;
        case 'deaths-asc':
          return a.stats.deathsNumeric - b.stats.deathsNumeric;
        case 'troops-desc':
          return b.stats.troopsNumeric - a.stats.troopsNumeric;
        case 'duration-asc':
          return a.durationDays - b.durationDays;
        case 'duration-desc':
          return b.durationDays - a.durationDays;
      }
    });
  }, [scaleFilter, eraFilter, statusFilter, deferredSearchQuery, sortBy]);

  const progressive = useProgressiveSlice(filteredWars, 24);

  const maxLogDeaths = Math.log10(80_000_000);
  const maxLogTroops = Math.log10(120_000_000);

  return (
    <div className="space-y-6">
      {/* Editorial Section Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2">
              <Swords className="w-3.5 h-3.5" />
              <span>Hồ sơ Quân sự & Chiến tranh</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
              Chiến Tranh, Số Liệu Quân Sự & Bản Đồ Chiến Dịch
            </h2>
            <p className="text-sm text-stone-400 mt-2 leading-relaxed max-w-4xl">
              Tổng hợp <strong className="text-stone-200">{ALL_WARS.length} cuộc chiến tiêu biểu</strong> từ
              thời Tiền sử (<em>Jebel Sahaba, ~11.500 TCN</em>) đến tháng 12/2026 — kèm tư liệu bảo tàng,
              hồ sơ tướng lĩnh và bản đồ chiến thuật tương tác.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveToolTab(activeToolTab === 'chart' ? 'none' : 'chart')
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                activeToolTab === 'chart'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-[#1b1a17] text-stone-200 border-stone-700/80 hover:border-amber-500/50'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Biểu đồ quy mô
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveToolTab(activeToolTab === 'compare' ? 'none' : 'compare')
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                activeToolTab === 'compare'
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-[#1b1a17] text-stone-200 border-stone-700/80 hover:border-amber-500/50'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              So sánh 2 cuộc chiến
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-5">
          {(['micro', 'regional', 'major', 'world'] as WarScale[]).map((sc) => {
            const meta = WAR_SCALE_META[sc];
            const active = scaleFilter === sc;
            return (
              <button
                key={sc}
                type="button"
                onClick={() => setScaleFilter(active ? 'all' : sc)}
                className={`text-left rounded-2xl p-4 border transition ${
                  active
                    ? 'bg-slate-900 border-amber-400 ring-2 ring-amber-400/30'
                    : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${meta.badgeClass}`}
                  >
                    {meta.shortLabel}
                  </span>
                  <span className="text-lg font-extrabold font-mono-num text-white">
                    {scaleCounts[sc]}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-100 mb-1">{meta.label}</div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {meta.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool 1: Logarithmic Scale Chart */}
      {activeToolTab === 'chart' && (
        <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Phổ Định Lượng "Từ Nhỏ Đến To" (Thang Logarit 10ˣ — Nhấp vào thanh để mở Bản đồ)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                So sánh trực quan trên cùng khung hình từ xung đột vài trăm người đến Đại Thế chiến
                75–115 triệu người
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-slate-900 border border-slate-700 p-1 self-start">
              <button
                type="button"
                onClick={() => setChartMetric('deaths')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  chartMetric === 'deaths'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Theo Thương vong / Tử vong
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('troops')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  chartMetric === 'troops'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Theo Tổng quân huy động
              </button>
            </div>
          </div>

          <div className="max-h-[320px] overflow-y-auto pr-2 space-y-2">
            {[...filteredWars]
              .sort((a, b) =>
                chartMetric === 'deaths'
                  ? b.stats.deathsNumeric - a.stats.deathsNumeric
                  : b.stats.troopsNumeric - a.stats.troopsNumeric
              )
              .map((w) => {
                const rawVal =
                  chartMetric === 'deaths'
                    ? w.stats.deathsNumeric
                    : w.stats.troopsNumeric;
                const maxLog = chartMetric === 'deaths' ? maxLogDeaths : maxLogTroops;
                const pct = Math.max(
                  6,
                  Math.min(100, (Math.log10(Math.max(rawVal, 10)) / maxLog) * 100)
                );
                const scaleColor = WAR_SCALE_META[w.scale].hex;

                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWar(w)}
                    className="w-full group text-left flex items-center gap-3 py-1.5 px-2.5 rounded-xl hover:bg-slate-900/90 transition"
                  >
                    <div className="w-44 sm:w-64 shrink-0 truncate text-xs font-medium text-slate-200 group-hover:text-amber-300">
                      {w.name}
                    </div>
                    <div className="flex-1 h-5 bg-slate-900/90 rounded-full overflow-hidden border border-slate-800/80 relative">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, ${scaleColor}88, ${scaleColor})`,
                        }}
                      />
                    </div>
                    <div className="w-28 sm:w-32 text-right font-mono-num text-xs font-bold text-slate-200 shrink-0">
                      ~{formatCompactNumber(rawVal)}
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Tool 2: Head-to-Head Comparator */}
      {activeToolTab === 'compare' && (
        <div className="rounded-2xl border border-rose-500/35 bg-[#0e1320] p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-rose-300 flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Bàn Cân Quân Sự: So Sánh Trực Diện Hai Cuộc Chiến Bất Kỳ
              </h3>
              <p className="text-xs text-slate-400">
                Chọn 2 cuộc chiến để đối chiếu quy mô binh lực, thời lượng, thương vong và tư liệu
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCompareIdA('anglo-zanzibar-war');
                  setCompareIdB('world-war-ii');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-amber-300 border border-slate-700"
              >
                Nhỏ nhất (38 phút) vs Thế chiến II
              </button>
              <button
                type="button"
                onClick={() => {
                  setCompareIdA('vietnam-war');
                  setCompareIdB('russia-ukraine-war');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-sky-300 border border-slate-700"
              >
                Chiến tranh Việt Nam vs Nga–Ukraine (2026)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCompareIdA('dai-viet-mongol-wars');
                  setCompareIdB('tay-son-qing-war');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-emerald-300 border border-slate-700"
              >
                Chống Nguyên–Mông vs Ngọc Hồi–Đống Đa
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-sky-400 mb-1.5">
                Cuộc chiến đối chiếu #1
              </label>
              <select
                value={compareIdA}
                onChange={(e) => setCompareIdA(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-sky-500/40 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
              >
                {ALL_WARS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} ({w.dateDisplay.slice(0, 22)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-400 mb-1.5">
                Cuộc chiến đối chiếu #2
              </label>
              <select
                value={compareIdB}
                onChange={(e) => setCompareIdB(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-rose-500/40 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400"
              >
                {ALL_WARS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} ({w.dateDisplay.slice(0, 22)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900/90 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="p-3 w-1/5 font-semibold text-amber-300">Chỉ tiêu Quân sự</th>
                  <th className="p-3 w-2/5 font-bold text-sky-300">{warA.name}</th>
                  <th className="p-3 w-2/5 font-bold text-rose-300">{warB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-[#0b101b]">
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Niên đại & Khu vực</td>
                  <td className="p-3 text-slate-200">
                    {warA.dateDisplay}
                    <div className="text-xs text-slate-400 mt-0.5">{warA.region}</div>
                  </td>
                  <td className="p-3 text-slate-200">
                    {warB.dateDisplay}
                    <div className="text-xs text-slate-400 mt-0.5">{warB.region}</div>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Quốc kỳ / Kỳ hiệu hai phe</td>
                  <td className="p-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {getFlagsForWarSide(warA.id, 'sideA').map((fl) => (
                        <img
                          key={`cmpA-a-${fl.code}`}
                          src={fl.url}
                          alt={fl.name}
                          title={`Phe A: ${fl.name}`}
                          className="w-6 h-4 rounded-[2px] object-cover border border-sky-400/50"
                        />
                      ))}
                      <span className="text-[10px] font-extrabold text-amber-400 px-1">VS</span>
                      {getFlagsForWarSide(warA.id, 'sideB').map((fl) => (
                        <img
                          key={`cmpA-b-${fl.code}`}
                          src={fl.url}
                          alt={fl.name}
                          title={`Phe B: ${fl.name}`}
                          className="w-6 h-4 rounded-[2px] object-cover border border-rose-400/50"
                        />
                      ))}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {getFlagsForWarSide(warB.id, 'sideA').map((fl) => (
                        <img
                          key={`cmpB-a-${fl.code}`}
                          src={fl.url}
                          alt={fl.name}
                          title={`Phe A: ${fl.name}`}
                          className="w-6 h-4 rounded-[2px] object-cover border border-sky-400/50"
                        />
                      ))}
                      <span className="text-[10px] font-extrabold text-amber-400 px-1">VS</span>
                      {getFlagsForWarSide(warB.id, 'sideB').map((fl) => (
                        <img
                          key={`cmpB-b-${fl.code}`}
                          src={fl.url}
                          alt={fl.name}
                          title={`Phe B: ${fl.name}`}
                          className="w-6 h-4 rounded-[2px] object-cover border border-rose-400/50"
                        />
                      ))}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Thời lượng</td>
                  <td className="p-3 font-semibold text-white">{warA.durationDisplay}</td>
                  <td className="p-3 font-semibold text-white">{warB.durationDisplay}</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Tổng quân huy động</td>
                  <td className="p-3 text-sky-200 font-medium">
                    {warA.stats.totalTroopsMobilized}
                  </td>
                  <td className="p-3 text-rose-200 font-medium">
                    {warB.stats.totalTroopsMobilized}
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Tổng thiệt mạng / Thương vong</td>
                  <td className="p-3 text-amber-200 font-bold">
                    {warA.stats.totalDeathsEstimate}
                  </td>
                  <td className="p-3 text-amber-200 font-bold">
                    {warB.stats.totalDeathsEstimate}
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Cường độ mỗi ngày</td>
                  <td className="p-3 text-slate-300">{warA.stats.dailyDeathRateEstimate}</td>
                  <td className="p-3 text-slate-300">{warB.stats.dailyDeathRateEstimate}</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-400">Bản đồ chi tiết</td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => onSelectWar(warA)}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold"
                    >
                      Mở Bản đồ Chiến sự #1
                    </button>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => onSelectWar(warB)}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
                    >
                      Mở Bản đồ Chiến sự #2
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Search, Era Filter & Multi-Metric Sort Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0e1320] p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm cuộc chiến, tướng lĩnh (Hannibal, Trần Hưng Đạo, Napoleon...), trận đánh, vũ khí..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/60"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
              className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500/60"
            >
              <option value="all">Tất cả 8 Kỷ nguyên</option>
              {HISTORICAL_ERAS.map((era) => (
                <option key={era.id} value={era.id}>
                  {era.order}. {era.shortName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() =>
              setStatusFilter(statusFilter === 'all' ? 'active2026' : 'all')
            }
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              statusFilter === 'active2026'
                ? 'bg-red-600/20 border-red-500 text-red-300'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            ● Điểm nóng 2025–12/2026
          </button>

          <div className="inline-flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500/60"
            >
              <option value="chronological-asc">Thời gian: Đồ Đá → 12/2026</option>
              <option value="chronological-desc">Thời gian: 12/2026 → Cổ đại</option>
              <option value="deaths-desc">Thương vong: Lớn nhất → Nhỏ nhất</option>
              <option value="deaths-asc">Thương vong: Nhỏ nhất → Lớn nhất</option>
              <option value="troops-desc">Quân số huy động: Cao → Thấp</option>
              <option value="duration-asc">Thời lượng: Ngắn nhất (38 phút) → Dài nhất</option>
              <option value="duration-desc">Thời lượng: Dài nhất → Ngắn nhất</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary Strip */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Đang hiển thị <strong className="text-white">{filteredWars.length}</strong> /{' '}
          {ALL_WARS.length} cuộc chiến tranh & xung đột (có ảnh tư liệu & bản đồ)
        </span>
        {(scaleFilter !== 'all' ||
          eraFilter !== 'all' ||
          statusFilter !== 'all' ||
          searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setScaleFilter('all');
              setEraFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="text-amber-400 hover:underline font-medium"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>

      {/* War Cards Grid with Rich Hero Images & Commander Avatars (Progressive Infinite Scroll) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {progressive.visibleItems.map((war) => {
          const scaleMeta = WAR_SCALE_META[war.scale];
          const era = WAR_ERA_BY_ID[war.eraId];
          const warPhotos = WAR_MEDIA_CATALOG[war.id] || [];
          const heroPhoto = warPhotos[0];
          const cmdStat = warCommandersIndex[war.id];
          const warCommandersCount = cmdStat?.total || 0;
          const warPicturedCommanders = cmdStat?.pictured || [];
          const sideAFlags = getFlagsForWarSide(war.id, 'sideA');
          const sideBFlags = getFlagsForWarSide(war.id, 'sideB');

          return (
            <div
              key={war.id}
              onClick={() => onSelectWar(war)}
              className="cv-auto-card group cursor-pointer rounded-2xl border border-slate-800/90 hover:border-amber-500/60 bg-gradient-to-b from-[#111726] to-[#0b0f19] overflow-hidden transition-all duration-300 hover:shadow-[0_12px_40px_-12px_rgba(245,158,11,0.28)] flex flex-col h-full"
            >
              {/* Fixed-Height Hero Image / Tactical War Map Banner (100% cards identical height) */}
              <div className="relative h-52 bg-slate-950 overflow-hidden shrink-0">
                {heroPhoto && !brokenHeroIds[war.id] ? (
                  <img
                    src={heroPhoto.url}
                    alt={heroPhoto.title}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setBrokenHeroIds((prev) => ({ ...prev, [war.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <WarTacticalMapBanner war={war} />
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111726] via-black/20 to-black/35" />

                {/* Top Overlaid Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border backdrop-blur-md bg-slate-950/75 ${scaleMeta.badgeClass}`}
                    >
                      {scaleMeta.shortLabel}
                    </span>
                    {era && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] bg-slate-950/80 text-amber-200 border border-slate-700/80 backdrop-blur-md">
                        {era.shortName}
                      </span>
                    )}
                    {war.status === 'ongoing-2026' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-600/85 text-white border border-red-400">
                        ● Đang diễn ra 12/2026
                      </span>
                    )}
                  </div>

                  {heroPhoto && !brokenHeroIds[war.id] ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLightbox(warPhotos, 0);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950/80 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700 text-[11px] font-semibold transition shrink-0"
                      title="Phóng to tư liệu ảnh"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{warPhotos.length}</span>
                      <ZoomIn className="w-3 h-3" />
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-950/85 text-sky-300 border border-sky-500/35 text-[10.5px] font-bold shrink-0">
                      <Compass className="w-3.5 h-3.5" />
                      <span>Sa bàn chiến sự</span>
                    </span>
                  )}
                </div>

                {/* Bottom Caption Preview & Commander Avatars */}
                <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <span className="text-xs font-mono-num font-bold text-amber-300 bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-amber-500/30">
                    {war.startYear < 0
                      ? `${Math.abs(war.startYear)} TCN`
                      : war.startYear === war.endYear
                      ? `${war.startYear}`
                      : `${war.startYear}–${war.endYear}`}
                  </span>

                  {warPicturedCommanders.length > 0 && (
                    <div className="flex items-center -space-x-2">
                      {warPicturedCommanders.slice(0, 5).map((cmd) => (
                        <img
                          key={cmd.id}
                          src={cmd.portraitUrl}
                          alt={cmd.name}
                          title={`Tướng lĩnh: ${cmd.name}`}
                          className="w-8 h-8 rounded-full object-cover object-top border-2 border-amber-400 shadow-md bg-slate-900"
                        />
                      ))}
                      {warPicturedCommanders.length > 5 && (
                        <span
                          title={`Còn ${warPicturedCommanders.length - 5} chân dung tướng lĩnh khác trong hồ sơ`}
                          className="w-8 h-8 rounded-full bg-slate-950/95 border-2 border-amber-400 text-[10px] font-extrabold text-amber-300 flex items-center justify-center shadow-md"
                        >
                          +{warPicturedCommanders.length - 5}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Strictly Row-Aligned Body across Side-by-Side Cards */}
              <div className="p-5 flex-1 flex flex-col">
                <h3
                  title={war.name}
                  className="text-lg sm:text-xl font-extrabold text-white group-hover:text-amber-300 transition leading-snug line-clamp-2 min-h-[3.5rem]"
                >
                  {war.name}
                </h3>

                <div
                  title={war.region}
                  className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5 h-5"
                >
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="truncate">{war.region}</span>
                </div>

                {/* Belligerents VS Box with Symmetrical Fixed Row Heights */}
                <div className="mt-3.5 grid grid-cols-11 items-center gap-2 rounded-xl bg-slate-950/75 border border-slate-800/90 p-3 text-xs min-h-[5.35rem]">
                  <div className="col-span-5 flex flex-col justify-between gap-1.5 h-full">
                    <div className="flex flex-wrap items-center gap-1 min-h-[1.125rem]">
                      <span className="text-[10px] font-bold uppercase text-sky-400 mr-1">
                        Phe A
                      </span>
                      {sideAFlags.slice(0, 4).map((fl) => (
                        <img
                          key={`card-a-${war.id}-${fl.code}`}
                          src={fl.url}
                          alt={fl.countryName}
                          title={fl.countryName}
                          className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shadow-sm"
                        />
                      ))}
                    </div>
                    <div
                      title={war.belligerents.sideA.badge}
                      className="font-semibold text-slate-100 line-clamp-2 min-h-[2rem] leading-4 flex items-center"
                    >
                      <span>{war.belligerents.sideA.badge}</span>
                    </div>
                  </div>
                  <div className="col-span-1 text-center font-extrabold text-amber-500 text-xs">
                    VS
                  </div>
                  <div className="col-span-5 text-right flex flex-col justify-between gap-1.5 h-full">
                    <div className="flex flex-wrap items-center justify-end gap-1 min-h-[1.125rem]">
                      {sideBFlags.slice(0, 4).map((fl) => (
                        <img
                          key={`card-b-${war.id}-${fl.code}`}
                          src={fl.url}
                          alt={fl.countryName}
                          title={fl.countryName}
                          className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shadow-sm"
                        />
                      ))}
                      <span className="text-[10px] font-bold uppercase text-rose-400 ml-1">
                        Phe B
                      </span>
                    </div>
                    <div
                      title={war.belligerents.sideB.badge}
                      className="font-semibold text-slate-100 line-clamp-2 min-h-[2rem] leading-4 flex items-center justify-end"
                    >
                      <span>{war.belligerents.sideB.badge}</span>
                    </div>
                  </div>
                </div>

                {/* 3 Key Stats Mini Grid (Fixed Identical Height) */}
                <div className="mt-3.5 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-2.5 h-[3.75rem] flex flex-col justify-center">
                    <div className="text-[10px] text-rose-400 font-semibold flex items-center gap-1">
                      <Skull className="w-3 h-3 shrink-0" />
                      <span className="truncate">Thiệt mạng</span>
                    </div>
                    <div className="font-bold text-white font-mono-num mt-0.5 truncate">
                      ~{formatCompactNumber(war.stats.deathsNumeric)}
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-2.5 h-[3.75rem] flex flex-col justify-center">
                    <div className="text-[10px] text-sky-400 font-semibold flex items-center gap-1">
                      <Users className="w-3 h-3 shrink-0" />
                      <span className="truncate">Quân huy động</span>
                    </div>
                    <div className="font-bold text-white font-mono-num mt-0.5 truncate">
                      ~{formatCompactNumber(war.stats.troopsNumeric)}
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-2.5 h-[3.75rem] flex flex-col justify-center">
                    <div className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span className="truncate">Thời lượng</span>
                    </div>
                    <div
                      title={war.durationDisplay}
                      className="font-bold text-white mt-0.5 truncate"
                    >
                      {war.durationDays < 1
                        ? '38 phút!'
                        : war.durationDays <= 90
                        ? `${Math.round(war.durationDays)} ngày`
                        : war.durationDisplay.split('(')[0].trim()}
                    </div>
                  </div>
                </div>

                <p
                  title={war.historicalImpact}
                  className="text-xs text-slate-300 mt-3.5 line-clamp-2 leading-relaxed min-h-[2.5rem]"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-400 inline mr-1 -mt-0.5" />
                  {war.historicalImpact}
                </p>
              </div>

              {/* Card Footer CTA */}
              <div className="mt-auto px-5 pb-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  <strong className="text-rose-300">{war.keyBattles.length}</strong> trận đánh •{' '}
                  <strong className="text-amber-300">{warCommandersCount}</strong> tiểu sử tướng
                </span>
                <span className="font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                  Xem Bản đồ & Hồ sơ →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <ProgressiveListFooter
        hasMore={progressive.hasMore}
        visibleCount={progressive.visibleCount}
        totalCount={progressive.totalCount}
        remainingCount={progressive.remainingCount}
        pageSize={progressive.pageSize}
        sentinelRef={progressive.sentinelRef}
        onLoadMore={progressive.loadMore}
        onShowAll={progressive.showAllNow}
        unitLabel="cuộc chiến tranh & chiến dịch"
      />
    </div>
  );
};

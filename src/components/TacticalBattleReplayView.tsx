import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  TACTICAL_BATTLE_SCENARIOS,
  TacticalBattleScenario,
  TacticalPhaseVector,
  TacticalUnitType,
} from '../data/tacticalBattleScenarios';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { ALL_WARS } from '../data/wars';
import {
  getCachedCountries,
  loadCountries,
  useIdleDataset,
  type CountriesDataBundle,
} from '../utils/lazyData';

const EMPTY_COUNTRIES_BUNDLE: CountriesDataBundle = { list: [], byId: {} };
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  Crosshair,
  Flame,
  Globe,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shield,
  SkipBack,
  SkipForward,
  Swords,
  Target,
  X,
} from 'lucide-react';

function normalizeViText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

interface TacticalBattleReplayViewProps {
  initialScenarioId?: string | null;
  onScenarioChange?: (scenarioId: string) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCountryId: (countryIso: string) => void;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'esri-satellite',
  'esri-natgeo',
  'osm',
  'vector-atlas',
];

const UNIT_BADGE_MAP: Record<TacticalUnitType, { emoji: string; label: string }> = {
  infantry: { emoji: '⚔️', label: 'Bộ binh chủ lực' },
  cavalry: { emoji: '🐎', label: 'Kỵ binh / Cơ động' },
  navy: { emoji: '⚓', label: 'Hạm đội / Thủy quân' },
  artillery: { emoji: '💥', label: 'Pháo binh / Hỏa công' },
  'ambush-trap': { emoji: '🪵', label: 'Phục kích / Bãi cọc' },
  fortress: { emoji: '🏰', label: 'Chiến lũy / Cứ điểm' },
  'armor-air': { emoji: '🛡️', label: 'Thiết giáp / Không vận / Tượng binh' },
};

function interpolatePolyline(
  pts: [number, number][],
  t: number
): { pos: [number, number]; partialPath: [number, number][] } {
  if (pts.length === 0) return { pos: [0, 0], partialPath: [] };
  if (pts.length === 1 || t <= 0) {
    return { pos: pts[0], partialPath: [pts[0]] };
  }
  if (t >= 1) {
    return { pos: pts[pts.length - 1], partialPath: pts };
  }

  const segLens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(len);
    total += len;
  }
  if (total === 0) return { pos: pts[0], partialPath: [pts[0]] };

  const target = total * t;
  let acc = 0;
  const partial: [number, number][] = [pts[0]];

  for (let i = 0; i < segLens.length; i++) {
    if (acc + segLens[i] >= target || i === segLens.length - 1) {
      const localT = segLens[i] > 0 ? (target - acc) / segLens[i] : 1;
      const lat = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT;
      const lng = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT;
      const pos: [number, number] = [lat, lng];
      partial.push(pos);
      return { pos, partialPath: partial };
    }
    acc += segLens[i];
    partial.push(pts[i + 1]);
  }

  return { pos: pts[pts.length - 1], partialPath: pts };
}

function vectorPoints(v: TacticalPhaseVector): [number, number][] {
  return [v.from, ...(v.waypoints || []), v.to];
}

export const TacticalBattleReplayView: React.FC<TacticalBattleReplayViewProps> = ({
  initialScenarioId = null,
  onScenarioChange,
  onSelectWar,
  onSelectCountryId,
}) => {
  const countriesBundle = useIdleDataset(
    getCachedCountries,
    loadCountries,
    EMPTY_COUNTRIES_BUNDLE
  );
  const [regionFilter, setRegionFilter] = useState<
    'all' | 'vietnam' | 'east-asia' | 'europe-mediterranean'
  >('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<'theater' | 'chronological'>('theater');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (
      initialScenarioId &&
      TACTICAL_BATTLE_SCENARIOS.some((s) => s.id === initialScenarioId)
    ) {
      return initialScenarioId;
    }
    return 'bach-dang-1288-replay';
  });
  const [phaseIdx, setPhaseIdx] = useState<number>(0);
  const [phaseProgress, setPhaseProgress] = useState<number>(1); // 0..1 continuous animation progress
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const vectorBaseGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const staticOverlayRef = useRef<L.LayerGroup | null>(null);
  const dynamicOverlayRef = useRef<L.LayerGroup | null>(null);
  const theaterSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      initialScenarioId &&
      TACTICAL_BATTLE_SCENARIOS.some((s) => s.id === initialScenarioId)
    ) {
      setSelectedId(initialScenarioId);
      setPhaseIdx(0);
      setPhaseProgress(1);
      setIsPlaying(false);
    }
  }, [initialScenarioId]);

  const filteredScenarios = useMemo(() => {
    const q = normalizeViText(searchQuery.trim());
    const list = TACTICAL_BATTLE_SCENARIOS.filter((s) => {
      if (regionFilter !== 'all' && s.theaterRegion !== regionFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = normalizeViText(
        `${s.title} ${s.shortTitle} ${s.dateDisplay} ${s.sideAName} ${s.sideACommander} ${s.sideBName} ${s.sideBCommander} ${s.decisiveFactor}`
      );
      return haystack.includes(q);
    });
    if (sortMode === 'chronological') {
      return [...list].sort((a, b) => a.yearNumeric - b.yearNumeric);
    }
    return list;
  }, [regionFilter, searchQuery, sortMode]);

  const scenario: TacticalBattleScenario = useMemo(() => {
    return (
      TACTICAL_BATTLE_SCENARIOS.find((s) => s.id === selectedId) ||
      filteredScenarios[0] ||
      TACTICAL_BATTLE_SCENARIOS[0]
    );
  }, [selectedId, filteredScenarios]);

  const activePhase =
    scenario.phases[Math.min(phaseIdx, scenario.phases.length - 1)] ||
    scenario.phases[0];

  const linkedWar = useMemo(
    () => ALL_WARS.find((w) => w.id === scenario.relatedWarId) || null,
    [scenario]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const canvasRenderer = L.canvas({ padding: 0.5 });
    const map = L.map(mapContainerRef.current, {
      center: scenario.defaultCenter,
      zoom: scenario.defaultZoom,
      zoomControl: true,
      scrollWheelZoom: true,
      renderer: canvasRenderer,
    });
    const vectorGroup = L.layerGroup().addTo(map);
    const staticGroup = L.layerGroup().addTo(map);
    const dynamicGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    canvasRendererRef.current = canvasRenderer;
    vectorBaseGroupRef.current = vectorGroup;
    staticOverlayRef.current = staticGroup;
    dynamicOverlayRef.current = dynamicGroup;

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapContainerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch Base Map Provider
  useEffect(() => {
    const map = mapRef.current;
    const vectorGroup = vectorBaseGroupRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !vectorGroup || !renderer) return;

    const meta = MAP_PROVIDERS[providerId];
    if (mapContainerRef.current) {
      mapContainerRef.current.style.background = meta.oceanBg;
    }
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }
    if (providerId === 'vector-atlas') {
      renderVectorWorldLayer(vectorGroup, renderer, 'full-dark');
      return;
    }
    if (providerId === 'esri-satellite') {
      renderVectorWorldLayer(vectorGroup, renderer, 'hybrid-borders');
    } else {
      vectorGroup.clearLayers();
    }

    if (meta.url) {
      let loaded = 0;
      let errs = 0;
      const tl = L.tileLayer(meta.url, {
        attribution: meta.attribution,
        maxZoom: meta.maxZoom,
      });
      tl.on('tileload', () => {
        loaded++;
      });
      tl.on('tileerror', () => {
        errs++;
        if (loaded === 0 && errs >= 2) {
          setProviderId('vector-atlas');
        }
      });
      tl.addTo(map);
      tl.bringToBack();
      tileLayerRef.current = tl;
    }
  }, [providerId]);

  // Fly camera when scenario or phase changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const center = activePhase.focusCenter || scenario.defaultCenter;
    const zoom = activePhase.focusZoom || scenario.defaultZoom;
    map.flyTo(center, zoom, { duration: 0.75 });
  }, [scenario.id, phaseIdx]);

  // Continuous Playback Animation Loop (60ms ticks smoothly interpolating units from 0 -> 1, then pausing briefly & advancing to next Phase!)
  useEffect(() => {
    if (!isPlaying) return;
    const stepPerTick = 0.025 * speed; // ~2.4s movement + ~2.2s reading hold at 1x
    const timer = window.setInterval(() => {
      setPhaseProgress((prev) => {
        const next = prev + stepPerTick;
        if (next < 1.55) {
          return next;
        }
        // Advance to next phase!
        setPhaseIdx((curIdx) => {
          if (curIdx < scenario.phases.length - 1) {
            return curIdx + 1;
          }
          setIsPlaying(false);
          return curIdx;
        });
        return 0.04;
      });
    }, 60);

    return () => window.clearInterval(timer);
  }, [isPlaying, speed, scenario.phases.length]);

  // Render Tactical Zones & Ghost Planned Vectors when phase changes
  useEffect(() => {
    const group = staticOverlayRef.current;
    if (!group) return;
    group.clearLayers();

    for (const z of activePhase.zones) {
      const color =
        z.side === 'A'
          ? '#38bdf8'
          : z.side === 'B'
          ? '#f43f5e'
          : z.side === 'trap'
          ? '#f59e0b'
          : '#ef4444';
      const circle = L.circle([z.lat, z.lng], {
        radius: z.radiusMeters,
        color,
        weight: 2.5,
        dashArray: z.side === 'trap' || z.side === 'clash' ? '7 5' : undefined,
        fillColor: color,
        fillOpacity: z.side === 'clash' ? 0.26 : 0.17,
      }).addTo(group);

      circle.bindPopup(`
        <div style="padding:4px;min-width:190px;">
          <div style="font-size:10px;font-weight:800;color:${color};text-transform:uppercase;">
            ${
              z.side === 'trap'
                ? 'Trận địa mai phục / Bãi cọc'
                : z.side === 'clash'
                ? 'Tâm điểm quyết chiến'
                : z.side === 'A'
                ? 'Vùng làm chủ Phe A'
                : 'Cứ điểm Phe B'
            }
          </div>
          <div style="font-size:13px;font-weight:700;color:#fff;margin-top:3px;">${z.label}</div>
        </div>
      `);
    }

    // Draw subtle guide track of planned movement paths
    for (const v of activePhase.vectors) {
      const pts = vectorPoints(v);
      L.polyline(pts, {
        color: v.side === 'A' ? '#0284c7' : '#e11d48',
        weight: 2,
        dashArray: '4 6',
        opacity: 0.35,
      }).addTo(group);
    }
  }, [activePhase, providerId]);

  // Render Animated Moving Unit Formations & Growing Vector Trails at `clampedProgress`
  const clampedProgress = Math.min(1, Math.max(0.05, phaseProgress));
  useEffect(() => {
    const dynGroup = dynamicOverlayRef.current;
    if (!dynGroup) return;
    dynGroup.clearLayers();

    activePhase.vectors.forEach((v) => {
      const pts = vectorPoints(v);
      const { pos, partialPath } = interpolatePolyline(pts, clampedProgress);
      const color = v.side === 'A' ? '#38bdf8' : '#fb7185';
      const darkOutline = '#090d16';
      const unitInfo = UNIT_BADGE_MAP[v.unitType];

      if (partialPath.length >= 2) {
        L.polyline(partialPath, {
          color: darkOutline,
          weight: 6.5,
          opacity: 0.8,
        }).addTo(dynGroup);

        L.polyline(partialPath, {
          color,
          weight: 4,
          opacity: 0.98,
        }).addTo(dynGroup);
      }

      const tokenIcon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        html: `
          <div style="
            width:34px;height:34px;border-radius:9999px;
            background:${v.side === 'A' ? '#0369a1' : '#be123c'};
            border:2.5px solid #fde68a;
            display:flex;align-items:center;justify-content:center;
            font-size:15px;
            box-shadow:0 0 0 4px ${
              v.side === 'A' ? 'rgba(56,189,248,0.32)' : 'rgba(244,63,94,0.32)'
            }, 0 4px 14px rgba(0,0,0,0.85);
            cursor:pointer;
          " title="${v.unitLabel}">
            ${unitInfo.emoji}
          </div>
        `,
      });

      const mk = L.marker(pos, { icon: tokenIcon }).addTo(dynGroup);
      mk.bindPopup(`
        <div style="padding:4px;min-width:210px;">
          <div style="font-size:10px;font-weight:800;color:${color};text-transform:uppercase;">
            ${v.side === 'A' ? 'PHE A' : 'PHE B'} • ${unitInfo.label}
          </div>
          <div style="font-size:12.5px;font-weight:700;color:#fff;margin-top:3px;line-height:1.4;">
            ${v.unitLabel}
          </div>
        </div>
      `);
    });
  }, [activePhase, clampedProgress]);

  const handleChooseScenario = (sc: TacticalBattleScenario) => {
    setSelectedId(sc.id);
    setPhaseIdx(0);
    setPhaseProgress(1);
    setIsPlaying(false);
    onScenarioChange?.(sc.id);
    window.setTimeout(() => {
      theaterSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 50);
  };

  const handleStartOrTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (phaseIdx >= scenario.phases.length - 1 && phaseProgress >= 1) {
      setPhaseIdx(0);
    }
    setPhaseProgress(0.04);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-rose-500/35 bg-gradient-to-br from-[#171222] via-[#101626] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Crosshair className="w-3.5 h-3.5" />
              Sa Bàn Quân Sự Tương Tác • Tái Hiện Diễn Tiến Từng Pha Chiến Thuật
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Sa Bàn Diễn Tiến {TACTICAL_BATTLE_SCENARIOS.length} Đại Chiến Kinh Điển Đông – Tây
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Mô phỏng trực quan từng giai đoạn dàn trận, nhử địch, bẫy thủy triều cọc ngầm, hỏa công, đột kích thần tốc và hợp vây kép trên bản đồ địa hình thực tế: các đơn vị quân sự di chuyển mượt theo mũi tiến quân thời gian thực kèm cán cân nhuệ khí biến động qua từng pha.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {[
              { id: 'all' as const, label: `Tất cả (${TACTICAL_BATTLE_SCENARIOS.length})` },
              {
                id: 'vietnam' as const,
                label: `Đại chiến Việt Nam (${
                  TACTICAL_BATTLE_SCENARIOS.filter((x) => x.theaterRegion === 'vietnam')
                    .length
                })`,
              },
              {
                id: 'east-asia' as const,
                label: `Châu Á – Thái Bình Dương (${
                  TACTICAL_BATTLE_SCENARIOS.filter((x) => x.theaterRegion === 'east-asia')
                    .length
                })`,
              },
              {
                id: 'europe-mediterranean' as const,
                label: `Địa Trung Hải – Âu – Mỹ (${
                  TACTICAL_BATTLE_SCENARIOS.filter(
                    (x) => x.theaterRegion === 'europe-mediterranean'
                  ).length
                })`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRegionFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  regionFilter === tab.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Chronological Sort Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nhanh sa bàn theo tên trận đánh, danh tướng, năm (VD: Bạch Đằng, Tốt Động, Rạch Gầm, 1975, Quan Độ, Midway, Gaugamela, Kursk)..."
              className="w-full rounded-xl bg-slate-950/90 border border-slate-700/90 focus:border-amber-400 pl-10 pr-9 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                title="Xóa tìm kiếm"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setSortMode((m) => (m === 'theater' ? 'chronological' : 'theater'))
              }
              className="px-3 py-2 rounded-xl bg-slate-900/95 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-amber-300 transition cursor-pointer"
            >
              {sortMode === 'theater'
                ? 'Sắp xếp: Việt Nam → Á → Âu – Thế giới'
                : 'Sắp xếp: Niên đại (490 TCN → 1975)'}
            </button>
            <span className="text-[11px] font-bold text-slate-400 px-2">
              Hiển thị {filteredScenarios.length}/{TACTICAL_BATTLE_SCENARIOS.length} sa bàn
            </span>
          </div>
        </div>

        {/* Scenario Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
          {filteredScenarios.map((sc) => {
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleChooseScenario(sc)}
                className={`text-left rounded-2xl border p-3 transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                  active
                    ? 'bg-gradient-to-br from-amber-500 text-slate-950 to-amber-400 border-amber-200 shadow-lg'
                    : 'bg-slate-950/85 hover:bg-slate-900 border-slate-800 hover:border-amber-400/50 text-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 text-[10.5px] font-bold">
                  <span
                    className={`font-mono-num px-2 py-0.5 rounded truncate max-w-[175px] ${
                      active
                        ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                        : 'bg-rose-500/15 text-rose-300'
                    }`}
                  >
                    {sc.dateDisplay}
                  </span>
                  <span
                    className={`shrink-0 ${
                      active ? 'text-slate-900 font-extrabold' : 'text-amber-300'
                    }`}
                  >
                    {sc.phases.length} pha
                  </span>
                </div>
                <div className="text-xs sm:text-[13px] font-extrabold leading-snug">
                  {sc.shortTitle}
                </div>
                <div
                  className={`text-[10.5px] line-clamp-1 ${
                    active ? 'text-slate-900/85 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {sc.sideACommander.split(',')[0]} vs {sc.sideBCommander.split(',')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Wargame Theater Grid */}
      <div
        id="active-dossier-workspace"
        ref={theaterSectionRef}
        className="scroll-mt-4 grid grid-cols-1 xl:grid-cols-12 gap-5 items-start"
      >
        {/* Left 8 Cols: Interactive Leaflet Wargame Board + Playback Controls */}
        <div className="xl:col-span-8 rounded-3xl border border-amber-500/30 bg-[#0b101b] overflow-hidden shadow-2xl">
          {/* Map Top Bar */}
          <div className="px-4 py-3 bg-[#101726] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-mono-num text-amber-300 font-bold">
                {scenario.dateDisplay} • Pha {activePhase.phaseNumber}/
                {scenario.phases.length}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                {scenario.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <AudioGuideButton
                compact
                text={`${scenario.title}. Pha thứ ${activePhase.phaseNumber}: ${activePhase.title}. Thời điểm: ${activePhase.timeStamp}. Diễn biến chiến thuật: ${activePhase.tacticalSummary}. Đòn quyết định: ${activePhase.keyManeuver}`}
              />
              <div className="relative inline-flex items-center">
                <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 pointer-events-none" />
                <select
                  value={providerId}
                  onChange={(e) =>
                    setProviderId(e.target.value as MapProviderId)
                  }
                  aria-label="Chọn nền bản đồ sa bàn"
                  className="rounded-xl bg-slate-900 border border-slate-700 pl-8 pr-2.5 py-1.5 text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  {PROVIDER_ORDER.map((pid) => (
                    <option key={pid} value={pid}>
                      Bản đồ: {MAP_PROVIDERS[pid].shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Leaflet Canvas */}
          <div className="relative">
            <div
              ref={mapContainerRef}
              className="w-full h-[420px] sm:h-[490px] z-0"
            />

            {/* Top-Left Phase Clock Badge */}
            <div className="absolute top-3 left-14 z-[400] rounded-xl bg-slate-950/90 backdrop-blur-md border border-amber-400/50 px-3 py-1.5 text-xs shadow-xl pointer-events-none max-w-[320px]">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                {isPlaying ? '● Đang tái hiện chuyển động' : 'Mốc thời gian sa bàn'}
              </div>
              <div className="font-bold text-white truncate">
                {activePhase.timeStamp}
              </div>
            </div>
          </div>

          {/* Playback Scrubber & Phase Stepper Console */}
          <div className="p-4 bg-[#101726] border-t border-slate-800 space-y-3">
            {/* Sub-phase Continuous Progress Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-amber-300">
                  Tiến độ diễn tiến Pha #{activePhase.phaseNumber}:{' '}
                  {Math.round(clampedProgress * 100)}%
                </span>
                <span className="text-slate-400">
                  Kéo thanh trượt để tua từng bước di chuyển của các cánh quân
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={Math.round(clampedProgress * 100)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setPhaseProgress(Number(e.target.value) / 100);
                }}
                className="w-full accent-amber-400 cursor-pointer h-1.5 rounded-lg bg-slate-800"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleStartOrTogglePlay}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer shadow ${
                    isPlaying
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      : 'bg-rose-600 hover:bg-rose-500 text-white'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Tạm dừng
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      Phát diễn biến sa bàn
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setPhaseIdx((p) =>
                      p <= 0 ? scenario.phases.length - 1 : p - 1
                    );
                    setPhaseProgress(1);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                  Pha trước
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setPhaseIdx((p) => (p + 1) % scenario.phases.length);
                    setPhaseProgress(1);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  Pha tiếp
                  <SkipForward className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setPhaseIdx(0);
                    setPhaseProgress(1);
                  }}
                  className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                  title="Đặt lại về Pha 1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="inline-flex items-center gap-1 rounded-xl bg-slate-900 border border-slate-800 p-1 text-[11px]">
                <span className="text-slate-400 px-2 font-bold">Tốc độ:</span>
                {([1, 1.5, 2] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSpeed(spd)}
                    className={`px-2 py-0.5 rounded-lg font-mono-num font-extrabold cursor-pointer ${
                      speed === spd
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* Clickable Phase Stepper Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80">
              {scenario.phases.map((ph, idx) => {
                const isCur = idx === phaseIdx;
                const isPast = idx < phaseIdx;
                return (
                  <button
                    key={ph.phaseNumber}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setPhaseIdx(idx);
                      setPhaseProgress(1);
                    }}
                    className={`text-left rounded-xl border p-2.5 transition cursor-pointer ${
                      isCur
                        ? 'bg-amber-500/20 border-amber-400 text-white shadow'
                        : isPast
                        ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200'
                        : 'bg-slate-950/75 hover:bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="text-[10px] font-extrabold uppercase text-amber-300">
                      Pha {ph.phaseNumber}
                    </div>
                    <div className="text-[11px] font-bold line-clamp-2 mt-0.5 leading-snug">
                      {ph.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Tactical Phase Briefing, Momentum Gauge & Unit Movements */}
        <div className="xl:col-span-4 rounded-3xl border border-amber-500/35 bg-gradient-to-b from-[#131b2e] to-[#0a0e18] p-5 space-y-4 shadow-2xl">
          <div className="space-y-1.5 pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold">
                PHA {activePhase.phaseNumber} / {scenario.phases.length}
              </span>
              <span className="text-[11px] font-mono-num text-amber-300 font-bold">
                {activePhase.timeStamp}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              {activePhase.title}
            </h4>
          </div>

          {/* Live Tactical Initiative / Momentum Meter */}
          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-[11px]">
              <span className="text-sky-300">
                Phe A ({activePhase.sideAMomentumPct}%)
              </span>
              <span className="text-slate-400">Cán cân Thế trận & Chủ động</span>
              <span className="text-rose-300">
                Phe B ({100 - activePhase.sideAMomentumPct}%)
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-rose-600/80 overflow-hidden flex border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-500"
                style={{ width: `${activePhase.sideAMomentumPct}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <div className="rounded-xl bg-sky-950/35 border border-sky-500/30 p-2.5 space-y-0.5">
                <div className="text-[10.5px] font-extrabold text-sky-300 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  PHE A: {scenario.sideAName}
                </div>
                <div className="text-[11px] text-slate-300">
                  <strong>Chỉ huy:</strong> {scenario.sideACommander}
                </div>
                <div className="text-[11px] text-amber-200">
                  <strong>Thực lực pha này:</strong>{' '}
                  {activePhase.sideAStrengthLabel}
                </div>
              </div>

              <div className="rounded-xl bg-rose-950/35 border border-rose-500/30 p-2.5 space-y-0.5">
                <div className="text-[10.5px] font-extrabold text-rose-300 flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  PHE B: {scenario.sideBName}
                </div>
                <div className="text-[11px] text-slate-300">
                  <strong>Chỉ huy:</strong> {scenario.sideBCommander}
                </div>
                <div className="text-[11px] text-rose-200">
                  <strong>Tình trạng pha này:</strong>{' '}
                  {activePhase.sideBStrengthLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Narrative & Key Maneuver */}
          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2.5 text-xs">
            <div className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              Diễn Biến Chiến Trường Pha #{activePhase.phaseNumber}
            </div>
            <p className="text-slate-200 leading-relaxed">
              {activePhase.tacticalSummary}
            </p>
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-2.5 text-amber-100">
              <strong className="text-amber-300">⚡ Đòn chiến thuật cốt lõi: </strong>
              {activePhase.keyManeuver}
            </div>
          </div>

          {/* Active Unit Movements List */}
          {activePhase.vectors.length > 0 && (
            <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2 text-xs">
              <div className="text-[11px] font-extrabold uppercase text-slate-300">
                Các mũi cơ động trên sa bàn ({activePhase.vectors.length}):
              </div>
              <div className="space-y-1.5">
                {activePhase.vectors.map((v, i) => (
                  <div
                    key={i}
                    className={`rounded-lg px-2.5 py-1.5 border text-[11px] flex items-start gap-2 ${
                      v.side === 'A'
                        ? 'bg-sky-500/10 border-sky-500/30 text-sky-100'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-100'
                    }`}
                  >
                    <span className="shrink-0">
                      {UNIT_BADGE_MAP[v.unitType].emoji}
                    </span>
                    <span>{v.unitLabel}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cross-navigation to Full War & Participating Countries */}
          <div className="pt-1 flex flex-wrap items-center gap-2">
            {linkedWar && (
              <button
                type="button"
                onClick={() => onSelectWar(linkedWar)}
                className="flex-1 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Swords className="w-3.5 h-3.5" />
                Hồ sơ chiến dịch đầy đủ →
              </button>
            )}
            {scenario.countryIsos.map((iso) => {
              const c = countriesBundle.byId[iso];
              if (!c) return null;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => onSelectCountryId(iso)}
                  className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-amber-200 transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

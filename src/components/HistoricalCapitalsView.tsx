import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Landmark,
  MapPin,
  Search,
  Castle,
  Compass,
  Route,
  Users,
  Shield,
  Crown,
  Sparkles,
  Swords,
  Globe2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import {
  HISTORICAL_CAPITALS,
  CAPITAL_MIGRATION_CHAINS,
  CAPITAL_REGION_META,
  CapitalRegionCategory,
  HistoricalCapitalRecord,
} from '../data/historicalCapitals';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { ALL_WARS } from '../data/wars';
import {
  COUNTRY_BY_ID,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { getAllWorldGenealogyTrees } from '../data/worldDynastiesEngine';
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';

interface HistoricalCapitalsViewProps {
  initialCapitalId?: string | null;
  onCapitalUrlChange?: (capitalId: string) => void;
  onSelectCountryId: (iso: string) => void;
  onSelectWar: (war: WarRecord) => void;
}

function normalizeVi(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export const HistoricalCapitalsView: React.FC<HistoricalCapitalsViewProps> = ({
  initialCapitalId,
  onCapitalUrlChange,
  onSelectCountryId,
  onSelectWar,
}) => {
  const [regionFilter, setRegionFilter] = useState<'all' | CapitalRegionCategory>('all');
  const [countryIsoFilter, setCountryIsoFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [worldCapSearch, setWorldCapSearch] = useState('');
  const [worldCapLimit, setWorldCapLimit] = useState(24);
  const [selectedCapitalId, setSelectedCapitalId] = useState<string>(
    () =>
      (initialCapitalId &&
        HISTORICAL_CAPITALS.some((c) => c.id === initialCapitalId) &&
        initialCapitalId) ||
      'thang-long-dong-kinh'
  );
  const [activeMigrationChainId, setActiveMigrationChainId] = useState<string | null>(
    'vietnam-thien-do'
  );
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const vectorLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const chainLayerRef = useRef<L.LayerGroup | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const inspectorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      initialCapitalId &&
      HISTORICAL_CAPITALS.some((c) => c.id === initialCapitalId)
    ) {
      setRegionFilter('all');
      setCountryIsoFilter('ALL');
      setSelectedCapitalId(initialCapitalId);
    }
  }, [initialCapitalId]);

  const selectedCapital: HistoricalCapitalRecord = useMemo(
    () =>
      HISTORICAL_CAPITALS.find((c) => c.id === selectedCapitalId) ||
      HISTORICAL_CAPITALS[0],
    [selectedCapitalId]
  );

  const activeChain = useMemo(
    () =>
      activeMigrationChainId
        ? CAPITAL_MIGRATION_CHAINS.find((ch) => ch.id === activeMigrationChainId) || null
        : null,
    [activeMigrationChainId]
  );

  const countryFilterOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of HISTORICAL_CAPITALS) {
      counts.set(c.countryIso, (counts.get(c.countryIso) || 0) + 1);
    }
    return [...counts.entries()]
      .map(([iso, count]) => ({
        iso,
        name: COUNTRY_BY_ID[iso]?.name || iso,
        count,
      }))
      .sort((a, b) => {
        if (a.iso === 'VNM') return -1;
        if (b.iso === 'VNM') return 1;
        return a.name.localeCompare(b.name, 'vi');
      });
  }, []);

  // Build universal world capitals & capital-relocation chronicle across ALL 242 countries & 494 dynasties
  const allWorldDynasticCapitalsByCountry = useMemo(() => {
    const trees = getAllWorldGenealogyTrees();
    const byIso = new Map<
      string,
      Array<{ shortTitle: string; period: string; capital: string }>
    >();
    for (const t of trees) {
      const arr = byIso.get(t.countryIso) || [];
      arr.push({
        shortTitle: t.shortTitle,
        period: t.periodDisplay,
        capital: t.capitalDisplay,
      });
      byIso.set(t.countryIso, arr);
    }

    return WORLD_COUNTRIES_HISTORY.map((c) => {
      const dynCaps = byIso.get(c.id) || [];
      const uniqueChain: string[] = [];
      for (const d of dynCaps) {
        if (d.capital && !uniqueChain.includes(d.capital)) {
          uniqueChain.push(d.capital);
        }
      }
      if (c.capital && !uniqueChain.some((x) => x.includes(c.capital))) {
        uniqueChain.push(`${c.capital} (Thủ đô hiện hành)`);
      }
      return {
        country: c,
        dynCaps,
        uniqueChain,
      };
    }).sort((a, b) => {
      if (a.country.id === 'VNM') return -1;
      if (b.country.id === 'VNM') return 1;
      if (b.dynCaps.length !== a.dynCaps.length) {
        return b.dynCaps.length - a.dynCaps.length;
      }
      return a.country.name.localeCompare(b.country.name, 'vi');
    });
  }, []);

  const filteredWorldCountryCapitals = useMemo(() => {
    const q = normalizeVi(worldCapSearch.trim());
    if (!q) return allWorldDynasticCapitalsByCountry;
    return allWorldDynasticCapitalsByCountry.filter((entry) => {
      const hay = normalizeVi(
        `${entry.country.name} ${entry.country.englishName} ${entry.country.capital} ${entry.uniqueChain.join(' ')} ${entry.dynCaps
          .map((d) => `${d.shortTitle} ${d.capital}`)
          .join(' ')}`
      );
      return hay.includes(q);
    });
  }, [allWorldDynasticCapitalsByCountry, worldCapSearch]);

  const filteredCapitals = useMemo(() => {
    const q = normalizeVi(searchQuery.trim());
    return HISTORICAL_CAPITALS.filter((cap) => {
      if (regionFilter !== 'all' && cap.regionCategory !== regionFilter) {
        return false;
      }
      if (countryIsoFilter !== 'ALL' && cap.countryIso !== countryIsoFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = normalizeVi(
        `${cap.name} ${cap.ancientNames} ${cap.modernLocation} ${cap.dynastiesHosted.join(' ')} ${cap.activePeriod}`
      );
      return haystack.includes(q);
    });
  }, [regionFilter, countryIsoFilter, searchQuery]);

  const handleSelectCapital = (cap: HistoricalCapitalRecord, fly = true) => {
    setSelectedCapitalId(cap.id);
    onCapitalUrlChange?.(cap.id);
    if (inspectorRef.current) {
      inspectorRef.current.scrollTop = 0;
    }
    if (fly && mapRef.current) {
      mapRef.current.flyTo([cap.lat, cap.lng], Math.max(mapRef.current.getZoom(), 6), {
        duration: 0.9,
      });
    }
  };

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const canvasRenderer = L.canvas({ padding: 0.5 });
    canvasRendererRef.current = canvasRenderer;

    const map = L.map(mapContainerRef.current, {
      center: [21.035, 105.84],
      zoom: 5,
      minZoom: 2,
      maxZoom: 17,
      zoomControl: true,
      worldCopyJump: true,
    });

    const vectorGroup = L.layerGroup().addTo(map);
    const chainGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    vectorLayerGroupRef.current = vectorGroup;
    chainLayerRef.current = chainGroup;
    markersLayerRef.current = markersGroup;
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch Base Map Provider
  useEffect(() => {
    const map = mapRef.current;
    const vectorGroup = vectorLayerGroupRef.current;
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
    vectorGroup.clearLayers();

    if (providerId === 'vector-atlas' || !meta.url) {
      renderVectorWorldLayer(vectorGroup, renderer, 'full-dark');
    } else {
      let errorCount = 0;
      const tile = L.tileLayer(meta.url, {
        attribution: meta.attribution,
        maxZoom: meta.maxZoom,
      });
      tile.on('tileerror', () => {
        errorCount += 1;
        if (errorCount >= 6) {
          setProviderId('vector-atlas');
        }
      });
      tile.addTo(map);
      tileLayerRef.current = tile;

      if (providerId === 'esri-satellite') {
        renderVectorWorldLayer(vectorGroup, renderer, 'hybrid-borders');
      }
    }
  }, [providerId]);

  // Render Capital Markers
  useEffect(() => {
    const markersGroup = markersLayerRef.current;
    if (!markersGroup) return;
    markersGroup.clearLayers();

    filteredCapitals.forEach((cap) => {
      const isSelected = cap.id === selectedCapital.id;
      const meta = CAPITAL_REGION_META[cap.regionCategory];

      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [isSelected ? 40 : 30, isSelected ? 40 : 30],
        iconAnchor: [isSelected ? 20 : 15, isSelected ? 20 : 15],
        html: `
          <div style="
            width:${isSelected ? 36 : 26}px;
            height:${isSelected ? 36 : 26}px;
            border-radius:9999px;
            background:${isSelected ? '#fbbf24' : meta.color};
            border:${isSelected ? '3px solid #fff' : '2px solid #0f172a'};
            box-shadow:${isSelected ? '0 0 0 5px rgba(251,191,36,0.45), 0 6px 16px rgba(0,0,0,0.85)' : '0 3px 10px rgba(0,0,0,0.75)'};
            display:flex;
            align-items:center;
            justify-content:center;
            color:${isSelected ? '#0f172a' : '#fff'};
            font-weight:900;
            font-size:${isSelected ? '15px' : '12px'};
            transition:transform 0.2s;
          ">🏛️</div>
        `,
      });

      const marker = L.marker([cap.lat, cap.lng], {
        icon,
        zIndexOffset: isSelected ? 900 : 200,
      });

      marker.bindTooltip(
        `<div style="font-weight:800;color:#fde68a;font-size:12px;">${cap.name}</div>
         <div style="font-size:11px;color:#cbd5e1;">${cap.activePeriod}</div>`,
        { direction: 'top', offset: [0, -14], className: 'country-vector-tooltip' }
      );

      marker.on('click', () => handleSelectCapital(cap, true));
      marker.addTo(markersGroup);
    });
  }, [filteredCapitals, selectedCapital.id]);

  // Render Capital Migration Chain ("Đường Thiên Đô")
  useEffect(() => {
    const map = mapRef.current;
    const chainGroup = chainLayerRef.current;
    if (!map || !chainGroup) return;
    chainGroup.clearLayers();

    if (!activeChain) return;

    const coords: [number, number][] = activeChain.waypoints.map((w) => [w.lat, w.lng]);

    // Outer glow polyline
    L.polyline(coords, {
      color: activeChain.color,
      weight: 7,
      opacity: 0.28,
    }).addTo(chainGroup);

    // Main dashed migration trajectory
    L.polyline(coords, {
      color: activeChain.color,
      weight: 3.5,
      opacity: 0.95,
      dashArray: '8 6',
    }).addTo(chainGroup);

    activeChain.waypoints.forEach((wp) => {
      const stepIcon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        html: `
          <div style="
            width:26px;height:26px;border-radius:9999px;
            background:#0f172a;border:2.5px solid ${activeChain.color};
            color:#fef08a;font-weight:900;font-size:11px;
            display:flex;align-items:center;justify-content:center;
            box-shadow:0 3px 10px rgba(0,0,0,0.85);
          ">#${wp.step}</div>
        `,
      });
      const stepMarker = L.marker([wp.lat, wp.lng], {
        icon: stepIcon,
        zIndexOffset: 1000 + wp.step,
      });
      stepMarker.bindTooltip(
        `<div style="font-weight:800;color:#fef08a;">Chặng #${wp.step}: ${wp.capitalName}</div>
         <div style="font-size:11px;color:#cbd5e1;">${wp.period}</div>
         <div style="font-size:11px;color:#94a3b8;max-width:260px;white-space:normal;">${wp.reasonForMove}</div>`,
        { direction: 'top', offset: [0, -12], className: 'country-vector-tooltip' }
      );
      stepMarker.on('click', () => {
        if (wp.capitalId) {
          const matched = HISTORICAL_CAPITALS.find((c) => c.id === wp.capitalId);
          if (matched) handleSelectCapital(matched, false);
        }
        map.flyTo([wp.lat, wp.lng], 7, { duration: 0.8 });
      });
      stepMarker.addTo(chainGroup);
    });

    if (coords.length >= 2) {
      const bounds = L.latLngBounds(coords);
      map.flyToBounds(bounds, { padding: [55, 55], maxZoom: 6, duration: 1.0 });
    }
  }, [activeChain]);

  const linkedCountry = useMemo(
    () =>
      WORLD_COUNTRIES_HISTORY.find(
        (c) => c.id.toUpperCase() === selectedCapital.countryIso.toUpperCase()
      ) || null,
    [selectedCapital.countryIso]
  );

  const linkedWars = useMemo(
    () => ALL_WARS.filter((w) => selectedCapital.relatedWarIds.includes(w.id)),
    [selectedCapital.relatedWarIds]
  );

  const speechText = useMemo(() => {
    return `${selectedCapital.name}. Các danh xưng cổ: ${selectedCapital.ancientNames}. Vị trí hiện nay tại ${selectedCapital.modernLocation}. Thời kỳ đóng đô: ${selectedCapital.activePeriod}. Quy mô dân số đỉnh cao: ${selectedCapital.peakPopulation}. Địa thế chiến lược: ${selectedCapital.strategicGeography} Quy hoạch kiến trúc và thành lũy: ${selectedCapital.urbanAndDefenseArchitecture} Lý do định đô và thiên đô: ${selectedCapital.whyChosenAndRelocated}`;
  }, [selectedCapital]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-amber-950/30 p-6 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Castle className="h-3.5 w-3.5" />
              Địa Chính Trị Đế Đô & Quy Hoạch Thành Quách Cổ Trung Đại
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Bản Đồ Các Cố Đô & Hành Trình Thiên Đô Lịch Sử Thế Giới
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Khám phá <strong className="text-amber-300">{HISTORICAL_CAPITALS.length} kinh đô & cố đô kiệt xuất</strong>{' '}
              (đầy đủ chuỗi kinh đô Việt Nam từ <em>Phong Châu – Cổ Loa – Vạn Xuân – Hoa Lư – Thăng Long – Tây Đô – Hoàng Đế / Phượng Hoàng Trung Đô – Phú Xuân Huế</em> cùng các đại đế đô Á – Âu – Phi – Mỹ) và{' '}
              <strong className="text-rose-300">{CAPITAL_MIGRATION_CHAINS.length} tuyến đường thiên đô chiến lược</strong>.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-amber-400">{HISTORICAL_CAPITALS.length}</div>
              <div className="text-[11px] text-slate-400">Kinh đô & Cố đô</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-rose-400">
                {HISTORICAL_CAPITALS.filter((c) => c.regionCategory === 'vietnam').length}
              </div>
              <div className="text-[11px] text-slate-400">Kinh đô Việt Nam</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-sky-400">{CAPITAL_MIGRATION_CHAINS.length}</div>
              <div className="text-[11px] text-slate-400">Trục thiên đô</div>
            </div>
          </div>
        </div>

        {/* Capital Migration Chains Selector */}
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Route className="h-4 w-4 text-amber-400" />
              Chọn Hành Trình Thiên Đô Để Chiếu Quỹ Đạo Dịch Chuyển Kinh Đô Lên Bản Đồ:
            </div>
            {activeChain && (
              <button
                type="button"
                onClick={() => setActiveMigrationChainId(null)}
                className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                ✕ Tắt đường thiên đô
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {CAPITAL_MIGRATION_CHAINS.map((chain) => {
              const active = chain.id === activeMigrationChainId;
              return (
                <button
                  key={chain.id}
                  type="button"
                  onClick={() => {
                    const nextId = active ? null : chain.id;
                    setActiveMigrationChainId(nextId);
                    if (nextId) {
                      setRegionFilter('all');
                      setCountryIsoFilter('ALL');
                      const firstCapId = chain.waypoints.find(
                        (w) => w.capitalId
                      )?.capitalId;
                      if (firstCapId) {
                        const matched = HISTORICAL_CAPITALS.find(
                          (c) => c.id === firstCapId
                        );
                        if (matched) handleSelectCapital(matched, false);
                      }
                      window.setTimeout(() => {
                        document
                          .getElementById('capitals-map-viewport')
                          ?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                      }, 60);
                    }
                  }}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                    active
                      ? 'border-amber-400 bg-amber-500/20 text-white shadow-md'
                      : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span
                        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: chain.color }}
                      />
                      <span className="truncate">{chain.title}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-400">
                      {chain.waypoints.length} chặng • {chain.civilization}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filters & Map Provider Droplist */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRegionFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              regionFilter === 'all'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
            }`}
          >
            Tất cả ({HISTORICAL_CAPITALS.length})
          </button>
          {(Object.keys(CAPITAL_REGION_META) as CapitalRegionCategory[]).map((cat) => {
            const meta = CAPITAL_REGION_META[cat];
            const count = HISTORICAL_CAPITALS.filter((c) => c.regionCategory === cat).length;
            const active = regionFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setRegionFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                    : 'border-slate-700/80 bg-slate-950/70 text-slate-300 hover:border-slate-500'
                }`}
              >
                {meta.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Lọc cố đô theo quốc gia"
            value={countryIsoFilter}
            onChange={(e) => {
              const iso = e.target.value;
              setCountryIsoFilter(iso);
              if (iso !== 'ALL') {
                setRegionFilter('all');
                const firstCap = HISTORICAL_CAPITALS.find((c) => c.countryIso === iso);
                if (firstCap) handleSelectCapital(firstCap, true);
              }
            }}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-sky-200 focus:border-amber-400 focus:outline-none"
          >
            <option value="ALL">
              Quốc gia trên bản đồ: Tất cả ({countryFilterOptions.length} nước)
            </option>
            {countryFilterOptions.map((opt) => (
              <option key={opt.iso} value={opt.iso}>
                {opt.name} ({opt.count} cố đô)
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm Thăng Long, Hoa Lư, Huế, Trường An, Rome..."
              className="w-60 rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-amber-400" />
            <select
              aria-label="Chọn nền bản đồ cố đô"
              value={providerId}
              onChange={(e) => setProviderId(e.target.value as MapProviderId)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-amber-200 focus:border-amber-400 focus:outline-none"
            >
              {(Object.keys(MAP_PROVIDERS) as MapProviderId[]).map((pid) => (
                <option key={pid} value={pid}>
                  Nền bản đồ: {MAP_PROVIDERS[pid].shortName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Split Grid: Interactive Map + Selected Capital Deep Dossier */}
      <div id="active-dossier-workspace" className="scroll-mt-4 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 7 cols: Map + Active Migration Waypoints + Quick Capital Directory */}
        <div className="space-y-4 xl:col-span-7">
          <div
            id="capitals-map-viewport"
            className="scroll-mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Compass className="h-4 w-4" />
                <span>Bản Đồ Chiến Lược Các Cố Đô & Đường Thiên Đô</span>
              </div>
              <span className="text-[11px] text-slate-400">
                Nhấp vào biểu tượng 🏛️ hoặc từng chặng #1 → #N để mở hồ sơ thành quách
              </span>
            </div>
            <div ref={mapContainerRef} className="h-[460px] w-full" />
          </div>

          {/* Active Migration Chain Step-by-Step Timeline */}
          {activeChain && (
            <div className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-amber-300">
                    🧭 {activeChain.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">{activeChain.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCountryId(activeChain.countryIso)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-500/20"
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  Biên niên sử quốc gia
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeChain.waypoints.map((wp) => (
                  <button
                    key={wp.step}
                    type="button"
                    onClick={() => {
                      if (wp.capitalId) {
                        const cap = HISTORICAL_CAPITALS.find((c) => c.id === wp.capitalId);
                        if (cap) handleSelectCapital(cap, true);
                      } else if (mapRef.current) {
                        mapRef.current.flyTo([wp.lat, wp.lng], 7, { duration: 0.8 });
                      }
                    }}
                    className="group flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left transition hover:border-amber-500/50"
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-slate-950"
                      style={{ backgroundColor: activeChain.color }}
                    >
                      #{wp.step}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white group-hover:text-amber-300">
                        {wp.capitalName}
                      </div>
                      <div className="text-[11px] font-semibold text-amber-400/90">
                        {wp.period}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        {wp.reasonForMove}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Capitals Directory Cards */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Danh Mục Kinh Đô & Cố Đô ({filteredCapitals.length})
              </h3>
            </div>
            <div className="grid max-h-[380px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {filteredCapitals.map((cap) => {
                const isSelected = cap.id === selectedCapital.id;
                const meta = CAPITAL_REGION_META[cap.regionCategory];
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => handleSelectCapital(cap, true)}
                    className={`rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500/15 shadow-md'
                        : 'border-slate-800 bg-slate-950/70 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400">
                        {cap.countryIso}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-white">{cap.name}</div>
                    <div className="mt-0.5 text-[11px] text-amber-300/90">
                      {cap.activePeriod}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-400">
                      📍 {cap.modernLocation}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 5 cols: Deep Capital Dossier Inspector (Scrollable, never clipped) */}
        <div className="xl:col-span-5">
          <div
            ref={inspectorRef}
            className="space-y-4 rounded-2xl border border-amber-500/35 bg-slate-900/95 p-5 shadow-2xl xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:overscroll-contain xl:pb-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                  CAPITAL_REGION_META[selectedCapital.regionCategory].badgeClass
                }`}
              >
                {CAPITAL_REGION_META[selectedCapital.regionCategory].label}
              </span>
              <AudioGuideButton text={speechText} label="Thuyết minh cố đô" compact />
            </div>

            <div>
              <h3 className="text-xl font-black text-white">{selectedCapital.name}</h3>
              <p className="mt-1 text-xs font-semibold text-amber-300">
                Tên gọi qua các thời kỳ: {selectedCapital.ancientNames}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1">
                  <MapPin className="h-3.5 w-3.5 text-rose-400" />
                  {selectedCapital.modernLocation}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1">
                  <Landmark className="h-3.5 w-3.5 text-amber-400" />
                  {selectedCapital.activePeriod}
                </span>
              </div>
            </div>

            {/* Population & Dynasties */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2.5">
              <div className="flex items-start gap-2 text-xs">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <span className="font-bold text-slate-200">Quy mô dân số đỉnh cao: </span>
                  <span className="text-emerald-300">{selectedCapital.peakPopulation}</span>
                </div>
              </div>
              <div className="border-t border-slate-800/90 pt-2.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Crown className="h-3.5 w-3.5" />
                  Các Vương Triều / Thể Chế Đóng Đô:
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedCapital.dynastiesHosted.map((dyn, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-amber-400">•</span>
                      <span>{dyn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Strategic Geography */}
            <div className="rounded-xl border border-sky-500/25 bg-sky-950/20 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Compass className="h-3.5 w-3.5" />
                Địa Thế Sơn Hà & Giá Trị Quân Sự – Giao Thương
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {selectedCapital.strategicGeography}
              </p>
            </div>

            {/* Urban & Fortification Architecture */}
            <div className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Shield className="h-3.5 w-3.5" />
                Quy Hoạch Thành Quách, Cung Điện & Phòng Tuyến
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {selectedCapital.urbanAndDefenseArchitecture}
              </p>
            </div>

            {/* Why Chosen & Why Relocated */}
            <div className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
                <Route className="h-3.5 w-3.5" />
                Lý Do Định Đô & Bước Ngoặt Thiên Đô / Suy Tàn
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {selectedCapital.whyChosenAndRelocated}
              </p>
            </div>

            {/* Modern Heritage */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Di Sản Khảo Cổ & Hiện Trạng Ngày Nay
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {selectedCapital.heritageToday}
              </p>
            </div>

            {/* Cross-links to Country History & Wars */}
            <div className="space-y-2.5 border-t border-slate-800 pt-3">
              {linkedCountry && (
                <button
                  type="button"
                  onClick={() => onSelectCountryId(linkedCountry.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
                >
                  <span className="flex items-center gap-2">
                    <img
                      src={linkedCountry.flagUrl}
                      alt={linkedCountry.name}
                      className="h-4 w-6 rounded object-cover"
                    />
                    Mở toàn bộ Biên niên sử & Phả hệ {linkedCountry.name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              {linkedWars.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <Swords className="h-3.5 w-3.5 text-rose-400" />
                    Chiến Dịch Quân Sự Gắn Liền Với Kinh Đô Này ({linkedWars.length}):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {linkedWars.map((war) => (
                      <button
                        key={war.id}
                        type="button"
                        onClick={() => onSelectWar(war)}
                        className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-left text-[11px] font-semibold text-rose-200 transition hover:bg-rose-500/25"
                      >
                        ⚔️ {war.name} ({war.dateDisplay})
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Universal World Dynastic Capitals & Capital Relocations Atlas across ALL 242 Countries */}
      <div className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-5 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <Castle className="h-5 w-5 text-amber-400" />
              Tổng Lục Kinh Đô Lịch Sử & Tiến Trình Thiên Đô Của Tất Cả 242 Quốc Gia & Vùng Lãnh Thổ
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Tổng hợp toàn bộ chuỗi kinh đô qua từng vương triều cổ – trung – cận đại đến thủ đô hiện hành năm 2026 của mọi quốc gia trên thế giới. Nhấp vào quốc gia để định vị lên bản đồ hoặc mở biên niên sử.
            </p>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={worldCapSearch}
              onChange={(e) => {
                setWorldCapSearch(e.target.value);
                setWorldCapLimit(24);
              }}
              placeholder="Tra cứu quốc gia hoặc kinh đô bất kỳ trên thế giới..."
              className="w-72 rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredWorldCountryCapitals.slice(0, worldCapLimit).map(({ country, dynCaps }) => {
            const mappedCap = HISTORICAL_CAPITALS.find((hc) => hc.countryIso === country.id);
            return (
              <div
                key={country.id}
                className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 flex flex-col justify-between gap-2.5 hover:border-amber-500/45 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={country.flagUrl}
                        alt={country.name}
                        className="h-4 w-6 rounded-[2px] object-cover border border-white/25 shrink-0"
                      />
                      <span className="text-sm font-black text-white truncate">
                        {country.name}
                      </span>
                    </div>
                    <span className="rounded-full bg-amber-500/15 border border-amber-500/35 px-2 py-0.5 text-[10px] font-bold text-amber-300 shrink-0">
                      Thủ đô nay: {country.capital}
                    </span>
                  </div>

                  {dynCaps.length > 0 ? (
                    <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                      {dynCaps.slice(0, 8).map((dc, idx) => (
                        <div
                          key={idx}
                          className="text-[11px] leading-snug text-slate-300 border-l-2 border-amber-500/50 pl-2"
                        >
                          <span className="font-bold text-amber-200">{dc.shortTitle}:</span>{' '}
                          <span className="text-sky-200">{dc.capital}</span>
                        </div>
                      ))}
                      {dynCaps.length > 8 && (
                        <div className="text-[10.5px] text-amber-400 font-semibold pl-2">
                          + {dynCaps.length - 8} triều đại / họ chư hầu khác...
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400">
                      🏛️ Trung tâm hành chính lịch sử & hiện đại: <strong className="text-slate-200">{country.capital}</strong> ({country.subregion})
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => {
                      if (mappedCap) {
                        handleSelectCapital(mappedCap, true);
                      } else if (mapRef.current) {
                        mapRef.current.flyTo([country.lat, country.lng], 6, {
                          duration: 0.9,
                        });
                      }
                      mapContainerRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className="text-[11px] font-bold text-sky-300 hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <MapPin className="h-3 w-3" /> Định vị trên bản đồ
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCountryId(country.id)}
                    className="text-[11px] font-bold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 cursor-pointer"
                  >
                    Biên niên sử <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredWorldCountryCapitals.length > worldCapLimit && (
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setWorldCapLimit((prev) => prev + 36)}
              className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-200 hover:bg-amber-500/20 cursor-pointer"
            >
              Xem thêm +36 quốc gia ({filteredWorldCountryCapitals.length - worldCapLimit} quốc gia còn lại)
            </button>
            <button
              type="button"
              onClick={() => setWorldCapLimit(filteredWorldCountryCapitals.length)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              Hiển thị toàn bộ {filteredWorldCountryCapitals.length} quốc gia
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

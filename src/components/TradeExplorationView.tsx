import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  HISTORICAL_ROUTES,
  HistoricalRouteRecord,
  ROUTE_CATEGORY_META,
  RouteCategory,
} from '../data/tradeAndExplorationRoutes';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { AudioGuideButton } from './AudioGuideButton';
import {
  Compass,
  Globe2,
  Layers,
  MapPin,
  Navigation,
  PackageCheck,
  RotateCcw,
  Ship,
  Sparkles,
} from 'lucide-react';

interface TradeExplorationViewProps {
  initialRouteId?: string | null;
  onRouteChange?: (routeId: string | null) => void;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'osm',
  'esri-natgeo',
  'esri-satellite',
  'vector-atlas',
];

function unwrapContinuousCoords(pts: [number, number][]): [number, number][] {
  if (pts.length === 0) return [];
  const out: [number, number][] = [[pts[0][0], pts[0][1]]];
  for (let i = 1; i < pts.length; i++) {
    const prevLng = out[i - 1][1];
    let lng = pts[i][1];
    while (lng - prevLng > 180) lng -= 360;
    while (lng - prevLng < -180) lng += 360;
    out.push([pts[i][0], lng]);
  }
  return out;
}

export const TradeExplorationView: React.FC<TradeExplorationViewProps> = ({
  initialRouteId = null,
  onRouteChange,
}) => {
  const [catFilter, setCatFilter] = useState<RouteCategory | 'all'>('all');
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(
    initialRouteId || 'maritime-silk-spice-route'
  );

  useEffect(() => {
    if (initialRouteId) {
      setCatFilter('all');
      setSelectedRouteId(initialRouteId);
      window.setTimeout(() => {
        mapSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 90);
    }
  }, [initialRouteId]);

  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseGroupRef = useRef<L.LayerGroup | null>(null);
  const routesGroupRef = useRef<L.LayerGroup | null>(null);
  const rendererRef = useRef<L.Canvas | null>(null);
  const stopMarkersRef = useRef<L.Marker[]>([]);

  const totalStopsCount = useMemo(
    () => HISTORICAL_ROUTES.reduce((sum, r) => sum + r.stops.length, 0),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<RouteCategory, number> = {
      migration: 0,
      'trade-network': 0,
      'age-of-discovery': 0,
    };
    HISTORICAL_ROUTES.forEach((r) => {
      counts[r.category] += 1;
    });
    return counts;
  }, []);

  const visibleRoutes = useMemo(
    () =>
      HISTORICAL_ROUTES.filter(
        (r) => catFilter === 'all' || r.category === catFilter
      ),
    [catFilter]
  );

  const activeRoute: HistoricalRouteRecord | null = useMemo(
    () =>
      visibleRoutes.find((r) => r.id === selectedRouteId) ||
      visibleRoutes[0] ||
      null,
    [selectedRouteId, visibleRoutes]
  );

  const scrollToMapViewport = () => {
    window.setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleSelectRoute = (id: string | null, shouldScroll = false) => {
    setSelectedRouteId(id);
    onRouteChange?.(id);
    if (shouldScroll) {
      scrollToMapViewport();
    }
  };

  // Init Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const renderer = L.canvas({ padding: 0.5 });
    rendererRef.current = renderer;

    const map = L.map(mapContainerRef.current, {
      center: [20, 65],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      renderer,
    });

    baseGroupRef.current = L.layerGroup().addTo(map);
    routesGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapContainerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch Base Layer
  useEffect(() => {
    const map = mapRef.current;
    const baseGroup = baseGroupRef.current;
    const renderer = rendererRef.current;
    if (!map || !baseGroup || !renderer) return;

    baseGroup.clearLayers();
    const meta = MAP_PROVIDERS[providerId];
    if (mapContainerRef.current) {
      mapContainerRef.current.style.background = meta.oceanBg;
    }

    if (providerId === 'vector-atlas') {
      renderVectorWorldLayer(baseGroup, renderer, 'full-dark');
    } else if (meta.url) {
      let errCount = 0;
      let fellBack = false;
      const tl = L.tileLayer(meta.url, {
        attribution: meta.attribution,
        maxZoom: meta.maxZoom,
      });
      tl.on('tileerror', () => {
        errCount++;
        if (errCount >= 5 && !fellBack) {
          fellBack = true;
          renderVectorWorldLayer(baseGroup, renderer, 'full-dark');
        }
      });
      tl.addTo(baseGroup);
      if (providerId === 'esri-satellite') {
        renderVectorWorldLayer(baseGroup, renderer, 'hybrid-borders');
      }
    }
  }, [providerId]);

  // Draw Routes & Port Stops
  useEffect(() => {
    const map = mapRef.current;
    const group = routesGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    stopMarkersRef.current = [];

    visibleRoutes.forEach((rt) => {
      const isFocused = activeRoute?.id === rt.id;
      const pts = unwrapContinuousCoords(rt.pathCoordinates);
      if (pts.length < 2) return;

      // Halo under-stroke
      L.polyline(pts, {
        color: '#090d16',
        weight: isFocused ? 7 : 3.5,
        opacity: isFocused ? 0.85 : 0.35,
      }).addTo(group);

      const line = L.polyline(pts, {
        color: rt.colorHex,
        weight: isFocused ? 4.2 : 2.2,
        dashArray: isFocused ? '10 6' : undefined,
        className: isFocused ? 'tactical-route-animated' : undefined,
        opacity: isFocused ? 1 : 0.45,
      }).addTo(group);

      line.on('click', () => handleSelectRoute(rt.id, false));
      line.bindTooltip(
        `<div style="font-weight:800;font-size:12px;color:#0f172a">${rt.name}</div>
         <div style="font-size:11px;color:#334155">${rt.periodDisplay} • ${rt.distanceDisplay}</div>`
      );

      if (isFocused) {
        rt.stops.forEach((st, idx) => {
          const pin = L.divIcon({
            className: 'bg-transparent border-0',
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            html: `<div style="
              width:26px;height:26px;border-radius:9999px;
              background:${rt.colorHex};border:2.5px solid #ffffff;
              box-shadow:0 2px 12px rgba(0,0,0,0.85);
              display:flex;align-items:center;justify-content:center;
              color:#090d16;font-weight:900;font-size:11px;cursor:pointer;
            ">${idx + 1}</div>`,
          });

          const marker = L.marker([st.lat, st.lng], { icon: pin })
            .bindPopup(
              `<div style="min-width:210px;padding:3px 2px;">
                <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#fcd34d;">Trạm / Thương Cảng #${
                  idx + 1
                }</div>
                <div style="font-size:13.5px;font-weight:800;color:#ffffff;margin-top:2px;">${
                  st.name
                }</div>
                <div style="font-size:12px;color:#cbd5e1;margin-top:4px;line-height:1.45;">${
                  st.role
                }</div>
              </div>`
            )
            .addTo(group);

          stopMarkersRef.current[idx] = marker;
        });
      }
    });

    if (activeRoute) {
      map.flyTo(activeRoute.mapView.center, activeRoute.mapView.zoom, {
        duration: 0.85,
      });
    }
  }, [visibleRoutes, activeRoute]);

  const handleFocusPortStop = (lat: number, lng: number, idx: number) => {
    scrollToMapViewport();
    window.setTimeout(() => {
      mapRef.current?.flyTo([lat, lng], 5, { duration: 0.75 });
      stopMarkersRef.current[idx]?.openPopup();
    }, 150);
  };

  return (
    <div className="space-y-6">
      {/* Balanced Full-Width Hero Banner */}
      <div className="rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-[#0d222c] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Ship className="w-3.5 h-3.5 shrink-0" />
              <span>Huyết Mạch Kết Nối Các Nền Văn Minh Nhân Loại</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Bản Đồ Các Tuyến Giao Thương, Đại Hàng Hải & Di Cư Huyền Thoại
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Theo dấu những hành trình thay đổi lịch sử Trái Đất: từ bước chân di cư đầu tiên của loài người
              khỏi châu Phi, Con đường Tơ lụa trên bộ, Con đường Tơ lụa & Hương liệu trên biển đi qua các thương cảng{' '}
              <strong className="text-amber-300">Óc Eo – Hội An – Vân Đồn của Việt Nam</strong>, hạm đội Trịnh Hòa,
              đến các hải trình Columbus, Vasco da Gama và chuyến vòng quanh địa cầu đầu tiên của Magellan – Elcano.
            </p>
          </div>

          {/* Symmetrical 2 × 2 Macro KPI Box */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-center min-w-0">
            <div className="rounded-2xl bg-slate-950/80 border border-cyan-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-cyan-300">
                {HISTORICAL_ROUTES.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Tuyến hành trình vĩ đại
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-amber-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-amber-300">
                {totalStopsCount}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Thương cảng & eo biển
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-300">
                3
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Cảng cổ Việt Nam kết nối
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-purple-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-purple-300">
                70K+
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Năm di cư & giao thương
              </div>
            </div>
          </div>
        </div>

        {/* Symmetrical 4-Column Category Filter Bar */}
        <div className="pt-4 border-t border-cyan-500/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer flex items-center justify-between gap-2 min-w-0 ${
              catFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900/90 text-slate-200 border-slate-700/90 hover:border-amber-400/50'
            }`}
          >
            <span className="truncate">Tất cả tuyến hành trình</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono-num shrink-0 ${
                catFilter === 'all'
                  ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                  : 'bg-slate-800 text-amber-300'
              }`}
            >
              {HISTORICAL_ROUTES.length}
            </span>
          </button>

          {(Object.keys(ROUTE_CATEGORY_META) as RouteCategory[]).map((cat) => {
            const isSelected = catFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer flex items-center justify-between gap-2 min-w-0 ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-900/90 text-slate-200 border-slate-700/90 hover:border-amber-400/50'
                }`}
              >
                <span className="truncate">{ROUTE_CATEGORY_META[cat].label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono-num shrink-0 ${
                    isSelected
                      ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                      : 'bg-slate-800 text-cyan-300'
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Route Selector Cards + Interactive Map */}
      <div
        ref={mapSectionRef}
        className="scroll-mt-4 rounded-3xl border border-slate-800 bg-[#0c111e] overflow-hidden shadow-2xl"
      >
        <div className="p-4 sm:p-5 border-b border-slate-800/90 bg-slate-950/80 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                <Globe2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                <span>Bản Đồ Hải Trình & Con Đường Giao Thương Tương Tác</span>
              </div>
              {activeRoute && (
                <p className="text-xs text-slate-400 mt-0.5 truncate">
                  Đang định vị:{' '}
                  <strong className="text-amber-300">
                    {activeRoute.name.split('(')[0].trim()}
                  </strong>{' '}
                  • Cự ly: {activeRoute.distanceDisplay} ({activeRoute.stops.length} điểm dừng)
                </p>
              )}
            </div>

            {/* Display Category Droplist (Left) + Map Provider Droplist (Right) + Reset */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <select
                value={catFilter}
                onChange={(e) =>
                  setCatFilter(e.target.value as RouteCategory | 'all')
                }
                aria-label="Chọn nhóm tuyến hiển thị"
                className="rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 px-3 py-2 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="all">
                  Hiển thị Tất cả ({HISTORICAL_ROUTES.length} tuyến)
                </option>
                {(Object.keys(ROUTE_CATEGORY_META) as RouteCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      Hiển thị: {ROUTE_CATEGORY_META[cat].label} ({categoryCounts[cat]})
                    </option>
                  )
                )}
              </select>

              <div className="relative inline-flex items-center">
                <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-3 pointer-events-none" />
                <select
                  value={providerId}
                  onChange={(e) =>
                    setProviderId(e.target.value as MapProviderId)
                  }
                  aria-label="Chọn nền bản đồ hải trình"
                  className="rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 pl-8 pr-3 py-2 text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  {PROVIDER_ORDER.map((pid) => (
                    <option key={pid} value={pid}>
                      Bản đồ: {MAP_PROVIDERS[pid].shortName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() =>
                  mapRef.current?.flyTo([20, 65], 2, { duration: 0.75 })
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                title="Đặt lại góc nhìn bản đồ toàn cầu"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Toàn cầu
              </button>
            </div>
          </div>

          {/* Symmetrical 4-Column Route Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {visibleRoutes.map((rt) => {
              const isSelected = activeRoute?.id === rt.id;
              return (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => handleSelectRoute(rt.id, false)}
                  className={`text-left rounded-xl p-3 border transition cursor-pointer flex flex-col justify-between gap-1.5 min-w-0 ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-lg'
                      : 'bg-slate-900/90 hover:bg-slate-800/95 text-slate-200 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-white/50"
                        style={{ backgroundColor: rt.colorHex }}
                      />
                      <span
                        className={`text-[10.5px] font-mono-num truncate ${
                          isSelected
                            ? 'text-slate-900 font-bold'
                            : 'text-amber-300 font-semibold'
                        }`}
                      >
                        {rt.periodDisplay}
                      </span>
                    </span>
                    <span
                      className={`text-[10px] font-mono-num px-1.5 py-0.5 rounded shrink-0 ${
                        isSelected
                          ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                          : 'bg-slate-950 text-cyan-300 border border-slate-800'
                      }`}
                    >
                      {rt.stops.length} trạm
                    </span>
                  </div>
                  <div className="text-xs font-extrabold leading-snug break-words">
                    {rt.name.split('(')[0].trim()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={mapContainerRef} className="w-full h-[320px] sm:h-[460px] lg:h-[520px] z-0" />

        {/* Map Legend Footer */}
        <div className="px-4 sm:px-5 py-2.5 bg-slate-950/90 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-5 h-0.5 border-t-2 border-dashed border-amber-400 inline-block" />
              <span>Tuyến đang chọn (chuyển động theo hướng hành trình)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] inline-flex items-center justify-center">
                1
              </span>
              <span>Thứ tự thương cảng / trạm dừng trọng yếu (nhấp để xem vai trò)</span>
            </span>
          </div>
          {activeRoute && (
            <span className="font-mono-num text-[11px] text-cyan-300 font-semibold">
              Tổng cự ly: {activeRoute.distanceDisplay}
            </span>
          )}
        </div>
      </div>

      {/* Detailed Dossier of Active Route */}
      {activeRoute && (
        <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#12192b] to-[#0a0f1a] p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                    ROUTE_CATEGORY_META[activeRoute.category].badgeClass
                  }`}
                >
                  {ROUTE_CATEGORY_META[activeRoute.category].label}
                </span>
                <span className="text-xs font-mono-num font-bold text-amber-300">
                  {activeRoute.periodDisplay}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[11px] font-mono-num text-cyan-300">
                  {activeRoute.distanceDisplay}
                </span>
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
                {activeRoute.name}
              </h3>
              <div className="text-xs sm:text-sm text-slate-400 italic">
                {activeRoute.englishName}
              </div>
            </div>

            <div className="shrink-0">
              <AudioGuideButton
                text={`${activeRoute.name}. Giai đoạn: ${activeRoute.periodDisplay}. Chủ thể mở đường: ${activeRoute.pioneersOrPowers}. ${activeRoute.summary}. Tác động lịch sử: ${activeRoute.historicalImpact}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold uppercase text-cyan-300 flex items-center gap-1.5">
                <Compass className="w-4 h-4 shrink-0" />
                <span>Nhà Thám Hiểm / Lực Lượng Mở Đường & Diễn Biến</span>
              </div>
              <div className="text-xs font-semibold text-amber-200">
                {activeRoute.pioneersOrPowers}
              </div>
              <p className="text-slate-200 leading-relaxed text-xs sm:text-sm pt-1">
                {activeRoute.summary}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold uppercase text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Tác Động Địa Chính Trị & Văn Minh Toàn Cầu</span>
              </div>
              <p className="text-slate-200 leading-relaxed text-xs sm:text-sm">
                {activeRoute.historicalImpact}
              </p>
            </div>
          </div>

          {/* Stops Timeline + Exchanged Goods */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-7 space-y-2.5 min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 shrink-0" />
                <span>
                  Các Trạm Dừng, Eo Biển & Thương Cảng Trọng Yếu Trên Tuyến ({activeRoute.stops.length} điểm)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeRoute.stops.map((st, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleFocusPortStop(st.lat, st.lng, idx)}
                    className="text-left rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/60 p-3.5 flex flex-col justify-between gap-2 transition cursor-pointer min-w-0"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-extrabold text-white flex items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-full text-slate-950 text-[10px] font-extrabold flex items-center justify-center shrink-0"
                          style={{ backgroundColor: activeRoute.colorHex }}
                        >
                          {idx + 1}
                        </span>
                        <span className="break-words">{st.name}</span>
                      </div>
                      <p className="text-[11.5px] text-slate-300 leading-relaxed">
                        {st.role}
                      </p>
                    </div>
                    <div className="text-[10.5px] text-amber-300 font-semibold inline-flex items-center gap-1 pt-1 border-t border-slate-800/80">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>Nhấn để nhảy lên bản đồ & mở thông tin cảng</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="xl:col-span-5 space-y-2.5 min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                <PackageCheck className="w-4 h-4 shrink-0" />
                <span>Hàng Hóa, Giống Cây Trồng & Tri Thức Trao Đổi</span>
              </div>
              <div className="space-y-2.5">
                {activeRoute.exchangedGoodsAndIdeas.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-slate-950/85 border border-slate-800 p-3.5 text-xs sm:text-[13px] text-slate-200 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

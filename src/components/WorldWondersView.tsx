import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  WONDER_CATEGORIES,
  WonderCategoryId,
  WonderPreservationStatus,
  WORLD_WONDERS,
  WorldWonderRecord,
} from '../data/worldWonders';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { MediaItem } from '../data/mediaCatalog';
import {
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  History,
  Landmark,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';

interface WorldWondersViewProps {
  initialWonderId?: string | null;
  onWonderSelectChange?: (wonderId: string | null) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
  onDetailModalChange?: (isOpen: boolean) => void;
}

export const WorldWondersView: React.FC<WorldWondersViewProps> = ({
  initialWonderId = null,
  onWonderSelectChange,
  onOpenLightbox,
  onDetailModalChange,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<WonderCategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<WonderPreservationStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [focusedWonderId, setFocusedWonderId] = useState<string | null>(
    initialWonderId
  );
  const [selectedWonder, setSelectedWonder] = useState<WorldWonderRecord | null>(
    () =>
      initialWonderId
        ? WORLD_WONDERS.find((w) => w.id === initialWonderId) || null
        : null
  );

  useEffect(() => {
    if (initialWonderId) {
      const found = WORLD_WONDERS.find((w) => w.id === initialWonderId) || null;
      setFocusedWonderId(found?.id || null);
      setSelectedWonder(found);
    } else {
      setSelectedWonder(null);
    }
  }, [initialWonderId]);

  const updateSelectedWonder = (w: WorldWonderRecord | null) => {
    setSelectedWonder(w);
    if (w) setFocusedWonderId(w.id);
    onWonderSelectChange?.(w ? w.id : null);
  };

  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const markersByIdRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    onDetailModalChange?.(Boolean(selectedWonder));
    return () => {
      onDetailModalChange?.(false);
    };
  }, [selectedWonder, onDetailModalChange]);

  const categoryMap = useMemo(
    () => Object.fromEntries(WONDER_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const filteredWonders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORLD_WONDERS.filter((w) => {
      if (categoryFilter !== 'all' && w.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && w.status !== statusFilter) return false;
      if (!q) return true;
      return (
        w.name.toLowerCase().includes(q) ||
        w.nativeOrEnglishName.toLowerCase().includes(q) ||
        w.country.toLowerCase().includes(q) ||
        w.locationDisplay.toLowerCase().includes(q) ||
        w.builderOrOrigin.toLowerCase().includes(q) ||
        w.summary.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, statusFilter, searchQuery]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const canvasRenderer = L.canvas({ padding: 0.5 });
    canvasRendererRef.current = canvasRenderer;

    const map = L.map(mapContainerRef.current, {
      center: [22, 18],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      zoomControl: true,
      scrollWheelZoom: true,
      preferCanvas: true,
    });

    baseLayerGroupRef.current = L.layerGroup().addTo(map);
    markersGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    const timer = setTimeout(() => map.invalidateSize(), 150);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      baseLayerGroupRef.current = null;
      markersGroupRef.current = null;
    };
  }, []);

  // Switch Base Map Provider
  useEffect(() => {
    const map = mapInstanceRef.current;
    const baseGroup = baseLayerGroupRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !baseGroup || !renderer) return;

    let cancelled = false;
    baseGroup.clearLayers();
    const provider = MAP_PROVIDERS[providerId];

    if (mapContainerRef.current) {
      mapContainerRef.current.style.background = provider.oceanBg;
    }

    if (providerId === 'vector-atlas') {
      renderVectorWorldLayer(baseGroup, renderer, 'full-dark');
    } else if (provider.url) {
      let tileErr = 0;
      let fallbackTriggered = false;
      const tileLayer = L.tileLayer(provider.url, {
        attribution: provider.attribution,
        maxZoom: provider.maxZoom,
        crossOrigin: true,
      });

      tileLayer.on('tileerror', () => {
        tileErr += 1;
        if (tileErr >= 6 && !fallbackTriggered && !cancelled) {
          fallbackTriggered = true;
          renderVectorWorldLayer(baseGroup, renderer, 'full-dark');
        }
      });

      tileLayer.addTo(baseGroup);

      if (providerId === 'esri-satellite') {
        renderVectorWorldLayer(baseGroup, renderer, 'hybrid-borders');
      }
    }

    return () => {
      cancelled = true;
    };
  }, [providerId]);

  // Render Wonder Markers whenever filteredWonders or focusedWonderId updates
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();
    markersByIdRef.current = {};

    filteredWonders.forEach((w) => {
      const cat = categoryMap[w.category];
      const isFocused = focusedWonderId === w.id;
      const color = cat?.markerColor || '#f59e0b';
      const size = isFocused ? 34 : 26;

      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
        html: `<div style="
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:${color};
          border:${isFocused ? '3px solid #ffffff' : '2px solid #0f172a'};
          box-shadow:0 0 ${isFocused ? '18px' : '10px'} ${color};
          display:flex;
          align-items:center;
          justify-content:center;
          color:#090d16;
          font-weight:900;
          font-size:${isFocused ? '13px' : '11px'};
          cursor:pointer;
          transition:transform 0.2s ease;
        ">${w.status === 'destroyed' ? '✦' : '★'}</div>`,
      });

      const marker = L.marker(w.coordinates, { icon });
      marker.bindTooltip(
        `<div style="font-weight:800;font-size:12px;color:#0f172a">${w.name}</div>
         <div style="font-size:11px;color:#334155">${w.country} • ${cat?.shortLabel || ''}</div>`,
        { direction: 'top', offset: [0, -10] }
      );

      marker.on('click', () => {
        updateSelectedWonder(w);
        map.flyTo(w.coordinates, Math.max(map.getZoom(), 6), {
          animate: true,
          duration: 0.75,
        });
      });

      marker.addTo(markersGroup);
      markersByIdRef.current[w.id] = marker;
    });
  }, [filteredWonders, focusedWonderId, categoryMap]);

  const handleSelectWonderCard = (wonder: WorldWonderRecord) => {
    updateSelectedWonder(wonder);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo(wonder.coordinates, 6, {
        animate: true,
        duration: 0.8,
      });
    }
  };

  const handleResetWorldMap = () => {
    setFocusedWonderId(null);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([22, 18], 2, { animate: true, duration: 0.7 });
    }
  };

  const openWonderZoom = (wonder: WorldWonderRecord, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onOpenLightbox(
      [
        {
          url: wonder.imageUrl,
          title: `${wonder.name} (${wonder.country})`,
          caption: `${wonder.dateBuiltOrAge} — ${wonder.summary}`,
          source: wonder.imageSource,
        },
      ],
      0
    );
  };

  const extantCount = useMemo(
    () => WORLD_WONDERS.filter((w) => w.status === 'extant').length,
    []
  );
  const destroyedCount = WORLD_WONDERS.length - extantCount;

  return (
    <div className="space-y-7">
      {/* Hero Banner — Full-Width Symmetrical Editorial Layout */}
      <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#23190d] via-[#121625] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="max-w-5xl">
          <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            Tuyệt Đỉnh Kiến Tạo Văn Minh & Thiên Nhiên Toàn Cầu
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Các Kỳ Quan Thế Giới: 7 Kỳ Quan Cổ Đại, 7 Tân Kỳ Quan, Tuyệt Tác Văn Minh & Kỳ Quan Thiên Nhiên
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Hồ sơ toàn diện & bản đồ định vị{' '}
            <strong className="text-amber-300">{WORLD_WONDERS.length} kỳ quan vĩ đại nhất hành tinh</strong>:
            trọn bộ 7 Kỳ quan Thế giới Cổ đại, 7 Tân Kỳ quan Thế giới (New7Wonders), 8 Kỳ quan Trung đại – Văn minh
            và 8 Kỳ quan Thiên nhiên Thế giới (nổi bật với{' '}
            <span className="text-emerald-300 font-semibold">Vịnh Hạ Long – Quần đảo Cát Bà của Việt Nam</span>).
            Nhấp vào bất kỳ kỳ quan nào để mở hồ sơ chi tiết và tự động định vị trên bản đồ thế giới.
          </p>
        </div>

        {/* 4 Full-Width Symmetrical Summary KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-center">
          <div className="rounded-2xl bg-slate-950/80 border border-amber-500/30 px-3 py-2.5">
            <div className="text-lg font-extrabold font-mono-num text-amber-300">7/7</div>
            <div className="text-[11px] font-semibold text-slate-300">Kỳ quan Cổ đại</div>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-rose-500/30 px-3 py-2.5">
            <div className="text-lg font-extrabold font-mono-num text-rose-300">7/7</div>
            <div className="text-[11px] font-semibold text-slate-300">Tân Kỳ quan</div>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-violet-500/30 px-3 py-2.5">
            <div className="text-lg font-extrabold font-mono-num text-violet-300">8</div>
            <div className="text-[11px] font-semibold text-slate-300">Kỳ quan Văn minh</div>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 px-3 py-2.5">
            <div className="text-lg font-extrabold font-mono-num text-emerald-300">8</div>
            <div className="text-[11px] font-semibold text-slate-300">Kỳ quan Thiên nhiên</div>
          </div>
        </div>
      </div>

      {/* Interactive World Wonders Map */}
      <div
        ref={mapSectionRef}
        className="rounded-3xl border border-slate-800 bg-[#0d1321] overflow-hidden shadow-2xl"
      >
        <div className="px-5 py-3.5 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-3 bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Globe2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                Bản Đồ Định Vị Các Kỳ Quan Thế Giới
              </h3>
              <p className="text-xs text-slate-400">
                Đang hiển thị <strong className="text-amber-300">{filteredWonders.length}</strong> kỳ quan • Nhấp vào điểm đánh dấu hoặc thẻ bên dưới để định vị & xem hồ sơ
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative inline-flex items-center">
              <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-3 pointer-events-none" />
              <select
                value={providerId}
                onChange={(e) => setProviderId(e.target.value as MapProviderId)}
                aria-label="Chọn nền bản đồ kỳ quan"
                className="rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 pl-8 pr-3 py-1.5 text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {(Object.keys(MAP_PROVIDERS) as MapProviderId[]).map((pid) => (
                  <option key={pid} value={pid}>
                    Bản đồ: {MAP_PROVIDERS[pid].shortName}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleResetWorldMap}
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 inline-flex items-center gap-1 cursor-pointer"
              title="Đặt lại góc nhìn toàn cầu"
            >
              <RotateCcw className="w-3 h-3" />
              Toàn cầu
            </button>
          </div>
        </div>

        <div ref={mapContainerRef} className="w-full h-[380px] sm:h-[440px] relative z-0" />

        {/* Map Color Legend */}
        <div className="px-5 py-2.5 bg-slate-950/85 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            {WONDER_CATEGORIES.map((cat) => (
              <span key={cat.id} className="inline-flex items-center gap-1.5 text-slate-300">
                <span
                  className="w-3 h-3 rounded-full inline-block border border-white/40"
                  style={{ backgroundColor: cat.markerColor }}
                />
                {cat.shortLabel}
              </span>
            ))}
          </div>
          <div className="text-[11px] text-slate-400">
            ★ Còn tồn tại ({extantCount}) • ✦ Đã sụp đổ / Phế tích cổ sử ({destroyedCount})
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0d121f] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kỳ quan, quốc gia, nền văn minh (VD: Vịnh Hạ Long, Giza, Babylon, Angkor, Petra, Taj Mahal...)"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-950 border border-slate-700/80 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Preservation Status Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-slate-100 text-slate-950 border-white'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              Mọi trạng thái ({WORLD_WONDERS.length})
            </button>
            <button
              onClick={() => setStatusFilter('extant')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                statusFilter === 'extant'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-slate-900 text-emerald-300 border-slate-800 hover:border-emerald-500/40'
              }`}
            >
              ★ Còn tồn tại ({extantCount})
            </button>
            <button
              onClick={() => setStatusFilter('destroyed')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                statusFilter === 'destroyed'
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-900 text-amber-300 border-slate-800 hover:border-amber-500/40'
              }`}
            >
              ✦ Phế tích / Đã mất ({destroyedCount})
            </button>
          </div>
        </div>

        {/* 4 Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            Tất cả Nhóm Kỳ Quan ({WORLD_WONDERS.length})
          </button>
          {WONDER_CATEGORIES.map((cat) => {
            const count = WORLD_WONDERS.filter((w) => w.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  categoryFilter === cat.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                    : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: cat.markerColor }}
                />
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {categoryFilter !== 'all' && categoryMap[categoryFilter] && (
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-2.5 text-xs text-slate-300 leading-relaxed">
            <strong className="text-amber-300">{categoryMap[categoryFilter].label}:</strong>{' '}
            {categoryMap[categoryFilter].description}
          </div>
        )}
      </div>

      {/* Wonders Cards Grid */}
      {filteredWonders.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400">
          Không tìm thấy kỳ quan nào khớp bộ lọc hiện tại. Hãy thử xóa từ khóa hoặc chọn "Tất cả Nhóm Kỳ Quan".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredWonders.map((wonder) => {
            const cat = categoryMap[wonder.category];
            const isFocused = focusedWonderId === wonder.id;
            return (
              <article
                key={wonder.id}
                onClick={() => handleSelectWonderCard(wonder)}
                className={`group rounded-3xl border bg-gradient-to-b from-[#131b2e] to-[#0b101c] overflow-hidden shadow-xl transition cursor-pointer flex flex-col ${
                  isFocused
                    ? 'border-amber-400 ring-2 ring-amber-400/30'
                    : 'border-slate-800/90 hover:border-amber-500/50'
                }`}
              >
                {/* Photo Header */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  <img
                    src={wonder.imageUrl}
                    alt={wonder.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b101c] via-[#0b101c]/30 to-transparent" />

                  {/* Category Badge */}
                  {cat && (
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md ${cat.badgeColor}`}
                    >
                      {cat.shortLabel}
                    </span>
                  )}

                  {/* Zoom Photo Button */}
                  <button
                    type="button"
                    onClick={(e) => openWonderZoom(wonder, e)}
                    title="Phóng to ảnh kỳ quan"
                    className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700/80 transition cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>

                  {/* Country & Status Footer on Photo */}
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-950/90 border border-slate-700/80 text-slate-100 text-xs font-bold">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                      {wonder.country}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        wonder.status === 'extant'
                          ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40'
                          : 'bg-amber-950/90 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {wonder.status === 'extant' ? '★ Còn tồn tại' : '✦ Phế tích / Đã mất'}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-semibold text-amber-300/90 mb-1">
                      {wonder.dateBuiltOrAge}
                    </div>
                    <h3 className="text-lg font-extrabold text-white group-hover:text-amber-300 transition leading-snug">
                      {wonder.name}
                    </h3>
                    <p className="text-xs text-slate-400 italic mt-0.5">
                      {wonder.nativeOrEnglishName}
                    </p>
                    <p className="text-sm text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">
                      {wonder.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                    <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 p-2.5 text-xs text-slate-300">
                      <span className="text-amber-300 font-bold">Quy mô / Kích thước: </span>
                      <span className="line-clamp-2">{wonder.dimensionsAndScale}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <span className="text-slate-400 truncate max-w-[62%]">
                        {wonder.locationDisplay}
                      </span>
                      <span className="text-amber-300 font-bold group-hover:translate-x-0.5 transition shrink-0">
                        Hồ sơ & Bản đồ →
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Wonder Detail Modal (Click outside backdrop to close) */}
      {selectedWonder && (
        <div
          onClick={() => updateSelectedWonder(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-amber-500/40 bg-[#0d1322] text-slate-100 shadow-2xl"
          >
            {/* Modal Banner Image */}
            <div className="relative h-64 sm:h-80 w-full bg-slate-950 overflow-hidden">
              <img
                src={selectedWonder.imageUrl}
                alt={selectedWonder.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1322] via-[#0d1322]/45 to-transparent" />

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => openWonderZoom(selectedWonder, e)}
                  className="px-3 py-1.5 rounded-full bg-slate-950/85 hover:bg-amber-500 text-slate-100 hover:text-slate-950 text-xs font-bold border border-slate-700 inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  Xem ảnh gốc lớn
                </button>
                <button
                  type="button"
                  onClick={() => updateSelectedWonder(null)}
                  className="p-2 rounded-full bg-slate-950/85 hover:bg-rose-500 text-slate-200 hover:text-white border border-slate-700 transition cursor-pointer"
                  aria-label="Đóng hồ sơ"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {categoryMap[selectedWonder.category] && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${categoryMap[selectedWonder.category].badgeColor}`}
                    >
                      {categoryMap[selectedWonder.category].label}
                    </span>
                  )}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      selectedWonder.status === 'extant'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                        : 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                    }`}
                  >
                    {selectedWonder.statusLabel}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {selectedWonder.name}
                </h3>
                <p className="text-sm text-amber-200/90 mt-0.5 italic">
                  {selectedWonder.nativeOrEnglishName}
                </p>
              </div>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Vị trí Địa lý & Tọa độ
                  </div>
                  <div className="text-sm font-bold text-white">
                    {selectedWonder.locationDisplay}
                  </div>
                  <div className="text-xs text-amber-300 font-mono-num mt-1">
                    Tọa độ: {selectedWonder.coordinates[0].toFixed(4)}°,{' '}
                    {selectedWonder.coordinates[1].toFixed(4)}° (Đã định vị trên bản đồ nền phía sau)
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <History className="w-3.5 h-3.5 text-cyan-400" />
                    Niên đại & Chủ thể Kiến tạo
                  </div>
                  <div className="text-sm font-bold text-cyan-200">
                    {selectedWonder.dateBuiltOrAge}
                  </div>
                  <div className="text-xs text-slate-300 mt-1">
                    {selectedWonder.builderOrOrigin}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <Compass className="w-3.5 h-3.5 text-emerald-400" />
                    Quy mô, Kích thước & Vật liệu
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {selectedWonder.dimensionsAndScale}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1">
                    <Award className="w-3.5 h-3.5 text-violet-400" />
                    Danh hiệu UNESCO & Công nhận Quốc tế
                  </div>
                  <div className="text-xs sm:text-sm text-violet-200 leading-relaxed">
                    {selectedWonder.unescoInfo}
                  </div>
                </div>
              </div>

              {/* Overview Summary */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 sm:p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
                  <Landmark className="w-4 h-4" />
                  Tầm vóc Lịch sử & Giá trị Biểu tượng
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {selectedWonder.summary}
                </p>
              </div>

              {/* Technical / Architectural / Natural Highlights */}
              <div>
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Điểm Nhấn Kỹ Thuật, Kiến Trúc & Địa Chất Độc Đáo
                </h4>
                <div className="space-y-2.5">
                  {selectedWonder.architecturalOrNaturalHighlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-slate-950/80 border border-slate-800/90 p-3.5 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">{hl}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Historical Fate & Conservation */}
              <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 sm:p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
                  Số phận Lịch sử & Hiện trạng Bảo tồn (Cập nhật 12/2026)
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedWonder.historicalFateOrConservation}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <span className="text-xs text-slate-400">
                  Nguồn tư liệu ảnh: {selectedWonder.imageSource}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    updateSelectedWonder(null);
                    mapSectionRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Globe2 className="w-4 h-4" />
                  Đóng hồ sơ & Xem vị trí trên Bản đồ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

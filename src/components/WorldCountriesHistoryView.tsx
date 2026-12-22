import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  CONTINENT_META,
  ContinentId,
  COUNTRY_BY_GEO_EN,
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { loadLocalWorldVectorData } from '../utils/leafletBaseMaps';
import { classifyCountryTerminology } from '../utils/polityTerminology';
import { MediaItem } from '../data/mediaCatalog';
import { buildCountryHeraldryMedia } from './CountryDetailModal';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import {
  Globe,
  Search,
  Crown,
  MapPin,
  BookOpen,
  Swords,
  Shield,
  Compass,
  CheckCircle2,
} from 'lucide-react';

interface WorldCountriesHistoryViewProps {
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onOpenLightbox: (items: MediaItem[], index?: number) => void;
  focusedCountry?: CountryHistoryRecord | null;
  focusedCountryId?: string | null;
  isDetailModalOpen?: boolean;
  onClearFocusedCountry?: () => void;
}

const LARGE_TERRITORY_IDS = new Set([
  'RUS',
  'CAN',
  'CHN',
  'USA',
  'BRA',
  'AUS',
  'IND',
  'ARG',
  'KAZ',
  'DZA',
  'COD',
  'GRL',
  'ATA',
]);

const CONTINENT_VIEWPORTS: Record<
  ContinentId | 'all',
  { center: [number, number]; zoom: number; label: string }
> = {
  all: { center: [22, 18], zoom: 2, label: 'Toàn cầu (242)' },
  asia: { center: [30, 92], zoom: 3, label: 'Châu Á' },
  europe: { center: [51, 15], zoom: 4, label: 'Châu Âu' },
  africa: { center: [4, 20], zoom: 3, label: 'Châu Phi' },
  'americas-north-central': {
    center: [28, -92],
    zoom: 3,
    label: 'Bắc – Trung Mỹ & Caribe',
  },
  'americas-south': { center: [-18, -60], zoom: 3, label: 'Nam Mỹ' },
  'oceania-polar': {
    center: [-22, 148],
    zoom: 3,
    label: 'Châu Đại Dương & Cực',
  },
};

const CONTINENT_FILL_COLORS: Record<ContinentId, string> = {
  asia: '#b45309',
  europe: '#0369a1',
  africa: '#047857',
  'americas-north-central': '#be123c',
  'americas-south': '#6d28d9',
  'oceania-polar': '#0e7490',
};

const QUICK_FEATURED_IDS = [
  'VNM',
  'CHN',
  'JPN',
  'KOR',
  'IND',
  'IRN',
  'IRQ',
  'TUR',
  'EGY',
  'GRC',
  'ITA',
  'FRA',
  'GBR',
  'DEU',
  'RUS',
  'UKR',
  'USA',
  'MEX',
  'PER',
];

// Pre-computed search haystack per country (computed once instead of rebuilding 6,488 ruler strings per keystroke)
const COUNTRY_SEARCH_HAYSTACK: Record<string, string> = Object.fromEntries(
  WORLD_COUNTRIES_HISTORY.map((c) => [
    c.id,
    [
      c.id,
      c.name,
      c.officialOrFullName,
      c.englishName,
      c.capital,
      c.subregion,
      c.overview,
      c.feudalDynastiesSummary,
      ...c.timeline.map(
        (t) =>
          `${t.period} ${t.eraOrDynastyName} ${t.highlights} ${t.rulers
            .map((r) => r.name)
            .join(' ')}`
      ),
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

export const WorldCountriesHistoryView: React.FC<
  WorldCountriesHistoryViewProps
> = ({
  onSelectCountry,
  onOpenLightbox,
  focusedCountry: propFocusedCountry = null,
  focusedCountryId = null,
  isDetailModalOpen = false,
  onClearFocusedCountry,
}) => {
  const focusedCountry =
    propFocusedCountry ||
    (focusedCountryId ? COUNTRY_BY_ID[focusedCountryId] || null : null);
  const [continentFilter, setContinentFilter] = useState<ContinentId | 'all'>(
    'all'
  );
  const [entityFilter, setEntityFilter] = useState<
    'all' | CountryHistoryRecord['entityType']
  >('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [geoReadyTick, setGeoReadyTick] = useState(0);

  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);
  const countryLayersByIdRef = useRef<Record<string, L.Path[]>>({});
  const focusedPinRef = useRef<L.Marker | null>(null);
  const focusedCountryIdRef = useRef<string | null>(null);
  focusedCountryIdRef.current = focusedCountry?.id || null;
  const onSelectRef = useRef(onSelectCountry);
  onSelectRef.current = onSelectCountry;

  const totalMilestones = useMemo(
    () =>
      WORLD_COUNTRIES_HISTORY.reduce((sum, c) => sum + c.timeline.length, 0),
    []
  );
  const sovereignCount = useMemo(
    () =>
      WORLD_COUNTRIES_HISTORY.filter((c) => c.entityType === 'sovereign')
        .length,
    []
  );

  const filteredCountries = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return WORLD_COUNTRIES_HISTORY.filter((c) => {
      if (continentFilter !== 'all' && c.continentId !== continentFilter) {
        return false;
      }
      if (entityFilter !== 'all' && c.entityType !== entityFilter) {
        return false;
      }
      if (q && !(COUNTRY_SEARCH_HAYSTACK[c.id] || '').includes(q)) {
        return false;
      }
      return true;
    });
  }, [continentFilter, entityFilter, deferredQuery]);

  const progressive = useProgressiveSlice(
    filteredCountries,
    36,
    focusedCountry?.id || null,
    (c) => c.id
  );

  // Initialize Interactive Clickable World Countries Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const renderer = L.canvas({ padding: 0.5 });
    const map = L.map(mapContainerRef.current, {
      center: [22, 18],
      zoom: 2,
      minZoom: 2,
      maxZoom: 8,
      worldCopyJump: true,
      renderer,
    });
    mapRef.current = map;

    let cancelled = false;
    loadLocalWorldVectorData().then(({ countries }) => {
      if (cancelled || !countries || !mapRef.current) return;

      const geoLayer = L.geoJSON(countries, {
        style: (feature) => {
          const en = feature?.properties?.en || '';
          const rec = COUNTRY_BY_GEO_EN[en];
          const fill = rec
            ? CONTINENT_FILL_COLORS[rec.continentId]
            : '#1e293b';
          return {
            renderer,
            color: '#94a3b8',
            weight: 0.85,
            fillColor: fill,
            fillOpacity: 0.58,
          };
        },
        onEachFeature: (feature, layer) => {
          const en = feature?.properties?.en || '';
          const rec = COUNTRY_BY_GEO_EN[en];
          if (!rec) return;

          if (!countryLayersByIdRef.current[rec.id]) {
            countryLayersByIdRef.current[rec.id] = [];
          }
          countryLayersByIdRef.current[rec.id].push(layer as L.Path);

          layer.bindTooltip(
            `<div style="min-width:210px;max-width:290px;white-space:normal;line-height:1.35">
              <div style="font-weight:800;font-size:13px;color:#fde68a">${rec.name} (${rec.id})</div>
              <div style="font-size:11px;color:#cbd5e1;margin-top:2px">Thủ đô: <b>${rec.capital}</b> • ${rec.subregion}</div>
              <div style="font-size:11px;color:#fcd34d;margin-top:4px">${rec.timeline.length} mốc lịch sử & vương triều — Nhấp để xem chi tiết</div>
            </div>`,
            {
              sticky: true,
              direction: 'top',
              className: 'country-vector-tooltip',
            }
          );

          layer.on({
            mouseover: (e) => {
              const target = e.target as L.Path;
              target.setStyle({
                color: '#fde047',
                weight: 2.4,
                fillOpacity: 0.9,
              });
            },
            mouseout: (e) => {
              if (focusedCountryIdRef.current === rec.id) {
                (e.target as L.Path).setStyle({
                  color: '#fde047',
                  weight: 2.8,
                  fillColor: '#f59e0b',
                  fillOpacity: 0.88,
                });
              } else {
                geoLayer.resetStyle(e.target);
              }
            },
            click: () => {
              onSelectRef.current(rec);
            },
          });
        },
      });

      geoLayer.addTo(map);
      geoLayerRef.current = geoLayer;
      setGeoReadyTick((t) => t + 1);
    });

    return () => {
      cancelled = true;
      countryLayersByIdRef.current = {};
      focusedPinRef.current = null;
      map.remove();
      mapRef.current = null;
      geoLayerRef.current = null;
    };
  }, []);

  // Automatically point map, highlight polygon + pin, and keep map in viewport whenever a country is selected
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const geoLayer = geoLayerRef.current;
    if (geoLayer) {
      geoLayer.eachLayer((lyr) => geoLayer.resetStyle(lyr));
    }
    if (focusedPinRef.current) {
      map.removeLayer(focusedPinRef.current);
      focusedPinRef.current = null;
    }

    if (!focusedCountry) return;

    const targetLayers = countryLayersByIdRef.current[focusedCountry.id] || [];
    for (const pathLayer of targetLayers) {
      pathLayer.setStyle({
        color: '#fde047',
        weight: 2.8,
        fillColor: '#f59e0b',
        fillOpacity: 0.88,
      });
      if (typeof pathLayer.bringToFront === 'function') {
        pathLayer.bringToFront();
      }
    }

    const targetZoom = LARGE_TERRITORY_IDS.has(focusedCountry.id)
      ? 4
      : focusedCountry.entityType === 'territory'
      ? 6
      : 5;

    map.invalidateSize();
    map.setView([focusedCountry.lat, focusedCountry.lng], targetZoom, {
      animate: true,
    });

    const pinIcon = L.divIcon({
      className: 'bg-transparent border-0',
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -16],
      html: `
        <div class="war-marker-pulse" style="
          width:34px;
          height:34px;
          border-radius:9999px;
          background:#f59e0b;
          border:2.5px solid #ffffff;
          box-shadow:0 0 0 5px rgba(245,158,11,0.32), 0 4px 14px rgba(0,0,0,0.85);
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
        ">
          <img src="${focusedCountry.flagUrl}" alt="${focusedCountry.name}" style="width:100%;height:100%;object-fit:cover;" />
        </div>
      `,
    });

    const marker = L.marker([focusedCountry.lat, focusedCountry.lng], {
      icon: pinIcon,
    }).addTo(map);

    marker.bindPopup(
      `<div style="min-width:220px;max-width:290px;padding:3px 2px;line-height:1.4">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
          <img src="${focusedCountry.flagUrl}" alt="${focusedCountry.name}" style="width:30px;height:20px;object-fit:cover;border-radius:3px;border:1px solid rgba(255,255,255,0.3);" />
          <img src="${focusedCountry.coatOfArmsUrl}" alt="" style="width:22px;height:22px;object-fit:contain;background:#fff;border-radius:4px;padding:1px;" />
          <div>
            <div style="font-weight:800;font-size:13.5px;color:#fde68a;">${focusedCountry.name} (${focusedCountry.id})</div>
            <div style="font-size:10.5px;color:#94a3b8;">${focusedCountry.englishName}</div>
          </div>
        </div>
        <div style="font-size:11.5px;color:#e2e8f0;">Thủ đô / Trung tâm: <b style="color:#7dd3fc">${focusedCountry.capital}</b></div>
        <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">Khu vực: ${focusedCountry.subregion}</div>
      </div>`,
      { autoPan: false, closeButton: true }
    );
    marker.openPopup();
    focusedPinRef.current = marker;

    // Position the map section in the viewport so when user exits CountryDetailModal, the country is immediately visible on the map
    mapSectionRef.current?.scrollIntoView({
      behavior: 'auto',
      block: 'center',
    });
  }, [focusedCountry, geoReadyTick]);

  // Re-validate map size cleanly right when CountryDetailModal closes
  const prevModalOpenRef = useRef(isDetailModalOpen);
  useEffect(() => {
    if (prevModalOpenRef.current && !isDetailModalOpen && focusedCountry) {
      mapSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      setTimeout(() => {
        mapRef.current?.invalidateSize();
        focusedPinRef.current?.openPopup();
      }, 120);
    }
    prevModalOpenRef.current = isDetailModalOpen;
  }, [isDetailModalOpen, focusedCountry]);

  const flyToContinent = (cid: ContinentId | 'all') => {
    setContinentFilter(cid);
    onClearFocusedCountry?.();
    const vp = CONTINENT_VIEWPORTS[cid];
    mapRef.current?.flyTo(vp.center, vp.zoom, { duration: 0.8 });
  };

  return (
    <div className="space-y-6">
      {/* Editorial Section Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
            <Globe className="w-3.5 h-3.5" />
            Biên niên sử Quốc gia & Vùng lãnh thổ
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-400 font-mono-num">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400/80" />
            {sovereignCount} quốc gia có chủ quyền • 49 lãnh thổ • {totalMilestones} mốc thể chế
          </span>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
            Lịch Sử {WORLD_COUNTRIES_HISTORY.length} Quốc Gia & Vùng Lãnh Thổ (Đồ Đá – 12/2026)
          </h2>
          <p className="text-sm text-stone-400 mt-2 max-w-4xl leading-relaxed">
            Tra cứu biên niên sử chi tiết khắp 6 châu lục, từ các vương triều cổ đại đến thể chế hiện đại và danh sách nguyên thủ cập nhật đến tháng 12/2026. Nhấp trực tiếp lên quốc gia trên bản đồ hoặc thẻ bên dưới để mở hồ sơ.
          </p>
        </div>

        {/* Quick Featured Civilizations Ribbon */}
        <div className="pt-3 border-t border-stone-800/80 space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
            <Crown className="w-3.5 h-3.5 text-amber-400/80" />
            Mở nhanh các nền văn minh tiêu biểu:
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_FEATURED_IDS.map((id) => {
              const c = COUNTRY_BY_ID[id];
              if (!c) return null;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCountry(c)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/95 hover:bg-amber-500/20 border border-slate-700/90 hover:border-amber-400 text-xs font-semibold text-slate-100 hover:text-amber-200 transition cursor-pointer"
                >
                  <img
                    src={c.flagUrl}
                    alt={`Quốc kỳ ${c.name}`}
                    className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                  />
                  <img
                    src={c.coatOfArmsUrl}
                    alt={`Quốc huy ${c.name}`}
                    className="w-4 h-4 rounded-sm object-contain bg-white/90 p-[1px]"
                  />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Clickable Political World Map */}
      <div
        ref={mapSectionRef}
        className="scroll-mt-20 rounded-3xl border border-slate-800 bg-[#0d1322] overflow-hidden shadow-2xl"
      >
        <div className="px-4 sm:px-6 py-3.5 bg-[#11182b] border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300">
            <Compass className="w-4 h-4 shrink-0" />
            <span>
              Bản Đồ Thế Giới Tương Tác — Nhấp vào thẻ quốc gia bên dưới hoặc trên bản đồ để xem chi tiết & tự động trỏ vị trí trên bản đồ
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(CONTINENT_VIEWPORTS) as (ContinentId | 'all')[]).map(
              (cid) => (
                <button
                  key={cid}
                  type="button"
                  onClick={() => flyToContinent(cid)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    continentFilter === cid && !focusedCountry
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  {CONTINENT_VIEWPORTS[cid].label}
                </button>
              )
            )}
          </div>
        </div>

        {focusedCountry && (
          <div className="px-4 sm:px-6 py-2.5 bg-amber-500/10 border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-amber-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Đang định vị trên bản đồ:</span>
              <img
                src={focusedCountry.flagUrl}
                alt=""
                className="w-5 h-3.5 rounded-[2px] object-cover border border-white/30"
              />
              <strong className="text-white">{focusedCountry.name}</strong>
              <span className="text-slate-300">
                ({focusedCountry.id} • Thủ đô: {focusedCountry.capital} •{' '}
                {focusedCountry.lat.toFixed(2)}°, {focusedCountry.lng.toFixed(2)}°)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectCountry(focusedCountry)}
                className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition cursor-pointer"
              >
                Mở lại hồ sơ
              </button>
              <button
                type="button"
                onClick={() => flyToContinent(continentFilter)}
                className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-700 hover:border-amber-400 transition cursor-pointer"
              >
                Thu phóng toàn vùng
              </button>
            </div>
          </div>
        )}

        <div
          ref={mapContainerRef}
          style={{ background: '#071324' }}
          className="w-full h-[380px] sm:h-[460px] z-10"
        />
      </div>

      {/* Search & Filters */}
      <div className="rounded-2xl border border-slate-800 bg-[#0e1422] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm quốc gia, thủ đô, vương triều hoặc thể chế (Việt Nam, Hoa Kỳ, Canada, Nhà Trần, Tây Sơn, Nhà Đường, Mạc phủ Tokugawa, Đế chế Inca, Ottoman...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <select
            value={entityFilter}
            onChange={(e) =>
              setEntityFilter(
                e.target.value as 'all' | CountryHistoryRecord['entityType']
              )
            }
            className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:outline-none focus:border-amber-400"
          >
            <option value="all">
              Tất cả Thực thể ({WORLD_COUNTRIES_HISTORY.length} Quốc gia & Lãnh thổ)
            </option>
            <option value="sovereign">
              Quốc gia có chủ quyền ({sovereignCount})
            </option>
            <option value="observer-special">
              Quan sát viên LHQ & Thực thể đặc biệt (10)
            </option>
            <option value="territory">
              Vùng lãnh thổ tự trị & Hải ngoại (39)
            </option>
          </select>
        </div>

        {/* Continent Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setContinentFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold border transition cursor-pointer ${
                continentFilter === 'all'
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              Tất cả Châu lục ({WORLD_COUNTRIES_HISTORY.length})
            </button>
            {(Object.keys(CONTINENT_META) as ContinentId[]).map((cid) => {
              const count = WORLD_COUNTRIES_HISTORY.filter(
                (c) => c.continentId === cid
              ).length;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => setContinentFilter(cid)}
                  className={`px-3 py-1.5 rounded-xl font-bold border transition cursor-pointer ${
                    continentFilter === cid
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {CONTINENT_META[cid].shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="text-slate-400">
            Hiển thị <strong className="text-white">{filteredCountries.length}</strong> /{' '}
            {WORLD_COUNTRIES_HISTORY.length} quốc gia & vùng lãnh thổ
            {(continentFilter !== 'all' || entityFilter !== 'all' || query) && (
              <button
                type="button"
                onClick={() => {
                  setContinentFilter('all');
                  setEntityFilter('all');
                  setQuery('');
                }}
                className="ml-2 text-amber-400 hover:underline font-semibold cursor-pointer"
              >
                Xóa lọc
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Countries & Territories Grid (Progressive Infinite Scroll — 36 cards/batch) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
        {progressive.visibleItems.map((country) => {
          const cMeta = CONTINENT_META[country.continentId];
          const isFocusedOnMap = focusedCountry?.id === country.id;
          return (
            <div
              key={country.id}
              onClick={() => onSelectCountry(country)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCountry(country);
                }
              }}
              className={`rounded-2xl border bg-gradient-to-b from-[#131a2c] to-[#0b0f19] p-5 grid grid-cols-1 min-w-0 overflow-hidden row-span-5 grid-rows-subgrid gap-y-3 shadow-xl transition cursor-pointer group ${
                isFocusedOnMap
                  ? 'border-amber-400 ring-1 ring-amber-400/50'
                  : 'border-slate-800 hover:border-amber-500/60'
              }`}
            >
              {/* Track 1: Official Current Flag + National Coat of Arms (Quốc huy) + Full Country Name */}
              <div className="flex items-start gap-3 self-start">
                <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(buildCountryHeraldryMedia(country), 0);
                    }}
                    title={`Nhấp để phóng to Quốc kỳ hiện hành: ${country.name}`}
                    className="rounded-md overflow-hidden border border-white/25 hover:border-amber-400 shadow bg-slate-950 transition cursor-zoom-in"
                  >
                    <img
                      src={country.flagUrl}
                      alt={`Quốc kỳ ${country.name}`}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-8 object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(buildCountryHeraldryMedia(country), 1);
                    }}
                    title={`Nhấp để phóng to Quốc huy: ${country.name}`}
                    className="w-8 h-8 rounded-md bg-white/95 p-0.5 border border-amber-400/40 hover:border-amber-400 hover:scale-105 shadow flex items-center justify-center shrink-0 transition cursor-zoom-in"
                  >
                    <img
                      src={country.coatOfArmsUrl}
                      alt={`Quốc huy ${country.name}`}
                      loading="lazy"
                      decoding="async"
                      className="max-w-full max-h-full object-contain"
                    />
                  </button>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-amber-300 leading-snug break-words">
                    {country.name}
                  </h3>
                  <div className="text-[11px] text-slate-400 break-words leading-snug mt-0.5">
                    {country.englishName} • Mã: {country.id}
                  </div>
                </div>
              </div>

              {/* Track 2: Subregion Badge + Capital (Aligned across row) */}
              <div className="space-y-2 self-start">
                <div className="flex flex-wrap items-start gap-1.5">
                  <span
                    className={`inline-block max-w-full whitespace-normal break-words leading-snug px-2.5 py-0.5 rounded-lg text-[10.5px] font-bold border ${cMeta.badgeClass}`}
                  >
                    {country.subregion}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-sky-300 font-medium">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                  <span className="break-words leading-snug">
                    Thủ đô: {country.capital}
                  </span>
                </div>
              </div>

              {/* Track 3: Overview (Aligned across row) */}
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 self-start">
                {country.overview}
              </p>

              {/* Track 4: Lineage / Polity Progression Box (Context-Aware per Country, Aligned across row) */}
              <div className="rounded-xl bg-slate-950/80 border border-amber-500/25 p-3 space-y-1 self-stretch">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  <Crown className="w-3 h-3 shrink-0" />
                  <span>{classifyCountryTerminology(country).cardLineageLabel}</span>
                </div>
                <p className="text-xs text-amber-100/90 leading-relaxed line-clamp-2">
                  {country.feudalDynastiesSummary}
                </p>
              </div>

              {/* Track 5: Footer Meta (Aligned across row) */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs self-end">
                <div className="flex items-center gap-2.5 text-[11px] text-slate-400">
                  <span className="text-amber-300 font-bold">
                    {country.timeline.length} mốc thời đại
                  </span>
                  {country.relatedWarIds.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-rose-300">
                      <Swords className="w-3 h-3" />
                      {country.relatedWarIds.length}
                    </span>
                  )}
                  {country.relatedCommanderIds.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-sky-300">
                      <Shield className="w-3 h-3" />
                      {country.relatedCommanderIds.length}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 font-bold text-amber-300 group-hover:translate-x-0.5 transition">
                  <BookOpen className="w-3.5 h-3.5" />
                  Xem chi tiết →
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
        unitLabel="quốc gia & vùng lãnh thổ"
      />
    </div>
  );
};

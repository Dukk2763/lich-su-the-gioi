import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  CATACLYSM_CATEGORY_META,
  CataclysmCategory,
  CataclysmRecord,
  HISTORICAL_CATACLYSMS,
} from '../data/pandemicsAndClimate';
import { ALL_WARS } from '../data/wars';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  Activity,
  CloudLightning,
  Flame,
  Globe,
  Layers,
  Microscope,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';

interface PandemicsClimateViewProps {
  initialEventId?: string | null;
  onEventChange?: (eventId: string) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCountryId: (countryIso: string) => void;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'osm',
  'esri-natgeo',
  'esri-satellite',
  'vector-atlas',
];

export const PandemicsClimateView: React.FC<PandemicsClimateViewProps> = ({
  initialEventId = null,
  onEventChange,
  onSelectWar,
  onSelectCountryId,
}) => {
  const [catFilter, setCatFilter] = useState<CataclysmCategory | 'all'>('all');
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [selectedId, setSelectedId] = useState<string>(
    initialEventId || 'black-death-1346'
  );

  useEffect(() => {
    if (
      initialEventId &&
      HISTORICAL_CATACLYSMS.some((e) => e.id === initialEventId)
    ) {
      setCatFilter('all');
      setSelectedId(initialEventId);
    }
  }, [initialEventId]);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseGroupRef = useRef<L.LayerGroup | null>(null);
  const overlayGroupRef = useRef<L.LayerGroup | null>(null);
  const rendererRef = useRef<L.Canvas | null>(null);

  const visibleEvents = useMemo(
    () =>
      HISTORICAL_CATACLYSMS.filter(
        (e) => catFilter === 'all' || e.category === catFilter
      ),
    [catFilter]
  );

  const activeEvent: CataclysmRecord = useMemo(
    () =>
      visibleEvents.find((e) => e.id === selectedId) ||
      visibleEvents[0] ||
      HISTORICAL_CATACLYSMS[0],
    [visibleEvents, selectedId]
  );

  const relatedWar = useMemo(
    () =>
      activeEvent.relatedWarId
        ? ALL_WARS.find((w) => w.id === activeEvent.relatedWarId) || null
        : null,
    [activeEvent]
  );

  // Init Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const renderer = L.canvas({ padding: 0.5 });
    rendererRef.current = renderer;

    const map = L.map(mapContainerRef.current, {
      center: [25, 30],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      renderer,
    });

    baseGroupRef.current = L.layerGroup().addTo(map);
    overlayGroupRef.current = L.layerGroup().addTo(map);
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

  // Draw Epicenters & Spread Vectors
  useEffect(() => {
    const map = mapRef.current;
    const group = overlayGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    visibleEvents.forEach((ev) => {
      const isFocused = ev.id === activeEvent.id;

      if (isFocused) {
        // Shockwave / Infection Halo Ring
        L.circleMarker([ev.epicenter.lat, ev.epicenter.lng], {
          radius: 26,
          color: ev.colorHex,
          weight: 2,
          fillColor: ev.colorHex,
          fillOpacity: 0.2,
        }).addTo(group);

        (ev.spreadPaths || []).forEach((path) => {
          L.polyline(path, {
            color: '#090d16',
            weight: 6.5,
            opacity: 0.85,
          }).addTo(group);

          L.polyline(path, {
            color: ev.colorHex,
            weight: 3.8,
            dashArray: '9 6',
            className: 'tactical-route-animated',
            opacity: 0.95,
          }).addTo(group);
        });
      }

      const glyph =
        ev.category === 'pandemic'
          ? '☣'
          : ev.category === 'volcano-earthquake'
          ? '🌋'
          : '❄';

      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: isFocused ? [36, 36] : [24, 24],
        iconAnchor: isFocused ? [18, 18] : [12, 12],
        html: `<div style="
          width:${isFocused ? 34 : 22}px;height:${isFocused ? 34 : 22}px;border-radius:9999px;
          background:${ev.colorHex};border:${isFocused ? 3 : 1.5}px solid #ffffff;
          box-shadow:0 3px 14px rgba(0,0,0,0.85);
          display:flex;align-items:center;justify-content:center;
          color:#090d16;font-weight:900;font-size:${isFocused ? 15 : 11}px;cursor:pointer;
        " title="${ev.name}">${glyph}</div>`,
      });

      const marker = L.marker([ev.epicenter.lat, ev.epicenter.lng], {
        icon,
      }).addTo(group);

      marker.on('click', () => {
        setSelectedId(ev.id);
        onEventChange?.(ev.id);
      });

      marker.bindPopup(
        `<div style="min-width:215px;padding:3px 2px;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#fda4af;">Tâm Chấn / Khởi Phát</div>
          <div style="font-size:13px;font-weight:800;color:#ffffff;margin-top:2px;">${ev.name}</div>
          <div style="font-size:11.5px;color:#fcd34d;margin-top:3px;">${ev.periodDisplay}</div>
          <div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;">Thiệt hại: ${ev.casualtiesOrScaleEstimate}</div>
        </div>`
      );
    });

    map.flyTo(activeEvent.mapView.center, activeEvent.mapView.zoom, {
      duration: 0.85,
    });
  }, [visibleEvents, activeEvent, onEventChange]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-rose-500/35 bg-gradient-to-br from-[#24121b] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <CloudLightning className="w-3.5 h-3.5 shrink-0" />
              <span>Khi Tự Nhiên, Khí Hậu & Vi Sinh Vật Xoay Chuyển Vận Mệnh Các Đế Chế</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Biên Niên Sử Đại Dịch, Thảm Họa Tự Nhiên & Biến Đổi Khí Hậu Lịch Sử
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Không chỉ có gươm giáo và đại bác mới làm sụp đổ vương triều: từ siêu núi lửa Toba (~74.000 TCN),
              hạn hán đánh sập Thời Đồ Đồng, <strong className="text-amber-300">Cái Chết Đen xóa sổ chế độ nông nô châu Âu</strong>,
              Tiểu Băng Hà góp phần làm sụp đổ Nhà Minh, công trình bác sĩ{' '}
              <strong className="text-emerald-300">Alexandre Yersin (Nha Trang)</strong> tìm ra vi khuẩn dịch hạch,
              đến Cúm 1918, COVID-19 và kỷ lục khí hậu 2024–2026.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/85 border border-rose-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-rose-300">
                {HISTORICAL_CATACLYSMS.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Đại biến cố tự nhiên & y tế
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-amber-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-amber-300">
                76K
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Năm biên độ khảo cứu
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-sky-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-sky-300">
                7
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Đại dịch toàn cầu lớn nhất
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-300">
                7
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Siêu địa chấn & biến đổi khí hậu
              </div>
            </div>
          </div>
        </div>

        {/* 4 Symmetrical Filter Buttons */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              catFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            Tất cả Biến cố ({HISTORICAL_CATACLYSMS.length})
          </button>
          {(Object.keys(CATACLYSM_CATEGORY_META) as CataclysmCategory[]).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  catFilter === cat
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                    : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
                }`}
              >
                {CATACLYSM_CATEGORY_META[cat].label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Interactive Map + Event Cards */}
      <div id="active-dossier-workspace" className="scroll-mt-4 rounded-3xl border border-slate-800 bg-[#0c111e] overflow-hidden shadow-2xl">
        <div className="p-4 sm:p-5 border-b border-slate-800/90 bg-slate-950/80 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                <Activity className="w-4.5 h-4.5 text-rose-400 shrink-0" />
                <span>Bản Đồ Tâm Chấn Địa Chất & Hướng Lây Lan Đại Dịch</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 truncate">
                Đang hiển thị: <strong className="text-amber-300">{activeEvent.name}</strong>
              </p>
            </div>

            {/* Display Droplist (Left) + Map Provider Droplist (Right) */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <select
                value={catFilter}
                onChange={(e) =>
                  setCatFilter(e.target.value as CataclysmCategory | 'all')
                }
                aria-label="Lọc nhóm biến cố hiển thị"
                className="rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 px-3 py-2 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="all">
                  Hiển thị Tất cả ({HISTORICAL_CATACLYSMS.length} biến cố)
                </option>
                {(
                  Object.keys(CATACLYSM_CATEGORY_META) as CataclysmCategory[]
                ).map((cat) => (
                  <option key={cat} value={cat}>
                    Hiển thị: {CATACLYSM_CATEGORY_META[cat].label}
                  </option>
                ))}
              </select>

              <div className="relative inline-flex items-center">
                <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-3 pointer-events-none" />
                <select
                  value={providerId}
                  onChange={(e) => setProviderId(e.target.value as MapProviderId)}
                  aria-label="Chọn nền bản đồ"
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
                  mapRef.current?.flyTo([25, 30], 2, { duration: 0.75 })
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Toàn cầu
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {visibleEvents.map((ev) => {
              const isSelected = ev.id === activeEvent.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(ev.id);
                    onEventChange?.(ev.id);
                    window.setTimeout(() => {
                      mapContainerRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }, 60);
                  }}
                  className={`text-left rounded-xl p-2.5 border transition cursor-pointer flex flex-col justify-between gap-1 min-w-0 ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-lg'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono-num">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/50"
                        style={{ backgroundColor: ev.colorHex }}
                      />
                      <span className={isSelected ? 'text-slate-900 font-bold' : 'text-amber-300'}>
                        {ev.periodDisplay.slice(0, 22)}
                      </span>
                    </span>
                  </div>
                  <div className="text-xs font-extrabold leading-snug break-words">
                    {ev.name.split('—')[0].trim()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={mapContainerRef} className="w-full h-[420px] sm:h-[480px] z-0" />
      </div>

      {/* Detailed Dossier */}
      <div className="rounded-3xl border border-rose-500/35 bg-gradient-to-br from-[#171324] to-[#0a0f1a] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                  CATACLYSM_CATEGORY_META[activeEvent.category].badgeClass
                }`}
              >
                {CATACLYSM_CATEGORY_META[activeEvent.category].label}
              </span>
              <span className="text-xs font-mono-num font-bold text-amber-300">
                {activeEvent.periodDisplay}
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
              {activeEvent.name}
            </h3>
            <div className="text-xs sm:text-sm text-slate-400 italic">
              {activeEvent.englishOrScientificName}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <AudioGuideButton
              text={`${activeEvent.name}. Thời gian: ${activeEvent.periodDisplay}. Quy mô và thiệt hại: ${activeEvent.casualtiesOrScaleEstimate}. Cơ chế khoa học: ${activeEvent.causalAgentOrMechanism}. Bước ngoặt lịch sử: ${activeEvent.historicalTurningPoint} ${activeEvent.dynasticAndMilitaryImpact} Di sản khoa học và xã hội: ${activeEvent.scientificOrSocialLegacy}`}
            />
            {relatedWar && (
              <button
                type="button"
                onClick={() => onSelectWar(relatedWar)}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Swords className="w-3.5 h-3.5" />
                Chiến sự liên quan →
              </button>
            )}
          </div>
        </div>

        {/* 3 Quantitative & Scientific KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
          <div className="rounded-2xl bg-slate-950/90 border border-rose-500/35 p-4 space-y-1">
            <div className="text-[11px] font-extrabold uppercase text-rose-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              Quy Mô Tổn Thất / Cường Độ
            </div>
            <div className="font-extrabold text-white leading-relaxed">
              {activeEvent.casualtiesOrScaleEstimate}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-sky-500/35 p-4 space-y-1">
            <div className="text-[11px] font-extrabold uppercase text-sky-300 flex items-center gap-1.5">
              <Microscope className="w-4 h-4" />
              Tác Nhân Sinh Học / Cơ Chế Địa Vật Lý
            </div>
            <div className="text-slate-200 leading-relaxed text-xs">
              {activeEvent.causalAgentOrMechanism}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/90 border border-amber-500/35 p-4 space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              Không Gian Lịch Sử Chịu Ảnh Hưởng
            </div>
            <div className="text-slate-200 leading-relaxed text-xs">
              {activeEvent.affectedRegionsDisplay}
            </div>
            <div className="flex flex-wrap gap-1 pt-1">
              {activeEvent.relatedCountryIsos.map((iso) => (
                <button
                  key={iso}
                  type="button"
                  onClick={() => onSelectCountryId(iso)}
                  className="px-2 py-0.5 rounded bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 text-[10.5px] font-bold text-amber-300 cursor-pointer"
                >
                  {iso}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Narrative Impact Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              Diễn Biến & Bước Ngoặt Lịch Sử
            </div>
            <p className="text-slate-200 leading-relaxed">
              {activeEvent.historicalTurningPoint}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-rose-300 flex items-center gap-1.5">
              <Swords className="w-4 h-4" />
              Tác Động Tới Quân Sự & Sự Hưng Vong Đế Chế
            </div>
            <p className="text-slate-200 leading-relaxed">
              {activeEvent.dynasticAndMilitaryImpact}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Bước Nhảy Vọt Khoa Học – Y Học & Xã Hội
            </div>
            <p className="text-slate-200 leading-relaxed">
              {activeEvent.scientificOrSocialLegacy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  HISTORICAL_TREATIES,
  HistoricalTreatyRecord,
  TREATY_CATEGORY_META,
  TreatyCategory,
} from '../data/historicalTreaties';
import { ALL_WARS } from '../data/wars';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  CheckCircle2,
  FileSignature,
  Globe,
  Layers,
  MapPin,
  RotateCcw,
  Scale,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';

interface HistoricalTreatiesViewProps {
  initialTreatyId?: string | null;
  onTreatyChange?: (treatyId: string) => void;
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

export const HistoricalTreatiesView: React.FC<HistoricalTreatiesViewProps> = ({
  initialTreatyId = null,
  onTreatyChange,
  onSelectWar,
  onSelectCountryId,
}) => {
  const [catFilter, setCatFilter] = useState<TreatyCategory | 'all'>('all');
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [selectedId, setSelectedId] = useState<string>(
    initialTreatyId || 'geneva-accords-1954'
  );

  useEffect(() => {
    if (
      initialTreatyId &&
      HISTORICAL_TREATIES.some((t) => t.id === initialTreatyId)
    ) {
      setCatFilter('all');
      setSelectedId(initialTreatyId);
    }
  }, [initialTreatyId]);

  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseGroupRef = useRef<L.LayerGroup | null>(null);
  const overlayGroupRef = useRef<L.LayerGroup | null>(null);
  const rendererRef = useRef<L.Canvas | null>(null);

  const visibleTreaties = useMemo(
    () =>
      HISTORICAL_TREATIES.filter(
        (t) => catFilter === 'all' || t.category === catFilter
      ),
    [catFilter]
  );

  const activeTreaty: HistoricalTreatyRecord = useMemo(
    () =>
      visibleTreaties.find((t) => t.id === selectedId) ||
      visibleTreaties[0] ||
      HISTORICAL_TREATIES[0],
    [visibleTreaties, selectedId]
  );

  const relatedWar = useMemo(
    () =>
      activeTreaty.relatedWarId
        ? ALL_WARS.find((w) => w.id === activeTreaty.relatedWarId) || null
        : null,
    [activeTreaty]
  );

  const scrollToMap = () => {
    window.setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  // Init Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const renderer = L.canvas({ padding: 0.5 });
    rendererRef.current = renderer;

    const map = L.map(mapContainerRef.current, {
      center: [25, 25],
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

  // Base Layer Switcher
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

  // Draw Treaty Pins & Demarcation Lines
  useEffect(() => {
    const map = mapRef.current;
    const group = overlayGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // Background pins for all visible treaties
    visibleTreaties.forEach((tr) => {
      const isFocused = tr.id === activeTreaty.id;
      const pin = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: isFocused ? [36, 36] : [22, 22],
        iconAnchor: isFocused ? [18, 18] : [11, 11],
        html: `<div style="
          width:${isFocused ? 34 : 20}px;height:${isFocused ? 34 : 20}px;border-radius:9999px;
          background:${tr.colorHex};border:${isFocused ? 3 : 1.5}px solid #ffffff;
          box-shadow:0 3px 14px rgba(0,0,0,0.85);
          display:flex;align-items:center;justify-content:center;
          color:#090d16;font-weight:900;font-size:${isFocused ? 15 : 10}px;cursor:pointer;
        " title="${tr.name}">${isFocused ? '★' : '✦'}</div>`,
      });

      const marker = L.marker(
        [tr.signingLocation.lat, tr.signingLocation.lng],
        { icon: pin }
      ).addTo(group);

      marker.on('click', () => {
        setSelectedId(tr.id);
        onTreatyChange?.(tr.id);
      });

      marker.bindPopup(
        `<div style="min-width:215px;padding:3px 2px;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#fcd34d;">Địa Điểm Ký Kết Hòa Ước</div>
          <div style="font-size:13.5px;font-weight:800;color:#ffffff;margin-top:2px;">${tr.name}</div>
          <div style="font-size:11.5px;color:#38bdf8;margin-top:3px;">${tr.signedDateDisplay}</div>
          <div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;">📍 ${tr.signingLocation.name}</div>
        </div>`
      );
    });

    // Demarcation / Partition Lines of Active Treaty
    (activeTreaty.demarcationLines || []).forEach((dl) => {
      L.polyline(dl.coordinates, {
        color: '#090d16',
        weight: 7,
        opacity: 0.85,
      }).addTo(group);

      L.polyline(dl.coordinates, {
        color: dl.colorHex,
        weight: 4,
        dashArray: '10 6',
        className: 'tactical-route-animated',
        opacity: 1,
      })
        .bindTooltip(
          `<div style="font-weight:800;font-size:12px;color:#0f172a">${dl.label}</div>`
        )
        .addTo(group);
    });

    // Affected Geopolitical Nodes of Active Treaty
    activeTreaty.affectedPoints.forEach((pt, idx) => {
      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [26, 26],
        iconAnchor: [13, 13],
        html: `<div style="
          width:24px;height:24px;border-radius:7px;
          background:#0f172a;border:2px solid ${activeTreaty.colorHex};
          box-shadow:0 2px 10px rgba(0,0,0,0.85);
          display:flex;align-items:center;justify-content:center;
          color:#fde68a;font-weight:900;font-size:11px;cursor:pointer;
        ">${idx + 1}</div>`,
      });

      L.marker([pt.lat, pt.lng], { icon })
        .bindPopup(
          `<div style="min-width:200px;padding:3px 2px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#38bdf8;">Tọa Độ Địa Chính Trị #${
              idx + 1
            }</div>
            <div style="font-size:13px;font-weight:800;color:#ffffff;margin-top:2px;">${
              pt.name
            }</div>
            <div style="font-size:11.5px;color:#cbd5e1;margin-top:3px;line-height:1.45;">${
              pt.role
            }</div>
          </div>`
        )
        .addTo(group);
    });

    map.flyTo(activeTreaty.mapView.center, activeTreaty.mapView.zoom, {
      duration: 0.85,
    });
  }, [visibleTreaties, activeTreaty, onTreatyChange]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-sky-500/35 bg-gradient-to-br from-[#101c30] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <FileSignature className="w-3.5 h-3.5 shrink-0" />
              <span>Ngoại Giao, Luật Pháp Quốc Tế & Những Đường Kẻ Vẽ Lại Bản Đồ Thế Giới</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Bản Đồ Các Hòa Ước, Hiệp Ước & Đường Phân Chia Địa Chính Trị Lịch Sử
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Chiến tranh định đoạt chiến trường, nhưng bàn đàm phán mới định hình biên giới các quốc gia:
              từ <strong className="text-amber-300">Hòa ước Kadesh (1259 TCN)</strong> cổ nhất nhân loại,
              Kinh tuyến Tordesillas chia đôi châu Mỹ, Hòa ước Westphalia khai sinh chủ quyền hiện đại,{' '}
              <strong className="text-amber-300">Hội thề Đông Quan (1427), Hiệp định Genève (1954), Hiệp định Paris (1973)</strong>{' '}
              đến <strong className="text-emerald-300">Công ước Hà Nội của Liên Hợp Quốc (2025–2026)</strong>.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/85 border border-sky-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-sky-300">
                {HISTORICAL_TREATIES.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Hòa ước & Hiệp định lớn
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-amber-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-amber-300">
                3.285
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Năm lịch sử ngoại giao
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-rose-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-rose-300">
                4
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Dấu mốc ngoại giao Việt Nam
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-300">
                48
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Điều khoản cốt lõi trích lục
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              catFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            Tất cả ({HISTORICAL_TREATIES.length})
          </button>
          {(Object.keys(TREATY_CATEGORY_META) as TreatyCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer truncate ${
                catFilter === cat
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
              title={TREATY_CATEGORY_META[cat].label}
            >
              {TREATY_CATEGORY_META[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Treaty Map + Selector */}
      <div
        id="active-dossier-workspace"
        ref={mapSectionRef}
        className="scroll-mt-4 rounded-3xl border border-slate-800 bg-[#0c111e] overflow-hidden shadow-2xl"
      >
        <div className="p-4 sm:p-5 border-b border-slate-800/90 bg-slate-950/80 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                <Scale className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                <span>Bản Đồ Địa Điểm Ký Kết & Đường Phân Giới Hiệp Ước</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 truncate">
                Đang chọn: <strong className="text-amber-300">{activeTreaty.name}</strong> ({activeTreaty.signedDateDisplay})
              </p>
            </div>

            {/* Display Droplist (Left) + Map Provider Droplist (Right) */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <select
                value={catFilter}
                onChange={(e) =>
                  setCatFilter(e.target.value as TreatyCategory | 'all')
                }
                aria-label="Lọc nhóm hiệp ước hiển thị"
                className="rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 px-3 py-2 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="all">
                  Hiển thị Tất cả ({HISTORICAL_TREATIES.length} hiệp ước)
                </option>
                {(Object.keys(TREATY_CATEGORY_META) as TreatyCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      Hiển thị: {TREATY_CATEGORY_META[cat].label}
                    </option>
                  )
                )}
              </select>

              <div className="relative inline-flex items-center">
                <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-3 pointer-events-none" />
                <select
                  value={providerId}
                  onChange={(e) => setProviderId(e.target.value as MapProviderId)}
                  aria-label="Chọn nền bản đồ hiệp ước"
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
                  mapRef.current?.flyTo([25, 25], 2, { duration: 0.75 })
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Toàn cầu
              </button>
            </div>
          </div>

          {/* Symmetrical 4-Column Treaty Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {visibleTreaties.map((tr) => {
              const isSelected = tr.id === activeTreaty.id;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(tr.id);
                    onTreatyChange?.(tr.id);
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
                        style={{ backgroundColor: tr.colorHex }}
                      />
                      <span className={isSelected ? 'text-slate-900 font-bold' : 'text-amber-300'}>
                        {tr.yearNumeric < 0
                          ? `${Math.abs(tr.yearNumeric)} TCN`
                          : `Năm ${tr.yearNumeric}`}
                      </span>
                    </span>
                  </div>
                  <div className="text-xs font-extrabold leading-snug break-words">
                    {tr.name.split('—')[0].trim()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={mapContainerRef} className="w-full h-[320px] sm:h-[460px] lg:h-[500px] z-0" />
      </div>

      {/* Detailed Treaty Dossier */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#12192b] to-[#0a0f1a] p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                  TREATY_CATEGORY_META[activeTreaty.category].badgeClass
                }`}
              >
                {TREATY_CATEGORY_META[activeTreaty.category].label}
              </span>
              <span className="text-xs font-mono-num font-bold text-amber-300">
                📅 {activeTreaty.signedDateDisplay}
              </span>
              <span className="text-xs font-semibold text-sky-300">
                📍 {activeTreaty.signingLocation.name}
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
              {activeTreaty.name}
            </h3>
            <div className="text-xs sm:text-sm text-slate-400 italic">
              {activeTreaty.englishOrOriginalName}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <AudioGuideButton
              text={`${activeTreaty.name}. Ký kết: ${activeTreaty.signedDateDisplay}, tại ${activeTreaty.signingLocation.name}. Bối cảnh lịch sử: ${activeTreaty.historicalContext}. Các điều khoản cốt lõi: ${activeTreaty.keyClauses.join(' ')}. Tác động lãnh thổ và lịch sử: ${activeTreaty.territorialAndGeopoliticalShift} ${activeTreaty.longTermConsequences}`}
            />
            {relatedWar && (
              <button
                type="button"
                onClick={() => onSelectWar(relatedWar)}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Swords className="w-3.5 h-3.5" />
                Mở bản đồ chiến tranh liên quan →
              </button>
            )}
          </div>
        </div>

        {/* Signatories & Context */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              Các Bên Tham Gia Đàm Phán & Ký Kết
            </div>
            <ul className="space-y-1.5 text-slate-200">
              {activeTreaty.signatories.map((sig, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                  <span>{sig}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 font-semibold">
                Mở biên niên sử quốc gia:
              </span>
              {activeTreaty.signatoryCountryIsos.map((iso) => (
                <button
                  key={iso}
                  type="button"
                  onClick={() => onSelectCountryId(iso)}
                  className="px-2 py-0.5 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 text-[11px] font-bold text-amber-300 transition cursor-pointer inline-flex items-center gap-1"
                >
                  <Globe className="w-3 h-3" /> {iso}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-sky-300 flex items-center gap-1.5">
              <FileSignature className="w-4 h-4" />
              Bối Cảnh Chiến Trường & Ngoại Giao Trước Giờ Ký Kết
            </div>
            <p className="text-slate-200 leading-relaxed">
              {activeTreaty.historicalContext}
            </p>
          </div>
        </div>

        {/* Key Clauses */}
        <div className="rounded-2xl bg-slate-950/90 border border-amber-500/30 p-5 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Các Điều Khoản Pháp Lý & Thỏa Thuận Cốt Lõi
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {activeTreaty.keyClauses.map((clause, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 text-xs sm:text-[13px] text-slate-200 leading-relaxed space-y-1.5"
              >
                <div className="text-[11px] font-extrabold font-mono-num text-amber-300">
                  ĐIỀU KHOẢN TRỌNG TÂM #{idx + 1}
                </div>
                <p>{clause}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Territorial Redrawing & Long-term Consequences + Affected Map Points */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 grid grid-cols-1 gap-3">
            <div className="rounded-2xl bg-slate-950/85 border border-purple-500/30 p-4 space-y-1.5">
              <div className="text-xs font-extrabold uppercase text-purple-300 flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                Biến Đổi Bản Đồ Lãnh Thổ & Cán Cân Địa Chính Trị
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeTreaty.territorialAndGeopoliticalShift}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/30 p-4 space-y-1.5">
              <div className="text-xs font-extrabold uppercase text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Di Sản & Hệ Quả Lịch Sử Dài Hạn
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeTreaty.longTermConsequences}
              </p>
            </div>
          </div>

          <div className="xl:col-span-5 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              Tọa Độ Địa Chính Trị Trên Bản Đồ (Nhấn Để Phóng Tới)
            </div>
            <div className="space-y-2">
              {activeTreaty.affectedPoints.map((pt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    scrollToMap();
                    window.setTimeout(() => {
                      mapRef.current?.flyTo([pt.lat, pt.lng], 6, {
                        duration: 0.75,
                      });
                    }, 140);
                  }}
                  className="w-full text-left rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/60 p-3 transition cursor-pointer space-y-1"
                >
                  <div className="text-xs font-extrabold text-white flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded-md text-slate-950 text-[10px] font-extrabold flex items-center justify-center shrink-0"
                      style={{ backgroundColor: activeTreaty.colorHex }}
                    >
                      {idx + 1}
                    </span>
                    <span>{pt.name}</span>
                  </div>
                  <p className="text-[11.5px] text-slate-300 leading-relaxed">
                    {pt.role}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

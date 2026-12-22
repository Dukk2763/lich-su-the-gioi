import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { EraId, WarRecord } from '../types/history';
import { ALL_WARS, WAR_SCALE_META } from '../data/wars';
import { ARCHITECTURAL_WONDERS } from '../data/architecture';
import { RELIGION_TRADITIONS } from '../data/religions';
import { CULTURAL_MILESTONES } from '../data/culture';
import { HISTORICAL_ERAS } from '../data/eras';
import {
  MAP_PROVIDERS,
  MapProviderId,
  loadLocalWorldVectorData,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import {
  HISTORICAL_EMPIRES,
  HistoricalEmpireRecord,
} from '../data/historicalEmpires';
import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
} from '../data/worldCountriesHistory';
import {
  Globe,
  Swords,
  Landmark,
  Sparkles,
  BookOpen,
  SlidersHorizontal,
  Layers,
  WifiOff,
  Crown,
  X,
} from 'lucide-react';

interface GlobalAtlasViewProps {
  initialEmpireId?: string | null;
  onEmpireChange?: (empireId: string | null) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCountry?: (country: CountryHistoryRecord) => void;
  onNavigateTab: (tab: 'architecture' | 'religion' | 'culture') => void;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'osm',
  'esri-natgeo',
  'esri-satellite',
  'vector-atlas',
];

export const GlobalAtlasView: React.FC<GlobalAtlasViewProps> = ({
  initialEmpireId = null,
  onEmpireChange,
  onSelectWar,
  onSelectCountry,
  onNavigateTab,
}) => {
  const mapSectionRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const vectorBaseGroupRef = useRef<L.LayerGroup | null>(null);
  const empireGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [fallbackNotice, setFallbackNotice] = useState(false);
  const [selectedEmpireId, setSelectedEmpireId] = useState<string | null>(
    initialEmpireId
  );

  const scrollToAtlasMap = () => {
    window.setTimeout(() => {
      mapSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  useEffect(() => {
    setSelectedEmpireId(initialEmpireId);
    if (initialEmpireId) {
      scrollToAtlasMap();
    }
  }, [initialEmpireId]);

  const updateSelectedEmpire = (nextId: string | null) => {
    setSelectedEmpireId(nextId);
    onEmpireChange?.(nextId);
    if (nextId) {
      scrollToAtlasMap();
    }
  };

  const [showWars, setShowWars] = useState(true);
  const [showBattles, setShowBattles] = useState(true);
  const [showArchitecture, setShowArchitecture] = useState(true);
  const [showReligion, setShowReligion] = useState(true);
  const [showCulture, setShowCulture] = useState(false);
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [maxYearCap, setMaxYearCap] = useState<number>(2026);

  const YEAR_STEPS = [
    { label: '10.000 TCN', year: -10000 },
    { label: '1.200 TCN', year: -1200 },
    { label: '1 SCN', year: 1 },
    { label: '500', year: 500 },
    { label: '1300', year: 1300 },
    { label: '1650', year: 1650 },
    { label: '1900', year: 1900 },
    { label: '1945', year: 1945 },
    { label: '2000', year: 2000 },
    { label: '12/2026', year: 2026 },
  ];

  const visibleWars = useMemo(
    () =>
      ALL_WARS.filter(
        (w) =>
          (eraFilter === 'all' || w.eraId === eraFilter) && w.startYear <= maxYearCap
      ),
    [eraFilter, maxYearCap]
  );

  const visibleArch = useMemo(
    () =>
      ARCHITECTURAL_WONDERS.filter(
        (a) =>
          (eraFilter === 'all' || a.eraId === eraFilter) && a.yearNumeric <= maxYearCap
      ),
    [eraFilter, maxYearCap]
  );

  const visibleReligions = useMemo(
    () =>
      RELIGION_TRADITIONS.filter(
        (r) =>
          (eraFilter === 'all' || r.eraId === eraFilter) && r.yearNumeric <= maxYearCap
      ),
    [eraFilter, maxYearCap]
  );

  const visibleCulture = useMemo(
    () =>
      CULTURAL_MILESTONES.filter(
        (c) =>
          (eraFilter === 'all' || c.eraId === eraFilter) && c.yearNumeric <= maxYearCap
      ),
    [eraFilter, maxYearCap]
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const canvasRenderer = L.canvas({ padding: 0.5 });
    const map = L.map(mapContainerRef.current, {
      center: [26.0, 28.0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      worldCopyJump: true,
      renderer: canvasRenderer,
    });

    const vectorBaseGroup = L.layerGroup().addTo(map);
    const empireGroup = L.layerGroup().addTo(map);
    const group = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    canvasRendererRef.current = canvasRenderer;
    vectorBaseGroupRef.current = vectorBaseGroup;
    empireGroupRef.current = empireGroup;
    markersGroupRef.current = group;

    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(mapContainerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      canvasRendererRef.current = null;
      vectorBaseGroupRef.current = null;
      empireGroupRef.current = null;
      tileLayerRef.current = null;
      markersGroupRef.current = null;
    };
  }, []);

  const selectedEmpire: HistoricalEmpireRecord | null = useMemo(
    () => HISTORICAL_EMPIRES.find((e) => e.id === selectedEmpireId) || null,
    [selectedEmpireId]
  );

  // Render Coastline-Accurate Empire Borders Overlay when selectedEmpire changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const empGroup = empireGroupRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !empGroup || !renderer) return;

    let cancelled = false;
    empGroup.clearLayers();

    if (!selectedEmpire) {
      return;
    }

    map.flyTo(selectedEmpire.mapView.center, selectedEmpire.mapView.zoom, {
      duration: 0.9,
    });

    loadLocalWorldVectorData().then(({ countries }) => {
      if (cancelled || !countries) return;
      const isoSet = new Set(selectedEmpire.territoryIsoCodes);
      const matchedFeatures = countries.features.filter((f) =>
        isoSet.has((f.properties as { iso?: string })?.iso || '')
      );

      if (matchedFeatures.length > 0) {
        L.geoJSON(
          {
            type: 'FeatureCollection',
            features: matchedFeatures,
          } as GeoJSON.FeatureCollection,
          {
            style: {
              renderer,
              color: selectedEmpire.colorHex,
              weight: 2.6,
              opacity: 0.95,
              fillColor: selectedEmpire.colorHex,
              fillOpacity: 0.3,
            },
            onEachFeature: (feat, layer) => {
              const pName =
                (feat.properties as { name?: string })?.name || 'Lãnh thổ';
              layer.bindTooltip(
                `<div style="font-weight:800;font-size:12px;color:#0f172a">${selectedEmpire.name}</div>
                 <div style="font-size:11px;color:#334155">Vùng cương vực: ${pName} • Đỉnh cao: ${selectedEmpire.peakAreaDisplay}</div>`
              );
            },
          }
        ).addTo(empGroup);
      }

      // Imperial Capital Crown Star Marker
      const capIcon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        html: `<div style="
          width:36px;height:36px;border-radius:9999px;
          background:#f59e0b;border:3px solid #ffffff;
          box-shadow:0 0 18px ${selectedEmpire.colorHex}, 0 3px 10px rgba(0,0,0,0.85);
          display:flex;align-items:center;justify-content:center;
          color:#090d16;font-weight:900;font-size:17px;
        ">★</div>`,
      });

      L.marker([selectedEmpire.capital.lat, selectedEmpire.capital.lng], {
        icon: capIcon,
      })
        .bindPopup(
          `<div style="padding:4px 2px;min-width:200px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#f59e0b;">Hoàng Đô / Kinh Đô Đế Chế</div>
            <div style="font-size:14px;font-weight:800;color:#ffffff;margin-top:2px;">${selectedEmpire.capital.name}</div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:3px;">${selectedEmpire.name} (${selectedEmpire.periodDisplay})</div>
          </div>`
        )
        .addTo(empGroup);

      // Key Imperial Strongholds
      selectedEmpire.keyCities.forEach((city) => {
        const cityIcon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: `<div style="
            width:22px;height:22px;border-radius:9999px;
            background:#0f172a;border:2px solid ${selectedEmpire.colorHex};
            box-shadow:0 2px 8px rgba(0,0,0,0.8);
            display:flex;align-items:center;justify-content:center;
            color:#f8fafc;font-weight:800;font-size:11px;
          ">◆</div>`,
        });

        L.marker([city.lat, city.lng], { icon: cityIcon })
          .bindPopup(
            `<div style="padding:4px 2px;min-width:190px;">
              <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#38bdf8;">Trọng Trấn Chiến Lược</div>
              <div style="font-size:13px;font-weight:800;color:#ffffff;margin-top:2px;">${city.name}</div>
              <div style="font-size:12px;color:#cbd5e1;margin-top:3px;">${city.role}</div>
            </div>`
          )
          .addTo(empGroup);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [selectedEmpire]);

  // Switch Base Map Provider (with automatic Built-in Vector Atlas fallback)
  useEffect(() => {
    const map = mapInstanceRef.current;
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
      let loadedCount = 0;
      let errorCount = 0;
      const tl = L.tileLayer(meta.url, {
        attribution: meta.attribution,
        maxZoom: meta.maxZoom,
      });

      tl.on('tileload', () => {
        loadedCount++;
        setFallbackNotice(false);
      });

      tl.on('tileerror', () => {
        errorCount++;
        if (loadedCount === 0 && errorCount >= 2) {
          setFallbackNotice(true);
          setProviderId('vector-atlas');
        }
      });

      tl.addTo(map);
      tl.bringToBack();
      tileLayerRef.current = tl;
    }
  }, [providerId]);

  useEffect(() => {
    const group = markersGroupRef.current;
    if (!group) return;
    group.clearLayers();

    // 1. Wars & Campaign Lines
    if (showWars) {
      visibleWars.forEach((war) => {
        const scaleColor = WAR_SCALE_META[war.scale].hex;

        war.mapConfig.movements.forEach((mv) => {
          L.polyline([mv.from, mv.to], {
            color: scaleColor,
            weight: 2.0,
            dashArray: '5 5',
            opacity: 0.7,
          }).addTo(group);
        });

        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [26, 26],
          iconAnchor: [13, 13],
          html: `
            <div style="
              width:24px;height:24px;border-radius:9999px;
              background:${scaleColor};
              border:2px solid #ffffff;
              box-shadow:0 2px 10px rgba(0,0,0,0.7);
              display:flex;align-items:center;justify-content:center;
              color:#090d16;font-weight:900;font-size:12px;cursor:pointer;
            " title="${war.name}">⚔</div>
          `,
        });

        const marker = L.marker(war.mapConfig.center, { icon }).addTo(group);

        const popupEl = document.createElement('div');
        popupEl.style.minWidth = '240px';
        popupEl.innerHTML = `
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${scaleColor};margin-bottom:2px;">
            ${WAR_SCALE_META[war.scale].label} • ${war.dateDisplay}
          </div>
          <div style="font-size:14px;font-weight:800;color:#ffffff;margin-bottom:5px;">
            ${war.name}
          </div>
          <div style="font-size:11.5px;color:#cbd5e1;margin-bottom:4px;">
            <strong>Quân huy động:</strong> ${war.stats.totalTroopsMobilized}
          </div>
          <div style="font-size:11.5px;color:#fda4af;margin-bottom:8px;">
            <strong>Thiệt mạng:</strong> ${war.stats.totalDeathsEstimate}
          </div>
          <button id="open-war-${war.id}" style="
            width:100%;padding:6px 10px;border-radius:8px;
            background:#f59e0b;color:#090d16;font-weight:800;font-size:11.5px;
            border:none;cursor:pointer;
          ">
            Mở Bản Đồ Chiến Thuật & Số Liệu Chi Tiết →
          </button>
        `;

        popupEl.addEventListener('click', (e) => {
          const target = e.target as HTMLElement;
          if (target && target.id === `open-war-${war.id}`) {
            onSelectWar(war);
          }
        });

        marker.bindPopup(popupEl);

        if (showBattles) {
          war.keyBattles.forEach((b) => {
            const bMarker = L.circleMarker([b.lat, b.lng], {
              radius: 5,
              color: '#ffffff',
              weight: 1.2,
              fillColor: '#dc2626',
              fillOpacity: 0.95,
            }).addTo(group);

            const bEl = document.createElement('div');
            bEl.style.minWidth = '220px';
            bEl.innerHTML = `
              <div style="font-size:10px;color:#fca5a5;font-weight:700;text-transform:uppercase;">
                Trận đánh thuộc: ${war.name}
              </div>
              <div style="font-size:13px;font-weight:800;color:#fff;margin:3px 0;">
                ${b.name} (${b.date})
              </div>
              <div style="font-size:11.5px;color:#93c5fd;margin-bottom:3px;">${b.combatants}</div>
              <div style="font-size:11.5px;color:#fda4af;margin-bottom:6px;">${b.casualties}</div>
              <button class="open-parent-war" style="
                padding:4px 8px;border-radius:6px;background:#334155;color:#fde68a;
                font-size:11px;font-weight:700;border:1px solid #475569;cursor:pointer;
              ">Xem toàn bộ cuộc chiến</button>
            `;
            bEl.querySelector('.open-parent-war')?.addEventListener('click', () => {
              onSelectWar(war);
            });
            bMarker.bindPopup(bEl);
          });
        }
      });
    }

    // 2. Architectural Wonders
    if (showArchitecture) {
      visibleArch.forEach((arch) => {
        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: `
            <div style="
              width:22px;height:22px;border-radius:6px;
              background:#0284c7;border:1.5px solid #ffffff;
              box-shadow:0 2px 8px rgba(0,0,0,0.65);
              display:flex;align-items:center;justify-content:center;
              font-size:12px;cursor:pointer;
            " title="${arch.name}">🏛</div>
          `,
        });

        const m = L.marker([arch.location.lat, arch.location.lng], { icon }).addTo(group);
        const el = document.createElement('div');
        el.style.minWidth = '220px';
        el.innerHTML = `
          <div style="font-size:10px;color:#38bdf8;font-weight:700;text-transform:uppercase;">
            Tuyệt tác Kiến trúc • ${arch.dateDisplay}
          </div>
          <div style="font-size:13.5px;font-weight:800;color:#fff;margin:3px 0;">
            ${arch.name}
          </div>
          <div style="font-size:11.5px;color:#cbd5e1;margin-bottom:6px;">
            <strong>Quy mô:</strong> ${arch.specs.height}
          </div>
          <button class="goto-arch" style="
            padding:4px 9px;border-radius:6px;background:#0284c7;color:#fff;
            font-size:11px;font-weight:700;border:none;cursor:pointer;
          ">Mở Chuyên mục Kiến trúc →</button>
        `;
        el.querySelector('.goto-arch')?.addEventListener('click', () =>
          onNavigateTab('architecture')
        );
        m.bindPopup(el);
      });
    }

    // 3. Religions Birthplaces
    if (showReligion) {
      visibleReligions.forEach((rel) => {
        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
          html: `
            <div style="
              width:22px;height:22px;border-radius:9999px;
              background:#9333ea;border:1.5px solid #ffffff;
              box-shadow:0 2px 8px rgba(0,0,0,0.65);
              display:flex;align-items:center;justify-content:center;
              font-size:12px;cursor:pointer;
            " title="${rel.name}">☸</div>
          `,
        });

        const m = L.marker([rel.origin.lat, rel.origin.lng], { icon }).addTo(group);
        const el = document.createElement('div');
        el.style.minWidth = '220px';
        el.innerHTML = `
          <div style="font-size:10px;color:#c084fc;font-weight:700;text-transform:uppercase;">
            Tín ngưỡng & Tôn giáo • ${rel.foundedDisplay}
          </div>
          <div style="font-size:13.5px;font-weight:800;color:#fff;margin:3px 0;">
            ${rel.name}
          </div>
          <div style="font-size:11.5px;color:#cbd5e1;margin-bottom:6px;">
            <strong>Tín đồ 2026:</strong> ${rel.adherents2026}
          </div>
          <button class="goto-rel" style="
            padding:4px 9px;border-radius:6px;background:#9333ea;color:#fff;
            font-size:11px;font-weight:700;border:none;cursor:pointer;
          ">Mở Chuyên mục Tôn giáo →</button>
        `;
        el.querySelector('.goto-rel')?.addEventListener('click', () =>
          onNavigateTab('religion')
        );
        m.bindPopup(el);
      });
    }

    // 4. Cultural Centers
    if (showCulture) {
      visibleCulture.forEach((cul) => {
        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
          html: `
            <div style="
              width:20px;height:20px;border-radius:6px;
              background:#059669;border:1.5px solid #ffffff;
              display:flex;align-items:center;justify-content:center;
              font-size:11px;cursor:pointer;
            " title="${cul.title}">📜</div>
          `,
        });
        const m = L.marker([cul.originLocation.lat, cul.originLocation.lng], {
          icon,
        }).addTo(group);
        const el = document.createElement('div');
        el.style.minWidth = '210px';
        el.innerHTML = `
          <div style="font-size:10px;color:#34d399;font-weight:700;text-transform:uppercase;">
            Bước ngoặt Văn hóa • ${cul.dateDisplay}
          </div>
          <div style="font-size:13px;font-weight:800;color:#fff;margin:3px 0;">
            ${cul.title}
          </div>
          <button class="goto-cul" style="
            margin-top:4px;padding:4px 9px;border-radius:6px;background:#059669;color:#fff;
            font-size:11px;font-weight:700;border:none;cursor:pointer;
          ">Xem Chi tiết Văn hóa →</button>
        `;
        el.querySelector('.goto-cul')?.addEventListener('click', () =>
          onNavigateTab('culture')
        );
        m.bindPopup(el);
      });
    }
  }, [
    visibleWars,
    visibleArch,
    visibleReligions,
    visibleCulture,
    showWars,
    showBattles,
    showArchitecture,
    showReligion,
    showCulture,
  ]);

  return (
    <div className="space-y-6">
      {/* Header & Layer Toggles */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Bản đồ Địa sử học Toàn cầu</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100">
              Atlas Chiến Sự, 12 Đại Đế Chế, Kiến Trúc & Tôn Giáo
            </h2>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            {/* Era Display Droplist (Left) */}
            <select
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
              aria-label="Chọn kỷ nguyên hiển thị"
              className="rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-400/60 px-3.5 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="all">Hiển thị Tất cả 8 Kỷ nguyên</option>
              {HISTORICAL_ERAS.map((era) => (
                <option key={era.id} value={era.id}>
                  {era.order}. {era.shortName} ({era.periodDisplay})
                </option>
              ))}
            </select>

            {/* Map Provider Droplist (Right of Display Droplist) */}
            <div className="relative inline-flex items-center">
              <Layers className="w-4 h-4 text-amber-400 absolute left-3 pointer-events-none" />
              <select
                value={providerId}
                onChange={(e) => {
                  setFallbackNotice(false);
                  setProviderId(e.target.value as MapProviderId);
                }}
                aria-label="Chọn nền bản đồ"
                className="rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-400/60 pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer"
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

        {/* Layer Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowWars((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showWars
                ? 'bg-rose-600/20 border-rose-500 text-rose-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />⚔ Tâm chấn Chiến tranh ({visibleWars.length})
          </button>

          <button
            type="button"
            onClick={() => setShowBattles((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showBattles && showWars
                ? 'bg-orange-500/20 border-orange-400 text-orange-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            ● Tọa độ Trận đánh lẻ (
            {visibleWars.reduce((acc, w) => acc + w.keyBattles.length, 0)})
          </button>

          <button
            type="button"
            onClick={() => setShowArchitecture((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showArchitecture
                ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />🏛 Tuyệt tác Kiến trúc ({visibleArch.length})
          </button>

          <button
            type="button"
            onClick={() => setShowReligion((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showReligion
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />☸ Thánh địa Khởi nguồn Tôn giáo (
            {visibleReligions.length})
          </button>

          <button
            type="button"
            onClick={() => setShowCulture((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              showCulture
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />📜 Trung tâm Văn hóa ({visibleCulture.length})
          </button>
        </div>

        {/* 12 Historical Super-Empires Territory Overlay Selector */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-950/35 via-slate-950/90 to-purple-950/25 border border-amber-500/35 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm font-extrabold text-amber-300 flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-400" />
              Lớp Phủ Bản Đồ Cương Vực 12 Đại Đế Chế Lịch Sử Thời Cực Thịnh:
            </div>
            {selectedEmpire && (
              <button
                type="button"
                onClick={() => {
                  updateSelectedEmpire(null);
                  mapInstanceRef.current?.flyTo([26.0, 28.0], 2, {
                    duration: 0.8,
                  });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600/25 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-xs font-bold transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Tắt lớp phủ đế chế
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {HISTORICAL_EMPIRES.map((emp) => {
              const active = selectedEmpireId === emp.id;
              return (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() =>
                    updateSelectedEmpire(
                      selectedEmpireId === emp.id ? null : emp.id
                    )
                  }
                  className={`text-left rounded-xl px-3 py-2 border transition cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-lg'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-white/40"
                      style={{ backgroundColor: emp.colorHex }}
                    />
                    <span className="text-xs font-bold truncate">
                      {emp.name.split('(')[0].trim()}
                    </span>
                  </span>
                  <span
                    className={`text-[10px] font-mono-num shrink-0 px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                        : 'bg-slate-950 text-amber-300'
                    }`}
                  >
                    {emp.peakAreaDisplay.replace('~', '').split(' ')[0]}{' '}
                    {emp.peakAreaDisplay.includes('triệu') ? 'tr.km²' : 'km²'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Empire Dossier Card */}
          {selectedEmpire && (
            <div className="mt-2 rounded-2xl bg-slate-950/95 border border-amber-400/45 p-4 space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-slate-950"
                      style={{ backgroundColor: selectedEmpire.colorHex }}
                    >
                      {selectedEmpire.periodDisplay}
                    </span>
                    <span className="text-xs font-mono-num text-amber-300 font-bold">
                      Đỉnh cao: {selectedEmpire.peakYearDisplay}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                    {selectedEmpire.name}{' '}
                    <span className="text-sm font-normal text-slate-400 italic">
                      ({selectedEmpire.nativeName})
                    </span>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onSelectCountry &&
                    COUNTRY_BY_ID[selectedEmpire.coreCountryIso] && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectCountry(
                            COUNTRY_BY_ID[selectedEmpire.coreCountryIso]
                          )
                        }
                        className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                      >
                        Mở biên niên sử {COUNTRY_BY_ID[selectedEmpire.coreCountryIso].name} →
                      </button>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                  <div className="text-slate-400">Diện tích cực thịnh</div>
                  <div className="text-sm font-extrabold text-amber-300 font-mono-num mt-0.5">
                    {selectedEmpire.peakAreaDisplay}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {selectedEmpire.worldLandShare}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                  <div className="text-slate-400">Dân số ước tính & Kinh đô</div>
                  <div className="text-sm font-extrabold text-sky-300 mt-0.5">
                    {selectedEmpire.peakPopulation}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    ★ Kinh đô: {selectedEmpire.capital.name}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                  <div className="text-slate-400">Quân chủ / Hoàng đế tiêu biểu</div>
                  <div className="text-xs font-bold text-white mt-0.5 leading-relaxed">
                    {selectedEmpire.supremeRulers.join(' • ')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
                  <strong className="text-amber-300">Quân sự & Thể chế Quản trị: </strong>
                  {selectedEmpire.governanceAndMilitary}
                </div>
                <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
                  <strong className="text-emerald-300">Di sản & Chuyển giao Lịch sử: </strong>
                  {selectedEmpire.fallAndLegacy}
                </div>
              </div>

              {selectedEmpire.relatedWarIds.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-rose-300 mr-1">
                    Chiến dịch liên quan:
                  </span>
                  {selectedEmpire.relatedWarIds.map((wid) => {
                    const w = ALL_WARS.find((item) => item.id === wid);
                    if (!w) return null;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onSelectWar(w)}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-semibold transition cursor-pointer"
                      >
                        ⚔ {w.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Time Progression Quick Milestones */}
        <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-amber-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Lọc theo Cột mốc Thời gian Tích lũy (Từ Thời Đồ Đá đến mốc đã chọn):
            </span>
            <span className="font-mono-num font-bold text-white bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 rounded-md">
              Đến mốc:{' '}
              {maxYearCap < 0
                ? `${Math.abs(maxYearCap).toLocaleString('vi-VN')} TCN`
                : maxYearCap === 2026
                ? 'Tháng 12/2026 (Hiện tại)'
                : `Năm ${maxYearCap}`}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {YEAR_STEPS.map((st) => (
              <button
                key={st.year}
                type="button"
                onClick={() => setMaxYearCap(st.year)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono-num transition border ${
                  maxYearCap === st.year
                    ? 'bg-amber-500 text-slate-950 font-extrabold border-amber-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                ≤ {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Global Leaflet Viewport */}
      <div
        ref={mapSectionRef}
        className="scroll-mt-4 rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl relative bg-[#0b192c]"
      >
        {fallbackNotice && providerId === 'vector-atlas' && (
          <div className="px-4 py-2.5 bg-sky-950/90 border-b border-sky-500/30 text-xs text-sky-200 flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Khung xem nội bộ đang chặn tải ảnh tile ngoài nên đã tự động kích hoạt{' '}
              <strong>Bản đồ Vector Thế giới Tích hợp sẵn (50m)</strong> với tên quốc gia tiếng Việt.
              Mở <code className="text-amber-300">http://127.0.0.1:5173</code> bằng Chrome/Edge để
              xem thêm Vệ tinh, NatGeo & OpenStreetMap.
            </span>
          </div>
        )}

        <div ref={mapContainerRef} className="w-full h-[340px] sm:h-[520px] lg:h-[620px] z-0" />

        {/* Scale Color Legend */}
        <div className="absolute bottom-4 left-4 z-[400] rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700/80 p-3 text-xs text-slate-200 shadow-xl pointer-events-none">
          <div className="font-bold text-amber-300 uppercase tracking-wider text-[10px] mb-1.5">
            Phân loại Quy mô Chiến tranh trên Atlas
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              <span>Nhỏ / Chớp nhoáng</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span>Chiến tranh Khu vực</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-orange-500 inline-block" />
              <span>Đại chiến Lục địa / Lớn</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span>Thế chiến / Liên lục địa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

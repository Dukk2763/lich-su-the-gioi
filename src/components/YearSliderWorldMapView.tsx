import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { ALL_WARS } from '../data/wars';
import {
  HISTORICAL_EMPIRES,
  HistoricalEmpireRecord,
} from '../data/historicalEmpires';
import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
} from '../data/worldCountriesHistory';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import { ARCHITECTURAL_WONDERS } from '../data/architecture';
import { HISTORICAL_TREATIES } from '../data/historicalTreaties';
import {
  MAP_PROVIDERS,
  MapProviderId,
  loadLocalWorldVectorData,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import {
  formatYearVi,
  parsePeriodRangeVi,
  resolveMonarchPersonalSpan,
} from '../utils/yearParser';
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import {
  Clock,
  Crown,
  Flame,
  Globe,
  Layers,
  Lightbulb,
  Pause,
  Play,
  Swords,
} from 'lucide-react';

interface YearSliderWorldMapViewProps {
  initialYear?: number;
  onYearChange?: (year: number) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCountryId: (countryIso: string) => void;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'esri-natgeo',
  'esri-satellite',
  'osm',
  'vector-atlas',
];

const FEATURED_POLITY_CENTERS: string[] = [
  'VNM',
  'CHN',
  'JPN',
  'KOR',
  'THA',
  'KHM',
  'IND',
  'IRN',
  'IRQ',
  'TUR',
  'SAU',
  'EGY',
  'ETH',
  'GRC',
  'ITA',
  'FRA',
  'GBR',
  'ESP',
  'DEU',
  'AUT',
  'POL',
  'RUS',
  'MEX',
  'PER',
  'USA',
];

const TURNING_POINT_PRESETS: Array<{ year: number; label: string }> = [
  { year: -2560, label: '2560 TCN • Đại Kim Tự Tháp' },
  { year: -480, label: '480 TCN • Hy Lạp – Ba Tư' },
  { year: -221, label: '221 TCN • Tần Thống Nhất' },
  { year: 117, label: '117 • Đỉnh Cao La Mã & Hán' },
  { year: 751, label: '751 • Đại Đường & Abbasid' },
  { year: 938, label: '938 • Ngô Quyền Bạch Đằng' },
  { year: 1077, label: '1077 • Như Nguyệt Đại Việt' },
  { year: 1288, label: '1288 • Đại Việt Phá Nguyên' },
  { year: 1427, label: '1427 • Chi Lăng – Xương Giang' },
  { year: 1453, label: '1453 • Constantinople' },
  { year: 1789, label: '1789 • Quang Trung & CM Pháp' },
  { year: 1812, label: '1812 • Đế Chế Napoleon' },
  { year: 1942, label: '1942 • Đỉnh Điểm Thế Chiến II' },
  { year: 2026, label: '12/2026 • Thế Giới Đương Đại' },
];

interface ActiveCountryPolitySnapshot {
  country: CountryHistoryRecord;
  polityOrDynasty: string;
  rulerName: string | null;
  rulerTitle: string | null;
  rulerReign: string | null;
}

function getCountrySnapshotAtYear(
  country: CountryHistoryRecord,
  year: number
): ActiveCountryPolitySnapshot | null {
  let matchedPolity = '';
  let bestRuler: {
    name: string;
    title: string;
    reign: string;
    spanWidth: number;
  } | null = null;

  for (const ms of country.timeline) {
    const msRng = parsePeriodRangeVi(ms.period);
    if (msRng && year >= msRng[0] && year <= msRng[1]) {
      matchedPolity = ms.eraOrDynastyName;
    }

    if (ms.dynasties && ms.dynasties.length > 0) {
      for (const dyn of ms.dynasties) {
        const dRng = parsePeriodRangeVi(dyn.period);
        if (dRng && year >= dRng[0] && year <= dRng[1]) {
          matchedPolity = dyn.dynastyName.replace(/\s*\(Đầy Đủ[^)]*\)/gi, '');
        }
        for (const m of dyn.monarchs) {
          const sp = resolveMonarchPersonalSpan(m.reign, m.name, m.achievement);
          if (sp && !sp.isMacroPeriod && year >= sp.start && year <= sp.end) {
            const w = sp.end - sp.start;
            if (!bestRuler || w <= bestRuler.spanWidth) {
              bestRuler = {
                name: m.name,
                title: m.title,
                reign: m.reign,
                spanWidth: w,
              };
              if (!matchedPolity) {
                matchedPolity = dyn.dynastyName;
              }
            }
          }
        }
      }
    } else {
      for (const r of ms.rulers || []) {
        const sp = resolveMonarchPersonalSpan(r.reign, r.name, r.achievement);
        if (sp && !sp.isMacroPeriod && year >= sp.start && year <= sp.end) {
          const w = sp.end - sp.start;
          if (!bestRuler || w <= bestRuler.spanWidth) {
            bestRuler = {
              name: r.name,
              title: r.title,
              reign: r.reign,
              spanWidth: w,
            };
          }
        }
      }
    }
  }

  if (!matchedPolity && !bestRuler) return null;

  return {
    country,
    polityOrDynasty: matchedPolity || `Lịch sử ${country.name}`,
    rulerName: bestRuler?.name || null,
    rulerTitle: bestRuler?.title || null,
    rulerReign: bestRuler?.reign || null,
  };
}

export const YearSliderWorldMapView: React.FC<YearSliderWorldMapViewProps> = ({
  initialYear = 1288,
  onYearChange,
  onSelectWar,
  onSelectCountryId,
}) => {
  const [year, setYear] = useState<number>(initialYear);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<1 | 2 | 5>(1);
  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [showEmpiresLayer, setShowEmpiresLayer] = useState<boolean>(true);
  const [showWarsLayer, setShowWarsLayer] = useState<boolean>(true);
  const [showRulersLayer, setShowRulersLayer] = useState<boolean>(true);
  const [worldGeoCountries, setWorldGeoCountries] =
    useState<GeoJSON.FeatureCollection | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const vectorBaseGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const empirePolygonsGroupRef = useRef<L.LayerGroup | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (typeof initialYear === 'number' && !Number.isNaN(initialYear)) {
      setYear(Math.max(-3000, Math.min(2026, initialYear)));
    }
  }, [initialYear]);

  const updateYear = (nextYr: number) => {
    const clamped = Math.max(-3000, Math.min(2026, Math.round(nextYr)));
    setYear(clamped);
    onYearChange?.(clamped);
  };

  // Load local 50m GeoJSON once for instant empire territory shading at 60fps
  useEffect(() => {
    let cancelled = false;
    loadLocalWorldVectorData().then(({ countries }) => {
      if (!cancelled && countries) {
        setWorldGeoCountries(countries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Pre-parse Empire spans once
  const empiresWithSpans = useMemo(() => {
    return HISTORICAL_EMPIRES.map((emp) => ({
      empire: emp,
      range: parsePeriodRangeVi(emp.periodDisplay) || [0, 0],
    }));
  }, []);

  // Active Empires in `year`
  const activeEmpires: HistoricalEmpireRecord[] = useMemo(() => {
    return empiresWithSpans
      .filter(({ range }) => year >= range[0] && year <= range[1])
      .map((x) => x.empire);
  }, [empiresWithSpans, year]);

  // Active Wars in `year` (exact active wars + near-year context within ±5 years if ancient)
  const { exactWars, nearbyWars } = useMemo(() => {
    const exact: WarRecord[] = [];
    const near: WarRecord[] = [];
    const tol = year < 500 ? 12 : year < 1800 ? 4 : 1;

    for (const w of ALL_WARS) {
      if (year >= w.startYear && year <= w.endYear) {
        exact.push(w);
      } else if (year >= w.startYear - tol && year <= w.endYear + tol) {
        near.push(w);
      }
    }
    return { exactWars: exact, nearbyWars: near };
  }, [year]);

  // Active Polities & Reigning Monarchs/Leaders across 25 major centers
  const activePolitySnapshots = useMemo(() => {
    const list: ActiveCountryPolitySnapshot[] = [];
    for (const iso of FEATURED_POLITY_CENTERS) {
      const c = COUNTRY_BY_ID[iso];
      if (!c) continue;
      const snap = getCountrySnapshotAtYear(c, year);
      if (snap) list.push(snap);
    }
    return list;
  }, [year]);

  // Contemporary Wonders, Treaties & Achievements within window around `year`
  const contemporaryMilestones = useMemo(() => {
    const windowRadius = year < 0 ? 120 : year < 1500 ? 35 : 12;
    const items: Array<{ kind: string; title: string; date: string }> = [];

    for (const tr of HISTORICAL_TREATIES) {
      if (Math.abs(tr.yearNumeric - year) <= windowRadius) {
        items.push({
          kind: 'Hòa ước',
          title: tr.name,
          date: tr.signedDateDisplay,
        });
      }
    }
    for (const ach of HUMAN_ACHIEVEMENTS) {
      if (Math.abs(ach.yearNumeric - year) <= windowRadius) {
        items.push({
          kind: 'Thành tựu',
          title: ach.title,
          date: ach.dateDisplay,
        });
      }
    }
    for (const ar of ARCHITECTURAL_WONDERS) {
      if (Math.abs(ar.yearNumeric - year) <= windowRadius) {
        items.push({
          kind: 'Kiến trúc',
          title: ar.name,
          date: ar.dateDisplay,
        });
      }
    }
    return items.slice(0, 8);
  }, [year]);

  // Auto-Play Time-Lapse Timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setYear((prev) => {
        if (prev >= 2026) {
          setIsPlaying(false);
          return 2026;
        }
        // Smart historical step: faster in deep antiquity, 1-2 years/tick in modern era
        const baseStep =
          prev < -1000
            ? 25
            : prev < 500
            ? 10
            : prev < 1700
            ? 5
            : prev < 1900
            ? 2
            : 1;
        const next = Math.min(2026, prev + baseStep * playSpeed);
        onYearChange?.(next);
        return next;
      });
    }, 280);
    return () => window.clearInterval(timer);
  }, [isPlaying, playSpeed, onYearChange]);

  // Initialize Leaflet World Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const canvasRenderer = L.canvas({ padding: 0.5 });
    const map = L.map(mapContainerRef.current, {
      center: [24, 30],
      zoom: 2,
      minZoom: 2,
      zoomControl: true,
      scrollWheelZoom: true,
      renderer: canvasRenderer,
    });

    vectorBaseGroupRef.current = L.layerGroup().addTo(map);
    empirePolygonsGroupRef.current = L.layerGroup().addTo(map);
    markersGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    canvasRendererRef.current = canvasRenderer;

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

  // Render Dynamic Empire Territories for `year`
  useEffect(() => {
    const empGroup = empirePolygonsGroupRef.current;
    const renderer = canvasRendererRef.current;
    if (!empGroup || !renderer) return;
    empGroup.clearLayers();

    if (!showEmpiresLayer || !worldGeoCountries || activeEmpires.length === 0) {
      return;
    }

    for (const emp of activeEmpires) {
      const isoSet = new Set(emp.territoryIsoCodes);
      const features = worldGeoCountries.features.filter((f) =>
        isoSet.has((f.properties as { iso?: string })?.iso || '')
      );
      if (features.length > 0) {
        L.geoJSON(
          { type: 'FeatureCollection', features } as GeoJSON.FeatureCollection,
          {
            style: {
              renderer,
              color: emp.colorHex,
              weight: 2.2,
              opacity: 0.9,
              fillColor: emp.colorHex,
              fillOpacity: 0.25,
            },
            onEachFeature: (feat, layer) => {
              const pName =
                (feat.properties as { name?: string })?.name || 'Lãnh thổ';
              layer.bindTooltip(
                `<div style="font-weight:800;font-size:12px;color:#0f172a">${emp.name}</div>
                 <div style="font-size:11px;color:#334155">${emp.periodDisplay} • Vùng: ${pName}</div>`
              );
            },
          }
        ).addTo(empGroup);
      }

      // Empire Capital Star
      const capIcon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        html: `<div style="width:26px;height:26px;border-radius:9999px;background:${emp.colorHex};border:2px solid #fff;display:flex;align-items:center;justify-content:center;color:#090d16;font-weight:900;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,0.85);">★</div>`,
      });
      L.marker([emp.capital.lat, emp.capital.lng], { icon: capIcon })
        .bindPopup(
          `<div style="min-width:200px;padding:4px;">
            <div style="font-size:10px;font-weight:800;color:${emp.colorHex};text-transform:uppercase;">Đế chế đương thời (${formatYearVi(year)})</div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;margin-top:2px;">${emp.name}</div>
            <div style="font-size:11.5px;color:#fcd34d;margin-top:2px;">Kinh đô: ${emp.capital.name} • ${emp.peakAreaDisplay}</div>
          </div>`
        )
        .addTo(empGroup);
    }
  }, [activeEmpires, showEmpiresLayer, worldGeoCountries, year]);

  // Render Dynamic Active Wars & Reigning Rulers Markers for `year`
  useEffect(() => {
    const mGroup = markersGroupRef.current;
    if (!mGroup) return;
    mGroup.clearLayers();

    if (showRulersLayer) {
      for (const snap of activePolitySnapshots) {
        const c = snap.country;
        const badgeHtml = `
          <div style="
            display:inline-flex;align-items:center;gap:4px;
            background:rgba(11,16,28,0.92);
            border:1.5px solid rgba(245,158,11,0.65);
            border-radius:999px;padding:2px 7px;
            white-space:nowrap;color:#f8fafc;font-size:10.5px;font-weight:800;
            box-shadow:0 3px 10px rgba(0,0,0,0.8);cursor:pointer;
          ">
            <img src="${c.flagUrl}" alt="" style="width:13px;height:9px;object-fit:cover;border-radius:1.5px;" />
            <span>${c.name}${
          snap.rulerName ? `: ${snap.rulerName.split('(')[0].trim()}` : ''
        }</span>
          </div>
        `;
        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [140, 24],
          iconAnchor: [70, 12],
          html: badgeHtml,
        });
        const mk = L.marker([c.lat, c.lng], { icon }).addTo(mGroup);
        mk.bindPopup(`
          <div style="min-width:220px;padding:4px;">
            <div style="font-size:10px;font-weight:800;color:#f59e0b;text-transform:uppercase;">${c.name} (${formatYearVi(year)})</div>
            <div style="font-size:13px;font-weight:800;color:#fff;margin-top:2px;">${
              snap.rulerName || snap.polityOrDynasty
            }</div>
            ${
              snap.rulerTitle
                ? `<div style="font-size:11px;color:#38bdf8;margin-top:2px;">${snap.rulerTitle} (${snap.rulerReign})</div>`
                : ''
            }
            <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">Thể chế / Triều đại: ${snap.polityOrDynasty}</div>
          </div>
        `);
        mk.on('dblclick', () => onSelectCountryId(c.id));
      }
    }

    if (showWarsLayer) {
      const warsToDraw = [
        ...exactWars.map((w) => ({ war: w, isExact: true })),
        ...nearbyWars.map((w) => ({ war: w, isExact: false })),
      ];
      for (const { war, isExact } of warsToDraw) {
        const pt = war.keyBattles[0]
          ? ([war.keyBattles[0].lat, war.keyBattles[0].lng] as [number, number])
          : war.mapConfig.center;
        const warIcon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          html: `
            <div class="${isExact ? 'war-marker-pulse' : ''}" style="
              width:${isExact ? '32px' : '24px'};
              height:${isExact ? '32px' : '24px'};
              margin:auto;border-radius:9999px;
              background:${isExact ? '#e11d48' : '#9f1239'};
              border:2px solid #fde68a;
              display:flex;align-items:center;justify-content:center;
              font-size:${isExact ? '14px' : '11px'};color:#fff;
              box-shadow:0 0 14px rgba(225,29,72,0.8);cursor:pointer;
            ">⚔</div>
          `,
        });
        const mk = L.marker(pt, { icon: warIcon, zIndexOffset: 500 }).addTo(
          mGroup
        );
        mk.bindPopup(`
          <div style="min-width:230px;padding:4px;">
            <div style="font-size:10px;font-weight:800;color:#fda4af;text-transform:uppercase;">
              ${isExact ? '● Đang giao chiến năm ' + formatYearVi(year) : 'Chiến sự cận kề mốc năm'} • ${war.dateDisplay}
            </div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;margin-top:3px;">${war.name}</div>
            <div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${war.belligerents.sideA.badge} vs ${war.belligerents.sideB.badge}</div>
          </div>
        `);
        mk.on('click', () => {
          setIsPlaying(false);
        });
      }
    }
  }, [
    activePolitySnapshots,
    exactWars,
    nearbyWars,
    showRulersLayer,
    showWarsLayer,
    year,
    onSelectCountryId,
  ]);

  return (
    <div className="space-y-6">
      {/* Header & Interactive Year Scrubber Console */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#161c2e] via-[#0e1422] to-[#090c14] p-5 sm:p-7 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Clock className="w-3.5 h-3.5" />
              Cỗ Máy Thời Gian Địa Chính Trị Toàn Cầu (3000 TCN → 12/2026)
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Bản Đồ Thế Giới Theo Thanh Trượt Năm:{' '}
              <span className="text-amber-400 font-mono-num">
                {formatYearVi(year)}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Kéo thanh trượt hoặc bật tự động chạy xuyên 5.000 năm để quan sát đồng thời trên một bản đồ duy nhất: <strong>Cương vực các đại đế chế</strong>, <strong>Các cuộc chiến đang rực lửa</strong> và <strong>Các vị Vua / Tổng thống / Nguyên thủ đang cầm quyền</strong> tại từng quốc gia.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center shrink-0">
            <div className="rounded-2xl bg-slate-950/90 border border-amber-500/35 px-3 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-amber-300">
                {activeEmpires.length}
              </div>
              <div className="text-[10.5px] text-slate-300 font-semibold">
                Đại đế chế đương thời
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/90 border border-rose-500/35 px-3 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-rose-400">
                {exactWars.length}
              </div>
              <div className="text-[10.5px] text-slate-300 font-semibold">
                Chiến sự đúng năm
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/90 border border-emerald-500/35 px-3 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-emerald-300">
                {activePolitySnapshots.length}
              </div>
              <div className="text-[10.5px] text-slate-300 font-semibold">
                Triều đại / Chính thể
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Scrubber + Fine Step Controls */}
        <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer shadow ${
                  isPlaying
                    ? 'bg-amber-500 text-slate-950'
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
                    Tự chạy xuyên thế kỷ
                  </>
                )}
              </button>

              {([-100, -10, -1, 1, 10, 100] as const).map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    updateYear(year + delta);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono-num font-bold text-slate-200 cursor-pointer"
                >
                  {delta > 0 ? `+${delta}` : delta} năm
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-xl bg-slate-900 border border-slate-800 p-1 text-[11px]">
                <span className="px-2 text-slate-400 font-bold">Tốc độ:</span>
                {([1, 2, 5] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setPlaySpeed(sp)}
                    className={`px-2 py-0.5 rounded-lg font-mono-num font-extrabold cursor-pointer ${
                      playSpeed === sp
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>

              <AudioGuideButton
                compact
                text={`Bản đồ thế giới năm ${
                  year < 0 ? `${Math.abs(year)} trước Công nguyên` : year
                }. Có ${activeEmpires.length} đại đế chế đang tồn tại${
                  activeEmpires.length > 0
                    ? `: ${activeEmpires.map((e) => e.name).join(', ')}`
                    : ''
                }. Số cuộc chiến lớn đang diễn ra: ${exactWars.length}.`}
              />
            </div>
          </div>

          <div className="space-y-1">
            <input
              type="range"
              min={-3000}
              max={2026}
              value={year}
              onChange={(e) => {
                setIsPlaying(false);
                updateYear(Number(e.target.value));
              }}
              aria-label="Thanh trượt năm lịch sử thế giới"
              className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-slate-800"
            />
            <div className="flex items-center justify-between text-[10.5px] font-mono-num text-slate-400">
              <span>3000 TCN</span>
              <span>1000 TCN</span>
              <span>1 SCN</span>
              <span>1000</span>
              <span>1500</span>
              <span>1900</span>
              <span>12/2026</span>
            </div>
          </div>

          {/* 14 Famous Historical Turning-Point Presets */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-400 mr-1">
              Mốc bước ngoặt:
            </span>
            {TURNING_POINT_PRESETS.map((p) => (
              <button
                key={p.year}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  updateYear(p.year);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                  year === p.year
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive World Map Box */}
      <div className="rounded-3xl border border-slate-800 bg-[#0b101b] overflow-hidden shadow-2xl">
        <div className="px-4 py-3 bg-[#101625] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEmpiresLayer((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showEmpiresLayer
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              ★ Cương vực Đế chế ({activeEmpires.length})
            </button>
            <button
              type="button"
              onClick={() => setShowWarsLayer((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showWarsLayer
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              ⚔ Điểm nóng Chiến sự ({exactWars.length + nearbyWars.length})
            </button>
            <button
              type="button"
              onClick={() => setShowRulersLayer((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showRulersLayer
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              👑 Quân chủ / Nguyên thủ đương vị ({activePolitySnapshots.length})
            </button>
          </div>

          <div className="relative inline-flex items-center">
            <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 pointer-events-none" />
            <select
              value={providerId}
              onChange={(e) => setProviderId(e.target.value as MapProviderId)}
              aria-label="Chọn nền bản đồ thế giới theo năm"
              className="rounded-xl bg-slate-900 border border-slate-700 pl-8 pr-3 py-1.5 text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              {PROVIDER_ORDER.map((pid) => (
                <option key={pid} value={pid}>
                  Bản đồ: {MAP_PROVIDERS[pid].shortName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          ref={mapContainerRef}
          className="w-full h-[320px] sm:h-[460px] lg:h-[530px] z-0"
        />
      </div>

      {/* 3-Column Live Year Historical Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Column 1: Active Empires & Contemporary Achievements */}
        <div className="rounded-3xl border border-slate-800 bg-[#0d1322] p-5 space-y-4">
          <div className="text-sm font-extrabold text-amber-300 flex items-center gap-2">
            <Crown className="w-4 h-4" />
            <span>
              Đế Chế & Siêu Cường ({formatYearVi(year)})
            </span>
          </div>

          {activeEmpires.length === 0 ? (
            <p className="text-xs text-slate-400">
              Năm {formatYearVi(year)} nằm ngoài giai đoạn cực thịnh của 12 siêu đế chế tiêu biểu hoặc là thời kỳ đa quốc gia độc lập.
            </p>
          ) : (
            <div className="space-y-2.5">
              {activeEmpires.map((emp) => (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => onSelectCountryId(emp.coreCountryIso)}
                  className="w-full text-left rounded-2xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-amber-400/60 p-3 transition cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: emp.colorHex }}
                      />
                      {emp.name}
                    </span>
                    <span className="text-[10.5px] font-mono-num text-amber-300 shrink-0">
                      {emp.peakAreaDisplay}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {emp.periodDisplay} • Kinh đô: {emp.capital.name}
                  </div>
                </button>
              ))}
            </div>
          )}

          {contemporaryMilestones.length > 0 && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="text-xs font-extrabold text-cyan-300 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                Dấu mốc Thành tựu, Hòa ước & Kiến trúc cùng thời kỳ:
              </div>
              <div className="space-y-1.5">
                {contemporaryMilestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-slate-950/75 border border-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2"
                  >
                    <span className="text-slate-200 font-semibold truncate">
                      <strong className="text-cyan-300">[{m.kind}]</strong>{' '}
                      {m.title}
                    </span>
                    <span className="text-[10.5px] font-mono-num text-amber-300 shrink-0">
                      {m.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Active & Nearby Wars */}
        <div className="rounded-3xl border border-slate-800 bg-[#0d1322] p-5 space-y-3">
          <div className="text-sm font-extrabold text-rose-300 flex items-center gap-2">
            <Swords className="w-4 h-4" />
            <span>
              Chiến Tranh & Xung Đột Quanh {formatYearVi(year)}
            </span>
          </div>

          {exactWars.length === 0 && nearbyWars.length === 0 ? (
            <p className="text-xs text-slate-400">
              Không có đại chiến quy mô lớn nào trong kho 67 chiến dịch trùng trực tiếp vào năm {formatYearVi(year)}. Hãy thử chọn các mốc bước ngoặt phía trên!
            </p>
          ) : (
            <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
              {exactWars.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWar(w)}
                  className="w-full text-left rounded-2xl bg-rose-950/30 hover:bg-rose-900/40 border border-rose-500/45 p-3 transition cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold">
                    <span className="text-rose-300 inline-flex items-center gap-1">
                      <Flame className="w-3 h-3" /> ĐANG GIAO CHIẾN
                    </span>
                    <span className="font-mono-num text-amber-300">
                      {w.dateDisplay}
                    </span>
                  </div>
                  <div className="text-xs sm:text-[13px] font-extrabold text-white">
                    {w.name}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {w.belligerents.sideA.badge} vs {w.belligerents.sideB.badge}
                  </div>
                </button>
              ))}

              {nearbyWars.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onSelectWar(w)}
                  className="w-full text-left rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-rose-400/40 p-3 transition cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-slate-400">
                    <span>Chiến sự cận kề</span>
                    <span className="font-mono-num text-amber-300">
                      {w.dateDisplay}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-100">
                    {w.name}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Column 3: Reigning Monarchs / Heads of State at Year */}
        <div className="rounded-3xl border border-slate-800 bg-[#0d1322] p-5 space-y-3">
          <div className="text-sm font-extrabold text-emerald-300 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>
              Vua / Nguyên Thủ Đang Nắm Quyền ({formatYearVi(year)})
            </span>
          </div>

          <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
            {activePolitySnapshots.map((snap) => (
              <button
                key={snap.country.id}
                type="button"
                onClick={() => onSelectCountryId(snap.country.id)}
                className="w-full text-left rounded-2xl bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-emerald-400/50 p-3 transition cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold text-white">
                    <img
                      src={snap.country.flagUrl}
                      alt={snap.country.name}
                      className="w-4 h-3 rounded-[2px] object-cover border border-white/25"
                    />
                    {snap.country.name}
                  </span>
                  {snap.rulerReign && (
                    <span className="text-[10.5px] font-mono-num text-amber-300">
                      {snap.rulerReign}
                    </span>
                  )}
                </div>
                {snap.rulerName ? (
                  <div className="text-xs font-bold text-emerald-300">
                    {snap.rulerName}
                    {snap.rulerTitle ? (
                      <span className="text-slate-400 font-normal">
                        {' '}
                        • {snap.rulerTitle}
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div className="text-[11px] text-slate-400 line-clamp-1">
                  {snap.polityOrDynasty}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

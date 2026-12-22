import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { WarRecord, TacticalMovement } from '../types/history';
import { getFlagsForWarSide } from '../data/warFlags';
import {
  MAP_PROVIDERS,
  MapProviderId,
  renderVectorWorldLayer,
} from '../utils/leafletBaseMaps';
import {
  Crosshair,
  Layers,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  MapPin,
  Navigation,
  WifiOff,
} from 'lucide-react';

interface TacticalWarMapProps {
  war: WarRecord;
  selectedBattleIdx: number | null;
  focusTick?: number;
  onSelectBattle: (idx: number | null) => void;
}

function normalizeDisplayLng(lng: number): number {
  return ((((lng + 180) % 360) + 360) % 360) - 180;
}

/**
 * Unwraps consecutive route points (including intermediate waypoints) so no segment ever
 * jumps >180° backwards across Eurasia when crossing the Pacific Date Line (±180°).
 */
function buildContinuousRoutePath(mv: TacticalMovement): [number, number][] {
  const rawPts: [number, number][] = [
    mv.from,
    ...(mv.waypoints || []),
    mv.to,
  ];
  if (rawPts.length === 0) return [];
  const out: [number, number][] = [[rawPts[0][0], rawPts[0][1]]];
  for (let i = 1; i < rawPts.length; i++) {
    const prevLng = out[i - 1][1];
    let lng = rawPts[i][1];
    while (lng - prevLng > 180) lng -= 360;
    while (lng - prevLng < -180) lng += 360;
    out.push([rawPts[i][0], lng]);
  }
  return out;
}

function getPathMidpointAndBearing(pts: [number, number][]): {
  mid: [number, number];
  bearing: number;
} {
  if (pts.length < 2) {
    return { mid: pts[0] || [0, 0], bearing: 0 };
  }
  // Compute cumulative planar distances to place the directional arrow right at the true geometric middle of the polyline
  const segLens: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dLat = pts[i + 1][0] - pts[i][0];
    const dLng = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(dLat, dLng);
    segLens.push(len);
    totalLen += len;
  }
  if (totalLen === 0) {
    return { mid: pts[0], bearing: computeBearing(pts[0], pts[1]) };
  }
  const half = totalLen / 2;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    if (acc + segLens[i] >= half || i === segLens.length - 1) {
      const t = segLens[i] > 0 ? (half - acc) / segLens[i] : 0.5;
      const lat = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
      const lng = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      return {
        mid: [lat, lng],
        bearing: computeBearing(pts[i], pts[i + 1]),
      };
    }
    acc += segLens[i];
  }
  return { mid: pts[0], bearing: computeBearing(pts[0], pts[1]) };
}

function computeBearing(from: [number, number], to: [number, number]): number {
  const lat1 = (from[0] * Math.PI) / 180;
  const lat2 = (to[0] * Math.PI) / 180;
  const dLng = ((to[1] - from[1]) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const PROVIDER_ORDER: MapProviderId[] = [
  'esri-topo',
  'osm',
  'esri-natgeo',
  'esri-satellite',
  'vector-atlas',
];

export const TacticalWarMap: React.FC<TacticalWarMapProps> = ({
  war,
  selectedBattleIdx,
  focusTick = 0,
  onSelectBattle,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const canvasRendererRef = useRef<L.Canvas | null>(null);
  const vectorBaseGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const overlayGroupRef = useRef<L.LayerGroup | null>(null);
  const battleMarkersRef = useRef<L.Marker[]>([]);

  const [providerId, setProviderId] = useState<MapProviderId>('esri-topo');
  const [fallbackNotice, setFallbackNotice] = useState(false);
  const [showZones, setShowZones] = useState(true);
  const [showMovements, setShowMovements] = useState(true);
  const [isPlayingReplay, setIsPlayingReplay] = useState(false);
  const [replaySpeed, setReplaySpeed] = useState<1 | 1.5 | 2>(1);

  // Initialize Leaflet map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const canvasRenderer = L.canvas({ padding: 0.5 });
    const map = L.map(containerRef.current, {
      center: war.mapConfig.center,
      zoom: war.mapConfig.zoom,
      zoomControl: true,
      scrollWheelZoom: true,
      renderer: canvasRenderer,
    });

    const vectorBaseGroup = L.layerGroup().addTo(map);
    const overlayGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    canvasRendererRef.current = canvasRenderer;
    vectorBaseGroupRef.current = vectorBaseGroup;
    overlayGroupRef.current = overlayGroup;

    const ro = new ResizeObserver(() => {
      map.invalidateSize();
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      canvasRendererRef.current = null;
      vectorBaseGroupRef.current = null;
      tileLayerRef.current = null;
      overlayGroupRef.current = null;
    };
  }, []);

  // Manage base map provider (Online keyless providers + Built-in Offline Vector Atlas)
  useEffect(() => {
    const map = mapRef.current;
    const vectorGroup = vectorBaseGroupRef.current;
    const renderer = canvasRendererRef.current;
    if (!map || !vectorGroup || !renderer) return;

    const meta = MAP_PROVIDERS[providerId];
    if (containerRef.current) {
      containerRef.current.style.background = meta.oceanBg;
    }

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    if (providerId === 'vector-atlas') {
      renderVectorWorldLayer(vectorGroup, renderer, 'full-dark');
      return;
    }

    // For satellite mode, overlay crisp yellow country borders & Vietnamese names; otherwise clear vector or use as fallback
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
        // If browser/webview blocks external tile domains, automatically switch to Built-in Vector Atlas!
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

  // Draw tactical overlays whenever war or layer visibility changes
  useEffect(() => {
    const map = mapRef.current;
    const group = overlayGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    battleMarkersRef.current = [];

    const isLightMap =
      providerId === 'osm' ||
      providerId === 'esri-topo' ||
      providerId === 'esri-natgeo';

    // 1. Operational Theater Zones
    if (showZones) {
      war.mapConfig.theaters.forEach((zone) => {
        const color =
          zone.side === 'A'
            ? isLightMap
              ? '#0284c7'
              : '#38bdf8'
            : zone.side === 'B'
            ? isLightMap
              ? '#e11d48'
              : '#f43f5e'
            : '#d97706';
        const sideLabel =
          zone.side === 'A'
            ? war.belligerents.sideA.badge
            : zone.side === 'B'
            ? war.belligerents.sideB.badge
            : 'Chiến trường Giao tranh Trọng điểm';

        const circle = L.circle([zone.lat, zone.lng], {
          radius: zone.radiusKm * 1000,
          color,
          weight: 2,
          dashArray: zone.side === 'contested' ? '6 6' : undefined,
          fillColor: color,
          fillOpacity: isLightMap ? 0.18 : 0.16,
        });

        circle.bindPopup(`
          <div style="min-width:210px;padding:4px 2px;">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:#38bdf8;font-weight:700;margin-bottom:3px;">
              ${sideLabel}
            </div>
            <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;">
              ${zone.name}
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
              ${zone.description}
            </div>
          </div>
        `);
        circle.addTo(group);
      });
    }

    // 2. Frontline Polyline (if present)
    if (war.mapConfig.frontline) {
      const fl = war.mapConfig.frontline;
      const lineColor = fl.color || '#ef4444';
      L.polyline(fl.coordinates, {
        color: '#000000',
        weight: 6,
        opacity: 0.55,
      }).addTo(group);

      const frontPoly = L.polyline(fl.coordinates, {
        color: lineColor,
        weight: 3.5,
        dashArray: '8 6',
        opacity: 0.98,
      }).addTo(group);

      frontPoly.bindPopup(`
        <div style="padding:4px;">
          <div style="font-size:10px;color:${lineColor};font-weight:700;text-transform:uppercase;">Chiến tuyến Lịch sử</div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-top:2px;">${fl.label}</div>
        </div>
      `);
    }

    // 3. Tactical Campaign Movements (Multi-waypoint + Pacific Antimeridian Continuous Paths)
    if (showMovements) {
      const totalMovements = war.mapConfig.movements.length;
      const totalBattles = Math.max(1, war.keyBattles.length);
      const activeMovementCutoff =
        selectedBattleIdx === null
          ? totalMovements
          : Math.max(
              1,
              Math.ceil(((selectedBattleIdx + 1) / totalBattles) * totalMovements)
            );

      war.mapConfig.movements.forEach((mv, mvIdx) => {
        const pathPts = buildContinuousRoutePath(mv);
        if (pathPts.length < 2) return;

        const isReachedInStep =
          selectedBattleIdx === null || mvIdx < activeMovementCutoff;
        const isCurrentFrontier =
          selectedBattleIdx !== null && mvIdx === activeMovementCutoff - 1;

        const arrowColor =
          mv.side === 'A'
            ? isLightMap
              ? '#0369a1'
              : '#38bdf8'
            : isLightMap
            ? '#be123c'
            : '#fb7185';
        const sideBadge =
          mv.side === 'A'
            ? war.belligerents.sideA.badge
            : war.belligerents.sideB.badge;

        L.polyline(pathPts, {
          color: isLightMap ? '#ffffff' : '#090d16',
          weight: isCurrentFrontier ? 7 : 5.5,
          opacity: isReachedInStep ? 0.8 : 0.25,
        }).addTo(group);

        const routeLine = L.polyline(pathPts, {
          color: isCurrentFrontier ? '#f59e0b' : arrowColor,
          weight: isCurrentFrontier ? 4.4 : 3.2,
          dashArray: '9 5',
          className: 'tactical-route-animated',
          opacity: isReachedInStep ? 0.98 : 0.28,
        }).addTo(group);

        routeLine.bindPopup(`
          <div style="min-width:210px;padding:4px 2px;">
            <div style="font-size:10px;color:#fcd34d;font-weight:700;text-transform:uppercase;">
              Mũi Tiến Quân • ${sideBadge} ${mv.year ? `(${mv.year})` : ''}
            </div>
            <div style="font-size:12.5px;color:#f1f5f9;margin-top:4px;line-height:1.45;">
              ${mv.label}
            </div>
          </div>
        `);

        const { mid, bearing } = getPathMidpointAndBearing(pathPts);

        const arrowIcon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [26, 26],
          iconAnchor: [13, 13],
          html: `
            <div style="transform:rotate(${bearing}deg);width:26px;height:26px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.9));">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="${arrowColor}" stroke="#ffffff" stroke-width="1.2">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
              </svg>
            </div>
          `,
        });

        const arrowMarker = L.marker(mid, {
          icon: arrowIcon,
          interactive: true,
        }).addTo(group);
        arrowMarker.bindPopup(routeLine.getPopup()!);
      });
    }

    // 4. Key Battle Markers (with progressive replay highlight)
    war.keyBattles.forEach((battle, idx) => {
      const isSelected = selectedBattleIdx === idx;
      const isPastInReplay =
        selectedBattleIdx !== null && idx < selectedBattleIdx;
      const isFutureInReplay =
        selectedBattleIdx !== null && idx > selectedBattleIdx;

      const bg = isSelected
        ? '#f59e0b'
        : isPastInReplay
        ? '#10b981'
        : '#dc2626';

      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        html: `
          <div class="war-marker-pulse" style="
            position:relative;
            width:${isSelected ? '36px' : '28px'};
            height:${isSelected ? '36px' : '28px'};
            margin:auto;
            border-radius:9999px;
            background:${bg};
            opacity:${isFutureInReplay && isPlayingReplay ? '0.5' : '1'};
            border:${isSelected ? '3px solid #ffffff' : '2.5px solid #ffffff'};
            color:${isSelected ? '#090d16' : '#ffffff'};
            font-weight:900;
            font-size:${isSelected ? '13px' : '12px'};
            display:flex;
            align-items:center;
            justify-content:center;
            box-shadow:${
              isSelected
                ? '0 0 0 6px rgba(245,158,11,0.35), 0 4px 18px rgba(0,0,0,0.85)'
                : '0 2px 14px rgba(0,0,0,0.75)'
            };
            cursor:pointer;
          ">
            ${idx + 1}
          </div>
        `,
      });

      const marker = L.marker([battle.lat, battle.lng], { icon }).addTo(group);
      marker.bindPopup(`
        <div style="min-width:240px;max-width:290px;padding:4px 2px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
            <span style="font-size:10px;background:rgba(239,68,68,0.22);color:#fca5a5;border:1px solid rgba(239,68,68,0.4);padding:1px 6px;border-radius:999px;font-weight:700;">
              Trận #${idx + 1}
            </span>
            <span style="font-size:11px;color:#fcd34d;font-family:monospace;font-weight:600;">
              ${battle.date}
            </span>
          </div>
          <div style="font-size:14px;font-weight:800;color:#ffffff;margin-bottom:6px;line-height:1.3;">
            ${battle.name}
          </div>
          <div style="font-size:11.5px;color:#93c5fd;margin-bottom:4px;">
            <strong>Lực lượng:</strong> ${battle.combatants}
          </div>
          <div style="font-size:11.5px;color:#fda4af;margin-bottom:6px;">
            <strong>Tổn thất:</strong> ${battle.casualties}
          </div>
          <div style="font-size:12px;color:#cbd5e1;line-height:1.45;border-top:1px solid rgba(148,163,184,0.2);padding-top:5px;">
            ${battle.summary}
          </div>
        </div>
      `);

      marker.on('click', () => {
        setIsPlayingReplay(false);
        onSelectBattle(idx);
      });

      battleMarkersRef.current.push(marker);
    });
  }, [
    war,
    showZones,
    showMovements,
    selectedBattleIdx,
    providerId,
    isPlayingReplay,
  ]);

  useEffect(() => {
    setIsPlayingReplay(false);
    const map = mapRef.current;
    if (!map) return;
    map.flyTo(war.mapConfig.center, war.mapConfig.zoom, {
      duration: 0.9,
    });
  }, [war.id]);

  // Automated Step-by-Step Campaign Replay Timer
  useEffect(() => {
    if (!isPlayingReplay || war.keyBattles.length === 0) return;

    if (selectedBattleIdx === null) {
      onSelectBattle(0);
      return;
    }

    const delayMs = Math.round(4200 / replaySpeed);
    const timer = window.setTimeout(() => {
      if (selectedBattleIdx < war.keyBattles.length - 1) {
        onSelectBattle(selectedBattleIdx + 1);
      } else {
        setIsPlayingReplay(false);
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isPlayingReplay, selectedBattleIdx, replaySpeed, war.keyBattles.length]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (selectedBattleIdx === null) {
      map.flyTo(war.mapConfig.center, war.mapConfig.zoom, { duration: 0.8 });
      return;
    }
    const battle = war.keyBattles[selectedBattleIdx];
    const marker = battleMarkersRef.current[selectedBattleIdx];
    if (battle) {
      map.invalidateSize();
      const targetZoom = Math.max(war.mapConfig.zoom + 2, 7);
      map.flyTo([battle.lat, battle.lng], Math.min(targetZoom, 13), {
        duration: 0.85,
      });
      if (marker && !isPlayingReplay) {
        setTimeout(() => marker.openPopup(), 450);
      } else if (isPlayingReplay) {
        map.closePopup();
      }
    }
  }, [selectedBattleIdx, focusTick, war.id, isPlayingReplay]);

  const sideAFlags = getFlagsForWarSide(war.id, 'sideA');
  const sideBFlags = getFlagsForWarSide(war.id, 'sideB');

  const handleToggleAutoReplay = () => {
    if (war.keyBattles.length === 0) return;
    if (isPlayingReplay) {
      setIsPlayingReplay(false);
      return;
    }
    if (
      selectedBattleIdx === null ||
      selectedBattleIdx >= war.keyBattles.length - 1
    ) {
      onSelectBattle(0);
    }
    setIsPlayingReplay(true);
  };

  const handlePrevStep = () => {
    if (war.keyBattles.length === 0) return;
    setIsPlayingReplay(false);
    if (selectedBattleIdx === null || selectedBattleIdx <= 0) {
      onSelectBattle(war.keyBattles.length - 1);
    } else {
      onSelectBattle(selectedBattleIdx - 1);
    }
  };

  const handleNextStep = () => {
    if (war.keyBattles.length === 0) return;
    setIsPlayingReplay(false);
    if (selectedBattleIdx === null) {
      onSelectBattle(0);
    } else {
      onSelectBattle((selectedBattleIdx + 1) % war.keyBattles.length);
    }
  };

  return (
    <div className="rounded-2xl border border-amber-500/25 bg-[#0c101a] overflow-hidden shadow-2xl">
      {/* Tactical Map Control Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 px-4 py-3 bg-[#101624] border-b border-slate-800/90">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 shrink-0">
            <Crosshair className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-100">
            Bản Đồ Chiến Sự Tương Tác
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowZones((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              showZones
                ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            Vùng kiểm soát
          </button>
          <button
            type="button"
            onClick={() => setShowMovements((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1 ${
              showMovements
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            <Navigation className="w-3 h-3" />
            Mũi tiến quân
          </button>

          {/* Map Provider Droplist */}
          <div className="relative inline-flex items-center">
            <Layers className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 pointer-events-none" />
            <select
              value={providerId}
              onChange={(e) => {
                setFallbackNotice(false);
                setProviderId(e.target.value as MapProviderId);
              }}
              aria-label="Chọn nền bản đồ chiến sự"
              className="rounded-lg bg-slate-900/95 border border-slate-700/80 hover:border-amber-400/60 pl-8 pr-2.5 py-1.5 text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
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

      {/* Fallback info banner if running inside a restricted built-in browser pane */}
      {fallbackNotice && providerId === 'vector-atlas' && (
        <div className="px-4 py-2 bg-sky-950/60 border-b border-sky-500/30 text-xs text-sky-200 flex items-center gap-2">
          <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>
            Trình duyệt nội bộ đang chặn tải ảnh tile ngoài nên hệ thống đã tự động bật{' '}
            <strong>Bản đồ Vector Thế giới Tích hợp sẵn (50m)</strong>. Bạn có thể mở{' '}
            <code className="text-amber-300">http://127.0.0.1:5173</code> trên Chrome/Edge để
            xem thêm lớp Vệ tinh, NatGeo & OpenStreetMap.
          </span>
        </div>
      )}

      {/* Map Viewport */}
      <div className="relative">
        <div ref={containerRef} className="w-full h-[400px] sm:h-[460px] z-0" />

        {/* Documentary Campaign Replay HUD Card (Top-Right Overlay when a Battle Step is Active) */}
        {selectedBattleIdx !== null && war.keyBattles[selectedBattleIdx] && (
          <div className="absolute top-3 right-3 z-[400] w-[290px] sm:w-[340px] rounded-2xl bg-slate-950/92 backdrop-blur-md border border-amber-400/55 p-3.5 text-xs text-slate-100 shadow-2xl space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase">
                {isPlayingReplay ? '● Đang mô phỏng' : 'Giai đoạn'} #{selectedBattleIdx + 1}/
                {war.keyBattles.length}
              </span>
              <span className="font-mono-num font-bold text-amber-300 text-[11px]">
                {war.keyBattles[selectedBattleIdx].date}
              </span>
            </div>

            {/* Step Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all duration-500"
                style={{
                  width: `${
                    ((selectedBattleIdx + 1) / Math.max(1, war.keyBattles.length)) *
                    100
                  }%`,
                }}
              />
            </div>

            <div className="text-sm font-extrabold text-white leading-snug">
              {war.keyBattles[selectedBattleIdx].name}
            </div>

            <div className="space-y-1 text-[11px] leading-relaxed">
              <div className="text-sky-300">
                <strong>Lực lượng:</strong>{' '}
                {war.keyBattles[selectedBattleIdx].combatants}
              </div>
              <div className="text-rose-300">
                <strong>Thương vong:</strong>{' '}
                {war.keyBattles[selectedBattleIdx].casualties}
              </div>
              <p className="text-slate-200 pt-1 border-t border-slate-800 line-clamp-3">
                {war.keyBattles[selectedBattleIdx].summary}
              </p>
            </div>
          </div>
        )}

        {/* Legend Overlay */}
        <div className="absolute bottom-3 left-3 z-[400] rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700/80 px-3 py-2 text-[11px] text-slate-200 shadow-xl pointer-events-none max-w-[295px]">
          <div className="font-bold text-amber-300 mb-1 uppercase tracking-wider text-[10px]">
            Chú giải Chiến trường & Kỳ hiệu
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-sky-400/50 border border-sky-400 shrink-0" />
              {sideAFlags[0] && (
                <img
                  src={sideAFlags[0].url}
                  alt={sideAFlags[0].name}
                  className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                />
              )}
              <span className="truncate">{war.belligerents.sideA.badge} (Phe A)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/50 border border-rose-400 shrink-0" />
              {sideBFlags[0] && (
                <img
                  src={sideBFlags[0].url}
                  alt={sideBFlags[0].name}
                  className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                />
              )}
              <span className="truncate">{war.belligerents.sideB.badge} (Phe B)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600 border border-white text-[8px] font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <span>Tọa độ trận đánh then chốt ({war.keyBattles.length})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Automated Battle Replay & Step-by-Step Timeline Bar */}
      <div className="px-4 py-3 bg-[#101624] border-t border-slate-800/90 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsPlayingReplay(false);
                onSelectBattle(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                selectedBattleIdx === null && !isPlayingReplay
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-500/50'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Toàn cảnh
            </button>

            <button
              type="button"
              onClick={handleToggleAutoReplay}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition shadow-sm cursor-pointer ${
                isPlayingReplay
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  : 'bg-rose-600 hover:bg-rose-500 text-white'
              }`}
            >
              {isPlayingReplay ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Tạm dừng mô phỏng
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  Phát mô phỏng chiến dịch
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrevStep}
              title="Trận trước"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
              Trước
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              title="Trận kế tiếp"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition cursor-pointer"
            >
              Tiếp
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Replay Speed Selector */}
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-[11px]">
            <span className="text-slate-400 px-2 font-semibold">Tốc độ:</span>
            {([1, 1.5, 2] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setReplaySpeed(spd)}
                className={`px-2 py-0.5 rounded-md font-mono-num font-bold transition cursor-pointer ${
                  replaySpeed === spd
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/70">
          {war.keyBattles.map((battle, idx) => {
            const isSelected = selectedBattleIdx === idx;
            const isDone = selectedBattleIdx !== null && idx < selectedBattleIdx;
            return (
              <button
                key={battle.name}
                type="button"
                onClick={() => {
                  setIsPlayingReplay(false);
                  onSelectBattle(idx);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border transition cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                    : isDone
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-white text-[10px] font-bold ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950'
                      : isDone
                      ? 'bg-emerald-600'
                      : 'bg-rose-600'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="max-w-[180px] truncate">{battle.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Battle Quick Highlight Strip */}
      {selectedBattleIdx !== null && war.keyBattles[selectedBattleIdx] && (
        <div className="px-4 py-3 bg-amber-500/10 border-t border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                Trận #{selectedBattleIdx + 1}: {war.keyBattles[selectedBattleIdx].name}
              </span>
              <span className="font-mono-num text-amber-200/80">
                ({war.keyBattles[selectedBattleIdx].date})
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-1">
              <strong className="text-sky-300">Tham chiến:</strong>{' '}
              {war.keyBattles[selectedBattleIdx].combatants} •{' '}
              <strong className="text-rose-300">Thương vong:</strong>{' '}
              {war.keyBattles[selectedBattleIdx].casualties}
            </p>
          </div>
          <span className="text-[11px] font-mono-num text-slate-400 shrink-0">
            Tọa độ: {war.keyBattles[selectedBattleIdx].lat.toFixed(2)}°,{' '}
            {normalizeDisplayLng(war.keyBattles[selectedBattleIdx].lng).toFixed(2)}°
          </span>
        </div>
      )}
    </div>
  );
};

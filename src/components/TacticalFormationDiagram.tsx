import React, { useEffect, useId, useState } from 'react';
import {
  DiagramUnitBlock,
  FormationDiagramPhase,
  FormationTerrainPreset,
  TacticalUnitKind,
} from '../data/battleFormations';
import { Pause, Play } from 'lucide-react';

interface TacticalFormationDiagramProps {
  formationId: string;
  terrainPreset: FormationTerrainPreset;
  phases: [FormationDiagramPhase, FormationDiagramPhase, FormationDiagramPhase];
}

const KIND_BADGE: Record<TacticalUnitKind, string> = {
  infantry: 'BỘ',
  pikemen: 'GIÁO',
  cavalry: 'KỴ',
  ranged: 'HỎA',
  command: 'SOÁI',
  naval: 'THỦY',
  armor: 'TĂNG',
  elephant: 'TƯỢNG',
  drone: 'UAV',
};

function renderTerrainBackdrop(preset: FormationTerrainPreset) {
  switch (preset) {
    case 'river-tidal':
      return (
        <g>
          {/* River Channel across middle */}
          <path
            d="M 0 132 Q 160 122 320 132 T 640 130 L 640 212 Q 480 220 320 210 T 0 214 Z"
            fill="#0b2842"
            opacity="0.88"
          />
          <path
            d="M 0 132 Q 160 122 320 132 T 640 130"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <path
            d="M 0 214 Q 160 204 320 210 T 640 212"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          {/* Water current lines */}
          {[150, 172, 194].map((ry, i) => (
            <path
              key={ry}
              d={`M ${30 + i * 25} ${ry} Q 180 ${ry - 6} 330 ${ry} T 610 ${ry}`}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1"
              strokeDasharray="10 10"
              strokeOpacity="0.25"
            />
          ))}
          {/* Submerged Tidal Stake Zone on Downstream Right */}
          <g opacity="0.58">
            <rect
              x="408"
              y="138"
              width="156"
              height="68"
              rx="8"
              fill="#451a03"
              fillOpacity="0.45"
              stroke="#f59e0b"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            {[424, 448, 472, 496, 520, 544].map((sx) =>
              [152, 172, 192].map((sy) => (
                <polygon
                  key={`${sx}-${sy}`}
                  points={`${sx},${sy - 5} ${sx + 4},${sy + 4} ${sx - 4},${sy + 4}`}
                  fill="#fbbf24"
                />
              ))
            )}
          </g>
        </g>
      );

    case 'mountain-pass':
      return (
        <g>
          {/* Left Limestone Mountain Range */}
          <polygon
            points="0,0 135,0 92,95 120,175 88,255 130,340 0,340"
            fill="#1c2434"
            stroke="#475569"
            strokeWidth="1.5"
            opacity="0.82"
          />
          {/* Right Limestone Mountain Range */}
          <polygon
            points="640,0 505,0 548,95 520,175 552,255 510,340 640,340"
            fill="#1c2434"
            stroke="#475569"
            strokeWidth="1.5"
            opacity="0.82"
          />
          {/* Valley Road Corridor */}
          <path
            d="M 320 12 C 305 110 335 220 320 328"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="22"
            strokeOpacity="0.1"
          />
        </g>
      );

    case 'fortress-trench':
      return (
        <g>
          {/* Outer Encircling Approach Trench Ring */}
          <ellipse
            cx="325"
            cy="190"
            rx="235"
            ry="112"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.6"
            strokeDasharray="8 5"
            strokeOpacity="0.38"
          />
          <ellipse
            cx="325"
            cy="190"
            rx="165"
            ry="76"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.4"
            strokeDasharray="5 4"
            strokeOpacity="0.45"
          />
          {/* Central Strongpoint Bastion Zone */}
          <rect
            x="235"
            y="152"
            width="180"
            height="76"
            rx="14"
            fill="#3b0d19"
            fillOpacity="0.38"
            stroke="#fb7185"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
        </g>
      );

    case 'open-sea':
      return (
        <g>
          <rect x="0" y="0" width="640" height="340" fill="#06182c" opacity="0.72" />
          {[55, 110, 165, 220, 275].map((wy, idx) => (
            <path
              key={wy}
              d={`M 0 ${wy} Q 160 ${wy - 10} 320 ${wy} T 640 ${wy}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1"
              strokeDasharray="8 12"
              strokeOpacity={idx % 2 === 0 ? '0.24' : '0.15'}
            />
          ))}
        </g>
      );

    case 'digital-multidomain':
      return (
        <g>
          {[75, 145, 215].map((r) => (
            <circle
              key={r}
              cx="320"
              cy="170"
              r={r}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1"
              strokeDasharray="4 6"
              strokeOpacity="0.26"
            />
          ))}
          <line
            x1="320"
            y1="15"
            x2="320"
            y2="325"
            stroke="#22d3ee"
            strokeWidth="0.9"
            strokeOpacity="0.2"
          />
          <line
            x1="30"
            y1="170"
            x2="610"
            y2="170"
            stroke="#22d3ee"
            strokeWidth="0.9"
            strokeOpacity="0.2"
          />
        </g>
      );

    default:
      return null;
  }
}

function renderUnitNode(u: DiagramUnitBlock) {
  const w = u.w || 130;
  const h = u.h || 34;
  const x0 = u.x - w / 2;
  const y0 = u.y - h / 2;

  const isAlly = u.side === 'ally';
  const fill = isAlly
    ? u.kind === 'command'
      ? '#451a03'
      : '#072a24'
    : '#3b0a18';
  const stroke = isAlly
    ? u.kind === 'command'
      ? '#fbbf24'
      : '#34d399'
    : '#fb7185';
  const badgeBg = isAlly
    ? u.kind === 'command'
      ? '#f59e0b'
      : '#10b981'
    : '#f43f5e';
  const badgeText = isAlly ? '#030712' : '#ffffff';

  const shapeEl = (() => {
    if (u.shape === 'wedge') {
      // Upward shock spearhead for ally, downward for enemy
      const pts = isAlly
        ? `${u.x},${y0 - 4} ${x0 + w},${y0 + h} ${x0},${y0 + h}`
        : `${x0},${y0} ${x0 + w},${y0} ${u.x},${y0 + h + 4}`;
      return (
        <polygon
          points={pts}
          fill={fill}
          fillOpacity="0.94"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    }
    if (u.shape === 'circle') {
      return (
        <rect
          x={x0}
          y={y0}
          width={w}
          height={h}
          rx={h / 2}
          fill={fill}
          fillOpacity="0.95"
          stroke={stroke}
          strokeWidth="2"
        />
      );
    }
    if (u.shape === 'arc') {
      return (
        <rect
          x={x0}
          y={y0}
          width={w}
          height={h}
          rx="16"
          fill={fill}
          fillOpacity="0.94"
          stroke={stroke}
          strokeWidth="2.2"
          strokeDasharray="6 2"
        />
      );
    }
    return (
      <rect
        x={x0}
        y={y0}
        width={w}
        height={h}
        rx="8"
        fill={fill}
        fillOpacity="0.94"
        stroke={stroke}
        strokeWidth="1.8"
      />
    );
  })();

  const badgeLabel = KIND_BADGE[u.kind];
  const maxChars = Math.max(14, Math.floor((w - 34) / 5.7));
  const displayLabel =
    u.label.length > maxChars ? `${u.label.slice(0, maxChars - 1)}…` : u.label;

  return (
    <g key={u.id}>
      {shapeEl}
      {/* Unit Type Tactical Tag */}
      <rect
        x={x0 + 5}
        y={u.y - 8}
        width="30"
        height="16"
        rx="4"
        fill={badgeBg}
      />
      <text
        x={x0 + 20}
        y={u.y + 3.5}
        textAnchor="middle"
        fill={badgeText}
        fontSize="8.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        {badgeLabel}
      </text>
      {/* Unit Label */}
      <text
        x={x0 + 39 + (w - 44) / 2}
        y={u.y + 4}
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        {displayLabel}
      </text>
    </g>
  );
}

export const TacticalFormationDiagram: React.FC<TacticalFormationDiagramProps> = ({
  formationId,
  terrainPreset,
  phases,
}) => {
  const [phaseIdx, setPhaseIdx] = useState<0 | 1 | 2>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const rawUid = useId().replace(/:/g, '');
  const allyMarkerId = `arr-ally-${formationId}-${rawUid}`;
  const enemyMarkerId = `arr-enemy-${formationId}-${rawUid}`;

  useEffect(() => {
    if (!isPlaying) return;
    const t = window.setInterval(() => {
      setPhaseIdx((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 2400);
    return () => window.clearInterval(t);
  }, [isPlaying]);

  const currentPhase = phases[phaseIdx];

  return (
    <div className="bg-[#060912] border-b border-slate-800/85">
      {/* Phase Switcher & Auto-Play Toolbar */}
      <div className="px-3.5 py-2.5 bg-slate-950/95 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="grid grid-cols-3 gap-1.5 flex-1 min-w-[240px]">
          {phases.map((ph, idx) => {
            const active = phaseIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setPhaseIdx(idx as 0 | 1 | 2);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition cursor-pointer truncate ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-400/50'
                }`}
                title={ph.phaseTitle}
              >
                Pha {idx + 1}/3
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-extrabold border transition cursor-pointer shrink-0 ${
            isPlaying
              ? 'bg-emerald-500 text-slate-950 border-emerald-300'
              : 'bg-slate-900 text-amber-300 border-amber-500/40 hover:bg-amber-500/15'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Dừng diễn hoạt</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Diễn hoạt 3 pha</span>
            </>
          )}
        </button>
      </div>

      {/* Full Uncropped 100% Visible Tactical Sandbox SVG */}
      <div className="p-3 bg-[#050811]">
        <div className="rounded-2xl border border-slate-800/95 bg-[#090e1b] overflow-hidden">
          <svg
            viewBox="0 0 640 340"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={currentPhase.phaseTitle}
          >
            <defs>
              <pattern
                id={`grid-${rawUid}`}
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="0.75"
                />
              </pattern>
              <marker
                id={allyMarkerId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
              <marker
                id={enemyMarkerId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" />
              </marker>
            </defs>

            {/* Tactical Map Grid */}
            <rect width="640" height="340" fill={`url(#grid-${rawUid})`} />

            {/* Specialized Battlefield Terrain Layer */}
            {renderTerrainBackdrop(terrainPreset)}

            {/* Tactical Movement & Firepower Vectors */}
            {currentPhase.arrows.map((ar, i) => {
              const strokeColor = ar.side === 'ally' ? '#fbbf24' : '#fb7185';
              const markerUrl =
                ar.side === 'ally'
                  ? `url(#${allyMarkerId})`
                  : `url(#${enemyMarkerId})`;
              const d = ar.curve
                ? `M ${ar.from[0]} ${ar.from[1]} Q ${ar.curve[0]} ${ar.curve[1]} ${ar.to[0]} ${ar.to[1]}`
                : `M ${ar.from[0]} ${ar.from[1]} L ${ar.to[0]} ${ar.to[1]}`;
              const midX = ar.curve
                ? (ar.from[0] + 2 * ar.curve[0] + ar.to[0]) / 4
                : (ar.from[0] + ar.to[0]) / 2;
              const midY = ar.curve
                ? (ar.from[1] + 2 * ar.curve[1] + ar.to[1]) / 4
                : (ar.from[1] + ar.to[1]) / 2;

              return (
                <g key={`vec-${i}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    strokeDasharray={ar.dashed ? '5 4' : undefined}
                    markerEnd={markerUrl}
                  />
                  {ar.label && (
                    <g>
                      <rect
                        x={midX - (ar.label.length * 3.1 + 8)}
                        y={midY - 9}
                        width={ar.label.length * 6.2 + 16}
                        height="17"
                        rx="5"
                        fill="#020617"
                        fillOpacity="0.88"
                        stroke={strokeColor}
                        strokeWidth="0.9"
                      />
                      <text
                        x={midX}
                        y={midY + 3}
                        textAnchor="middle"
                        fill={ar.side === 'ally' ? '#fde68a' : '#fecdd3'}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="system-ui, sans-serif"
                      >
                        {ar.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Unit Blocks */}
            {currentPhase.units.map((u) => renderUnitNode(u))}
          </svg>
        </div>

        {/* Legend & Active Phase Commentary */}
        <div className="mt-2.5 rounded-xl border border-slate-800/90 bg-slate-950/90 p-3 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold text-amber-300">
              {currentPhase.phaseTitle}
            </span>
            <div className="flex flex-wrap items-center gap-2.5 text-[10.5px] font-bold">
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                Trận thế Quân Ta
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                Soái kỳ / Mũi tiến công
              </span>
              <span className="inline-flex items-center gap-1 text-rose-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block" />
                Đội hình Quân Địch
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentPhase.tacticalNote}
          </p>
        </div>
      </div>
    </div>
  );
};

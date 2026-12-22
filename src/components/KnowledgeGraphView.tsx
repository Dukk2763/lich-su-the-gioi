import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Crown,
  ExternalLink,
  Network,
  Search,
  Swords,
  Trophy,
} from 'lucide-react';
import type { CommanderProfile } from '../data/commanders';
import type { CountryHistoryRecord } from '../data/worldCountriesHistory';
import type { WarRecord } from '../types/history';
import { WORLD_LITERATURE_WORKS } from '../data/worldLiterature';
import {
  getCachedCommanders,
  getCachedCountries,
  getCachedWars,
  loadAllWars,
  loadCommanders,
  loadCountries,
  useIdleDataset,
  type CountriesDataBundle,
} from '../utils/lazyData';
import { normalizeSearchVi } from '../utils/yearParser';

interface KnowledgeGraphViewProps {
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (cmd: CommanderProfile) => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onNavigatePath: (path: string) => void;
}

type NodeKind = 'war' | 'commander' | 'country' | 'literature';

interface GraphNode {
  key: string;
  kind: NodeKind;
  id: string;
  label: string;
  sub: string;
}

const EMPTY_WARS: WarRecord[] = [];
const EMPTY_COMMANDERS: CommanderProfile[] = [];
const EMPTY_COUNTRIES: CountriesDataBundle = { list: [], byId: {} };

const KIND_STYLE: Record<
  NodeKind,
  { fill: string; stroke: string; label: string }
> = {
  war: { fill: '#2a1818', stroke: '#e11d48', label: 'Chiến dịch' },
  commander: { fill: '#1f1c14', stroke: '#d4a853', label: 'Danh tướng' },
  country: { fill: '#141e24', stroke: '#38bdf8', label: 'Quốc gia' },
  literature: { fill: '#16211a', stroke: '#34d399', label: 'Văn học' },
};

const QUICK_SEEDS: { kind: NodeKind; id: string; label: string }[] = [
  { kind: 'war', id: 'dai-viet-mongol-wars', label: 'Đại Việt – Nguyên Mông' },
  { kind: 'war', id: 'three-kingdoms-war', label: 'Tam Quốc & Xích Bích' },
  { kind: 'war', id: 'world-war-ii', label: 'Thế chiến II' },
  { kind: 'war', id: 'napoleonic-wars', label: 'Chiến tranh Napoleon' },
  { kind: 'country', id: 'VNM', label: 'Việt Nam' },
  { kind: 'country', id: 'CHN', label: 'Trung Quốc' },
];

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  onSelectWar,
  onSelectCommander,
  onSelectCountry,
  onNavigatePath,
}) => {
  const wars = useIdleDataset(getCachedWars, loadAllWars, EMPTY_WARS);
  const commanders = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );
  const countries = useIdleDataset(
    getCachedCountries,
    loadCountries,
    EMPTY_COUNTRIES
  );

  const [centerRef, setCenterRef] = useState<{ kind: NodeKind; id: string }>({
    kind: 'war',
    id: 'dai-viet-mongol-wars',
  });
  const [search, setSearch] = useState('');

  // Resolve center node + its 1-hop neighborhood
  const graph = useMemo(() => {
    let center: GraphNode | null = null;
    const neighbors: GraphNode[] = [];
    const seen = new Set<string>();

    const pushNeighbor = (n: GraphNode) => {
      if (seen.has(n.key) || neighbors.length >= 14) return;
      seen.add(n.key);
      neighbors.push(n);
    };

    if (centerRef.kind === 'war') {
      const war = wars.find((w) => w.id === centerRef.id) || wars[0];
      if (war) {
        center = {
          key: `war:${war.id}`,
          kind: 'war',
          id: war.id,
          label: war.name,
          sub: war.dateDisplay,
        };
        seen.add(center.key);

        for (const cmd of commanders) {
          if (cmd.relatedWarIds.includes(war.id)) {
            pushNeighbor({
              key: `commander:${cmd.id}`,
              kind: 'commander',
              id: cmd.id,
              label: cmd.name,
              sub: cmd.lifespan,
            });
          }
        }
        for (const work of WORLD_LITERATURE_WORKS) {
          if (work.relatedWarIds?.includes(war.id)) {
            pushNeighbor({
              key: `literature:${work.id}`,
              kind: 'literature',
              id: work.id,
              label: work.title,
              sub: work.author,
            });
          }
        }
        for (const c of countries.list) {
          if (c.relatedWarIds?.includes(war.id)) {
            pushNeighbor({
              key: `country:${c.id}`,
              kind: 'country',
              id: c.id,
              label: c.name,
              sub: c.capital,
            });
          }
        }
      }
    } else if (centerRef.kind === 'commander') {
      const cmd = commanders.find((c) => c.id === centerRef.id);
      if (cmd) {
        center = {
          key: `commander:${cmd.id}`,
          kind: 'commander',
          id: cmd.id,
          label: cmd.name,
          sub: `${cmd.title} • ${cmd.lifespan}`,
        };
        seen.add(center.key);

        for (const wid of cmd.relatedWarIds) {
          const w = wars.find((x) => x.id === wid);
          if (w) {
            pushNeighbor({
              key: `war:${w.id}`,
              kind: 'war',
              id: w.id,
              label: w.name,
              sub: w.dateDisplay,
            });
          }
        }
        for (const work of WORLD_LITERATURE_WORKS) {
          if (work.relatedCommanderIds?.includes(cmd.id)) {
            pushNeighbor({
              key: `literature:${work.id}`,
              kind: 'literature',
              id: work.id,
              label: work.title,
              sub: work.author,
            });
          }
        }
      }
    } else if (centerRef.kind === 'country') {
      const c = countries.byId[centerRef.id];
      if (c) {
        center = {
          key: `country:${c.id}`,
          kind: 'country',
          id: c.id,
          label: c.name,
          sub: `${c.capital} • ${c.subregion}`,
        };
        seen.add(center.key);

        for (const wid of c.relatedWarIds || []) {
          const w = wars.find((x) => x.id === wid);
          if (w) {
            pushNeighbor({
              key: `war:${w.id}`,
              kind: 'war',
              id: w.id,
              label: w.name,
              sub: w.dateDisplay,
            });
          }
        }
        for (const work of WORLD_LITERATURE_WORKS) {
          if (work.countryIso === c.id) {
            pushNeighbor({
              key: `literature:${work.id}`,
              kind: 'literature',
              id: work.id,
              label: work.title,
              sub: work.author,
            });
          }
        }
      }
    } else if (centerRef.kind === 'literature') {
      const work = WORLD_LITERATURE_WORKS.find((w) => w.id === centerRef.id);
      if (work) {
        center = {
          key: `literature:${work.id}`,
          kind: 'literature',
          id: work.id,
          label: work.title,
          sub: `${work.author} (${work.publishedPeriod})`,
        };
        seen.add(center.key);

        const c = countries.byId[work.countryIso];
        if (c) {
          pushNeighbor({
            key: `country:${c.id}`,
            kind: 'country',
            id: c.id,
            label: c.name,
            sub: c.capital,
          });
        }
        for (const wid of work.relatedWarIds || []) {
          const w = wars.find((x) => x.id === wid);
          if (w) {
            pushNeighbor({
              key: `war:${w.id}`,
              kind: 'war',
              id: w.id,
              label: w.name,
              sub: w.dateDisplay,
            });
          }
        }
        for (const cid of work.relatedCommanderIds || []) {
          const cmd = commanders.find((x) => x.id === cid);
          if (cmd) {
            pushNeighbor({
              key: `commander:${cmd.id}`,
              kind: 'commander',
              id: cmd.id,
              label: cmd.name,
              sub: cmd.lifespan,
            });
          }
        }
      }
    }

    return { center, neighbors };
  }, [centerRef, wars, commanders, countries]);

  const searchSuggestions = useMemo(() => {
    const q = normalizeSearchVi(search);
    if (!q) return [];
    const hits: { kind: NodeKind; id: string; label: string; sub: string }[] = [];
    for (const w of wars) {
      if (normalizeSearchVi(w.name).includes(q)) {
        hits.push({ kind: 'war', id: w.id, label: w.name, sub: w.dateDisplay });
      }
      if (hits.length >= 4) break;
    }
    for (const c of countries.list) {
      if (normalizeSearchVi(c.name).includes(q)) {
        hits.push({ kind: 'country', id: c.id, label: c.name, sub: c.capital });
      }
      if (hits.length >= 8) break;
    }
    for (const cmd of commanders) {
      if (normalizeSearchVi(cmd.name).includes(q)) {
        hits.push({
          kind: 'commander',
          id: cmd.id,
          label: cmd.name,
          sub: cmd.lifespan,
        });
      }
      if (hits.length >= 12) break;
    }
    return hits;
  }, [search, wars, countries.list, commanders]);

  const openDetail = (node: GraphNode) => {
    if (node.kind === 'war') {
      const w = wars.find((x) => x.id === node.id);
      if (w) onSelectWar(w);
    } else if (node.kind === 'commander') {
      const c = commanders.find((x) => x.id === node.id);
      if (c) onSelectCommander(c);
    } else if (node.kind === 'country') {
      const c = countries.byId[node.id];
      if (c) onSelectCountry(c);
    } else if (node.kind === 'literature') {
      onNavigatePath(`/van-hoc-kinh-dien/${node.id}`);
    }
  };

  const W = 900;
  const H = 520;
  const cx = W / 2;
  const cy = H / 2;
  const radiusX = 335;
  const radiusY = 195;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
            <Network className="w-3.5 h-3.5" />
            <span>Đồ thị Tri thức Lịch sử Tương tác</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-100">
            Bản Đồ Mạng Lưới Liên Kết Lịch Sử (Knowledge Graph)
          </h2>
          <p className="text-sm text-stone-400 max-w-3xl">
            Khám phá mạng lưới kết nối giữa Chiến dịch, Danh tướng, Quốc gia và Văn học kinh điển. Nhấp vào bất kỳ nút vệ tinh nào để chuyển tâm đồ thị và mở rộng nhánh tri thức mới.
          </p>
        </div>

        {/* Presets + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-stone-800/80">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_SEEDS.map((seed) => (
              <button
                key={`${seed.kind}:${seed.id}`}
                type="button"
                onClick={() => setCenterRef({ kind: seed.kind, id: seed.id })}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  centerRef.kind === seed.kind && centerRef.id === seed.id
                    ? 'bg-amber-500/15 text-amber-200 border-amber-500/50'
                    : 'bg-[#1b1a17] text-stone-300 border-stone-800 hover:border-stone-700'
                }`}
              >
                {seed.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Đổi tâm đồ thị (Quốc gia, Tướng, Chiến dịch)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#11100f] border border-stone-800 text-xs text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-500/60"
            />
            {searchSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 rounded-lg border border-stone-700 bg-[#181715] shadow-xl max-h-60 overflow-y-auto divide-y divide-stone-800">
                {searchSuggestions.map((hit) => (
                  <button
                    key={`${hit.kind}:${hit.id}`}
                    type="button"
                    onClick={() => {
                      setCenterRef({ kind: hit.kind, id: hit.id });
                      setSearch('');
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-amber-500/15 text-xs cursor-pointer"
                  >
                    <div className="font-semibold text-stone-100 truncate">
                      {hit.label}
                    </div>
                    <div className="text-[10.5px] text-stone-400 truncate">
                      {KIND_STYLE[hit.kind].label} • {hit.sub}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive SVG Graph Canvas */}
      {!graph.center ? (
        <div className="rounded-xl border border-stone-800 bg-[#121110] p-10 text-center text-sm text-stone-400">
          Đang dựng mạng lưới liên kết lịch sử...
        </div>
      ) : (
        <div className="rounded-xl border border-stone-800 bg-[#121110] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              {(['war', 'commander', 'country', 'literature'] as NodeKind[]).map(
                (k) => (
                  <span key={k} className="inline-flex items-center gap-1.5 text-stone-400">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: KIND_STYLE[k].stroke }}
                    />
                    {KIND_STYLE[k].label}
                  </span>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => graph.center && openDetail(graph.center)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Mở hồ sơ: {graph.center.label}
            </button>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full min-w-[640px] h-auto select-none"
            >
              {/* Subtle radial guide */}
              <ellipse
                cx={cx}
                cy={cy}
                rx={radiusX}
                ry={radiusY}
                fill="none"
                stroke="#292723"
                strokeDasharray="4 6"
              />

              {/* Edges */}
              {graph.neighbors.map((n, i) => {
                const angle =
                  (i / Math.max(1, graph.neighbors.length)) * Math.PI * 2 -
                  Math.PI / 2;
                const nx = cx + Math.cos(angle) * radiusX;
                const ny = cy + Math.sin(angle) * radiusY;
                return (
                  <line
                    key={`edge-${n.key}`}
                    x1={cx}
                    y1={cy}
                    x2={nx}
                    y2={ny}
                    stroke={KIND_STYLE[n.kind].stroke}
                    strokeOpacity="0.38"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Center Node */}
              <g
                className="cursor-pointer"
                onClick={() => graph.center && openDetail(graph.center)}
              >
                <rect
                  x={cx - 125}
                  y={cy - 34}
                  width={250}
                  height={68}
                  rx={12}
                  fill={KIND_STYLE[graph.center.kind].fill}
                  stroke={KIND_STYLE[graph.center.kind].stroke}
                  strokeWidth={2.2}
                />
                <text
                  x={cx}
                  y={cy - 6}
                  textAnchor="middle"
                  fill="#fafaf9"
                  fontSize="13"
                  fontWeight="700"
                >
                  {graph.center.label.length > 28
                    ? `${graph.center.label.slice(0, 27)}…`
                    : graph.center.label}
                </text>
                <text
                  x={cx}
                  y={cy + 15}
                  textAnchor="middle"
                  fill="#d6d3d1"
                  fontSize="10.5"
                >
                  {KIND_STYLE[graph.center.kind].label} • {graph.center.sub.slice(0, 28)}
                </text>
              </g>

              {/* Satellite Nodes */}
              {graph.neighbors.map((n, i) => {
                const angle =
                  (i / Math.max(1, graph.neighbors.length)) * Math.PI * 2 -
                  Math.PI / 2;
                const nx = cx + Math.cos(angle) * radiusX;
                const ny = cy + Math.sin(angle) * radiusY;
                const st = KIND_STYLE[n.kind];
                return (
                  <g
                    key={n.key}
                    className="cursor-pointer"
                    onClick={() => setCenterRef({ kind: n.kind, id: n.id })}
                  >
                    <rect
                      x={nx - 88}
                      y={ny - 22}
                      width={176}
                      height={44}
                      rx={8}
                      fill={st.fill}
                      stroke={st.stroke}
                      strokeWidth={1.3}
                    />
                    <text
                      x={nx}
                      y={ny - 3}
                      textAnchor="middle"
                      fill="#f5f5f4"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {n.label.length > 22 ? `${n.label.slice(0, 21)}…` : n.label}
                    </text>
                    <text
                      x={nx}
                      y={ny + 12}
                      textAnchor="middle"
                      fill="#a8a29e"
                      fontSize="9.5"
                    >
                      {st.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Clickable List View of Connected Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-3 border-t border-stone-800">
            {graph.neighbors.map((n) => (
              <div
                key={`list-${n.key}`}
                className="rounded-lg border border-stone-800 bg-[#161513] px-3 py-2 flex items-center justify-between gap-2 text-xs"
              >
                <button
                  type="button"
                  onClick={() => setCenterRef({ kind: n.kind, id: n.id })}
                  className="text-left min-w-0 flex-1 hover:text-amber-300 cursor-pointer"
                >
                  <div className="font-semibold text-stone-100 truncate flex items-center gap-1.5">
                    {n.kind === 'war' && <Swords className="w-3 h-3 text-rose-400 shrink-0" />}
                    {n.kind === 'commander' && <Trophy className="w-3 h-3 text-amber-400 shrink-0" />}
                    {n.kind === 'country' && <Crown className="w-3 h-3 text-sky-400 shrink-0" />}
                    {n.kind === 'literature' && <BookOpen className="w-3 h-3 text-emerald-400 shrink-0" />}
                    <span className="truncate">{n.label}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 truncate">{n.sub}</div>
                </button>
                <button
                  type="button"
                  onClick={() => openDetail(n)}
                  className="px-2 py-1 rounded bg-[#22201c] hover:bg-amber-500 hover:text-stone-950 text-[10.5px] font-semibold text-stone-300 shrink-0 cursor-pointer"
                >
                  Xem
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

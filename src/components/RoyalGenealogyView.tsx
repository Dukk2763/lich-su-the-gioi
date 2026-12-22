import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  GenealogyNodeRecord,
  GenealogyRegionCategory,
  getPolitySuccessionConfig,
  RoyalGenealogyTree,
  SUCCESSION_MODE_META,
} from '../data/royalGenealogies';
import { getAllWorldGenealogyTrees } from '../data/worldDynastiesEngine';
import {
  COUNTRY_BY_ID,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { ALL_WARS } from '../data/wars';
import { MediaItem } from '../data/mediaCatalog';
import { WarRecord } from '../types/history';
import { normalizeSearchVi } from '../utils/yearParser';
import {
  computeKinshipBetweenNodes,
  exportRoyalGenealogyPng,
} from '../utils/exportGenealogyPng';
import { AudioGuideButton } from './AudioGuideButton';
import {
  ArrowDown,
  ArrowLeftRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  GitBranch,
  Globe,
  Info,
  Layers,
  Maximize2,
  Search,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';

interface RoyalGenealogyViewProps {
  initialTreeId?: string | null;
  initialCountryIso?: string | null;
  initialNodeId?: string | null;
  initialOpenKinshipStudio?: boolean;
  onTreeChange?: (treeId: string, countryIso?: string | null) => void;
  onSelectCountryId: (countryIso: string) => void;
  onSelectWar: (war: WarRecord) => void;
  onOpenLightbox?: (items: MediaItem[], index?: number) => void;
}

const QUICK_FEATURED_COUNTRIES: string[] = [
  'VNM',
  'CHN',
  'MNG',
  'JPN',
  'KOR',
  'GBR',
  'FRA',
  'DEU',
  'RUS',
  'IND',
  'IRN',
  'EGY',
  'THA',
  'ESP',
  'ITA',
  'TUR',
  'USA',
];

export const RoyalGenealogyView: React.FC<RoyalGenealogyViewProps> = ({
  initialTreeId = null,
  initialCountryIso = null,
  initialNodeId = null,
  initialOpenKinshipStudio = false,
  onTreeChange,
  onSelectCountryId,
  onSelectWar,
  onOpenLightbox,
}) => {
  const allTrees = useMemo(() => getAllWorldGenealogyTrees(), []);

  // Build map of countryIso -> RoyalGenealogyTree[]
  const treesByCountry = useMemo(() => {
    const map = new Map<string, RoyalGenealogyTree[]>();
    for (const t of allTrees) {
      const list = map.get(t.countryIso) || [];
      list.push(t);
      map.set(t.countryIso, list);
    }
    return map;
  }, [allTrees]);

  const regionCounts = useMemo(() => {
    const counts: Record<GenealogyRegionCategory | 'all', number> = {
      all: allTrees.length,
      vietnam: 0,
      asia: 0,
      europe: 0,
      africa: 0,
      americas: 0,
      oceania: 0,
    };
    for (const t of allTrees) {
      counts[t.regionCategory] = (counts[t.regionCategory] || 0) + 1;
    }
    return counts;
  }, [allTrees]);

  const initialMatchedTree = useMemo(
    () =>
      initialTreeId
        ? allTrees.find((t) => t.id === initialTreeId) || null
        : null,
    [allTrees, initialTreeId]
  );

  const [polityFilter, setPolityFilter] = useState<
    'all' | 'dynasty' | 'modern-leadership'
  >('all');
  const [continentCountrySearch, setContinentCountrySearch] =
    useState<string>('');

  const [regionFilter, setRegionFilter] = useState<
    GenealogyRegionCategory | 'all'
  >(() => {
    if (initialMatchedTree) return initialMatchedTree.regionCategory;
    if (initialCountryIso) {
      const iso = initialCountryIso.toUpperCase();
      const first = allTrees.find((t) => t.countryIso === iso);
      return first ? first.regionCategory : 'all';
    }
    return 'all';
  });
  const [countryFilter, setCountryFilter] = useState<string>(() => {
    if (initialCountryIso) return initialCountryIso.toUpperCase();
    if (initialMatchedTree) return initialMatchedTree.countryIso;
    return 'ALL';
  });
  const [selectedTreeId, setSelectedTreeId] = useState<string>(() => {
    if (initialMatchedTree) {
      return initialMatchedTree.id;
    }
    if (initialCountryIso) {
      const firstOfCountry = allTrees.find(
        (t) => t.countryIso === initialCountryIso.toUpperCase()
      );
      if (firstOfCountry) return firstOfCountry.id;
    }
    return 'tran-dynasty-vietnam';
  });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    initialNodeId
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCardLimit, setVisibleCardLimit] = useState<number>(25);
  const [failedPortraits, setFailedPortraits] = useState<
    Record<string, boolean>
  >({});

  const markPortraitFailed = (url?: string) => {
    if (!url) return;
    setFailedPortraits((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const detailRef = useRef<HTMLDivElement | null>(null);
  const treeCanvasRef = useRef<HTMLDivElement | null>(null);
  const kinshipStudioRef = useRef<HTMLDivElement | null>(null);

  const [showKinshipStudio, setShowKinshipStudio] = useState<boolean>(
    Boolean(initialOpenKinshipStudio)
  );
  const [kinshipNodeAId, setKinshipNodeAId] = useState<string>('');
  const [kinshipNodeBId, setKinshipNodeBId] = useState<string>('');
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);

  useEffect(() => {
    if (initialOpenKinshipStudio) {
      setShowKinshipStudio(true);
      window.setTimeout(() => {
        kinshipStudioRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [initialOpenKinshipStudio]);

  // Sync routed props (Fixes F5 reload bug: always restores the exact country & continent of initialTreeId!)
  useEffect(() => {
    if (initialTreeId) {
      const found = allTrees.find((t) => t.id === initialTreeId);
      if (found) {
        setSelectedTreeId(found.id);
        setPolityFilter('all');
        setCountryFilter(
          initialCountryIso ? initialCountryIso.toUpperCase() : found.countryIso
        );
        setRegionFilter(found.regionCategory);
        if (initialNodeId && found.nodes.some((n) => n.id === initialNodeId)) {
          setSelectedNodeId(initialNodeId);
          [120, 380, 720].forEach((delay) => {
            window.setTimeout(() => {
              document
                .getElementById(`genealogy-node-${initialNodeId}`)
                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, delay);
          });
        }
        return;
      }
    }
    if (initialCountryIso) {
      const iso = initialCountryIso.toUpperCase();
      setCountryFilter(iso);
      const countryList = treesByCountry.get(iso) || [];
      if (countryList.length > 0) {
        setRegionFilter(countryList[0].regionCategory);
        setSelectedTreeId(countryList[0].id);
      }
    }
  }, [initialTreeId, initialCountryIso, initialNodeId, allTrees, treesByCountry]);

  // Countries list filtered by active region (if region !== 'all')
  const { dynasticCountryOptions, nonDynasticCountryOptions } = useMemo(() => {
    const withDyn: Array<{
      id: string;
      name: string;
      flagUrl: string;
      count: number;
      dynastyCount: number;
      modernCount: number;
    }> = [];
    const withoutDyn: Array<{
      id: string;
      name: string;
    }> = [];

    for (const c of WORLD_COUNTRIES_HISTORY) {
      const cTrees = (treesByCountry.get(c.id) || []).filter((t) =>
        polityFilter === 'all'
          ? true
          : polityFilter === 'modern-leadership'
          ? t.polityKind === 'modern-leadership'
          : t.polityKind !== 'modern-leadership'
      );
      const allCTrees = treesByCountry.get(c.id) || [];
      if (cTrees.length > 0) {
        if (
          regionFilter === 'all' ||
          allCTrees[0]?.regionCategory === regionFilter
        ) {
          withDyn.push({
            id: c.id,
            name: c.name,
            flagUrl: c.flagUrl,
            count: cTrees.length,
            dynastyCount: allCTrees.filter(
              (x) => x.polityKind !== 'modern-leadership'
            ).length,
            modernCount: allCTrees.filter(
              (x) => x.polityKind === 'modern-leadership'
            ).length,
          });
        }
      } else if (regionFilter === 'all') {
        withoutDyn.push({ id: c.id, name: c.name });
      }
    }

    withDyn.sort((a, b) => {
      if (a.id === 'VNM') return -1;
      if (b.id === 'VNM') return 1;
      return a.name.localeCompare(b.name, 'vi');
    });
    withoutDyn.sort((a, b) => a.name.localeCompare(b.name, 'vi'));

    return {
      dynasticCountryOptions: withDyn,
      nonDynasticCountryOptions: withoutDyn,
    };
  }, [treesByCountry, regionFilter, polityFilter]);

  const filteredTrees = useMemo(() => {
    return allTrees.filter((t) => {
      if (polityFilter === 'dynasty' && t.polityKind === 'modern-leadership') {
        return false;
      }
      if (
        polityFilter === 'modern-leadership' &&
        t.polityKind !== 'modern-leadership'
      ) {
        return false;
      }
      if (countryFilter !== 'ALL' && t.countryIso !== countryFilter) {
        return false;
      }
      if (
        countryFilter === 'ALL' &&
        regionFilter !== 'all' &&
        t.regionCategory !== regionFilter
      ) {
        return false;
      }
      return true;
    });
  }, [allTrees, countryFilter, regionFilter, polityFilter]);

  // Check if user explicitly selected a country that has 0 monarchies/dynasties
  const selectedEmptyCountry = useMemo(() => {
    if (countryFilter === 'ALL') return null;
    const list = treesByCountry.get(countryFilter) || [];
    if (list.length > 0) return null;
    return COUNTRY_BY_ID[countryFilter] || null;
  }, [countryFilter, treesByCountry]);

  const activeTree: RoyalGenealogyTree | null = useMemo(() => {
    if (selectedEmptyCountry) return null;
    return (
      filteredTrees.find((t) => t.id === selectedTreeId) ||
      filteredTrees[0] ||
      allTrees[0] ||
      null
    );
  }, [selectedEmptyCountry, filteredTrees, selectedTreeId, allTrees]);

  const activePolityConfig = useMemo(
    () => (activeTree ? getPolitySuccessionConfig(activeTree) : null),
    [activeTree]
  );

  // Reset selected node & kinship comparison pair whenever activeTree changes
  useEffect(() => {
    if (!activeTree) return;
    if (
      !selectedNodeId ||
      !activeTree.nodes.some((n) => n.id === selectedNodeId)
    ) {
      setSelectedNodeId(activeTree.nodes[0]?.id || null);
    }
    const hasA = activeTree.nodes.some((n) => n.id === kinshipNodeAId);
    const hasB = activeTree.nodes.some((n) => n.id === kinshipNodeBId);
    if (!hasA || !hasB) {
      const firstId = activeTree.nodes[0]?.id || '';
      const secondIdx = Math.min(
        activeTree.nodes.length - 1,
        Math.max(1, Math.floor(activeTree.nodes.length / 2))
      );
      const secondId = activeTree.nodes[secondIdx]?.id || firstId;
      setKinshipNodeAId(firstId);
      setKinshipNodeBId(secondId);
    }
  }, [activeTree, selectedNodeId, kinshipNodeAId, kinshipNodeBId]);

  const kinshipResult = useMemo(() => {
    if (!showKinshipStudio || !activeTree || !kinshipNodeAId || !kinshipNodeBId) {
      return null;
    }
    return computeKinshipBetweenNodes(activeTree, kinshipNodeAId, kinshipNodeBId);
  }, [showKinshipStudio, activeTree, kinshipNodeAId, kinshipNodeBId]);

  const handleExportPng = async () => {
    if (!activeTree || isExportingPng) return;
    setIsExportingPng(true);
    try {
      await exportRoyalGenealogyPng(activeTree);
    } finally {
      setIsExportingPng(false);
    }
  };

  // Reset internal scroll of the sticky right-hand detail panel whenever user selects a new monarch
  useEffect(() => {
    if (detailRef.current) {
      detailRef.current.scrollTop = 0;
    }
  }, [selectedNodeId, selectedTreeId]);

  const nodeMap = useMemo(
    () =>
      activeTree
        ? Object.fromEntries(activeTree.nodes.map((n) => [n.id, n]))
        : {},
    [activeTree]
  );

  const activeNode: GenealogyNodeRecord | null = useMemo(() => {
    if (!activeTree) return null;
    return selectedNodeId
      ? nodeMap[selectedNodeId] || activeTree.nodes[0] || null
      : activeTree.nodes[0] || null;
  }, [selectedNodeId, nodeMap, activeTree]);

  // Compute ancestor chain, horizontal full siblings, same-generation cousins, and descendants of activeNode
  const {
    ancestorIds,
    ancestorChain,
    fullSiblings,
    cousinPeers,
    siblingIds,
    childNodes,
    descendantIds,
  } = useMemo(() => {
    const ancSet = new Set<string>();
    const chain: GenealogyNodeRecord[] = [];
    let cur = activeNode?.parentNodeId
      ? nodeMap[activeNode.parentNodeId]
      : undefined;
    let guard = 0;
    while (cur && guard < 60) {
      guard++;
      if (ancSet.has(cur.id)) break;
      ancSet.add(cur.id);
      chain.unshift(cur);
      cur = cur.parentNodeId ? nodeMap[cur.parentNodeId] : undefined;
    }

    const fullSibs: GenealogyNodeRecord[] = [];
    const cousins: GenealogyNodeRecord[] = [];
    if (activeNode && activeTree) {
      for (const cand of activeTree.nodes) {
        if (cand.id === activeNode.id) continue;
        if (cand.generation !== activeNode.generation) continue;
        const sameParentId =
          Boolean(activeNode.parentNodeId) &&
          cand.parentNodeId === activeNode.parentNodeId;
        const sameBioParent =
          !activeNode.parentNodeId &&
          Boolean(activeNode.biologicalParentLabel) &&
          cand.biologicalParentLabel === activeNode.biologicalParentLabel;
        if (sameParentId || sameBioParent) {
          fullSibs.push(cand);
        } else {
          cousins.push(cand);
        }
      }
    }
    const sibIdSet = new Set(fullSibs.map((s) => s.id));

    const children =
      activeNode && activeTree
        ? activeTree.nodes.filter((n) => n.parentNodeId === activeNode.id)
        : [];

    const descSet = new Set<string>();
    if (activeTree) {
      const queue = [...children.map((c) => c.id)];
      let dGuard = 0;
      while (queue.length > 0 && dGuard < 200) {
        dGuard++;
        const nid = queue.shift()!;
        if (descSet.has(nid)) continue;
        descSet.add(nid);
        activeTree.nodes
          .filter((n) => n.parentNodeId === nid)
          .forEach((ch) => queue.push(ch.id));
      }
    }

    return {
      ancestorIds: ancSet,
      ancestorChain: chain,
      fullSiblings: fullSibs,
      cousinPeers: cousins,
      siblingIds: sibIdSet,
      childNodes: children,
      descendantIds: descSet,
    };
  }, [activeNode, nodeMap, activeTree]);

  // Open gallery lightbox for monarch portraits in the active dynasty
  const handleZoomMonarchPortrait = (
    targetNode: GenealogyNodeRecord,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    if (
      !onOpenLightbox ||
      !activeTree ||
      !targetNode.portraitUrl ||
      failedPortraits[targetNode.portraitUrl]
    ) {
      return;
    }
    const validPortraitNodes = activeTree.nodes.filter(
      (n) => n.portraitUrl && !failedPortraits[n.portraitUrl]
    );
    const items: MediaItem[] = validPortraitNodes.map((n) => ({
      url: n.portraitUrl!,
      title: `${n.name} (${n.reignOrRolePeriod})`,
      caption: `${n.personalOrTempleName}${
        n.eraNames ? ` • Niên hiệu: ${n.eraNames}` : ''
      } — ${n.relationToParent}. ${n.highlights}`,
      source: `Tư liệu chân dung lịch sử (${activeTree.shortTitle} • Wikipedia / Wikimedia Commons)`,
    }));
    const idx = Math.max(
      0,
      validPortraitNodes.findIndex((n) => n.id === targetNode.id)
    );
    onOpenLightbox(items, idx);
  };

  const activeTreePortraitCount = useMemo(() => {
    if (!activeTree) return 0;
    return activeTree.nodes.filter(
      (n) => n.portraitUrl && !failedPortraits[n.portraitUrl]
    ).length;
  }, [activeTree, failedPortraits]);

  // Group nodes by generation row
  const generationRows = useMemo(() => {
    if (!activeTree) return [];
    const map = new Map<number, GenealogyNodeRecord[]>();
    for (const node of activeTree.nodes) {
      const list = map.get(node.generation) || [];
      list.push(node);
      map.set(node.generation, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [activeTree]);

  // Accent-insensitive global search across ALL 459+ trees & 2,840+ monarchs
  const searchMatches = useMemo(() => {
    const qNorm = normalizeSearchVi(searchQuery);
    if (!qNorm || qNorm.length < 2) return [];
    const tokens = qNorm.split(' ').filter(Boolean);

    const results: Array<{
      tree: RoyalGenealogyTree;
      node?: GenealogyNodeRecord;
      score: number;
    }> = [];

    for (const tree of allTrees) {
      const treeHay = normalizeSearchVi(
        `${tree.title} ${tree.shortTitle} ${tree.countryName} ${tree.countryIso}`
      );
      if (tokens.every((tk) => treeHay.includes(tk))) {
        results.push({
          tree,
          score: treeHay.includes(qNorm) ? 90 : 60,
        });
      }

      for (const node of tree.nodes) {
        const nodeHay = normalizeSearchVi(
          `${node.name} ${node.personalOrTempleName} ${node.eraNames || ''} ${
            tree.countryName
          } ${tree.shortTitle}`
        );
        if (tokens.every((tk) => nodeHay.includes(tk))) {
          const nameNorm = normalizeSearchVi(node.name);
          results.push({
            tree,
            node,
            score: nameNorm.includes(qNorm) ? 120 : 75,
          });
        }
      }
      if (results.length >= 160) break;
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 18);
  }, [searchQuery, allTrees]);

  const totalNodesAllTrees = useMemo(
    () => allTrees.reduce((s, t) => s + t.nodes.length, 0),
    [allTrees]
  );

  // Sibling dynasties of the active tree's country (for chronological Prev/Next dynasty stepping!)
  const activeCountrySiblings = useMemo(() => {
    if (!activeTree) return [];
    return treesByCountry.get(activeTree.countryIso) || [];
  }, [activeTree, treesByCountry]);

  const activeSiblingIndex = useMemo(() => {
    if (!activeTree) return -1;
    return activeCountrySiblings.findIndex((t) => t.id === activeTree.id);
  }, [activeCountrySiblings, activeTree]);

  const handleChooseTree = (tree: RoyalGenealogyTree, scrollToCanvas = false) => {
    setSelectedTreeId(tree.id);
    setSelectedNodeId(tree.nodes[0]?.id || null);
    onTreeChange?.(tree.id, tree.countryIso);
    if (scrollToCanvas) {
      window.setTimeout(() => {
        treeCanvasRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
    }
  };

  const handleSelectCountryFilter = (
    iso: string,
    preserveContinent = false
  ) => {
    setCountryFilter(iso);
    setVisibleCardLimit(25);
    if (iso === 'ALL') {
      const first =
        allTrees.find(
          (t) =>
            (regionFilter === 'all' || t.regionCategory === regionFilter) &&
            (polityFilter === 'all' ||
              (polityFilter === 'modern-leadership'
                ? t.polityKind === 'modern-leadership'
                : t.polityKind !== 'modern-leadership'))
        ) || allTrees[0];
      if (first) {
        setSelectedTreeId(first.id);
        setSelectedNodeId(first.nodes[0]?.id || null);
        onTreeChange?.(first.id, null);
      }
      return;
    }

    const cTrees = (treesByCountry.get(iso) || []).filter((t) =>
      polityFilter === 'all'
        ? true
        : polityFilter === 'modern-leadership'
        ? t.polityKind === 'modern-leadership'
        : t.polityKind !== 'modern-leadership'
    );
    const allCTrees = treesByCountry.get(iso) || [];
    if (!preserveContinent && allCTrees[0]) {
      setRegionFilter(allCTrees[0].regionCategory);
    }
    const chosen = cTrees[0] || allCTrees[0];
    if (chosen) {
      setSelectedTreeId(chosen.id);
      setSelectedNodeId(chosen.nodes[0]?.id || null);
      onTreeChange?.(chosen.id, iso);
    } else {
      onTreeChange?.('', iso);
    }
  };

  const handleSelectRegion = (rk: GenealogyRegionCategory | 'all') => {
    setRegionFilter(rk);
    setContinentCountrySearch('');
    setVisibleCardLimit(25);
    if (rk === 'vietnam') {
      setCountryFilter('VNM');
      const vnTrees = treesByCountry.get('VNM') || [];
      if (vnTrees.length > 0) {
        setSelectedTreeId(vnTrees[0].id);
        setSelectedNodeId(vnTrees[0].nodes[0]?.id || null);
        onTreeChange?.(vnTrees[0].id, 'VNM');
      }
    } else {
      setCountryFilter('ALL');
      const firstInRegion =
        allTrees.find((t) => rk === 'all' || t.regionCategory === rk) ||
        allTrees[0];
      if (firstInRegion) {
        setSelectedTreeId(firstInRegion.id);
        setSelectedNodeId(firstInRegion.nodes[0]?.id || null);
        onTreeChange?.(firstInRegion.id, firstInRegion.countryIso);
      }
    }
  };

  const relatedWars = useMemo(
    () =>
      activeTree
        ? activeTree.relatedWarIds
            .map((id) => ALL_WARS.find((w) => w.id === id))
            .filter((w): w is WarRecord => Boolean(w))
        : [],
    [activeTree]
  );

  // Show ALL dynasties without truncation whenever a specific country is selected!
  const displayedTreeCards = useMemo(() => {
    if (countryFilter !== 'ALL') return filteredTrees;
    return filteredTrees.slice(0, visibleCardLimit);
  }, [countryFilter, filteredTrees, visibleCardLimit]);

  const REGION_TABS: Array<{
    id: GenealogyRegionCategory | 'all';
    label: string;
    count: number;
  }> = [
    { id: 'all', label: 'Toàn Thế Giới', count: regionCounts.all },
    { id: 'vietnam', label: 'Việt Nam', count: regionCounts.vietnam },
    { id: 'asia', label: 'Châu Á & Trung Đông', count: regionCounts.asia },
    { id: 'europe', label: 'Châu Âu & Kavkaz', count: regionCounts.europe },
    { id: 'africa', label: 'Châu Phi', count: regionCounts.africa },
    { id: 'americas', label: 'Châu Mỹ', count: regionCounts.americas },
    { id: 'oceania', label: 'Châu Đại Dương', count: regionCounts.oceania },
  ];

  return (
    <div className="space-y-6">
      {/* Editorial Section Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              <span>Phả hệ Vương triều & Sơ đồ Kế vị</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
              Cây Phả Hệ Vương Triều & Kế Nhiệm 242 Quốc Gia (Đến 12/2026)
            </h2>
            <p className="text-sm text-stone-400 leading-relaxed">
              Bao phủ <strong className="text-stone-200">{allTrees.length} vương triều, hãn quốc, mạc phủ và chính thể hiện đại</strong> của{' '}
              <strong className="text-stone-200">{treesByCountry.size} quốc gia & vùng lãnh thổ</strong>, nối liền từ thời cổ – trung đại đến các nguyên thủ đương nhiệm năm 2026.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg bg-[#11100f] border border-stone-800 p-3">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-amber-300">
                {allTrees.length}
              </div>
              <div className="text-[11px] text-stone-400 mt-0.5">
                Cây phả hệ
              </div>
            </div>
            <div className="rounded-lg bg-[#11100f] border border-stone-800 p-3">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-stone-100">
                {treesByCountry.size}
              </div>
              <div className="text-[11px] text-stone-400 mt-0.5">
                Quốc gia & lãnh thổ
              </div>
            </div>
            <div className="rounded-lg bg-[#11100f] border border-stone-800 p-3">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-stone-100">
                {totalNodesAllTrees.toLocaleString('vi-VN')}
              </div>
              <div className="text-[11px] text-stone-400 mt-0.5">
                Quân chủ & lãnh đạo
              </div>
            </div>
            <div className="rounded-lg bg-[#11100f] border border-stone-800 p-3">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-rose-300">
                {regionCounts.vietnam}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Triều đại Việt Nam
              </div>
            </div>
          </div>
        </div>

        {/* Tier 1: Continent / Region Filter Tabs */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-2">
            {REGION_TABS.map((rt) => {
              const active =
                (rt.id === 'vietnam' && countryFilter === 'VNM') ||
                (rt.id === 'all' &&
                  regionFilter === 'all' &&
                  countryFilter === 'ALL') ||
                (rt.id !== 'vietnam' &&
                  rt.id !== 'all' &&
                  regionFilter === rt.id);
              return (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => handleSelectRegion(rt.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer flex items-center justify-between gap-1.5 ${
                    active
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
                  }`}
                >
                  <span className="truncate">{rt.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono-num shrink-0 ${
                      active
                        ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                        : 'bg-slate-950 text-amber-300'
                    }`}
                  >
                    {rt.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Country Picker Panel when a Continent is selected */}
          {regionFilter !== 'all' && regionFilter !== 'vietnam' && (
            <div className="rounded-2xl border border-amber-500/40 bg-slate-950/90 p-3.5 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    Chọn Quốc gia & Lãnh thổ thuộc{' '}
                    {REGION_TABS.find((r) => r.id === regionFilter)?.label} (
                    {dynasticCountryOptions.length} quốc gia):
                  </span>
                </div>
                <div className="relative sm:w-72">
                  <Search className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={continentCountrySearch}
                    onChange={(e) => setContinentCountrySearch(e.target.value)}
                    placeholder="Lọc nhanh tên nước trong châu lục..."
                    className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-amber-400 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  {continentCountrySearch && (
                    <button
                      type="button"
                      onClick={() => setContinentCountrySearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 max-h-44 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => handleSelectCountryFilter('ALL', true)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition cursor-pointer ${
                    countryFilter === 'ALL'
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900 hover:bg-slate-800 text-amber-200 border-amber-500/35'
                  }`}
                >
                  <span>
                    🌍 Tất cả{' '}
                    {REGION_TABS.find((r) => r.id === regionFilter)?.label}
                  </span>
                </button>

                {dynasticCountryOptions
                  .filter((c) =>
                    !continentCountrySearch.trim()
                      ? true
                      : normalizeSearchVi(`${c.name} ${c.id}`).includes(
                          normalizeSearchVi(continentCountrySearch)
                        )
                  )
                  .map((c) => {
                    const isPicked = countryFilter === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectCountryFilter(c.id, true)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                          isPicked
                            ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                            : 'bg-slate-900/95 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                        }`}
                      >
                        <img
                          src={c.flagUrl}
                          alt={c.name}
                          className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                        />
                        <span>{c.id === 'GBR' ? 'Vương quốc Anh' : c.name}</span>
                        <span
                          className={`font-mono-num text-[10px] ${
                            isPicked
                              ? 'text-slate-950 font-extrabold'
                              : 'text-amber-300'
                          }`}
                        >
                          ({c.count})
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Polity Mode Toggle: All (Dynasties -> Modern 12/2026) vs Royal Dynasties Only vs Modern Leadership Only */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 mr-1">
                Chế độ thể chế:
              </span>
              {[
                {
                  id: 'all' as const,
                  label: `Tất cả: Vương triều → Hiện đại 12/2026 (${allTrees.length})`,
                },
                {
                  id: 'dynasty' as const,
                  label: `👑 Vương triều Quân chủ (${
                    allTrees.filter((t) => t.polityKind !== 'modern-leadership')
                      .length
                  })`,
                },
                {
                  id: 'modern-leadership' as const,
                  label: `🏛️ Lãnh đạo Cận – Hiện đại → 12/2026 (${
                    allTrees.filter((t) => t.polityKind === 'modern-leadership')
                      .length
                  })`,
                },
              ].map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPolityFilter(pm.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition cursor-pointer ${
                    polityFilter === pm.id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700'
                  }`}
                >
                  {pm.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tier 2: All 242 Countries Droplist + Global Search Input */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-center">
            <div className="lg:col-span-6 flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Layers className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={countryFilter}
                  onChange={(e) => handleSelectCountryFilter(e.target.value)}
                  aria-label="Chọn quốc gia để xem đầy đủ các triều đại"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-amber-500/40 hover:border-amber-400 text-xs font-bold text-amber-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="ALL">
                    🌍 Hiển thị tất cả quốc gia trong khu vực ({filteredTrees.length} triều đại)
                  </option>
                  <optgroup
                    label={`Quốc gia & Lãnh thổ có Vương triều / Phả hệ Quân chủ (${dynasticCountryOptions.length} nước)`}
                  >
                    {dynasticCountryOptions.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.id}) — Đầy đủ {c.count} triều đại
                      </option>
                    ))}
                  </optgroup>
                  {nonDynasticCountryOptions.length > 0 && (
                    <optgroup
                      label={`Các nước Cộng hòa / Lãnh thổ không có vương triều thế tập (${nonDynasticCountryOptions.length} mục)`}
                    >
                      {nonDynasticCountryOptions.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.id}) — Không có vương triều (0)
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>

              {countryFilter !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => handleSelectCountryFilter('ALL')}
                  className="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-400 text-xs font-bold text-slate-200 hover:text-rose-200 transition cursor-pointer shrink-0 inline-flex items-center gap-1"
                  title="Bỏ lọc theo quốc gia"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Tất cả</span>
                </button>
              )}
            </div>

            <div className="lg:col-span-6 relative min-w-0">
              <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Tìm bất kỳ Vua, Vương triều hoặc Quốc gia trong ${allTrees.length} phả hệ (hỗ trợ gõ không dấu)...`}
                className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Flag Pills for Major Multi-Dynasty Nations */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="text-[11px] font-bold text-slate-400 mr-1">
              Mở nhanh theo quốc gia:
            </span>
            {QUICK_FEATURED_COUNTRIES.map((iso) => {
              const cObj = COUNTRY_BY_ID[iso];
              const cnt = (treesByCountry.get(iso) || []).length;
              if (!cObj || cnt === 0) return null;
              const isPicked = countryFilter === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => handleSelectCountryFilter(iso)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    isPicked
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <img
                    src={cObj.flagUrl}
                    alt={cObj.name}
                    className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                  />
                  <span>{iso === 'GBR' ? 'Anh' : cObj.name}</span>
                  <span
                    className={`font-mono-num text-[10px] ${
                      isPicked ? 'text-slate-950 font-extrabold' : 'text-amber-300'
                    }`}
                  >
                    ({cnt})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Global Search Instant Dropdown Results */}
        {searchMatches.length > 0 && (
          <div className="rounded-2xl bg-slate-950/95 border border-amber-400/45 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
              <span>
                Kết quả tra cứu nhanh xuyên {allTrees.length} phả hệ ({searchMatches.length} mục khớp nhất):
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Đóng kết quả ✕
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {searchMatches.map(({ tree, node }, idx) => (
                <button
                  key={`${tree.id}-${node?.id || 'tree'}-${idx}`}
                  type="button"
                  onClick={() => {
                    setCountryFilter(tree.countryIso);
                    setSelectedTreeId(tree.id);
                    setSelectedNodeId(node ? node.id : tree.nodes[0]?.id || null);
                    setSearchQuery('');
                    onTreeChange?.(tree.id, tree.countryIso);
                    window.setTimeout(() => {
                      treeCanvasRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }, 60);
                  }}
                  className="text-left rounded-xl bg-slate-900 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400 px-3 py-2 text-xs transition cursor-pointer flex items-center gap-2.5"
                >
                  {node?.portraitUrl && !failedPortraits[node.portraitUrl] ? (
                    <img
                      src={node.portraitUrl}
                      alt={node.name}
                      loading="lazy"
                      onError={() => markPortraitFailed(node.portraitUrl)}
                      className="w-8 h-9 rounded-md object-cover object-top border border-amber-400/50 bg-slate-950 shrink-0"
                    />
                  ) : tree.flagUrl ? (
                    <img
                      src={tree.flagUrl}
                      alt={tree.countryName}
                      className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shrink-0"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <div className="font-extrabold text-white truncate">
                      {node ? node.name : tree.shortTitle}
                    </div>
                    <div className="text-[11px] text-amber-300 truncate">
                      {tree.countryName} • {tree.shortTitle}
                      {node ? ` (${node.reignOrRolePeriod})` : ` (${tree.nodes.length} vua)`}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Country Header Banner & Complete Dynasty Grid */}
        {selectedEmptyCountry ? (
          <div className="rounded-2xl border border-sky-500/40 bg-slate-950/90 p-6 text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-2 text-sky-300 font-extrabold text-sm">
              <Info className="w-5 h-5" />
              <span>
                {selectedEmptyCountry.name} ({selectedEmptyCountry.id}) — Quốc gia / Lãnh thổ không có Vương triều Quân chủ Thế tập
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Theo lịch sử chính thức, <strong>{selectedEmptyCountry.name}</strong> phát triển từ các cộng đồng tự quản bản địa hoặc hải đảo sang chế độ quản trị thuộc địa rồi thiết lập trực tiếp nền <strong>Cộng hòa / Liên bang dân cử</strong> (không trải qua chế độ vương triều cha truyền con nối riêng).
            </p>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-xs text-amber-200/90 max-w-3xl mx-auto">
              <strong>Mạch thể chế lịch sử:</strong> {selectedEmptyCountry.feudalDynastiesSummary}
            </div>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectCountryId(selectedEmptyCountry.id)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Globe className="w-4 h-4" />
                Mở Biên niên sử Tổng thống / Nguyên thủ của {selectedEmptyCountry.name} →
              </button>
              <button
                type="button"
                onClick={() => handleSelectCountryFilter('VNM')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer"
              >
                Quay về 23 Triều đại Việt Nam
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="font-extrabold text-amber-300 flex items-center gap-2">
                <Crown className="w-4 h-4" />
                {countryFilter !== 'ALL' && COUNTRY_BY_ID[countryFilter] ? (
                  <span className="inline-flex items-center gap-2">
                    <img
                      src={COUNTRY_BY_ID[countryFilter].flagUrl}
                      alt={COUNTRY_BY_ID[countryFilter].name}
                      className="w-5 h-3.5 rounded-[2px] object-cover border border-white/30"
                    />
                    <span>
                      Đầy đủ toàn bộ {filteredTrees.length} Vương triều & Chính thể Quân chủ của{' '}
                      <span className="text-white underline decoration-amber-400/60">
                        {COUNTRY_BY_ID[countryFilter].name}
                      </span>{' '}
                      (Xếp theo trình tự niên đại từ Cổ đại → Hiện đại):
                    </span>
                  </span>
                ) : (
                  <span>
                    Danh mục các Vương triều ({displayedTreeCards.length} / {filteredTrees.length} triều đại đang hiển thị — Chọn quốc gia ở trên để xem trọn bộ từng nước):
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {displayedTreeCards.map((tree, idx) => {
                const active = activeTree?.id === tree.id;
                return (
                  <button
                    key={tree.id}
                    type="button"
                    onClick={() => handleChooseTree(tree, true)}
                    className={`text-left rounded-xl p-3 border transition cursor-pointer flex flex-col justify-between gap-1.5 min-w-0 ${
                      active
                        ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow-lg'
                        : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-amber-400/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 text-[10.5px] font-mono-num">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        {countryFilter !== 'ALL' ? (
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-extrabold ${
                              active
                                ? 'bg-slate-950/20 text-slate-950'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            #{idx + 1}
                          </span>
                        ) : tree.flagUrl ? (
                          <img
                            src={tree.flagUrl}
                            alt={tree.countryName}
                            className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                          />
                        ) : (
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/50"
                            style={{ backgroundColor: tree.accentHex }}
                          />
                        )}
                        <span
                          className={`truncate ${
                            active ? 'text-slate-900 font-bold' : 'text-amber-300'
                          }`}
                        >
                          {tree.countryIso === 'GBR' ? 'Vương quốc Anh' : tree.countryName}
                        </span>
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded shrink-0 ${
                          active
                            ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                            : 'bg-slate-950 text-sky-300'
                        }`}
                        title={`${tree.nodes.length} vị quân chủ / nhân vật hoàng tộc`}
                      >
                        {tree.nodes.length} vị
                      </span>
                    </div>

                    <div className="text-xs font-extrabold leading-snug break-words">
                      {tree.shortTitle}
                    </div>

                    <div
                      className={`text-[10.5px] leading-snug truncate flex items-center gap-1 ${
                        active
                          ? 'text-slate-900 font-bold'
                          : 'text-sky-300/95 font-medium'
                      }`}
                      title={`${
                        tree.polityKind === 'modern-leadership'
                          ? 'Thủ đô / Trung tâm'
                          : 'Kinh đô'
                      }: ${tree.capitalDisplay}`}
                    >
                      <span className="shrink-0">🏛️</span>
                      <span className="truncate">
                        {tree.polityKind === 'modern-leadership'
                          ? tree.capitalDisplay.startsWith('Thủ đô')
                            ? tree.capitalDisplay
                            : `Thủ đô: ${tree.capitalDisplay}`
                          : `Kinh đô: ${tree.capitalDisplay}`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1">
                      <div
                        className={`text-[10px] font-mono-num truncate ${
                          active ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {tree.periodDisplay}
                      </div>
                      {tree.polityKind === 'modern-leadership' ? (
                        <span
                          className={`px-1.5 py-0.2 rounded text-[9.5px] font-extrabold shrink-0 ${
                            active
                              ? 'bg-slate-950 text-emerald-300'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                          }`}
                        >
                          Hiện đại → 12/26
                        </span>
                      ) : tree.isDeepMultiBranch ? (
                        <span
                          className={`px-1.5 py-0.2 rounded text-[9.5px] font-extrabold shrink-0 ${
                            active
                              ? 'bg-slate-950 text-amber-300'
                              : 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                          }`}
                        >
                          Đa nhánh
                        </span>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            {countryFilter === 'ALL' && filteredTrees.length > visibleCardLimit && (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setVisibleCardLimit((prev) => prev + 45)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-amber-500/40 text-xs font-extrabold text-amber-300 transition cursor-pointer"
                >
                  Hiển thị thêm +45 triều đại ({filteredTrees.length - visibleCardLimit} triều đại còn lại)
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCardLimit(filteredTrees.length)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition cursor-pointer"
                >
                  Mở toàn bộ {filteredTrees.length} thẻ
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected Dynasty Overview, Sequential Country Stepper & Generational Family Tree */}
      {activeTree && (
        <>
          <div
            id="active-dossier-workspace"
            ref={treeCanvasRef}
            className="scroll-mt-4 rounded-3xl border border-slate-800 bg-[#0d1322] p-5 sm:p-6 shadow-xl space-y-4"
          >
            {/* Chronological Dynasty Stepper within the same Country */}
            {activeCountrySiblings.length > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectCountryFilter(activeTree.countryIso)
                  }
                  className="inline-flex items-center gap-2 font-extrabold text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  {activeTree.flagUrl && (
                    <img
                      src={activeTree.flagUrl}
                      alt={activeTree.countryName}
                      className="w-5 h-3.5 rounded-[2px] object-cover border border-white/30"
                    />
                  )}
                  <span>
                    Chuỗi triều đại {activeTree.countryName}: Triều đại thứ{' '}
                    {activeSiblingIndex + 1} / {activeCountrySiblings.length}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={activeSiblingIndex <= 0}
                    onClick={() => {
                      if (activeSiblingIndex > 0) {
                        handleChooseTree(
                          activeCountrySiblings[activeSiblingIndex - 1]
                        );
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>
                      {activeSiblingIndex > 0
                        ? activeCountrySiblings[activeSiblingIndex - 1].shortTitle
                        : 'Triều đại đầu'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={
                      activeSiblingIndex < 0 ||
                      activeSiblingIndex >= activeCountrySiblings.length - 1
                    }
                    onClick={() => {
                      if (
                        activeSiblingIndex >= 0 &&
                        activeSiblingIndex < activeCountrySiblings.length - 1
                      ) {
                        handleChooseTree(
                          activeCountrySiblings[activeSiblingIndex + 1]
                        );
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-xs font-bold text-amber-200 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>
                      {activeSiblingIndex >= 0 &&
                      activeSiblingIndex < activeCountrySiblings.length - 1
                        ? activeCountrySiblings[activeSiblingIndex + 1].shortTitle
                        : 'Triều đại cuối'}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {/* Top Meta Pills & Action Buttons Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-extrabold text-slate-950"
                    style={{ backgroundColor: activeTree.accentHex }}
                  >
                    {activeTree.periodDisplay}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/40 text-xs font-bold text-sky-200 inline-flex items-center gap-1">
                    🏛️{' '}
                    {activeTree.polityKind === 'modern-leadership'
                      ? activeTree.capitalDisplay.startsWith('Thủ đô')
                        ? activeTree.capitalDisplay
                        : `Thủ đô: ${activeTree.capitalDisplay}`
                      : `Kinh đô: ${activeTree.capitalDisplay}`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono-num text-amber-300">
                    {activeTree.nodes.length}{' '}
                    {activePolityConfig?.personCountSuffix ||
                      'vị quân chủ / hoàng thân'}
                  </span>
                  {activeTreePortraitCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-[11px] font-mono-num text-emerald-300 inline-flex items-center gap-1">
                      <Camera className="w-3 h-3" />
                      {activeTreePortraitCount}/{activeTree.nodes.length} chân dung
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!activePolityConfig?.isNonFeudal && (
                    <button
                      type="button"
                      onClick={() => setShowKinshipStudio((v) => !v)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 ${
                        showKinshipStudio
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-md'
                          : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border-cyan-400/40'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {showKinshipStudio
                        ? 'Đang mở Máy đo huyết thống'
                        : '🧬 Đo huyết thống 2 vua'}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={isExportingPng}
                    onClick={handleExportPng}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-50 text-emerald-200 border border-emerald-400/40 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {isExportingPng
                      ? 'Đang kết xuất PNG 2x...'
                      : activePolityConfig?.exportPngLabel ||
                        '🖼️ Xuất ảnh PNG phả hệ'}
                  </button>
                  <AudioGuideButton
                    compact
                    text={`${activeTree.title}. Quốc gia: ${activeTree.countryName}. Thời kỳ: ${activeTree.periodDisplay}. Kinh đô: ${activeTree.capitalDisplay}. Tổng quan: ${activeTree.historicalOverview}. Quy luật kế vị: ${activeTree.successionRuleSummary}`}
                  />
                  <button
                    type="button"
                    onClick={() => onSelectCountryId(activeTree.countryIso)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    Hồ sơ {activeTree.countryName} →
                  </button>
                </div>
              </div>

              {/* Full-Width Dynasty Title & Historical Overview (No Right-Side Blank Gap) */}
              <div className="w-full space-y-2 pt-0.5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  {activeTree.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed w-full">
                  {activeTree.historicalOverview}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-950/25 border border-amber-500/30 p-3.5 text-xs sm:text-sm text-amber-100/95 leading-relaxed">
              <strong className="text-amber-300">
                {activePolityConfig?.ruleHeader ||
                  '👑 Quy tắc Kế vị & Đặc trưng Huyết thống:'}{' '}
              </strong>
              {activeTree.successionRuleSummary}
            </div>

            {/* Per-Dynasty Filtered Military Campaigns Banner */}
            {relatedWars.length > 0 && (
              <div className="rounded-2xl bg-rose-950/20 border border-rose-500/30 p-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-300 inline-flex items-center gap-1.5 mr-1">
                  <Swords className="w-3.5 h-3.5" />
                  Chiến dịch gắn với riêng {activeTree.shortTitle} ({relatedWars.length}):
                </span>
                {relatedWars.map((w) => {
                  const sy =
                    w.startYear < 0
                      ? `${Math.abs(w.startYear)} TCN`
                      : `${w.startYear}`;
                  const ey =
                    w.endYear < 0
                      ? `${Math.abs(w.endYear)} TCN`
                      : `${w.endYear}`;
                  const yrSpan = w.startYear === w.endYear ? sy : `${sy}–${ey}`;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onSelectWar(w)}
                      className="px-2.5 py-1 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>⚔ {w.name}</span>
                      <span className="px-1.5 py-0.2 rounded bg-slate-950/70 text-[10px] font-mono-num text-amber-300">
                        {yrSpan}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Color Legend Adapted Dynamically to Feudal Dynasty vs Modern / Non-Feudal Polity */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-400 mr-1">
                {activePolityConfig?.legendTitle || 'Chú giải màu kế vị:'}
              </span>
              {(
                activePolityConfig?.visibleModes ||
                (Object.keys(SUCCESSION_MODE_META) as Array<
                  keyof typeof SUCCESSION_MODE_META
                >)
              ).map((mode) => {
                const meta =
                  activePolityConfig?.modes[mode] || SUCCESSION_MODE_META[mode];
                return (
                  <span
                    key={mode}
                    className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                );
              })}
            </div>

            {/* Interactive Kinship Path Calculator Between Any 2 Monarchs */}
            {showKinshipStudio && (
              <div
                ref={kinshipStudioRef}
                className="rounded-2xl border border-cyan-400/45 bg-gradient-to-br from-cyan-950/35 via-slate-950 to-slate-900 p-4 sm:p-5 space-y-4 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/25 pb-3">
                  <div>
                    <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                      <Users className="w-4 h-4 text-cyan-400" />
                      🧬 Máy Đo Quan Hệ Huyết Thống & Tìm Tổ Tiên Chung Gần Nhất (LCA) Giữa 2 Nhân Vật
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Chọn 2 vị vua / hoàng thân bất kỳ trong <strong className="text-amber-300">{activeTree.shortTitle}</strong> để tính chính xác danh xưng họ hàng tiếng Việt, khoảng cách thế hệ và tô sáng mạch máu kết nối trực tiếp trên sơ đồ bên dưới.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowKinshipStudio(false)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Thu gọn
                  </button>
                </div>

                {/* Quick Famous Historical Bloodline Pairs */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="font-bold text-amber-300 mr-1">Cặp huyết thống nổi tiếng:</span>
                  {[
                    {
                      label: 'Bác – Cháu Nhà Trần (Trần Quốc Tuấn ↔ Trần Nhân Tông)',
                      treeId: 'tran-dynasty-vietnam',
                      matchA: 'Trần Quốc Tuấn',
                      matchB: 'Trần Nhân Tông',
                    },
                    {
                      label: 'Ông – Cháu Hậu Lê Sơ (Lê Thái Tổ ↔ Lê Thánh Tông)',
                      treeId: 'hau-le-so-vietnam',
                      matchA: 'Lê Thái Tổ',
                      matchB: 'Lê Thánh Tông',
                    },
                    {
                      label: 'Anh em ruột Nhà Nguyễn (Đồng Khánh ↔ Hàm Nghi)',
                      treeId: 'nguyen-dynasty-vietnam',
                      matchA: 'Đồng Khánh',
                      matchB: 'Hàm Nghi',
                    },
                    {
                      label: 'Chú – Cháu Chiến dịch Tĩnh Nan (Minh Thành Tổ ↔ Kiến Văn Đế)',
                      treeId: 'ming-dynasty-china',
                      matchA: 'Thành Tổ',
                      matchB: 'Huệ Tông',
                    },
                    {
                      label: 'Anh em họ Nhà Minh (Chính Đức ↔ Gia Tĩnh)',
                      treeId: 'ming-dynasty-china',
                      matchA: 'Vũ Tông',
                      matchB: 'Thế Tông',
                    },
                  ].map((preset, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => {
                        const targetTree = allTrees.find((t) => t.id === preset.treeId);
                        if (!targetTree) return;
                        setCountryFilter(targetTree.countryIso);
                        setSelectedTreeId(targetTree.id);
                        const nA =
                          targetTree.nodes.find((n) => n.name.includes(preset.matchA)) ||
                          targetTree.nodes[0];
                        const nB =
                          targetTree.nodes.find((n) => n.name.includes(preset.matchB)) ||
                          targetTree.nodes[targetTree.nodes.length - 1];
                        if (nA && nB) {
                          setKinshipNodeAId(nA.id);
                          setKinshipNodeBId(nB.id);
                          setSelectedNodeId(nA.id);
                        }
                        onTreeChange?.(targetTree.id, targetTree.countryIso);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-400/50 text-slate-200 font-semibold transition cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {/* Selectors A & B */}
                <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
                  <div className="md:col-span-5 space-y-1">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                      Nhân vật A ({activeTree.nodes.length} nhân vật trong triều đại):
                    </label>
                    <select
                      aria-label="Chọn nhân vật A để đo huyết thống"
                      value={kinshipNodeAId}
                      onChange={(e) => setKinshipNodeAId(e.target.value)}
                      className="w-full rounded-xl border border-cyan-500/40 bg-slate-900 px-3 py-2 text-xs font-bold text-white focus:border-cyan-300 focus:outline-none"
                    >
                      {activeTree.nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          [Thế hệ #{n.generation}] {n.name} ({n.reignOrRolePeriod})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-1 flex justify-center">
                    <button
                      type="button"
                      title="Đổi chiều nhân vật A và B"
                      onClick={() => {
                        const tmp = kinshipNodeAId;
                        setKinshipNodeAId(kinshipNodeBId);
                        setKinshipNodeBId(tmp);
                      }}
                      className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 text-amber-300 font-bold text-xs transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="md:col-span-5 space-y-1">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                      Nhân vật B:
                    </label>
                    <select
                      aria-label="Chọn nhân vật B để đo huyết thống"
                      value={kinshipNodeBId}
                      onChange={(e) => setKinshipNodeBId(e.target.value)}
                      className="w-full rounded-xl border border-amber-500/40 bg-slate-900 px-3 py-2 text-xs font-bold text-white focus:border-amber-300 focus:outline-none"
                    >
                      {activeTree.nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          [Thế hệ #{n.generation}] {n.name} ({n.reignOrRolePeriod})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Calculation Result Card */}
                {kinshipResult && (
                  <div className="rounded-xl border border-cyan-400/35 bg-slate-950/90 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                          Kết Luận Danh Xưng Huyết Thống (A đối với B):
                        </div>
                        <div className="text-base sm:text-lg font-black text-amber-300 mt-0.5">
                          👑 {kinshipResult.vietnameseTitleSummary}
                        </div>
                      </div>
                      {kinshipResult.commonAncestorLabel && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-xs font-extrabold text-emerald-300">
                          Tổ tiên chung gần nhất: {kinshipResult.commonAncestorLabel}
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {kinshipResult.detailedExplanation}
                    </p>

                    {kinshipResult.pathNodesOrdered.length > 1 && (
                      <div className="pt-2 border-t border-slate-800">
                        <div className="text-[11px] font-bold text-slate-400 mb-2">
                          Chuỗi mắt xích phả hệ kết nối ({kinshipResult.pathNodesOrdered.length} nhân vật được tô sáng viền ngọc lam trên sơ đồ bên dưới):
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {kinshipResult.pathNodesOrdered.map((pn, idx) => {
                            const isLca =
                              kinshipResult.commonAncestorNode?.id === pn.id;
                            const isEndpoint =
                              pn.id === kinshipResult.nodeA.id ||
                              pn.id === kinshipResult.nodeB.id;
                            return (
                              <React.Fragment key={pn.id}>
                                {idx > 0 && (
                                  <span className="text-cyan-400 font-black text-xs">
                                    →
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => setSelectedNodeId(pn.id)}
                                  className={`px-2.5 py-1 rounded-lg border text-xs font-bold transition cursor-pointer ${
                                    isLca
                                      ? 'bg-emerald-500 text-slate-950 border-emerald-300 font-black'
                                      : isEndpoint
                                      ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400'
                                      : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-cyan-400'
                                  }`}
                                >
                                  {pn.name}{' '}
                                  <span className="opacity-75 text-[10px]">
                                    (TH#{pn.generation})
                                  </span>
                                </button>
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Interactive Generational Tree + Node Dossier Inspector */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Left 8 Cols: Generational Visual Tree */}
            <div className="xl:col-span-8 rounded-3xl border border-slate-800 bg-[#0b101c] p-4 sm:p-6 shadow-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                <div className="text-xs sm:text-sm font-extrabold text-amber-300 flex items-center gap-2">
                  <GitBranch className="w-4 h-4" />
                  <span>
                    {activePolityConfig
                      ? activePolityConfig.diagramHeaderText(
                          generationRows.length,
                          activeTree.nodes.length
                        )
                      : `Sơ Đồ Phả Hệ Theo Huyết Thống (${generationRows.length} thế hệ huyết thống • ${activeTree.nodes.length} vị)`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
                  <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Đang chọn
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />{' '}
                    {activePolityConfig?.isNonFeudal
                      ? 'Tiền nhiệm trước đó'
                      : 'Tổ tiên trực hệ'}
                  </span>
                  {!activePolityConfig?.isNonFeudal && (
                    <span className="inline-flex items-center gap-1 text-violet-300 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-400 inline-block" /> Anh chị em ngang hàng
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-sky-300 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />{' '}
                    {activePolityConfig?.isNonFeudal
                      ? 'Kế nhiệm tiếp theo'
                      : 'Hậu duệ kế tiếp'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {generationRows.map(([genNumber, nodes], rowIdx) => {
                  // Group nodes within this biological generation row by shared parent so brothers/sisters sit inside a connected horizontal bloodline bracket!
                  const parentClusters: Array<{
                    key: string;
                    parentLabel: string | null;
                    items: GenealogyNodeRecord[];
                  }> = [];
                  const clusterIndexByKey = new Map<string, number>();

                  for (const node of nodes) {
                    const pObj = node.parentNodeId
                      ? nodeMap[node.parentNodeId]
                      : null;
                    const groupKey = pObj
                      ? `p:${pObj.id}`
                      : node.biologicalParentLabel
                      ? `b:${node.biologicalParentLabel}`
                      : `s:${node.id}`;
                    const label = pObj
                      ? pObj.name
                      : node.biologicalParentLabel || null;

                    if (clusterIndexByKey.has(groupKey)) {
                      parentClusters[clusterIndexByKey.get(groupKey)!].items.push(
                        node
                      );
                    } else {
                      clusterIndexByKey.set(groupKey, parentClusters.length);
                      parentClusters.push({
                        key: groupKey,
                        parentLabel: label,
                        items: [node],
                      });
                    }
                  }

                  const hasSiblingCluster = parentClusters.some(
                    (c) => c.items.length >= 2
                  );
                  const hasMultipleCousinBranches = parentClusters.length >= 2;

                  const renderMonarchCard = (
                    node: GenealogyNodeRecord,
                    siblingIdx?: number,
                    siblingTotal?: number
                  ) => {
                    const modeMeta =
                      activePolityConfig?.modes[node.successionMode] ||
                      SUCCESSION_MODE_META[node.successionMode];
                    const isSelected = activeNode?.id === node.id;
                    const isOnKinshipPath = Boolean(
                      kinshipResult?.pathNodeIdSet.has(node.id)
                    );
                    const isAncestor = ancestorIds.has(node.id);
                    const isFullSibling = siblingIds.has(node.id);
                    const isDescendant = descendantIds.has(node.id);
                    const parentObj = node.parentNodeId
                      ? nodeMap[node.parentNodeId]
                      : null;
                    const hasValidPortrait = Boolean(
                      node.portraitUrl && !failedPortraits[node.portraitUrl]
                    );

                    let highlightFrame = `bg-slate-900/90 ${modeMeta.borderClass} hover:border-amber-300`;
                    if (isOnKinshipPath) {
                      highlightFrame =
                        'bg-gradient-to-br from-cyan-500/25 via-slate-900 to-emerald-950/40 border-cyan-300 ring-2 ring-cyan-400/75 shadow-lg';
                    } else if (isSelected) {
                      highlightFrame =
                        'bg-gradient-to-br from-amber-500/25 via-slate-900 to-amber-950/40 border-amber-400 ring-2 ring-amber-400/60 shadow-lg';
                    } else if (isAncestor) {
                      highlightFrame =
                        'bg-emerald-950/35 border-emerald-400 ring-1 ring-emerald-400/50';
                    } else if (isFullSibling) {
                      highlightFrame =
                        'bg-violet-950/35 border-violet-400 ring-1 ring-violet-400/50';
                    } else if (isDescendant) {
                      highlightFrame =
                        'bg-sky-950/35 border-sky-400 ring-1 ring-sky-400/50';
                    }

                    return (
                      <div
                        key={node.id}
                        id={`genealogy-node-${node.id}`}
                        className="relative flex flex-col min-w-0 scroll-mt-24"
                      >
                        {activeTree.polityKind !== 'modern-leadership' &&
                          siblingTotal &&
                          siblingTotal >= 2 && (
                            <div className="w-0.5 h-2.5 bg-amber-400/65 mx-auto" />
                          )}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedNodeId(node.id);
                            if (window.innerWidth < 1280) {
                              detailRef.current?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'nearest',
                              });
                            }
                          }}
                          className={`flex-1 text-left rounded-xl border p-2.5 sm:p-3 transition cursor-pointer flex flex-col justify-between gap-2 min-w-0 ${highlightFrame}`}
                        >
                          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                            {hasValidPortrait && (
                              <div className="relative shrink-0 group/portrait">
                                <img
                                  src={node.portraitUrl}
                                  alt={node.name}
                                  loading="lazy"
                                  onError={() =>
                                    markPortraitFailed(node.portraitUrl)
                                  }
                                  className="w-12 h-16 sm:w-14 sm:h-[68px] rounded-lg object-cover object-top border border-amber-400/50 bg-slate-950 shadow-md"
                                />
                                {onOpenLightbox && (
                                  <span
                                    role="button"
                                    tabIndex={0}
                                    title="Phóng to ảnh chân dung"
                                    onClick={(e) =>
                                      handleZoomMonarchPortrait(node, e)
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleZoomMonarchPortrait(node);
                                      }
                                    }}
                                    className="absolute bottom-0.5 right-0.5 p-1 rounded bg-slate-950/85 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-400/40 opacity-85 group-hover/portrait:opacity-100 transition"
                                  >
                                    <Maximize2 className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="space-y-1 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <div className="flex flex-wrap items-center gap-1">
                                  {node.throneOrder && (
                                    <span
                                      className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold border ${modeMeta.badgeClass}`}
                                    >
                                      {node.throneOrder}
                                    </span>
                                  )}
                                  {activeTree.polityKind !==
                                    'modern-leadership' &&
                                    siblingTotal &&
                                    siblingTotal >= 2 &&
                                    typeof siblingIdx === 'number' && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/35 text-[9.5px] font-bold text-amber-200">
                                        ↔ Anh/em #{siblingIdx + 1}
                                      </span>
                                    )}
                                </div>
                                {isOnKinshipPath && (
                                  <span className="px-1.5 py-0.5 rounded bg-cyan-400 text-slate-950 text-[9.5px] font-extrabold">
                                    🧬 Đường nối A↔B
                                  </span>
                                )}
                                {!isOnKinshipPath && isAncestor && (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[9.5px] font-extrabold">
                                    {activeTree.polityKind ===
                                    'modern-leadership'
                                      ? 'Tiền nhiệm'
                                      : 'Tổ tiên trực hệ'}
                                  </span>
                                )}
                                {activeTree.polityKind !==
                                  'modern-leadership' &&
                                  isFullSibling && (
                                    <span className="px-1.5 py-0.5 rounded bg-violet-400 text-slate-950 text-[9.5px] font-extrabold">
                                      Anh/em cùng cha
                                    </span>
                                  )}
                                {isDescendant && (
                                  <span className="px-1.5 py-0.5 rounded bg-sky-400 text-slate-950 text-[9.5px] font-extrabold">
                                    {activeTree.polityKind ===
                                    'modern-leadership'
                                      ? 'Kế nhiệm'
                                      : 'Hậu duệ'}
                                  </span>
                                )}
                              </div>

                              <div className="text-[13px] sm:text-sm font-extrabold text-white leading-snug break-words pt-0.5">
                                {node.name}
                              </div>
                              <div className="text-[11px] font-mono-num text-amber-300 font-semibold">
                                {node.reignOrRolePeriod}
                              </div>
                            </div>
                          </div>

                          {(parentObj || node.biologicalParentLabel) && (
                            <div className="pt-1.5 border-t border-slate-800/80 text-[10.5px] text-slate-300 flex items-center gap-1 truncate">
                              <GitBranch className="w-3 h-3 text-amber-400 shrink-0" />
                              <span className="truncate">
                                {activeTree.polityKind === 'modern-leadership'
                                  ? 'Tiền nhiệm: '
                                  : 'Thân phụ/mẫu: '}
                                <strong className="text-amber-200">
                                  {parentObj
                                    ? parentObj.name
                                    : node.biologicalParentLabel}
                                </strong>
                              </span>
                            </div>
                          )}
                        </button>
                      </div>
                    );
                  };

                  return (
                    <React.Fragment key={genNumber}>
                      {rowIdx > 0 && (
                        <div className="flex items-center justify-center py-0.5">
                          <div className="flex flex-col items-center text-amber-400/70">
                            <div className="w-0.5 h-3 bg-gradient-to-b from-amber-500/60 to-amber-300/80" />
                            <ArrowDown className="w-3.5 h-3.5 -mt-1" />
                          </div>
                        </div>
                      )}

                      <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-amber-500/35 text-amber-300 font-mono-num">
                              {activeTree.polityKind === 'modern-leadership'
                                ? `Chặng kế nhiệm thứ ${genNumber}`
                                : `Thế hệ huyết thống thứ ${genNumber}`}
                            </span>
                            {activeTree.polityKind !== 'modern-leadership' &&
                              hasSiblingCluster && (
                                <span className="px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 inline-flex items-center gap-1">
                                  <ArrowLeftRight className="w-3 h-3" />
                                  Anh chị em ruột xếp ngang
                                </span>
                              )}
                            {activeTree.polityKind !== 'modern-leadership' &&
                              hasMultipleCousinBranches && (
                                <span className="px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/35 text-purple-300">
                                  {parentClusters.length} nhánh đồng thế hệ (con chú – con bác)
                                </span>
                              )}
                          </div>
                          <span className="text-slate-400">
                            {nodes.length} vị
                          </span>
                        </div>

                        {activeTree.polityKind === 'modern-leadership' ? (
                          <div
                            className={`grid gap-2.5 ${
                              nodes.length === 1
                                ? 'grid-cols-1 max-w-xl mx-auto'
                                : nodes.length === 2
                                ? 'grid-cols-1 sm:grid-cols-2'
                                : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
                            }`}
                          >
                            {nodes.map((n) => renderMonarchCard(n))}
                          </div>
                        ) : parentClusters.length === 1 &&
                          parentClusters[0].items.length === 1 ? (
                          <div className="grid grid-cols-1 max-w-xl mx-auto">
                            {renderMonarchCard(parentClusters[0].items[0])}
                          </div>
                        ) : (
                          <div
                            className={`grid gap-3 items-start ${
                              parentClusters.length === 1
                                ? 'grid-cols-1'
                                : 'grid-cols-1 lg:grid-cols-2'
                            }`}
                          >
                            {parentClusters.map((cluster) => {
                              if (cluster.items.length === 1) {
                                return (
                                  <div
                                    key={cluster.key}
                                    className="rounded-xl border border-slate-800/80 bg-slate-900/35 p-2 space-y-1.5"
                                  >
                                    {cluster.parentLabel && (
                                      <div className="text-[10.5px] font-bold text-slate-400 px-1 truncate">
                                        ↳ Nhánh con của{' '}
                                        <span className="text-amber-300">
                                          {cluster.parentLabel}
                                        </span>
                                      </div>
                                    )}
                                    {renderMonarchCard(cluster.items[0])}
                                  </div>
                                );
                              }

                              return (
                                <div
                                  key={cluster.key}
                                  className={`rounded-xl border border-amber-400/35 bg-amber-500/[0.035] p-2.5 space-y-1 ${
                                    parentClusters.length >= 2 &&
                                    cluster.items.length >= 3
                                      ? 'lg:col-span-2'
                                      : ''
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-extrabold text-amber-200 text-center pb-1">
                                    <ArrowLeftRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                    <span>
                                      Nhánh {cluster.items.length} anh chị em ruột ngang hàng
                                      {cluster.parentLabel
                                        ? ` (Con của ${cluster.parentLabel})`
                                        : ''}
                                    </span>
                                  </div>
                                  {/* Visual Horizontal Bloodline Crossbar ┌────┴────┐ */}
                                  <div className="mx-6 border-t-2 border-x-2 border-amber-400/55 h-2 rounded-t-md" />
                                  <div
                                    className={`grid gap-2.5 -mt-1 ${
                                      cluster.items.length === 2
                                        ? 'grid-cols-1 sm:grid-cols-2'
                                        : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                                    }`}
                                  >
                                    {cluster.items.map((item, sIdx) =>
                                      renderMonarchCard(
                                        item,
                                        sIdx,
                                        cluster.items.length
                                      )
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Cols: Detailed Bloodline & Reign Inspector (Independently Scrollable Sticky Panel) */}
            <div
              ref={detailRef}
              className="xl:col-span-4 xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:overscroll-contain xl:pb-16 rounded-3xl border border-amber-500/40 bg-gradient-to-br from-[#131b2e] to-[#0a0f1a] p-5 sm:p-6 shadow-2xl space-y-4 [scrollbar-width:thin] [scrollbar-color:#d4a853_#0b0e15]"
            >
              {activeNode && (
                <>
                  <div className="space-y-3 pb-3 border-b border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                          (
                            activePolityConfig?.modes[
                              activeNode.successionMode
                            ] || SUCCESSION_MODE_META[activeNode.successionMode]
                          ).badgeClass
                        }`}
                      >
                        {
                          (
                            activePolityConfig?.modes[
                              activeNode.successionMode
                            ] || SUCCESSION_MODE_META[activeNode.successionMode]
                          ).label
                        }
                      </span>
                      <span className="text-xs font-mono-num font-bold text-amber-300">
                        {activePolityConfig?.isNonFeudal
                          ? activeNode.throneOrder || 'Nhiệm kỳ'
                          : `Thế hệ #${activeNode.generation}`}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5">
                      {activeNode.portraitUrl &&
                        !failedPortraits[activeNode.portraitUrl] && (
                          <button
                            type="button"
                            onClick={(e) =>
                              handleZoomMonarchPortrait(activeNode, e)
                            }
                            title="Nhấn để phóng to ảnh chân dung"
                            className="relative group shrink-0 rounded-2xl overflow-hidden border-2 border-amber-400/60 bg-slate-950 shadow-xl cursor-zoom-in"
                          >
                            <img
                              src={activeNode.portraitUrl}
                              alt={activeNode.name}
                              onError={() =>
                                markPortraitFailed(activeNode.portraitUrl)
                              }
                              className="w-24 h-32 sm:w-28 sm:h-36 object-cover object-top group-hover:scale-105 transition duration-300"
                            />
                            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent px-1.5 py-1 text-[9.5px] font-bold text-amber-200 flex items-center justify-center gap-1">
                              <Maximize2 className="w-2.5 h-2.5" />
                              Phóng to
                            </span>
                          </button>
                        )}

                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h4 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                          {activeNode.name}
                        </h4>
                        <div className="text-xs text-amber-200 font-semibold">
                          {activeNode.personalOrTempleName}
                        </div>
                        <div className="text-xs font-mono-num text-sky-300">
                          {activePolityConfig?.tenureLabel ||
                            'Trị vì / Nắm quyền:'}{' '}
                          <strong>{activeNode.reignOrRolePeriod}</strong>
                        </div>
                        {activeNode.eraNames && (
                          <div className="text-xs text-slate-300">
                            <strong className="text-amber-300">
                              Niên hiệu:{' '}
                            </strong>
                            {activeNode.eraNames}
                          </div>
                        )}

                        <div className="pt-1">
                          <AudioGuideButton
                            compact
                            text={`${activeNode.name}. ${activeNode.personalOrTempleName}. Thời gian: ${activeNode.reignOrRolePeriod}. Quan hệ phả hệ: ${activeNode.relationToParent}. Dấu ấn lịch sử: ${activeNode.highlights}`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Historical Highlights (Placed directly below header so key deeds are immediately visible without scrolling) */}
                  <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-1.5 text-xs">
                    <div className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Sự Nghiệp, Công Trạng & Biến Cố
                    </div>
                    <p className="text-slate-200 leading-relaxed text-xs sm:text-[13px]">
                      {activeNode.highlights}
                    </p>
                  </div>

                  {/* Bloodline / Succession Relation Box */}
                  <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-3.5 space-y-2 text-xs">
                    <div className="font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {activeTree.polityKind === 'modern-leadership'
                        ? 'Trình Tự Kế Nhiệm Chính Thể'
                        : 'Quan Hệ Huyết Thống & Kế Vị'}
                    </div>
                    <p className="text-slate-200 leading-relaxed">
                      {activeNode.relationToParent}
                    </p>

                    {ancestorChain.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-1">
                        <div className="text-[11px] font-bold text-emerald-300">
                          {activeTree.polityKind === 'modern-leadership'
                            ? `Các đời lãnh đạo tiền nhiệm trước đó (${ancestorChain.length}):`
                            : `Mạch tổ tiên / tiền nhiệm trực tiếp (${ancestorChain.length}):`}
                        </div>
                        <div className="flex flex-wrap items-center gap-1 max-h-32 overflow-y-auto pr-1">
                          {ancestorChain.map((anc) => (
                            <React.Fragment key={anc.id}>
                              <button
                                type="button"
                                onClick={() => setSelectedNodeId(anc.id)}
                                className="px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 text-[11px] font-bold text-emerald-200 cursor-pointer"
                              >
                                {anc.name}
                              </button>
                              <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
                            </React.Fragment>
                          ))}
                          <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 text-[11px] font-extrabold">
                            {activeNode.name}
                          </span>
                        </div>
                      </div>
                    )}

                    {activeTree.polityKind !== 'modern-leadership' &&
                      (fullSiblings.length > 0 || cousinPeers.length > 0) && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                        {fullSiblings.length > 0 && (
                          <div className="space-y-1">
                            <div className="text-[11px] font-bold text-violet-300">
                              Anh chị em ruột ngang hàng cùng cha/mẹ ({fullSiblings.length}):
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {fullSiblings.map((sib) => (
                                <button
                                  key={sib.id}
                                  type="button"
                                  onClick={() => setSelectedNodeId(sib.id)}
                                  className="px-2 py-1 rounded-lg bg-violet-500/15 hover:bg-violet-500/30 border border-violet-400/40 text-[11px] font-bold text-violet-200 cursor-pointer"
                                >
                                  ↔ {sib.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {cousinPeers.length > 0 && (
                          <div className="space-y-1">
                            <div className="text-[11px] font-bold text-purple-300">
                              Anh chị em họ đồng Thế hệ #{activeNode.generation} ({cousinPeers.length}):
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {cousinPeers.map((cs) => (
                                <button
                                  key={cs.id}
                                  type="button"
                                  onClick={() => setSelectedNodeId(cs.id)}
                                  className="px-2 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/30 border border-purple-400/35 text-[11px] font-bold text-purple-200 cursor-pointer"
                                >
                                  ≈ {cs.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {childNodes.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-1">
                        <div className="text-[11px] font-bold text-sky-300">
                          {activeTree.polityKind === 'modern-leadership'
                            ? `Lãnh đạo kế nhiệm trực tiếp:`
                            : `Con ruột / Hậu duệ thế hệ kế tiếp (${childNodes.length}):`}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {childNodes.map((ch) => (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => setSelectedNodeId(ch.id)}
                              className="px-2 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 border border-sky-500/40 text-[11px] font-bold text-sky-200 cursor-pointer"
                            >
                              ↳ {ch.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Related Wars */}
                  {relatedWars.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-bold uppercase text-rose-300 flex items-center gap-1">
                        <Swords className="w-3.5 h-3.5" />
                        Chiến dịch gắn với riêng {activeTree.shortTitle} ({relatedWars.length}):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedWars.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => onSelectWar(w)}
                            className="px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-bold transition cursor-pointer"
                          >
                            ⚔ {w.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

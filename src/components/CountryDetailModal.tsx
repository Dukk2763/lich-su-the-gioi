import React, { useEffect, useRef, useState } from 'react';
import {
  CONTINENT_META,
  CountryHistoryRecord,
  STAGE_CATEGORY_META,
} from '../data/worldCountriesHistory';
import { ALL_WARS } from '../data/wars';
import { WarRecord } from '../types/history';
import { CommanderProfile, HISTORICAL_COMMANDERS } from '../data/commanders';
import { FLAG_REGISTRY } from '../data/warFlags';
import { MediaItem } from '../data/mediaCatalog';
import {
  X,
  MapPin,
  Crown,
  BookOpen,
  Swords,
  Shield,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Globe,
  Calendar,
  ListChecks,
  Users,
  ZoomIn,
  Star,
  Printer,
  BarChart3,
  LayoutGrid,
  GitBranch,
} from 'lucide-react';
import { getGenealogyTreesForCountry } from '../data/worldDynastiesEngine';
import { useBookmarks } from '../utils/bookmarks';
import {
  classifyCountryTerminology,
  classifyMilestoneTerminology,
  classifyPolityGroup,
} from '../utils/polityTerminology';
import { resolveMonarchPersonalSpan } from '../utils/yearParser';
import { AudioGuideButton } from './AudioGuideButton';
import type { CountryRulerRouteFocus } from '../utils/router';

interface CountryDetailModalProps {
  country: CountryHistoryRecord;
  focusRulerTarget?: CountryRulerRouteFocus | null;
  onClose: () => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onOpenLightbox: (items: MediaItem[], index?: number) => void;
  onNavigateCountry?: (dir: 'prev' | 'next') => void;
  onOpenCountryGenealogy?: (countryIso: string) => void;
}

const ENTITY_TYPE_LABEL: Record<CountryHistoryRecord['entityType'], string> = {
  sovereign: 'Quốc gia có chủ quyền',
  'observer-special': 'Quốc gia quan sát viên / Thực thể đặc biệt',
  territory: 'Vùng lãnh thổ tự trị / Hải ngoại',
};

export function buildCountryHeraldryMedia(
  country: CountryHistoryRecord
): MediaItem[] {
  const historicalFlag = country.historicalFlagCode
    ? FLAG_REGISTRY[country.historicalFlagCode]
    : undefined;

  const items: MediaItem[] = [
    {
      url: country.flagUrl,
      title: `Quốc kỳ Chính thức Hiện hành — ${country.name} (${country.id})`,
      caption: `${country.officialOrFullName} (${country.englishName}) • Thủ đô / Trung tâm: ${country.capital} • Khu vực: ${country.subregion}.`,
      source: 'Quốc kỳ tiêu chuẩn hiện hành (Vector SVG / Lưu trữ Quốc gia)',
    },
    {
      url: country.coatOfArmsUrl,
      title: `Quốc huy / Huy hiệu Nhà nước Chính thức — ${country.name} (${country.id})`,
      caption: `Quốc huy / Biểu trưng chính thức của ${country.officialOrFullName} (${country.englishName}). Có thể dùng nút Nền sáng / Nền tối ở góc trên để quan sát rõ từng chi tiết.`,
      source: 'Lưu trữ Quốc huy & Biểu trưng Quốc gia (Wikimedia Commons)',
    },
  ];

  if (historicalFlag) {
    items.push({
      url: historicalFlag.url,
      title: `${historicalFlag.name} (${historicalFlag.countryName})`,
      caption: `Kỳ hiệu lịch sử & quân sự gắn với tiến trình phát triển của ${country.name}.`,
      source: 'Lưu trữ Kỳ hiệu Lịch sử & Quân sự',
    });
  }

  return items;
}

export const CountryDetailModal: React.FC<CountryDetailModalProps> = ({
  country,
  focusRulerTarget = null,
  onClose,
  onSelectWar,
  onSelectCommander,
  onOpenLightbox,
  onNavigateCountry,
  onOpenCountryGenealogy,
}) => {
  const countryGenealogyCount = React.useMemo(
    () => getGenealogyTreesForCountry(country.id).length,
    [country.id]
  );
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const savedCountry = isBookmarked('country', country.id);
  // Auto-collapse all timeline periods by default; user clicks "Xem chi tiết" to expand
  const [expandedSet, setExpandedSet] = useState<Set<number>>(() => new Set());
  const [collapsedRulerFrames, setCollapsedRulerFrames] = useState<Set<string>>(
    new Set()
  );
  const [rulerDisplayMode, setRulerDisplayMode] = useState<'cards' | 'bars'>(
    'cards'
  );

  // Build list of all dynasty / leader frame keys across this country
  const allRulerFrameKeys = React.useMemo(() => {
    const keys: string[] = [];
    country.timeline.forEach((item, idx) => {
      if (item.dynasties && item.dynasties.length > 0) {
        item.dynasties.forEach((_, dIdx) => {
          keys.push(`${idx}-dyn-${dIdx}`);
        });
      } else if (item.rulers && item.rulers.length > 0) {
        keys.push(`${idx}-rulers`);
      }
    });
    return keys;
  }, [country.timeline]);

  useEffect(() => {
    setExpandedSet(new Set());
    setCollapsedRulerFrames(new Set());
    if (!focusRulerTarget) {
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [country.id, country.timeline]);

  // Auto-expand milestone & dynasty frame and scroll smoothly directly to the searched monarch / leader card!
  useEffect(() => {
    if (!focusRulerTarget) return;
    setRulerDisplayMode('cards');
    setExpandedSet((prev) => {
      const next = new Set(prev);
      next.add(focusRulerTarget.milestoneIdx);
      return next;
    });
    const frameKey =
      focusRulerTarget.dynastyIdx !== undefined
        ? `${focusRulerTarget.milestoneIdx}-dyn-${focusRulerTarget.dynastyIdx}`
        : `${focusRulerTarget.milestoneIdx}-rulers`;
    setCollapsedRulerFrames((prev) => {
      if (!prev.has(frameKey)) return prev;
      const next = new Set(prev);
      next.delete(frameKey);
      return next;
    });

    const domId = `country-ruler-${focusRulerTarget.milestoneIdx}-${
      focusRulerTarget.dynastyIdx ?? 'plain'
    }-${focusRulerTarget.rulerIdx}`;

    const timers = [70, 240, 520].map((delay) =>
      window.setTimeout(() => {
        const el = document.getElementById(domId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, delay)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [country.id, focusRulerTarget]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const toggleMilestone = (idx: number) => {
    setExpandedSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const allExpanded = expandedSet.size === country.timeline.length;
  const toggleAllMilestones = () => {
    if (allExpanded) {
      setExpandedSet(new Set());
    } else {
      setExpandedSet(new Set(country.timeline.map((_, i) => i)));
    }
  };

  const toggleRulerFrame = (frameKey: string) => {
    setCollapsedRulerFrames((prev) => {
      const next = new Set(prev);
      if (next.has(frameKey)) {
        next.delete(frameKey);
      } else {
        next.add(frameKey);
      }
      return next;
    });
  };

  const allRulerFramesCollapsed =
    allRulerFrameKeys.length > 0 &&
    collapsedRulerFrames.size >= allRulerFrameKeys.length;

  const toggleAllRulerFrames = () => {
    if (allRulerFramesCollapsed) {
      setCollapsedRulerFrames(new Set());
    } else {
      setCollapsedRulerFrames(new Set(allRulerFrameKeys));
    }
  };

  const continentMeta = CONTINENT_META[country.continentId];
  const historicalFlag = country.historicalFlagCode
    ? FLAG_REGISTRY[country.historicalFlagCode]
    : undefined;
  const heraldryMedia = buildCountryHeraldryMedia(country);

  const totalCountryRulers = country.timeline.reduce(
    (sum, m) =>
      sum +
      (m.dynasties && m.dynasties.length > 0
        ? m.dynasties.reduce((s2, d) => s2 + d.monarchs.length, 0)
        : m.rulers.length),
    0
  );

  const countryTerms = React.useMemo(
    () => classifyCountryTerminology(country),
    [country]
  );

  const linkedWars = country.relatedWarIds
    .map((id) => ALL_WARS.find((w) => w.id === id))
    .filter(Boolean) as WarRecord[];

  const linkedCommanders = country.relatedCommanderIds
    .map((id) => HISTORICAL_COMMANDERS.find((c) => c.id === id))
    .filter(Boolean) as CommanderProfile[];

  return (
    <div
      ref={scrollRef}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[48] flex items-start justify-center bg-black/80 backdrop-blur-md overflow-y-auto p-2 sm:p-6 cursor-pointer"
      title="Nhấp ra ngoài khung để đóng hồ sơ quốc gia"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        title=""
        className="relative w-full max-w-5xl my-3 sm:my-7 rounded-2xl border border-amber-500/40 bg-[#0b101d] shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden cursor-default"
      >
        {/* Sticky Top Header (No scroll-to-top button inside modal) */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#101728]/95 backdrop-blur-md border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold border ${continentMeta.badgeClass}`}
            >
              {continentMeta.shortLabel} • {country.subregion}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700">
              {ENTITY_TYPE_LABEL[country.entityType]}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/35">
              {countryTerms.topRulerBadge(totalCountryRulers)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {onNavigateCountry && (
              <div className="hidden sm:flex items-center gap-1 mr-1">
                <button
                  type="button"
                  onClick={() => onNavigateCountry('prev')}
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                  title="Quốc gia trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateCountry('next')}
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                  title="Quốc gia kế tiếp"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <AudioGuideButton
              compact
              text={`${country.name}. Tên chính thức: ${country.officialOrFullName}. Thủ đô: ${country.capital}, thuộc khu vực ${country.subregion}. Tổng quan lịch sử: ${country.overview}. ${countryTerms.audioLineageIntro}: ${country.feudalDynastiesSummary}`}
            />
            <button
              type="button"
              onClick={() => window.print()}
              title="In hoặc Lưu hồ sơ quốc gia ra PDF"
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-sky-500/20 text-sky-300 border border-sky-500/35 text-xs font-semibold transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xuất PDF</span>
            </button>
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  type: 'country',
                  id: country.id,
                  title: country.name,
                  subtitle: `Thủ đô: ${country.capital} • ${country.subregion}`,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition text-xs font-semibold cursor-pointer ${
                savedCountry
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800/90 hover:bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}
              title="Lưu vào Tủ hồ sơ nghiên cứu cá nhân"
            >
              <Star className={`w-3.5 h-3.5 ${savedCountry ? 'fill-slate-950' : ''}`} />
              {savedCountry ? 'Đã lưu' : 'Lưu hồ sơ'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-700 transition text-xs font-semibold cursor-pointer"
            >
              <X className="w-4 h-4" />
              Đóng hồ sơ
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Official Flag + National Coat of Arms (Quốc huy) — Clickable to Enlarge! */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-slate-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Side-by-side Clickable Official Current National Flag & National Coat of Arms */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(heraldryMedia, 0)}
                  title={`Nhấp để phóng to Quốc kỳ ${country.name}`}
                  className="group relative flex flex-col items-center gap-1.5 bg-slate-950/90 hover:bg-slate-900 border border-slate-700 hover:border-amber-400 rounded-xl p-2.5 transition cursor-zoom-in"
                >
                  <div className="relative">
                    <img
                      src={country.flagUrl}
                      alt={`Quốc kỳ ${country.name}`}
                      className="w-24 h-16 sm:w-28 sm:h-18 rounded-lg object-contain bg-slate-900 border border-white/20 shadow-md group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-slate-950/90 text-amber-300 border border-amber-400/50 group-hover:bg-amber-500 group-hover:text-slate-950 transition shadow">
                      <ZoomIn className="w-3 h-3" />
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-200 group-hover:text-amber-300">
                    Quốc kỳ (Ấn phóng to)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(heraldryMedia, 1)}
                  title={`Nhấp để phóng to Quốc huy ${country.name}`}
                  className="group relative flex flex-col items-center gap-1.5 bg-slate-950/90 hover:bg-slate-900 border border-amber-500/35 hover:border-amber-400 rounded-xl p-2.5 transition cursor-zoom-in"
                >
                  <div className="relative w-18 h-16 sm:w-20 sm:h-18 rounded-lg bg-white/95 p-1.5 flex items-center justify-center shadow-md">
                    <img
                      src={country.coatOfArmsUrl}
                      alt={`Quốc huy ${country.name}`}
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-slate-950/90 text-amber-300 border border-amber-400/50 group-hover:bg-amber-500 group-hover:text-slate-950 transition shadow">
                      <ZoomIn className="w-3 h-3" />
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 group-hover:text-amber-200">
                    Quốc huy (Ấn phóng to)
                  </span>
                </button>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num text-amber-300 font-semibold">
                  <span>Mã ISO: {country.id}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-sky-300">
                    <MapPin className="w-3.5 h-3.5" />
                    Thủ đô / Trung tâm: {country.capital}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 leading-tight">
                  {country.name}
                </h2>
                <div className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {country.officialOrFullName}
                </div>
                <div className="text-xs text-slate-400 italic">
                  Tên quốc tế: {country.englishName} ({country.lat.toFixed(2)}°,{' '}
                  {country.lng.toFixed(2)}°)
                </div>
              </div>
            </div>

            {historicalFlag && (
              <button
                type="button"
                onClick={() => onOpenLightbox(heraldryMedia, 2)}
                title={`Nhấp để phóng to ${historicalFlag.name}`}
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-400 self-start lg:self-center shrink-0 transition cursor-zoom-in group"
              >
                <img
                  src={historicalFlag.url}
                  alt={historicalFlag.countryName}
                  className="w-9 h-6 rounded object-cover border border-white/20"
                />
                <div className="text-xs text-left">
                  <div className="text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1">
                    <span>
                      {countryTerms.hasMonarchy
                        ? 'Kỳ hiệu triều đại / quân sự'
                        : 'Kỳ hiệu lịch sử / quân sự'}
                    </span>
                    <ZoomIn className="w-3 h-3 opacity-80 group-hover:opacity-100" />
                  </div>
                  <div className="text-slate-200 font-semibold">
                    {historicalFlag.countryName}
                  </div>
                </div>
              </button>
            )}
          </div>

          {/* Overview */}
          <div className="rounded-2xl bg-[#111829] border border-slate-800 p-5 space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Tổng Quan Bản Sắc Văn Minh & Vị Thế Lịch Sử
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              {country.overview}
            </p>
          </div>

          {/* Dynamic Lineage / Polity Progression Summary */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-950/35 via-purple-950/25 to-[#111829] border border-amber-500/35 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                {countryTerms.hasMonarchy ? (
                  <Crown className="w-4 h-4 shrink-0" />
                ) : (
                  <Users className="w-4 h-4 shrink-0" />
                )}
                <span>{countryTerms.lineageBannerTitle}</span>
              </h3>

              {countryGenealogyCount > 0 && onOpenCountryGenealogy && (
                <button
                  type="button"
                  onClick={() => onOpenCountryGenealogy(country.id)}
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition cursor-pointer"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>
                    Xem Cây Phả Hệ Đầy Đủ {countryGenealogyCount} Triều Đại Của {country.name} →
                  </span>
                </button>
              )}
            </div>
            <p className="text-sm font-medium text-amber-100/95 leading-relaxed">
              {country.feudalDynastiesSummary}
            </p>
          </div>

          {/* Interactive Clickable Chronological Timeline */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    {countryTerms.timelineHeading(
                      country.timeline.length,
                      totalCountryRulers
                    )}
                  </span>
                </h3>
                <p className="text-xs text-amber-300/90 mt-0.5">
                  {countryTerms.timelineSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Switch between Detailed Cards vs Visual Reign-Duration Bar Chart */}
                <div className="no-print inline-flex items-center rounded-xl bg-slate-950 border border-slate-700 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setRulerDisplayMode('cards')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                      rulerDisplayMode === 'cards'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    Thẻ chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => setRulerDisplayMode('bars')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
                      rulerDisplayMode === 'bars'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    {countryTerms.barChartButtonLabel}
                  </button>
                </div>

                {allRulerFrameKeys.length > 0 && (
                  <button
                    type="button"
                    onClick={toggleAllRulerFrames}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-purple-500/20 border border-purple-500/40 text-xs font-bold text-purple-200 transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    {countryTerms.hasMonarchy ? (
                      <Crown className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    {countryTerms.collapseAllFramesLabel(allRulerFramesCollapsed)}
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleAllMilestones}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-amber-500/40 text-xs font-bold text-amber-300 transition cursor-pointer"
                >
                  {allExpanded
                    ? 'Thu gọn tất cả thời kỳ'
                    : 'Mở rộng tất cả thời kỳ'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {country.timeline.map((item, idx) => {
                const stageMeta = STAGE_CATEGORY_META[item.stageCategory];
                const isExpanded = expandedSet.has(idx);
                const milestoneTerms = classifyMilestoneTerminology(item, country);
                const stageBadgeLabel =
                  item.stageCategory === 'feudal-dynasties' &&
                  !countryTerms.hasMonarchy
                    ? 'Thời kỳ Truyền thống / Tiền Cận đại'
                    : stageMeta.label;

                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition overflow-hidden ${
                      isExpanded
                        ? 'bg-[#121a2e] border-amber-400/70 shadow-lg'
                        : 'bg-[#111828] border-slate-800 hover:border-amber-500/45'
                    }`}
                  >
                    {/* Clickable Milestone Header */}
                    <button
                      type="button"
                      onClick={() => toggleMilestone(idx)}
                      className="w-full text-left p-4 sm:p-5 space-y-2.5 cursor-pointer group"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${stageMeta.badgeClass}`}
                          >
                            {stageBadgeLabel}
                          </span>
                          {((item.dynasties && item.dynasties.length > 0) ||
                            item.rulers.length > 0) && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/35">
                              {milestoneTerms.milestoneChip}
                            </span>
                          )}
                        </div>
                        <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-mono-num font-bold text-amber-300">
                          {item.period}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-extrabold text-white group-hover:text-amber-200 leading-snug">
                        {item.eraOrDynastyName}
                      </h4>

                      <p className="text-sm text-slate-200 leading-relaxed">
                        {item.highlights}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-300">
                        <span className="inline-flex items-center gap-1.5">
                          {milestoneTerms.hasRoyal ? (
                            <Crown className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Users className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{milestoneTerms.expandStatusText(isExpanded)}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35">
                          {isExpanded ? (
                            <>
                              <span>Thu gọn</span>
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <span>Xem chi tiết</span>
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </span>
                      </div>
                    </button>

                    {/* Expanded Detail Panel: Detailed Events + Complete Dynasty-by-Dynasty Monarchs */}
                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-slate-800/90 bg-slate-950/65 space-y-5">
                        {/* Detailed Historical Events */}
                        <div className="space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                            <ListChecks className="w-4 h-4" />
                            Diễn Biến Chi Tiết & Sự Kiện Trọng Đại Trong Khoảng Thời Gian Này
                          </div>
                          <ul className="space-y-2">
                            {item.detailedEvents.map((ev, eIdx) => (
                              <li
                                key={eIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-900/80 border border-slate-800/80 rounded-xl p-3"
                              >
                                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                                  {eIdx + 1}
                                </span>
                                <span>{ev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Collapsible Dynasty/Polity-Grouped Sequential Monarchs & Leaders (Context-Aware Terminology!) */}
                        {item.dynasties && item.dynasties.length > 0 ? (
                          <div className="space-y-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                                <Users className="w-4 h-4 shrink-0" />
                                <span>{milestoneTerms.sectionHeading}</span>
                              </div>
                              {item.dynasties.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const milestoneKeys = item.dynasties!.map(
                                      (_, dIdx) => `${idx}-dyn-${dIdx}`
                                    );
                                    const everyCollapsed = milestoneKeys.every((k) =>
                                      collapsedRulerFrames.has(k)
                                    );
                                    setCollapsedRulerFrames((prev) => {
                                      const next = new Set(prev);
                                      milestoneKeys.forEach((k) => {
                                        if (everyCollapsed) next.delete(k);
                                        else next.add(k);
                                      });
                                      return next;
                                    });
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400/50 text-[11px] font-bold text-amber-200 transition cursor-pointer"
                                >
                                  {milestoneTerms.toggleFramesLabel(
                                    item.dynasties.every((_, dIdx) =>
                                      collapsedRulerFrames.has(`${idx}-dyn-${dIdx}`)
                                    ),
                                    item.dynasties.length
                                  )}
                                </button>
                              )}
                            </div>

                            {item.dynasties.map((dyn, dIdx) => {
                              const frameKey = `${idx}-dyn-${dIdx}`;
                              const isFrameOpen = !collapsedRulerFrames.has(frameKey);
                              const dynTerms = classifyPolityGroup(
                                dyn.dynastyName,
                                item.stageCategory,
                                dyn.monarchs,
                                country.entityType,
                                country.id
                              );
                              return (
                                <div
                                  key={dIdx}
                                  className="rounded-2xl border border-amber-500/35 bg-[#0e1526] overflow-hidden transition"
                                >
                                  <button
                                    type="button"
                                    onClick={() => toggleRulerFrame(frameKey)}
                                    aria-expanded={isFrameOpen}
                                    className={`w-full text-left px-4 py-3 bg-gradient-to-r from-amber-950/55 via-purple-950/35 to-slate-900 hover:from-amber-900/60 hover:to-slate-800/95 flex flex-wrap items-center justify-between gap-2 transition cursor-pointer ${
                                      isFrameOpen ? 'border-b border-amber-500/30' : ''
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1">
                                      <div className="text-sm font-extrabold text-amber-200 flex items-center gap-2">
                                        {dynTerms.isRoyal ? (
                                          <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                                        ) : (
                                          <Users className="w-4 h-4 text-amber-400 shrink-0" />
                                        )}
                                        <span>{dyn.dynastyName}</span>
                                      </div>
                                      {dyn.capitalOrNote && (
                                        <div className="text-[11px] text-slate-300 mt-0.5">
                                          {dyn.capitalOrNote}
                                        </div>
                                      )}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[11px] font-bold text-amber-200">
                                        {dynTerms.countBadge}
                                      </span>
                                      <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-700 text-[11px] font-mono-num font-bold text-sky-300">
                                        {dyn.period}
                                      </span>
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900/90 border border-amber-400/40 text-[11px] font-bold text-amber-300">
                                        {isFrameOpen ? (
                                          <>
                                            <span>Thu gọn</span>
                                            <ChevronUp className="w-3.5 h-3.5" />
                                          </>
                                        ) : (
                                          <>
                                            <span>Mở ra</span>
                                            <ChevronDown className="w-3.5 h-3.5" />
                                          </>
                                        )}
                                      </span>
                                    </div>
                                  </button>

                                  {isFrameOpen &&
                                    (rulerDisplayMode === 'cards' ? (
                                      <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                        {dyn.monarchs.map((ruler, rIdx) => {
                                          const isFocusedRuler =
                                            Boolean(focusRulerTarget) &&
                                            focusRulerTarget?.milestoneIdx === idx &&
                                            focusRulerTarget?.dynastyIdx === dIdx &&
                                            focusRulerTarget?.rulerIdx === rIdx;
                                          return (
                                            <div
                                              key={rIdx}
                                              id={`country-ruler-${idx}-${dIdx}-${rIdx}`}
                                              className={`rounded-xl border p-3 space-y-1 transition ${
                                                isFocusedRuler
                                                  ? 'bg-gradient-to-br from-amber-500/25 via-slate-900 to-amber-950/50 border-amber-300 ring-2 ring-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.35)]'
                                                  : 'bg-slate-900/95 border-slate-800 hover:border-amber-500/40'
                                              }`}
                                            >
                                              <div className="flex flex-wrap items-start justify-between gap-2">
                                                <div className="min-w-0 flex-1 text-xs sm:text-sm font-extrabold text-amber-200 flex items-start gap-2">
                                                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono-num text-amber-300 shrink-0 mt-0.5">
                                                    #{rIdx + 1}
                                                  </span>
                                                  <span className="break-words">{ruler.name}</span>
                                                  {isFocusedRuler && (
                                                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold shrink-0">
                                                      🎯 Đang trỏ tới
                                                    </span>
                                                  )}
                                                </div>
                                              <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono-num text-sky-300 font-semibold max-w-full whitespace-normal break-words">
                                                {ruler.reign}
                                              </span>
                                            </div>
                                            <div className="text-[11px] font-semibold text-amber-400/90">
                                              {ruler.title}
                                            </div>
                                              <p className="text-xs text-slate-200 leading-relaxed">
                                                {ruler.achievement}
                                              </p>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    ) : (
                                      (() => {
                                        const computed = dyn.monarchs.map((m) => {
                                          const sp = resolveMonarchPersonalSpan(
                                            m.reign,
                                            m.name,
                                            m.achievement
                                          );
                                          const years =
                                            sp && !sp.isMacroPeriod
                                              ? Math.max(0, sp.end - sp.start)
                                              : null;
                                          return { m, years };
                                        });
                                        const maxYears = Math.max(
                                          1,
                                          ...computed.map((x) => x.years ?? 0)
                                        );
                                        const longestIdx = computed.reduce(
                                          (bestI, cur, curI, arr) =>
                                            (cur.years ?? -1) >
                                            (arr[bestI]?.years ?? -1)
                                              ? curI
                                              : bestI,
                                          0
                                        );

                                        return (
                                          <div className="p-3 sm:p-4 space-y-2">
                                            {computed.map(({ m: ruler, years }, rIdx) => {
                                              const isLongest =
                                                years !== null &&
                                                years >= 5 &&
                                                rIdx === longestIdx;
                                              const pct =
                                                years !== null
                                                  ? Math.max(
                                                      4,
                                                      ((years === 0 ? 0.5 : years) /
                                                        maxYears) *
                                                        100
                                                    )
                                                  : 22;

                                              return (
                                                <div
                                                  key={rIdx}
                                                  className={`rounded-xl border p-3 space-y-1.5 ${
                                                    isLongest
                                                      ? 'bg-amber-950/30 border-amber-400/55'
                                                      : 'bg-slate-900/95 border-slate-800'
                                                  }`}
                                                >
                                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                                    <div className="font-extrabold text-white flex items-center gap-2 min-w-0">
                                                      <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono-num text-amber-300 shrink-0">
                                                        #{rIdx + 1}
                                                      </span>
                                                      <span className="break-words">
                                                        {ruler.name}
                                                      </span>
                                                      {isLongest && (
                                                        <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold">
                                                          {dynTerms.longestBadge}
                                                        </span>
                                                      )}
                                                    </div>

                                                    <div className="flex items-center gap-2 shrink-0 font-mono-num text-[11px]">
                                                      <span className="text-sky-300">
                                                        {ruler.reign}
                                                      </span>
                                                      {years !== null && (
                                                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-amber-500/35 text-amber-300 font-bold">
                                                          {years === 0
                                                            ? '< 1 năm'
                                                            : `~${years} năm`}
                                                        </span>
                                                      )}
                                                    </div>
                                                  </div>

                                                  {/* Horizontal Proportional Reign Duration Bar */}
                                                  <div className="w-full h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                                                    <div
                                                      className={`h-full rounded-full transition-all duration-500 ${
                                                        isLongest
                                                          ? 'bg-gradient-to-r from-amber-400 to-rose-500'
                                                          : 'bg-gradient-to-r from-sky-500 to-amber-400'
                                                      }`}
                                                      style={{ width: `${pct}%` }}
                                                    />
                                                  </div>

                                                  <div className="text-[11px] text-slate-300 leading-relaxed">
                                                    <strong className="text-amber-300/90">
                                                      {ruler.title}:{' '}
                                                    </strong>
                                                    {ruler.achievement}
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>
                                        );
                                      })()
                                    ))}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          item.rulers.length > 0 && (() => {
                            const frameKey = `${idx}-rulers`;
                            const isFrameOpen = !collapsedRulerFrames.has(frameKey);
                            const fallbackTerms = classifyPolityGroup(
                              item.eraOrDynastyName,
                              item.stageCategory,
                              item.rulers,
                              country.entityType,
                              country.id
                            );
                            return (
                              <div className="rounded-2xl border border-amber-500/35 bg-[#0e1526] overflow-hidden transition">
                                <button
                                  type="button"
                                  onClick={() => toggleRulerFrame(frameKey)}
                                  aria-expanded={isFrameOpen}
                                  className={`w-full text-left px-4 py-3 bg-gradient-to-r from-amber-950/55 via-purple-950/35 to-slate-900 hover:from-amber-900/60 hover:to-slate-800/95 flex flex-wrap items-center justify-between gap-2 transition cursor-pointer ${
                                    isFrameOpen ? 'border-b border-amber-500/30' : ''
                                  }`}
                                >
                                  <div className="text-xs sm:text-sm font-extrabold text-amber-200 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-amber-400 shrink-0" />
                                    <span>{fallbackTerms.sectionHeading}</span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[11px] font-bold text-amber-200">
                                      {fallbackTerms.countBadge}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-700 text-[11px] font-mono-num font-bold text-sky-300">
                                      {item.period}
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-900/90 border border-amber-400/40 text-[11px] font-bold text-amber-300">
                                      {isFrameOpen ? (
                                        <>
                                          <span>Thu gọn</span>
                                          <ChevronUp className="w-3.5 h-3.5" />
                                        </>
                                      ) : (
                                        <>
                                          <span>Mở ra</span>
                                          <ChevronDown className="w-3.5 h-3.5" />
                                        </>
                                      )}
                                    </span>
                                  </div>
                                </button>

                                {isFrameOpen && (
                                  <div className="p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                    {item.rulers.map((ruler, rIdx) => {
                                      const isFocusedPlainRuler =
                                        Boolean(focusRulerTarget) &&
                                        focusRulerTarget?.milestoneIdx === idx &&
                                        focusRulerTarget?.dynastyIdx === undefined &&
                                        focusRulerTarget?.rulerIdx === rIdx;
                                      return (
                                        <div
                                          key={rIdx}
                                          id={`country-ruler-${idx}-plain-${rIdx}`}
                                          className={`rounded-xl border p-3 space-y-1 transition ${
                                            isFocusedPlainRuler
                                              ? 'bg-gradient-to-br from-amber-500/25 via-slate-900 to-amber-950/50 border-amber-300 ring-2 ring-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.35)]'
                                              : 'bg-slate-900/95 border-slate-800 hover:border-amber-500/40'
                                          }`}
                                        >
                                          <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div className="min-w-0 flex-1 text-xs sm:text-sm font-extrabold text-amber-200 flex items-start gap-2">
                                              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono-num text-amber-300 shrink-0 mt-0.5">
                                                #{rIdx + 1}
                                              </span>
                                              <span className="break-words">{ruler.name}</span>
                                              {isFocusedPlainRuler && (
                                                <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold shrink-0">
                                                  🎯 Đang trỏ tới
                                                </span>
                                              )}
                                            </div>
                                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono-num text-sky-300 font-semibold max-w-full whitespace-normal break-words">
                                            {ruler.reign}
                                          </span>
                                        </div>
                                        <div className="text-[11px] font-semibold text-amber-400/90">
                                          {ruler.title}
                                        </div>
                                          <p className="text-xs text-slate-200 leading-relaxed">
                                            {ruler.achievement}
                                          </p>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })()
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Linked Wars in Database */}
          {linkedWars.length > 0 && (
            <div className="rounded-2xl bg-[#111829] border border-rose-500/30 p-5 space-y-3">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                <Swords className="w-4 h-4" />
                Các Cuộc Chiến Tranh Lịch Sử Liên Quan Trong Kho Dữ Liệu ({linkedWars.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {linkedWars.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onSelectWar(w)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-semibold transition cursor-pointer"
                  >
                    <Swords className="w-3.5 h-3.5 shrink-0" />
                    <span>{w.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Linked Commanders in Database */}
          {linkedCommanders.length > 0 && (
            <div className="rounded-2xl bg-[#111829] border border-amber-500/30 p-5 space-y-3">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                {countryTerms.hasMonarchy
                  ? `Danh Tướng, Quân Vương & Lãnh Đạo Quân Sự Liên Quan (${linkedCommanders.length} — Nhấp Xem Tiểu Sử & Chiến Công)`
                  : `Danh Tướng, Tổng Tư Lệnh & Lãnh Đạo Quân Sự Liên Quan (${linkedCommanders.length} — Nhấp Xem Tiểu Sử & Chiến Công)`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {linkedCommanders.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => onSelectCommander(cmd)}
                    className="text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400 transition cursor-pointer group"
                  >
                    {cmd.portraitUrl && (
                      <img
                        src={cmd.portraitUrl}
                        alt={cmd.name}
                        loading="lazy"
                        className="w-11 h-11 rounded-lg object-cover object-top border border-amber-400/40 shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white group-hover:text-amber-300 truncate">
                        {cmd.name}
                      </div>
                      <div className="text-[10px] font-mono-num text-amber-300/90 truncate">
                        {cmd.lifespan}
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <BookOpen className="w-2.5 h-2.5 text-amber-400 shrink-0" />
                        <span className="truncate">{cmd.title}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

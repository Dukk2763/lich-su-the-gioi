import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { WarRecord } from './types/history';
import { loadAllWars } from './utils/lazyData';
import type { CommanderProfile } from './data/commanders';
import type { CountryHistoryRecord } from './data/worldCountriesHistory';
import type { DiscoverySubTab } from './components/DiscoveryHubView';
import { getFlagsForWarSide } from './data/warFlags';
import { MediaItem } from './data/mediaCatalog';
import { useBookmarks } from './utils/bookmarks';
import { recordRecentView } from './utils/recentHistory';
import {
  COMPARE_MODE_PATHS,
  CompareSubMode,
  CountryRulerRouteFocus,
  DISCOVERY_SUBTAB_PATHS,
  isPlainLeftClick,
  parseLocationToRoute,
  pushUrlPath,
  RoutedMainTab,
  stripBasePath,
  TAB_BASE_PATHS,
} from './utils/router';
import { ImageLightboxModal } from './components/ImageLightboxModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ModuleErrorBoundary } from './components/ModuleErrorBoundary';
import {
  Compass,
  Swords,
  Globe,
  BookOpen,
  Landmark,
  Sparkles,
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Flame,
  Shield,
  Crown,
  Lightbulb,
  Gem,
  Search,
  Clock,
  Scale,
  Trophy,
  Star,
  Link2,
  Check,
  BarChart3,
  Ship,
  Crosshair,
  Sun,
  Moon,
  Printer,
  Loader2,
  GitBranch,
  FileSignature,
  Activity,
  Coins,
  ScrollText,
  BookMarked,
  Play,
  Castle,
  KeyRound,
  Library,
  Users,
  LayoutGrid,
  X,
  Network,
  GraduationCap,
} from 'lucide-react';

// Code-Split Views & Heavy Dossier Modals via React.lazy
const WarArchiveView = React.lazy(() =>
  import('./components/WarArchiveView').then((m) => ({
    default: m.WarArchiveView,
  }))
);
const WorldCountriesHistoryView = React.lazy(() =>
  import('./components/WorldCountriesHistoryView').then((m) => ({
    default: m.WorldCountriesHistoryView,
  }))
);
const CommandersGalleryView = React.lazy(() =>
  import('./components/CommandersGalleryView').then((m) => ({
    default: m.CommandersGalleryView,
  }))
);
const FamousArmiesView = React.lazy(() =>
  import('./components/FamousArmiesView').then((m) => ({
    default: m.FamousArmiesView,
  }))
);
const MilitaryArtAndFormationsView = React.lazy(() =>
  import('./components/MilitaryArtAndFormationsView').then((m) => ({
    default: m.MilitaryArtAndFormationsView,
  }))
);
const WeaponsTacticsView = React.lazy(() =>
  import('./components/WeaponsTacticsView').then((m) => ({
    default: m.WeaponsTacticsView,
  }))
);
const GlobalAtlasView = React.lazy(() =>
  import('./components/GlobalAtlasView').then((m) => ({
    default: m.GlobalAtlasView,
  }))
);
const TradeExplorationView = React.lazy(() =>
  import('./components/TradeExplorationView').then((m) => ({
    default: m.TradeExplorationView,
  }))
);
const ErasTimelineView = React.lazy(() =>
  import('./components/ErasTimelineView').then((m) => ({
    default: m.ErasTimelineView,
  }))
);
const HumanAchievementsView = React.lazy(() =>
  import('./components/HumanAchievementsView').then((m) => ({
    default: m.HumanAchievementsView,
  }))
);
const WorldWondersView = React.lazy(() =>
  import('./components/WorldWondersView').then((m) => ({
    default: m.WorldWondersView,
  }))
);
const ArchitectureView = React.lazy(() =>
  import('./components/ArchitectureView').then((m) => ({
    default: m.ArchitectureView,
  }))
);
const CultureView = React.lazy(() =>
  import('./components/CultureView').then((m) => ({
    default: m.CultureView,
  }))
);
const ReligionView = React.lazy(() =>
  import('./components/ReligionView').then((m) => ({
    default: m.ReligionView,
  }))
);
const HistoricalStatsView = React.lazy(() =>
  import('./components/HistoricalStatsView').then((m) => ({
    default: m.HistoricalStatsView,
  }))
);
const ParallelTimelineView = React.lazy(() =>
  import('./components/ParallelTimelineView').then((m) => ({
    default: m.ParallelTimelineView,
  }))
);
const ComparisonArenaView = React.lazy(() =>
  import('./components/ComparisonArenaView').then((m) => ({
    default: m.ComparisonArenaView,
  }))
);
const DiscoveryHubView = React.lazy(() =>
  import('./components/DiscoveryHubView').then((m) => ({
    default: m.DiscoveryHubView,
  }))
);
const HistoricalOverlapView = React.lazy(() =>
  import('./components/HistoricalOverlapView').then((m) => ({
    default: m.HistoricalOverlapView,
  }))
);
const KnowledgeGraphView = React.lazy(() =>
  import('./components/KnowledgeGraphView').then((m) => ({
    default: m.KnowledgeGraphView,
  }))
);
const HistoricalFlashcardsView = React.lazy(() =>
  import('./components/HistoricalFlashcardsView').then((m) => ({
    default: m.HistoricalFlashcardsView,
  }))
);
const RoyalGenealogyView = React.lazy(() =>
  import('./components/RoyalGenealogyView').then((m) => ({
    default: m.RoyalGenealogyView,
  }))
);
const HistoricalTreatiesView = React.lazy(() =>
  import('./components/HistoricalTreatiesView').then((m) => ({
    default: m.HistoricalTreatiesView,
  }))
);
const PandemicsClimateView = React.lazy(() =>
  import('./components/PandemicsClimateView').then((m) => ({
    default: m.PandemicsClimateView,
  }))
);
const EconomicHistoryView = React.lazy(() =>
  import('./components/EconomicHistoryView').then((m) => ({
    default: m.EconomicHistoryView,
  }))
);
const HistoricalDocumentsView = React.lazy(() =>
  import('./components/HistoricalDocumentsView').then((m) => ({
    default: m.HistoricalDocumentsView,
  }))
);
const WorldLiteratureView = React.lazy(() =>
  import('./components/WorldLiteratureView').then((m) => ({
    default: m.WorldLiteratureView,
  }))
);
const HistoricalJourneysView = React.lazy(() =>
  import('./components/HistoricalJourneysView').then((m) => ({
    default: m.HistoricalJourneysView,
  }))
);
const TacticalBattleReplayView = React.lazy(() =>
  import('./components/TacticalBattleReplayView').then((m) => ({
    default: m.TacticalBattleReplayView,
  }))
);
const YearSliderWorldMapView = React.lazy(() =>
  import('./components/YearSliderWorldMapView').then((m) => ({
    default: m.YearSliderWorldMapView,
  }))
);
const HistoricalCapitalsView = React.lazy(() =>
  import('./components/HistoricalCapitalsView').then((m) => ({
    default: m.HistoricalCapitalsView,
  }))
);
const EspionageStratagemsView = React.lazy(() =>
  import('./components/EspionageStratagemsView').then((m) => ({
    default: m.EspionageStratagemsView,
  }))
);
const HistoricalLexiconView = React.lazy(() =>
  import('./components/HistoricalLexiconView').then((m) => ({
    default: m.HistoricalLexiconView,
  }))
);
const GlobalOmniSearchModal = React.lazy(() =>
  import('./components/GlobalOmniSearchModal').then((m) => ({
    default: m.GlobalOmniSearchModal,
  }))
);
const WarDetailModal = React.lazy(() =>
  import('./components/WarDetailModal').then((m) => ({
    default: m.WarDetailModal,
  }))
);
const LazyCountryModalHost = React.lazy(
  () => import('./components/LazyCountryModalHost')
);
const LazyCommanderModalHost = React.lazy(
  () => import('./components/LazyCommanderModalHost')
);

export type MainTab = RoutedMainTab;

// Exact encyclopedia counts (avoids eager heavy dataset imports in entry chunk)
const TOTAL_WARS_COUNT = 100;
const TOTAL_COUNTRIES_COUNT = 242;
const TOTAL_COMMANDERS_COUNT = 1077;
const TOTAL_GENEALOGIES_COUNT = 748;
const TOTAL_TREATIES_COUNT = 22;
const TOTAL_CATACLYSMS_COUNT = 20;
const TOTAL_ECONOMY_COUNT = 22;
const TOTAL_DOCUMENTS_COUNT = 20;
const TOTAL_JOURNEYS_COUNT = 10;
const TOTAL_BATTLE_SCENARIOS_COUNT = 36;
const TOTAL_CAPITALS_COUNT = 89;
const TOTAL_ESPIONAGE_COUNT = 26;
const TOTAL_LEXICON_COUNT = 34;
const TOTAL_MILITARY_ART_COUNT = 52;
const TOTAL_LITERATURE_COUNT = 100;
const TOTAL_ARMIES_COUNT = 48;
const TOTAL_WEAPONS_COUNT = 16;
const TOTAL_EMPIRES_COUNT = 12;
const TOTAL_ROUTES_COUNT = 14;
const TOTAL_ERAS_COUNT = 8;
const TOTAL_ACHIEVEMENTS_COUNT = 24;
const TOTAL_WONDERS_COUNT = 30;
const TOTAL_ARCHITECTURE_COUNT = 22;
const TOTAL_CULTURE_COUNT = 19;
const TOTAL_RELIGION_COUNT = 12;

const TAB_TITLES: Record<MainTab, string> = {
  wars: 'Chiến Tranh & Số Liệu Quân Sự',
  countries: 'Lịch Sử 242 Quốc Gia & Vùng Lãnh Thổ',
  commanders: 'Danh Tướng & Tiểu Sử Chiến Công',
  armies: 'Các Đội Quân Huyền Thoại Trong Lịch Sử Thế Giới (1550 TCN – 12/2026)',
  'military-art': 'Tổng Hợp Đại Điển Binh Pháp & Chiến Thuật Bày Trận (26 Trận Đồ • 26 Bộ Binh Thư)',
  weapons: 'Bách Khoa Vũ Khí, Binh Chủng & Chiến Thuật',
  atlas: 'Bản Đồ Atlas Toàn Cầu & 12 Đại Đế Chế',
  trade: 'Bản Đồ Các Tuyến Giao Thương, Hàng Hải & Di Cư',
  eras: '8 Đại Kỷ Nguyên Lịch Sử Nhân Loại',
  achievements: 'Thành Tựu Nhân Loại (3,3M TCN – 12/2026)',
  wonders: 'Các Kỳ Quan Thế Giới & Bản Đồ Định Vị',
  architecture: 'Tuyệt Tác Kiến Trúc Nhân Loại',
  culture: 'Lịch Sử Văn Hóa & Tri Thức',
  religion: 'Tín Ngưỡng & Tôn Giáo Thế Giới',
  genealogy: 'Cây Phả Hệ & Sơ Đồ Kế Vị Vương Triều',
  treaties: 'Bản Đồ Các Hòa Ước, Hiệp Ước & Đường Phân Chia Địa Chính Trị',
  cataclysms: 'Biên Niên Sử Đại Dịch, Thảm Họa Tự Nhiên & Biến Đổi Khí Hậu',
  economy: 'Lịch Sử Tiền Tệ, Kinh Tế & Các Cơn Chấn Động Tài Chính',
  documents: 'Kho Văn Kiện, Chiếu Chỉ, Hịch & Tuyên Ngôn Bất Hủ',
  literature: 'Tác Phẩm Văn Học & Tiểu Thuyết Kinh Điển Thế Giới (Đọc Toàn Văn Trực Tiếp)',
  journeys: 'Hành Trình Lịch Sử Theo Chủ Đề (Guided Journeys)',
  'battle-replay': 'Sa Bàn Tái Hiện Diễn Tiến Trận Đánh Theo Từng Pha',
  'year-map': 'Cỗ Máy Thời Gian Bản Đồ Thế Giới Theo Thanh Trượt Năm',
  capitals: 'Bản Đồ Các Cố Đô & Hành Trình Thiên Đô Lịch Sử Thế Giới',
  espionage: 'Hồ Sơ Tình Báo, Mật Mã, Phản Gián & Mưu Lược Quân Sự',
  lexicon: 'Từ Điển Quan Chế, Tước Hiệu Đế Vương & Học Thuyết Quân Sự',
  kinship: 'Máy Đo Quan Hệ Huyết Thống 2 Vua & Xuất Ảnh PNG Sơ Đồ Phả Hệ',
  stats: 'Biểu Đồ Thống Kê & Xếp Hạng Kỷ Lục Lịch Sử',
  parallel: 'Trục Thời Gian Song Song Đông – Tây',
  compare: 'Bàn Cân So Sánh Đối Chiếu Lịch Sử',
  discovery: 'Ngày Này Năm Xưa • Đố Vui • Tủ Hồ Sơ & Sổ Tay Nghiên Cứu',
  overlap: 'Họ Có Sống Cùng Thời Không? (Đối Chiếu Giao Thời)',
  graph: 'Bản Đồ Mạng Lưới Liên Kết Lịch Sử (Knowledge Graph)',
  flashcards: 'Flashcards Ôn Thi Lịch Sử Theo Chuyên Đề',
};

const ModuleLoadingFallback: React.FC = () => (
  <div className="rounded-xl border border-stone-800 bg-[#151412] p-12 flex flex-col items-center justify-center gap-3 text-center">
    <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
    <div className="text-sm font-semibold text-stone-200">
      Đang tải tư liệu biên niên sử...
    </div>
  </div>
);

const ModalLoadingFallback: React.FC = () => (
  <div className="fixed inset-0 z-[72] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="rounded-xl border border-stone-700 bg-[#151412] px-5 py-3.5 flex items-center gap-3 shadow-xl">
      <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
      <span className="text-xs font-semibold text-stone-200">
        Đang mở hồ sơ chi tiết...
      </span>
    </div>
  </div>
);

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('wars');
  const [discoverySubTab, setDiscoverySubTab] =
    useState<DiscoverySubTab>('on-this-day');
  const [compareMode, setCompareMode] = useState<CompareSubMode>('countries');
  const [parallelYear, setParallelYear] = useState<number>(1288);
  const [atlasEmpireId, setAtlasEmpireId] = useState<string | null>(null);
  const [routedTradeRouteId, setRoutedTradeRouteId] = useState<string | null>(
    null
  );
  const [routedEraId, setRoutedEraId] = useState<string | null>(null);
  const [routedArmyId, setRoutedArmyId] = useState<string | null>(null);
  const [routedMilitaryArtId, setRoutedMilitaryArtId] = useState<string | null>(
    null
  );
  const [routedWeaponId, setRoutedWeaponId] = useState<string | null>(null);
  const [routedWonderId, setRoutedWonderId] = useState<string | null>(null);
  const [routedAchievementId, setRoutedAchievementId] = useState<string | null>(
    null
  );
  const [routedArchitectureId, setRoutedArchitectureId] = useState<
    string | null
  >(null);
  const [routedCultureId, setRoutedCultureId] = useState<string | null>(null);
  const [routedReligionId, setRoutedReligionId] = useState<string | null>(null);
  const [routedGenealogyId, setRoutedGenealogyId] = useState<string | null>(
    null
  );
  const [routedGenealogyCountryIso, setRoutedGenealogyCountryIso] = useState<
    string | null
  >(null);
  const [routedGenealogyNodeId, setRoutedGenealogyNodeId] = useState<
    string | null
  >(null);
  const [routedTreatyId, setRoutedTreatyId] = useState<string | null>(null);
  const [routedCataclysmId, setRoutedCataclysmId] = useState<string | null>(
    null
  );
  const [routedEconomyId, setRoutedEconomyId] = useState<string | null>(null);
  const [routedDocumentId, setRoutedDocumentId] = useState<string | null>(null);
  const [routedLiteratureWorkId, setRoutedLiteratureWorkId] = useState<
    string | null
  >(null);
  const [routedLiteratureChapterNo, setRoutedLiteratureChapterNo] = useState<
    number | null
  >(null);
  const [routedJourneyId, setRoutedJourneyId] = useState<string | null>(null);
  const [routedScenarioId, setRoutedScenarioId] = useState<string | null>(null);
  const [yearMapYear, setYearMapYear] = useState<number>(1288);
  const [routedCapitalId, setRoutedCapitalId] = useState<string | null>(null);
  const [routedEspionageId, setRoutedEspionageId] = useState<string | null>(
    null
  );
  const [routedLexiconTermId, setRoutedLexiconTermId] = useState<string | null>(
    null
  );

  const [isOmniSearchOpen, setIsOmniSearchOpen] = useState(false);
  const [selectedWar, setSelectedWar] = useState<WarRecord | null>(null);
  const [routedWarBattleIdx, setRoutedWarBattleIdx] = useState<number | null>(
    null
  );
  const [selectedCommanderId, setSelectedCommanderId] = useState<string | null>(
    null
  );
  const [selectedCommanderLabel, setSelectedCommanderLabel] = useState<
    string | null
  >(null);
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(
    null
  );
  const [selectedCountryLabel, setSelectedCountryLabel] = useState<
    string | null
  >(null);
  const [routedCountryRulerFocus, setRoutedCountryRulerFocus] =
    useState<CountryRulerRouteFocus | null>(null);
  const [focusedMapCountryId, setFocusedMapCountryId] = useState<string | null>(
    null
  );
  const [isSubViewModalOpen, setIsSubViewModalOpen] = useState(false);
  const [isMobileNavCollapsed, setIsMobileNavCollapsed] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    items: MediaItem[];
    index: number;
  } | null>(null);

  const [themeMode, setThemeMode] = useState<'dark' | 'parchment'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('chronos_theme_mode') === 'parchment'
      ? 'parchment'
      : 'dark';
  });

  const [currentUrlDisplay, setCurrentUrlDisplay] = useState<string>(() =>
    typeof window !== 'undefined'
      ? window.location.pathname + window.location.search
      : '/chien-tranh'
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);

  const { bookmarks } = useBookmarks();

  // Sync Sepia Parchment class on <html>
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle(
      'theme-parchment',
      themeMode === 'parchment'
    );
    try {
      window.localStorage.setItem('chronos_theme_mode', themeMode);
    } catch {
      // ignore storage quota restrictions
    }
  }, [themeMode]);

  // Compute canonical path for the active background tab (used when closing modals)
  const getActiveTabCanonicalPath = useCallback(
    (tab: MainTab = activeTab): string => {
      if (tab === 'compare') return COMPARE_MODE_PATHS[compareMode];
      if (tab === 'discovery') return DISCOVERY_SUBTAB_PATHS[discoverySubTab];
      if (tab === 'parallel') return `/song-song?nam=${parallelYear}`;
      if (tab === 'armies' && routedArmyId)
        return `/doi-quan-huyen-thoai/${routedArmyId}`;
      if (tab === 'military-art' && routedMilitaryArtId)
        return `/binh-phap-tran-do/${routedMilitaryArtId}`;
      if (tab === 'atlas' && atlasEmpireId)
        return `/atlas-de-che/${atlasEmpireId}`;
      if (tab === 'trade' && routedTradeRouteId)
        return `/giao-thuong-tham-hiem/${routedTradeRouteId}`;
      if (tab === 'wonders' && routedWonderId)
        return `/ky-quan/${routedWonderId}`;
      if (tab === 'achievements' && routedAchievementId)
        return `/thanh-tuu/${routedAchievementId}`;
      if (tab === 'genealogy') {
        if (routedGenealogyId && routedGenealogyCountryIso) {
          return `/pha-he-ke-vi/${routedGenealogyId}?quoc-gia=${routedGenealogyCountryIso}`;
        }
        if (routedGenealogyId) return `/pha-he-ke-vi/${routedGenealogyId}`;
        if (routedGenealogyCountryIso)
          return `/pha-he-ke-vi?quoc-gia=${routedGenealogyCountryIso}`;
      }
      if (tab === 'treaties' && routedTreatyId)
        return `/hiep-uoc-lich-su/${routedTreatyId}`;
      if (tab === 'cataclysms' && routedCataclysmId)
        return `/dai-dich-khi-hau/${routedCataclysmId}`;
      if (tab === 'literature' && routedLiteratureWorkId) {
        if (
          typeof routedLiteratureChapterNo === 'number' &&
          routedLiteratureChapterNo >= 1
        ) {
          return `/van-hoc-kinh-dien/${routedLiteratureWorkId}/chuong/${routedLiteratureChapterNo}`;
        }
        return `/van-hoc-kinh-dien/${routedLiteratureWorkId}`;
      }
      if (tab === 'journeys' && routedJourneyId)
        return `/hanh-trinh-lich-su/${routedJourneyId}`;
      if (tab === 'battle-replay' && routedScenarioId)
        return `/sa-ban-tran-danh/${routedScenarioId}`;
      if (tab === 'year-map') return `/ban-do-theo-nam?nam=${yearMapYear}`;
      if (tab === 'capitals' && routedCapitalId)
        return `/co-do-lich-su/${routedCapitalId}`;
      if (tab === 'espionage' && routedEspionageId)
        return `/tinh-bao-muu-luoc/${routedEspionageId}`;
      if (tab === 'lexicon' && routedLexiconTermId)
        return `/tu-dien-lich-su/${routedLexiconTermId}`;
      if (tab === 'kinship') {
        if (routedGenealogyId && routedGenealogyCountryIso) {
          return `/do-huyet-thong/${routedGenealogyId}?quoc-gia=${routedGenealogyCountryIso}`;
        }
        if (routedGenealogyId) return `/do-huyet-thong/${routedGenealogyId}`;
        return '/do-huyet-thong';
      }
      return TAB_BASE_PATHS[tab];
    },
    [
      activeTab,
      compareMode,
      discoverySubTab,
      parallelYear,
      routedArmyId,
      routedMilitaryArtId,
      atlasEmpireId,
      routedTradeRouteId,
      routedWonderId,
      routedAchievementId,
      routedGenealogyId,
      routedGenealogyCountryIso,
      routedTreatyId,
      routedCataclysmId,
      routedLiteratureWorkId,
      routedLiteratureChapterNo,
      routedJourneyId,
      routedScenarioId,
      yearMapYear,
      routedCapitalId,
      routedEspionageId,
      routedLexiconTermId,
    ]
  );

  const scrollElementWithRetry = useCallback(
    (
      domId: string,
      block: ScrollLogicalPosition = 'center',
      highlight = true
    ) => {
      [130, 400, 820].forEach((delay, attemptIdx) => {
        window.setTimeout(() => {
          const el = document.getElementById(domId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block });
            if (highlight && attemptIdx === 0) {
              el.classList.add(
                'ring-2',
                'ring-amber-400',
                'shadow-[0_0_36px_rgba(251,191,36,0.45)]'
              );
              window.setTimeout(() => {
                el.classList.remove(
                  'ring-2',
                  'ring-amber-400',
                  'shadow-[0_0_36px_rgba(251,191,36,0.45)]'
                );
              }, 3600);
            }
          }
        }, delay);
      });
    },
    []
  );

  // Sync browser URL -> React state (initial load + browser Back/Forward + Omni-Search deep-links)
  const applyLocationFromBrowser = useCallback(() => {
    if (typeof window === 'undefined') return;
    const { pathname, search } = window.location;
    if (stripBasePath(pathname) === '/' && !search) {
      pushUrlPath('/chien-tranh', true);
    }
    const effectivePath =
      window.location.pathname + window.location.search;
    setCurrentUrlDisplay(effectivePath);

    const parsed = parseLocationToRoute(
      window.location.pathname,
      window.location.search
    );

    if (parsed.openSearch) {
      setIsOmniSearchOpen(true);
      return;
    }

    setIsOmniSearchOpen(false);
    setActiveTab(parsed.tab);

    if (parsed.compareMode) {
      setCompareMode(parsed.compareMode);
    }
    if (parsed.discoverySubTab) {
      setDiscoverySubTab(parsed.discoverySubTab);
    }
    if (typeof parsed.parallelYear === 'number') {
      setParallelYear(parsed.parallelYear);
    }
    setAtlasEmpireId(parsed.empireId || null);
    setRoutedTradeRouteId(parsed.routeId || null);
    setRoutedEraId(parsed.eraId || null);
    setRoutedArmyId(parsed.armyId || null);
    setRoutedMilitaryArtId(parsed.militaryArtId || null);
    setRoutedWeaponId(parsed.weaponId || null);
    setRoutedWonderId(parsed.wonderId || null);
    setRoutedAchievementId(parsed.achievementId || null);
    setRoutedArchitectureId(parsed.architectureId || null);
    setRoutedCultureId(parsed.cultureId || null);
    setRoutedReligionId(parsed.religionId || null);
    setRoutedGenealogyId(parsed.genealogyId || null);
    setRoutedGenealogyCountryIso(parsed.genealogyCountryIso || null);
    setRoutedGenealogyNodeId(parsed.genealogyNodeId || null);
    setRoutedTreatyId(parsed.treatyId || null);
    setRoutedCataclysmId(parsed.cataclysmId || null);
    setRoutedEconomyId(parsed.economyId || null);
    setRoutedDocumentId(parsed.documentId || null);
    setRoutedLiteratureWorkId(parsed.literatureWorkId || null);
    setRoutedLiteratureChapterNo(
      typeof parsed.literatureChapterNo === 'number'
        ? parsed.literatureChapterNo
        : null
    );
    setRoutedJourneyId(parsed.journeyId || null);
    setRoutedScenarioId(parsed.scenarioId || null);
    if (typeof parsed.yearMapYear === 'number') {
      setYearMapYear(parsed.yearMapYear);
    }
    setRoutedCapitalId(parsed.capitalId || null);
    setRoutedEspionageId(parsed.espionageId || null);
    setRoutedLexiconTermId(parsed.lexiconTermId || null);

    // Resolve deep-linked modals & exact nested focus targets
    if (parsed.warId) {
      const targetWarId = parsed.warId;
      const targetBattleIdx =
        typeof parsed.warBattleIdx === 'number' ? parsed.warBattleIdx : null;
      loadAllWars().then((wars) => {
        const foundWar = wars.find((w) => w.id === targetWarId) || null;
        setSelectedWar(foundWar);
        setRoutedWarBattleIdx(targetBattleIdx);
      });
    } else {
      setSelectedWar(null);
      setRoutedWarBattleIdx(null);
    }

    if (parsed.countryId) {
      setSelectedCountryId(parsed.countryId);
      setFocusedMapCountryId(parsed.countryId);
      setRoutedCountryRulerFocus(parsed.countryFocusRuler || null);
    } else {
      setSelectedCountryId(null);
      setSelectedCountryLabel(null);
      setRoutedCountryRulerFocus(null);
    }

    if (parsed.commanderId) {
      setSelectedCommanderId(parsed.commanderId);
    } else {
      setSelectedCommanderId(null);
      setSelectedCommanderLabel(null);
    }

    // Precision scroll to exact inline dossier or card
    if (parsed.armyId) {
      scrollElementWithRetry(`famous-army-${parsed.armyId}`, 'start', true);
    }
    if (parsed.militaryArtId) {
      scrollElementWithRetry(
        `military-art-${parsed.militaryArtId}`,
        'start',
        true
      );
    }
    if (parsed.weaponId) {
      scrollElementWithRetry(`weapon-doctrine-${parsed.weaponId}`, 'center', true);
    }
    if (parsed.architectureId) {
      scrollElementWithRetry(
        `architecture-wonder-${parsed.architectureId}`,
        'center',
        true
      );
    }
    if (parsed.cultureId) {
      scrollElementWithRetry(
        `culture-milestone-${parsed.cultureId}`,
        'center',
        true
      );
    }
    if (parsed.religionId) {
      scrollElementWithRetry(
        `religion-section-${parsed.religionId}`,
        'center',
        true
      );
    }
    if (parsed.economyId) {
      scrollElementWithRetry(
        `economic-milestone-${parsed.economyId}`,
        'center',
        true
      );
    }
    if (parsed.documentId) {
      scrollElementWithRetry(
        `historical-doc-${parsed.documentId}`,
        'center',
        true
      );
    }
    if (parsed.literatureWorkId && !parsed.literatureChapterNo) {
      scrollElementWithRetry(
        `literature-work-${parsed.literatureWorkId}`,
        'start',
        true
      );
    }
    if (parsed.genealogyId && !parsed.genealogyNodeId) {
      scrollElementWithRetry('active-dossier-workspace', 'start', false);
    }
    if (
      parsed.eraId ||
      parsed.treatyId ||
      parsed.cataclysmId ||
      parsed.journeyId ||
      parsed.scenarioId ||
      parsed.capitalId ||
      parsed.espionageId ||
      parsed.lexiconTermId
    ) {
      scrollElementWithRetry('active-dossier-workspace', 'start', true);
    }
  }, [scrollElementWithRetry]);

  useEffect(() => {
    applyLocationFromBrowser();
    const onPop = () => applyLocationFromBrowser();
    const onCustomRoute = () => {
      if (typeof window !== 'undefined') {
        setCurrentUrlDisplay(
          window.location.pathname + window.location.search
        );
      }
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('chronos-route-changed', onCustomRoute);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('chronos-route-changed', onCustomRoute);
    };
  }, [applyLocationFromBrowser]);

  // Dynamic Document Title per Route & Open Dossier
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (selectedCommanderId) {
      document.title = `${
        selectedCommanderLabel || selectedCommanderId
      } — Danh Tướng | Đại Biên Niên Sử Thế Giới`;
    } else if (selectedWar) {
      document.title = `${selectedWar.name} — Bản Đồ Chiến Sự | Đại Biên Niên Sử Thế Giới`;
    } else if (selectedCountryId) {
      document.title = `${
        selectedCountryLabel || selectedCountryId
      } — Biên Niên Sử Quốc Gia | Đại Biên Niên Sử Thế Giới`;
    } else if (isOmniSearchOpen) {
      document.title = `Tìm Kiếm Toàn Cục | Đại Biên Niên Sử Thế Giới`;
    } else {
      document.title = `${TAB_TITLES[activeTab]} | Đại Biên Niên Sử Thế Giới`;
    }
  }, [
    activeTab,
    selectedCountryId,
    selectedCountryLabel,
    selectedWar,
    selectedCommanderId,
    selectedCommanderLabel,
    isOmniSearchOpen,
  ]);

  // Global Ctrl+K / Cmd+K shortcut for Omni-Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOmniSearchOpen((prev) => {
          const next = !prev;
          pushUrlPath(
            next ? '/tim-kiem' : getActiveTabCanonicalPath(activeTab)
          );
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, getActiveTabCanonicalPath]);

  // Navigation Handlers (all update dedicated URLs!)
  const handleSwitchTab = (tab: MainTab) => {
    setIsSubViewModalOpen(false);
    setIsOmniSearchOpen(false);
    setSelectedWar(null);
    setSelectedCountryId(null);
    setSelectedCountryLabel(null);
    setSelectedCommanderId(null);
    setSelectedCommanderLabel(null);
    setActiveTab(tab);

    if (tab === 'compare') {
      pushUrlPath(COMPARE_MODE_PATHS[compareMode]);
    } else if (tab === 'discovery') {
      pushUrlPath(DISCOVERY_SUBTAB_PATHS[discoverySubTab]);
    } else if (tab === 'parallel') {
      pushUrlPath(`/song-song?nam=${parallelYear}`);
    } else if (tab === 'year-map') {
      pushUrlPath(`/ban-do-theo-nam?nam=${yearMapYear}`);
    } else {
      pushUrlPath(TAB_BASE_PATHS[tab]);
    }
  };

  const handleOpenDiscovery = (sub: DiscoverySubTab) => {
    setIsSubViewModalOpen(false);
    setIsOmniSearchOpen(false);
    setSelectedWar(null);
    setSelectedCountryId(null);
    setSelectedCountryLabel(null);
    setSelectedCommanderId(null);
    setSelectedCommanderLabel(null);
    setDiscoverySubTab(sub);
    setActiveTab('discovery');
    pushUrlPath(DISCOVERY_SUBTAB_PATHS[sub]);
  };

  const handleOpenOmniSearch = () => {
    setIsOmniSearchOpen(true);
    pushUrlPath('/tim-kiem');
  };

  const handleCloseOmniSearch = () => {
    setIsOmniSearchOpen(false);
    if (window.location.pathname.startsWith('/tim-kiem')) {
      pushUrlPath(getActiveTabCanonicalPath(activeTab));
    }
  };

  const handleSelectCountry = (country: CountryHistoryRecord | null) => {
    setRoutedCountryRulerFocus(null);
    if (country) {
      setSelectedCountryId(country.id);
      setSelectedCountryLabel(country.name);
      setFocusedMapCountryId(country.id);
      recordRecentView({
        type: 'country',
        id: country.id,
        title: country.name,
        subtitle: `${country.capital} • ${country.subregion}`,
        path: `/quoc-gia/${country.id}`,
      });
      pushUrlPath(`/quoc-gia/${country.id}`);
    } else {
      setSelectedCountryId(null);
      setSelectedCountryLabel(null);
      pushUrlPath(getActiveTabCanonicalPath(activeTab));
    }
  };

  const handleSelectCountryById = (nextId: string) => {
    setRoutedCountryRulerFocus(null);
    setSelectedCountryId(nextId);
    setSelectedCountryLabel(null);
    setFocusedMapCountryId(nextId);
    pushUrlPath(`/quoc-gia/${nextId}`);
  };

  const handleSelectWar = (war: WarRecord | null) => {
    setRoutedWarBattleIdx(null);
    setSelectedWar(war);
    if (war) {
      recordRecentView({
        type: 'war',
        id: war.id,
        title: war.name,
        subtitle: war.dateDisplay,
        path: `/chien-tranh/${war.id}`,
      });
      pushUrlPath(`/chien-tranh/${war.id}`);
    } else if (selectedCountryId) {
      pushUrlPath(`/quoc-gia/${selectedCountryId}`);
    } else {
      pushUrlPath(getActiveTabCanonicalPath(activeTab));
    }
  };

  const handleSelectCommander = (cmd: CommanderProfile | null) => {
    if (cmd) {
      setSelectedCommanderId(cmd.id);
      setSelectedCommanderLabel(cmd.name);
      recordRecentView({
        type: 'commander',
        id: cmd.id,
        title: cmd.name,
        subtitle: `${cmd.title} (${cmd.lifespan})`,
        path: `/danh-tuong/${cmd.id}`,
      });
      pushUrlPath(`/danh-tuong/${cmd.id}`);
    } else {
      setSelectedCommanderId(null);
      setSelectedCommanderLabel(null);
      if (selectedWar) {
        pushUrlPath(`/chien-tranh/${selectedWar.id}`);
      } else if (selectedCountryId) {
        pushUrlPath(`/quoc-gia/${selectedCountryId}`);
      } else {
        pushUrlPath(getActiveTabCanonicalPath(activeTab));
      }
    }
  };

  const handleCopyCurrentUrl = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  const openLightbox = (items: MediaItem[], index = 0) => {
    if (items.length > 0) {
      setLightboxState({ items, index });
    }
  };

  // Symmetrical 8 featured campaigns (4 × 2 balanced grid) with concise titles
  const FEATURED_WAR_SPECS: { id: string; shortTitle: string }[] = [
    { id: 'han-xiongnu-war', shortTitle: 'Tây Hán Đánh Hung Nô' },
    { id: 'three-kingdoms-war', shortTitle: 'Tam Quốc & Đại Chiến Xích Bích' },
    { id: 'bach-dang-938', shortTitle: 'Đại Chiến Bạch Đằng 938' },
    {
      id: 'five-dynasties-ten-kingdoms-wars',
      shortTitle: 'Chiến Tranh Ngũ Đại Thập Quốc',
    },
    { id: 'dai-viet-mongol-wars', shortTitle: 'Đại Việt Kháng Chiến Nguyên Mông' },
    { id: 'jingnan-campaign', shortTitle: 'Chiến Dịch Tĩnh Nan (1399–1402)' },
    {
      id: 'pearl-harbor-pacific-opening',
      shortTitle: 'Tập Kích Trân Châu Cảng 1941',
    },
    { id: 'world-war-ii', shortTitle: 'Chiến Tranh Thế Giới Thứ Hai' },
  ];

  const handleOpenWarById = useCallback(
    (warId: string) => {
      loadAllWars().then((wars) => {
        const found = wars.find((w) => w.id === warId) || null;
        if (found) handleSelectWar(found);
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeTab, selectedCountryId]
  );

  const handleNavigateWar = (dir: 'prev' | 'next') => {
    if (!selectedWar) return;
    loadAllWars().then((wars) => {
      const idx = wars.findIndex((w) => w.id === selectedWar.id);
      if (idx === -1) return;
      const nextIdx =
        dir === 'next'
          ? (idx + 1) % wars.length
          : (idx - 1 + wars.length) % wars.length;
      handleSelectWar(wars[nextIdx]);
    });
  };

  // Prefetch lazy view chunk on hover so tab switching feels instant
  const prefetchTabChunk = useCallback((tab: MainTab) => {
    switch (tab) {
      case 'wars':
        import('./components/WarArchiveView');
        break;
      case 'countries':
        import('./components/WorldCountriesHistoryView');
        break;
      case 'commanders':
        import('./components/CommandersGalleryView');
        break;
      case 'armies':
        import('./components/FamousArmiesView');
        break;
      case 'military-art':
        import('./components/MilitaryArtAndFormationsView');
        break;
      case 'weapons':
        import('./components/WeaponsTacticsView');
        break;
      case 'atlas':
        import('./components/GlobalAtlasView');
        break;
      case 'trade':
        import('./components/TradeExplorationView');
        break;
      case 'eras':
        import('./components/ErasTimelineView');
        break;
      case 'achievements':
        import('./components/HumanAchievementsView');
        break;
      case 'wonders':
        import('./components/WorldWondersView');
        break;
      case 'architecture':
        import('./components/ArchitectureView');
        break;
      case 'culture':
        import('./components/CultureView');
        break;
      case 'religion':
        import('./components/ReligionView');
        break;
      case 'genealogy':
      case 'kinship':
        import('./components/RoyalGenealogyView');
        break;
      case 'treaties':
        import('./components/HistoricalTreatiesView');
        break;
      case 'cataclysms':
        import('./components/PandemicsClimateView');
        break;
      case 'economy':
        import('./components/EconomicHistoryView');
        break;
      case 'documents':
        import('./components/HistoricalDocumentsView');
        break;
      case 'literature':
        import('./components/WorldLiteratureView');
        break;
      case 'journeys':
        import('./components/HistoricalJourneysView');
        break;
      case 'battle-replay':
        import('./components/TacticalBattleReplayView');
        break;
      case 'year-map':
        import('./components/YearSliderWorldMapView');
        break;
      case 'capitals':
        import('./components/HistoricalCapitalsView');
        break;
      case 'espionage':
        import('./components/EspionageStratagemsView');
        break;
      case 'lexicon':
        import('./components/HistoricalLexiconView');
        break;
      case 'stats':
        import('./components/HistoricalStatsView');
        break;
      case 'parallel':
        import('./components/ParallelTimelineView');
        break;
      case 'compare':
        import('./components/ComparisonArenaView');
        break;
      case 'discovery':
        import('./components/DiscoveryHubView');
        break;
      case 'overlap':
        import('./components/HistoricalOverlapView');
        break;
      case 'graph':
        import('./components/KnowledgeGraphView');
        break;
      case 'flashcards':
        import('./components/HistoricalFlashcardsView');
        break;
    }
  }, []);

  const handleNavigatePath = useCallback(
    (path: string) => {
      pushUrlPath(path);
      const isModalRoute =
        path.startsWith('/quoc-gia/') ||
        path.startsWith('/chien-tranh/') ||
        path.startsWith('/danh-tuong/');
      if (!isModalRoute) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      applyLocationFromBrowser();
    },
    [applyLocationFromBrowser]
  );

  // Grouped Editorial Navigation Categories (All 34 modules organized cleanly into 5 domains)
  type NavEntry = {
    key: string;
    tab: MainTab;
    discoverySub?: DiscoverySubTab;
    href: string;
    label: string;
    count?: number | string;
    icon: React.ReactNode;
  };

  type NavGroup = {
    id: 'military' | 'polities' | 'maps' | 'civilization' | 'research';
    label: string;
    items: NavEntry[];
  };

  const NAV_GROUPS: NavGroup[] = [
    {
      id: 'military',
      label: 'Chiến sự & Quân sự',
      items: [
        {
          key: 'wars',
          tab: 'wars',
          href: '/chien-tranh',
          label: 'Chiến tranh & Số liệu',
          count: TOTAL_WARS_COUNT,
          icon: <Swords className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'battle-replay',
          tab: 'battle-replay',
          href: '/sa-ban-tran-danh',
          label: 'Sa bàn trận đánh',
          count: TOTAL_BATTLE_SCENARIOS_COUNT,
          icon: <Play className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'commanders',
          tab: 'commanders',
          href: '/danh-tuong',
          label: 'Danh tướng',
          count: TOTAL_COMMANDERS_COUNT,
          icon: <Trophy className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'armies',
          tab: 'armies',
          href: '/doi-quan-huyen-thoai',
          label: 'Đội quân huyền thoại',
          count: TOTAL_ARMIES_COUNT,
          icon: <Shield className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'military-art',
          tab: 'military-art',
          href: '/binh-phap-tran-do',
          label: 'Binh pháp & Trận đồ',
          count: TOTAL_MILITARY_ART_COUNT,
          icon: <Compass className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'weapons',
          tab: 'weapons',
          href: '/vu-khi-chien-thuat',
          label: 'Vũ khí & Chiến thuật',
          count: TOTAL_WEAPONS_COUNT,
          icon: <Crosshair className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'espionage',
          tab: 'espionage',
          href: '/tinh-bao-muu-luoc',
          label: 'Tình báo & Mật mã',
          count: TOTAL_ESPIONAGE_COUNT,
          icon: <KeyRound className="w-3.5 h-3.5 shrink-0" />,
        },
      ],
    },
    {
      id: 'polities',
      label: 'Quốc gia & Vương triều',
      items: [
        {
          key: 'countries',
          tab: 'countries',
          href: '/quoc-gia',
          label: '242 Quốc gia',
          count: TOTAL_COUNTRIES_COUNT,
          icon: <Crown className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'genealogy',
          tab: 'genealogy',
          href: '/pha-he-ke-vi',
          label: 'Phả hệ & Kế vị',
          count: TOTAL_GENEALOGIES_COUNT,
          icon: <GitBranch className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'kinship',
          tab: 'kinship',
          href: '/do-huyet-thong',
          label: 'Đo huyết thống',
          icon: <Users className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'capitals',
          tab: 'capitals',
          href: '/co-do-lich-su',
          label: 'Cố đô & Thiên đô',
          count: TOTAL_CAPITALS_COUNT,
          icon: <Castle className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'lexicon',
          tab: 'lexicon',
          href: '/tu-dien-lich-su',
          label: 'Từ điển quan chế',
          count: TOTAL_LEXICON_COUNT,
          icon: <Library className="w-3.5 h-3.5 shrink-0" />,
        },
      ],
    },
    {
      id: 'maps',
      label: 'Bản đồ & Địa chính trị',
      items: [
        {
          key: 'atlas',
          tab: 'atlas',
          href: '/atlas-de-che',
          label: 'Atlas 12 Đế chế',
          count: TOTAL_EMPIRES_COUNT,
          icon: <Globe className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'year-map',
          tab: 'year-map',
          href: `/ban-do-theo-nam?nam=${yearMapYear}`,
          label: 'Bản đồ theo năm',
          icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'treaties',
          tab: 'treaties',
          href: '/hiep-uoc-lich-su',
          label: 'Hòa ước & Địa chính trị',
          count: TOTAL_TREATIES_COUNT,
          icon: <FileSignature className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'trade',
          tab: 'trade',
          href: '/giao-thuong-tham-hiem',
          label: 'Giao thương & Hàng hải',
          count: TOTAL_ROUTES_COUNT,
          icon: <Ship className="w-3.5 h-3.5 shrink-0" />,
        },
      ],
    },
    {
      id: 'civilization',
      label: 'Văn minh & Di sản',
      items: [
        {
          key: 'eras',
          tab: 'eras',
          href: '/ky-nguyen',
          label: '8 Đại Kỷ nguyên',
          count: TOTAL_ERAS_COUNT,
          icon: <Calendar className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'literature',
          tab: 'literature',
          href: '/van-hoc-kinh-dien',
          label: 'Văn học kinh điển',
          count: TOTAL_LITERATURE_COUNT,
          icon: <BookOpen className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'documents',
          tab: 'documents',
          href: '/van-kien-lich-su',
          label: 'Chiếu, Hịch & Văn kiện',
          count: TOTAL_DOCUMENTS_COUNT,
          icon: <ScrollText className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'economy',
          tab: 'economy',
          href: '/kinh-te-tien-te',
          label: 'Tiền tệ & Kinh tế',
          count: TOTAL_ECONOMY_COUNT,
          icon: <Coins className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'cataclysms',
          tab: 'cataclysms',
          href: '/dai-dich-khi-hau',
          label: 'Đại dịch & Khí hậu',
          count: TOTAL_CATACLYSMS_COUNT,
          icon: <Activity className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'achievements',
          tab: 'achievements',
          href: '/thanh-tuu',
          label: 'Thành tựu nhân loại',
          count: TOTAL_ACHIEVEMENTS_COUNT,
          icon: <Lightbulb className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'wonders',
          tab: 'wonders',
          href: '/ky-quan',
          label: 'Kỳ quan thế giới',
          count: TOTAL_WONDERS_COUNT,
          icon: <Gem className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'architecture',
          tab: 'architecture',
          href: '/kien-truc',
          label: 'Kiến trúc',
          count: TOTAL_ARCHITECTURE_COUNT,
          icon: <Landmark className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'culture',
          tab: 'culture',
          href: '/van-hoa',
          label: 'Văn hóa',
          count: TOTAL_CULTURE_COUNT,
          icon: <BookOpen className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'religion',
          tab: 'religion',
          href: '/ton-giao',
          label: 'Tôn giáo',
          count: TOTAL_RELIGION_COUNT,
          icon: <Sparkles className="w-3.5 h-3.5 shrink-0" />,
        },
      ],
    },
    {
      id: 'research',
      label: 'Nghiên cứu & Công cụ',
      items: [
        {
          key: 'stats',
          tab: 'stats',
          href: '/thong-ke',
          label: 'Thống kê & Kỷ lục',
          icon: <BarChart3 className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'parallel',
          tab: 'parallel',
          href: `/song-song?nam=${parallelYear}`,
          label: 'Song song Đông – Tây',
          icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'compare',
          tab: 'compare',
          href: COMPARE_MODE_PATHS[compareMode],
          label: 'Bàn cân so sánh',
          icon: <Scale className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'overlap',
          tab: 'overlap',
          href: '/cung-thoi',
          label: 'Sống cùng thời?',
          icon: <Users className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'graph',
          tab: 'graph',
          href: '/mang-lien-ket',
          label: 'Mạng liên kết',
          icon: <Network className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'flashcards',
          tab: 'flashcards',
          href: '/flashcards',
          label: 'Flashcards ôn thi',
          icon: <GraduationCap className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'journeys',
          tab: 'journeys',
          href: '/hanh-trinh-lich-su',
          label: 'Hành trình chuyên đề',
          count: TOTAL_JOURNEYS_COUNT,
          icon: <BookMarked className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'on-this-day',
          tab: 'discovery',
          discoverySub: 'on-this-day',
          href: '/ngay-nay-nam-xua',
          label: 'Ngày này năm xưa',
          icon: <Calendar className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'quiz',
          tab: 'discovery',
          discoverySub: 'quiz',
          href: '/do-vui',
          label: 'Đố vui lịch sử',
          icon: <Trophy className="w-3.5 h-3.5 shrink-0" />,
        },
        {
          key: 'bookmarks',
          tab: 'discovery',
          discoverySub: 'bookmarks',
          href: '/tu-ho-so',
          label: 'Tủ hồ sơ',
          count: bookmarks.length,
          icon: <Star className="w-3.5 h-3.5 shrink-0" />,
        },
      ],
    },
  ];

  const isNavEntryActive = (entry: NavEntry) => {
    if (entry.tab === 'discovery' && entry.discoverySub) {
      return activeTab === 'discovery' && discoverySubTab === entry.discoverySub;
    }
    return activeTab === entry.tab;
  };

  const activeGroup =
    NAV_GROUPS.find((g) => g.items.some((it) => isNavEntryActive(it))) ||
    NAV_GROUPS[0];

  const handleSelectNavEntry = (entry: NavEntry) => {
    setIsDirectoryOpen(false);
    if (entry.tab === 'discovery' && entry.discoverySub) {
      handleOpenDiscovery(entry.discoverySub);
    } else {
      handleSwitchTab(entry.tab);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e0d] text-stone-100 flex flex-col">
      {/* Compact Editorial Masthead & 2-Tier Navigation */}
      <header className="sticky top-0 z-40 border-b border-stone-800/90 bg-[#121110]/95 backdrop-blur-md">
        {/* Tier 1: Masthead, Search & Utilities */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Editorial Wordmark */}
          <a
            href="/chien-tranh"
            onClick={(e) => {
              if (isPlainLeftClick(e)) {
                e.preventDefault();
                setIsDirectoryOpen(false);
                handleSwitchTab('wars');
              }
            }}
            className="flex items-center gap-2.5 min-w-0 group"
            title="Về trang chủ Chiến Tranh & Số Liệu (/chien-tranh)"
          >
            <span className="w-8 h-8 rounded-lg bg-[#1c1a16] border border-amber-500/35 flex items-center justify-center text-amber-400 shrink-0 group-hover:border-amber-400/70 transition-colors">
              <Compass className="w-4 h-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="font-serif-display text-sm sm:text-base font-bold text-stone-100 tracking-tight truncate">
                Đại Biên Niên Sử Thế Giới
              </div>
              <div className="text-[10.5px] text-stone-400 font-mono-num hidden sm:block">
                3.300.000 TCN – 12/2026 • {TOTAL_COUNTRIES_COUNT} quốc gia • {TOTAL_WARS_COUNT} chiến dịch
              </div>
            </div>
          </a>

          {/* Center: Clean Global Search Trigger */}
          <button
            type="button"
            onMouseEnter={() => {
              import('./components/GlobalOmniSearchModal');
            }}
            onClick={handleOpenOmniSearch}
            className="hidden md:flex items-center justify-between gap-3 w-full max-w-sm px-3 py-1.5 rounded-lg bg-[#191815] hover:bg-[#201f1b] border border-stone-800 hover:border-stone-700 text-xs text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            title="Tìm kiếm toàn cục (Ctrl+K)"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate">Tìm quốc gia, chiến dịch, danh tướng, tác phẩm...</span>
            </span>
            <kbd className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700/80 text-[10px] font-mono-num text-stone-400 shrink-0">
              Ctrl+K
            </kbd>
          </button>

          {/* Right: Restrained Utilities */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleOpenOmniSearch}
              className="md:hidden p-2 rounded-lg text-stone-300 hover:text-amber-300 hover:bg-stone-800/70 transition-colors cursor-pointer"
              title="Tìm kiếm (Ctrl+K)"
              aria-label="Tìm kiếm"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileNavCollapsed((prev) => !prev)}
              className={`md:hidden no-print inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isMobileNavCollapsed
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/45'
                  : 'bg-[#191815] text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
              title={
                isMobileNavCollapsed
                  ? 'Hiện thanh chuyên mục'
                  : 'Ẩn bớt thanh chuyên mục để mở rộng màn hình'
              }
              aria-label={
                isMobileNavCollapsed
                  ? 'Hiện thanh chuyên mục'
                  : 'Ẩn bớt thanh chuyên mục'
              }
            >
              {isMobileNavCollapsed ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsDirectoryOpen((prev) => !prev)}
              className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isDirectoryOpen
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/50'
                  : 'bg-[#191815] text-stone-300 border-stone-800 hover:border-stone-700 hover:text-stone-100'
              }`}
              title="Mở mục lục đầy đủ 34 chuyên mục"
            >
              {isDirectoryOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <LayoutGrid className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Mục lục</span>
            </button>

            <a
              href="/tu-ho-so"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  setIsDirectoryOpen(false);
                  handleOpenDiscovery('bookmarks');
                }
              }}
              title="Tủ hồ sơ đã lưu (/tu-ho-so)"
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                activeTab === 'discovery' && discoverySubTab === 'bookmarks'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/50'
                  : 'bg-[#191815] text-stone-300 border-stone-800 hover:border-stone-700 hover:text-amber-300'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span className="font-mono-num">{bookmarks.length}</span>
            </a>

            <button
              type="button"
              onClick={() =>
                setThemeMode((prev) =>
                  prev === 'dark' ? 'parchment' : 'dark'
                )
              }
              title={
                themeMode === 'parchment'
                  ? 'Chuyển sang nền tối'
                  : 'Chuyển sang chế độ Giấy cổ (Sepia)'
              }
              className="no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#191815] hover:bg-[#22201c] text-stone-300 hover:text-amber-300 border border-stone-800 transition-colors cursor-pointer"
            >
              {themeMode === 'parchment' ? (
                <Moon className="w-3.5 h-3.5" />
              ) : (
                <Sun className="w-3.5 h-3.5" />
              )}
              <span className="hidden lg:inline">
                {themeMode === 'parchment' ? 'Nền tối' : 'Giấy cổ'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyCurrentUrl}
              title={`Sao chép liên kết hiện tại: ${currentUrlDisplay}`}
              className="no-print hidden sm:inline-flex items-center gap-1 p-1.5 px-2 rounded-lg text-xs text-stone-400 hover:text-stone-100 bg-[#191815] border border-stone-800 hover:border-stone-700 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Link2 className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              title="In hoặc xuất PDF A4"
              className="no-print hidden sm:inline-flex items-center p-1.5 px-2 rounded-lg text-xs text-stone-400 hover:text-stone-100 bg-[#191815] border border-stone-800 hover:border-stone-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tier 2A: 5 Editorial Section Tabs */}
        <nav
          aria-label="Danh mục chính"
          className={`border-t border-stone-800/80 bg-[#141311] ${
            isMobileNavCollapsed ? 'hidden md:block' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto px-2 sm:px-6 flex items-center gap-0.5 sm:gap-1 overflow-x-auto touch-pan-x [scrollbar-width:none] [-webkit-overflow-scrolling:touch]">
            {NAV_GROUPS.map((group) => {
              const isCurrentGroup = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setIsDirectoryOpen(false);
                    if (!isCurrentGroup) {
                      handleSelectNavEntry(group.items[0]);
                    }
                  }}
                  className={`relative px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isCurrentGroup
                      ? 'text-amber-300'
                      : 'text-stone-400 hover:text-stone-100'
                  }`}
                >
                  {group.label}
                  {isCurrentGroup && (
                    <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-amber-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Tier 2B: Sub-modules of Active Editorial Section */}
        <div
          className={`border-t border-stone-800/60 bg-[#100f0e] ${
            isMobileNavCollapsed ? 'hidden md:block' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-1.5 flex items-center gap-1 overflow-x-auto touch-pan-x [scrollbar-width:none] [-webkit-overflow-scrolling:touch]">
            {activeGroup.items.map((item) => {
              const active = isNavEntryActive(item);
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => prefetchTabChunk(item.tab)}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      handleSelectNavEntry(item);
                    }
                  }}
                  title={`Đường dẫn: ${item.href}`}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-amber-500/15 text-amber-200 font-semibold border border-amber-500/35'
                      : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800/50 border border-transparent'
                  }`}
                >
                  <span className={active ? 'text-amber-400' : 'text-stone-500'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="text-[10px] font-mono-num text-stone-500">
                      {item.count}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>

        {/* Optional Full Editorial Directory Drawer (Scrollable on Mobile & Tablet) */}
        {isDirectoryOpen && (
          <div className="border-t border-stone-800 bg-[#131210] shadow-2xl max-h-[75dvh] overflow-y-auto overscroll-contain">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.id} className="space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 border-b border-stone-800 pb-1.5">
                    {group.label}
                  </div>
                  <ul className="space-y-0.5">
                    {group.items.map((item) => {
                      const active = isNavEntryActive(item);
                      return (
                        <li key={item.key}>
                          <a
                            href={item.href}
                            onClick={(e) => {
                              if (isPlainLeftClick(e)) {
                                e.preventDefault();
                                handleSelectNavEntry(item);
                              }
                            }}
                            className={`flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-xs transition-colors ${
                              active
                                ? 'bg-amber-500/15 text-amber-200 font-semibold'
                                : 'text-stone-300 hover:bg-stone-800/60 hover:text-white'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <span className="text-stone-500">{item.icon}</span>
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.count !== undefined && (
                              <span className="text-[10px] font-mono-num text-stone-500 shrink-0">
                                {item.count}
                              </span>
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Compact Featured Campaigns Strip on Wars Tab */}
      {activeTab === 'wars' && (
        <div className="border-b border-stone-800/70 bg-[#11100f]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto [scrollbar-width:none]">
            <span className="text-[11px] font-semibold text-stone-400 inline-flex items-center gap-1.5 shrink-0 pr-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              Tiêu biểu:
            </span>
            {FEATURED_WAR_SPECS.map(({ id, shortTitle }) => {
              const fa = getFlagsForWarSide(id, 'sideA')[0];
              return (
                <a
                  key={id}
                  href={`/chien-tranh/${id}`}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      handleOpenWarById(id);
                    }
                  }}
                  title={`Mở hồ sơ: ${shortTitle}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#191815] hover:bg-[#23211c] border border-stone-800 hover:border-amber-500/45 text-xs text-stone-300 hover:text-amber-200 whitespace-nowrap transition-colors shrink-0"
                >
                  {fa && (
                    <img
                      src={fa.url}
                      alt={fa.countryName}
                      className="w-3.5 h-2.5 rounded-[1px] object-cover border border-white/15 shrink-0"
                    />
                  )}
                  <span>{shortTitle}</span>
                  <ChevronRight className="w-3 h-3 text-stone-500" />
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Active Module Content (Lazy Code-Split Modules) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        <ModuleErrorBoundary
          resetKey={activeTab}
          moduleLabel={TAB_TITLES[activeTab]}
          onResetHome={() => handleSwitchTab('wars')}
        >
        <Suspense fallback={<ModuleLoadingFallback />}>
          {activeTab === 'wars' && (
            <WarArchiveView
              onSelectWar={(war) => handleSelectWar(war)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'countries' && (
            <WorldCountriesHistoryView
              onSelectCountry={(country) => handleSelectCountry(country)}
              onOpenLightbox={openLightbox}
              focusedCountryId={focusedMapCountryId}
              isDetailModalOpen={Boolean(selectedCountryId)}
              onClearFocusedCountry={() => setFocusedMapCountryId(null)}
            />
          )}

          {activeTab === 'commanders' && (
            <CommandersGalleryView
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'armies' && (
            <FamousArmiesView
              initialArmyId={routedArmyId}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'military-art' && (
            <MilitaryArtAndFormationsView
              initialItemId={routedMilitaryArtId}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
            />
          )}

          {activeTab === 'weapons' && (
            <WeaponsTacticsView
              initialWeaponId={routedWeaponId}
              onSelectWar={(war) => handleSelectWar(war)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'atlas' && (
            <GlobalAtlasView
              initialEmpireId={atlasEmpireId}
              onEmpireChange={(empId) => {
                setAtlasEmpireId(empId);
                pushUrlPath(empId ? `/atlas-de-che/${empId}` : '/atlas-de-che');
              }}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onNavigateTab={(t) => handleSwitchTab(t)}
            />
          )}

          {activeTab === 'trade' && (
            <TradeExplorationView
              initialRouteId={routedTradeRouteId}
              onRouteChange={(rId) => {
                setRoutedTradeRouteId(rId);
                pushUrlPath(
                  rId
                    ? `/giao-thuong-tham-hiem/${rId}`
                    : '/giao-thuong-tham-hiem'
                );
              }}
            />
          )}

          {activeTab === 'eras' && (
            <ErasTimelineView
              initialEraId={routedEraId}
              onSelectWar={(war) => handleSelectWar(war)}
              onJumpToModule={(t) => handleSwitchTab(t)}
            />
          )}

          {activeTab === 'achievements' && (
            <HumanAchievementsView
              initialAchievementId={routedAchievementId}
              onAchievementSelectChange={(achId) => {
                setRoutedAchievementId(achId);
                pushUrlPath(achId ? `/thanh-tuu/${achId}` : '/thanh-tuu');
              }}
              onOpenLightbox={openLightbox}
              onDetailModalChange={setIsSubViewModalOpen}
            />
          )}

          {activeTab === 'wonders' && (
            <WorldWondersView
              initialWonderId={routedWonderId}
              onWonderSelectChange={(wId) => {
                setRoutedWonderId(wId);
                pushUrlPath(wId ? `/ky-quan/${wId}` : '/ky-quan');
              }}
              onOpenLightbox={openLightbox}
              onDetailModalChange={setIsSubViewModalOpen}
            />
          )}

          {activeTab === 'culture' && (
            <CultureView
              initialCultureId={routedCultureId}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'architecture' && (
            <ArchitectureView
              initialArchitectureId={routedArchitectureId}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'religion' && (
            <ReligionView
              initialReligionId={routedReligionId}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'genealogy' && (
            <RoyalGenealogyView
              initialTreeId={routedGenealogyId}
              initialCountryIso={routedGenealogyCountryIso}
              initialNodeId={routedGenealogyNodeId}
              onTreeChange={(treeId, cIso) => {
                setRoutedGenealogyId(treeId || null);
                setRoutedGenealogyNodeId(null);
                if (cIso !== undefined) {
                  setRoutedGenealogyCountryIso(cIso);
                }
                const effIso =
                  cIso !== undefined ? cIso : routedGenealogyCountryIso;
                if (treeId && effIso) {
                  pushUrlPath(`/pha-he-ke-vi/${treeId}?quoc-gia=${effIso}`);
                } else if (treeId) {
                  pushUrlPath(`/pha-he-ke-vi/${treeId}`);
                } else if (effIso) {
                  pushUrlPath(`/pha-he-ke-vi?quoc-gia=${effIso}`);
                } else {
                  pushUrlPath('/pha-he-ke-vi');
                }
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'treaties' && (
            <HistoricalTreatiesView
              initialTreatyId={routedTreatyId}
              onTreatyChange={(treatyId) => {
                setRoutedTreatyId(treatyId);
                pushUrlPath(`/hiep-uoc-lich-su/${treatyId}`);
              }}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountryId={handleSelectCountryById}
            />
          )}

          {activeTab === 'cataclysms' && (
            <PandemicsClimateView
              initialEventId={routedCataclysmId}
              onEventChange={(eventId) => {
                setRoutedCataclysmId(eventId);
                pushUrlPath(`/dai-dich-khi-hau/${eventId}`);
              }}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountryId={handleSelectCountryById}
            />
          )}

          {activeTab === 'economy' && (
            <EconomicHistoryView
              initialEconomyId={routedEconomyId}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'documents' && (
            <HistoricalDocumentsView
              initialDocumentId={routedDocumentId}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'literature' && (
            <WorldLiteratureView
              initialWorkId={routedLiteratureWorkId}
              initialChapterNo={routedLiteratureChapterNo}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onSelectCountryId={handleSelectCountryById}
              onOpenLightbox={openLightbox}
              onDetailModalChange={setIsSubViewModalOpen}
            />
          )}

          {activeTab === 'journeys' && (
            <HistoricalJourneysView
              initialJourneyId={routedJourneyId}
              onJourneyChange={(jId) => {
                setRoutedJourneyId(jId);
                pushUrlPath(`/hanh-trinh-lich-su/${jId}`);
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
              onNavigatePath={handleNavigatePath}
            />
          )}

          {activeTab === 'battle-replay' && (
            <TacticalBattleReplayView
              initialScenarioId={routedScenarioId}
              onScenarioChange={(scId) => {
                setRoutedScenarioId(scId);
                pushUrlPath(`/sa-ban-tran-danh/${scId}`);
              }}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountryId={handleSelectCountryById}
            />
          )}

          {activeTab === 'year-map' && (
            <YearSliderWorldMapView
              initialYear={yearMapYear}
              onYearChange={(yr) => {
                setYearMapYear(yr);
                pushUrlPath(`/ban-do-theo-nam?nam=${yr}`, true);
              }}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountryId={handleSelectCountryById}
            />
          )}

          {activeTab === 'capitals' && (
            <HistoricalCapitalsView
              initialCapitalId={routedCapitalId}
              onCapitalUrlChange={(capId) => {
                setRoutedCapitalId(capId);
                pushUrlPath(`/co-do-lich-su/${capId}`);
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'espionage' && (
            <EspionageStratagemsView
              initialEntryId={routedEspionageId}
              onEntryUrlChange={(eId) => {
                setRoutedEspionageId(eId);
                pushUrlPath(`/tinh-bao-muu-luoc/${eId}`);
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'lexicon' && (
            <HistoricalLexiconView
              initialTermId={routedLexiconTermId}
              onTermUrlChange={(tId) => {
                setRoutedLexiconTermId(tId);
                pushUrlPath(`/tu-dien-lich-su/${tId}`);
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'kinship' && (
            <RoyalGenealogyView
              initialTreeId={routedGenealogyId}
              initialCountryIso={routedGenealogyCountryIso}
              initialOpenKinshipStudio={true}
              onTreeChange={(treeId, cIso) => {
                setRoutedGenealogyId(treeId || null);
                if (cIso !== undefined) {
                  setRoutedGenealogyCountryIso(cIso);
                }
                const effIso =
                  cIso !== undefined ? cIso : routedGenealogyCountryIso;
                if (treeId && effIso) {
                  pushUrlPath(`/do-huyet-thong/${treeId}?quoc-gia=${effIso}`);
                } else if (treeId) {
                  pushUrlPath(`/do-huyet-thong/${treeId}`);
                } else if (effIso) {
                  pushUrlPath(`/do-huyet-thong?quoc-gia=${effIso}`);
                } else {
                  pushUrlPath('/do-huyet-thong');
                }
              }}
              onSelectCountryId={handleSelectCountryById}
              onSelectWar={(war) => handleSelectWar(war)}
              onOpenLightbox={openLightbox}
            />
          )}

          {activeTab === 'stats' && (
            <HistoricalStatsView
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onSelectEmpireOnAtlas={(empId) => {
                setAtlasEmpireId(empId);
                setActiveTab('atlas');
                pushUrlPath(`/atlas-de-che/${empId}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'parallel' && (
            <ParallelTimelineView
              initialYear={parallelYear}
              onYearChange={(yr) => {
                setParallelYear(yr);
                pushUrlPath(`/song-song?nam=${yr}`, true);
              }}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onSelectWar={(war) => handleSelectWar(war)}
              onNavigateTab={(t) => handleSwitchTab(t)}
            />
          )}

          {activeTab === 'compare' && (
            <ComparisonArenaView
              initialMode={compareMode}
              onModeChange={(nextMode) => {
                setCompareMode(nextMode);
                pushUrlPath(COMPARE_MODE_PATHS[nextMode]);
              }}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'discovery' && (
            <DiscoveryHubView
              initialSubTab={discoverySubTab}
              onSubTabChange={(nextSub) => {
                setDiscoverySubTab(nextSub);
                pushUrlPath(DISCOVERY_SUBTAB_PATHS[nextSub]);
              }}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onNavigateTab={(t) => handleSwitchTab(t)}
            />
          )}

          {activeTab === 'overlap' && (
            <HistoricalOverlapView
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onSelectWar={(war) => handleSelectWar(war)}
            />
          )}

          {activeTab === 'graph' && (
            <KnowledgeGraphView
              onSelectWar={(war) => handleSelectWar(war)}
              onSelectCommander={(cmd) => handleSelectCommander(cmd)}
              onSelectCountry={(country) => handleSelectCountry(country)}
              onNavigatePath={handleNavigatePath}
            />
          )}

          {activeTab === 'flashcards' && <HistoricalFlashcardsView />}
        </Suspense>
        </ModuleErrorBoundary>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-stone-800/80 bg-[#0b0b0a] py-5 px-4 sm:px-6 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <strong className="text-stone-200 font-serif-display">
              Đại Biên Niên Sử Thế Giới
            </strong>{' '}
            • 3.300.000 TCN – 12/2026
          </div>
          <div className="text-stone-500">
            {TOTAL_COUNTRIES_COUNT} quốc gia • {TOTAL_COMMANDERS_COUNT} danh tướng •{' '}
            {TOTAL_WARS_COUNT} chiến dịch • {TOTAL_LITERATURE_COUNT} tác phẩm văn học •{' '}
            {TOTAL_GENEALOGIES_COUNT} phả hệ • {TOTAL_WONDERS_COUNT} kỳ quan
          </div>
        </div>
      </footer>

      {/* Floating Scroll-To-Top Button ONLY on Main Page (Hidden when ANY detail modal, search modal, or lightbox is open) */}
      <ScrollToTopButton
        hidden={Boolean(
          selectedCountryId ||
            selectedWar ||
            selectedCommanderId ||
            lightboxState ||
            isSubViewModalOpen ||
            isOmniSearchOpen
        )}
      />

      {/* Global Omni-Search Modal (Ctrl+K / /tim-kiem / z-75) */}
      {isOmniSearchOpen && (
        <Suspense fallback={<ModalLoadingFallback />}>
          <GlobalOmniSearchModal
            isOpen={isOmniSearchOpen}
            onClose={handleCloseOmniSearch}
            onSelectCountry={(country) => handleSelectCountry(country)}
            onSelectWar={(war) => handleSelectWar(war)}
            onSelectCommander={(cmd) => handleSelectCommander(cmd)}
            onJumpToTab={(t) => handleSwitchTab(t)}
            onNavigatePath={handleNavigatePath}
          />
        </Suspense>
      )}

      {/* Country Chronological History & Dynasties Modal (/quoc-gia/:id / z-48) */}
      {selectedCountryId && (
        <Suspense fallback={<ModalLoadingFallback />}>
          <LazyCountryModalHost
            countryId={selectedCountryId}
            focusRulerTarget={routedCountryRulerFocus}
            onClose={() => handleSelectCountry(null)}
            onChangeCountryId={handleSelectCountryById}
            onSelectWar={(war) => handleSelectWar(war)}
            onSelectCommander={(cmd) => handleSelectCommander(cmd)}
            onOpenLightbox={openLightbox}
            onOpenCountryGenealogy={(iso) => {
              setSelectedCountryId(null);
              setSelectedCountryLabel(null);
              setRoutedCountryRulerFocus(null);
              setRoutedGenealogyId(null);
              setRoutedGenealogyNodeId(null);
              setRoutedGenealogyCountryIso(iso);
              setActiveTab('genealogy');
              pushUrlPath(`/pha-he-ke-vi?quoc-gia=${iso}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}

      {/* Detailed War & Interactive Tactical Map Modal (/chien-tranh/:id / z-50) */}
      {selectedWar && (
        <Suspense fallback={<ModalLoadingFallback />}>
          <WarDetailModal
            war={selectedWar}
            initialBattleIdx={routedWarBattleIdx}
            onClose={() => handleSelectWar(null)}
            onOpenLightbox={openLightbox}
            onSelectCommander={(cmd) => handleSelectCommander(cmd)}
            onNavigateWar={handleNavigateWar}
            onOpenTacticalScenario={(scenarioId) => {
              setSelectedWar(null);
              setRoutedWarBattleIdx(null);
              setRoutedScenarioId(scenarioId);
              setActiveTab('battle-replay');
              pushUrlPath(`/sa-ban-tran-danh/${scenarioId}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}

      {/* Commander Detailed Biography & Compiled Military Deeds Modal (/danh-tuong/:id / z-58) */}
      {selectedCommanderId && (
        <Suspense fallback={<ModalLoadingFallback />}>
          <LazyCommanderModalHost
            commanderId={selectedCommanderId}
            onClose={() => handleSelectCommander(null)}
            onSelectWar={(war) => handleSelectWar(war)}
            onOpenLightbox={openLightbox}
          />
        </Suspense>
      )}

      {/* Full-Screen Museum Lightbox Image Viewer (z-70) */}
      {lightboxState && (
        <ImageLightboxModal
          items={lightboxState.items}
          currentIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(newIdx) =>
            setLightboxState((prev) => (prev ? { ...prev, index: newIdx } : null))
          }
        />
      )}
    </div>
  );
}

export default App;

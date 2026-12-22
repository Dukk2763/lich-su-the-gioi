import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  LITERATURE_GROUP_META,
  LiteraryWorkRecord,
  LiteratureRegionGroup,
  WORLD_LITERATURE_WORKS,
} from '../data/worldLiterature';
import { HISTORICAL_ERAS } from '../data/eras';
import { ALL_WARS } from '../data/wars';
import type { CommanderProfile } from '../data/commanders';
import {
  getCachedCommanders,
  loadCommanders,
  useIdleDataset,
} from '../utils/lazyData';

const EMPTY_COMMANDERS: CommanderProfile[] = [];
import { FLAG_REGISTRY } from '../data/warFlags';
import { MediaItem } from '../data/mediaCatalog';
import { EraId, WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import { LiteratureAudiobookPlayer } from './LiteratureAudiobookPlayer';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import { pushUrlPath } from '../utils/router';
import {
  fetchCatalogChapterDirect,
  fetchExternalBookChapterDirect,
  loadBundledVietnameseBook,
  searchExternalLiteratureDirect,
} from '../utils/clientLiteratureFetcher';
import {
  getCachedVietnameseTranslation,
  translateChapterToVietnamese,
} from '../utils/clientVietnameseTranslator';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Database,
  ExternalLink,
  Globe,
  Headphones,
  Languages,
  Layers,
  List,
  Loader2,
  Maximize2,
  Moon,
  Search,
  Sparkles,
  Sun,
  Swords,
  Type,
  Volume2,
  X,
} from 'lucide-react';

interface WorldLiteratureViewProps {
  initialWorkId?: string | null;
  initialChapterNo?: number | null;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (cmd: CommanderProfile) => void;
  onSelectCountryId: (iso: string) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
  onDetailModalChange?: (open: boolean) => void;
}

interface ChapterTocEntry {
  chapter_no: number;
  chapter_title: string;
  language: string;
  source_name: string;
}

interface LoadedChapterPayload {
  id: string;
  work_id: string;
  chapter_no: number;
  chapter_title: string;
  language: string;
  source_name: string;
  source_url: string;
  content: string;
}

interface ExternalBookHit {
  source: 'vi-wikisource' | 'gutenberg';
  sourceLabel: string;
  externalId: string;
  title: string;
  author?: string;
  snippet?: string;
  language: string;
  downloadCount?: number;
  coverUrl?: string;
  url: string;
}

type ReaderPaperTheme = 'night' | 'sepia' | 'paper';

const PROGRESS_STORAGE_KEY = 'chronos_literature_reading_progress_v1';

function loadSavedProgress(): Record<string, { chapterNo: number; title: string }> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const WorldLiteratureView: React.FC<WorldLiteratureViewProps> = ({
  initialWorkId = null,
  initialChapterNo = null,
  onSelectWar,
  onSelectCommander,
  onSelectCountryId,
  onOpenLightbox,
  onDetailModalChange,
}) => {
  const [viewTab, setViewTab] = useState<'catalog' | 'Vietnamese-full' | 'multi-source'>(
    'catalog'
  );
  const [regionFilter, setRegionFilter] = useState<LiteratureRegionGroup | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [isDirectoryExpanded, setIsDirectoryExpanded] = useState(true);
  const [showAllDirectoryItems, setShowAllDirectoryItems] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(initialWorkId);

  // Built-in Full-Text E-Reader State
  const [readerOpen, setReaderOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<LiteraryWorkRecord | null>(null);
  const [activeExternalBook, setActiveExternalBook] = useState<ExternalBookHit | null>(
    null
  );
  const [readerSubMode, setReaderSubMode] = useState<'fulltext' | 'vietnamese-guide'>(
    'fulltext'
  );
  const [activeChapterNo, setActiveChapterNo] = useState<number>(1);
  const [chapterData, setChapterData] = useState<LoadedChapterPayload | null>(null);
  const [tocList, setTocList] = useState<ChapterTocEntry[]>([]);
  const [fromPgCache, setFromPgCache] = useState<boolean>(false);
  const [loadingChapter, setLoadingChapter] = useState(false);
  const [chapterError, setChapterError] = useState<string | null>(null);
  const [tocSearch, setTocSearch] = useState('');
  const [inTextFilter, setInTextFilter] = useState('');
  const [showMobileToc, setShowMobileToc] = useState(false);
  const [hideReaderChrome, setHideReaderChrome] = useState(false);
  const [preferVietnameseTranslation, setPreferVietnameseTranslation] = useState<boolean>(true);
  const [translatedChapter, setTranslatedChapter] = useState<{
    key: string;
    title: string;
    content: string;
    provider: string;
  } | null>(null);
  const [translatingVi, setTranslatingVi] = useState<boolean>(false);
  const [translateProgress, setTranslateProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const [translateRetryToken, setTranslateRetryToken] = useState<number>(0);

  // Reader Typography & Paper Theme
  const [paperTheme, setPaperTheme] = useState<ReaderPaperTheme>('sepia');
  const [fontSizePx, setFontSizePx] = useState<number>(18);
  const [useSerifFont, setUseSerifFont] = useState<boolean>(true);
  const [readingProgress, setReadingProgress] = useState<
    Record<string, { chapterNo: number; title: string }>
  >(() => loadSavedProgress());

  // Built-in Audiobook Story Narration Studio State
  const [activeAudioParaIdx, setActiveAudioParaIdx] = useState<number | null>(null);
  const [audioAutoStartSignal, setAudioAutoStartSignal] = useState<number>(0);
  const [pendingAutoPlayOnLoad, setPendingAutoPlayOnLoad] = useState<boolean>(false);
  const [audioAutoScroll, setAudioAutoScroll] = useState<boolean>(true);
  const [requestedJumpParagraph, setRequestedJumpParagraph] = useState<{
    idx: number;
    token: number;
  } | null>(null);

  // Live Multi-Source Search State (Wikisource Vi + Project Gutenberg 70k+)
  const [extQuery, setExtQuery] = useState('Tam quốc');
  const [extLoading, setExtLoading] = useState(false);
  const [extViResults, setExtViResults] = useState<ExternalBookHit[]>([]);
  const [extGutenbergResults, setExtGutenbergResults] = useState<ExternalBookHit[]>([]);
  const [extSearchedOnce, setExtSearchedOnce] = useState(false);

  const readerScrollRef = useRef<HTMLDivElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  const eraMap = useMemo(
    () => Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e])),
    []
  );
  const warMap = useMemo(
    () => Object.fromEntries(ALL_WARS.map((w) => [w.id, w])),
    []
  );
  const commandersList = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );
  const cmdMap = useMemo(
    () => Object.fromEntries(commandersList.map((c) => [c.id, c])),
    [commandersList]
  );

  const saveProgress = useCallback((workKey: string, chNo: number, chTitle: string) => {
    setReadingProgress((prev) => {
      const next = { ...prev, [workKey]: { chapterNo: chNo, title: chTitle } };
      try {
        window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota
      }
      return next;
    });
  }, []);

  const fetchCatalogChapter = useCallback(
    async (work: LiteraryWorkRecord, chNo: number, updateUrl = true) => {
      setActiveExternalBook(null);
      setActiveWork(work);
      setReaderOpen(true);
      setActiveChapterNo(chNo);
      setLoadingChapter(true);
      setChapterError(null);
      setShowMobileToc(false);

      if (updateUrl) {
        pushUrlPath(`/van-hoc-kinh-dien/${work.id}/chuong/${chNo}`);
      }

      try {
        let resolved: {
          chapter: LoadedChapterPayload;
          toc: ChapterTocEntry[];
          fromCache: boolean;
        } | null = null;

        // Priority #1: Instant 0ms bundled Vietnamese literary edition (works on both localhost and GitHub Pages)
        const bundledBook = await loadBundledVietnameseBook(work.id);
        if (bundledBook?.chapters?.[String(chNo)]) {
          resolved = await fetchCatalogChapterDirect(work, chNo);
        }

        if (!resolved) {
          try {
            const res = await fetch(
              `/api/db/literature/chapter?workId=${encodeURIComponent(
                work.id
              )}&chapterNo=${chNo}`
            );
            const ct = res.headers.get('content-type') || '';
            if (res.ok && ct.includes('application/json')) {
              const data = await res.json();
              if (data?.ok && data?.chapter) {
                resolved = {
                  chapter: data.chapter,
                  toc: Array.isArray(data.toc) ? data.toc : [],
                  fromCache: Boolean(data.fromCache),
                };
              }
            }
          } catch {
            // Local backend unavailable (e.g. GitHub Pages static hosting) -> fallback directly to browser CORS API
          }
        }

        if (!resolved) {
          resolved = await fetchCatalogChapterDirect(work, chNo);
        }

        setChapterData(resolved.chapter);
        setTocList(resolved.toc);
        setFromPgCache(resolved.fromCache);
        saveProgress(
          work.id,
          resolved.chapter.chapter_no,
          resolved.chapter.chapter_title
        );
        window.setTimeout(() => {
          readerScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }, 30);
      } catch (err) {
        setChapterError(
          err instanceof Error ? err.message : 'Lỗi kết nối nguồn văn bản.'
        );
      } finally {
        setLoadingChapter(false);
      }
    },
    [saveProgress]
  );

  const fetchExternalBookChapter = useCallback(
    async (hit: ExternalBookHit, chNo: number) => {
      setActiveWork(null);
      setActiveExternalBook(hit);
      setReaderSubMode('fulltext');
      setReaderOpen(true);
      setActiveChapterNo(chNo);
      setLoadingChapter(true);
      setChapterError(null);
      setShowMobileToc(false);

      try {
        let resolved: {
          chapter: LoadedChapterPayload;
          toc: ChapterTocEntry[];
          fromCache: boolean;
        } | null = null;

        try {
          const res = await fetch(
            `/api/db/literature/external-read?source=${encodeURIComponent(
              hit.source
            )}&externalId=${encodeURIComponent(hit.externalId)}&chapterNo=${chNo}`
          );
          const ct = res.headers.get('content-type') || '';
          if (res.ok && ct.includes('application/json')) {
            const data = await res.json();
            if (data?.ok && data?.chapter) {
              resolved = {
                chapter: data.chapter,
                toc: Array.isArray(data.toc) ? data.toc : [],
                fromCache: Boolean(data.fromCache),
              };
            }
          }
        } catch {
          // fallback directly to browser CORS API
        }

        if (!resolved) {
          resolved = await fetchExternalBookChapterDirect(hit);
        }

        setChapterData(resolved.chapter);
        setTocList(resolved.toc);
        setFromPgCache(resolved.fromCache);
        window.setTimeout(() => {
          readerScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }, 30);
      } catch (err) {
        setChapterError(
          err instanceof Error ? err.message : 'Lỗi tải văn bản từ nguồn ngoài.'
        );
      } finally {
        setLoadingChapter(false);
      }
    },
    []
  );

  // Sync deep-link route `/van-hoc-kinh-dien/:workId` or `/van-hoc-kinh-dien/:workId/chuong/:chapterNo`
  useEffect(() => {
    if (!initialWorkId) return;
    const found = WORLD_LITERATURE_WORKS.find((w) => w.id === initialWorkId);
    if (!found) return;

    if (typeof initialChapterNo === 'number' && initialChapterNo >= 1) {
      fetchCatalogChapter(found, initialChapterNo, false);
      return;
    }

    setRegionFilter('all');
    setEraFilter('all');
    setSearchQuery('');
    setHighlightedId(found.id);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === found.id ? null : prev));
    }, 4500);
    window.setTimeout(() => {
      document
        .getElementById(`literature-work-${found.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [initialWorkId, initialChapterNo, fetchCatalogChapter]);

  const chapterCacheKey = chapterData
    ? `${chapterData.work_id}::ch-${chapterData.chapter_no}::${chapterData.language}`
    : '';
  const isForeignChapter = Boolean(
    chapterData && chapterData.language && chapterData.language !== 'vi'
  );
  const activeTranslation =
    isForeignChapter &&
    preferVietnameseTranslation &&
    translatedChapter?.key === chapterCacheKey
      ? translatedChapter
      : null;

  // Automatically translate non-Vietnamese chapters (Chinese, English, French...) into Vietnamese
  useEffect(() => {
    if (
      !readerOpen ||
      !chapterData ||
      !isForeignChapter ||
      !preferVietnameseTranslation ||
      readerSubMode !== 'fulltext'
    ) {
      setTranslatingVi(false);
      setTranslateProgress(null);
      return;
    }

    if (translatedChapter?.key === chapterCacheKey) {
      setTranslatingVi(false);
      return;
    }

    const cached = getCachedVietnameseTranslation(chapterCacheKey);
    if (cached) {
      setTranslatedChapter({
        key: chapterCacheKey,
        title: cached.title,
        content: cached.content,
        provider: cached.provider,
      });
      setTranslateError(null);
      setTranslatingVi(false);
      return;
    }

    const controller = new AbortController();
    setTranslatingVi(true);
    setTranslateError(null);
    setTranslateProgress({ done: 0, total: 1 });

    translateChapterToVietnamese({
      cacheKey: chapterCacheKey,
      sourceLang: chapterData.language,
      title: chapterData.chapter_title,
      content: chapterData.content,
      signal: controller.signal,
      onProgress: (done, total) => {
        if (!controller.signal.aborted) {
          setTranslateProgress({ done, total });
        }
      },
    })
      .then((res) => {
        if (controller.signal.aborted) return;
        setTranslatedChapter({
          key: chapterCacheKey,
          title: res.title,
          content: res.content,
          provider: res.provider,
        });
        setTranslateError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setTranslateError(
          err instanceof Error
            ? err.message
            : 'Không thể dịch tự động chương này lúc này.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setTranslatingVi(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [
    readerOpen,
    chapterData,
    chapterCacheKey,
    isForeignChapter,
    preferVietnameseTranslation,
    readerSubMode,
    translatedChapter?.key,
    translateRetryToken,
  ]);

  // Background prefetch & pre-translate NEXT chapter so turning pages is 0ms in Vietnamese
  useEffect(() => {
    if (
      !readerOpen ||
      !activeWork ||
      !preferVietnameseTranslation ||
      loadingChapter ||
      translatingVi
    ) {
      return;
    }
    const nextNo = activeChapterNo + 1;
    if (tocList.length > 0 && nextNo > tocList.length) return;
    if (activeWork.sourceConfig.lang === 'vi') return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const nextRes = await fetchCatalogChapterDirect(activeWork, nextNo);
        if (controller.signal.aborted) return;
        if (nextRes.chapter.language === 'vi') return; // Already bundled in Vietnamese
        const nextKey = `${nextRes.chapter.work_id}::ch-${nextRes.chapter.chapter_no}::${nextRes.chapter.language}`;
        if (getCachedVietnameseTranslation(nextKey)) return;
        await translateChapterToVietnamese({
          cacheKey: nextKey,
          sourceLang: nextRes.chapter.language,
          title: nextRes.chapter.chapter_title,
          content: nextRes.chapter.content,
          signal: controller.signal,
        });
      } catch {
        // Silent background prefetch
      }
    }, 1400);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    readerOpen,
    activeWork,
    activeChapterNo,
    tocList.length,
    preferVietnameseTranslation,
    loadingChapter,
    translatingVi,
  ]);

  // Auto-start audiobook once chapter finishes loading (and Vietnamese translation finishes if foreign)
  useEffect(() => {
    if (
      pendingAutoPlayOnLoad &&
      !loadingChapter &&
      !translatingVi &&
      chapterData &&
      readerOpen
    ) {
      setPendingAutoPlayOnLoad(false);
      setAudioAutoStartSignal((s) => s + 1);
    }
  }, [pendingAutoPlayOnLoad, loadingChapter, translatingVi, chapterData, readerOpen]);

  // Smoothly auto-scroll active narrated paragraph into center of reading view
  useEffect(() => {
    if (activeAudioParaIdx === null || !audioAutoScroll || !readerOpen) return;
    const el = document.getElementById(`reader-para-${activeAudioParaIdx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeAudioParaIdx, audioAutoScroll, readerOpen]);

  // Notify parent App when full-screen E-Reader modal opens/closes (hides floating ScrollToTopButton)
  useEffect(() => {
    onDetailModalChange?.(readerOpen);
    return () => {
      onDetailModalChange?.(false);
    };
  }, [readerOpen, onDetailModalChange]);

  // Close E-Reader on Escape key
  useEffect(() => {
    if (!readerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReaderOpen(false);
        pushUrlPath(
          activeWork ? `/van-hoc-kinh-dien/${activeWork.id}` : '/van-hoc-kinh-dien'
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readerOpen, activeWork]);

  const closeReader = () => {
    setReaderOpen(false);
    pushUrlPath(
      activeWork ? `/van-hoc-kinh-dien/${activeWork.id}` : '/van-hoc-kinh-dien'
    );
  };

  const handleStepChapter = (nextNo: number) => {
    if (nextNo < 1 || (tocList.length > 0 && nextNo > tocList.length)) return;
    if (activeWork) {
      fetchCatalogChapter(activeWork, nextNo, true);
    } else if (activeExternalBook) {
      fetchExternalBookChapter(activeExternalBook, nextNo);
    }
  };

  const handleRunExternalSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = extQuery.trim();
    if (!q) return;
    setExtLoading(true);
    setExtSearchedOnce(true);
    try {
      let handled = false;
      try {
        const res = await fetch(
          `/api/db/literature/search?q=${encodeURIComponent(q)}`
        );
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const data = await res.json();
          setExtViResults(Array.isArray(data?.viWikisource) ? data.viWikisource : []);
          setExtGutenbergResults(Array.isArray(data?.gutenberg) ? data.gutenberg : []);
          handled = true;
        }
      } catch {
        // fallback to direct CORS search
      }
      if (!handled) {
        const direct = await searchExternalLiteratureDirect(q);
        setExtViResults(direct.viWikisource);
        setExtGutenbergResults(direct.gutenberg);
      }
    } catch {
      setExtViResults([]);
      setExtGutenbergResults([]);
    } finally {
      setExtLoading(false);
    }
  };

  const filteredWorks = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return WORLD_LITERATURE_WORKS.filter((w) => {
      if (viewTab === 'Vietnamese-full' && w.sourceConfig.lang !== 'vi') {
        return false;
      }
      if (regionFilter !== 'all' && w.regionGroup !== regionFilter) return false;
      if (eraFilter !== 'all' && w.eraId !== eraFilter) return false;
      if (q) {
        const hay = [
          w.title,
          w.shortName,
          w.originalTitle,
          w.author,
          w.countryOrCivilization,
          w.genre,
          w.plotAndThemesSummary,
          w.historicalContext,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [viewTab, regionFilter, eraFilter, deferredSearchQuery]);

  const getWorkId = useCallback((w: LiteraryWorkRecord) => w.id, []);
  const progressive = useProgressiveSlice(
    filteredWorks,
    12,
    highlightedId,
    getWorkId
  );

  const filteredToc = useMemo(() => {
    const q = tocSearch.trim().toLowerCase();
    if (!q) return tocList;
    return tocList.filter(
      (c) =>
        c.chapter_title.toLowerCase().includes(q) ||
        String(c.chapter_no).includes(q)
    );
  }, [tocList, tocSearch]);

  const renderedParagraphs = useMemo(() => {
    const raw = activeTranslation
      ? activeTranslation.content
      : chapterData?.content || '';
    if (!raw) return [];
    const blocks = raw
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);
    const q = inTextFilter.trim().toLowerCase();
    if (!q) return blocks;
    return blocks.filter((b) => b.toLowerCase().includes(q));
  }, [activeTranslation, chapterData, inTextFilter]);

  const jumpToWorkCard = (w: LiteraryWorkRecord) => {
    if (viewTab === 'multi-source') setViewTab('catalog');
    if (viewTab === 'Vietnamese-full' && w.sourceConfig.lang !== 'vi') {
      setViewTab('catalog');
    }
    setRegionFilter('all');
    setEraFilter('all');
    setSearchQuery('');
    pushUrlPath(`/van-hoc-kinh-dien/${w.id}`, true);
    setHighlightedId(w.id);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === w.id ? null : prev));
    }, 4500);
    window.setTimeout(() => {
      document
        .getElementById(`literature-work-${w.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const tamQuocWork = useMemo(
    () => WORLD_LITERATURE_WORKS.find((w) => w.id === 'tam-quoc-dien-nghia')!,
    []
  );
  const truyenKieuWork = useMemo(
    () => WORLD_LITERATURE_WORKS.find((w) => w.id === 'truyen-kieu')!,
    []
  );
  const hoangLeWork = useMemo(
    () => WORLD_LITERATURE_WORKS.find((w) => w.id === 'hoang-le-nhat-thong-chi')!,
    []
  );

  const paperClasses =
    paperTheme === 'sepia'
      ? 'bg-[#f4ead5] text-[#291d12] border-amber-700/30'
      : paperTheme === 'paper'
      ? 'bg-[#fafaf9] text-slate-900 border-slate-300'
      : 'bg-[#0b101d] text-slate-100 border-slate-800';

  const viFullWorksCount = useMemo(
    () =>
      WORLD_LITERATURE_WORKS.filter((w) => w.sourceConfig.lang === 'vi').length,
    []
  );

  return (
    <div className="space-y-6">
      {/* Editorial Section Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Headphones className="w-3.5 h-3.5 shrink-0" />
              <span>Thư viện Văn học & Sách nói</span>
            </div>
            <span className="text-[11px] font-mono-num text-stone-400">
              Wikisource • Project Gutenberg • PostgreSQL
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 leading-tight">
            Tác Phẩm Văn Học & Tiểu Thuyết Kinh Điển Thế Giới
          </h2>

          <p className="text-sm text-stone-400 leading-relaxed max-w-4xl">
            Đọc toàn văn và nghe đọc truyện trực tiếp với tính năng đánh dấu theo đoạn, tự chuyển chương và điều chỉnh tốc độ — bao gồm trọn bộ 120 hồi <em className="text-stone-200">Tam Quốc Diễn Nghĩa</em>, <em className="text-stone-200">Truyện Kiều</em> cùng các tác phẩm kinh điển phương Đông và phương Tây.
          </p>
        </div>

        {/* Clean Archival Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 border-t border-stone-800/80">
          <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
            <div className="text-base font-bold font-mono-num text-amber-300">
              {WORLD_LITERATURE_WORKS.length} tác phẩm
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">
              4 khu vực × 25 kiệt tác (Tiểu thuyết • Cổ tích • Thần thoại • Chương hồi)
            </div>
          </div>
          <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
            <div className="text-base font-bold font-mono-num text-stone-100">
              {viFullWorksCount} bộ tiếng Việt
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">
              Đọc & nghe toàn văn Việt ngữ
            </div>
          </div>
          <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
            <div className="text-base font-bold text-stone-100">
              Đài đọc truyện
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">
              Tô sáng đoạn • Tự qua chương • Hẹn giờ
            </div>
          </div>
          <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
            <div className="text-base sm:text-lg font-extrabold font-mono-num text-sky-300">
              70.000+ Đầu sách
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Tra cứu & đọc mở rộng đa nguồn trực tiếp
            </div>
          </div>
        </div>

        {/* 4 Symmetrical 1-Click Direct Full-Reader & Audiobook Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() =>
              fetchCatalogChapter(
                tamQuocWork,
                readingProgress['tam-quoc-dien-nghia']?.chapterNo || 1
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold border border-amber-200 shadow-lg cursor-pointer transition"
          >
            <BookMarked className="w-4 h-4 shrink-0" />
            <span className="truncate">
              Đọc Tam Quốc Full 120 Hồi
              {readingProgress['tam-quoc-dien-nghia']
                ? ` (Hồi ${readingProgress['tam-quoc-dien-nghia'].chapterNo})`
                : ''}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setReaderSubMode('fulltext');
              setPendingAutoPlayOnLoad(true);
              fetchCatalogChapter(
                tamQuocWork,
                readingProgress['tam-quoc-dien-nghia']?.chapterNo || 1
              );
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold border border-emerald-200 shadow-lg cursor-pointer transition"
          >
            <Headphones className="w-4 h-4 shrink-0" />
            <span className="truncate">Nghe Đọc Tam Quốc 120 Hồi</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setReaderSubMode('fulltext');
              setPendingAutoPlayOnLoad(true);
              fetchCatalogChapter(truyenKieuWork, 1);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/90 hover:bg-rose-500/20 text-rose-200 text-xs font-extrabold border border-rose-500/45 cursor-pointer transition"
          >
            <Headphones className="w-4 h-4 shrink-0 text-rose-400" />
            <span className="truncate">Nghe Truyện Kiều (3.254 câu)</span>
          </button>
          <button
            type="button"
            onClick={() => fetchCatalogChapter(hoangLeWork, 14)}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/90 hover:bg-emerald-500/20 text-emerald-200 text-xs font-extrabold border border-emerald-500/45 cursor-pointer transition"
          >
            <BookOpen className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="truncate">Đọc Hoàng Lê (Hồi 14 Quang Trung)</span>
          </button>
        </div>

        {/* 3 Primary View Mode Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setViewTab('catalog')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition flex items-center justify-between gap-2 cursor-pointer ${
              viewTab === 'catalog'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-950/90 text-slate-100 border-slate-800 hover:border-amber-400/60'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Tủ Sách {WORLD_LITERATURE_WORKS.length} Kiệt Tác Kinh Điển Toàn Cầu</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-900/30 font-mono-num text-[11px]">
              {WORLD_LITERATURE_WORKS.length} bộ
            </span>
          </button>

          <button
            type="button"
            onClick={() => setViewTab('Vietnamese-full')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition flex items-center justify-between gap-2 cursor-pointer ${
              viewTab === 'Vietnamese-full'
                ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg'
                : 'bg-slate-950/90 text-emerald-200 border-emerald-500/40 hover:border-emerald-300'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Sách Toàn Văn 100% Tiếng Việt (Tam Quốc, Kiều, Sử Ký...)</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-900/30 font-mono-num text-[11px]">
              {viFullWorksCount} bộ
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewTab('multi-source');
              if (!extSearchedOnce) {
                handleRunExternalSearch();
              }
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition flex items-center justify-between gap-2 cursor-pointer ${
              viewTab === 'multi-source'
                ? 'bg-sky-400 text-slate-950 border-sky-200 shadow-lg'
                : 'bg-slate-950/90 text-sky-200 border-sky-500/40 hover:border-sky-300'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Globe className="w-4 h-4 shrink-0" />
              <span>Tìm & Đọc Mở Rộng Đa Nguồn (Wikisource + Gutenberg 70K+)</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-slate-900/30 font-mono-num text-[11px]">
              Live API
            </span>
          </button>
        </div>

        {/* Region & Era Filters (when in Catalog or Vietnamese Full mode) */}
        {viewTab !== 'multi-source' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              <button
                type="button"
                onClick={() => setRegionFilter('all')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                  regionFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 border-amber-300'
                    : 'bg-slate-950/85 text-slate-200 border-slate-800 hover:border-slate-600'
                }`}
              >
                <span>Tất cả Văn học Thế giới</span>
                <span className="font-mono-num text-[11px]">
                  {WORLD_LITERATURE_WORKS.length}
                </span>
              </button>
              {(Object.keys(LITERATURE_GROUP_META) as LiteratureRegionGroup[]).map(
                (rg) => {
                  const meta = LITERATURE_GROUP_META[rg];
                  const cnt = WORLD_LITERATURE_WORKS.filter(
                    (x) => x.regionGroup === rg
                  ).length;
                  const active = regionFilter === rg;
                  return (
                    <button
                      key={rg}
                      type="button"
                      onClick={() => setRegionFilter(active ? 'all' : rg)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-slate-950/85 text-slate-200 border-slate-800 hover:border-amber-400/50'
                      }`}
                    >
                      <span>{meta.shortLabel}</span>
                      <span className="font-mono-num text-[11px]">{cnt}</span>
                    </button>
                  );
                }
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên tác phẩm, nhà văn, nhân vật (VD: Tam Quốc, Truyện Kiều, Tây Du Ký, Tolstoy, Victor Hugo, Sherlock Holmes, Chí Phèo)..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 pl-10 pr-3 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div className="md:col-span-4">
                <select
                  aria-label="Lọc theo kỷ nguyên"
                  value={eraFilter}
                  onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:border-amber-400 focus:outline-none"
                >
                  <option value="all">Tất cả Kỷ nguyên Lịch sử</option>
                  {HISTORICAL_ERAS.map((era) => (
                    <option key={era.id} value={era.id}>
                      {era.order}. {era.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== MULTI-SOURCE LIVE SEARCH TAB (WIKISOURCE VI + PROJECT GUTENBERG 70,000+ BOOKS) ==================== */}
      {viewTab === 'multi-source' && (
        <section className="rounded-3xl border border-sky-500/40 bg-[#0b1222] p-5 sm:p-7 shadow-2xl space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-sky-300 flex items-center gap-2">
              <Globe className="w-6 h-6 text-sky-400 shrink-0" />
              <span>
                Kho Tìm Kiếm & Đọc Sách Trực Tiếp Đa Nguồn (Wikisource Tiếng Việt + Project Gutenberg Quốc Tế)
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Nhập bất kỳ tên tiểu thuyết, sử thi, truyện ngắn hoặc tác giả nào trên thế giới: hệ thống truy vấn đồng thời{' '}
              <strong>Wikisource Tiếng Việt</strong> và <strong>Thư viện Số Project Gutenberg (70.000+ tác phẩm)</strong>, cho phép bấm đọc toàn văn trực tiếp ngay trong Trình đọc E-Reader của trang web và tự động lưu cache vào PostgreSQL.
            </p>
          </div>

          <form
            onSubmit={handleRunExternalSearch}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={extQuery}
                onChange={(e) => setExtQuery(e.target.value)}
                placeholder="Nhập tên sách hoặc tác giả (VD: Chúa tàu Kim Quy, Hồ Biểu Chánh, Dumas, Mark Twain, Dracula, Odyssey, Tagore)..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={extLoading}
              className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer transition inline-flex items-center justify-center gap-2 shrink-0"
            >
              {extLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang tìm đa nguồn...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Tìm trên cả 2 nguồn lớn</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Suggestion Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-bold mr-1">Gợi ý thử ngay:</span>
            {[
              'Chúa tàu Kim Quy',
              'Tiền căn báo hậu',
              'Nửa chừng xuân',
              'Alexandre Dumas',
              'Mark Twain',
              'Dracula',
              'Oscar Wilde',
              'Plato Republic',
              'Jane Austen',
            ].map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={async () => {
                  setExtQuery(kw);
                  setExtLoading(true);
                  setExtSearchedOnce(true);
                  try {
                    const r = await fetch(`/api/db/literature/search?q=${encodeURIComponent(kw)}`);
                    const ct = r.headers.get('content-type') || '';
                    if (r.ok && ct.includes('application/json')) {
                      const d = await r.json();
                      setExtViResults(d?.viWikisource || []);
                      setExtGutenbergResults(d?.gutenberg || []);
                    } else {
                      const direct = await searchExternalLiteratureDirect(kw);
                      setExtViResults(direct.viWikisource);
                      setExtGutenbergResults(direct.gutenberg);
                    }
                  } catch {
                    try {
                      const direct = await searchExternalLiteratureDirect(kw);
                      setExtViResults(direct.viWikisource);
                      setExtGutenbergResults(direct.gutenberg);
                    } catch {
                      setExtViResults([]);
                      setExtGutenbergResults([]);
                    }
                  } finally {
                    setExtLoading(false);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-sky-500/20 text-slate-200 hover:text-sky-200 border border-slate-800 hover:border-sky-400/50 cursor-pointer transition"
              >
                {kw}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Source 1: Wikisource Tiếng Việt */}
            <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  Nguồn 1 • Wikisource Tiếng Việt ({extViResults.length} kết quả)
                </span>
                <span className="text-[11px] text-slate-400">Toàn văn Tiếng Việt</span>
              </div>
              {extViResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  {extLoading
                    ? 'Đang truy vấn Wikisource Tiếng Việt...'
                    : 'Không có trang Wikisource Tiếng Việt khớp từ khóa này.'}
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                  {extViResults.map((hit) => (
                    <div
                      key={`vi-${hit.externalId}`}
                      className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs sm:text-sm font-extrabold text-white">
                          {hit.title}
                        </div>
                        {hit.snippet && (
                          <p className="text-[11.5px] text-slate-400 line-clamp-2">
                            {hit.snippet}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => fetchExternalBookChapter(hit, 1)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer transition"
                        >
                          Đọc trên web
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingAutoPlayOnLoad(true);
                            fetchExternalBookChapter(hit, 1);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 font-extrabold text-xs inline-flex items-center justify-center gap-1 cursor-pointer transition"
                          title="Mở và nghe đọc truyện tự động"
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          <span>Nghe</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Source 2: Project Gutenberg International */}
            <div className="rounded-2xl border border-amber-500/30 bg-slate-950/80 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Nguồn 2 • Project Gutenberg Quốc Tế ({extGutenbergResults.length} kết quả)
                </span>
                <span className="text-[11px] text-slate-400">70.000+ Ebooks</span>
              </div>
              {extGutenbergResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  {extLoading
                    ? 'Đang truy vấn thư viện Project Gutenberg...'
                    : 'Không có đầu sách Gutenberg khớp từ khóa này (hãy thử tên tiếng Anh hoặc tên tác giả).'}
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                  {extGutenbergResults.map((hit) => (
                    <div
                      key={`gut-${hit.externalId}`}
                      className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs sm:text-sm font-extrabold text-white">
                          {hit.title}
                        </div>
                        <div className="text-[11.5px] text-amber-300/90 font-semibold">
                          {hit.author} • Ngôn ngữ: {hit.language.toUpperCase()} •{' '}
                          {(hit.downloadCount || 0).toLocaleString('vi-VN')} lượt tải
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => fetchExternalBookChapter(hit, 1)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer transition"
                        >
                          Đọc trên web
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingAutoPlayOnLoad(true);
                            fetchExternalBookChapter(hit, 1);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 font-extrabold text-xs inline-flex items-center justify-center gap-1 cursor-pointer transition"
                          title="Mở và nghe đọc truyện tự động"
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          <span>Nghe</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ==================== SYMMETRICAL 4-COLUMN QUICK-JUMP DIRECTORY ==================== */}
      {viewTab !== 'multi-source' && filteredWorks.length > 0 && (
        <div className="rounded-3xl border border-slate-800 bg-[#0b101d] p-4 sm:p-5 space-y-3 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                Mục Lục Nhảy Nhanh ({filteredWorks.length} / {WORLD_LITERATURE_WORKS.length} Kiệt Tác Đang Hiển Thị)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isDirectoryExpanded && filteredWorks.length > 16 && (
                <button
                  type="button"
                  onClick={() => setShowAllDirectoryItems((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-bold text-amber-200 cursor-pointer transition"
                >
                  <span>
                    {showAllDirectoryItems
                      ? 'Thu gọn còn 16 tác phẩm tiêu biểu'
                      : `Hiển thị toàn bộ ${filteredWorks.length} mục lục`}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsDirectoryExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer transition"
              >
                {isDirectoryExpanded ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ẩn khung mục lục</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-400" />
                    <span>Mở khung mục lục ({filteredWorks.length} bộ)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {isDirectoryExpanded && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {(showAllDirectoryItems || filteredWorks.length <= 20
                ? filteredWorks
                : filteredWorks.slice(0, 16)
              ).map((w) => {
                const idx = filteredWorks.indexOf(w);
                const fl = FLAG_REGISTRY[w.flagCode];
                const isHi = highlightedId === w.id;
                const saved = readingProgress[w.id];
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => jumpToWorkCard(w)}
                    title={w.title}
                    className={`w-full text-left rounded-xl px-3 py-2 border transition flex items-center gap-2.5 cursor-pointer h-[3.6rem] ${
                      isHi
                        ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg font-extrabold'
                        : 'bg-slate-950/90 text-slate-100 border-slate-800/90 hover:border-amber-400/60 hover:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`font-mono-num text-[10.5px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                        isHi
                          ? 'bg-slate-950/20 text-slate-950'
                          : w.sourceConfig.lang === 'vi'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-900 text-amber-300 border border-slate-800'
                      }`}
                    >
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    {fl && (
                      <img
                        src={fl.url}
                        alt={fl.countryName}
                        className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25 shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">
                        {w.shortName}
                      </div>
                      <div
                        className={`text-[10.5px] font-mono-num truncate mt-0.5 ${
                          isHi ? 'text-slate-900/80 font-bold' : 'text-slate-400'
                        }`}
                      >
                        {saved
                          ? `Đang đọc: Mục ${saved.chapterNo}`
                          : `${w.publishedPeriod}`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== MAIN 40 LITERARY MASTERPIECES CARDS ==================== */}
      {viewTab !== 'multi-source' && (
        <div className="space-y-7">
          {filteredWorks.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-10 text-center text-sm text-slate-400">
              Không tìm thấy tác phẩm nào khớp với bộ lọc hiện tại. Hãy thử chuyển sang tab{' '}
              <button
                type="button"
                onClick={() => setViewTab('multi-source')}
                className="text-sky-300 font-bold underline cursor-pointer"
              >
                Tìm & Đọc Mở Rộng Đa Nguồn (70.000+ sách)
              </button>
              .
            </div>
          ) : (
            <>
            {progressive.visibleItems.map((work, idx) => {
              const grpMeta = LITERATURE_GROUP_META[work.regionGroup];
              const era = eraMap[work.eraId];
              const flag = FLAG_REGISTRY[work.flagCode];
              const isHi = highlightedId === work.id;
              const saved = readingProgress[work.id];
              const linkedWars = work.relatedWarIds
                .map((wid) => warMap[wid])
                .filter(Boolean);
              const linkedCmds = work.relatedCommanderIds
                .map((cid) => cmdMap[cid])
                .filter(Boolean);

              const mediaItem: MediaItem = {
                url: work.coverUrl,
                title: work.title,
                caption: work.coverCaption,
                source: work.dataSources.join(' • '),
              };

              const audioSummary = `${work.title}. Tác giả: ${work.author}, xuất bản giai đoạn ${work.publishedPeriod}. Bối cảnh lịch sử: ${work.historicalContext}. Tóm tắt nội dung và chủ đề: ${work.plotAndThemesSummary}. Tầm ảnh hưởng văn học và lịch sử: ${work.literaryAndHistoricalImpact}`;

              return (
                <article
                  key={work.id}
                  id={`literature-work-${work.id}`}
                  className={`cv-auto-card rounded-3xl border bg-gradient-to-b from-[#12182a] to-[#090d17] overflow-hidden shadow-xl transition-all scroll-mt-6 ${
                    isHi
                      ? 'border-amber-400 ring-2 ring-amber-400/35'
                      : 'border-slate-800/90 hover:border-amber-500/45'
                  }`}
                >
                  {/* Clean Unobstructed Card Header Bar */}
                  <div className="px-5 sm:px-6 py-3.5 bg-slate-950/90 border-b border-slate-800/85 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono-num text-xs font-extrabold">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${grpMeta.badgeClass}`}
                      >
                        {grpMeta.label}
                      </span>
                      {era && (
                        <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-slate-900 text-amber-200 border border-slate-700">
                          {era.shortName}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-num font-bold text-sky-300">
                        {work.publishedPeriod}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                          work.sourceConfig.lang === 'vi'
                            ? 'bg-emerald-950/90 border-emerald-400/50 text-emerald-300'
                            : 'bg-sky-950/90 border-sky-400/45 text-sky-200'
                        }`}
                      >
                        {work.fullTextLanguageBadge}
                      </span>
                      <AudioGuideButton text={audioSummary} compact />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left 4 Columns: Full Uncropped Archival Cover / Illustration + Primary Read Button */}
                    <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-800/80 flex flex-col justify-between bg-[#060912]">
                      <figure className="p-3.5 bg-[#050810] border-b border-slate-800/75">
                        <div
                          onClick={() => onOpenLightbox([mediaItem], 0)}
                          title="Nhấp nếu muốn xem ảnh toàn màn hình"
                          className="rounded-2xl border border-slate-800/90 bg-[#090e1a] p-2.5 flex items-center justify-center cursor-zoom-in"
                        >
                          <img
                            src={work.coverUrl}
                            alt={work.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto max-h-[370px] object-contain rounded-xl block mx-auto"
                          />
                        </div>
                        <figcaption className="mt-2.5 flex items-start justify-between gap-2 text-[11.5px] text-slate-300 leading-relaxed">
                          <span>{work.coverCaption}</span>
                          <button
                            type="button"
                            onClick={() => onOpenLightbox([mediaItem], 0)}
                            title="Mở ảnh toàn màn hình"
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-amber-500 text-slate-400 hover:text-slate-950 border border-slate-800 shrink-0 cursor-pointer transition"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </figcaption>
                      </figure>

                      {/* Direct Full-Text Web Reader & Audiobook Launch Controls */}
                      <div className="p-4 space-y-2.5 bg-slate-950/75">
                        <button
                          type="button"
                          onClick={() => {
                            setReaderSubMode('fulltext');
                            fetchCatalogChapter(work, saved?.chapterNo || 1);
                          }}
                          className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition"
                        >
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>
                            {saved
                              ? `Đọc Tiếp Trực Tiếp (Mục ${saved.chapterNo})`
                              : 'Đọc Toàn Văn Trực Tiếp Trên Web'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setReaderSubMode('fulltext');
                            setPendingAutoPlayOnLoad(true);
                            fetchCatalogChapter(work, saved?.chapterNo || 1);
                          }}
                          className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition"
                        >
                          <Headphones className="w-4 h-4 shrink-0" />
                          <span>
                            {saved
                              ? `Nghe Đọc Truyện Tiếp (Mục ${saved.chapterNo})`
                              : 'Nghe Đọc Truyện Trực Tiếp (Audiobook)'}
                          </span>
                        </button>

                        {saved && saved.chapterNo > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              setReaderSubMode('fulltext');
                              fetchCatalogChapter(work, 1);
                            }}
                            className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-200 border border-slate-700 font-bold text-xs cursor-pointer transition"
                          >
                            Đọc lại từ Chương / Hồi 1
                          </button>
                        )}

                        <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-2.5 space-y-1 text-[11px]">
                          <div className="font-extrabold text-slate-300 flex items-center gap-1.5">
                            <Database className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Nguồn dữ liệu tích hợp:</span>
                          </div>
                          <ul className="text-slate-400 space-y-0.5">
                            {work.dataSources.map((src, sIdx) => (
                              <li key={sIdx}>• {src}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Right 8 Columns: Literary & Historical Deep Analysis */}
                    <div className="lg:col-span-8 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {flag && (
                              <button
                                type="button"
                                onClick={() => onSelectCountryId(work.countryIso)}
                                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/90 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-400/50 text-xs font-bold text-amber-200 cursor-pointer transition"
                                title={`Mở lịch sử quốc gia (${work.countryIso})`}
                              >
                                <img
                                  src={flag.url}
                                  alt={flag.countryName}
                                  className="w-5 h-3.5 rounded-[2px] object-cover border border-white/25"
                                />
                                <span>{work.countryOrCivilization}</span>
                              </button>
                            )}
                            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-violet-300">
                              {work.genre}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono-num font-bold text-emerald-300">
                              {work.chapterCountDisplay}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                            {work.title}
                          </h3>
                          <div className="text-xs sm:text-sm font-bold text-amber-300">
                            Tác giả: {work.author}{' '}
                            <span className="text-slate-400 font-normal">
                              ({work.authorLifespan})
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            Tên nguyên bản: {work.originalTitle}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-1.5">
                            <div className="font-extrabold uppercase tracking-wider text-sky-300">
                              Bối Cảnh Lịch Sử & Thời Đại Ra Đời
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                              {work.historicalContext}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-1.5">
                            <div className="font-extrabold uppercase tracking-wider text-amber-300">
                              Cốt Truyện, Nhân Vật & Tư Tưởng Cốt Lõi
                            </div>
                            <p className="text-slate-200 leading-relaxed">
                              {work.plotAndThemesSummary}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 space-y-1 text-xs">
                          <div className="font-extrabold uppercase tracking-wider text-amber-300">
                            Giá Trị Nghệ Thuật Đỉnh Cao
                          </div>
                          <p className="text-slate-100 leading-relaxed">
                            {work.famousVietnameseExcerpt}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/15 p-3.5 space-y-1 text-xs">
                          <div className="font-extrabold uppercase tracking-wider text-emerald-300">
                            Di Sản Văn Hóa & Tầm Ảnh Hưởng Thế Giới
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {work.literaryAndHistoricalImpact}
                          </p>
                        </div>
                      </div>

                      {/* Cross-links to Historical Wars & Commanders */}
                      {(linkedWars.length > 0 || linkedCmds.length > 0) && (
                        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
                          {linkedWars.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => onSelectWar(w)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 text-rose-200 hover:text-white border border-rose-500/40 font-bold transition cursor-pointer"
                            >
                              <Swords className="w-3.5 h-3.5 shrink-0" />
                              <span>Bối cảnh Chiến sự: {w.name.split('(')[0].trim()}</span>
                            </button>
                          ))}
                          {linkedCmds.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => onSelectCommander(c)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-400/40 font-bold transition cursor-pointer"
                            >
                              <span>Nhân vật Lịch sử: {c.name}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            <ProgressiveListFooter
              hasMore={progressive.hasMore}
              visibleCount={progressive.visibleCount}
              totalCount={progressive.totalCount}
              remainingCount={progressive.remainingCount}
              pageSize={progressive.pageSize}
              sentinelRef={progressive.sentinelRef}
              onLoadMore={progressive.loadMore}
              onShowAll={progressive.showAllNow}
              unitLabel="tác phẩm kinh điển"
            />
            </>
          )}
        </div>
      )}

      {/* ==================== FULL-SCREEN BUILT-IN E-BOOK READER STUDIO MODAL ==================== */}
      {readerOpen && (
        <div
          onClick={closeReader}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-0 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-7xl h-[100dvh] sm:h-[94vh] rounded-none sm:rounded-3xl border-0 sm:border border-amber-500/40 bg-[#0a0f1c] shadow-[0_25px_90px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col"
          >
            {/* Slim Collapsed Bar when Top Chrome is Hidden (maximizes reading space on mobile) */}
            {hideReaderChrome && (
              <div className="px-2.5 sm:px-5 py-1.5 bg-[#10172a] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={closeReader}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700 text-[11px] font-extrabold cursor-pointer transition shrink-0 whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Tủ sách</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMobileToc((v) => !v)}
                    className="lg:hidden inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 text-amber-300 border border-slate-700 text-[11px] font-bold cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <List className="w-3 h-3" />
                    <span>{tocList.length}</span>
                  </button>
                  <span className="text-[11px] font-bold text-amber-200 truncate">
                    {chapterData?.chapter_title || activeWork?.shortName || 'Đang đọc...'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setHideReaderChrome(false)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/45 text-[11px] font-extrabold cursor-pointer shrink-0 whitespace-nowrap"
                  title="Hiện thanh điều khiển & đài đọc truyện"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hiện khung</span>
                </button>
              </div>
            )}

            {/* Collapsible Top Chrome Wrapper (uses CSS hidden so Audiobook Player stays mounted & keeps playing!) */}
            <div className={hideReaderChrome ? 'hidden' : 'shrink-0'}>
            {/* Top E-Reader Control Bar */}
            <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[#10172a] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={closeReader}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700 text-xs font-extrabold cursor-pointer transition shrink-0 whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Tủ sách</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowMobileToc((v) => !v)}
                  className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 text-amber-300 border border-slate-700 text-xs font-bold cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <List className="w-3.5 h-3.5 shrink-0" />
                  <span>Mục lục ({tocList.length})</span>
                </button>

                <div className="min-w-0 hidden xs:block sm:block">
                  <div className="text-xs sm:text-sm font-extrabold text-white truncate">
                    {activeWork
                      ? activeWork.shortName
                      : activeExternalBook?.title || 'Trình Đọc Sách'}
                  </div>
                  <div className="text-[11px] text-amber-300/90 truncate">
                    {chapterData
                      ? `${chapterData.chapter_title} • ${chapterData.source_name}`
                      : 'Đang mở văn bản...'}
                  </div>
                </div>
              </div>

              {/* Typography, Theme & Audio Controls */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(isForeignChapter ||
                  (activeWork && activeWork.sourceConfig.lang !== 'vi')) && (
                  <div className="inline-flex rounded-xl bg-slate-950 p-0.5 border border-slate-800 mr-1">
                    {isForeignChapter && (
                      <button
                        type="button"
                        onClick={() => {
                          setReaderSubMode('fulltext');
                          setPreferVietnameseTranslation(true);
                        }}
                        className={`px-2 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition inline-flex items-center gap-1 whitespace-nowrap ${
                          readerSubMode === 'fulltext' && preferVietnameseTranslation
                            ? 'bg-emerald-500 text-slate-950'
                            : 'text-emerald-300 hover:text-white'
                        }`}
                        title="Tự động dịch toàn văn sang Tiếng Việt để đọc & nghe giọng Việt"
                      >
                        <Languages className="w-3 h-3" />
                        <span>Dịch Việt</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setReaderSubMode('fulltext');
                        setPreferVietnameseTranslation(false);
                      }}
                      className={`px-2 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition whitespace-nowrap ${
                        readerSubMode === 'fulltext' &&
                        (!isForeignChapter || !preferVietnameseTranslation)
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isForeignChapter
                        ? `Nguyên bản (${chapterData?.language.toUpperCase()})`
                        : `Toàn văn (${tocList.length || '...'})`}
                    </button>
                    {activeWork && (
                      <button
                        type="button"
                        onClick={() => setReaderSubMode('vietnamese-guide')}
                        className={`px-2 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition whitespace-nowrap ${
                          readerSubMode === 'vietnamese-guide'
                            ? 'bg-sky-500 text-slate-950'
                            : 'text-sky-300 hover:text-white'
                        }`}
                      >
                        Dẫn đọc VN
                      </button>
                    )}
                  </div>
                )}

                {/* Font Size A- / A+ */}
                <div className="inline-flex items-center rounded-xl bg-slate-900 border border-slate-700 px-1.5 py-0.5 gap-1">
                  <button
                    type="button"
                    onClick={() => setFontSizePx((s) => Math.max(14, s - 2))}
                    className="px-2 py-0.5 rounded text-xs font-extrabold text-slate-200 hover:bg-slate-800 cursor-pointer"
                    title="Giảm cỡ chữ"
                  >
                    A-
                  </button>
                  <span className="text-[11px] font-mono-num text-amber-300 px-1">
                    {fontSizePx}px
                  </span>
                  <button
                    type="button"
                    onClick={() => setFontSizePx((s) => Math.min(26, s + 2))}
                    className="px-2 py-0.5 rounded text-xs font-extrabold text-slate-200 hover:bg-slate-800 cursor-pointer"
                    title="Tăng cỡ chữ"
                  >
                    A+
                  </button>
                </div>

                {/* Serif vs Sans Toggle */}
                <button
                  type="button"
                  onClick={() => setUseSerifFont((v) => !v)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                  title="Đổi phông chữ Sách in / Hiện đại"
                >
                  <Type className="w-3.5 h-3.5 text-amber-400" />
                  <span>{useSerifFont ? 'Chữ Sách' : 'Không chân'}</span>
                </button>

                {/* 3 Paper Themes */}
                <div className="inline-flex items-center rounded-xl bg-slate-900 border border-slate-700 p-0.5">
                  <button
                    type="button"
                    onClick={() => setPaperTheme('sepia')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      paperTheme === 'sepia'
                        ? 'bg-[#e8d5b5] text-[#291d12]'
                        : 'text-amber-200'
                    }`}
                  >
                    Giấy cổ
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperTheme('paper')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                      paperTheme === 'paper'
                        ? 'bg-white text-slate-950'
                        : 'text-slate-300'
                    }`}
                  >
                    <Sun className="w-3 h-3" />
                    <span>Trắng</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperTheme('night')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                      paperTheme === 'night'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300'
                    }`}
                  >
                    <Moon className="w-3 h-3" />
                    <span>Đêm</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setHideReaderChrome(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 text-xs font-extrabold cursor-pointer transition whitespace-nowrap"
                  title="Thu gọn khung điều khiển & đài đọc để mở rộng màn hình đọc"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Ẩn khung</span>
                </button>

                <button
                  type="button"
                  onClick={closeReader}
                  className="p-1.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-700 cursor-pointer transition"
                  title="Đóng trình đọc (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dedicated Full-Chapter Audiobook Story Narration Bar */}
            {chapterData && !loadingChapter && !chapterError && (
              <LiteratureAudiobookPlayer
                workKey={
                  activeWork
                    ? activeWork.id
                    : activeExternalBook
                    ? `ext-${activeExternalBook.source}-${activeExternalBook.externalId}`
                    : 'reader'
                }
                chapterNo={activeChapterNo}
                totalChapters={tocList.length}
                chapterTitle={
                  activeTranslation
                    ? activeTranslation.title
                    : chapterData.chapter_title
                }
                language={
                  readerSubMode === 'vietnamese-guide' ||
                  activeTranslation ||
                  (isForeignChapter && preferVietnameseTranslation)
                    ? 'vi'
                    : chapterData.language || 'vi'
                }
                paragraphs={
                  readerSubMode === 'vietnamese-guide' && activeWork
                    ? [
                        `${activeWork.title}. Tác giả: ${activeWork.author}.`,
                        `Bối cảnh lịch sử và thời đại: ${activeWork.historicalContext}`,
                        `Tóm tắt cốt truyện và hệ thống nhân vật: ${activeWork.plotAndThemesSummary}`,
                        `Điểm nhấn nghệ thuật: ${activeWork.famousVietnameseExcerpt}`,
                        `Di sản văn học và tầm ảnh hưởng: ${activeWork.literaryAndHistoricalImpact}`,
                      ]
                    : renderedParagraphs
                }
                vietnameseGuideParagraphs={
                  activeWork
                    ? [
                        `${activeWork.title}. Tác giả: ${activeWork.author}.`,
                        `Bối cảnh lịch sử và thời đại: ${activeWork.historicalContext}`,
                        `Tóm tắt cốt truyện và hệ thống nhân vật: ${activeWork.plotAndThemesSummary}`,
                        `Điểm nhấn nghệ thuật: ${activeWork.famousVietnameseExcerpt}`,
                        `Di sản văn học và tầm ảnh hưởng: ${activeWork.literaryAndHistoricalImpact}`,
                      ]
                    : undefined
                }
                autoStartSignal={audioAutoStartSignal}
                requestedJumpParagraph={requestedJumpParagraph}
                autoScroll={audioAutoScroll}
                onToggleAutoScroll={() => setAudioAutoScroll((v) => !v)}
                onActiveParagraphChange={setActiveAudioParaIdx}
                onRequestNextChapter={() => handleStepChapter(activeChapterNo + 1)}
                onSwitchToGuideMode={() => setReaderSubMode('vietnamese-guide')}
              />
            )}
            </div>

            {/* E-Reader Workspace: Left Chapter TOC + Right Reading Canvas */}
            <div className="flex-1 min-h-0 flex overflow-hidden relative">
              {/* Left TOC Sidebar */}
              <aside
                className={`${
                  showMobileToc
                    ? 'absolute inset-y-0 left-0 z-30 w-80 shadow-2xl'
                    : 'hidden lg:flex lg:w-80'
                } bg-[#0d1323] border-r border-slate-800 flex-col shrink-0`}
              >
                <div className="p-3 border-b border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-amber-300">
                    <span>MỤC LỤC ({tocList.length} CHƯƠNG / HỒI)</span>
                    {fromPgCache && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 text-[10px]">
                        PostgreSQL 0ms
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={tocSearch}
                      onChange={(e) => setTocSearch(e.target.value)}
                      placeholder="Lọc nhanh số hồi / tiêu đề..."
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-8 pr-2.5 py-1.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {filteredToc.map((ch) => {
                    const isCur = ch.chapter_no === activeChapterNo;
                    return (
                      <button
                        key={ch.chapter_no}
                        type="button"
                        onClick={() => {
                          setReaderSubMode('fulltext');
                          handleStepChapter(ch.chapter_no);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition cursor-pointer flex items-start gap-2 ${
                          isCur
                            ? 'bg-amber-500 text-slate-950 font-extrabold shadow'
                            : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                        }`}
                      >
                        <span className="font-mono-num opacity-80 shrink-0">
                          #{ch.chapter_no}
                        </span>
                        <span className="leading-snug">{ch.chapter_title}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Main Book Paper Canvas */}
              <div
                ref={readerScrollRef}
                className="flex-1 overflow-y-auto p-3 sm:p-6 bg-[#070a13]"
              >
                <div
                  className={`max-w-3xl mx-auto rounded-3xl border p-5 sm:p-10 shadow-2xl transition-colors ${paperClasses}`}
                >
                  {readerSubMode === 'vietnamese-guide' && activeWork ? (
                    <div className="space-y-5">
                      <div className="border-b border-current/15 pb-4 space-y-1">
                        <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                          Hồ Sơ Dẫn Đọc & Biên Khảo Tiếng Việt
                        </div>
                        <h3 className="text-2xl font-extrabold leading-snug">
                          {activeWork.title}
                        </h3>
                        <div className="text-sm font-semibold opacity-80">
                          {activeWork.author} ({activeWork.publishedPeriod})
                        </div>
                      </div>

                      <div className="space-y-3 leading-relaxed" style={{ fontSize: `${fontSizePx}px` }}>
                        <h4 className="font-extrabold text-base uppercase tracking-wider opacity-85">
                          1. Bối cảnh lịch sử & Thời đại
                        </h4>
                        <p>{activeWork.historicalContext}</p>

                        <h4 className="font-extrabold text-base uppercase tracking-wider opacity-85 pt-2">
                          2. Tóm tắt cốt truyện & Hệ thống nhân vật
                        </h4>
                        <p>{activeWork.plotAndThemesSummary}</p>

                        <h4 className="font-extrabold text-base uppercase tracking-wider opacity-85 pt-2">
                          3. Điểm nhấn nghệ thuật
                        </h4>
                        <p>{activeWork.famousVietnameseExcerpt}</p>

                        <h4 className="font-extrabold text-base uppercase tracking-wider opacity-85 pt-2">
                          4. Di sản văn học & Tầm ảnh hưởng
                        </h4>
                        <p>{activeWork.literaryAndHistoricalImpact}</p>
                      </div>

                      <div className="pt-4 border-t border-current/15">
                        <button
                          type="button"
                          onClick={() => setReaderSubMode('fulltext')}
                          className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs cursor-pointer"
                        >
                          Chuyển sang Đọc Toàn Văn Các Chương ({tocList.length} chương) →
                        </button>
                      </div>
                    </div>
                  ) : loadingChapter ? (
                    <div className="py-24 flex flex-col items-center justify-center gap-3 text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
                      <div className="text-sm font-extrabold">
                        Đang tải & phân tách toàn văn chương {activeChapterNo} từ nguồn dữ liệu...
                      </div>
                      <p className="text-xs opacity-75 max-w-md">
                        Lần mở đầu tiên của sách quốc tế sẽ tải trọn bộ và lưu vĩnh viễn vào cơ sở dữ liệu PostgreSQL world_history để các chương kế tiếp mở tức thì 0ms.
                      </p>
                    </div>
                  ) : chapterError ? (
                    <div className="py-16 text-center space-y-3">
                      <div className="text-sm font-extrabold text-rose-500">
                        {chapterError}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleStepChapter(activeChapterNo)}
                        className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
                      >
                        Thử tải lại chương này
                      </button>
                    </div>
                  ) : chapterData ? (
                    <div className="space-y-6">
                      {/* Chapter Top Navigation & In-Chapter Filter */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-current/15">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={activeChapterNo <= 1}
                            onClick={() => handleStepChapter(activeChapterNo - 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-current/25 text-xs font-bold disabled:opacity-35 cursor-pointer hover:bg-black/10"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Mục trước</span>
                          </button>
                          <span className="text-xs font-mono-num font-extrabold px-2">
                            {activeChapterNo} / {Math.max(tocList.length, activeChapterNo)}
                          </span>
                          <button
                            type="button"
                            disabled={
                              tocList.length > 0 && activeChapterNo >= tocList.length
                            }
                            onClick={() => handleStepChapter(activeChapterNo + 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-current/25 text-xs font-bold disabled:opacity-35 cursor-pointer hover:bg-black/10"
                          >
                            <span>Mục tiếp</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={inTextFilter}
                            onChange={(e) => setInTextFilter(e.target.value)}
                            placeholder="Lọc đoạn theo từ khóa..."
                            className="rounded-xl border border-current/25 bg-transparent px-3 py-1 text-xs focus:outline-none"
                          />
                          {chapterData.source_url && (
                            <a
                              href={chapterData.source_url}
                              target="_blank"
                              rel="noreferrer"
                              title="Xem trang nguồn gốc đối chiếu"
                              className="inline-flex items-center gap-1 text-[11px] font-bold opacity-75 hover:opacity-100 underline"
                            >
                              <span>Nguồn gốc</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Auto-Vietnamese Translation Status Banner for Foreign-Source Chapters */}
                      {isForeignChapter && preferVietnameseTranslation && (
                        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          {translatingVi ? (
                            <div className="flex items-center gap-2 font-bold">
                              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                              <span>
                                Đang tự động dịch toàn văn từ{' '}
                                {chapterData.language.toUpperCase()} sang Tiếng Việt
                                {translateProgress && translateProgress.total > 1
                                  ? ` (${translateProgress.done}/${translateProgress.total})`
                                  : '...'}
                              </span>
                            </div>
                          ) : activeTranslation ? (
                            <div className="flex items-center gap-2 font-semibold">
                              <Languages className="w-4 h-4 shrink-0" />
                              <span>
                                Bản dịch Tiếng Việt tự động ({activeTranslation.provider}) — Đã lưu bộ nhớ đệm, sẵn sàng đọc & nghe giọng Việt.
                              </span>
                            </div>
                          ) : translateError ? (
                            <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                              <span className="font-bold text-rose-500">
                                Chưa dịch tự động được ({translateError}). Đang hiển thị nguyên bản.
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setTranslateRetryToken((t) => t + 1)}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-[11px] cursor-pointer"
                                >
                                  Thử dịch lại
                                </button>
                                {activeWork && (
                                  <button
                                    type="button"
                                    onClick={() => setReaderSubMode('vietnamese-guide')}
                                    className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-[11px] cursor-pointer"
                                  >
                                    Đọc Dẫn đọc VN
                                  </button>
                                )}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      )}

                      {/* Chapter Heading */}
                      <header className="space-y-1.5 text-center py-2">
                        <div className="text-xs font-mono-num font-bold uppercase tracking-widest opacity-70">
                          {activeTranslation
                            ? `${chapterData.source_name} → Bản dịch Tiếng Việt`
                            : chapterData.source_name}
                        </div>
                        <h3
                          className={`text-xl sm:text-3xl font-extrabold leading-snug ${
                            useSerifFont ? 'font-serif' : 'font-sans'
                          }`}
                        >
                          {activeTranslation
                            ? activeTranslation.title
                            : chapterData.chapter_title}
                        </h3>
                      </header>

                      {/* Full Unabridged Chapter Text Paragraphs */}
                      <div
                        className={`space-y-4 leading-[1.9] ${
                          useSerifFont ? 'font-serif' : 'font-sans'
                        }`}
                        style={{ fontSize: `${fontSizePx}px` }}
                      >
                        {renderedParagraphs.length === 0 ? (
                          <p className="text-center text-sm opacity-70 py-8">
                            Không có đoạn văn nào trong chương chứa từ khóa "{inTextFilter}".
                          </p>
                        ) : (
                          renderedParagraphs.map((para, pIdx) => {
                            const isNarratingThis = activeAudioParaIdx === pIdx;
                            return (
                              <div
                                key={pIdx}
                                id={`reader-para-${pIdx}`}
                                className={`group relative rounded-2xl transition-all ${
                                  isNarratingThis
                                    ? paperTheme === 'night'
                                      ? 'bg-amber-500/15 ring-2 ring-amber-400/70 px-4 py-3'
                                      : 'bg-amber-400/25 ring-2 ring-amber-600/60 px-4 py-3'
                                    : 'hover:bg-current/[0.03] px-2 py-1'
                                }`}
                              >
                                {isNarratingThis && (
                                  <div className="mb-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[11px] font-sans font-extrabold">
                                    <Headphones className="w-3 h-3" />
                                    <span>
                                      Đang đọc đoạn #{pIdx + 1} /{' '}
                                      {renderedParagraphs.length}
                                    </span>
                                  </div>
                                )}
                                <p className="whitespace-pre-line text-justify">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRequestedJumpParagraph({
                                        idx: pIdx,
                                        token: Date.now(),
                                      })
                                    }
                                    title={`Nhấp để nghe đọc truyện từ đoạn #${
                                      pIdx + 1
                                    }`}
                                    className={`inline-flex items-center justify-center align-middle mr-2 p-1 rounded-md border text-[10px] cursor-pointer transition ${
                                      isNarratingThis
                                        ? 'bg-amber-500 text-slate-950 border-amber-400 opacity-100'
                                        : 'border-current/20 opacity-35 group-hover:opacity-100 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-400'
                                    }`}
                                  >
                                    <Volume2 className="w-3 h-3" />
                                  </button>
                                  {para}
                                </p>
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Bottom Chapter Turn Bar */}
                      <div className="pt-6 border-t border-current/15 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          disabled={activeChapterNo <= 1}
                          onClick={() => handleStepChapter(activeChapterNo - 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-current/30 text-xs sm:text-sm font-extrabold disabled:opacity-35 cursor-pointer hover:bg-black/10"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Chương / Hồi Trước</span>
                        </button>

                        <span className="text-xs font-mono-num opacity-75">
                          Hết mục {activeChapterNo} /{' '}
                          {Math.max(tocList.length, activeChapterNo)}
                        </span>

                        <button
                          type="button"
                          disabled={
                            tocList.length > 0 && activeChapterNo >= tocList.length
                          }
                          onClick={() => handleStepChapter(activeChapterNo + 1)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold disabled:opacity-35 cursor-pointer shadow"
                        >
                          <span>Đọc Tiếp Hồi {activeChapterNo + 1}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

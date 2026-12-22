export type RoutedMainTab =
  | 'wars'
  | 'countries'
  | 'commanders'
  | 'armies'
  | 'military-art'
  | 'weapons'
  | 'atlas'
  | 'trade'
  | 'eras'
  | 'achievements'
  | 'wonders'
  | 'architecture'
  | 'culture'
  | 'religion'
  | 'genealogy'
  | 'treaties'
  | 'cataclysms'
  | 'economy'
  | 'documents'
  | 'literature'
  | 'journeys'
  | 'battle-replay'
  | 'year-map'
  | 'capitals'
  | 'espionage'
  | 'lexicon'
  | 'kinship'
  | 'stats'
  | 'parallel'
  | 'compare'
  | 'discovery'
  | 'overlap'
  | 'graph'
  | 'flashcards';

export type CompareSubMode = 'countries' | 'commanders' | 'wars';
export type DiscoveryRouteSubTab = 'on-this-day' | 'quiz' | 'bookmarks';

export interface CountryRulerRouteFocus {
  milestoneIdx: number;
  dynastyIdx?: number;
  rulerIdx: number;
}

export interface ParsedAppRoute {
  tab: RoutedMainTab;
  warId?: string;
  warBattleIdx?: number;
  countryId?: string;
  countryFocusRuler?: CountryRulerRouteFocus;
  commanderId?: string;
  empireId?: string;
  routeId?: string;
  eraId?: string;
  armyId?: string;
  militaryArtId?: string;
  weaponId?: string;
  wonderId?: string;
  achievementId?: string;
  architectureId?: string;
  cultureId?: string;
  religionId?: string;
  genealogyId?: string;
  genealogyCountryIso?: string;
  genealogyNodeId?: string;
  treatyId?: string;
  cataclysmId?: string;
  economyId?: string;
  documentId?: string;
  literatureWorkId?: string;
  literatureChapterNo?: number;
  journeyId?: string;
  scenarioId?: string;
  yearMapYear?: number;
  capitalId?: string;
  espionageId?: string;
  lexiconTermId?: string;
  parallelYear?: number;
  compareMode?: CompareSubMode;
  discoverySubTab?: DiscoveryRouteSubTab;
  openSearch?: boolean;
  searchQuery?: string;
}

export const TAB_BASE_PATHS: Record<RoutedMainTab, string> = {
  wars: '/chien-tranh',
  countries: '/quoc-gia',
  commanders: '/danh-tuong',
  armies: '/doi-quan-huyen-thoai',
  'military-art': '/binh-phap-tran-do',
  weapons: '/vu-khi-chien-thuat',
  atlas: '/atlas-de-che',
  trade: '/giao-thuong-tham-hiem',
  eras: '/ky-nguyen',
  achievements: '/thanh-tuu',
  wonders: '/ky-quan',
  architecture: '/kien-truc',
  culture: '/van-hoa',
  religion: '/ton-giao',
  genealogy: '/pha-he-ke-vi',
  treaties: '/hiep-uoc-lich-su',
  cataclysms: '/dai-dich-khi-hau',
  economy: '/kinh-te-tien-te',
  documents: '/van-kien-lich-su',
  literature: '/van-hoc-kinh-dien',
  journeys: '/hanh-trinh-lich-su',
  'battle-replay': '/sa-ban-tran-danh',
  'year-map': '/ban-do-theo-nam',
  capitals: '/co-do-lich-su',
  espionage: '/tinh-bao-muu-luoc',
  lexicon: '/tu-dien-lich-su',
  kinship: '/do-huyet-thong',
  stats: '/thong-ke',
  parallel: '/song-song',
  compare: '/so-sanh/quoc-gia',
  discovery: '/ngay-nay-nam-xua',
  overlap: '/cung-thoi',
  graph: '/mang-lien-ket',
  flashcards: '/flashcards',
};

export const COMPARE_MODE_PATHS: Record<CompareSubMode, string> = {
  countries: '/so-sanh/quoc-gia',
  commanders: '/so-sanh/danh-tuong',
  wars: '/so-sanh/chien-dich',
};

export const DISCOVERY_SUBTAB_PATHS: Record<DiscoveryRouteSubTab, string> = {
  'on-this-day': '/ngay-nay-nam-xua',
  quiz: '/do-vui',
  bookmarks: '/tu-ho-so',
};

export interface SitemapRouteEntry {
  path: string;
  label: string;
  group: 'Chuyên mục Bách khoa' | 'Công cụ Phân tích & Tương tác';
}

export const ALL_FEATURE_ROUTES: SitemapRouteEntry[] = [
  { path: '/chien-tranh', label: 'Chiến Tranh & Số Liệu', group: 'Chuyên mục Bách khoa' },
  { path: '/quoc-gia', label: 'Lịch Sử 242 Quốc Gia', group: 'Chuyên mục Bách khoa' },
  { path: '/danh-tuong', label: 'Danh Tướng & Tiểu Sử', group: 'Chuyên mục Bách khoa' },
  { path: '/doi-quan-huyen-thoai', label: 'Đội Quân Huyền Thoại', group: 'Chuyên mục Bách khoa' },
  { path: '/binh-phap-tran-do', label: 'Binh Pháp & Chiến Thuật Bày Trận', group: 'Chuyên mục Bách khoa' },
  { path: '/vu-khi-chien-thuat', label: 'Vũ Khí & Chiến Thuật', group: 'Chuyên mục Bách khoa' },
  { path: '/atlas-de-che', label: 'Atlas & 12 Đại Đế Chế', group: 'Chuyên mục Bách khoa' },
  { path: '/giao-thuong-tham-hiem', label: 'Giao Thương & Hàng Hải', group: 'Chuyên mục Bách khoa' },
  { path: '/ky-nguyen', label: '8 Đại Kỷ Nguyên', group: 'Chuyên mục Bách khoa' },
  { path: '/thanh-tuu', label: 'Thành Tựu Nhân Loại', group: 'Chuyên mục Bách khoa' },
  { path: '/ky-quan', label: 'Các Kỳ Quan Thế Giới', group: 'Chuyên mục Bách khoa' },
  { path: '/kien-truc', label: 'Tuyệt Tác Kiến Trúc', group: 'Chuyên mục Bách khoa' },
  { path: '/van-hoa', label: 'Lịch Sử Văn Hóa', group: 'Chuyên mục Bách khoa' },
  { path: '/ton-giao', label: 'Tín Ngưỡng & Tôn Giáo', group: 'Chuyên mục Bách khoa' },
  { path: '/pha-he-ke-vi', label: 'Phả Hệ & Sơ Đồ Kế Vị', group: 'Chuyên mục Bách khoa' },
  { path: '/hiep-uoc-lich-su', label: 'Hòa Ước & Địa Chính Trị', group: 'Chuyên mục Bách khoa' },
  { path: '/dai-dich-khi-hau', label: 'Đại Dịch, Thảm Họa & Khí Hậu', group: 'Chuyên mục Bách khoa' },
  { path: '/kinh-te-tien-te', label: 'Lịch Sử Tiền Tệ & Kinh Tế', group: 'Chuyên mục Bách khoa' },
  { path: '/van-kien-lich-su', label: 'Chiếu, Hịch & Tuyên Ngôn', group: 'Chuyên mục Bách khoa' },
  { path: '/van-hoc-kinh-dien', label: 'Văn Học & Tiểu Thuyết Kinh Điển (Đọc Toàn Văn)', group: 'Chuyên mục Bách khoa' },
  { path: '/hanh-trinh-lich-su', label: 'Hành Trình Lịch Sử Chuyên Đề', group: 'Chuyên mục Bách khoa' },
  { path: '/sa-ban-tran-danh', label: 'Sa Bàn Diễn Tiến Trận Đánh', group: 'Chuyên mục Bách khoa' },
  { path: '/co-do-lich-su', label: 'Bản Đồ Cố Đô & Thiên Đô', group: 'Chuyên mục Bách khoa' },
  { path: '/tinh-bao-muu-luoc', label: 'Tình Báo, Mật Mã & Mưu Lược', group: 'Chuyên mục Bách khoa' },
  { path: '/tu-dien-lich-su', label: 'Từ Điển Quan Chế & Tước Hiệu', group: 'Chuyên mục Bách khoa' },
  { path: '/ban-do-theo-nam', label: 'Cỗ Máy Thời Gian Bản Đồ Năm', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/do-huyet-thong', label: 'Đo Huyết Thống 2 Vua & Xuất PNG', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/tim-kiem', label: 'Tìm Kiếm Toàn Cục', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/thong-ke', label: 'Thống Kê & Kỷ Lục', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/song-song', label: 'Trục Song Song Đông – Tây', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/so-sanh/quoc-gia', label: 'So Sánh 2 Quốc Gia', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/so-sanh/danh-tuong', label: 'So Sánh 2 Danh Tướng', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/so-sanh/chien-dich', label: 'So Sánh 2 Chiến Dịch', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/ngay-nay-nam-xua', label: 'Ngày Này Năm Xưa', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/do-vui', label: 'Đố Vui Lịch Sử', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/tu-ho-so', label: 'Tủ Hồ Sơ Đã Lưu', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/cung-thoi', label: 'Họ Có Sống Cùng Thời Không?', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/mang-lien-ket', label: 'Bản Đồ Mạng Lưới Liên Kết Lịch Sử', group: 'Công cụ Phân tích & Tương tác' },
  { path: '/flashcards', label: 'Flashcards Ôn Thi Lịch Sử', group: 'Công cụ Phân tích & Tương tác' },
];

export function getRouterBasePath(): string {
  const base =
    (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env
      ?.BASE_URL || '/';
  return base.replace(/\/+$/, '');
}

export function stripBasePath(pathname: string): string {
  const base = getRouterBasePath();
  if (base && pathname.startsWith(base)) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

export function parseLocationToRoute(
  pathname: string,
  search: string
): ParsedAppRoute {
  const stripped = stripBasePath(pathname);
  const cleanPath = stripped.replace(/\/+$/, '') || '/';
  const segs = cleanPath
    .split('/')
    .filter(Boolean)
    .map((s) => decodeURIComponent(s));
  const params = new URLSearchParams(search || '');

  const first = (segs[0] || '').toLowerCase();
  const second = segs[1] || '';

  if (first === '' || first === 'chien-tranh') {
    const tranRaw = params.get('tran');
    const warBattleIdx =
      tranRaw !== null && !Number.isNaN(Number(tranRaw))
        ? Number(tranRaw)
        : undefined;
    return { tab: 'wars', warId: second || undefined, warBattleIdx };
  }

  if (first === 'quoc-gia') {
    const mocRaw = params.get('moc');
    const trieuRaw = params.get('trieu');
    const vuaRaw = params.get('vua');
    let countryFocusRuler: CountryRulerRouteFocus | undefined;
    if (
      mocRaw !== null &&
      vuaRaw !== null &&
      !Number.isNaN(Number(mocRaw)) &&
      !Number.isNaN(Number(vuaRaw))
    ) {
      countryFocusRuler = {
        milestoneIdx: Number(mocRaw),
        dynastyIdx:
          trieuRaw !== null &&
          trieuRaw !== 'plain' &&
          !Number.isNaN(Number(trieuRaw))
            ? Number(trieuRaw)
            : undefined,
        rulerIdx: Number(vuaRaw),
      };
    }
    return {
      tab: 'countries',
      countryId: second ? second.toUpperCase() : undefined,
      countryFocusRuler,
    };
  }

  if (first === 'danh-tuong') {
    return { tab: 'commanders', commanderId: second || undefined };
  }

  if (first === 'doi-quan-huyen-thoai' || first === 'doi-quan-noi-tieng') {
    return { tab: 'armies', armyId: second || undefined };
  }

  if (
    first === 'binh-phap-tran-do' ||
    first === 'binh-phap' ||
    first === 'tran-do'
  ) {
    return { tab: 'military-art', militaryArtId: second || undefined };
  }

  if (first === 'vu-khi-chien-thuat') {
    return { tab: 'weapons', weaponId: second || undefined };
  }

  if (first === 'atlas-de-che' || first === 'atlas') {
    return { tab: 'atlas', empireId: second || undefined };
  }

  if (first === 'giao-thuong-tham-hiem') {
    return { tab: 'trade', routeId: second || undefined };
  }

  if (first === 'ky-nguyen') {
    return { tab: 'eras', eraId: second || undefined };
  }

  if (first === 'thanh-tuu') {
    return { tab: 'achievements', achievementId: second || undefined };
  }

  if (first === 'ky-quan') {
    return { tab: 'wonders', wonderId: second || undefined };
  }

  if (first === 'kien-truc') {
    return { tab: 'architecture', architectureId: second || undefined };
  }

  if (first === 'van-hoa') {
    return { tab: 'culture', cultureId: second || undefined };
  }

  if (first === 'ton-giao') {
    return { tab: 'religion', religionId: second || undefined };
  }

  if (first === 'pha-he-ke-vi') {
    const qCountry = params.get('quoc-gia');
    const qNode = params.get('nhan-vat');
    if (second.toLowerCase() === 'quoc-gia' && segs[2]) {
      return {
        tab: 'genealogy',
        genealogyCountryIso: segs[2].toUpperCase(),
      };
    }
    return {
      tab: 'genealogy',
      genealogyId: second || undefined,
      genealogyCountryIso: qCountry ? qCountry.toUpperCase() : undefined,
      genealogyNodeId: qNode || undefined,
    };
  }

  if (first === 'hiep-uoc-lich-su') {
    return { tab: 'treaties', treatyId: second || undefined };
  }

  if (first === 'dai-dich-khi-hau') {
    return { tab: 'cataclysms', cataclysmId: second || undefined };
  }

  if (first === 'kinh-te-tien-te') {
    return { tab: 'economy', economyId: second || undefined };
  }

  if (first === 'van-kien-lich-su') {
    return { tab: 'documents', documentId: second || undefined };
  }

  if (
    first === 'van-hoc-kinh-dien' ||
    first === 'van-hoc' ||
    first === 'tieu-thuyet-kinh-dien'
  ) {
    let chapterNo: number | undefined;
    const third = (segs[2] || '').toLowerCase();
    const fourth = segs[3] || '';
    if ((third === 'chuong' || third === 'hoi') && fourth) {
      const n = parseInt(fourth, 10);
      if (!Number.isNaN(n) && n >= 1) chapterNo = n;
    } else {
      const qCh = params.get('chuong') || params.get('hoi');
      if (qCh) {
        const n = parseInt(qCh, 10);
        if (!Number.isNaN(n) && n >= 1) chapterNo = n;
      }
    }
    return {
      tab: 'literature',
      literatureWorkId: second || undefined,
      literatureChapterNo: chapterNo,
    };
  }

  if (first === 'hanh-trinh-lich-su') {
    return { tab: 'journeys', journeyId: second || undefined };
  }

  if (first === 'sa-ban-tran-danh') {
    return { tab: 'battle-replay', scenarioId: second || undefined };
  }

  if (first === 'ban-do-theo-nam') {
    let parsedYear: number | undefined;
    const yearParam = params.get('nam') || second;
    if (yearParam) {
      const lower = yearParam.toLowerCase();
      if (lower.endsWith('-tcn')) {
        const n = parseInt(lower.replace('-tcn', ''), 10);
        if (!Number.isNaN(n)) parsedYear = -Math.abs(n);
      } else {
        const n = parseInt(lower, 10);
        if (!Number.isNaN(n)) parsedYear = n;
      }
    }
    return { tab: 'year-map', yearMapYear: parsedYear };
  }

  if (first === 'co-do-lich-su') {
    return { tab: 'capitals', capitalId: second || undefined };
  }

  if (first === 'tinh-bao-muu-luoc') {
    return { tab: 'espionage', espionageId: second || undefined };
  }

  if (first === 'tu-dien-lich-su') {
    return { tab: 'lexicon', lexiconTermId: second || undefined };
  }

  if (first === 'do-huyet-thong') {
    const qCountry = params.get('quoc-gia');
    return {
      tab: 'kinship',
      genealogyId: second || undefined,
      genealogyCountryIso: qCountry ? qCountry.toUpperCase() : undefined,
    };
  }

  if (first === 'thong-ke') {
    return { tab: 'stats' };
  }

  if (first === 'tim-kiem') {
    return {
      tab: 'wars',
      openSearch: true,
      searchQuery: params.get('q') || undefined,
    };
  }

  if (first === 'song-song') {
    let parsedYear: number | undefined;
    const yearParam = params.get('nam') || second;
    if (yearParam) {
      const lower = yearParam.toLowerCase();
      if (lower.endsWith('-tcn')) {
        const n = parseInt(lower.replace('-tcn', ''), 10);
        if (!Number.isNaN(n)) parsedYear = -Math.abs(n);
      } else {
        const n = parseInt(lower, 10);
        if (!Number.isNaN(n)) parsedYear = n;
      }
    }
    return { tab: 'parallel', parallelYear: parsedYear };
  }

  if (first === 'so-sanh') {
    const sub = second.toLowerCase();
    const compareMode: CompareSubMode =
      sub === 'danh-tuong'
        ? 'commanders'
        : sub === 'chien-dich'
        ? 'wars'
        : 'countries';
    return { tab: 'compare', compareMode };
  }

  if (first === 'ngay-nay-nam-xua') {
    return { tab: 'discovery', discoverySubTab: 'on-this-day' };
  }

  if (first === 'do-vui') {
    return { tab: 'discovery', discoverySubTab: 'quiz' };
  }

  if (first === 'tu-ho-so') {
    return { tab: 'discovery', discoverySubTab: 'bookmarks' };
  }

  if (first === 'cung-thoi' || first === 'giao-thoi') {
    return { tab: 'overlap' };
  }

  if (first === 'mang-lien-ket' || first === 'do-thi-tri-thuc') {
    return { tab: 'graph' };
  }

  if (first === 'flashcards' || first === 'on-thi') {
    return { tab: 'flashcards' };
  }

  // Public web never exposes admin routes (Admin runs as a separate web app on port 5174)
  return { tab: 'wars' };
}

export function pushUrlPath(path: string, replace = false) {
  if (typeof window === 'undefined') return;
  const base = getRouterBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const fullPath =
    base && !normalized.startsWith(`${base}/`) && normalized !== base
      ? `${base}${normalized}`
      : normalized;
  const current = window.location.pathname + window.location.search;
  if (current === fullPath) return;
  if (replace) {
    window.history.replaceState({}, '', fullPath);
  } else {
    window.history.pushState({}, '', fullPath);
  }
  window.dispatchEvent(new CustomEvent('chronos-route-changed'));
}

export function isPlainLeftClick(e: React.MouseEvent): boolean {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  );
}

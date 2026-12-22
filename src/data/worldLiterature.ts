import { EraId } from '../types/history';
import { EXTRA_WORLD_LITERATURE } from './extraWorldLiterature';
import { EXTRA_WORLD_LITERATURE_WAVE2 } from './extraWorldLiteratureWave2';
import { EXTRA_WORLD_LITERATURE_WAVE3 } from './extraWorldLiteratureWave3';

export type LiteratureRegionGroup =
  | 'vietnam'
  | 'east-south-asia'
  | 'classical-renaissance-europe'
  | 'modern-eurasia-americas';

export interface LiteratureSourceConfig {
  kind: 'wikisource-pages' | 'gutenberg';
  lang: 'vi' | 'zh' | 'en' | 'fr';
  gutenbergId?: number;
  pages?: { page: string; title: string; lang?: 'vi' | 'zh' | 'en' | 'fr' }[];
}

export interface LiteraryWorkRecord {
  id: string;
  shortName: string;
  title: string;
  originalTitle: string;
  author: string;
  authorLifespan: string;
  countryOrCivilization: string;
  countryIso: string;
  flagCode: string;
  eraId: EraId;
  regionGroup: LiteratureRegionGroup;
  genre: string;
  publishedPeriod: string;
  yearNumeric: number;
  chapterCountDisplay: string;
  fullTextLanguageBadge: string;
  isFullVietnamesePreseeded?: boolean;
  dataSources: string[];
  coverUrl: string;
  coverCaption: string;
  historicalContext: string;
  plotAndThemesSummary: string;
  famousVietnameseExcerpt: string;
  literaryAndHistoricalImpact: string;
  relatedWarIds: string[];
  relatedCommanderIds: string[];
  sourceConfig: LiteratureSourceConfig;
}

export const LITERATURE_GROUP_META: Record<
  LiteratureRegionGroup,
  { label: string; shortLabel: string; badgeClass: string }
> = {
  vietnam: {
    label: 'Kiệt Tác Văn Học & Tiểu Thuyết Việt Nam',
    shortLabel: 'Văn Học Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/40',
  },
  'east-south-asia': {
    label: 'Tứ Đại Danh Tác & Kinh Điển Phương Đông',
    shortLabel: 'Phương Đông & Á Đông',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
  },
  'classical-renaissance-europe': {
    label: 'Sử Thi Cổ Đại, Phục Hưng & Lãng Mạn Châu Âu',
    shortLabel: 'Cổ Đại & Lãng Mạn Âu',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-400/40',
  },
  'modern-eurasia-americas': {
    label: 'Đỉnh Cao Hiện Thực Nga, Âu & Văn Học Bắc Mỹ',
    shortLabel: 'Hiện Thực Nga – Âu – Mỹ',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/40',
  },
};

const pad3 = (n: number) => String(n).padStart(3, '0');

const BASE_WORLD_LITERATURE: LiteraryWorkRecord[] = [
  // ======================== 1. VIỆT NAM (10 TÁC PHẨM — 100% ĐỌC TIẾNG VIỆT TRỰC TIẾP) ========================
  {
    id: 'truyen-kieu',
    shortName: 'Truyện Kiều — Đoạn Trường Tân Thanh (Nguyễn Du)',
    title: 'Truyện Kiều (Đoạn Trường Tân Thanh) — Đỉnh Cao Thi Ca Quốc Âm Việt Nam',
    originalTitle: '斷腸新聲 • 傳翹 (3.254 câu thơ lục bát)',
    author: 'Đại thi hào Nguyễn Du (Tố Như)',
    authorLifespan: '1765 – 1820 (Danh nhân Văn hóa Thế giới UNESCO)',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'industrial-19c',
    regionGroup: 'vietnam',
    genre: 'Truyện thơ Nôm Lục bát Cổ điển',
    publishedPeriod: 'Đầu thế kỷ 19 (~1805 – 1820)',
    yearNumeric: 1815,
    chapterCountDisplay: 'Trọn vẹn 3.254 câu thơ (Chia 8 đoạn đọc trực tiếp)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt Nạp Sẵn (3.254 câu)',
    isFullVietnamesePreseeded: true,
    dataSources: ['Wikisource Tiếng Việt (Toàn văn Quốc âm)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/truyen-kieu.jpg',
    coverCaption: 'Tư liệu ấn bản cổ Truyện Kiều của đại thi hào Nguyễn Du — kiệt tác thơ lục bát dân tộc Việt Nam.',
    historicalContext:
      'Sáng tác giữa thời kỳ biến động dữ dội cuối thế kỷ 18 – đầu thế kỷ 19 (sự suy vong của tập đoàn Lê – Trịnh, phong trào Tây Sơn và buổi đầu triều Nguyễn), gửi gắm nỗi đau nhân thế sâu sắc của Nguyễn Du trước những cuộc bể dâu.',
    plotAndThemesSummary:
      'Xoay quanh 15 năm lưu lạc truân chuyên của người thiếu nữ tài sắc vẹn toàn Vương Thúy Kiều: vì cứu cha và em khỏi án oan mà bán mình cho Mã Giám Sinh, chịu đủ chìm nổi qua tay Tú Bà, Sở Khanh, Thúc Sinh – Hoạn Thư, Bạc Bà – Bạc Hạnh, gặp bậc anh hùng Từ Hải rồi trầm mình xuống sông Tiền Đường trước khi được sư Giác Duyên cứu sống đoàn tụ cùng Kim Trọng.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Sự kết tinh hoàn mỹ của thể thơ lục bát dân tộc, nghệ thuật tả cảnh ngụ tình bậc thầy (tiết Thanh minh, lầu Ngưng Bích, tiếng đàn bạc mệnh) và tư tưởng nhân đạo đề cao chữ Tâm cao gấp ba lần chữ Tài.',
    literaryAndHistoricalImpact:
      'Được dịch ra hơn 30 ngôn ngữ thế giới, khai sinh các sinh hoạt văn hóa độc đáo như vịnh Kiều, lẩy Kiều, tập Kiều trong đời sống tinh thần người Việt.',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 8 }, (_, i) => ({
        page: 'Truyện Kiều',
        title: `Đoạn ${i + 1}/8`,
        lang: 'vi',
      })),
    },
  },
  {
    id: 'hoang-le-nhat-thong-chi',
    shortName: 'Hoàng Lê Nhất Thống Chí (Ngô Gia Văn Phái)',
    title: 'Hoàng Lê Nhất Thống Chí — Biên Niên Tiểu Thuyết Lịch Sử Thời Lê Mạt – Tây Sơn',
    originalTitle: '皇黎一統志 (An Nam Nhất Thống Chí)',
    author: 'Ngô Gia Văn Phái (Ngô Thì Chí, Ngô Thì Du & Ngô Thì Nhậm)',
    authorLifespan: 'Thế kỷ 18 – Đầu thế kỷ 19',
    countryOrCivilization: 'Đại Việt / Việt Nam',
    countryIso: 'VNM',
    flagCode: 'tay-son',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Lịch sử Chương hồi',
    publishedPeriod: 'Cuối thế kỷ 18 – Đầu thế kỷ 19',
    yearNumeric: 1804,
    chapterCountDisplay: 'Trọn bộ 20 Hồi Tiếng Việt (Bản dịch Ngô Tất Tố)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (Wikisource & PostgreSQL)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt (Bản dịch Ngô Tất Tố)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/hoang-le-nhat-thong-chi.jpg',
    coverCaption: 'Tranh lịch sử tái hiện khí thế hành quân thần tốc đại phá quân Thanh mùa xuân Kỷ Dậu 1789 — chương hào hùng nhất của tác phẩm.',
    historicalContext:
      'Được các văn thần dòng họ Ngô Thì trực tiếp chứng kiến và ghi chép suốt 30 năm biến động từ cuối đời chúa Trịnh Sâm, loạn kiêu binh, sự sụp đổ của nhà Lê – Trịnh tới cuộc hành quân thần tốc của Hoàng đế Quang Trung đại phá 29 vạn quân Thanh.',
    plotAndThemesSummary:
      'Phác họa bức tranh chân thực đến từng chi tiết về sự mục ruỗng của phủ chúa Trịnh – triều Lê Chiêu Thống, đối lập với hình tượng lẫm liệt như thần của Bắc Bình Vương Nguyễn Huệ trong Hồi thứ 14 khi lên ngôi Hoàng đế ở núi Bân, tiến quân ra Tam Điệp và quét sạch đại quân Tôn Sĩ Nghị chỉ trong 5 ngày Tết Kỷ Dậu (1789).',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Dù các tác giả vốn là cựu thần nhà Lê, ngòi bút tôn trọng sự thật lịch sử đã dựng nên bức tượng đài văn học sống động, oai phong nhất về thiên tài quân sự Quang Trung Nguyễn Huệ và hào khí giữ nước Đại Việt.',
    literaryAndHistoricalImpact:
      'Đỉnh cao số 1 của thể loại tiểu thuyết lịch sử chương hồi trung đại Việt Nam, đồng thời là nguồn sử liệu quý giá về giai đoạn 1770–1802.',
    relatedWarIds: ['tay-son-qing-war', 'trinh-nguyen-war'],
    relatedCommanderIds: ['quang-trung'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
        'XI', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI',
      ].map((r) => ({
        page: `Hoàng Lê nhất thống chí/${r}`,
        title: `Hồi ${r} — Hoàng Lê Nhất Thống Chí`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'truyen-ky-man-luc',
    shortName: 'Truyền Kỳ Mạn Lục — Thiên Cổ Kỳ Bút (Nguyễn Dữ)',
    title: 'Truyền Kỳ Mạn Lục — Hai Mươi Truyện Kỳ Ảo Nhân Văn Trung Đại Việt Nam',
    originalTitle: '傳奇漫錄 ("Ghi Chép Tản Mạn Những Chuyện Lạ Lưu Truyền")',
    author: 'Danh sĩ Nguyễn Dữ',
    authorLifespan: 'Thế kỷ 16 (Học trò Trạng Trình Nguyễn Bỉnh Khiêm)',
    countryOrCivilization: 'Đại Việt (Thế kỷ 16)',
    countryIso: 'VNM',
    flagCode: 'dai-viet-le',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Tập truyện ngắn Truyền kỳ Văn xuôi',
    publishedPeriod: '~1547',
    yearNumeric: 1547,
    chapterCountDisplay: 'Trọn bộ 20 Truyện Tiếng Việt (Bản dịch Ngô Văn Triện)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (20 Truyện Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt (Bản dịch Trúc Khê Ngô Văn Triện)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/truyen-ky-man-luc.jpg',
    coverCaption: 'Mộc bản khắc in cổ Truyền Kỳ Mạn Lục — tác phẩm được Vũ Khâm Lân ca ngợi là "Thiên cổ kỳ bút".',
    historicalContext:
      'Viết vào giai đoạn khủng hoảng phân liệt Lê – Mạc thế kỷ 16 khi Nguyễn Dữ từ quan về ở ẩn tại vùng núi Thanh Hóa, mượn chuyện xưa và yếu tố kỳ ảo thần tiên – hồ tinh để phê phán cường quyền và bênh vực phẩm giá người phụ nữ.',
    plotAndThemesSummary:
      'Gồm 20 thiên truyện văn xuôi đặc sắc lấy bối cảnh thời Lý, Trần, Hồ, Lê sơ: nổi tiếng nhất là "Chuyện người con gái Nam Xương" (nỗi oan Vũ Nương và chiếc bóng trên vách), "Chuyện chức Phán sự đền Tản Viên" (khí phách Ngô Tử Văn đốt đền tà thần), "Chuyện Từ Thức lấy vợ tiên" và "Cuộc nói chuyện thơ ở Kim Hoa".',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết hợp bút pháp kỳ ảo lãng mạn với hiện thực xã hội sắc bén, xây dựng những hình tượng phụ nữ Việt Nam thủy chung và kẻ sĩ chính trực bất khuất trước tà quyền.',
    literaryAndHistoricalImpact:
      'Được danh sĩ Vũ Khâm Lân thế kỷ 18 tôn vinh là "Thiên cổ kỳ bút" (áng văn lạ của muôn đời), đặt nền móng cho văn xuôi tự sự hư cấu Việt Nam.',
    relatedWarIds: ['lam-son-uprising'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 20 }, (_, i) => ({
        page: `Truyền kỳ mạn lục/${i + 1}`,
        title: `Truyện thứ ${i + 1} — Truyền Kỳ Mạn Lục`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'chinh-phu-ngam',
    shortName: 'Chinh Phụ Ngâm Khúc (Đặng Trần Côn – Đoàn Thị Điểm)',
    title: 'Chinh Phụ Ngâm Khúc — Tiếng Lòng Phản Chiến & Khát Vọng Hòa Bình Đoàn Tụ',
    originalTitle: '征婦吟曲 (412 câu Song thất lục bát Quốc âm)',
    author: 'Đặng Trần Côn (Nguyên tác) • Đoàn Thị Điểm / Phan Huy Ích (Diễn Nôm)',
    authorLifespan: 'Thế kỷ 18',
    countryOrCivilization: 'Đại Việt',
    countryIso: 'VNM',
    flagCode: 'le-trinh-dang-ngoai',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Khúc ngâm Trữ tình Song thất lục bát',
    publishedPeriod: '~1741 – 1742',
    yearNumeric: 1741,
    chapterCountDisplay: 'Trọn vẹn Toàn văn 412 câu Quốc âm',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt Nạp Sẵn',
    isFullVietnamesePreseeded: true,
    dataSources: ['Wikisource Tiếng Việt', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/chinh-phu-ngam.jpg',
    coverCaption: 'Bản khắc cổ Chinh Phụ Ngâm Khúc — kiệt tác thơ song thất lục bát của văn học cổ điển Việt Nam.',
    historicalContext:
      'Ra đời đầu đời vua Lê Hiển Tông khi chiến sự liên miên khắp Đàng Ngoài khiến hàng vạn trai tráng phải từ giã gia đình ra chiến trường biên ải không hẹn ngày về.',
    plotAndThemesSummary:
      'Khắc họa diễn biến tâm trạng khắc khoải của người thiếu phụ tiễn chồng khoác áo nhung ra trận: từ buổi phân ly lưu luyến, nỗi xót thương hình dung cảnh chồng xông pha gió cát sương tuyết nơi chiến địa, tới những đêm thu tựa rèm chong đèn vò võ mong ngày khải hoàn sum họp.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Đưa thể thơ thuần Việt Song thất lục bát lên đỉnh cao nhạc điệu trầm bổng, đồng thời cất lên tiếng nói nhân bản xót thương thân phận con người trước sự tàn khốc của chiến tranh phong kiến.',
    literaryAndHistoricalImpact:
      'Cùng với Truyện Kiều và Cung Oán Ngâm Khúc tạo thành bộ ba đỉnh cao rực rỡ nhất của thơ ca chữ Nôm thế kỷ 18–19.',
    relatedWarIds: ['trinh-nguyen-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        {
          page: 'Chinh phụ ngâm (Đoàn Thị Điểm dịch)',
          title: 'Toàn văn Chinh Phụ Ngâm Khúc',
          lang: 'vi',
        },
      ],
    },
  },
  {
    id: 'luc-van-tien',
    shortName: 'Truyện Lục Vân Tiên (Nguyễn Đình Chiểu)',
    title: 'Truyện Lục Vân Tiên — Bản Hùng Ca Trọng Nghĩa Khinh Tài Đất Nam Bộ',
    originalTitle: '蓼雲仙傳 (2.082 câu thơ lục bát)',
    author: 'Nhà thơ yêu nước Nguyễn Đình Chiểu (Đồ Chiểu)',
    authorLifespan: '1822 – 1888 (Danh nhân Văn hóa Thế giới UNESCO)',
    countryOrCivilization: 'Việt Nam (Nam Bộ)',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'industrial-19c',
    regionGroup: 'vietnam',
    genre: 'Truyện thơ Nôm Đạo lý & Nghĩa hiệp',
    publishedPeriod: '~1851',
    yearNumeric: 1851,
    chapterCountDisplay: 'Trọn bộ 4 Phần — 2.082 câu thơ',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt Nạp Sẵn (4 Phần)',
    isFullVietnamesePreseeded: true,
    dataSources: ['Wikisource Tiếng Việt (Bản Quốc ngữ 2.082 câu)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/luc-van-tien.jpg',
    coverCaption: 'Minh họa màu trong bản thảo Lục Vân Tiên thế kỷ 19 do Eugène Gibert sưu tập và lưu giữ tại Viện Hàn lâm Pháp.',
    historicalContext:
      'Được cụ Đồ Chiểu đọc cho học trò chép lại sau khi ông bị mù cả hai mắt vì khóc thương mẹ mất trên đường từ kinh đô Huế trở về Gia Định, truyền tải tinh thần nghĩa khí hào sảng của con người phương Nam.',
    plotAndThemesSummary:
      'Chàng thư sinh văn võ song toàn Lục Vân Tiên trên đường đi thi gặp toán cướp Phong Lai liền bẻ cây bên đường đánh cướp cứu nàng Kiều Nguyệt Nga mà không nhận chút đền đáp. Khi nghe tin mẹ mất, chàng khóc mù hai mắt, bị kẻ xấu Trịnh Hâm đẩy xuống sông nhưng được giao long và ông Ngư cứu mạng, cuối cùng sáng mắt đỗ Trạng nguyên cầm quân dẹp giặc Ô Qua và đoàn viên cùng Nguyệt Nga tiết hạnh.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngôn ngữ mộc mạc, giàu chất khẩu ngữ Nam Bộ, đề cao lẽ sống trung hiếu tiết nghĩa và hào khí kiến nghĩa bất vi vô dũng giả (thấy việc nghĩa không làm chẳng phải người anh hùng).',
    literaryAndHistoricalImpact:
      'Trở thành loại hình diễn xướng dân gian "Nói thơ Vân Tiên" phổ biến khắp lục tỉnh Nam Kỳ và là một trong những tác phẩm Việt Nam đầu tiên được dịch ra tiếng Pháp vào năm 1864.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: ['I', 'II', 'III', 'IV'].map((p) => ({
        page: `Lục Vân Tiên (bản Quốc ngữ 2082 câu)/${p}`,
        title: `Phần ${p} — Truyện Lục Vân Tiên`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'hung-dao-vuong',
    shortName: 'Hưng Đạo Vương — Tiểu Thuyết Lịch Sử (Phan Kế Bính)',
    title: 'Hưng Đạo Vương — Tiểu Thuyết Chương Hồi Về Cuộc Kháng Chiến Chống Nguyên Mông',
    originalTitle: 'Hưng Đạo Vương (18 Hồi Quốc ngữ)',
    author: 'Học giả – Dịch giả Phan Kế Bính',
    authorLifespan: '1875 – 1921',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'dai-viet-tran',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Lịch sử Chương hồi Quốc ngữ',
    publishedPeriod: '1912 – 1914',
    yearNumeric: 1914,
    chapterCountDisplay: 'Trọn bộ Lời tựa & 18 Hồi Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (18 Hồi Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/hung-dao-vuong.jpg',
    coverCaption: 'Hình tượng Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn — nhân vật trung tâm của 18 hồi tiểu thuyết lịch sử.',
    historicalContext:
      'Một trong những bộ tiểu thuyết lịch sử viết bằng chữ Quốc ngữ sớm nhất đầu thế kỷ 20 do chính Phan Kế Bính (dịch giả Tam Quốc Diễn Nghĩa) biên soạn nhằm khơi dậy lòng tự hào dân tộc qua hào khí Đông A thời Trần.',
    plotAndThemesSummary:
      'Dựng lại toàn cảnh ba lần quân dân Đại Việt đánh tan đại quân xâm lược Mông – Nguyên: từ lời dặn của Trần Liễu nhưng Trần Quốc Tuấn đặt xã tắc lên trên hiếu khích riêng, Hội nghị Bình Than, Hội nghị Diên Hồng, Hịch tướng sĩ, cho đến các chiến công Chương Dương, Hàm Tử, Vạn Kiếp và đại thắng cọc ngầm sông Bạch Đằng năm 1288.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Lối kể chuyện chương hồi khúc chiết, hào sảng, kết hợp chặt chẽ chính sử Đại Việt Sử Ký Toàn Thư với truyền thuyết dân gian về Yết Kiêu, Dã Tượng, Phạm Ngũ Lão, Trần Quốc Toản.',
    literaryAndHistoricalImpact:
      'Đặt viên gạch mở đường cho dòng tiểu thuyết lịch sử chữ Quốc ngữ Việt Nam thế kỷ 20.',
    relatedWarIds: ['dai-viet-mongol-wars'],
    relatedCommanderIds: ['tran-hung-dao'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 18 }, (_, i) => ({
        page: `Hưng Đạo vương/Hồi ${i + 1}`,
        title: `Hồi thứ ${i + 1} — Hưng Đạo Vương`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'tat-den',
    shortName: 'Tắt Đèn (Ngô Tất Tố)',
    title: 'Tắt Đèn — Bức Tranh Hiện Thực Xúc Động Về Nông Thôn Việt Nam Trước Cách Mạng',
    originalTitle: 'Tắt Đèn (Tiểu thuyết Hiện thực Phê phán — 27 Chương)',
    author: 'Nhà văn – Học giả Ngô Tất Tố',
    authorLifespan: '1893 – 1954',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Hiện thực Phê phán',
    publishedPeriod: '1937 – 1939',
    yearNumeric: 1939,
    chapterCountDisplay: 'Trọn bộ 27 Chương Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (27 Chương Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/tat-den.jpg',
    coverCaption: 'Khung cảnh nông thôn đồng bằng Bắc Bộ đầu thế kỷ 20 — bối cảnh vụ sưu thuế trong tiểu thuyết Tắt Đèn.',
    historicalContext:
      'Phơi bày chế độ thuế thân (sưu thuế đầu người) tàn nhẫn của chính quyền thực dân – cường hào phong kiến tại làng quê Việt Nam thập niên 1930, nơi ngay cả người đã chết vẫn chưa được xóa suất sưu.',
    plotAndThemesSummary:
      'Trong năm ngày dồn dập tiếng trống thúc sưu ở làng Đông Xá, chị Dậu phải dứt ruột bán con gái đầu lòng cái Tí và ổ chó mới đẻ cho vợ chồng Nghị Quế để nộp suất sưu cho chồng (anh Dậu) đang ốm nặng, nhưng lại bị bắt nộp tiếp suất sưu của người em chồng đã mất từ năm ngoái. Khi tên cai lệ hung hãn xông vào trói chồng, người phụ nữ hiền lành ấy đã vùng lên đánh ngã cai lệ và người nhà lý trưởng trước khi chạy ra màn đêm đen kịt cuối truyện.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Xung đột kịch tính dồn nén trong không gian thời gian ngắn, khắc họa vẻ đẹp kiên cường, giàu đức hy sinh và sức phản kháng tiềm tàng của người phụ nữ nông dân Việt Nam.',
    literaryAndHistoricalImpact:
      'Tác phẩm tiêu biểu bậc nhất của trào lưu văn học Hiện thực phê phán Việt Nam giai đoạn 1930–1945.',
    relatedWarIds: ['first-indochina-dien-bien-phu'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
        'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
        'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII',
      ].map((r, idx) => ({
        page: `Tắt đèn/${r}`,
        title: `Chương ${idx + 1} (${r}) — Tắt Đèn`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'leu-chong',
    shortName: 'Lều Chõng (Ngô Tất Tố)',
    title: 'Lều Chõng — Phóng Sự Tiểu Thuyết Sống Động Về Nền Khoa Cử Phong Kiến Buổi Hoàng Hôn',
    originalTitle: 'Lều Chõng (21 Chương)',
    author: 'Nhà văn – Nhà nho Ngô Tất Tố',
    authorLifespan: '1893 – 1954 (Đầu xứ tỉnh Bắc Ninh khoa thi Hương cuối cùng 1915)',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Phóng sự – Tiểu thuyết Phong tục & Lịch sử Văn hóa',
    publishedPeriod: '1939 – 1940',
    yearNumeric: 1940,
    chapterCountDisplay: 'Trọn bộ Lời tựa & 21 Chương Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (21 Chương Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/leu-chong.jpg',
    coverCaption: 'Tư liệu lịch sử quang cảnh sĩ tử mang lều chõng vào trường thi Hương Nam Định cuối thế kỷ 19.',
    historicalContext:
      'Chính Ngô Tất Tố là người từng vác lều chõng đi thi Hương thời Hán học tàn tạ, nên tác phẩm ghi lại trung thực từng nghi thức, lệ luật trường thi, cảnh chen lấn cửa trường và bi hài kịch của giới nho sĩ cuối mùa.',
    plotAndThemesSummary:
      'Theo chân chàng nho sĩ tài hoa Vân Hạc từ lúc đỗ đầu xứ, cưới vợ, vác lều chõng chen chúc đến ngất xỉu trước cổng trường thi Hương Nam Định, đỗ Cử nhân trong niềm vinh quy bái tổ vang dội làng quê nhưng rồi chứng kiến sự lạc lõng bế tắc của lối học từ chương bát cổ trước thời cuộc mới.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kho tư liệu văn hóa – xã hội vô giá tái hiện sống động 850 năm chế độ khoa cử Nho học Việt Nam trong những khoa thi cuối cùng.',
    literaryAndHistoricalImpact:
      'Được giới nghiên cứu đánh giá là bộ bách khoa thư văn học không thể thay thế về đời sống sĩ tử và trường thi cổ truyền Việt Nam.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 21 }, (_, i) => ({
        page: `Lều chõng/Chương ${i + 1}`,
        title: `Chương ${i + 1} — Lều Chõng`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'chi-pheo',
    shortName: 'Chí Phèo — Đôi Lứa Xứng Đôi (Nam Cao)',
    title: 'Chí Phèo (Đôi Lứa Xứng Đôi) — Đỉnh Cao Truyện Ngắn Hiện Thực Nhân Đạo Việt Nam',
    originalTitle: 'Cái Lò Gạch Cũ • Đôi Lứa Xứng Đôi • Chí Phèo',
    author: 'Nhà văn liệt sĩ Nam Cao',
    authorLifespan: '1915 – 1951',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Truyện ngắn Hiện thực Tâm lý Xã hội',
    publishedPeriod: '1941',
    yearNumeric: 1941,
    chapterCountDisplay: 'Toàn văn trọn vẹn 1 thiên kiệt tác',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt Nạp Sẵn',
    isFullVietnamesePreseeded: true,
    dataSources: ['Wikisource Tiếng Việt (Ấn bản Đôi lứa xứng đôi 1941)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/chi-pheo.jpg',
    coverCaption: 'Chân dung nhà văn Nam Cao — bậc thầy phân tích tâm lý nhân vật của văn xuôi hiện đại Việt Nam.',
    historicalContext:
      'Lấy nguyên mẫu từ làng Đại Hoàng (Hà Nam) quê hương Nam Cao trước năm 1945, phơi bày bi kịch người nông dân lương thiện không chỉ bị bần cùng hóa mà đau đớn hơn là bị lưu manh hóa, cướp mất cả nhân hình lẫn nhân tính.',
    plotAndThemesSummary:
      'Đứa trẻ mồ côi bị bỏ rơi bên lò gạch cũ lớn lên thành anh canh điền Chí Phèo hiền lành, chỉ vì cơn ghen vô cớ của Bá Kiến mà bị đẩy vào nhà tù thực dân, trở về thành "con quỷ dữ của làng Vũ Đại" chuyên rạch mặt ăn vạ. Bát cháo hành ấm áp của Thị Nở đã đánh thức khát vọng hoàn lương làm người lương thiện trong Chí, nhưng định kiến xã hội qua lời bà cô Thị Nở đã chặn đứng con đường trở lại, đẩy Chí tới nhát dao kết liễu Bá Kiến và tự sát.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết cấu vòng tròn "cái lò gạch cũ" ám ảnh, ngôn ngữ trần thuật đa thanh hiện đại và câu hỏi nhân sinh nhói buốt về quyền được làm người lương thiện.',
    literaryAndHistoricalImpact:
      'Đánh dấu bước trưởng thành vượt bậc của văn xuôi tiếng Việt hiện đại ngang tầm nghệ thuật phân tích tâm lý thế giới.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        {
          page: 'Đôi lứa xứng đôi (tập truyện ngắn)/Đôi lứa xứng đôi',
          title: 'Toàn văn Chí Phèo (Đôi Lứa Xứng Đôi)',
          lang: 'vi',
        },
      ],
    },
  },
  {
    id: 'ngon-co-gio-dua',
    shortName: 'Ngọn Cỏ Gió Đùa (Hồ Biểu Chánh)',
    title: 'Ngọn Cỏ Gió Đùa — Đại Tiểu Thuyết Nhân Nghĩa Nam Bộ Đầu Thế Kỷ 20',
    originalTitle: 'Ngọn Cỏ Gió Đùa (6 Quyển — 21 Hồi)',
    author: 'Nhà văn tiên phong Nam Bộ Hồ Biểu Chánh',
    authorLifespan: '1885 – 1958',
    countryOrCivilization: 'Việt Nam (Nam Bộ)',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Xã hội – Đạo lý Nam Bộ',
    publishedPeriod: '1926',
    yearNumeric: 1926,
    chapterCountDisplay: 'Trọn bộ 6 Quyển — 21 Chương Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (21 Chương Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/ngon-co-gio-dua.jpg',
    coverCaption: 'Đời sống đô thị và miền sông nước Nam Kỳ đầu thế kỷ 20 — không gian văn hóa đặc trưng trong tiểu thuyết Hồ Biểu Chánh.',
    historicalContext:
      'Cảm hứng từ cấu trúc nhân đạo của "Những Người Khốn Khổ" (Victor Hugo) nhưng được Hồ Biểu Chánh sáng tạo lại hoàn toàn bằng bối cảnh làng quê, đồng ruộng, chùa chiền và tâm tính nghĩa hiệp của người dân Nam Bộ thập niên 1920.',
    plotAndThemesSummary:
      'Lê Văn Đó vì cha mẹ và đàn cháu đói khát trong mùa mất mùa mà liều ăn trộm một nồi cơm, bị kết án tù rồi vượt ngục lên tới 12 năm tù khổ sai. Sau khi ra tù bị người đời xua đuổi, anh được Hòa thượng Chánh Tâm ở chùa cảm hóa bằng đạo từ bi, đổi tên thành Trần Chánh Tâm lập nghiệp cứu giúp kẻ nghèo khó, nuôi bé Thu Vân và suốt đời đối diện cuộc truy lùng của viên đội cẩm Trương Mỹ Lương.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Việt hóa nhuần nhuyễn cốt truyện kinh điển phương Tây vào triết lý nhân quả Phật giáo và ngôn ngữ bình dị truyền cảm của lục tỉnh Nam Kỳ.',
    literaryAndHistoricalImpact:
      'Một trong những bộ tiểu thuyết Quốc ngữ dài hơi thành công và được quần chúng đọc rộng rãi nhất miền Nam Việt Nam nửa đầu thế kỷ 20.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        ['Quyển thứ nhứt', 1], ['Quyển thứ nhứt', 2], ['Quyển thứ nhứt', 3], ['Quyển thứ nhứt', 4],
        ['Quyển thứ nhì', 5], ['Quyển thứ nhì', 6], ['Quyển thứ nhì', 7], ['Quyển thứ nhì', 8], ['Quyển thứ nhì', 9],
        ['Quyển thứ ba', 10], ['Quyển thứ ba', 11], ['Quyển thứ ba', 12],
        ['Quyển thứ tư', 13], ['Quyển thứ tư', 14], ['Quyển thứ tư', 15],
        ['Quyển thứ năm', 16], ['Quyển thứ năm', 17], ['Quyển thứ năm', 18],
        ['Quyển thứ sáu', 19], ['Quyển thứ sáu', 20], ['Quyển thứ sáu', 21],
      ].map(([qName, num]) => ({
        page: `Ngọn cỏ gió đùa/${qName}/(${num})`,
        title: `${qName} — Chương ${num}`,
        lang: 'vi' as const,
      })),
    },
  },

  // ======================== 2. TỨ ĐẠI DANH TÁC & KINH ĐIỂN PHƯƠNG ĐÔNG (10 TÁC PHẨM) ========================
  {
    id: 'tam-quoc-dien-nghia',
    shortName: 'Tam Quốc Diễn Nghĩa — Trọn Bộ 120 Hồi Tiếng Việt',
    title: 'Tam Quốc Diễn Nghĩa — Đọc Trực Tiếp Trọn Bộ 120/120 Hồi Tiếng Việt Không Thiếu Một Chữ',
    originalTitle: '三國志通俗演義 (La Quán Trung • Phan Kế Bính dịch, Bùi Kỷ hiệu đính)',
    author: 'Đại văn hào La Quán Trung',
    authorLifespan: '~1330 – 1400 (Cuối Nguyên – Đầu Minh)',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Cuối Đông Hán – Ngụy – Thục – Ngô)',
    countryIso: 'CHN',
    flagCode: 'shu-han',
    eraId: 'medieval',
    regionGroup: 'east-south-asia',
    genre: 'Đại Tiểu thuyết Lịch sử – Quân sự Chương hồi (Tứ Đại Danh Tác)',
    publishedPeriod: 'Thế kỷ 14 (Bản Mao Tôn Cương chỉnh lý 120 hồi thế kỷ 17)',
    yearNumeric: 1370,
    chapterCountDisplay: 'FULL TRỌN BỘ 120 / 120 HỒI TIẾNG VIỆT (2,5 Triệu Ký Tự)',
    fullTextLanguageBadge: 'ĐỌC FULL 120/120 HỒI TIẾNG VIỆT NẠP SẴN (0ms)',
    isFullVietnamesePreseeded: true,
    dataSources: [
      'Wikisource Tiếng Việt (Bản dịch kinh điển Phan Kế Bính & Bùi Kỷ — Trọn bộ 120 Hồi)',
      'Cơ sở dữ liệu PostgreSQL world_history (Nạp sẵn toàn bộ 120 hồi đọc ngoại tuyến tức thì)',
    ],
    coverUrl: '/images/literature/tam-quoc-dien-nghia.jpg',
    coverCaption: 'Tranh minh họa cổ điển Tam Quốc Diễn Nghĩa — bộ tiểu thuyết lịch sử quân sự có sức ảnh hưởng sâu rộng nhất Á Đông.',
    historicalContext:
      'Dựa trên bộ chính sử "Tam Quốc Chí" của Trần Thọ (chú giải Bùi Tùng Chi) kết hợp truyền thuyết dân gian, tái hiện gần 100 năm binh lửa phân tranh từ Khởi nghĩa Khăn Vàng (184 SCN) qua thế chân vạc Ngụy – Thục – Ngô cho tới khi nhà Tây Tấn thống nhất thiên hạ năm 280 SCN.',
    plotAndThemesSummary:
      'Từ lời thề kết nghĩa vườn đào bất hủ của Lưu Bị – Quan Vũ – Trương Phi, mưu lược đa nghi cái thế của Tào Tháo, hùng tài Giang Đông của Tôn Quyền – Chu Du đến trí tuệ tuyệt đỉnh của Gia Cát Khổng Minh (Ba lần đến lều cỏ, Thuyền cỏ mượn tên, Đại chiến hỏa công Xích Bích, Bảy lần bắt Mạnh Hoạch, Sáu lần ra Kỳ Sơn – gò Ngũ Trượng) với hơn 1.190 nhân vật anh hùng hào kiệt.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Được mệnh danh là "Bộ Bách khoa toàn thư sống về mưu lược, binh pháp, ngoại giao và đạo nghĩa Á Đông", cấu trúc "bảy phần thực, ba phần hư" cuốn hút suốt 120 hồi không một chương trùng lặp.',
    literaryAndHistoricalImpact:
      'Đứng đầu dòng tiểu thuyết lịch sử phương Đông, ảnh hưởng sâu sắc đến tư duy chiến lược quân sự, sân khấu, thành ngữ và văn hóa từ Trung Quốc, Việt Nam, Nhật Bản, Hàn Quốc tới toàn thế giới.',
    relatedWarIds: ['three-kingdoms-war'],
    relatedCommanderIds: ['zhuge-liang'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 120 }, (_, i) => ({
        page: `Tam quốc diễn nghĩa (Phan Kế Bính dịch, Bùi Kỷ hiệu đính)/Hồi ${i + 1}`,
        title: `Hồi ${i + 1}`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'tay-du-ky',
    shortName: 'Tây Du Ký — Trọn Bộ 100 Hồi (Ngô Thừa Ân)',
    title: 'Tây Du Ký — Hành Trình Vạn Dặm Thỉnh Kinh & Biểu Tượng Tự Do Tôn Ngộ Không',
    originalTitle: '西遊記 (Journey to the West — Tứ Đại Danh Tác)',
    author: 'Văn hào Ngô Thừa Ân',
    authorLifespan: '~1500 – 1582 (Triều Nhà Minh)',
    countryOrCivilization: 'Trung Hoa (Hành trình Trường An – Trung Á – Thiên Trúc Ấn Độ)',
    countryIso: 'CHN',
    flagCode: 'tang-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Thần ma – Kỳ ảo – Triết lý Chương hồi',
    publishedPeriod: '1592',
    yearNumeric: 1592,
    chapterCountDisplay: 'Trọn bộ 100 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 100 Hồi nguyên bản Thế Đức Đường)',
      'Kho Biên Khảo Văn Học CHRONOS (Dẫn đọc Tiếng Việt)',
    ],
    coverUrl: '/images/literature/tay-du-ky.jpg',
    coverCaption: 'Tranh hội họa cổ điển khắc họa Tề Thiên Đại Thánh Tôn Ngộ Không và thầy trò Đường Tăng trên đường sang Tây Thiên.',
    historicalContext:
      'Lấy cảm hứng từ chuyến đi thực tế dài 17 năm (629–645) vượt sa mạc Taklamakan và núi Pamir sang học viện Nalanda (Ấn Độ) thỉnh kinh Phật của cao tăng Huyền Trang thời Đường Thái Tông Lý Thế Dân.',
    plotAndThemesSummary:
      'Mở đầu bằng sự ra đời của Thạch Hầu từ tảng đá tiên núi Hoa Quả, học thành 72 phép biến hóa và Cân đẩu vân, đại náo Thiên cung thách thức trật tự phong kiến trên trời trước khi bị giam 500 năm dưới núi Ngũ Hành; sau đó cùng Trư Bát Giới, Sa Tăng và Bạch Long Mã phò tá Đường Tam Tạng vượt qua 81 kiếp nạn yêu ma để tu thành chính quả.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết hợp trí tưởng tượng kỳ ảo phóng khoáng bậc nhất phương Đông với châm biếm xã hội sắc sảo và triết lý Tam giáo đồng nguyên (Phật – Đạo – Nho) về hành trình tu tâm chế ngự "Tâm viên Ý mã".',
    literaryAndHistoricalImpact:
      'Tác phẩm thần thoại – kỳ ảo nổi tiếng nhất châu Á, chuyển thể thành hàng trăm bộ phim truyền hình, điện ảnh, hoạt hình và trò chơi điện tử toàn cầu tới năm 2026.',
    relatedWarIds: ['goguryeo-sui-tang-wars'],
    relatedCommanderIds: ['cmd-w2-duong-thai-tong-ly-the-dan'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 100 }, (_, i) => ({
        page: `西遊記/第${pad3(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad3(i + 1)}回) — Tây Du Ký`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'thuy-hu',
    shortName: 'Thủy Hử — 108 Anh Hùng Lương Sơn Bạc (Thi Nại Am)',
    title: 'Thủy Hử — Khúc Tráng Ca Nghĩa Khí & Bi Kịch 108 Anh Hùng Lương Sơn Bạc',
    originalTitle: '水滸傳 (Water Margin — Tứ Đại Danh Tác)',
    author: 'Thi Nại Am (La Quán Trung biên tập phần sau)',
    authorLifespan: '~1296 – 1372',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Cuối Bắc Tống — Tống Huy Tông)',
    countryIso: 'CHN',
    flagCode: 'song-dynasty',
    eraId: 'medieval',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Hiệp nghĩa – Khởi nghĩa Nông dân Chương hồi',
    publishedPeriod: 'Thế kỷ 14',
    yearNumeric: 1365,
    chapterCountDisplay: 'Trọn bộ 100 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Ấn bản 100 Hồi Dung Dữ Đường)',
      'Kho Biên Khảo Văn Học CHRONOS (Dẫn đọc Tiếng Việt)',
    ],
    coverUrl: '/images/literature/thuy-hu.jpg',
    coverCaption: 'Tranh khắc gỗ cổ điển minh họa các hảo hán Lương Sơn Bạc tụ nghĩa dưới lá cờ thế thiên hành đạo.',
    historicalContext:
      'Dựa trên cuộc khởi nghĩa có thật của Tống Giang tại vùng đầm lầy Sơn Đông những năm 1119–1121 cuối triều Tống Huy Tông — ngay trước thảm họa Tĩnh Khang khi quan lại gian thần Cao Cầu, Thái Kinh bức hại dân lành.',
    plotAndThemesSummary:
      'Khắc họa con đường "quan bức dân phản" đẩy 108 vị hảo hán (36 Thiên Cương, 72 Địa Sát) có tính cách sống động khác hẳn nhau — Lỗ Trí Thâm nhổ bật gốc liễu, Lâm Xung đêm tuyết lên Lương Sơn, Võ Tòng đả hổ đồi Cảnh Dương, Lý Quỳ lốc đen, Tống Giang Cập Thời Vũ — hội tụ tại đầm nước Lương Sơn đánh bại các đợt vây quét của triều đình, trước khi bước vào bi kịch chiêu an đi đánh Phương腊.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Bộ tiểu thuyết đầu tiên viết bằng ngôn ngữ Bạch thoại đời sống bình dân sống động đến mức nhà phê bình Kim Thánh Thán ca ngợi chỉ cần nghe một câu thoại là biết ngay của Võ Tòng hay Lý Quỳ mà không cần ghi tên!',
    literaryAndHistoricalImpact:
      'Khai sinh toàn bộ truyền thống tiểu thuyết võ hiệp – giang hồ nghĩa khí của văn học Trung Hoa và Nhật Bản (Suikoden).',
    relatedWarIds: ['jin-song-wars-jingkang'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 100 }, (_, i) => ({
        page: `水滸傳 (100回本)/第${pad3(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad3(i + 1)}回) — Thủy Hử`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'hong-lau-mong',
    shortName: 'Hồng Lâu Mộng — Thạch Đầu Ký (Tào Tuyết Cần)',
    title: 'Hồng Lâu Mộng (Thạch Đầu Ký) — Tuyệt Đỉnh Nghệ Thuật Tiểu Thuyết Cổ Điển Trung Hoa',
    originalTitle: '紅樓夢 • 石頭記 (Dream of the Red Chamber — Tứ Đại Danh Tác)',
    author: 'Tào Tuyết Cần (80 hồi đầu) & Cao Ngạc (40 hồi sau)',
    authorLifespan: '~1715 – 1763 (Triều Nhà Thanh)',
    countryOrCivilization: 'Trung Hoa (Triều Đại Thanh)',
    countryIso: 'CHN',
    flagCode: 'qing-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Đại Tiểu thuyết Gia tộc – Tâm lý – Xã hội Chương hồi',
    publishedPeriod: '1791 (Bản in Trình Vĩ Nguyên – Cao Ngạc 120 hồi)',
    yearNumeric: 1791,
    chapterCountDisplay: 'Trọn bộ 120 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 120 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 120 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS (Dẫn đọc Tiếng Việt)',
    ],
    coverUrl: '/images/literature/hong-lau-mong.jpg',
    coverCaption: 'Kiệt tác hội họa màu của Tôn Ôn (Sun Wen) thế kỷ 19 tái hiện toàn cảnh Đại Quan Viên trong Hồng Lâu Mộng.',
    historicalContext:
      'Chắt lọc từ chính bi kịch gia tộc của Tào Tuyết Cần (dòng họ từng ba đời làm Chức tạo Giang Ninh đón giá Hoàng đế Khang Hy nhưng bị tịch biên gia sản thời Ung Chính), phản ánh sự suy tàn không thể cứu vãn của xã hội quý tộc phong kiến dưới vẻ ngoài vàng son.',
    plotAndThemesSummary:
      'Lấy bối cảnh vườn Đại Quan Viên lộng lẫy của hai phủ Vinh Quốc – Ninh Quốc họ Giả với hơn 400 nhân vật được khắc họa tinh tế: xoay quanh mối tình tri kỷ thanh khiết nhưng đầy nước mắt giữa chàng công tử phản kháng lễ giáo khoa cử Giả Bảo Ngọc với nàng Lâm Đại Ngọc đa sầu tài hoa, đặt trong thế giằng xé với Tiết Bảo Thoa chuẩn mực và sự sụp đổ tan hoang của toàn đại gia tộc.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Đỉnh cao bậc nhất về nghệ thuật miêu tả tâm lý tinh vi, kiến trúc, ẩm thực, y dược, thi từ và số phận bi kịch của những người phụ nữ tài sắc (Kim Lăng Thập Nhị Thoa), hình thành hẳn một ngành nghiên cứu riêng gọi là "Hồng học".',
    literaryAndHistoricalImpact:
      'Được giới học thuật quốc tế xếp ngang hàng với Tolstoy và Proust như một trong những đỉnh cao vĩ đại nhất của tiểu thuyết tâm lý xã hội nhân loại.',
    relatedWarIds: ['qing-ming-transition-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 120 }, (_, i) => ({
        page: `紅樓夢/第${pad3(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad3(i + 1)}回) — Hồng Lâu Mộng`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'dong-chu-liet-quoc',
    shortName: 'Đông Chu Liệt Quốc (Phùng Mộng Long)',
    title: 'Đông Chu Liệt Quốc — Bức Tranh Toàn Cảnh 550 Năm Xuân Thu Chiến Quốc',
    originalTitle: '東周列國志 (Chronicles of the Eastern Zhou Kingdoms — 108 Hồi)',
    author: 'Phùng Mộng Long & Sái Nguyên Phóng chỉnh lý',
    authorLifespan: '1574 – 1646',
    countryOrCivilization: 'Trung Hoa (Bối cảnh 770 – 221 TCN)',
    countryIso: 'CHN',
    flagCode: 'qin-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Đại Tiểu thuyết Lịch sử Chương hồi',
    publishedPeriod: 'Cuối Minh – Giữa Thanh (~1752)',
    yearNumeric: 1640,
    chapterCountDisplay: 'Hồi 1–5 Tiếng Việt + Trọn bộ 108 Hồi Nguyên tác',
    fullTextLanguageBadge: 'Hồi 1–5 Tiếng Việt Nạp Sẵn + 108 Hồi Wikisource',
    isFullVietnamesePreseeded: false,
    dataSources: [
      'Wikisource Tiếng Việt (Hồi 1–5 bản dịch Việt ngữ)',
      'Wikisource Cổ Điển (Trọn bộ 108 Hồi Đông Chu Liệt Quốc Chí)',
    ],
    coverUrl: '/images/literature/dong-chu-liet-quoc.jpg',
    coverCaption: 'Cỗ chiến xa đồng thời Xuân Thu – Chiến Quốc tượng trưng cho 550 năm chư hầu tranh bá trong Đông Chu Liệt Quốc.',
    historicalContext:
      'Bám sát chính sử Tả Truyện, Quốc Ngữ, Chiến Quốc Sách và Sử Ký Tư Mã Thiên (có tỷ lệ sát sử thật tới hơn 90% — cao hơn cả Tam Quốc Diễn Nghĩa!), bao quát hơn 5 thế kỷ từ lúc Chu U Vương đốt lửa Phong Hỏa Đài lừa chư hầu đến khi Tần Thủy Hoàng thống nhất sáu nước.',
    plotAndThemesSummary:
      'Tái hiện sự nổi lên của Ngũ Bá thời Xuân Thu (Tề Hoàn Công – Quản Trọng, Tấn Văn Công, Sở Trang Vương, Ngô Vương Phù Sai – Tôn Vũ, Việt Vương Câu Tiễn nằm gai nếm mật – Tây Thi) và cuộc cạnh tranh khốc liệt của Chiến Quốc Thất Hùng (Biến pháp Thương Ưởng, Tô Tần hợp tung, Trương Nghi liên hoành, Tôn Tẫn – Bàng Quyên, Bạch Khởi trận Trường Bình, Kinh Kha hành thích Tần Vương).',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Nguồn cội của hàng trăm điển tích, thành ngữ quen thuộc trong tiếng Việt (nằm gai nếm mật, hoàn bích quy Triệu,负 kinh thỉnh tội, vây Ngụy cứu Triệu, chỉ hươu bảo ngựa).',
    literaryAndHistoricalImpact:
      'Tác phẩm nhập môn không thể thiếu để hiểu toàn bộ lịch sử tư tưởng Bách gia chư tử và nghệ thuật ngoại giao – quân sự cổ đại Đông Á.',
    relatedWarIds: ['wu-yue-spring-autumn', 'qin-unification-wars'],
    relatedCommanderIds: ['sun-tzu-sun-wu', 'qin-shi-huang', 'bai-qi'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        ...Array.from({ length: 5 }, (_, i) => ({
          page: `Đông Chu liệt quốc/Hồi ${i + 1}`,
          title: `Hồi ${i + 1} (Bản dịch Tiếng Việt)`,
          lang: 'vi' as const,
        })),
        ...Array.from({ length: 103 }, (_, i) => ({
          page: `東周列國志/第${pad3(i + 6)}回`,
          title: `Hồi ${i + 6} (Nguyên bản Đông Chu Liệt Quốc Chí)`,
          lang: 'zh' as const,
        })),
      ],
    },
  },
  {
    id: 'su-ky-tu-ma-thien',
    shortName: 'Sử Ký Tư Mã Thiên — Bản Dịch Tiếng Việt',
    title: 'Sử Ký Tư Mã Thiên — Kiệt Tác Sử Học Kiêm Văn Học Liệt Truyện Vĩ Đại Phương Đông',
    originalTitle: '史記 (Shiji — Thái Sử Công Thư)',
    author: 'Thái sử lệnh Tư Mã Thiên',
    authorLifespan: '~145 – 86 TCN (Triều Tây Hán — Hán Vũ Đế)',
    countryOrCivilization: 'Trung Hoa Cổ đại (Nhà Tây Hán)',
    countryIso: 'CHN',
    flagCode: 'western-han',
    eraId: 'classical',
    regionGroup: 'east-south-asia',
    genre: 'Kỷ truyện Sử học & Văn xuôi Tự sự Cổ điển',
    publishedPeriod: '~91 TCN',
    yearNumeric: -91,
    chapterCountDisplay: 'Tuyển tập 55 Thiên Bản kỷ – Thế gia – Liệt truyện Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (55 Thiên Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt (55 Thiên dịch Việt ngữ)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/su-ky-tu-ma-thien.jpg',
    coverCaption: 'Trúc giản và ấn bản cổ Sử Ký của Tư Mã Thiên — tác phẩm được Lỗ Tấn tôn vinh là "Tuyệt xướng của sử gia, Ly Tao không vần".',
    historicalContext:
      'Tư Mã Thiên chịu nhục hình cung hình oan nghiệt vì dám nói lời công đạo bênh vực tướng Lý Lăng trước Hán Vũ Đế, nhưng ông nén nhục sống tiếp để hoàn thành 130 thiên Sử Ký chép trọn 3.000 năm từ Hoàng Đế tới Hán Vũ Đế.',
    plotAndThemesSummary:
      'Không chỉ chép vua chúa (Bản kỷ) mà lần đầu tiên đặt con người cá nhân làm trung tâm lịch sử qua các thiên Thế gia và Liệt truyện bất hủ: Hạng Vũ bản kỷ (bi kịch anh hùng cái thế bên sông Ô Giang), Cao Tổ bản kỷ, Hoài Âm Hầu Hàn Tín liệt truyện, Tôn Tử Ngô Khởi liệt truyện, Thích khách liệt truyện (Kinh Kha)...',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngòi bút khắc họa nhân vật lịch sử sống động, kịch tính và bất khuất trước quyền lực đế vương — được Lỗ Tấn gọi là "Sử gia chi tuyệt xướng, vô vận chi Ly Tao" (Tiếng hát tuyệt đỉnh của nhà sử học, khúc Ly Tao không vần).',
    literaryAndHistoricalImpact:
      'Khai sinh thể loại chính sử Kỷ truyện cho toàn bộ Nhị thập tứ sử Trung Hoa và ảnh hưởng trực tiếp tới Đại Việt Sử Ký Toàn Thư của Ngô Sĩ Liên.',
    relatedWarIds: ['chu-han-contention', 'han-xiongnu-war'],
    relatedCommanderIds: ['han-xin', 'qin-shi-huang'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        'Lược truyện Tư Mã Thiên',
        'I-1', 'I-2', 'II-1', 'II-2', 'III-1', 'III-2', 'IV-1', 'IV-2',
        'V-1', 'V-2', 'VI-1', 'VI-2', 'VII', 'VIII-1', 'VIII-2', 'IX',
        'X-1', 'X-2', 'XI', 'XII-1', 'XII-2', 'XII-3', 'XIII', 'XIV-1', 'XIV-2',
        'XV-1', 'XV-2', 'XVI-1', 'XVI-2', 'XVII-1', 'XVII-2', 'XVIII-1', 'XVIII-2',
        'XIX-1', 'XIX-2', 'XX-1', 'XX-2', 'XXI-1', 'XXI-2', 'XXII-1', 'XXII-2',
        'XXIII-1', 'XXIII-2', 'XXIV-1', 'XXIV-2', 'XL', 'XLI', 'XLII', 'XLIII',
        'XLIV', 'XLV', 'XLVI', 'XLVII', 'XLVIII', 'XLIX',
      ].map((p) => ({
        page: `Sử ký Tư Mã Thiên/${p}`,
        title: `Thiên ${p} — Sử Ký Tư Mã Thiên (Tiếng Việt)`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'tuyen-tap-lo-tan',
    shortName: 'Tuyển Tập Lỗ Tấn — AQ Chính Truyện, Thuốc (Bản Tiếng Việt)',
    title: 'Tuyển Tập Tiểu Thuyết Lỗ Tấn (AQ Chính Truyện • Nhật Ký Người Điên • Thuốc • Cố Hương)',
    originalTitle: '吶喊 • 彷徨 (Gào Thét & Bâng Khuâng — Bản dịch Tiếng Việt)',
    author: 'Đại văn hào Lỗ Tấn (Chu Thụ Nhân)',
    authorLifespan: '1881 – 1936',
    countryOrCivilization: 'Trung Quốc Cận – Hiện đại',
    countryIso: 'CHN',
    flagCode: 'republic-china',
    eraId: 'twentieth-century',
    regionGroup: 'east-south-asia',
    genre: 'Truyện ngắn & Truyện vừa Hiện đại Phê phán Quốc dân tính',
    publishedPeriod: '1918 – 1926',
    yearNumeric: 1921,
    chapterCountDisplay: 'Trọn bộ 24 Truyện & Chương Tiếng Việt (Wikisource)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (24 Chương Wikisource)',
    isFullVietnamesePreseeded: false,
    dataSources: ['Wikisource Tiếng Việt (Trọn bộ Tuyển tập Lỗ Tấn dịch Việt ngữ)', 'Cơ sở dữ liệu PostgreSQL world_history'],
    coverUrl: '/images/literature/tuyen-tap-lo-tan.jpg',
    coverCaption: 'Chân dung nhà văn Lỗ Tấn (1930) — người từ bỏ nghề y để dùng văn chương chữa trị căn bệnh tinh thần của dân tộc.',
    historicalContext:
      'Đang du học y khoa tại Nhật Bản, khi thấy cảnh người dân vô cảm đứng xem quân ngoại bang hành hình đồng bào mình, Lỗ Tấn nhận ra chữa thể xác không cấp bách bằng thức tỉnh tinh thần dân tộc trong buổi giao thời Phong trào Ngũ Tứ (1919).',
    plotAndThemesSummary:
      'Tập hợp trọn vẹn những thiên truyện chấn động mở màn nền văn học Bạch thoại hiện đại: "Nhật ký người điên" (lên án lễ giáo phong kiến ăn thịt người), "AQ chính truyện" (9 chương mổ xẻ căn bệnh "phép thắng lợi tinh thần" tự lừa dối bản thân), "Thuốc" (chiếc bánh bao tẩm máu người cách mạng Hạ Du), "Khổng Ất Kỷ", "Làng quê (Cố hương)" và "Chúc phước".',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngòi bút châm biếm lạnh lùng như dao giải phẫu đi kèm lòng thương xót sâu thẳm và hình ảnh triết lý bất hủ về "con đường trên mặt đất vốn làm gì có đường, người ta đi mãi thì thành đường thôi".',
    literaryAndHistoricalImpact:
      'Cha đẻ của văn học hiện đại Trung Quốc; tác phẩm của ông có ảnh hưởng sâu sắc tới Nam Cao và các nhà văn hiện thực Việt Nam cũng như Chủ tịch Hồ Chí Minh (người rất yêu thích đọc Lỗ Tấn).',
    relatedWarIds: ['first-opium-war', 'taiping-rebellion'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        ['Nhật ký người điên', 'Nhật Ký Người Điên'],
        ['Thuốc', 'Thuốc'],
        ['Khổng ất Kỷ', 'Khổng Ất Kỷ'],
        ['A Q. chính truyện/Chương 1', 'AQ Chính Truyện — Chương 1: Tựa'],
        ['A Q. chính truyện/Chương 2', 'AQ Chính Truyện — Chương 2: Thắng lợi tinh thần'],
        ['A Q. chính truyện/Chương 3', 'AQ Chính Truyện — Chương 3: Tiếp tục thắng lợi'],
        ['A Q. chính truyện/Chương 4', 'AQ Chính Truyện — Chương 4: Bi kịch yêu đương'],
        ['A Q. chính truyện/Chương 5', 'AQ Chính Truyện — Chương 5: Vấn đề sinh kế'],
        ['A Q. chính truyện/Chương 6', 'AQ Chính Truyện — Chương 6: Từ trung hưng đến mạt lộ'],
        ['A Q. chính truyện/Chương 7', 'AQ Chính Truyện — Chương 7: Cách mạng'],
        ['A Q. chính truyện/Chương 8', 'AQ Chính Truyện — Chương 8: Không cho cách mạng'],
        ['A Q. chính truyện/Chương 9', 'AQ Chính Truyện — Chương 9: Đại đoàn viên'],
        ['Làng quê', 'Làng Quê (Cố Hương)'],
        ['Chúc phước', 'Chúc Phước'],
        ['Một việc nhỏ', 'Một Việc Nhỏ'],
        ['Sóng gió', 'Sóng Gió'],
        ['Ngày mai', 'Ngày Mai'],
        ['Chuyện cái đầu tóc', 'Chuyện Cái Đầu Tóc'],
        ['Xã hí', 'Xã Hí'],
        ['Trên lầu tiệm rượu', 'Trên Lầu Tiệm Rượu'],
        ['Cái gia đình có hạnh phúc', 'Cái Gia Đình Có Hạnh Phúc'],
        ['Người cô độc', 'Người Cô Độc'],
        ['Ối tình ôi', 'Ối Tình Ôi (Thương Thệ)'],
        ['Tấn kịch vui về con vịt', 'Tấn Kịch Vui Về Con Vịt'],
      ].map(([sub, label]) => ({
        page: `Tuyển tập tiểu thuyết Lỗ Tấn/${sub}`,
        title: label,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'truyen-genji',
    shortName: 'Truyện Genji — Genji Monogatari (Murasaki Shikibu)',
    title: 'Truyện Hoàng Tử Genji (Genji Monogatari) — Cuốn Tiểu Thuyết Đầu Tiên Trong Lịch Sử Nhân Loại',
    originalTitle: '源氏物語 (The Tale of Genji)',
    author: 'Nữ văn sĩ cung đình Murasaki Shikibu',
    authorLifespan: '~973 – ~1014 (Thời kỳ Heian Nhật Bản)',
    countryOrCivilization: 'Nhật Bản (Kinh đô Heian-kyō / Kyoto)',
    countryIso: 'JPN',
    flagCode: 'japan-modern',
    eraId: 'medieval',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Tâm lý Cung đình Cổ điển',
    publishedPeriod: '~1008 SCN (Ra đời trước tiểu thuyết châu Âu 600 năm!)',
    yearNumeric: 1008,
    chapterCountDisplay: 'Bản dịch Arthur Waley (9 Chương Quyển I Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Bản dịch Arthur Waley (Wikisource)',
    dataSources: [
      'Wikisource Quốc Tế (Arthur Waley Classic Translation)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/truyen-genji.jpg',
    coverCaption: 'Tranh cuộn cung đình trường phái Tosa Mitsuoki thế kỷ 17 minh họa cảnh thưởng hoa và âm nhạc trong Truyện Genji.',
    historicalContext:
      'Viết cách đây hơn 1.000 năm bởi một nữ quan thị tùng Hoàng hậu Akiko giữa thời kỳ hoàng kim văn hóa quý tộc Heian tại Kyoto — khi phụ nữ Nhật Bản dùng chữ mềm Hiragana tạo nên đỉnh cao văn chương tinh tế bậc nhất trung đại.',
    plotAndThemesSummary:
      'Trải dài qua 4 triều Thiên hoàng với gần 800 bài thơ Waka: khắc họa cuộc đời hào hoa nhưng thấm đẫm nỗi buồn vô thường của Hoàng tử Hikaru Genji ("Genji Rạng Rỡ" — con thứ của Thiên hoàng bị giáng làm thần dân họ Minamoto), những mối tình sâu sắc với Fujitsubo, nàng Murasaki, Aoi và thế hệ hậu duệ Kaoru tại Uji.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Định hình mỹ cảm cốt lõi của tâm hồn Nhật Bản "Mono no aware" (Bi cảm trước vẻ đẹp mong manh chóng tàn của hoa anh đào, sương thu và kiếp người), phân tích tâm lý nội tâm tinh vi trước tiểu thuyết phương Tây hơn nửa thiên niên kỷ.',
    literaryAndHistoricalImpact:
      'Được UNESCO và giới văn học thế giới công nhận là cuốn tiểu thuyết tâm lý trường thiên đầu tiên của nhân loại; niềm tự hào tối cao khi Yasunari Kawabata nhận giải Nobel Văn học năm 1968.',
    relatedWarIds: ['sengoku-jidai-sekigahara'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'en',
      pages: Array.from({ length: 9 }, (_, i) => ({
        page: `The Tale of Genji (Waley)/Chapter ${i + 1}`,
        title: `Chapter ${i + 1} — The Tale of Genji (Arthur Waley)`,
        lang: 'en' as const,
      })),
    },
  },
  {
    id: 'mahabharata-bhagavad-gita',
    shortName: 'Sử Thi Mahabharata & Chí Tôn Ca (Bhagavad Gita)',
    title: 'Sử Thi Mahabharata & Chí Tôn Ca (Bhagavad Gita) — Đại Sử Thi Dài Nhất Của Nhân Loại',
    originalTitle: 'महाभारतम् • भगवद्गीता (The Song Celestial — Bhagavad Gita)',
    author: 'Đại hiền triết Vyasa',
    authorLifespan: 'Thế kỷ 4 TCN – Thế kỷ 4 SCN',
    countryOrCivilization: 'Ấn Độ Cổ đại',
    countryIso: 'IND',
    flagCode: 'maurya-empire',
    eraId: 'classical',
    regionGroup: 'east-south-asia',
    genre: 'Đại Sử thi Triết học – Tôn giáo – Chiến tranh',
    publishedPeriod: '~400 TCN – 200 SCN',
    yearNumeric: -350,
    chapterCountDisplay: 'Trọn bộ 18 Chương Chí Tôn Ca Bhagavad Gita (Gutenberg #2388)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 18 Chương (Project Gutenberg #2388)',
    dataSources: [
      'Project Gutenberg (#2388 — Sir Edwin Arnold Complete Verse Edition)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/mahabharata-bhagavad-gita.jpg',
    coverCaption: 'Tranh hội họa cổ Ấn Độ khắc họa Thần Krishna cầm cương chiến xa giảng giải Chí Tôn Ca cho dũng tướng Arjuna trước trận đại chiến Kurukshetra.',
    historicalContext:
      'Mahabharata gồm hơn 100.000 cặp câu thơ đôi (dài gấp 7 lần cả Iliad và Odyssey cộng lại!), kết tinh toàn bộ lịch sử, luật pháp, vũ trụ quan Ấn Độ cổ đại; mà trái tim rực sáng nhất của nó chính là 18 chương đối thoại Bhagavad Gita ngay giữa hai đại quân sắp khai chiến.',
    plotAndThemesSummary:
      'Trên cánh đồng Kurukshetra trước giờ khai màn cuộc đại chiến 18 ngày giữa hai nhánh hoàng tộc anh em Pandava và Kaurava, cung thủ vô địch Arjuna buông cung rơi lệ vì không nỡ bắn vào thầy học, ông chú và anh em họ bên kia chiến tuyến. Vị đánh xe cho chàng là Đấng Tối cao Krishna đã giảng giải 18 chương Chí Tôn Ca về bổn phận chính pháp (Dharma), hành động vị tha không màng tư lợi (Karma Yoga) và bản chất bất diệt của linh hồn.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Sự hòa quyện độc nhất giữa bối cảnh chiến trường vạn cỗ chiến xa khốc liệt với cuộc đối thoại siêu hình sâu thẳm nhất của triết học phương Đông về bổn phận con người trước hành động.',
    literaryAndHistoricalImpact:
      'Cuốn sách gối đầu giường của Mahatma Gandhi, Henry David Thoreau, Hermann Hesse, Aldous Huxley và nhà vật lý hạt nhân Robert Oppenheimer.',
    relatedWarIds: ['kalinga-war-ashoka'],
    relatedCommanderIds: ['cmd-w2-ashoka-dai-de'],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 2388,
    },
  },
  {
    id: 'nghin-le-mot-dem',
    shortName: 'Nghìn Lẻ Một Đêm (Thế Giới Ả Rập – Ba Tư)',
    title: 'Nghìn Lẻ Một Đêm (Alf Layla wa-Layla) — Sức Mạnh Cứu Mạng Của Nghệ Thuật Kể Chuyện',
    originalTitle: 'ألف ليلة وليلة (One Thousand and One Nights)',
    author: 'Kho tàng Văn học Dân gian & Học giả Ba Tư – Ả Rập – Ấn Độ – Ai Cập',
    authorLifespan: 'Kết tinh Thế kỷ 8 – Thế kỷ 14 (Thời Hoàng kim Baghdad & Cairo)',
    countryOrCivilization: 'Thế giới Ả Rập – Ba Tư (Khalip Harun al-Rashid tại Baghdad)',
    countryIso: 'IRQ',
    flagCode: 'abbasid',
    eraId: 'medieval',
    regionGroup: 'east-south-asia',
    genre: 'Hợp tuyển Truyện lồng trong truyện Kỳ ảo & Phiêu lưu',
    publishedPeriod: 'Thế kỷ 9 – 14',
    yearNumeric: 950,
    chapterCountDisplay: 'Tuyển tập Toàn văn Nghìn Lẻ Một Đêm (Project Gutenberg #34206)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn (Project Gutenberg #34206)',
    dataSources: [
      'Project Gutenberg (#34206 — Andrew Lang Classic Edition)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/nghin-le-mot-dem.jpg',
    coverCaption: 'Tranh sơn dầu phương Đông khắc họa nàng Scheherazade thông tuệ kể chuyện thâu đêm hóa giải lòng thù hận của Quốc vương Shahryar.',
    historicalContext:
      'Phản chiếu bức tranh giao thương rực rỡ của Thời đại Hoàng kim Hồi giáo dọc Con đường Tơ lụa từ kinh thành Baghdad thời Khalip Abbasid Harun al-Rashid tới Basra, Damascus, Cairo và các hải trình Ấn Độ Dương.',
    plotAndThemesSummary:
      'Để ngăn chặn Quốc vương Shahryar vì hận thù bị phản bội mà mỗi đêm cưới một thiếu nữ rồi xử tử lúc bình minh, nàng Scheherazade thông tuệ tự nguyện vào cung và mỗi đêm kể một câu chuyện ly kỳ nhưng luôn dừng lại đúng chỗ gay cấn nhất khi gà gáy sáng: từ Thủy thủ Sinbad 7 lần vượt biển, Aladdin và cây đèn thần, Ali Baba và 40 tên cướp tới những chuyến vi hành đêm tại Baghdad — suốt 1.001 đêm cho tới khi nhà vua hoàn toàn cảm hóa.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Đỉnh cao của kỹ thuật "truyện lồng trong truyện" (Frame Story) và thông điệp nhân văn bất diệt: văn chương và trí tuệ có sức mạnh cảm hóa bạo lực, cứu rỗi sự sống.',
    literaryAndHistoricalImpact:
      'Truyền cảm hứng vô tận cho Voltaire, Goethe, Pushkin, Jorge Luis Borges, nhạc giao hưởng Rimsky-Korsakov (Scheherazade) và điện ảnh hiện đại toàn cầu.',
    relatedWarIds: ['early-muslim-conquests', 'mongol-conquests'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 34206,
    },
  },
];

const ALL_UNORDERED_WORKS: LiteraryWorkRecord[] = [
  ...BASE_WORLD_LITERATURE,
  ...EXTRA_WORLD_LITERATURE,
  ...EXTRA_WORLD_LITERATURE_WAVE2,
  ...EXTRA_WORLD_LITERATURE_WAVE3,
];

const REGION_ORDER: LiteratureRegionGroup[] = [
  'vietnam',
  'east-south-asia',
  'classical-renaissance-europe',
  'modern-eurasia-americas',
];

export const WORLD_LITERATURE_WORKS: LiteraryWorkRecord[] = REGION_ORDER.flatMap(
  (grp) => ALL_UNORDERED_WORKS.filter((w) => w.regionGroup === grp)
);

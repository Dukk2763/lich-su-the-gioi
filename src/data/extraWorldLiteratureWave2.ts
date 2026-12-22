import type { LiteraryWorkRecord } from './worldLiterature';

const pad2 = (n: number) => String(n).padStart(2, '0');
const pad3 = (n: number) => String(n).padStart(3, '0');

function toChineseNumeral(n: number): string {
  const digits = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (n <= 9) return digits[n];
  if (n === 10) return '十';
  if (n < 20) return `十${digits[n % 10]}`;
  const tens = Math.floor(n / 10);
  const rem = n % 10;
  return `${digits[tens]}十${digits[rem]}`;
}

function toRoman90ForVuTrung(n: number): string {
  if (n === 49) return 'IL'; // Exact title used on vi.wikisource.org for Chương 49
  const vals: [number, string][] = [
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [v, sym] of vals) {
    while (rem >= v) {
      out += sym;
      rem -= v;
    }
  }
  return out;
}

const VIET_HOI_WORDS_28 = [
  'nhứt',
  'hai',
  'ba',
  'tư',
  'năm',
  'sáu',
  'bảy',
  'tám',
  'chín',
  'mười',
  'mười một',
  'mười hai',
  'mười ba',
  'mười bốn',
  'mười lăm',
  'mười sáu',
  'mười bảy',
  'mười tám',
  'mười chín',
  'hai mươi',
  'hai mươi mốt',
  'hai mươi hai',
  'hai mươi ba',
  'hai mươi bốn',
  'hai mươi lăm',
  'hai mươi sáu',
  'hai mươi bảy',
  'hai mươi tám',
];

export const EXTRA_WORLD_LITERATURE_WAVE2: LiteraryWorkRecord[] = [
  // ======================== BỔ SUNG ĐỢT 2 — VIỆT NAM (+10 TÁC PHẨM TOÀN VĂN TIẾNG VIỆT -> TỔNG 20) ========================
  {
    id: 'cung-oan-ngam-khuc',
    shortName: 'Cung Oán Ngâm Khúc (Ôn Như Hầu Nguyễn Gia Thiều)',
    title: 'Cung Oán Ngâm Khúc — Tuyệt Tác Song Thất Lục Bát Về Thân Phận Hồng Nhan Chốn Cung Vàng',
    originalTitle: '宮怨吟曲 (356 câu thơ Song thất lục bát Quốc âm)',
    author: 'Ôn Như Hầu Nguyễn Gia Thiều',
    authorLifespan: '1741 – 1798 (Thời Lê Trung Hưng – Chúa Trịnh)',
    countryOrCivilization: 'Đại Việt (Thời Lê – Trịnh)',
    countryIso: 'VNM',
    flagCode: 'le-trinh-dang-ngoai',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Ngâm khúc Song thất lục bát Cổ điển',
    publishedPeriod: 'Cuối thế kỷ 18 (~1780)',
    yearNumeric: 1780,
    chapterCountDisplay: 'Trọn bộ Toàn văn 356 câu thơ (1 Mục liền mạch)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (Nạp sẵn PostgreSQL)',
    isFullVietnamesePreseeded: true,
    dataSources: [
      'Cơ sở dữ liệu PostgreSQL world_history (Nạp sẵn 100%)',
      'Wikisource Tiếng Việt',
    ],
    coverUrl: '/images/literature/cung-oan-ngam-khuc.jpg',
    coverCaption: 'Kiến trúc cung điện cổ Việt Nam và trăng khuya thâm cung — không gian nghệ thuật của Cung Oán Ngâm Khúc.',
    historicalContext:
      'Ra đời giữa giai đoạn khủng hoảng trầm trọng của phủ Chúa Trịnh cuối thế kỷ 18; tác giả xuất thân dòng dõi quý tộc sát cạnh phủ Chúa nên thấu hiểu tận cùng vẻ hào nhoáng lẫn nỗi cô độc sau bức tường cung cấm.',
    plotAndThemesSummary:
      'Lời độc thoại nội tâm khắc khoải của một người cung nữ tài sắc vẹn toàn từng được bậc quân vương sủng ái nồng nàn, nhưng sớm bị ruồng bỏ lạnh lùng giữa lầu son gác tía, từ đó suy ngẫm sâu sắc về lẽ vô thường của vinh hoa phú quý và khát vọng hạnh phúc đời thường tự do.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngôn ngữ Quốc âm điêu luyện kết hợp điển cố bác học với nhạc điệu trầm bổng réo rắt của thể thơ song thất lục bát, sánh ngang Chinh Phụ Ngâm làm thành song bích ngâm khúc Việt Nam.',
    literaryAndHistoricalImpact:
      'Mở đường trực tiếp cho chủ nghĩa nhân đạo và nghệ thuật miêu tả tâm lý cá nhân trong Truyện Kiều của Nguyễn Du.',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        {
          page: 'Cung oán ngâm khúc (bản phổ biến)',
          title: 'Toàn văn Cung Oán Ngâm Khúc (356 câu)',
          lang: 'vi',
        },
      ],
    },
  },
  {
    id: 'bich-cau-ky-ngo',
    shortName: 'Bích Câu Kỳ Ngộ — Tú Uyên & Giáng Kiều (Vũ Quốc Trân)',
    title: 'Bích Câu Kỳ Ngộ — Huyền Thoại Tình Duyên Chàng Tú Uyên & Tiên Nữ Giáng Kiều Đất Thăng Long',
    originalTitle: '碧溝奇遇 (678 câu thơ lục bát Quốc âm)',
    author: 'Vũ Quốc Trân (tương truyền chỉnh lý đầu thế kỷ 19)',
    authorLifespan: 'Thế kỷ 19',
    countryOrCivilization: 'Đại Việt / Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Truyện thơ Nôm Lục bát Kỳ ảo Thăng Long',
    publishedPeriod: 'Đầu thế kỷ 19',
    yearNumeric: 1815,
    chapterCountDisplay: 'Trọn bộ 4 Phần (678 câu thơ lục bát)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (Nạp sẵn PostgreSQL)',
    isFullVietnamesePreseeded: true,
    dataSources: [
      'Cơ sở dữ liệu PostgreSQL world_history (Nạp sẵn 100%)',
      'Wikisource Tiếng Việt',
    ],
    coverUrl: '/images/literature/bich-cau-ky-ngo.jpg',
    coverCaption: 'Văn Miếu – Quốc Tử Giám và danh thắng Bích Câu Đạo Quán tại kinh thành Thăng Long — bối cảnh của câu chuyện kỳ ngộ.',
    historicalContext:
      'Chuyển thể bằng thơ lục bát Nôm từ truyền thuyết dân gian nổi tiếng vùng hồ Bích Câu, phường Bích Câu (nay thuộc quận Đống Đa, Hà Nội) gắn với di tích Bích Câu Đạo Quán thời Lê Thánh Tông.',
    plotAndThemesSummary:
      'Chàng thư sinh nghèo Trần Tú Uyên đi hội chùa Ngọc Hồ nhặt được chiếc lá đỏ đề thơ, rồi mua bức tranh tố nữ treo tại thư phòng ngày ngày đối ẩm tâm tình. Cảm tấm chân tình, tiên nữ Giáng Kiều từ trong tranh bước ra kết duyên vợ chồng, trải qua thử thách lầm lỗi và hối cải để cuối cùng tái hợp viên mãn.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Không gian kinh thành Thăng Long hiện lên thơ mộng với cầu Đông, sông Tô Lịch, hồ Bích Câu hòa quyện chất lãng mạn thần tiên với đạo lý giữ gìn hạnh phúc gia đình.',
    literaryAndHistoricalImpact:
      'Một trong những truyện thơ Nôm được nhân dân Thăng Long – Hà Nội yêu thích truyền tụng rộng rãi nhất suốt hai thế kỷ.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: ['I', 'II', 'III', 'IV'].map((p) => ({
        page: `Bích Câu kỳ ngộ/${p}`,
        title: `Phần ${p} — Bích Câu Kỳ Ngộ`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'hoa-tien-truyen',
    shortName: 'Hoa Tiên Truyện (Nguyễn Huy Tự & Nguyễn Thiện)',
    title: 'Hoa Tiên Truyện — Mối Tình Thề Nguyền Trên Tờ Giấy Hoa Tiên',
    originalTitle: '花箋傳 (1.860 câu thơ lục bát Quốc âm)',
    author: 'Nguyễn Huy Tự (khởi thảo) & Nguyễn Thiện (nhuận sắc)',
    authorLifespan: '1743 – 1790 (Nguyễn Huy Tự)',
    countryOrCivilization: 'Đại Việt (Thời Lê Trung Hưng)',
    countryIso: 'VNM',
    flagCode: 'le-trinh-dang-ngoai',
    eraId: 'early-modern',
    regionGroup: 'vietnam',
    genre: 'Truyện thơ Nôm Tài tử – Giai nhân',
    publishedPeriod: 'Cuối thế kỷ 18 (~1780)',
    yearNumeric: 1782,
    chapterCountDisplay: 'Trọn bộ 4 Phần (1.860 câu thơ lục bát)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (Nạp sẵn PostgreSQL)',
    isFullVietnamesePreseeded: true,
    dataSources: [
      'Cơ sở dữ liệu PostgreSQL world_history (Nạp sẵn 100%)',
      'Wikisource Tiếng Việt',
    ],
    coverUrl: '/images/literature/hoa-tien-truyen.jpg',
    coverCaption: 'Sách mộc bản chữ Nôm truyền thống Việt Nam — dòng truyện thơ Nôm bác học thế kỷ 18.',
    historicalContext:
      'Do danh sĩ dòng họ Nguyễn Huy Trường Lưu (Hà Tĩnh) sáng tác dựa theo ca bản Đệ bát tài tử Hoa Tiên ký, đánh dấu bước trưởng thành rực rỡ của dòng truyện Nôm bác học ngay trước Truyện Kiều.',
    plotAndThemesSummary:
      'Chàng thư sinh Lương Phương Châu gặp tiểu thư Dương Dao Tiên đang đánh cờ dưới bóng hoa, bèn viết lời thề nguyền trăm năm lên tờ giấy hoa tiên. Dù bị mệnh cha ép đính ước nơi khác và chàng Lương phải xông pha giải vây nơi biên ải sinh tử, cả hai vẫn một lòng son sắt chờ đến ngày đoàn tụ.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Bút pháp tả cảnh ngụ tình tinh tế, khắc họa tâm lý tình yêu tự chủ của tuổi trẻ vượt lên khuôn sáo lễ giáo phong kiến.',
    literaryAndHistoricalImpact:
      'Ảnh hưởng trực tiếp về thi pháp và ngôn từ lục bát tới đại thi hào Nguyễn Du (người có quan hệ thông gia mật thiết với dòng họ Nguyễn Huy).',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: ['I', 'II', 'III', 'IV'].map((p) => ({
        page: `Hoa tiên/${p}`,
        title: `Phần ${p} — Hoa Tiên Truyện`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'nhi-do-mai',
    shortName: 'Nhị Độ Mai — Hoa Mai Nở Hai Lần (Truyện Thơ Nôm)',
    title: 'Nhị Độ Mai — Khúc Ca Trung Hiếu Nghĩa Khí Khiến Hoa Mai Rụng Rồi Lại Nở',
    originalTitle: '二度梅 (2.820 câu thơ lục bát Quốc âm)',
    author: 'Khuyết danh (Danh sĩ Việt Nam cuối thế kỷ 18 – đầu thế kỷ 19)',
    authorLifespan: 'Thế kỷ 18 – 19',
    countryOrCivilization: 'Đại Việt / Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'industrial-19c',
    regionGroup: 'vietnam',
    genre: 'Truyện thơ Nôm Lục bát Trung hiếu – Tiết nghĩa',
    publishedPeriod: 'Đầu thế kỷ 19',
    yearNumeric: 1820,
    chapterCountDisplay: 'Trọn bộ 4 Phần (2.820 câu thơ lục bát)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (Nạp sẵn PostgreSQL)',
    isFullVietnamesePreseeded: true,
    dataSources: [
      'Cơ sở dữ liệu PostgreSQL world_history (Nạp sẵn 100%)',
      'Wikisource Tiếng Việt',
    ],
    coverUrl: '/images/literature/nhi-do-mai.jpg',
    coverCaption: 'Tranh hoa mai cổ điển phương Đông — biểu tượng khí tiết kiên trung vượt bão tuyết của Nhị Độ Mai.',
    historicalContext:
      'Được sáng tạo bằng thơ lục bát Việt Nam uyển chuyển, đề cao chí khí cương trực chống quyền thần tham nhũng và tình nghĩa thủy chung trong hoạn nạn.',
    plotAndThemesSummary:
      'Trung thần Mai Bá Cao bị gian thần Lư Kỷ hãm hại, con trai là Mai Lương Ngọc phải náu mình nơi vườn nhà họ Trần. Giữa đêm mưa bão làm rụng sạch hoa mai, lời cầu nguyện chí thành khiến cành mai bỗng nở rộ lần thứ hai. Vượt qua cảnh chia lìa cống Hồ sinh tử, Mai Lương Ngọc và Châu Bá Phù cùng đỗ cao, lật đổ gian thần, rửa sạch oan khuất.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Hình tượng hoa mai hai lần nở trở thành ẩn dụ kinh điển trong văn hóa Việt Nam cho sức sống quật cường của chính nghĩa sau cơn bĩ cực.',
    literaryAndHistoricalImpact:
      'Đi vào kho tàng thành ngữ, ca dao và sân khấu tuồng – chèo truyền thống khắp ba miền Bắc – Trung – Nam.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: ['I', 'II', 'III', 'IV'].map((p) => ({
        page: `Nhị độ mai/${p}`,
        title: `Phần ${p} — Nhị Độ Mai`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'vu-trung-tuy-but',
    shortName: 'Vũ Trung Tùy Bút — Viết Trong Ngày Mưa (Phạm Đình Hổ)',
    title: 'Vũ Trung Tùy Bút — Bách Khoa Ký Sự Đời Sống, Phong Tục & Nhân Vật Cuối Lê Đầu Nguyễn',
    originalTitle: '雨中隨筆 (90 Thiên tùy bút – truyện ký cổ điển)',
    author: 'Chiêu Hổ Phạm Đình Hổ (Đông Dã Tiều)',
    authorLifespan: '1768 – 1839',
    countryOrCivilization: 'Đại Việt / Đại Nam',
    countryIso: 'VNM',
    flagCode: 'nguyen-lords-dang-trong',
    eraId: 'industrial-19c',
    regionGroup: 'vietnam',
    genre: 'Tùy bút – Truyện ký Lịch sử & Văn hóa',
    publishedPeriod: 'Đầu thế kỷ 19 (~1807 – 1827)',
    yearNumeric: 1820,
    chapterCountDisplay: 'Trọn bộ 90 Chương Tiếng Việt (Wikisource)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (90 Chương)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 90 Chương dịch Việt ngữ)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/vu-trung-tuy-but.jpg',
    coverCaption: 'Khuê Văn Các tại Văn Miếu Hà Nội xây dựng đầu thế kỷ 19 — thời đại ra đời của Vũ Trung Tùy Bút.',
    historicalContext:
      'Ghi chép tự nhiên trong những ngày mưa ở kinh kỳ đầu thế kỷ 19 bởi một bậc túc nho từng chứng kiến tận mắt sự sụp đổ của triều Lê – Trịnh, bão táp Tây Sơn và buổi đầu triều Nguyễn.',
    plotAndThemesSummary:
      'Gồm 90 thiên bút ký và truyện kể ngắn đặc sắc về đủ mọi mặt văn hóa Việt Nam xưa: nghệ thuật uống trà, chơi lan, âm nhạc, chữ viết, lễ hội đền Gióng, tệ nạn trường thi cuối thời Lê – Trịnh, cùng các giai thoại danh nhân sống động từ Nguyễn Trãi, Đoàn Thị Điểm tới các hào kiệt đương thời.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Giọng văn điềm đạm, trung thực như ống kính lịch sử cận cảnh giúp hậu thế nhìn thấu nếp ăn ở, tâm tính và biến động xã hội Thăng Long cách đây hai trăm năm.',
    literaryAndHistoricalImpact:
      'Được giới sử học và văn học đánh giá là tập tùy bút cổ điển giá trị bậc nhất của kho tàng văn xuôi Việt Nam.',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 90 }, (_, i) => {
        const rom = toRoman90ForVuTrung(i + 1);
        return {
          page: `Vũ trung tùy bút/Chương ${rom}`,
          title: `Chương ${rom} (Thiên thứ ${i + 1}) — Vũ Trung Tùy Bút`,
          lang: 'vi' as const,
        };
      }),
    },
  },
  {
    id: 'nam-hai-di-nhan-liet-truyen',
    shortName: 'Nam Hải Dị Nhân Liệt Truyện (Phan Kế Bính)',
    title: 'Nam Hải Dị Nhân Liệt Truyện — 55 Thiên Truyện Danh Tướng, Hiền Thần & Kỳ Nhân Nước Việt',
    originalTitle: '南海異人列傳 (Quốc ngữ cổ điển — 1909)',
    author: 'Học giả Phan Kế Bính',
    authorLifespan: '1875 – 1921',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tập truyện Lịch sử – Giai thoại Danh nhân',
    publishedPeriod: '1909 (In lần đầu bằng chữ Quốc ngữ)',
    yearNumeric: 1909,
    chapterCountDisplay: 'Trọn bộ 55 Mục Truyện Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (55 Mục)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 55 Mục)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/nam-hai-di-nhan-liet-truyen.jpg',
    coverCaption: 'Tượng đài Quốc công Tiết chế Trần Hưng Đạo — một trong những bậc đại anh hùng được khắc họa trang trọng trong sách.',
    historicalContext:
      'Biên soạn năm 1909 bởi học giả Phan Kế Bính (chính là dịch giả bộ Tam Quốc Diễn Nghĩa kinh điển), nhằm phổ biến lịch sử hào hùng và khí phách tiền nhân nước Việt bằng văn xuôi chữ Quốc ngữ sáng rõ.',
    plotAndThemesSummary:
      'Tập hợp 55 truyện kể súc tích chia theo các nhóm: Các bậc Đại vương hiển hách (Trần Hưng Đạo, Lê Lợi, Lý Thường Kiệt), Các bậc Danh thần – Văn hào (Mạc Đĩnh Chi, Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn), Các bậc Mãnh tướng và những bậc Thần y – Kỳ tài nước Nam.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Văn phong Quốc ngữ buổi đầu thế kỷ 20 trong sáng, gãy gọn, giàu nhịp điệu kể chuyện hấp dẫn cho cả việc đọc lẫn nghe đọc truyện đêm khuya.',
    literaryAndHistoricalImpact:
      'Một trong những tác phẩm văn xuôi Quốc ngữ đầu tiên đặt nền móng cho thể loại truyện danh nhân lịch sử Việt Nam hiện đại.',
    relatedWarIds: ['dai-viet-mongol-wars', 'lam-son-uprising'],
    relatedCommanderIds: ['tran-hung-dao', 'ly-thuong-kiet', 'le-loi'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 55 }, (_, i) => ({
        page: `Nam Hải dị nhân liệt truyện/${i + 1}`,
        title: `Truyện thứ ${i + 1} — Nam Hải Dị Nhân Liệt Truyện`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'chua-tau-kim-quy',
    shortName: 'Chúa Tàu Kim Quy (Hồ Biểu Chánh)',
    title: 'Chúa Tàu Kim Quy — Tiểu Thuyết Phiêu Lưu Báo Ân Báo Oán Kinh Điển Nam Bộ',
    originalTitle: 'Chúa Tàu Kim Quy (2 Phần — 17 Chương)',
    author: 'Nhà văn Hồ Biểu Chánh',
    authorLifespan: '1885 – 1958',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Phiêu lưu – Nghĩa hiệp Nam Bộ',
    publishedPeriod: '1922',
    yearNumeric: 1922,
    chapterCountDisplay: 'Trọn bộ 17 Chương (2 Phần)',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (17 Chương)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 2 Phần)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/chua-tau-kim-quy.jpg',
    coverCaption: 'Bối cảnh thương cảng và sông nước Phương Nam đầu thế kỷ 20 trong tiểu thuyết Hồ Biểu Chánh.',
    historicalContext:
      'Sáng tác năm 1922 tại Nam Bộ; Hồ Biểu Chánh lấy cảm hứng từ cấu trúc Bá Tước Monte Cristo nhưng Việt hóa hoàn toàn từ bối cảnh Hà Tiên – Sài Gòn – đảo Phú Quốc cho tới tính cách nhân nghĩa của con người phương Nam.',
    plotAndThemesSummary:
      'Chàng thanh niên lương thiện Lê Thủ Nghĩa ở Hà Tiên bị kẻ ác vu oan tống giam ra ngục đảo Côn Lôn. Trong ngục tối, anh kết giao cùng vị lão nho người Hoa biết bí mật kho vàng trên đảo hoang, vượt biển thoát thân rồi trở về trong vai vị Chúa chiếc tàu Kim Quy giàu có để minh oan, cứu giúp người hiền và trừng trị kẻ gian tà.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngôn ngữ bình dân Nam Bộ mộc mạc mà cuốn hút lạ kỳ, cốt truyện ly kỳ gay cấn kết hợp trọn vẹn triết lý nhân quả và lòng vị tha truyền thống Việt Nam.',
    literaryAndHistoricalImpact:
      'Tác phẩm làm say mê hàng triệu độc giả miền Nam thập niên 1920–1950, mở ra thời kỳ hưng thịnh của tiểu thuyết Quốc ngữ đại chúng.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: [
        ...['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'].map(
          (r, i) => ({
            page: `Chúa tàu Kim Quy/Phần 1/Chương ${r}`,
            title: `Phần 1 • Chương ${r} (Chương ${i + 1})`,
            lang: 'vi' as const,
          })
        ),
        ...['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].map((r, i) => ({
          page: `Chúa tàu Kim Quy/Phần 2/Chương ${r}`,
          title: `Phần 2 • Chương ${r} (Chương ${i + 10})`,
          lang: 'vi' as const,
        })),
      ],
    },
  },
  {
    id: 'giot-mau-chung-tinh',
    shortName: 'Giọt Máu Chung Tình (Tân Dân Tử)',
    title: 'Giọt Máu Chung Tình — Tiểu Thuyết Lịch Sử Võ Hiệp Quốc Ngữ Tiên Phong Của Việt Nam',
    originalTitle: 'Giọt Máu Chung Tình (Trọn bộ 28 Hồi — 1926)',
    author: 'Nhà văn Tân Dân Tử (Nguyễn Hữu Danh)',
    authorLifespan: '1875 – 1955',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Lịch sử – Võ hiệp Chương hồi',
    publishedPeriod: '1926 (Sài Gòn)',
    yearNumeric: 1926,
    chapterCountDisplay: 'Trọn bộ 28 Hồi Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (28 Hồi)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 28 Hồi)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/giot-mau-chung-tinh.jpg',
    coverCaption: 'Vùng đất Gia Định – Đồng Nai thế kỷ 18, không gian nghĩa hiệp trong tiểu thuyết lịch sử của Tân Dân Tử.',
    historicalContext:
      'Xuất bản năm 1926 tại Sài Gòn, gây tiếng vang chấn động khắp cả nước khi lần đầu tiên xây dựng một bộ tiểu thuyết chương hồi võ hiệp – tình sử thuần Việt lấy bối cảnh xứ Đàng Trong cuối thế kỷ 18.',
    plotAndThemesSummary:
      'Xoay quanh mối tình chung thủy sắt son và đầy sóng gió giữa chàng hiệp sĩ văn võ song toàn Võ Đông Sơ và tiểu thư Bạch Thu Hà giữa thời loạn lạc binh đao: những trận giao tranh hào khí cùng khúc tuyệt mệnh bi tráng đã trở thành biểu tượng kinh điển trên sân khấu cải lương Việt Nam.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết hợp nhuần nhuyễn kết cấu chương hồi gay cấn với chất trữ tình bi tráng phương Nam, khai sinh cặp nhân vật Võ Đông Sơ – Bạch Thu Hà bất tử trong văn hóa đại chúng Việt.',
    literaryAndHistoricalImpact:
      'Được chuyển thể thành bài ca cổ và vở cải lương kinh điển "Giọt máu chung tình / Võ Đông Sơ – Bạch Thu Hà" sống mãi suốt gần một thế kỷ.',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: VIET_HOI_WORDS_28.map((w, idx) => ({
        page: `Giọt máu chung tình/Hồi thứ ${w}`,
        title: `Hồi thứ ${idx + 1} (Hồi thứ ${w}) — Giọt Máu Chung Tình`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'gia-long-tau-quoc',
    shortName: 'Gia Long Tẩu Quốc (Tân Dân Tử)',
    title: 'Gia Long Tẩu Quốc — Tiểu Thuyết Lịch Sử Chương Hồi Về Cuộc Phân Tranh Tây Sơn – Nguyễn Ánh',
    originalTitle: 'Gia Long Tẩu Quốc (Trọn bộ 27 Hồi — 1930)',
    author: 'Nhà văn Tân Dân Tử (Nguyễn Hữu Danh)',
    authorLifespan: '1875 – 1955',
    countryOrCivilization: 'Việt Nam',
    countryIso: 'VNM',
    flagCode: 'nguyen-lords-dang-trong',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Lịch sử Chương hồi',
    publishedPeriod: '1930',
    yearNumeric: 1930,
    chapterCountDisplay: 'Trọn bộ 27 Hồi Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (27 Hồi)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 27 Hồi)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/gia-long-tau-quoc.jpg',
    coverCaption: 'Hoàng thành Huế và dấu ấn lịch sử biến động dữ dội cuối thế kỷ 18 tại miền Nam Việt Nam.',
    historicalContext:
      'Tiếp nối thành công của dòng tiểu thuyết lịch sử Quốc ngữ đầu thế kỷ 20, Tân Dân Tử dựng lại bức tranh lịch sử Nam Bộ giai đoạn 1777–1788 với nhiều tư liệu dã sử và địa danh thực tế vùng sông Tiền, sông Hậu, Phú Quốc.',
    plotAndThemesSummary:
      'Khắc họa những năm tháng giao tranh quyết liệt giữa đại quân Tây Sơn thần tốc của Nguyễn Huệ và lực lượng Nguyễn Ánh cùng các tướng Võ Tánh, Châu Văn Tiếp trên khắp chiến trường Gia Định – Mỹ Tho – Rạch Gầm – Côn Đảo.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Lối trần thuật chương hồi giàu kịch tính, miêu tả sinh động địa hình sông rạch chằng chịt và phong vị văn hóa vùng đất Nam Kỳ lục tỉnh xưa.',
    literaryAndHistoricalImpact:
      'Tư liệu quý giá nghiên cứu sự hình thành dòng tiểu thuyết lịch sử Việt Nam hiện đại giai đoạn trước 1945.',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: ['quang-trung'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: VIET_HOI_WORDS_28.slice(0, 27).map((w, idx) => ({
        page: `Gia Long tẩu quốc/Hồi thứ ${w}`,
        title: `Hồi thứ ${idx + 1} (Hồi thứ ${w}) — Gia Long Tẩu Quốc`,
        lang: 'vi' as const,
      })),
    },
  },
  {
    id: 'song-mai-voi-thu-do',
    shortName: 'Sống Mãi Với Thủ Đô (Nguyễn Huy Tưởng)',
    title: 'Sống Mãi Với Thủ Đô — Bản Anh Hùng Ca Hà Nội Mùa Đông Toàn Quốc Kháng Chiến 1946',
    originalTitle: 'Sống Mãi Với Thủ Đô (Trọn bộ 24 Chương)',
    author: 'Nhà văn Nguyễn Huy Tưởng',
    authorLifespan: '1912 – 1960 (Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật)',
    countryOrCivilization: 'Việt Nam Dân chủ Cộng hòa',
    countryIso: 'VNM',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    regionGroup: 'vietnam',
    genre: 'Tiểu thuyết Sử thi Lịch sử Kháng chiến',
    publishedPeriod: '1960 – 1961',
    yearNumeric: 1961,
    chapterCountDisplay: 'Trọn bộ 24 Chương Tiếng Việt',
    fullTextLanguageBadge: 'Toàn văn 100% Tiếng Việt (24 Chương)',
    dataSources: [
      'Wikisource Tiếng Việt (Trọn bộ 24 Chương)',
      'Cơ sở dữ liệu PostgreSQL world_history',
    ],
    coverUrl: '/images/literature/song-mai-voi-thu-do.jpg',
    coverCaption: 'Bắc Bộ Phủ và phố phường Hà Nội trong những ngày đêm Toàn quốc kháng chiến tháng 12 năm 1946.',
    historicalContext:
      'Nguyễn Huy Tưởng trực tiếp sống và tham gia chiến đấu giữa lòng Liên khu I Hà Nội mùa đông năm 1946; ông dồn toàn bộ tâm huyết những năm cuối đời để hoàn thành cuốn tiểu thuyết sử thi về thời khắc lịch sử "Quyết tử để Tổ quốc quyết sinh".',
    plotAndThemesSummary:
      'Tái hiện bức tranh đa thanh của Hà Nội đêm 19/12/1946 khi đèn điện toàn thành phố vụt tắt mở màn tiếng súng kháng chiến: thầy giáo Trần Văn, cô Trinh, gia đình trí thức, thợ thuyền, nghệ sĩ, chú liên lạc nhỏ cùng sát cánh đục tường thông nhà, dựng chiến lũy giữ từng góc phố cổ Hàng Đào, Đồng Xuân.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Không thi vị hóa một chiều mà khắc họa chân thực mọi trăn trở, bỡ ngỡ rồi lớn lên mạnh mẽ của đủ mọi tầng lớp người Hà Nội trong lửa đạn bảo vệ độc lập.',
    literaryAndHistoricalImpact:
      'Đỉnh cao của tiểu thuyết lịch sử Việt Nam thế kỷ 20 viết về Thủ đô Hà Nội và cuộc Kháng chiến chống Pháp.',
    relatedWarIds: ['first-indochina-dien-bien-phu'],
    relatedCommanderIds: ['vo-nguyen-giap'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'vi',
      pages: Array.from({ length: 24 }, (_, i) => ({
        page: `Sống mãi với Thủ Đô/Chương ${i + 1}`,
        title: `Chương ${i + 1} — Sống Mãi Với Thủ Đô`,
        lang: 'vi' as const,
      })),
    },
  },

  // ======================== BỔ SUNG ĐỢT 2 — PHƯƠNG ĐÔNG & Á ĐÔNG (+10 TÁC PHẨM -> TỔNG 20) ========================
  {
    id: 'phong-than-dien-nghia',
    shortName: 'Phong Thần Diễn Nghĩa — Khương Tử Nha Phạt Trụ (100 Hồi)',
    title: 'Phong Thần Diễn Nghĩa — Đại Tiểu Thuyết Thần Thoại Chiến Tranh Thương – Chu (100 Hồi)',
    originalTitle: '封神演義 (Investiture of the Gods — 100 Hồi)',
    author: 'Hứa Trọng Lâm (cùng Lục Tây Tinh tương truyền biên soạn)',
    authorLifespan: '~1560 – 1630 (Triều Nhà Minh)',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Thương – Chu ~1046 TCN)',
    countryIso: 'CHN',
    flagCode: 'ming-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Chương hồi Thần ma – Quân sự Cổ đại',
    publishedPeriod: 'Cuối thế kỷ 16 (Thời Minh Vạn Lịch)',
    yearNumeric: 1595,
    chapterCountDisplay: 'Trọn bộ 100 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 100 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/phong-than-dien-nghia.jpg',
    coverCaption: 'Tranh bích họa và khắc gỗ cổ điển minh họa Khương Tử Nha cầm Bảng Phong Thần cùng Na Tra Tam Thái Tử.',
    historicalContext:
      'Lấy cốt lõi lịch sử là cuộc chiến lật đổ Trụ Vương nhà Thương của Chu Vũ Vương Cơ Phát và Thái công Khương Tử Nha (trận Mục Dã năm 1046 TCN), lồng ghép toàn bộ hệ thống thần thoại Đạo giáo – dân gian Á Đông.',
    plotAndThemesSummary:
      'Từ việc Trụ Vương mê đắm Đắc Kỷ bức hại trung thần Tỷ Can, Tây Bá Hầu Cơ Xương rước Khương Tử Nha bên bờ Vị Thủy làm Quân sư phát động đại quân phạt Trụ. Cuộc chiến quy tụ hai đại giáo Xiển Giáo – Triệt Giáo với Na Tra, Dương Tiễn (Nhị Lang Thần), Lôi Chấn Tử phá Cửu Khúc Hoàng Hà Trận, Thập Tuyệt Trận, Vạn Tiên Trận để lập nên đài Phong Thần.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Trí tưởng tượng kỳ vĩ bậc nhất văn học thần thoại phương Đông với hàng trăm pháp bảo, trận đồ biến hóa kỳ ảo song hành cùng tư tưởng "thuận lòng dân thì hưng, nghịch lòng dân thì vong".',
    literaryAndHistoricalImpact:
      'Cùng với Tây Du Ký tạo thành hai trụ cột lớn nhất của tiểu thuyết thần thoại Á Đông, ảnh hưởng sâu đậm đến tín ngưỡng dân gian, hội họa và điện ảnh hiện đại.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 100 }, (_, i) => ({
        page: `封神演義/卷${pad3(i + 1)}`,
        title: `Hồi thứ ${i + 1} (卷${pad3(i + 1)}) — Phong Thần Diễn Nghĩa`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'tuy-duong-dien-nghia',
    shortName: 'Tùy Đường Diễn Nghĩa — Anh Hùng Ngõa Cương & Lý Thế Dân (100 Hồi)',
    title: 'Tùy Đường Diễn Nghĩa — Bản Hùng Ca Hào Kiệt Tùy Mạt Đường Sơ (100 Hồi)',
    originalTitle: '隋唐演義 (Romance of Sui and Tang — 100 Hồi)',
    author: 'Trử Nhân Hoạch',
    authorLifespan: '1635 – ~1705 (Đầu triều Nhà Thanh)',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Nhà Tùy – Nhà Đường)',
    countryIso: 'CHN',
    flagCode: 'tang-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Lịch sử Chương hồi Anh hùng',
    publishedPeriod: '1675 ( Khang Hy thứ 14)',
    yearNumeric: 1675,
    chapterCountDisplay: 'Trọn bộ 100 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 100 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/tuy-duong-dien-nghia.jpg',
    coverCaption: 'Tranh chân dung Đường Thái Tông Lý Thế Dân và các mãnh tướng khai quốc Lăng Yên Các.',
    historicalContext:
      'Bao quát gần hai thế kỷ biến động từ khi Tùy Văn Đế thống nhất Nam Bắc triều, sự xa hoa bạo ngược của Tùy Dạng Đế, quần hùng trại Ngõa Cương tụ nghĩa, Đường Thái Tông mở thịnh thế Trinh Quán cho tới loạn An Sử thời Đường Huyền Tông.',
    plotAndThemesSummary:
      'Khắc họa dàn anh hùng hào kiệt lừng lẫy Tần Thúc Bảo (Tần Quỳnh), Trình Giảo Kim ba búa, Đơn Hùng Tín, La Thành, Úy Trì Cung kết nghĩa Giả Gia Lâu và trại Ngõa Cương, phò trợ Tần Vương Lý Thế Dân lập nên đế nghiệp Đại Đường; nửa sau mở rộng sang chuyện Đường Minh Hoàng – Dương Quý Phi.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết hợp nhuần nhuyễn khí phách võ hiệp nghĩa khí giang hồ ở nửa đầu với bút pháp cung đình trầm mặc sâu lắng ở nửa sau.',
    literaryAndHistoricalImpact:
      'Tác phẩm trung tâm của dòng tiểu thuyết Thuyết Đường, rất quen thuộc với độc giả Việt Nam qua các bản dịch đầu thế kỷ 20.',
    relatedWarIds: ['an-lushan-rebellion'],
    relatedCommanderIds: ['cmd-w2-duong-thai-tong-ly-the-dan'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 100 }, (_, i) => ({
        page: `隋唐演義/${pad3(i + 1)}`,
        title: `Hồi thứ ${i + 1} — Tùy Đường Diễn Nghĩa`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'thuyet-nhac-toan-truyen',
    shortName: 'Thuyết Nhạc Toàn Truyện — Nhạc Phi Tinh Trung Báo Quốc (80 Hồi)',
    title: 'Thuyết Nhạc Toàn Truyện — Cuộc Đời Bi Tráng Của Danh Tướng Nhạc Phi Kháng Kim',
    originalTitle: '說岳全傳 (The Story of Yue Fei — 80 Hồi)',
    author: 'Tiền Thái & Kim Phong',
    authorLifespan: 'Thế kỷ 17 – 18 (Thời Khang Hy – Ung Chính)',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Nam Tống kháng Kim)',
    countryIso: 'CHN',
    flagCode: 'song-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Lịch sử – Quân sự Chương hồi',
    publishedPeriod: '1744 (Càn Long thứ 9)',
    yearNumeric: 1744,
    chapterCountDisplay: 'Trọn bộ 80 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 80 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 80 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/thuyet-nhac-toan-truyen.jpg',
    coverCaption: 'Tượng và miếu thờ Nhạc Vũ Mục Vương Nhạc Phi bên hồ Tây Hàng Châu cùng bốn chữ "Tinh Trung Báo Quốc".',
    historicalContext:
      'Dựa trên cuộc chiến tranh Tống – Kim khốc liệt thế kỷ 12 sau biến cố Tĩnh Khang (1127), khi Nhạc Gia Quân liên tiếp đánh bại thiết kỵ Phù Đồ của Hoàn Nuyên Ngột Thuật.',
    plotAndThemesSummary:
      'Từ hình ảnh Nhạc mẫu khắc bốn chữ "Tận Trung Báo Quốc" lên lưng con, Nhạc Phi thống lĩnh Nhạc Gia Quân và các hổ tướng Ngưu Cao, Dương Tái Hưng, Nhạc Vân đại phá quân Kim ở Yển Thành, Chu Tiên Trấn; nhưng giữa lúc sắp thu phục cố đô thì bị Tần Cối dùng 12 đạo kim bài triệu hồi bức hại tại Phong Ba Đình.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Xây dựng hình mẫu người tướng lĩnh trung liệt tuyệt đối, kỷ luật quân đội "chết rét không dỡ nhà dân, chết đói không cướp lương dân" gây xúc động mãnh liệt qua nhiều thế hệ.',
    literaryAndHistoricalImpact:
      'Kiệt tác tiêu biểu nhất về lòng yêu nước và bi kịch trung – nịnh trong văn học cổ điển Á Đông.',
    relatedWarIds: ['jin-song-wars-jingkang'],
    relatedCommanderIds: ['cmd-w2-nhac-phi'],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 80 }, (_, i) => {
        const cn = toChineseNumeral(i + 1);
        return {
          page: `說岳全傳/第${cn}回`,
          title: `Hồi thứ ${i + 1} (第${cn}回) — Thuyết Nhạc Toàn Truyện`,
          lang: 'zh' as const,
        };
      }),
    },
  },
  {
    id: 'tam-hiep-ngu-nghia',
    shortName: 'Tam Hiệp Ngũ Nghĩa — Bao Thanh Thiên & Triển Chiêu (120 Hồi)',
    title: 'Tam Hiệp Ngũ Nghĩa (Thất Hiệp Ngũ Nghĩa) — Bao Công Xử Án & Nam Hiệp Triển Chiêu',
    originalTitle: '三俠五義 (The Three Heroes and Five Gallants — 120 Hồi)',
    author: 'Thạch Ngọc Côn (thuật kể & chỉnh lý)',
    authorLifespan: '~1810 – 1871 (Thời Đạo Quang – Đồng Trị)',
    countryOrCivilization: 'Trung Hoa (Bối cảnh Bắc Tống – Phủ Khai Phong)',
    countryIso: 'CHN',
    flagCode: 'song-dynasty',
    eraId: 'industrial-19c',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Công án – Phá án kết hợp Võ hiệp Nghĩa sĩ',
    publishedPeriod: '1879',
    yearNumeric: 1879,
    chapterCountDisplay: 'Trọn bộ 120 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 120 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 120 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/tam-hiep-ngu-nghia.jpg',
    coverCaption: 'Minh họa ấn bản cổ Tam Hiệp Ngũ Nghĩa khắc họa Bao Chửng phủ Khai Phong và các hiệp khách giang hồ.',
    historicalContext:
      'Kết tinh hàng trăm năm truyền thuyết dân gian về vị quan thanh liêm thiết diện vô tư Bao Chửng (999–1062) triều Tống Nhân Tông tại kinh đô Biện Lương (Khai Phong).',
    plotAndThemesSummary:
      'Mở đầu bằng kỳ án Ly Miêu Hoán Chúa nơi cung cấm Tống triều, theo chân Bao Thanh Thiên cùng Công Tôn Sách và "Ngự Miêu" Nam Hiệp Triển Chiêu thu phục nhóm Ngũ Thử đảo Hãm Không (Cẩm Mao Thử Bạch Ngọc Đường, Lư Phương, Hàn Chương, Từ Khánh, Tưởng Bình) hợp sức phá giải hàng loạt trọng án oan khuất, trừng trị Bàng Thái Sư và cường hào ác bá.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Hòa quyện lần đầu tiên hai dòng tiểu thuyết Công án (suy luận xét xử) và Võ hiệp giang hồ (hành hiệp trượng nghĩa), được học giả Hồ Thích và Lỗ Tấn đánh giá rất cao.',
    literaryAndHistoricalImpact:
      'Cha đẻ của dòng tiểu thuyết võ hiệp hiện đại (Kim Dung, Cổ Long) và nguồn kịch bản gốc của toàn bộ phim truyền hình Bao Thanh Thiên kinh điển.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 120 }, (_, i) => ({
        page: `三俠五義/第${pad3(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad3(i + 1)}回) — Tam Hiệp Ngũ Nghĩa`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'lieu-trai-chi-di',
    shortName: 'Liêu Trai Chí Dị — Truyện Kỳ Ảo Bồ Tùng Linh (12 Quyển)',
    title: 'Liêu Trai Chí Dị — Đỉnh Cao Truyện Ngắn Kỳ Ảo Cổ Điển Phương Đông (Gần 500 Truyện)',
    originalTitle: '聊齋志異 (Strange Tales from a Chinese Studio — 12 Quyển)',
    author: 'Liễu Tuyền Cư Sĩ Bồ Tùng Linh',
    authorLifespan: '1640 – 1715',
    countryOrCivilization: 'Trung Hoa (Triều Đại Thanh)',
    countryIso: 'CHN',
    flagCode: 'qing-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tuyển tập Truyện ngắn Kỳ ảo – Châm biếm Văn ngôn',
    publishedPeriod: 'Hoàn bản ~1679 (In khắc gỗ 1766)',
    yearNumeric: 1679,
    chapterCountDisplay: 'Trọn bộ Lời tựa & 12 Quyển (Wikisource)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 12 Quyển (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 12 Quyển)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/lieu-trai-chi-di.jpg',
    coverCaption: 'Tranh minh họa màu ấn bản cổ Liêu Trai Chí Dị — thế giới giao thoa huyền ảo giữa hồ tiên, hoa yêu và cõi người.',
    historicalContext:
      'Bồ Tùng Linh cả đời lận đận trường thi, dựng quán trà bên đường mời khách qua lại kể chuyện lạ bốn phương rồi dùng ngòi bút tinh luyện ký thác nỗi uất ức trước quan trường thối nát và chế độ khoa cử bát cổ.',
    plotAndThemesSummary:
      'Quy tụ gần 500 truyện ngắn đặc sắc như Họa Bì, Nhiếp Tiểu Thiến, Anh Ninh, Hương Ngọc, Xúc Chức (Con Dế), Lao Sơn Đạo Sĩ: nơi những nàng hồ ly, tinh hoa cỏ lại mang trái tim chân thành, thủy chung và nhân hậu hơn hẳn bọn quan lại tham tàn đội lốt người.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Đưa nghệ thuật truyện ngắn văn ngôn Trung Hoa lên đỉnh cao tuyệt mỹ — dùng chuyện ma hồ tiên quái để soi tỏ tận đáy nhân tình thế thái.',
    literaryAndHistoricalImpact:
      'Được Tản Đà, Nguyễn Tuân dịch và bình giải say mê tại Việt Nam; nguồn cảm hứng bất tận của văn chương và điện ảnh kỳ ảo Á Đông.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: [
        {
          page: '聊齋志異/作者自志',
          title: 'Lời Tự Tự Của Bồ Tùng Linh — Liêu Trai Chí Dị',
          lang: 'zh' as const,
        },
        ...Array.from({ length: 12 }, (_, i) => ({
          page: `聊齋志異/第${pad2(i + 1)}卷`,
          title: `Quyển thứ ${i + 1} (第${pad2(i + 1)}卷) — Liêu Trai Chí Dị`,
          lang: 'zh' as const,
        })),
      ],
    },
  },
  {
    id: 'nho-lam-ngoai-su',
    shortName: 'Nho Lâm Ngoại Sử — Châm Biếm Khoa Cử (Ngô Kính Tử)',
    title: 'Nho Lâm Ngoại Sử — Kiệt Tác Tiểu Thuyết Trào Phúng Phê Phán Khoa Cử & Quan Trường',
    originalTitle: '儒林外史 (The Scholars — Trọn bộ 56 Hồi)',
    author: 'Ngô Kính Tử',
    authorLifespan: '1701 – 1754',
    countryOrCivilization: 'Trung Hoa (Triều Đại Thanh)',
    countryIso: 'CHN',
    flagCode: 'qing-dynasty',
    eraId: 'early-modern',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Hiện thực Trào phúng Xã hội',
    publishedPeriod: '~1750',
    yearNumeric: 1750,
    chapterCountDisplay: 'Trọn bộ 56 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 56 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 56 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/nho-lam-ngoai-su.jpg',
    coverCaption: 'Tranh minh họa sĩ tử khoa cử thời Minh – Thanh và chân dung nhà văn trào phúng Ngô Kính Tử.',
    historicalContext:
      'Sáng tác giữa thế kỷ 18 khi lối văn bát cổ khóa chặt tư tưởng giới trí thức vào giấc mộng công danh giả dối; Ngô Kính Tử chủ động từ chối ra ứng thí Bác học Hồng từ để giữ nhân cách độc lập.',
    plotAndThemesSummary:
      'Phác họa bức tranh bách thái của hàng trăm nhà nho, danh sĩ giả hiệu và quan lại tham nhũng — nổi tiếng nhất là cảnh lão nho Phạm Tiến thi đến bạc đầu, vừa nghe tin đỗ Cử nhân liền vỗ tay cười hóa điên ngã lăn giữa chợ, hay lão keo kiệt Nghiêm Giám Sinh lúc hấp hối chỉ giơ hai ngón tay tiếc hai sợi bấc đèn dầu!',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Tiếng cười châm biếm sâu cay mà điềm tĩnh, không cần một lời mắng nhiếc vẫn lột trần trọn vẹn bi hài kịch của thói đạo đức giả (có nét tương đồng sâu sắc với Lều Chõng của Ngô Tất Tố).',
    literaryAndHistoricalImpact:
      'Được Lỗ Tấn tôn vinh là bộ tiểu thuyết châm biếm xã hội số một của văn học cổ điển Trung Quốc.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 56 }, (_, i) => ({
        page: `儒林外史/第${pad2(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad2(i + 1)}回) — Nho Lâm Ngoại Sử`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'canh-hoa-duyen',
    shortName: 'Cảnh Hoa Duyên — Du Hành Hải Ngoại Kỳ Ảo (Lý Nhữ Trân)',
    title: 'Cảnh Hoa Duyên — Tiểu Thuyết Phiêu Lưu Hải Ngoại & Tư Tưởng Bình Đẳng Nữ Quyền Sớm',
    originalTitle: '鏡花緣 (Flowers in the Mirror — Trọn bộ 100 Hồi)',
    author: 'Học giả Lý Nhữ Trân',
    authorLifespan: '~1763 – 1830',
    countryOrCivilization: 'Trung Hoa (Bối cảnh thời Võ Tắc Thiên)',
    countryIso: 'CHN',
    flagCode: 'qing-dynasty',
    eraId: 'industrial-19c',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Du hành Kỳ ảo – Triết lý Xã hội',
    publishedPeriod: '1818 – 1827',
    yearNumeric: 1827,
    chapterCountDisplay: 'Trọn bộ 100 Hồi (Wikisource + Dẫn đọc Tiếng Việt)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Hồi (Wikisource)',
    dataSources: [
      'Wikisource Cổ Điển (Trọn bộ 100 Hồi)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/canh-hoa-duyen.jpg',
    coverCaption: 'Bản đồ hàng hải Sơn Hải Kinh cổ đại và hình tượng trăm loài tiên hoa giáng trần trong Cảnh Hoa Duyên.',
    historicalContext:
      'Lấy bối cảnh huyền thoại Võ Tắc Thiên ra lệnh trăm hoa phải nở giữa mùa đông khiến Bách Hoa Tiên Tử bị đày xuống trần gian làm con gái tú tài Đường Ngao.',
    plotAndThemesSummary:
      'Tú tài Đường Ngao cùng thương nhân Lâm Chi Dương dong buồm vượt đại dương ghé thăm hơn 30 vương quốc kỳ lạ trong Sơn Hải Kinh: Quân Tử Quốc (ai mua hàng cũng tranh trả giá cao hơn!), Nữ Nhi Quốc (đàn ông phải bó chân thoa phấn để thấu hiểu nỗi khổ của phụ nữ!), Quốc gia Hai Mặt... rồi 100 tài nữ hội tụ dự khoa thi Nữ khoa của Võ Hoàng.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Thường được ví như "Gulliver Du Ký của phương Đông" với trí tưởng tượng châm biếm độc đáo và tư tưởng tôn vinh trí tuệ phụ nữ vượt trước thời đại hàng thế kỷ.',
    literaryAndHistoricalImpact:
      'Tác phẩm tiên phong đấu tranh chống hủ tục bó chân và đề cao giáo dục bình đẳng cho nữ giới trong văn học Á Đông.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'wikisource-pages',
      lang: 'zh',
      pages: Array.from({ length: 100 }, (_, i) => ({
        page: `鏡花緣/第${pad3(i + 1)}回`,
        title: `Hồi thứ ${i + 1} (第${pad3(i + 1)}回) — Cảnh Hoa Duyên`,
        lang: 'zh' as const,
      })),
    },
  },
  {
    id: 'su-thi-ramayana',
    shortName: 'Sử Thi Ramayana — Hoàng Tử Rama & Nàng Sita (Valmiki)',
    title: 'Sử Thi Ramayana — Đại Sử Thi Anh Hùng, Đạo Nghĩa Và Tình Yêu Của Văn Minh Ấn Độ & Đông Nam Á',
    originalTitle: 'रामायणम् (Rāmāyaṇa — Thi thánh Valmiki)',
    author: 'Đại đạo sĩ – Thi thánh Valmiki',
    authorLifespan: 'Khoảng thế kỷ 5 – 4 TCN',
    countryOrCivilization: 'Ấn Độ Cổ Đại (Kosala – Lanka)',
    countryIso: 'IND',
    flagCode: 'india',
    eraId: 'classical',
    regionGroup: 'east-south-asia',
    genre: 'Đại Sử thi Tôn giáo – Anh hùng Cổ đại',
    publishedPeriod: '~500 – 300 TCN',
    yearNumeric: -400,
    chapterCountDisplay: 'Trọn bộ Toàn văn Sử thi (Project Gutenberg #24869)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn Anh ngữ (Gutenberg #24869)',
    dataSources: [
      'Project Gutenberg (#24869 — Bản dịch thơ Ralph T.H. Griffith)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/su-thi-ramayana.jpg',
    coverCaption: 'Tranh bích họa Ấn Độ cổ điển khắc họa Hoàng tử Rama, nàng Sita, hoàng đệ Lakshmana và Thần Khỉ Hanuman trung dũng.',
    historicalContext:
      'Cùng với Mahabharata hợp thành hai bộ đại sử thi nền tảng (Itihasa) của nền văn minh Ấn Độ, lan tỏa mạnh mẽ sang toàn bộ Đông Nam Á (Reamker Campuchia, Ramakien Thái Lan, Phra Lak Phra Lam Lào, phù điêu Chămpa Việt Nam).',
    plotAndThemesSummary:
      'Hoàng tử Rama tài đức xứ Ayodhya tự nguyện chịu lưu đày 14 năm trong rừng sâu để giữ trọn chữ tín của vua cha. Khi người vợ hiền Sita bị quỷ vương mười đầu Ravana bắt cóc về đảo Lanka, Rama kết minh cùng Thần Khỉ Hanuman thông thái bắc cầu vượt đại dương đánh bại Ravana, giải cứu Sita trong khúc ca bất hủ về bổn phận (Dharma) và lòng chung thủy.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Khai sinh thể thơ Sloka tiếng Phạn uy nghi, xây dựng những hình mẫu nhân cách lý tưởng gắn bó mật thiết với mỹ thuật đền tháp Angkor Wat, Prambanan và Mỹ Sơn.',
    literaryAndHistoricalImpact:
      'Di sản văn học – sân khấu – điêu khắc sống động suốt hơn 2.500 năm của gần hai tỷ cư dân Nam Á và Đông Nam Á.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 24869,
    },
  },
  {
    id: 'gitanjali-tho-dang',
    shortName: 'Thơ Dâng — Gitanjali (Rabindranath Tagore • Nobel 1913)',
    title: 'Thơ Dâng (Gitanjali) — Ánh Sáng Thi Ca Nhân Bản Đưa Văn Học Châu Á Lần Đầu Đoạt Giải Nobel',
    originalTitle: 'গীতাঞ্জলি (Gitanjali: Song Offerings)',
    author: 'Đại thi hào Ấn Độ Rabindranath Tagore',
    authorLifespan: '1861 – 1941 (Giải Nobel Văn học năm 1913)',
    countryOrCivilization: 'Ấn Độ (Xứ Bengal)',
    countryIso: 'IND',
    flagCode: 'india',
    eraId: 'twentieth-century',
    regionGroup: 'east-south-asia',
    genre: 'Thi phẩm Triết lý – Tâm linh – Nhân đạo',
    publishedPeriod: '1910 (Bản Bengal) / 1912 (Bản Anh ngữ)',
    yearNumeric: 1912,
    chapterCountDisplay: 'Trọn bộ 103 Bài Thơ Văn Xuôi & Lời Tựa W.B. Yeats',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn (Project Gutenberg #7164)',
    dataSources: [
      'Project Gutenberg (#7164)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/gitanjali-tho-dang.jpg',
    coverCaption: 'Chân dung đại thi hào Rabindranath Tagore — người từng đặt chân thăm Sài Gòn năm 1929 được nhân sĩ Việt Nam nồng nhiệt chào đón.',
    historicalContext:
      'Ra đời giữa phong trào phục hưng văn hóa Bengal và khát vọng độc lập dân tộc của Ấn Độ đầu thế kỷ 20, bắc nhịp cầu tinh thần đầu tiên kết nối chiều sâu triết học phương Đông với văn đàn Âu – Mỹ.',
    plotAndThemesSummary:
      'Tập hợp 103 khúc ca trữ tình trong trẻo ca ngợi vẻ đẹp thiêng liêng của thiên nhiên, tình yêu thương con người lao động bình dị, khát vọng một đất nước "nơi tâm trí không vướng nỗi sợ hãi và đầu luôn ngẩng cao" cùng thái độ đón nhận sinh – tử thanh thản như cánh chim bay qua bầu trời.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngôn từ giản dị như hơi thở và ánh nắng ban mai nhưng hàm chứa chiều sâu nhân văn mênh mông vượt qua mọi biên giới tôn giáo, sắc tộc.',
    literaryAndHistoricalImpact:
      'Tác phẩm đầu tiên ngoài châu Âu giành Giải Nobel Văn học (1913); Tagore cũng là nhà văn duy nhất trong lịch sử là tác giả Quốc ca của hai quốc gia (Ấn Độ và Bangladesh).',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 7164,
    },
  },
  {
    id: 'botchan-cau-am-soseki',
    shortName: 'Cậu Ấm — Botchan (Đại Văn Hào Nhật Bản Natsume Sōseki)',
    title: 'Botchan (Cậu Ấm) — Tiểu Thuyết Hiện Đại Được Yêu Thích Nhất Thời Duy Tân Minh Trị Nhật Bản',
    originalTitle: '坊っちゃん (Botchan — 1906)',
    author: 'Đại văn hào Natsume Sōseki',
    authorLifespan: '1867 – 1916',
    countryOrCivilization: 'Nhật Bản (Thời kỳ Minh Trị)',
    countryIso: 'JPN',
    flagCode: 'japan-modern',
    eraId: 'twentieth-century',
    regionGroup: 'east-south-asia',
    genre: 'Tiểu thuyết Hiện đại Hài hước – Phẩm cách Chính trực',
    publishedPeriod: '1906 (Thời Minh Trị thứ 39)',
    yearNumeric: 1906,
    chapterCountDisplay: 'Trọn bộ 11 Chương (Project Gutenberg #1056)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 11 Chương (Gutenberg #1056)',
    dataSources: [
      'Project Gutenberg (#1056)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/botchan-cau-am-soseki.jpg',
    coverCaption: 'Chân dung đại văn hào Natsume Sōseki (từng được in trên tờ tiền 1.000 Yên Nhật Bản) và suối nước nóng cổ Matsuyama.',
    historicalContext:
      'Sáng tác năm 1906 ngay sau Chiến tranh Nga – Nhật, phản ánh sự va chạm sôi động giữa đạo đức thẳng thắn kiểu hiệp nghĩa Edo truyền thống với thói cơ hội khéo léo giả tạo nơi công sở thời hiện đại hóa Minh Trị.',
    plotAndThemesSummary:
      'Chàng trai trẻ Tokyo nóng nảy nhưng bộc trực, ghét sự giả dối đến tận xương tủy — được bà vú già yêu thương gọi là "Botchan" (Cậu Ấm) — tốt nghiệp đi dạy môn Toán tại một trường trung học tỉnh lẻ đảo Shikoku. Ở đó, anh đặt biệt danh hài hước cho cả hội đồng giáo viên ("Áo Đỏ" mưu mô, "Hề Nịnh", "Nhím", "Bí Đỏ") và quyết không thỏa hiệp với sự gian dối.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Nhịp văn nhanh, hóm hỉnh sắc sảo với nhân vật chính thẳng băng như tre trúc khiến hàng triệu thế hệ học sinh và độc giả Nhật Bản đọc đi đọc lại suốt hơn một thế kỷ.',
    literaryAndHistoricalImpact:
      'Một trong những cuốn tiểu thuyết có số lượng bản in cao nhất lịch sử xuất bản Nhật Bản hiện đại.',
    relatedWarIds: ['russo-japanese-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 1056,
    },
  },

  // ======================== BỔ SUNG ĐỢT 2 — CỔ ĐẠI, PHỤC HƯNG & LÃNG MẠN CHÂU ÂU (+10 TÁC PHẨM -> TỔNG 20) ========================
  {
    id: 'su-thi-aeneid',
    shortName: 'Sử Thi Aeneid — Khởi Nguồn Thành Rome (Virgil)',
    title: 'Sử Thi Aeneid — Quốc Thi Vĩ Đại Của Đế Chế La Mã Từ Tro Tàn Thành Troy Đến Thành Rome',
    originalTitle: 'Aeneis (12 Quyển Sử thi Latin)',
    author: 'Đại thi hào La Mã Publius Vergilius Maro (Virgil)',
    authorLifespan: '70 TCN – 19 TCN',
    countryOrCivilization: 'Đế chế La Mã Cổ Đại',
    countryIso: 'ITA',
    flagCode: 'rome-spqr',
    eraId: 'classical',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Đại Sử thi Quốc gia Cổ đại',
    publishedPeriod: '29 – 19 TCN (Triều Hoàng đế Augustus)',
    yearNumeric: -19,
    chapterCountDisplay: 'Trọn bộ 12 Quyển Sử thi (Project Gutenberg #228)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 12 Quyển (Gutenberg #228)',
    dataSources: [
      'Project Gutenberg (#228 — Bản dịch John Dryden)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/su-thi-aeneid.jpg',
    coverCaption: 'Tranh sơn dầu Phục Hưng của Federico Barocci khắc họa anh hùng Aeneas cõng cha già Anchises thoát khỏi biển lửa thành Troy.',
    historicalContext:
      'Sáng tác suốt 10 năm dưới triều Hoàng đế đầu tiên Augustus sau khi La Mã chấm dứt nội chiến, nhằm kết nối nguồn gốc tổ tiên La Mã với dòng máu anh hùng thành Troy của sử thi Homer.',
    plotAndThemesSummary:
      'Hoàng tử thành Troy là Aeneas cõng cha già, dắt con nhỏ vượt biển Địa Trung Hải theo thiên mệnh dựng quê hương mới tại bán đảo Ý. Vượt qua cơn bão biển, mối tình bi thương với Nữ hoàng Dido thành Carthage (mầm mống Chiến tranh Punic sau này), chuyến xuống âm phủ nhìn thấy tương lai Đế chế La Mã và cuộc chiến sinh tử tại Latium, Aeneas đặt viên gạch thiêng mở đầu văn minh Rome.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết hợp cấu trúc du hành của Odyssey (6 quyển đầu) với cấu trúc chiến trận của Iliad (6 quyển sau) trong phẩm chất đạo đức La Mã "Pietas" (bổn phận hiếu kính với gia đình, tổ quốc và thần linh).',
    literaryAndHistoricalImpact:
      'Trụ cột giáo dục cổ điển suốt 2.000 năm tại châu Âu; chính Virgil được Dante chọn làm người thầy dẫn đường trong Thần Khúc.',
    relatedWarIds: ['second-punic-war'],
    relatedCommanderIds: ['julius-caesar'],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 228,
    },
  },
  {
    id: 'muoi-ngay-decameron',
    shortName: 'Mười Ngày — The Decameron (Giovanni Boccaccio)',
    title: 'Mười Ngày (Decameron) — 100 Câu Chuyện Khai Mở Tinh Thần Nhân Văn Phục Hưng Giữa Đại Dịch 1348',
    originalTitle: 'Decameron (10 Ngày × 10 Truyện = 100 Truyện)',
    author: 'Giovanni Boccaccio',
    authorLifespan: '1313 – 1375',
    countryOrCivilization: 'Cộng hòa Florence (Ý Phục Hưng)',
    countryIso: 'ITA',
    flagCode: 'italy',
    eraId: 'medieval',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tuyển tập 100 Truyện kể Khung (Frame-tale) Phục Hưng',
    publishedPeriod: '1349 – 1353',
    yearNumeric: 1353,
    chapterCountDisplay: 'Trọn bộ 100 Truyện trong 10 Ngày (Gutenberg #23700)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 100 Truyện (Gutenberg #23700)',
    dataSources: [
      'Project Gutenberg (#23700)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/muoi-ngay-decameron.jpg',
    coverCaption: 'Tranh sơn dầu của John William Waterhouse khắc họa mười thanh niên Florence ngồi kể chuyện trong khu vườn ngoại ô lánh nạn dịch hạch.',
    historicalContext:
      'Viết ngay sau khi đại dịch Cái Chết Đen (1348) cướp đi sinh mạng hơn một nửa cư dân thành Florence — tư liệu nhân chứng mở đầu tác phẩm của Boccaccio cũng là trang sử y học nổi tiếng nhất thời Trung Cổ.',
    plotAndThemesSummary:
      'Bảy cô gái và ba chàng trai trẻ rời thành Florence đang chìm trong dịch bệnh lên một trang viên xanh mát trên đồi trong 10 ngày; mỗi ngày từng người kể một câu chuyện, tạo thành 100 bức tranh nhân gian sống động ca ngợi trí thông minh ứng biến, tình yêu chân thành, lòng hào hiệp và chê cười thói đạo đức giả trung cổ.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Đặt nền móng cho văn xuôi nghệ thuật hiện đại châu Âu — nếu Dante viết "Thần Khúc" (Hài kịch Thần thánh) thì Boccaccio đã viết nên bộ "Nhân Khúc" (Hài kịch Con người) rực rỡ sức sống.',
    literaryAndHistoricalImpact:
      'Trở thành kho cốt truyện vô tận nuôi dưỡng kịch của Shakespeare, thơ Chaucer (Canterbury Tales) và truyện ngụ ngôn Molière, La Fontaine.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 23700,
    },
  },
  {
    id: 'bi-kich-macbeth',
    shortName: 'Bi Kịch Vua Macbeth (William Shakespeare)',
    title: 'Bi Kịch Vua Macbeth — Cơn Lốc Tham Vọng Quyền Lực Và Tòa Án Lương Tâm Không Thể Ngủ Yên',
    originalTitle: 'The Tragedy of Macbeth (5 Hồi kịch)',
    author: 'Đại thi hào – Kịch tác gia William Shakespeare',
    authorLifespan: '1564 – 1616',
    countryOrCivilization: 'Vương quốc Anh & Scotland',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'early-modern',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Bi kịch Lịch sử – Tâm lý Cổ điển',
    publishedPeriod: '1606',
    yearNumeric: 1606,
    chapterCountDisplay: 'Trọn bộ 5 Hồi kịch (Project Gutenberg #1533)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 5 Hồi (Gutenberg #1533)',
    dataSources: [
      'Project Gutenberg (#1533)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/bi-kich-macbeth.jpg',
    coverCaption: 'Tranh cổ điển khắc họa dũng tướng Macbeth gặp ba mụ phù thủy tiên tri trên cánh đồng hoang đầy sấm chớp xứ Scotland.',
    historicalContext:
      'Dựa trên biên niên sử Holinshed về Vua Macbeth xứ Scotland thế kỷ 11, được Shakespeare sáng tác ngay dưới triều Vua James I (người hợp nhất ngai vàng Scotland và Anh quốc).',
    plotAndThemesSummary:
      'Vị tướng dũng cảm Macbeth sau chiến thắng trở về nghe lời tiên tri cám dỗ của ba mụ phù thủy trên đồng hoang và lời thúc giục của Phu nhân Macbeth đã ra tay sát hại Vua Duncan để đoạt ngôi. Nhưng vương miện đẫm máu biến hai vợ chồng thành tù nhân của nỗi hoảng loạn, mất ngủ, ảo giác bàn tay không rửa sạch vết máu cho tới ngày cánh rừng Birnam chuyển dịch bao vây lâu đài Dunsinane.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Vở bi kịch ngắn nhất, cô đọng và dồn dập nhất trong Tứ đại bi kịch của Shakespeare, phơi bày cơ chế tự hủy diệt tinh thần của bạo quyền.',
    literaryAndHistoricalImpact:
      'Biểu tượng toàn cầu trong văn học, chính trị học, opera Verdi và điện ảnh Akira Kurosawa (Lâu đài Mạng nhện).',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 1533,
    },
  },
  {
    id: 'robinson-crusoe',
    shortName: 'Robinson Crusoe — 28 Năm Trên Hoang Đảo (Daniel Defoe)',
    title: 'Cuộc Đời & Những Cuộc Phiêu Lưu Kỳ Lạ Của Robinson Crusoe — Bản Anh Hùng Ca Ý Chí Sinh Tồn Và Lao Động',
    originalTitle: 'The Life and Strange Surprizing Adventures of Robinson Crusoe',
    author: 'Nhà văn Anh Daniel Defoe',
    authorLifespan: '1660 – 1731',
    countryOrCivilization: 'Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'early-modern',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Phiêu lưu Sinh tồn Hiện thực',
    publishedPeriod: '1719',
    yearNumeric: 1719,
    chapterCountDisplay: 'Trọn bộ Toàn văn Tiểu thuyết (Project Gutenberg #521)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn (Gutenberg #521)',
    dataSources: [
      'Project Gutenberg (#521)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/robinson-crusoe.jpg',
    coverCaption: 'Tranh minh họa kinh điển của N.C. Wyeth khắc họa Robinson Crusoe đứng trên vách đá hoang đảo nhìn ra đại dương mênh mông.',
    historicalContext:
      'Lấy cảm hứng từ câu chuyện có thật của thủy thủ Scotland Alexander Selkirk sống một mình hơn 4 năm trên đảo hoang Thái Bình Dương, kết tinh tinh thần khai phá hàng hải và nghị lực tự lập thời Khai sáng.',
    plotAndThemesSummary:
      'Sau vụ đắm tàu khủng khiếp ngoài khơi Nam Mỹ, Robinson Crusoe là người duy nhất sống sót dạt vào một hòn đảo không bóng người. Thay vì tuyệt vọng, anh kiên trì dựng rào gỗ, thuần dưỡng đàn dê, gieo hạt lúa mạch làm ra chiếc bánh mì đầu tiên, đóng đồ gốm, khắc lịch lên cột gỗ và kết tình bạn gắn bó cùng chàng thổ dân Thứ Sáu (Friday) suốt 28 năm 2 tháng 19 ngày trước khi trở về quê hương.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Lối viết nhật ký chân thực tới từng chi tiết lao động thủ công khiến độc giả có cảm giác đang tự tay dựng nhà, gieo hạt và nhóm lửa cùng nhân vật trên đảo hoang.',
    literaryAndHistoricalImpact:
      'Khai sinh dòng tiểu thuyết hiện thực tiếng Anh và tạo ra hẳn một thuật ngữ văn học quốc tế là "Robinsonade" (truyện sinh tồn hoang đảo).',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 521,
    },
  },
  {
    id: 'gulliver-du-ky',
    shortName: 'Gulliver Du Ký — Xứ Tí Hon & Khổng Lồ (Jonathan Swift)',
    title: 'Gulliver Du Ký — Kiệt Tác Phiêu Lưu Giả Tưởng Và Châm Biếm Chính Trị Sắc Bén Bậc Nhất Thế Kỷ 18',
    originalTitle: 'Travels into Several Remote Nations of the World (Gulliver’s Travels)',
    author: 'Văn hào Ireland – Anh Jonathan Swift',
    authorLifespan: '1667 – 1745',
    countryOrCivilization: 'Ireland & Vương quốc Anh',
    countryIso: 'IRL',
    flagCode: 'uk',
    eraId: 'early-modern',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Du hành Kỳ ảo – Châm biếm Triết học',
    publishedPeriod: '1726',
    yearNumeric: 1726,
    chapterCountDisplay: 'Trọn bộ 4 Phần — 39 Chương (Project Gutenberg #829)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 39 Chương (Gutenberg #829)',
    dataSources: [
      'Project Gutenberg (#829)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/gulliver-du-ky.jpg',
    coverCaption: 'Minh họa kinh điển cảnh bác sĩ hải quân Gulliver thức dậy trên bãi biển bị hàng nghìn cư dân tí hon vương quốc Lilliput chằng dây giữ chặt.',
    historicalContext:
      'Ra đời năm 1726 tại London giữa những cuộc tranh chấp đảng phái gay gắt tại Nghị viện Anh và những cuộc chiến tranh tôn giáo – lãnh thổ liên miên ở châu Âu.',
    plotAndThemesSummary:
      'Bác sĩ tàu biển Lemuel Gulliver trải qua bốn chuyến hải trình kỳ dị: tới vương quốc Tí hon Lilliput (nơi hai đế quốc gây chiến tranh đẫm máu chỉ vì tranh cãi nên đập quả trứng gà ở đầu to hay đầu nhỏ!), xứ người Khổng lồ Brobdingnag, hòn đảo bay trên mây Laputa của những học giả viển vông, và xứ sở loài Ngựa thông thái Houyhnhnm.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Chiếc kính phóng đại và thu nhỏ kỳ tài giúp trẻ em say mê như truyện cổ tích phiêu lưu, còn người lớn giật mình nhận ra sự nhỏ nhen vô nghĩa của các cuộc chiến tranh quyền lực.',
    literaryAndHistoricalImpact:
      'Kiệt tác bất hủ chưa từng ngưng in ấn suốt 300 năm qua; từ "Lilliput" và "Yahoo" trong sách đã đi thẳng vào từ điển ngôn ngữ và công nghệ hiện đại.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 829,
    },
  },
  {
    id: 'hiep-si-ivanhoe',
    shortName: 'Hiệp Sĩ Ivanhoe — Thời Thập Tự Chinh (Walter Scott)',
    title: 'Hiệp Sĩ Ivanhoe — Bản Hùng Ca Tinh Thần Hiệp Sĩ Trung Cổ, Vua Richard Sư Tử Tâm & Robin Hood',
    originalTitle: 'Ivanhoe: A Romance',
    author: 'Đại văn hào Scotland Sir Walter Scott',
    authorLifespan: '1771 – 1832',
    countryOrCivilization: 'Scotland & Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Lịch sử Trung cổ Kinh điển',
    publishedPeriod: '1819',
    yearNumeric: 1819,
    chapterCountDisplay: 'Trọn bộ 44 Chương (Project Gutenberg #82)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 44 Chương (Gutenberg #82)',
    dataSources: [
      'Project Gutenberg (#82)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/hiep-si-ivanhoe.jpg',
    coverCaption: 'Tranh minh họa trường đấu thương kỵ sĩ Ashby-de-la-Zouch lừng danh trong tiểu thuyết lịch sử Ivanhoe.',
    historicalContext:
      'Lấy bối cảnh nước Anh năm 1194 ngay sau Cuộc Thập Tự Chinh Lần Thứ Ba, khi Vua Richard I Sư Tử Tâm bí mật trở về giữa lúc Hoàng thân John mưu chiếm ngai vàng và mâu thuẫn giữa quý tộc Norman với dân bản địa Anglo-Saxon còn âm ỉ.',
    plotAndThemesSummary:
      'Chàng hiệp sĩ trẻ Saxon Wilfred xứ Ivanhoe trở về từ Thánh địa dưới lớp giáp "Hiệp sĩ Bị Từ Khước", giành chiến thắng oanh liệt trên trường đấu thương Ashby, sát cánh cùng vị "Hiệp sĩ Đen" bí ẩn (chính là Vua Richard Sư Tử Tâm) và toán cung thủ rừng xanh Robin Hood xứ Locksley công phá lâu đài Torquilstone, giải cứu nàng Rebecca nhân hậu và tiểu thư Rowena.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Khai sinh chuẩn mực của toàn bộ thể loại Tiểu thuyết Lịch sử hiện đại phương Tây bằng cách đặt số phận nhân vật hư cấu giao thoa sống động với các sự kiện và nhân vật lịch sử có thật.',
    literaryAndHistoricalImpact:
      'Định hình hình ảnh tinh thần hiệp sĩ Trung cổ và huyền thoại Robin Hood trong văn hóa thế giới hiện đại; ảnh hưởng sâu rộng tới Victor Hugo, Alexandre Dumas và Tolstoy.',
    relatedWarIds: ['the-crusades'],
    relatedCommanderIds: ['richard-the-lionheart'],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 82,
    },
  },
  {
    id: 'nha-tho-duc-ba-paris',
    shortName: 'Nhà Thờ Đức Bà Paris — Quasimodo & Esmeralda (Victor Hugo)',
    title: 'Nhà Thờ Đức Bà Paris — Bản Giao Hưởng Đá Gothic Và Tình Yêu Bi Tráng Của Người Kéo Chuông Quasimodo',
    originalTitle: 'Notre-Dame de Paris (1482)',
    author: 'Đại văn hào Pháp Victor Hugo',
    authorLifespan: '1802 – 1885',
    countryOrCivilization: 'Pháp (Kinh thành Paris thế kỷ 15)',
    countryIso: 'FRA',
    flagCode: 'france',
    eraId: 'industrial-19c',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Đại Tiểu thuyết Lãng mạn Lịch sử – Kiến trúc',
    publishedPeriod: '1831',
    yearNumeric: 1831,
    chapterCountDisplay: 'Trọn bộ 11 Quyển — 59 Chương (Gutenberg #2610)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 59 Chương (Gutenberg #2610)',
    dataSources: [
      'Project Gutenberg (#2610)',
      'Wikisource Pháp Văn',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/nha-tho-duc-ba-paris.jpg',
    coverCaption: 'Mặt đứng kiến trúc Gothic tráng lệ của Nhà thờ Đức Bà Paris bên dòng sông Seine — nhân vật trung tâm vĩ đại của tác phẩm.',
    historicalContext:
      'Victor Hugo viết tác phẩm năm 1831 với mục đích kép: tái hiện bức tranh xã hội Paris năm 1482 cuối thời Trung Cổ dưới triều Vua Louis XI, đồng thời thức tỉnh công chúng cứu lấy các di sản kiến trúc Gothic Pháp đang bị bỏ hoang hư hại.',
    plotAndThemesSummary:
      'Giữa quảng trường trước Nhà thờ Đức Bà Paris, thiếu nữ Digan xinh đẹp trong sáng Esmeralda làm say đắm nhưng cũng vô tình khơi dậy bi kịch định mệnh của ba con người: gã Phó giám mục Frollo cuồng si độc đoán, viên đại úy hào hoa bạc tình Phoebus, và anh gù kéo chuông mồ côi Quasimodo xấu xí dị dạng bên ngoài nhưng mang trái tim yêu thương cao thượng đến hơi thở cuối cùng.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Nghệ thuật tương phản Sáng – Tối (Antithèse) bậc thầy của chủ nghĩa Lãng mạn Pháp cùng chương bình luận triết học bất hủ "Cái này sẽ giết cái kia" (Sách in Gutenberg sẽ thay thế Kiến trúc đá làm cuốn biên niên sử của nhân loại).',
    literaryAndHistoricalImpact:
      'Thành công vang dội của cuốn sách đã trực tiếp thúc đẩy cuộc đại trùng tu lịch sử bảo tồn Nhà thờ Đức Bà Paris vào giữa thế kỷ 19.',
    relatedWarIds: ['hundred-years-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 2610,
    },
  },
  {
    id: 'ba-bovary',
    shortName: 'Bà Bovary — Madame Bovary (Gustave Flaubert)',
    title: 'Bà Bovary (Madame Bovary) — Kiệt Tác Chuẩn Mực Mở Kỷ Nguyên Tiểu Thuyết Hiện Thực Tâm Lý Hiện Đại',
    originalTitle: 'Madame Bovary: Mœurs de province',
    author: 'Đại văn hào Pháp Gustave Flaubert',
    authorLifespan: '1821 – 1880',
    countryOrCivilization: 'Pháp (Đệ Nhị Đế Chế)',
    countryIso: 'FRA',
    flagCode: 'france',
    eraId: 'industrial-19c',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Hiện thực Tâm lý Xã hội',
    publishedPeriod: '1856 – 1857',
    yearNumeric: 1857,
    chapterCountDisplay: 'Trọn bộ 3 Phần — 35 Chương (Gutenberg #2413)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 35 Chương (Gutenberg #2413)',
    dataSources: [
      'Project Gutenberg (#2413)',
      'Wikisource Pháp Văn',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/ba-bovary.jpg',
    coverCaption: 'Minh họa cổ điển ấn bản Pháp thế kỷ 19 khắc họa nàng Emma Bovary giữa khung cảnh thị trấn tỉnh lẻ vùng Normandie.',
    historicalContext:
      'Flaubert mất tròn 5 năm lao động nghệ thuật khắc khổ, cân nhắc từng chữ một ("le mot juste" — từ ngữ chính xác duy nhất) để mổ xẻ đời sống tư sản tỉnh lẻ tù túng nước Pháp giữa thế kỷ 19.',
    plotAndThemesSummary:
      'Nàng Emma Rouault kết hôn với viên y sĩ hiền lành nhưng tẻ nhạt Charles Bovary ở thị trấn tỉnh lẻ vùng Normandie. Bị ám ảnh bởi những giấc mộng lãng mạn hào nhoáng đọc từ sách vở, Emma lao vào những cuộc tình ảo vọng và lối tiêu xài vay nợ xa hoa để chạy trốn thực tại buồn tẻ, dẫn tới bi kịch vỡ mộng đau đớn.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Bút pháp khách quan lạnh lùng nhưng tinh tế tuyệt đối, khai sinh khái niệm tâm lý học "Hội chứng Bovary" (Bovarysme — trạng thái sống trong ảo mộng bất mãn với đời thực).',
    literaryAndHistoricalImpact:
      'Được Marcel Proust, Henry James và Mario Vargas Llosa tôn vinh là viên đá tảng mở đầu nghệ thuật tiểu thuyết hiện đại thế giới.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 2413,
    },
  },
  {
    id: 'dao-giau-vang',
    shortName: 'Đảo Giấu Vàng — Treasure Island (R.L. Stevenson)',
    title: 'Đảo Giấu Vàng — Tác Phẩm Kinh Điển Định Hình Mọi Huyền Thoại Kho Báu Hải Tặc Và Tuổi Trẻ Phiêu Lưu',
    originalTitle: 'Treasure Island',
    author: 'Nhà văn Scotland Robert Louis Stevenson',
    authorLifespan: '1850 – 1894',
    countryOrCivilization: 'Scotland & Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Phiêu lưu Hàng hải Kinh điển',
    publishedPeriod: '1883',
    yearNumeric: 1883,
    chapterCountDisplay: 'Trọn bộ 6 Phần — 34 Chương (Gutenberg #120)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 34 Chương (Gutenberg #120)',
    dataSources: [
      'Project Gutenberg (#120)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/dao-giau-vang.jpg',
    coverCaption: 'Tranh sơn dầu minh họa kinh điển năm 1911 của danh họa N.C. Wyeth cho ấn bản Đảo Giấu Vàng.',
    historicalContext:
      'Khởi nguồn từ tấm bản đồ hòn đảo tưởng tượng mà Stevenson vẽ chơi bằng màu nước cùng cậu con trai riêng vào một ngày mưa ở vùng cao nguyên Scotland năm 1881.',
    plotAndThemesSummary:
      'Từ chiếc rương gỗ của lão thủy thủ già Billy Bones qua đời tại quán trọ Đô đốc Benbow, cậu thiếu niên dũng cảm Jim Hawkins tìm thấy tấm bản đồ kho báu của thuyền trưởng cướp biển khét tiếng Flint. Chuyến hải trình trên con tàu Hispaniola biến thành cuộc đấu trí sinh tử với bác đầu bếp một chân Long John Silver — nhân vật phản diện quyến rũ, đa diện và khó đoán bậc nhất văn học phiêu lưu.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Chính tác phẩm này đã sáng tạo và khắc sâu vào văn hóa nhân loại hình ảnh tấm bản đồ kho báu đánh dấu chữ X đỏ, con vẹt trên vai tên cướp biển một chân và hòn đảo nhiệt đới đầy bí ẩn.',
    literaryAndHistoricalImpact:
      'Cuốn sách gối đầu giường của tuổi trẻ toàn thế giới suốt hơn 140 năm, được Jorge Luis Borges và Ernest Hemingway hết lời ca tụng về kỹ thuật kể chuyện.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 120,
    },
  },
  {
    id: 'ba-tuoc-dracula',
    shortName: 'Bá Tước Dracula (Bram Stoker)',
    title: 'Bá Tước Dracula — Đỉnh Cao Tiểu Thuyết Thư Tín Gothic Giữa Truyền Thuyết Cổ Xưa Và Kỷ Nguyên Khoa Học',
    originalTitle: 'Dracula',
    author: 'Nhà văn Ireland Bram Stoker',
    authorLifespan: '1847 – 1912',
    countryOrCivilization: 'Ireland & Vương quốc Anh (Bối cảnh Transylvania – London)',
    countryIso: 'IRL',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'classical-renaissance-europe',
    genre: 'Tiểu thuyết Thư tín – Nhật ký Gothic Kỳ bí',
    publishedPeriod: '1897',
    yearNumeric: 1897,
    chapterCountDisplay: 'Trọn bộ 27 Chương (Project Gutenberg #345)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 27 Chương (Gutenberg #345)',
    dataSources: [
      'Project Gutenberg (#345)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/ba-tuoc-dracula.jpg',
    coverCaption: 'Lâu đài cổ trên vách núi hiểm trở vùng đèo Carpathian xứ Transylvania và bìa ấn bản đầu tiên năm 1897.',
    historicalContext:
      'Bram Stoker dành 7 năm nghiên cứu văn hóa dân gian Đông Âu và lịch sử vùng Transylvania – Wallachia (gắn với danh xưng lịch sử của Vương công Vlad III Dracula thế kỷ 15 chống Đế quốc Ottoman), đặt đối lập bóng tối cổ xưa với London hiện đại cuối thời Victoria.',
    plotAndThemesSummary:
      'Được kể hoàn toàn qua các trang nhật ký, bức thư, bản ghi âm máy quay đĩa và mẩu báo cắt rời: luật sư trẻ Jonathan Harker tới tòa lâu đài hẻo lánh vùng núi Carpathian làm thủ tục bất động sản cho Bá tước Dracula mà không ngờ đã mở đường cho thế lực bóng đêm vượt biển đổ bộ xuống nước Anh, buộc Giáo sư thông thái Abraham Van Helsing cùng nhóm bạn Mina Harker phải hợp sức truy đuổi trở lại đèo Borgo.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kỹ thuật lắp ghép đa góc nhìn tài liệu (nhật ký tốc ký, điện tín, nhật trình tàu biển) tạo cảm giác hồi hộp chân thực như một hồ sơ điều tra có thật.',
    literaryAndHistoricalImpact:
      'Một trong những hình tượng văn học được chuyển thể sang điện ảnh và sân khấu nhiều nhất lịch sử văn hóa đại chúng thế kỷ 20–21.',
    relatedWarIds: ['fall-of-constantinople'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 345,
    },
  },

  // ======================== BỔ SUNG ĐỢT 2 — HIỆN THỰC NGA, ÂU & VĂN HỌC BẮC MỸ (+10 TÁC PHẨM -> TỔNG 20) ========================
  {
    id: 'anna-karenina',
    shortName: 'Anna Karenina (Đại Văn Hào Nga Lev Tolstoy)',
    title: 'Anna Karenina — Kiệt Tác Hoàn Mỹ Của Nghệ Thuật Tiểu Thuyết Tâm Lý Gia Đình Và Xã Hội Nga',
    originalTitle: 'Анна Каренина (Anna Karenina)',
    author: 'Đại văn hào Bá tước Lev Nikolayevich Tolstoy',
    authorLifespan: '1828 – 1910',
    countryOrCivilization: 'Đế quốc Nga',
    countryIso: 'RUS',
    flagCode: 'russia',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Đại Tiểu thuyết Hiện thực Tâm lý – Xã hội',
    publishedPeriod: '1875 – 1878',
    yearNumeric: 1877,
    chapterCountDisplay: 'Trọn bộ 8 Phần — 239 Chương (Gutenberg #1399)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 239 Chương (Gutenberg #1399)',
    dataSources: [
      'Project Gutenberg (#1399)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/anna-karenina.jpg',
    coverCaption: 'Chân dung đại văn hào Lev Tolstoy do danh họa Ilya Repin vẽ và khung cảnh xã hội quý tộc Saint Petersburg thế kỷ 19.',
    historicalContext:
      'Phản chiếu sâu sắc những biến chuyển dữ dội của nước Nga sau Cải cách Giải phóng Nông nô năm 1861, sự phát triển đường sắt đô thị và cuộc khủng hoảng giá trị giữa giới quý tộc Saint Petersburg – Moscow với nông thôn truyền thống.',
    plotAndThemesSummary:
      'Xây dựng trên hai mạch truyện song hành tương phản tuyệt mỹ: một bên là mối tình say đắm nhưng đầy bi kịch giữa phu nhân quý tộc Anna Karenina với chàng sĩ quan Vronsky trước sự phán xét nghiệt ngã và giả tạo của giới thượng lưu; bên kia là hành trình kiếm tìm ý nghĩa lao động nông trang, đức tin và hạnh phúc gia đình bình dị của điền chủ Konstantin Levin và nàng Kitty.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Mở đầu bằng mệnh đề triết lý nổi tiếng bậc nhất lịch sử văn chương về sự giống nhau của những gia đình hạnh phúc và nỗi bất hạnh riêng biệt của mỗi gia đình đau khổ.',
    literaryAndHistoricalImpact:
      'Được Dostoevsky gọi là "một tác phẩm nghệ thuật hoàn hảo không tì vết" và đứng đầu cuộc bình chọn 125 nhà văn đương đại hàng đầu thế giới về tiểu thuyết hay nhất mọi thời đại.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 1399,
    },
  },
  {
    id: 'cha-va-con-turgenev',
    shortName: 'Cha Và Con — Fathers and Sons (Ivan Turgenev)',
    title: 'Cha Và Con — Cuộc Va Chạm Tư Tưởng Thế Hệ Và Bức Chân Dung Thế Hệ Trí Thức Trẻ Nước Nga',
    originalTitle: 'Отцы и дети (Fathers and Sons)',
    author: 'Đại văn hào Nga Ivan Sergeyevich Turgenev',
    authorLifespan: '1818 – 1883',
    countryOrCivilization: 'Đế quốc Nga',
    countryIso: 'RUS',
    flagCode: 'russia',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Tư tưởng – Xã hội Hiện thực',
    publishedPeriod: '1862',
    yearNumeric: 1862,
    chapterCountDisplay: 'Trọn bộ 28 Chương (Project Gutenberg #30723)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 28 Chương (Gutenberg #30723)',
    dataSources: [
      'Project Gutenberg (#30723)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/cha-va-con-turgenev.jpg',
    coverCaption: 'Chân dung nhà văn Ivan Turgenev — bậc thầy trữ tình đã đưa văn học Nga thế kỷ 19 vang danh khắp châu Âu.',
    historicalContext:
      'Xuất bản năm 1862 đúng thời điểm bản lề Cải cách Nông nô ở Nga, ghi lại sự phân hóa tư tưởng sâu sắc giữa thế hệ quý tộc tự do lãng mạn thập niên 1840 ("Cha") và thế hệ trí thức bình dân khoa học thực chứng thập niên 1860 ("Con").',
    plotAndThemesSummary:
      'Chàng sinh viên trẻ Arkady Kirsanov đưa người bạn thân Yevgeny Bazarov — một bác sĩ khoa học tự nhiên sắc sảo tự nhận mình theo "chủ nghĩa hư vô" (không khuất phục trước bất kỳ uy quyền cũ kỹ nào mà chưa qua kiểm chứng lý trí) — về nghỉ hè tại điền trang gia đình. Những cuộc tranh luận nảy lửa với người bác quý tộc Pavel cùng thử thách bất ngờ của tình yêu và cái chết đã bộc lộ chiều sâu nhân bản phức tạp nơi con người Bazarov.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Kết cấu tinh gọn, thiên nhiên đồng quê Nga thấm đẫm chất thơ và cái kết bên nấm mộ đơn sơ của người con khiến mọi hố ngăn cách thế hệ tan chảy trong tình mẫu tử phụ tử vĩnh hằng.',
    literaryAndHistoricalImpact:
      'Tác phẩm đầu tiên của văn học Nga tạo cơn sốt tranh luận học thuật rộng khắp Tây Âu.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 30723,
    },
  },
  {
    id: 'tuyen-tap-truyen-ngan-chekhov',
    shortName: 'Tuyển Tập Truyện Ngắn Chọn Lọc Anton Chekhov',
    title: 'Tuyển Tập Truyện Ngắn Kinh Điển Anton Chekhov — Nghệ Thuật "Ngắn Gọn Là Chị Ruột Của Tài Năng"',
    originalTitle: 'Рассказы А. П. Чехова (The Darling and Other Stories)',
    author: 'Đại văn hào – Kịch tác gia Nga Anton Pavlovich Chekhov',
    authorLifespan: '1860 – 1904',
    countryOrCivilization: 'Đế quốc Nga',
    countryIso: 'RUS',
    flagCode: 'russia',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tuyển tập Truyện ngắn Hiện thực Tâm lý',
    publishedPeriod: '1885 – 1902',
    yearNumeric: 1898,
    chapterCountDisplay: 'Tuyển tập Truyện ngắn Kinh điển (Gutenberg #13415)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn Tuyển tập (Gutenberg #13415)',
    dataSources: [
      'Project Gutenberg (#13415 — Bản dịch Constance Garnett)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/tuyen-tap-truyen-ngan-chekhov.jpg',
    coverCaption: 'Chân dung bác sĩ – nhà văn Anton Chekhov năm 1898, bậc thầy của nghệ thuật truyện ngắn thế giới hiện đại.',
    historicalContext:
      'Vừa là một bác sĩ tận tụy chữa bệnh miễn phí cho nông dân nghèo, Chekhov vừa quan sát đời sống nước Nga giao thời cuối thế kỷ 19 với đôi mắt nhân ái, tinh tường và hóm hỉnh.',
    plotAndThemesSummary:
      'Quy tụ những kiệt tác truyện ngắn đã làm thay đổi lịch sử văn chương thế giới (trong đó có "Nàng Đáng Yêu / The Darling" được Tolstoy ca ngợi hết lời, "Trận Đấu Súng / The Duel", "Ariadne"...): không cần biến cố giật gân, chỉ qua vài lát cắt đời thường nhỏ bé mà lột tả trọn vẹn nỗi cô đơn, thói khuôn sáo "người trong bao" và khát vọng sống đẹp đẽ của con người.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Triết lý mạch ngầm tảng băng trôi — lược bỏ mọi lời thuyết giáo thừa thãi để dư âm câu chuyện tự ngân vang sâu thẳm trong lòng người đọc sau dòng chữ cuối cùng.',
    literaryAndHistoricalImpact:
      'Người thầy lớn nhất của toàn bộ nền truyện ngắn thế giới thế kỷ 20, ảnh hưởng đặc biệt sâu sắc tới Nam Cao, Thạch Lam ở Việt Nam cũng như Katherine Mansfield, Raymond Carver ở phương Tây.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 13415,
    },
  },
  {
    id: 'lao-goriot',
    shortName: 'Lão Goriot — Tấn Trò Đời (Honoré de Balzac)',
    title: 'Lão Goriot (Le Père Goriot) — Tấm Gương Phản Chiếu Xã Hội Đồng Tiền Paris Và Bi Kịch Tình Phụ Tử',
    originalTitle: 'Le Père Goriot (La Comédie humaine)',
    author: 'Đại văn hào Pháp Honoré de Balzac',
    authorLifespan: '1799 – 1850',
    countryOrCivilization: 'Vương quốc Pháp (Thời Quân chủ Tháng Bảy)',
    countryIso: 'FRA',
    flagCode: 'france',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Hiện thực Phê phán Xã hội',
    publishedPeriod: '1834 – 1835',
    yearNumeric: 1835,
    chapterCountDisplay: 'Trọn bộ Toàn văn Tiểu thuyết (Project Gutenberg #1237)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn (Gutenberg #1237)',
    dataSources: [
      'Project Gutenberg (#1237)',
      'Wikisource Pháp Văn',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/lao-goriot.jpg',
    coverCaption: 'Chân dung đại văn hào Honoré de Balzac — "viên thư ký trung thành của lịch sử xã hội Pháp thế kỷ 19".',
    historicalContext:
      'Tác phẩm trụ cột mở ra kỹ thuật "nhân vật tái xuất hiện" xuyên suốt bộ đại bách khoa tiểu thuyết Tấn Trò Đời (gần 90 cuốn với hơn 2.000 nhân vật) của Balzac, phơi bày xã hội Pháp thời Trùng hưng khi đồng tiền tư sản thay thế huyết thống quý tộc.',
    plotAndThemesSummary:
      'Tại quán trọ tồi tàn của bà Vauquer ở Paris, ba mảnh đời giao cắt nhau: chàng sinh viên luật tỉnh lẻ nghèo nhưng đầy tham vọng Eugène de Rastignac, gã tù vượt ngục sắc lạnh Vautrin, và ông già Goriot — người thương gia từng giàu có đã rút cạn từng đồng xu cuối cùng cho hai cô con gái bước chân vào giới thượng lưu, để rồi khi hấp hối không một đứa con nào rời buổi vũ hội về nhìn mặt cha.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Cảnh kết thúc bất hủ khi chàng sinh viên Rastignac sau đám tang hiu quạnh của lão Goriot đứng trên đồi nghĩa trang Père-Lachaise nhìn xuống kinh thành Paris rực sáng đèn và dõng dạc tuyên chiến với xã hội thượng lưu.',
    literaryAndHistoricalImpact:
      'Friedrich Engels từng nhận định ông học được về kinh tế – xã hội Pháp từ bộ Tấn Trò Đời của Balzac còn nhiều hơn từ tất cả các nhà sử học và thống kê học đương thời cộng lại.',
    relatedWarIds: ['napoleonic-wars'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 1237,
    },
  },
  {
    id: 'doi-gio-hu',
    shortName: 'Đồi Gió Hú — Wuthering Heights (Emily Brontë)',
    title: 'Đồi Gió Hú — Bản Giao Hưởng Dữ Dội Của Tình Yêu, Định Mệnh Và Sự Tha Thứ Trên Đồng Hoang Yorkshire',
    originalTitle: 'Wuthering Heights',
    author: 'Nữ văn sĩ Anh Emily Brontë',
    authorLifespan: '1818 – 1848',
    countryOrCivilization: 'Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Lãng mạn – Gothic Tâm lý',
    publishedPeriod: '1847',
    yearNumeric: 1847,
    chapterCountDisplay: 'Trọn bộ 34 Chương (Project Gutenberg #768)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 34 Chương (Gutenberg #768)',
    dataSources: [
      'Project Gutenberg (#768)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/doi-gio-hu.jpg',
    coverCaption: 'Vùng đồi thạch thảo hoang vu lộng gió xứ Yorkshire (Top Withens) — nguyên mẫu trang trại Đồi Gió Hú của Emily Brontë.',
    historicalContext:
      'Tiểu thuyết duy nhất trong cuộc đời ngắn ngủi 30 năm của Emily Brontë, xuất bản năm 1847 dưới bút danh nam giới Ellis Bell, gây chấn động văn đàn Victoria bởi cấu trúc thời gian hiện đại và cường độ cảm xúc mãnh liệt chưa từng có.',
    plotAndThemesSummary:
      'Giữa hai điền trang đối lập trên cánh đồng hoang lộng gió miền Bắc nước Anh — Đồi Gió Hú dữ dội và Ấp Thrushcross êm đềm — cậu bé mồ côi Heathcliff và nàng Catherine Earnshaw gắn kết với nhau như cùng một linh hồn. Khi rào cản địa vị chia cắt hai người, nỗi đau của Heathcliff biến thành cơn bão trả thù kéo dài qua hai thế hệ, chỉ dịu lại khi tình yêu trong sáng của thế hệ con cháu hóa giải mọi hận thù.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Cấu trúc trần thuật hai tầng qua lời người khách thuê nhà Lockwood và bà quản gia Nelly Dean, biến thiên nhiên đồng hoang gió bão thành hình chiếu trực tiếp của tâm hồn nhân vật.',
    literaryAndHistoricalImpact:
      'Một trong những đỉnh cao kỳ vĩ và độc đáo nhất của toàn bộ nền văn học tiếng Anh thế kỷ 19.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 768,
    },
  },
  {
    id: 'jane-eyre',
    shortName: 'Jane Eyre — Khát Vọng Tự Do & Phẩm Giá (Charlotte Brontë)',
    title: 'Jane Eyre — Tiếng Nói Độc Lập Tiên Phong Về Phẩm Giá Và Bình Đẳng Tâm Hồn Của Người Phụ Nữ',
    originalTitle: 'Jane Eyre: An Autobiography',
    author: 'Nữ văn sĩ Anh Charlotte Brontë',
    authorLifespan: '1816 – 1855',
    countryOrCivilization: 'Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Trưởng thành (Bildungsroman) – Tâm lý Xã hội',
    publishedPeriod: '1847',
    yearNumeric: 1847,
    chapterCountDisplay: 'Trọn bộ 38 Chương (Project Gutenberg #1260)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 38 Chương (Gutenberg #1260)',
    dataSources: [
      'Project Gutenberg (#1260)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/jane-eyre.jpg',
    coverCaption: 'Trang bìa và tranh minh họa cổ điển nàng gia sư trẻ Jane Eyre tại trang viên Thornfield Hall.',
    historicalContext:
      'Xuất bản tháng 10/1847 giữa xã hội Anh thời Victoria phân tầng giai cấp nghiêm ngặt, lần đầu tiên đưa một cô gia sư mồ côi nghèo, bình dị nhưng có ý chí tự trọng sắt đá lên làm người kể chuyện ngôi thứ nhất đầy nội lực.',
    plotAndThemesSummary:
      'Vượt qua tuổi thơ bị hắt hủi và những năm tháng khắc nghiệt ở trường từ thiện Lowood, cô gái trẻ Jane Eyre đến làm gia sư tại lâu đài Thornfield u ẩn của ngài Edward Rochester. Dù yêu nhau tha thiết, khi phát hiện bí mật nghiệt ngã trên căn gác mái trong ngày cưới, Jane kiên quyết ra đi tay trắng để giữ trọn nguyên tắc đạo đức và lòng tự trọng, trước khi trở lại tìm đến Rochester trong sự bình đẳng hoàn toàn về tâm hồn lẫn vị thế.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Ngôi kể "Tôi" trực diện trò chuyện cùng độc giả ("Hỡi người đọc, tôi đã cưới anh ấy") và tuyên ngôn bất hủ khẳng định dù nghèo khó nhỏ bé thì tâm hồn con người vẫn bình đẳng ngang hàng nhau.',
    literaryAndHistoricalImpact:
      'Tác phẩm bản lề mở đường cho văn học nữ quyền hiện đại và nghệ thuật độc thoại nội tâm thế kỷ 20.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 1260,
    },
  },
  {
    id: 'oliver-twist',
    shortName: 'Oliver Twist — Cậu Bé Mồ Côi Xứ London (Charles Dickens)',
    title: 'Oliver Twist — Tiếng Chuông Thức Tỉnh Lương Tri Xã Hội Trước Tuổi Thơ Nghèo Khổ Thời Công Nghiệp',
    originalTitle: 'Oliver Twist; or, The Parish Boy’s Progress',
    author: 'Đại văn hào Anh Charles Dickens',
    authorLifespan: '1812 – 1870',
    countryOrCivilization: 'Vương quốc Anh (Kỷ nguyên Cách mạng Công nghiệp)',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Hiện thực Xã hội – Nhân đạo',
    publishedPeriod: '1837 – 1839',
    yearNumeric: 1838,
    chapterCountDisplay: 'Trọn bộ 53 Chương (Project Gutenberg #730)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 53 Chương (Gutenberg #730)',
    dataSources: [
      'Project Gutenberg (#730)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/oliver-twist.jpg',
    coverCaption: 'Bản khắc nổi tiếng năm 1837 của George Cruikshank: cậu bé đói lả Oliver Twist bưng bát cháo loãng run rẩy xin thêm một chút nữa.',
    historicalContext:
      'Charles Dickens — người lúc 12 tuổi từng phải đi dán nhãn hộp xi đánh giày trong xưởng tối vì cha bị giam nợ — viết bộ sách này để lên án trực diện Đạo luật Người nghèo 1834 biến các trại tế bần nước Anh thành nhà ngục hành hạ trẻ mồ côi.',
    plotAndThemesSummary:
      'Chỉ vì dám bưng chiếc bát rỗng lên lễ phép nói "Thưa ông, cho cháu xin thêm một chút cháo nữa", cậu bé mồ côi 9 tuổi Oliver Twist bị tống cổ khỏi trại tế bần. Phiêu bạt lên mê cung khu ổ chuột London, cậu rơi vào ổ móc túi trẻ em của lão Fagin xảo quyệt và tên côn đồ Bill Sikes, nhưng nhờ tấm lòng nhân hậu của cô gái bất hạnh Nancy và quý ông nhân từ Brownlow, tâm hồn trong sáng của Oliver vẫn không bao giờ vấy bẩn.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Tiểu thuyết tiếng Anh đầu tiên đặt một em bé nghèo khổ làm nhân vật trung tâm, kết hợp tiếng cười châm biếm quan liêu sắc lẹm với lòng trắc ẩn sâu xa.',
    literaryAndHistoricalImpact:
      'Tạo áp lực dư luận trực tiếp thúc đẩy các cải cách bảo vệ trẻ em, xóa bỏ lao động trẻ em tàn khốc và cải tạo khu ổ chuột tại Anh thế kỷ 19.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 730,
    },
  },
  {
    id: 'vong-quanh-the-gioi-80-ngay',
    shortName: 'Vòng Quanh Thế Giới Trong 80 Ngày (Jules Verne)',
    title: 'Vòng Quanh Thế Giới Trong 80 Ngày — Khúc Khải Hoàn Của Giao Thông Toàn Cầu Hóa Thế Kỷ 19',
    originalTitle: 'Le Tour du monde en quatre-vingts jours',
    author: 'Nhà văn Pháp Jules Verne',
    authorLifespan: '1828 – 1905',
    countryOrCivilization: 'Pháp & Hành trình Toàn cầu',
    countryIso: 'FRA',
    flagCode: 'france',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Phiêu lưu Lữ hành Hoàn cầu',
    publishedPeriod: '1872 – 1873',
    yearNumeric: 1873,
    chapterCountDisplay: 'Trọn bộ 37 Chương (Project Gutenberg #103)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 37 Chương (Gutenberg #103)',
    dataSources: [
      'Project Gutenberg (#103)',
      'Wikisource Pháp Văn',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/vong-quanh-the-gioi-80-ngay.jpg',
    coverCaption: 'Tranh khắc gỗ nguyên bản ấn bản Hetzel (1873) minh họa đoàn tàu hỏa và con voi xuyên rừng Ấn Độ của Phileas Fogg.',
    historicalContext:
      'Lấy cảm hứng từ ba đột phá hạ tầng năm 1869–1870 kết nối toàn cầu lần đầu tiên trong lịch sử nhân loại: khánh thành Kênh đào Suez, nối thông Đường sắt xuyên lục địa Bắc Mỹ và tuyến đường sắt xuyên bán đảo Ấn Độ.',
    plotAndThemesSummary:
      'Quý ông Anh điềm tĩnh chính xác như chiếc đồng hồ Phileas Fogg đặt cược nửa gia tài tại Câu lạc bộ Reform ở London rằng ông có thể đi trọn một vòng quanh Trái Đất chỉ trong 80 ngày. Cùng anh gia nhân Pháp tháo vát Passepartout — bị thám tử Fix bám gót nhầm là kẻ cướp ngân hàng — ông vượt kênh Suez, cưỡi voi cứu công nương Aouda ở Ấn Độ, đi qua Hồng Kông, Yokohama, San Francisco, New York và thắng cuộc nhờ bí mật kỳ diệu của Đường đổi ngày quốc tế khi đi về hướng Đông!',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Cú đảo ngược bất ngờ dựa trên kiến thức địa lý múi giờ ở chương cuối vẫn là một trong những cái kết thông minh và sảng khoái nhất lịch sử văn học thế giới.',
    literaryAndHistoricalImpact:
      'Năm 1889, nữ nhà báo Mỹ Nellie Bly đã mang theo cuốn sách này đi vòng quanh thế giới thật ngoài đời chỉ trong 72 ngày và ghé thăm tận nhà chúc mừng Jules Verne.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 103,
    },
  },
  {
    id: 'nhung-cuoc-phieu-luu-tom-sawyer',
    shortName: 'Những Cuộc Phiêu Lưu Của Tom Sawyer (Mark Twain)',
    title: 'Những Cuộc Phiêu Lưu Của Tom Sawyer — Bức Tranh Tuổi Thơ Tươi Sáng Bên Dòng Sông Mississippi',
    originalTitle: 'The Adventures of Tom Sawyer',
    author: 'Đại văn hào Mỹ Mark Twain (Samuel Langhorne Clemens)',
    authorLifespan: '1835 – 1910',
    countryOrCivilization: 'Hoa Kỳ',
    countryIso: 'USA',
    flagCode: 'usa',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Tiểu thuyết Tuổi thơ – Phiêu lưu – Hài hước Dân gian Mỹ',
    publishedPeriod: '1876',
    yearNumeric: 1876,
    chapterCountDisplay: 'Trọn bộ 35 Chương (Project Gutenberg #74)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn 35 Chương (Gutenberg #74)',
    dataSources: [
      'Project Gutenberg (#74)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/nhung-cuoc-phieu-luu-tom-sawyer.jpg',
    coverCaption: 'Minh họa nguyên bản năm 1876 của True Williams: cậu bé Tom Sawyer thông minh biến việc quét vôi hàng rào thành trò chơi hấp dẫn.',
    historicalContext:
      'Tái hiện ký ức tuổi thơ rực rỡ ánh nắng của chính Mark Twain tại thị trấn nhỏ ven sông Hannibal, bang Missouri bên bờ đại giang Mississippi thập niên 1840 trước Nội chiến Hoa Kỳ.',
    plotAndThemesSummary:
      'Cậu bé tinh nghịch giàu trí tưởng tượng Tom Sawyer sống cùng dì Polly hiền hậu và người bạn tự do Huckleberry Finn trải qua biết bao trò nghịch ngợm đáng nhớ: dùng mẹo tâm lý khiến lũ bạn phải nộp táo và đồ chơi để... xin được quét vôi hàng rào hộ cậu, dong bè ra đảo Jackson làm "hải tặc", dũng cảm ra tòa làm chứng minh oan cho người hiền và tìm thấy kho vàng thật trong hang động McDougal!',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Khẩu ngữ miền Nam nước Mỹ tự nhiên, hóm hỉnh và sự thấu hiểu tâm lý trẻ thơ tinh tế tới mức Mark Twain gọi cuốn sách là "bài thánh ca viết bằng văn xuôi tặng mùa hè tuổi thơ".',
    literaryAndHistoricalImpact:
      'Cùng với phần tiếp theo Huckleberry Finn trở thành nền tảng khai sinh văn học hiện đại đích thực của Hoa Kỳ (theo nhận định nổi tiếng của Ernest Hemingway).',
    relatedWarIds: ['american-civil-war'],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 74,
    },
  },
  {
    id: 'co-may-thoi-gian-wells',
    shortName: 'Cỗ Máy Thời Gian — The Time Machine (H.G. Wells)',
    title: 'Cỗ Máy Thời Gian — Kiệt Tác Khai Sinh Khái Niệm Du Hành Thời Gian Và Tương Lai Học Nhân Loại',
    originalTitle: 'The Time Machine: An Invention',
    author: 'Nhà văn – Nhà tư tưởng Anh Herbert George Wells (H.G. Wells)',
    authorLifespan: '1866 – 1946',
    countryOrCivilization: 'Vương quốc Anh',
    countryIso: 'GBR',
    flagCode: 'uk',
    eraId: 'industrial-19c',
    regionGroup: 'modern-eurasia-americas',
    genre: 'Khoa học Viễn tưởng Triết học – Xã hội',
    publishedPeriod: '1895',
    yearNumeric: 1895,
    chapterCountDisplay: 'Trọn bộ 12 Chương & Vĩ thanh (Gutenberg #35)',
    fullTextLanguageBadge: 'Dẫn đọc Tiếng Việt + Toàn văn (Gutenberg #35)',
    dataSources: [
      'Project Gutenberg (#35)',
      'Kho Biên Khảo Văn Học CHRONOS',
    ],
    coverUrl: '/images/literature/co-may-thoi-gian-wells.jpg',
    coverCaption: 'Trang bìa ấn bản đầu tiên năm 1895 tại London với hình tượng Nhân sư Trắng trong thế giới tương lai năm 802.701.',
    historicalContext:
      'Sáng tác năm 1895 dựa trên tư duy tiến hóa luận của Darwin (thầy giáo trực tiếp của H.G. Wells là nhà sinh học Thomas Henry Huxley) kết hợp nỗi trăn trở về sự phân hóa giai cấp sâu sắc cuối thế kỷ 19.',
    plotAndThemesSummary:
      'Nhà Du hành Thời gian chế tạo thành công cỗ máy vận hành trong chiều không gian thứ tư — Thời gian — và phóng thẳng tới năm 802.701 sau Công nguyên. Tại đó, ông phát hiện nhân loại đã tiến hóa tách đôi thành hai giống loài: tộc Eloi nhỏ nhắn, hiền lành nhưng yếu ớt sống trên những khu vườn mặt đất, và tộc Morlock sống trong bóng tối lòng đất vận hành máy móc. Cuối hành trình, ông còn bay xa thêm 30 triệu năm để chứng kiến bãi biển hoang tàn dưới mặt trời đỏ khổng lồ hấp hối của Trái Đất.',
    famousVietnameseExcerpt:
      'Tâm điểm nghệ thuật: Chính H.G. Wells đã đặt ra thuật ngữ "Time Machine" (Cỗ máy thời gian) và biến khoa học viễn tưởng thành công cụ sắc bén để dự báo tương lai xã hội và tiến hóa sinh học.',
    literaryAndHistoricalImpact:
      'Khởi nguồn của toàn bộ đề tài du hành thời gian trong văn học, vật lý phổ biến và điện ảnh thế giới suốt 130 năm qua.',
    relatedWarIds: [],
    relatedCommanderIds: [],
    sourceConfig: {
      kind: 'gutenberg',
      lang: 'en',
      gutenbergId: 35,
    },
  },
];

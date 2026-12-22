export type LexiconCategory =
  | 'imperial-naming'
  | 'court-institutions'
  | 'global-royal-noble-titles'
  | 'military-systems'
  | 'strategic-doctrines';

export interface ImperialNamingSampleRow {
  commonName: string;
  dynastyAndCountry: string;
  personalName: string;
  templeName: string;
  posthumousName: string;
  eraNames: string;
  whyCalledThatWay: string;
}

export interface HistoricalLexiconEntry {
  id: string;
  term: string;
  hanVietOrOrigin: string;
  category: LexiconCategory;
  eraScope: string;
  coreDefinition: string;
  hierarchyOrComparison: string;
  concreteExamples: string[];
  relatedCountryIsos: string[];
  relatedWarIds: string[];
}

export const LEXICON_CATEGORY_META: Record<
  LexiconCategory,
  { label: string; badgeClass: string; description: string }
> = {
  'imperial-naming': {
    label: 'Danh Xưng & Nghi Chế Đế Vương',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    description: 'Phân biệt Miếu hiệu, Thụy hiệu, Niên hiệu, Tên húy, Thái thượng hoàng & Ngoại Vương Nội Đế',
  },
  'court-institutions': {
    label: 'Quan Chế, Lục Bộ & Khoa Cử',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    description: 'Tam công Cửu khanh, Tam tỉnh Lục bộ, Nội các, Vua Lê – Chúa Trịnh, Khoa cử Tam khôi & Viện Nguyên lão',
  },
  'global-royal-noble-titles': {
    label: 'Tước Hiệu Vua Chúa & Quý Tộc Thế Giới',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
    description: 'Công Hầu Bá Tử Nam, Shogun, Đại Hãn, Pharaoh, Caesar/Tsar/Kaiser, Khalip vs Sultan vs Shah',
  },
  'military-systems': {
    label: 'Binh Chế & Đội Hình Quân Sự Kinh Điển',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    description: 'Ngụ binh ư nông, Bát Kỳ, Tumen Mông Cổ, Phalanx, Quân đoàn Legion, Janissary, Tercio & Quân đoàn Napoleon',
  },
  'strategic-doctrines': {
    label: 'Học Thuyết Quân Sự & Địa Chính Trị',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    description: 'Chiến tranh Nhân dân Việt Nam, Clausewitz, Quyền lực Biển Mahan, Tim đất Mackinder, Blitzkrieg vs Chiều sâu',
  },
};

export const IMPERIAL_NAMING_COMPARISON_ROWS: ImperialNamingSampleRow[] = [
  {
    commonName: 'Lý Thái Tổ',
    dynastyAndCountry: 'Nhà Lý – Đại Cồ Việt (1009 – 1028)',
    personalName: 'Lý Công Uẩn',
    templeName: 'Thái Tổ (太祖 – Vua khai sáng triều đại)',
    posthumousName: 'Thần Vũ Hoàng đế',
    eraNames: 'Thuận Thiên (1010 – 1028)',
    whyCalledThatWay:
      'Vua thời Lý – Trần – Lê Sơ thường đặt nhiều niên hiệu hoặc trọng lễ tế ở Thái Miếu nên sử sách gọi theo [Tên triều đại + Miếu hiệu]: Lý Thái Tổ.',
  },
  {
    commonName: 'Trần Nhân Tông',
    dynastyAndCountry: 'Nhà Trần – Đại Việt (1278 – 1293)',
    personalName: 'Trần Khâm',
    templeName: 'Nhân Tông (仁宗)',
    posthumousName: 'Pháp Thiên Sùng Đạo Ứng Thế Hóa Dân Long Từ Hiển Hiệu Thánh Văn Thần Vũ Nguyên Minh Duệ Hiếu Hoàng đế',
    eraNames: 'Thiệu Bảo (1279–1285), Trùng Hưng (1285–1293)',
    whyCalledThatWay:
      'Đổi 2 niên hiệu trong đời trị vì (Trùng Hưng gắn với đại thắng Nguyên Mông 1285 & 1288), nên hậu thế gọi bằng Miếu hiệu Trần Nhân Tông (Phật hiệu: Điều Ngự Giác Hoàng).',
  },
  {
    commonName: 'Lê Thánh Tông',
    dynastyAndCountry: 'Nhà Hậu Lê Sơ – Đại Việt (1460 – 1497)',
    personalName: 'Lê Tư Thành (Lê Hạo)',
    templeName: 'Thánh Tông (聖宗)',
    posthumousName: 'Sùng Thiên Quảng Vận Cao Minh Quang Chính Chí Đức Đại Công Thánh Văn Thần Vũ Đạt Hiếu Thuần Hoàng đế',
    eraNames: 'Quang Thuận (1460–1469), Hồng Đức (1470–1497)',
    whyCalledThatWay:
      'Gọi chính danh là Lê Thánh Tông (theo Miếu hiệu), còn pháp luật và bản đồ thời ông thường gọi theo niên hiệu thứ hai là "Bộ luật Hồng Đức", "Bản đồ Hồng Đức".',
  },
  {
    commonName: 'Hoàng đế Quang Trung',
    dynastyAndCountry: 'Triều Tây Sơn – Đại Việt (1788 – 1792)',
    personalName: 'Nguyễn Huệ (Hồ Thơm / Nguyễn Quang Bình)',
    templeName: 'Thái Tổ (do vua Cảnh Thịnh truy tôn)',
    posthumousName: 'Vũ Hoàng đế',
    eraNames: 'Quang Trung (1788 – 1792)',
    whyCalledThatWay:
      'Suốt thời gian lên ngôi chỉ dùng duy nhất một niên hiệu "Quang Trung" gắn liền với đại thắng mùa xuân Kỷ Dậu 1789 nên đi vào lịch sử bằng Niên hiệu.',
  },
  {
    commonName: 'Vua Minh Mạng (Nguyễn Thánh Tổ)',
    dynastyAndCountry: 'Triều Nguyễn – Việt Nam / Đại Nam (1820 – 1841)',
    personalName: 'Nguyễn Phúc Đảm (Nguyễn Phúc Kiểu)',
    templeName: 'Thánh Tổ (聖祖)',
    posthumousName: 'Nhân Hoàng đế',
    eraNames: 'Minh Mạng (1820 – 1841 – duy nhất 1 niên hiệu)',
    whyCalledThatWay:
      'Triều Nguyễn áp dụng quy chế "Nhất thế nhất nguyên" (mỗi đời vua chỉ đặt đúng 1 niên hiệu không đổi), nên nhân dân và sử học gọi luôn bằng Niên hiệu (Gia Long, Minh Mạng, Thiệu Trị, Tự Đức...).',
  },
  {
    commonName: 'Vua Càn Long (Thanh Cao Tông)',
    dynastyAndCountry: 'Nhà Thanh – Trung Quốc (1735 – 1796)',
    personalName: 'Ái Tân Giác La Hoằng Lịch',
    templeName: 'Cao Tông (高宗)',
    posthumousName: 'Thuần Hoàng đế',
    eraNames: 'Càn Long (1736 – 1795 – duy nhất 1 niên hiệu suốt 60 năm)',
    whyCalledThatWay:
      'Từ thời Minh Thái Tổ Chu Nguyên Chương trở đi, các vua Minh – Thanh chỉ đặt 1 niên hiệu suốt đời (Vĩnh Lạc, Khang Hy, Ung Chính, Càn Long) nên gọi bằng Niên hiệu cực kỳ tiện lợi và không bị trùng.',
  },
];

export const HISTORICAL_LEXICON: HistoricalLexiconEntry[] = [
  // ======================== 1. DANH XƯNG & NGHI CHẾ ĐẾ VƯƠNG (6 MỤC) ========================
  {
    id: 'mieu-hieu',
    term: 'Miếu hiệu (Tổ & Tông)',
    hanVietOrOrigin: '廟號 (Temple Name) • Xuất hiện từ nhà Thương – Hán, phổ biến tột bậc từ nhà Đường',
    category: 'imperial-naming',
    eraScope: 'Đông Á & Việt Nam (Nhà Lý 1009 – Nhà Nguyễn 1945)',
    coreDefinition:
      'Danh hiệu truy tôn đặt trên bài vị của nhà vua trong Thái Miếu sau khi băng hà để con cháu đời sau cúng tế. Miếu hiệu luôn kết thúc bằng chữ "Tổ" (祖) hoặc chữ "Tông" (宗).',
    hierarchyOrComparison:
      'Quy tắc nghiêm ngặt "Hữu công xưng Tổ, hữu đức xưng Tông": Chữ TỔ chỉ dành cho vị vua khai sáng vương triều (Cao Tổ, Thái Tổ: Lý Thái Tổ, Lê Thái Tổ, Nguyễn Thế Tổ Gia Long) hoặc người trung hưng/mở mang bờ cõi vĩ đại (Minh Thành Tổ Chu Đệ, Thanh Thánh Tổ Khang Hy). Các vị vua kế nghiệp giữ gìn cơ đồ đều xưng TÔNG (Thái Tông, Nhân Tông, Thánh Tông, Hiến Tông). Những vua bị phế truất hoặc làm mất nước thường KHÔNG có miếu hiệu (như Lê Uy Mục, Lê Tương Dực, Trần Phế Đế).',
    concreteExamples: [
      'Đường Cao Tổ (Lý Uyên dựng nước) → Đường Thái Tông (Lý Thế Dân mở Trinh Quán chi trị).',
      'Nhà Lý – Trần – Lê Sơ đều gọi vua theo Miếu hiệu: Lý Nhân Tông, Trần Thánh Tông, Lê Hiến Tông.',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'KOR'],
    relatedWarIds: ['lam-son-uprising', 'jingnan-campaign'],
  },
  {
    id: 'thuy-hieu',
    term: 'Thụy hiệu (Danh hiệu tổng kết công – tội sau khi mất)',
    hanVietOrOrigin: '諡號 (Posthumous Name) • Bắt nguồn từ nhà Chu (~1046 TCN)',
    category: 'imperial-naming',
    eraScope: 'Cổ – Trung – Cận đại Đông Á (Chu, Tần – Hán, Ngụy – Tấn, Việt Nam, Triều Tiên)',
    coreDefinition:
      'Tên hiệu được triều đình hoặc vương triều kế tiếp đúc kết dựa trên "Thụy pháp" (quy tắc chọn chữ đánh giá đạo đức và sự nghiệp cả đời) sau khi vua, hoàng hậu, vương hầu hoặc đại thần qua đời.',
    hierarchyOrComparison:
      'Có 3 bậc chữ rõ rệt: (1) Thượng thụy (ca ngợi): Văn (kinh vĩ thiên địa), Vũ (dẹp loạn mở cõi), Thành, Chiêu, Cảnh, Thuần, Nhân; (2) Trung thụy (thương cảm): Hoài, Điệu, Ai, Mẫn (gặp loạn lạc yểu mệnh như Hán Hiến Đế, Lê Mẫn Đế Chiêu Thống); (3) Ác thụy (phê phán nghiêm khắc): U, Lệ (bạo ngược mất nước như Chu U Vương), Linh (hoang dâm bỏ bê chính sự như Hán Linh Đế), Dương/Dạng (háo sắc ngược dân như Tùy Dạng Đế), Uy Mục / Tương Dực. Các vua từ thời Hán đến Tùy hầu hết được gọi bằng Thụy hiệu (Hán Vũ Đế, Tùy Văn Đế) vì thời đó rất ít vua có Miếu hiệu.',
    concreteExamples: [
      'Đinh Tiên Hoàng (Thụy hiệu: Tiên Hoàng đế), Lê Đại Hành, Hưng Đạo Đại Vương (Trần Quốc Tuấn), Văn Trinh Công (Chu Văn An / Nguyễn Bỉnh Khiêm).',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'KOR', 'JPN'],
    relatedWarIds: ['han-xiongnu-war', 'three-kingdoms-war'],
  },
  {
    id: 'nien-hieu',
    term: 'Niên hiệu & Quy chế "Nhất thế nhất nguyên"',
    hanVietOrOrigin: '年號 (Era Name / Reign Motto) • Khởi đầu bởi Hán Vũ Đế năm 140 TCN ("Kiến Nguyên")',
    category: 'imperial-naming',
    eraScope: '140 TCN – 1945 (Việt Nam, Trung Quốc, Triều Tiên) & Hiện hành tại Nhật Bản (Lệnh Hòa / Reiwa)',
    coreDefinition:
      'Danh hiệu dùng để kỷ nguyên tính năm trị vì của hoàng đế, in trên lịch pháp, tiền đúc, sắc chỉ và bia đá ("Cải nguyên" là đổi niên hiệu mới khi lên ngôi hoặc khi có điềm lành / biến cố lớn). Chỉ bậc Hoàng đế độc lập mới dám đặt niên hiệu riêng ("Kiến nguyên").',
    hierarchyOrComparison:
      'Năm 544 Lý Bí đặt niên hiệu "Thiên Đức" – niên hiệu đầu tiên trong lịch sử Việt Nam khẳng định chủ quyền ngang hàng hoàng đế phương Bắc. Trước thế kỷ 14, một vua có thể đổi 5–15 niên hiệu (như Võ Tắc Thiên đổi 17 niên hiệu, Lý Nhân Tông có 8 niên hiệu). Từ năm 1368 Minh Thái Tổ lập quy chế "Nhất thế nhất nguyên" (mỗi đời vua chỉ dùng đúng 1 niên hiệu: Hồng Vũ, Vĩnh Lạc, Khang Hy, Gia Long, Minh Mạng, Tự Đức, Bảo Đại; Nhật Bản từ Minh Trị 1868 → Đại Chính → Chiêu Hòa → Bình Thành → Lệnh Hòa 2019–nay).',
    concreteExamples: [
      'Tiền đồng Việt Nam khắc theo niên hiệu: Thái Bình hưng bảo (Đinh Tiên Hoàng), Thuận Thiên đại bảo, Hồng Đức thông bảo, Quang Trung thông bảo.',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'JPN', 'KOR'],
    relatedWarIds: ['tay-son-qing-war'],
  },
  {
    id: 'thai-thuong-hoang',
    term: 'Thái thượng hoàng & Cơ chế Nhường ngôi sớm Nhà Trần',
    hanVietOrOrigin: '太上皇 (Supreme Retired Emperor)',
    category: 'imperial-naming',
    eraScope: 'Đặc sắc bậc nhất dưới Vương triều Nhà Trần Đại Việt (1225 – 1400)',
    coreDefinition:
      'Tôn hiệu dành cho thân phụ của Hoàng đế đương triều (hoặc vị Hoàng đế chủ động truyền ngôi sớm cho Thái tử khi còn đang sung sức để cùng nhiếp chính dạy con trị nước).',
    hierarchyOrComparison:
      'Khác với Trung Hoa nơi Thái thượng hoàng thường chỉ mang tính danh dự hoặc bất đắc dĩ (như Đường Cao Tổ sau biến cố Huyền Vũ Môn, Tống Huy Tông bị bắt), Nhà Trần biến chế độ Thái thượng hoàng thành một thể chế hiến chính cực kỳ ưu việt suốt 175 năm: khi Thái tử trưởng thành, vua cha nhường ngôi ngay để rèn luyện vua trẻ thực chiến điều hành đất nước dưới sự dìu dắt của Thượng hoàng, triệt tiêu hoàn toàn nạn tranh đoạt ngôi thái tử hay ấu chúa quyền thần thời thịnh Trần!',
    concreteExamples: [
      'Trong kháng chiến chống Nguyên Mông 1285 & 1288, Thượng hoàng Trần Thánh Tông và Vua Trần Nhân Tông cùng đồng tâm chỉ huy đại quân đi vào huyền thoại.',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'JPN'],
    relatedWarIds: ['dai-viet-mongol-wars'],
  },
  {
    id: 'ngoai-vuong-noi-de',
    term: 'Học thuyết Ngoại giao "Ngoại Vương – Nội Đế"',
    hanVietOrOrigin: '外王內帝 ("Trong xưng Hoàng đế, Ngoài xưng Quốc vương")',
    category: 'imperial-naming',
    eraScope: 'Xuyên suốt lịch sử bang giao Đại Cồ Việt – Đại Việt – Việt Nam (968 – 1885)',
    coreDefinition:
      'Đường lối ngoại giao mềm dẻo mà kiên quyết độc lập của các vương triều Việt Nam (và một số giai đoạn Cao Ly, Nhật Bản): đối với quốc dân và các nước lân bang Đông Nam Á thì xưng "Hoàng đế", đặt niên hiệu riêng, ban chiếu chỉ thiên tử; nhưng trong quốc thư bang giao với thiên triều phương Bắc (Tống, Nguyên, Minh, Thanh) thì nhận sắc phong "An Nam Quốc vương / Việt Nam Quốc vương" để giữ hòa hiếu biên cương.',
    hierarchyOrComparison:
      'Vừa giữ vững thực chất độc lập chủ quyền tuyệt đối ("Nam quốc sơn hà Nam đế cư", "Từ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập / Cùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương"), vừa hóa giải cái cớ xâm lược của các đế chế khổng lồ sát vách ngay sau khi đánh bại họ trên chiến trường.',
    concreteExamples: [
      'Ngay sau khi đánh tan 29 vạn quân Thanh mùa xuân 1789, Hoàng đế Quang Trung vẫn cử phái đoàn (và giả vương) sang chúc thọ Càn Long 80 tuổi để buộc nhà Thanh công nhận chính thức vương triều Tây Sơn, tránh binh đao cho nhân dân.',
    ],
    relatedCountryIsos: ['VNM', 'CHN'],
    relatedWarIds: ['song-dai-viet-war-1075', 'lam-son-uprising', 'tay-son-qing-war'],
  },
  {
    id: 'ky-huy',
    term: 'Phép Kỵ húy (Kiêng tên thật của Đế vương & Tổ tiên)',
    hanVietOrOrigin: '避諱 (Naming Taboo)',
    category: 'imperial-naming',
    eraScope: 'Phong kiến Việt Nam, Trung Hoa, Triều Tiên',
    coreDefinition:
      'Luật lệ cấm thần dân nói, viết hoặc đặt tên địa danh/người trùng với chữ tên thật (ngự danh/tên húy) của Hoàng đế, Hoàng hậu và các bậc tiên đế; khi chép sách hoặc đi thi gặp chữ húy phải đổi sang chữ đồng nghĩa ("cải tự"), bớt một nét bút ("khuyết bút") hoặc đọc trại âm.',
    hierarchyOrComparison:
      'Là công cụ quan trọng giúp các nhà sử học hiện đại giám định niên đại văn bản, sắc phong, bia đá cổ (nhìn chữ viết bớt nét có thể biết chính xác tấm bia khắc dưới đời vua nào!). Đồng thời giải thích nguồn gốc hàng loạt cách phát âm biến âm của người Việt (ví dụ: kiêng tên Chúa Nguyễn Hoàng nên đọc "hoàng" → "huỳnh"; kiêng tên bà Tống Thị Lan nên "lan" → "lơn"; kiêng Vua Cảnh Thịnh Nguyễn Quang Toản nên "toản" → "tuyển"; kiêng Hoàng hậu Hồ Thị Hoa nên "hoa" → "huê", cầu Hoa → cầu Bông).',
    concreteExamples: [
      'Thời nhà Trần kiêng tên Trần Cảnh nên đổi "cảnh" thành "kiểng"; kiêng tên Trần Liễu nên "Phù Liễu" đổi thành "Phù Lưu".',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'KOR'],
    relatedWarIds: [],
  },

  // ======================== 2. QUAN CHẾ, LỤC BỘ & KHOA CỬ (7 MỤC) ========================
  {
    id: 'tam-cong-cuu-khanh',
    term: 'Chế độ Tam Công – Cửu Khanh',
    hanVietOrOrigin: '三公九卿 (Three Excellencies and Nine Ministers)',
    category: 'court-institutions',
    eraScope: 'Nhà Tần – Tây Hán – Đông Hán & Giai đoạn đầu Đinh – Tiền Lê – Lý tại Việt Nam',
    coreDefinition:
      'Mô hình tổ chức chính phủ trung ương cổ đại gồm 3 chức đại thần tối cao (Tam Công) bàn định đại sự cùng 9 vị bộ trưởng phụ trách công việc chuyên môn và hoàng cung (Cửu Khanh).',
    hierarchyOrComparison:
      'Thời Tần – Tây Hán, Tam Công gồm: (1) Thừa tướng / Tư đồ (đứng đầu hành chính bách quan), (2) Thái úy / Tư mã (đứng đầu quân sự toàn quốc – như Thái úy Lý Thường Kiệt đời Lý!), (3) Ngự sử đại phu / Tư không (đứng đầu giám sát pháp luật và công trình). Dưới Tam Công là Cửu Khanh (Thái thường coi lễ tế, Quang lộc huân coi cấm vệ, Đình úy coi xét xử án, Đại hồng lô coi ngoại giao, Đại tư nông coi tài chính lương thực...).',
    concreteExamples: [
      'Triều Lý – Trần ở Đại Việt đặt các chức Thái sư (Trần Thủ Độ), Thái phó, Thái bảo (Tam thái) và Thái úy (Lý Thường Kiệt, Tô Hiến Thành) nắm trọng trách quân quốc.',
    ],
    relatedCountryIsos: ['CHN', 'VNM'],
    relatedWarIds: ['qin-unification-wars', 'han-xiongnu-war', 'song-dai-viet-war-1075'],
  },
  {
    id: 'tam-tinh-luc-bo',
    term: 'Chế độ Tam Tỉnh – Lục Bộ (Lại – Hộ – Lễ – Binh – Hình – Công)',
    hanVietOrOrigin: '三省六部 (Three Departments and Six Ministries)',
    category: 'court-institutions',
    eraScope: 'Hoàn thiện thời Tùy – Đường (TK 6–10) & Lê Thánh Tông cải cách năm 1466 tại Đại Việt',
    coreDefinition:
      'Bộ máy hành chính phân quyền khoa học bậc nhất thế giới trung đại, chia quyền Tể tướng ra làm 3 Tỉnh kiểm soát lẫn nhau và 6 Bộ chuyên trách mọi mặt quản trị quốc gia.',
    hierarchyOrComparison:
      'Cơ chế "Tam Tỉnh" thời Đường giống phân quyền lập pháp – thẩm định – hành pháp: (1) Trung Thư Tỉnh (khởi thảo chiếu lệnh), (2) Môn Hạ Tỉnh (thẩm duyệt, có quyền bác bỏ trả lại nếu thấy bất hợp lý!), (3) Thượng Thư Tỉnh (thi hành qua 6 Bộ). LỤC BỘ gồm: Bộ Lại (nhân sự, bổ nhiệm quan lại), Bộ Hộ (tài chính, thuế khóa, ruộng đất, hộ khẩu), Bộ Lễ (nghi lễ, giáo dục, khoa cử, ngoại giao), Bộ Binh (quân đội, tuyển binh, vũ khí), Bộ Hình (luật pháp, xét xử), Bộ Công (đê điều, xây dựng cung thành, xưởng thợ).',
    concreteExamples: [
      'Cuộc đại cải cách Hồng Đức của Vua Lê Thánh Tông (1460–1497) bãi bỏ Tể tướng, đặt trực tiếp 6 Bộ do 6 Thượng thư đứng đầu kèm Lục Khoa giám sát đối ứng từng Bộ.',
    ],
    relatedCountryIsos: ['CHN', 'VNM', 'KOR'],
    relatedWarIds: ['an-lushan-rebellion'],
  },
  {
    id: 'noi-cac-quan-co-xu',
    term: 'Nội Các & Quân Cơ Xứ (Đỉnh cao Tập quyền Hoàng đế Minh – Thanh – Nguyễn)',
    hanVietOrOrigin: '內閣 & 軍機處 (Grand Secretariat & Grand Council)',
    category: 'court-institutions',
    eraScope: 'Nhà Minh (từ 1380), Nhà Thanh (từ Ung Chính 1729) & Cải cách Vua Minh Mạng (1820–1834)',
    coreDefinition:
      'Các cơ quan thư ký tham mưu tối mật nằm sát cạnh Hoàng đế sau khi chức Thừa tướng / Tể tướng bị bãi bỏ vĩnh viễn nhằm ngăn chặn quyền thần lấn át ngai vàng.',
    hierarchyOrComparison:
      'Năm 1380 Minh Thái Tổ bãi bỏ Trung thư tỉnh và chức Thừa tướng, đến thời Minh Thành Tổ lập "Nội Các" gồm các Đại học sĩ giúp vua soạn "phiếu nghĩ" (dự thảo lời phê). Năm 1729 Vua Ung Chính nhà Thanh lập thêm "Quân Cơ Xứ" ngay sát tẩm cung Càn Thanh để điều hành chiến sự Tây Bắc tuyệt mật, biến Nội Các thành cơ quan hành chính thường vụ. Học tập và bản địa hóa sáng tạo mô hình này, năm 1829–1834 Vua Minh Mạng lập cả Nội Các lẫn Cơ Mật Viện (4 đại thần trọng yếu bàn việc quân cơ – biên giới dưới sự chủ trì trực tiếp của Hoàng đế).',
    concreteExamples: [
      'Cơ Mật Viện triều Nguyễn tại Huế là cơ quan tối cao hoạch định quốc phòng và bang giao từ thời Minh Mạng đến phong trào Cần Vương (Tôn Thất Thuyết).',
    ],
    relatedCountryIsos: ['CHN', 'VNM'],
    relatedWarIds: ['jingnan-campaign'],
  },
  {
    id: 'luong-dau-vua-le-chua-trinh',
    term: 'Thể chế Lưỡng đầu "Vua Lê – Chúa Trịnh" & Cục diện Đàng Ngoài – Đàng Trong',
    hanVietOrOrigin: 'Lê Hoàng trị vị (Ngôi danh nghĩa) – Trịnh Vương cầm quyền (Thực quyền Phủ liêu)',
    category: 'court-institutions',
    eraScope: '1593 – 1786 (Thời Lê Trung Hưng tại Đại Việt)',
    coreDefinition:
      'Cấu trúc chính trị song trùng độc đáo kéo dài gần 200 năm ở Đại Việt: Hoàng đế nhà Hậu Lê vẫn ngự tại Cung điện Thăng Long giữ ngôi chính thống, đặt niên hiệu, chủ trì tế Nam Giao và tiếp sứ thần; trong khi mọi quyền bính quân sự, tài chính, bổ nhiệm quan lại nằm ở Phủ Chúa Trịnh ("Lục Phiên" song song với "Lục Bộ" của triều Lê).',
    hierarchyOrComparison:
      'Cùng lúc đó ở phía Nam sông Gianh (Đàng Trong), các Chúa Nguyễn tuy trên danh nghĩa vẫn dùng ấn và niên hiệu Vua Lê ("Phù Lê diệt Mạc / chống Trịnh") nhưng thực chất xây dựng một chính quyền độc lập tự chủ mở cõi từ Thuận Quảng tới đồng bằng sông Cửu Long. Thể chế Vua Lê – Chúa Trịnh có nét tương đồng thú vị với mô hình Thiên Hoàng (Kyoto) – Tướng quân Shogun (Edo) tại Nhật Bản cùng thời kỳ!',
    concreteExamples: [
      'Năm 1786 Nguyễn Huệ kéo quân Tây Sơn ra Bắc với danh nghĩa "Phù Lê diệt Trịnh", chấm dứt hơn hai thế kỷ phân liệt Trịnh – Nguyễn.',
    ],
    relatedCountryIsos: ['VNM', 'JPN'],
    relatedWarIds: ['tay-son-qing-war'],
  },
  {
    id: 'khoa-cu-tam-khoi',
    term: 'Khoa cử Nho học & Danh hiệu Tam Khôi (Trạng nguyên – Bảng nhãn – Thám hoa)',
    hanVietOrOrigin: '科舉 • 狀元 – 榜眼 – 探花 (Imperial Examination & Top Three Laureates)',
    category: 'court-institutions',
    eraScope: 'Tùy – Đường đến 1905 (Trung Quốc) & 1075 (Lý Nhân Tông) đến 1919 (Khoa thi cuối cùng ở Huế)',
    coreDefinition:
      'Hệ thống thi tuyển công chức quốc gia bằng tài năng học vấn thay vì huyết thống quý tộc cha truyền con nối – bước tiến lớn của văn minh hành chính Đông Á từng truyền cảm hứng cho chế độ thi tuyển công chức hiện đại ở châu Âu thế kỷ 18–19.',
    hierarchyOrComparison:
      'Trải qua 3 cấp thi lớn (Tam trường): (1) Thi Hương ở địa phương → đỗ Cử nhân (Hương cống) và Tú tài (Sinh đồ); (2) Thi Hội ở Kinh đô do Bộ Lễ tổ chức → đỗ貢 sĩ / Trúng cách; (3) Thi Đình (Đình đối) trong Hoàng cung do đích thân Hoàng đế ra đề sách văn hỏi việc trị nước → phân 3 bậc Tiến sĩ: Đệ nhất giáp Tiến sĩ cập đệ gồm đúng 3 vị đứng đầu gọi là TAM KHÔI (1. Trạng nguyên, 2. Bảng nhãn, 3. Thám hoa); Đệ nhị giáp gọi là Hoàng giáp; Đệ tam giáp là Đồng tiến sĩ xuất thân. Những người đỗ Tiến sĩ được khắc tên lên Bia Đá Văn Miếu – Quốc Tử Giám và lễ Vinh quy bái tổ.',
    concreteExamples: [
      'Việt Nam mở khoa thi đầu tiên năm 1075 (Lê Văn Thịnh đỗ đầu), đặt danh hiệu Tam Khôi năm 1247 thời Trần Thái Tông (Trạng nguyên 13 tuổi Nguyễn Hiền, Bảng nhãn Lê Văn Hưu – tác giả Đại Việt sử ký); Trạng Trình Nguyễn Bỉnh Khiêm, Lưỡng quốc Trạng nguyên Mạc Đĩnh Chi; riêng Triều Nguyễn thực hiện lệ "Tứ bất lập" không lấy danh hiệu Trạng nguyên (cao nhất là Đình nguyên Bảng nhãn/Thám hoa/Hoàng giáp).',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'KOR'],
    relatedWarIds: [],
  },
  {
    id: 'ngu-su-dai-do-sat-vien',
    term: 'Ngự Sử Đài & Đô Sát Viện (Định chế Thanh tra & Can gián Hoàng đế)',
    hanVietOrOrigin: '御史臺 & 都察院 (Censorate)',
    category: 'court-institutions',
    eraScope: 'Tần – Hán – Đường – Minh – Thanh & Lý – Trần – Lê – Nguyễn',
    coreDefinition:
      'Nhánh quyền lực giám sát độc lập trong nhà nước quân chủ Đông Á: các quan Ngự sử và Ngôn quan tuy phẩm hàm không quá cao nhưng được trao đặc quyền "phong văn tấu sự" – trực tiếp đàn hặc tham quan ô lại kể cả vương công đại thần và thẳng thắn dâng sớ can gián lỗi lầm của chính Hoàng đế.',
    hierarchyOrComparison:
      'Thời Lê Thánh Tông thiết lập hệ thống giám sát hai chiều chặt chẽ: Ngự Sử Đài ở trung ương, 13 đạo Giám sát ngự sử thanh tra địa phương và Lục Khoa giám sát trực tiếp Lục Bộ. Thời Minh – Nguyễn nâng lên thành Đô Sát Viện.',
    concreteExamples: [
      'Trung thần Chu Văn An đời Trần Dụ Tông dâng "Thất trảm sớ" xin chém 7 tên gian thần quyền thế rồi treo ấn từ quan về núi Phượng Hoàng dạy học.',
    ],
    relatedCountryIsos: ['VNM', 'CHN'],
    relatedWarIds: [],
  },
  {
    id: 'senatus-consul-la-ma',
    term: 'Viện Nguyên Lão (Senatus), Quan Chấp Chính (Consul) & Quan Độc Tài (Dictator) La Mã',
    hanVietOrOrigin: 'SPQR – Senatus Populusque Romanus ("Viện Nguyên lão và Nhân dân La Mã")',
    category: 'court-institutions',
    eraScope: 'Cộng hòa La Mã (509 TCN – 27 TCN)',
    coreDefinition:
      'Cấu trúc hiến chế Cộng hòa kìm chế quyền lực tinh vi giúp La Mã ngăn chặn độc tài cá nhân suốt gần 5 thế kỷ đồng thời mở rộng thành siêu cường Địa Trung Hải.',
    hierarchyOrComparison:
      'Hàng năm Đại hội công dân bầu ra 2 QUAN CHẤP CHÍNH (Consul) nắm quyền hành pháp và thống lĩnh quân đoàn với nhiệm kỳ chỉ đúng 1 năm và mỗi người đều có quyền phủ quyết ("Veto" – tiếng Latin nghĩa là "Tôi cấm!") quyết định của người kia; song hành với Quan Bảo dân (Tribune of the Plebs) bảo vệ bình dân và VIỆN NGUYÊN LÃO (Senate – 300 đến 600 cựu quan chức suốt đời) kiểm soát ngân khố cùng đối ngoại. Chỉ khi quốc gia lâm nguy sinh tử (như khi Hannibal hủy diệt quân La Mã ở Cannae), Viện Nguyên lão mới bổ nhiệm một QUAN ĐỘC TÀI (Dictator – như Fabius Maximus hay Cincinnatus) nắm toàn quyền tối đa đúng 6 tháng rồi bắt buộc phải trả lại quyền lực!',
    concreteExamples: [
      'Năm 44 TCN khi Julius Caesar tự xưng "Dictator perpetuo" (Quan Độc tài trọn đời) phá vỡ giới hạn 6 tháng, các Nguyên lão Brutus và Cassius đã ám sát ông ngay tại Viện Nguyên lão, dẫn tới sự ra đời của Đế chế La Mã thời Augustus (27 TCN).',
    ],
    relatedCountryIsos: ['ITA'],
    relatedWarIds: ['second-punic-war', 'gallic-wars'],
  },

  // ======================== 3. TƯỚC HIỆU VUA CHÚA & QUÝ TỘC THẾ GIỚI (7 MỤC) ========================
  {
    id: 'ngu-dang-tuoc',
    term: 'Ngũ Đẳng Tước: Công – Hầu – Bá – Tử – Nam (Đông Á & Châu Âu)',
    hanVietOrOrigin: '公 – 侯 – 伯 – 子 – 男 ⇄ Duke – Marquess – Count/Earl – Viscount – Baron',
    category: 'global-royal-noble-titles',
    eraScope: 'Từ nhà Tây Chu (1046 TCN) & Phong kiến Châu Âu Trung – Cận đại đến Vương quốc Anh hiện đại',
    coreDefinition:
      'Hệ thống 5 bậc tước vị quý tộc kinh điển xuất phát từ chế độ phân phong chư hầu nhà Tây Chu và sau này được dùng làm hệ quy chiếu chuẩn xác để dịch hệ thống 5 bậc quý tộc phong kiến châu Âu.',
    hierarchyOrComparison:
      'Dưới Hoàng đế (Emperor) và Vương / Quốc vương (King / Prince) là 5 bậc: (1) CÔNG TƯỚC (Công / Quốc công / Quận công ⇄ Duke / Herzog: nắm đại lãnh địa hoặc tước phong công thần bậc nhất, như Hưng Đạo Vương, Nhân Quốc công, Công tước Wellington); (2) HẦU TƯỚC (Hầu ⇄ Marquess / Markgraf: vốn là thống lĩnh vùng phiên trấn biên thùy "March" ở châu Âu, hay An Viễn hầu, Trung Thành hầu); (3) BÁ TƯỚC (Bá ⇄ Count / Graf / Earl tại Anh); (4) TỬ TƯỚC (Tử ⇄ Viscount); (5) NAM TƯỚC (Nam ⇄ Baron). Dưới Nam tước ở châu Âu là Hiệp sĩ (Knight / Sir).',
    concreteExamples: [
      'Tại Đại Việt thời Lê – Nguyễn, trên Ngũ đẳng tước còn có các tước thân vương hoàng tộc: Thân vương → Quận vương → Quốc công → Quận công → Hầu → Bá → Tử → Nam.',
    ],
    relatedCountryIsos: ['VNM', 'CHN', 'GBR', 'FRA', 'DEU'],
    relatedWarIds: ['wu-yue-spring-autumn', 'hundred-years-war', 'napoleonic-wars'],
  },
  {
    id: 'shogun-daimyo-tenno',
    term: 'Thiên Hoàng (Tennō), Tướng Quân (Shōgun) & Lãnh Chúa Daimyō Nhật Bản',
    hanVietOrOrigin: '天皇 (Thiên Hoàng) • 征夷大將軍 (Chinh Di Đại Tướng Quân) • 大名 (Đại Danh)',
    category: 'global-royal-noble-titles',
    eraScope: '1185 (Mạc phủ Kamakura) – 1867 (Đại chính phụng hoàn cuối thời Edo)',
    coreDefinition:
      'Hệ thống phân tầng quyền lực quân phiệt – thần quyền kéo dài gần 700 năm tại Nhật Bản.',
    hierarchyOrComparison:
      'THIÊN HOÀNG (Tennō – ngự tại Kyoto, hậu duệ truyền thuyết của Nữ thần Mặt Trời Amaterasu, dòng họ duy nhất chưa từng bị thay thế triều đại) là nguyên thủ thiêng liêng tối cao ban sắc phong chính thống, nhưng thực quyền cai trị đất nước nằm trong tay SHŌGUN (Chinh Di Đại Tướng Quân – người đứng đầu chính quyền quân sự Mạc phủ / Bakufu qua 3 triều Kamakura, Ashikaga/Muromachi và Tokugawa; riêng thời Kamakura quyền lực còn nằm ở chức Chấp quyền Shikken họ Hōjō – người lãnh đạo đánh lui quân Nguyên Mông!). Dưới Shōgun là khoảng 250–300 DAIMYŌ (lãnh chúa phong kiến có đất phong thu hoạch từ 10.000 thạch thóc Koku trở lên) và tầng lớp võ sĩ chuyên nghiệp SAMURAI.',
    concreteExamples: [
      'Oda Nobunaga và Toyotomi Hideyoshi thống nhất Nhật Bản nhưng không mang họ Minamoto nên không xưng Shōgun (Hideyoshi nhận chức Quan bạch Kampaku & Thái chính đại thần), chỉ đến Tokugawa Ieyasu năm 1603 mới nhận tước Shōgun mở ra 264 năm Mạc phủ Edo.',
    ],
    relatedCountryIsos: ['JPN'],
    relatedWarIds: ['sengoku-jidai-sekigahara', 'imjin-war'],
  },
  {
    id: 'khagan-khan',
    term: 'Khả Hãn / Đại Hãn (Khagan) & Hãn (Khan) Thảo Nguyên Á – Âu',
    hanVietOrOrigin: '可汗 (Khả Hãn / Qaγan – "Hãn của các Hãn") & 汗 (Khan) • Trước đó Hung Nô gọi là Thiền Vu (單于)',
    category: 'global-royal-noble-titles',
    eraScope: 'TK 3 TCN (Thiền Vu Hung Nô) → Nhu Nhiên, Đột Quyết, Hồi Cốt → Đế quốc Mông Cổ (TK 13–17)',
    coreDefinition:
      'Tước hiệu tối cao của các nhà cai trị đế chế du mục thảo nguyên Nội Á, tương đương bậc Hoàng đế (Khagan / Đại Hãn) và Quốc vương chư hầu (Khan / Hãn).',
    hierarchyOrComparison:
      'Thời Hung Nô đối đầu nhà Hán, vua tối cao gọi là "Thiền Vu" (như Mặc Đốn Thiền Vu). Từ thế kỷ 4–6 người Tiên Ti, Nhu Nhiên và Đột Quyết dùng danh hiệu "Khả Hãn" (Khagan). Khi Đế quốc Mông Cổ phân thành 4 hãn quốc rộng lớn sau thời Mông Kha, chỉ có vị vua tối cao (như Thành Cát Tư Hãn, Oa Khoát Đài, Hốt Tất Liệt) giữ ngôi ĐẠI HÃN (Khagan / Yeke Qaγan), còn người đứng đầu Hãn quốc Kim Trướng ở Nga, Hãn quốc Y Nhi (Ilkhanate) ở Ba Tư và Hãn quốc Sát Hợp Đài ở Trung Á mang tước HÃN (Khan / Ilkhan – "Hãn phụ thuộc").',
    concreteExamples: [
      'Đường Thái Tông Lý Thế Dân sau khi thu phục Đông Đột Quyết năm 630 được các bộ tộc thảo nguyên tôn xưng là "Thiên Khả Hãn" (Khả Hãn của Trời).',
    ],
    relatedCountryIsos: ['MNG', 'CHN', 'KAZ', 'TUR'],
    relatedWarIds: ['han-xiongnu-war', 'mongol-conquests', 'dai-viet-mongol-wars'],
  },
  {
    id: 'pharaoh',
    term: 'Pharaoh ("Ngôi Nhà Vĩ Đại" – Vua-Thần Ai Cập Cổ Đại)',
    hanVietOrOrigin: 'Ai Cập cổ: pr-ꜥꜣ (Per-aa – nghĩa đen là "Cung điện Lớn") • Nসবিty (Vua Thượng & Hạ Ai Cập)',
    category: 'global-royal-noble-titles',
    eraScope: '~3100 TCN (Narmer thống nhất Thượng – Hạ Ai Cập) – 30 TCN (Cleopatra VII)',
    coreDefinition:
      'Danh hiệu tôn kính chỉ Quốc vương Ai Cập cổ đại – người được tôn sùng không chỉ là nguyên thủ trần thế mà còn là hiện thân sống của thần chim ưng Horus trên mặt đất và hóa thân thành thần Osiris cõi vĩnh hằng sau khi băng hà, giữ trật tự vũ trụ "Ma’at" và lũ lụt màu mỡ của sông Nile.',
    hierarchyOrComparison:
      'Trong Cổ và Trung Vương quốc, vua Ai Cập thực chất gọi là "Nesu-Bity" (Vua của Cây cói Thượng Ai Cập và Con ong Hạ Ai Cập, đội Vương miện kép Trắng – Đỏ Pschent), còn "Per-aa" ban đầu chỉ có nghĩa là "Hoàng cung" (giống như cách nói "Bệ hạ / Triều đình" ở phương Đông). Phải từ Vương triều thứ 18 Tân Vương quốc (thời Thutmose III – Akhenaten ~1450 TCN), từ "Pharaoh" mới chính thức dùng để gọi trực tiếp bản thân nhà vua! Mỗi Pharaoh sở hữu bộ 5 vương hiệu thiêng liêng viết trong khung bầu dục Cartouche.',
    concreteExamples: [
      'Nữ Pharaoh Hatshepsut, Pharaoh chiến binh Thutmose III (tác giả chiến thắng Megiddo 1457 TCN), Ramesses II Đại đế (hiệp ước hòa bình Kadesh) và Nữ hoàng cuối cùng Cleopatra VII.',
    ],
    relatedCountryIsos: ['EGY'],
    relatedWarIds: ['battle-of-megiddo', 'egyptian-hittite-kadesh'],
  },
  {
    id: 'caesar-augustus-tsar-kaiser',
    term: 'Caesar, Augustus, Basileus, Kaiser & Tsar (Sa Hoàng) – Gia Phả Danh Hiệu La Mã',
    hanVietOrOrigin: 'Họ riêng của Gaius Julius Caesar trở thành từ chỉ "Hoàng đế" trong hàng chục ngôn ngữ châu Âu',
    category: 'global-royal-noble-titles',
    eraScope: '27 TCN (Augustus) – 1917/1918 (Sự cáo chung của Sa hoàng Nga & Hoàng đế Đức – Áo)',
    coreDefinition:
      'Sự chuyển hóa kỳ diệu bậc nhất lịch sử ngôn ngữ chính trị: tên gia tộc "Caesar" và tôn hiệu "Augustus" (Đấng Tôn Nghiêm) cùng chức danh thống lĩnh "Imperator" (gốc của từ Emperor) của La Mã trở thành biểu tượng quyền lực đế quốc suốt 20 thế kỷ.',
    hierarchyOrComparison:
      'Thời Tứ Đế chế La Mã (Diocletian năm 293), hai hoàng đế chính xưng là AUGUSTUS và hai phó hoàng đế kế vị xưng là CAESAR. Khi Tây La Mã sụp đổ (476): (1) Đông La Mã / Byzantine chuyển sang tiếng Hy Lạp gọi hoàng đế là BASILEUS; (2) Đế quốc La Mã Thần thánh và Đế quốc Đức – Áo biến âm tiếng Latin "Caesar" (phát âm cổ /kae-sar/) thành KAISER; (3) Bulgaria, Serbia và đặc biệt là nước Nga (từ Ivan IV Bạo chúa năm 1547 tuyên bố Moskva là "La Mã thứ Ba") biến âm "Caesar" thành TSAR (Sa Hoàng); đến năm 1721 Pyotr Đại đế đổi thêm tước hiệu chính thức sang IMPERATOR toàn Nga!',
    concreteExamples: [
      'Ngay cả các Sultan Ottoman sau khi hạ thành Constantinople năm 1453 cũng tự xưng thêm danh hiệu "Kayser-i Rûm" (Caesar của La Mã)!',
    ],
    relatedCountryIsos: ['ITA', 'GRC', 'DEU', 'AUT', 'RUS', 'TUR'],
    relatedWarIds: ['gallic-wars', 'fall-of-constantinople', 'world-war-i'],
  },
  {
    id: 'caliph-sultan-shah-emir',
    term: 'Phân biệt Khalip (Caliph), Sultan, Shah (Shahanshah) & Emir',
    hanVietOrOrigin: 'خليفة (Khalīfah) • سلطان (Sulṭān) • شاهنشاه (Shāhanshāh) • أمير (Amīr)',
    category: 'global-royal-noble-titles',
    eraScope: '632 SCN (Sau khi Tiên tri Muhammad qua đời) – Thế kỷ 20/21',
    coreDefinition:
      'Bốn danh hiệu quyền lực tối cao thường gặp nhất trong lịch sử Trung Đông, Bắc Phi, Trung Á và Nam Á nhưng mang bản chất tôn giáo – thế tục hoàn toàn khác nhau.',
    hierarchyOrComparison:
      '(1) KHALIP (Caliph – nghĩa là "Người kế vị" Tiên tri Muhammad): Thủ lĩnh tối cao cả về TÔN GIÁO lẫn chính trị của toàn thể cộng đồng tín đồ Hồi giáo (Ummah) qua 4 Khalip Chính thống Rashidun, triều Umayyad (Damascus), Abbasid (Baghdad) và Ottoman (đến 1924); (2) SULTAN (nghĩa gốc tiếng Ả Rập là "Quyền uy / Sức mạnh"): Quốc vương nắm quyền lực quân sự – thế tục độc lập mà không đòi hỏi huyết thống bộ tộc Quraysh của Tiên tri (như Sultan Saladin, Vương triều Mamluk, Sultan Delhi, Sultan Ottoman); (3) SHAH / SHAHANSHAH ("Vua của các Vua" – gốc Ba Tư cổ): Hoàng đế truyền thống của hệ văn hóa Ba Tư – Iran (từ Cyrus/Darius, Sassanid đến Safavid và Pahlavi 1979); (4) EMIR (Amir – "Tư lệnh / Tiểu vương"): Thống đốc quân sự hoặc nguyên thủ một tiểu vương quốc (Emirate, như UAE hay Emir Timur / Thiếp Mộc Nhi).',
    concreteExamples: [
      'Sultan Mehmed II chinh phục Constantinople mang tước Sultan + Padishah; đến năm 1517 Sultan Selim I chinh phục Ai Cập tiếp nhận thêm ngôi Khalip Hồi giáo cho Đế quốc Ottoman.',
    ],
    relatedCountryIsos: ['SAU', 'IRQ', 'IRN', 'TUR', 'EGY'],
    relatedWarIds: ['early-muslim-conquests', 'the-crusades', 'fall-of-constantinople'],
  },
  {
    id: 'elector-holy-roman-emperor',
    term: 'Hoàng đế La Mã Thần thánh & Bảy Tuyển Hầu Tước (Prince-Electors)',
    hanVietOrOrigin: 'Sacrum Imperium Romanum • Kurfürsten (Sắc chỉ Vàng Golden Bull năm 1356)',
    category: 'global-royal-noble-titles',
    eraScope: '800 / 962 – 1806 (Trung Âu: Đức, Áo, Séc, Bắc Ý, Hà Lan)',
    coreDefinition:
      'Khác với chế độ cha truyền con nối tự động ở Anh hay Pháp, ngôi Hoàng đế Đế quốc La Mã Thần thánh về mặt hiến định là chế độ QUÂN CHỦ BẦU CỬ do một hội đồng 7 (sau tăng lên 9) vị đại vương công gọi là Tuyển hầu tước bỏ phiếu bầu ra.',
    hierarchyOrComparison:
      'Theo Sắc chỉ Vàng năm 1356 của Hoàng đế Karl IV, 7 Tuyển hầu tước gồm 3 Tổng giám mục (Mainz, Trier, Köln) và 4 vương công thế tục (Quốc vương Bohemia, Hành cung Bá tước vùng Rhine, Công tước Sachsen và Phiên hầu tước Brandenburg – tiền thân Vương quốc Phổ). Dù từ năm 1438 gia tộc Habsburg (Áo) liên tục đắc cử gần như cha truyền con nối, cấu trúc liên bang lỏng lẻo hàng trăm tiểu quốc tự trị này khiến Voltaire nhận xét hóm hỉnh: "Không thần thánh, không La Mã, mà cũng chẳng phải một đế chế thống nhất" – cho tới khi bị Napoleon giải thể sau chiến thắng Austerlitz (1805–1806).',
    concreteExamples: [
      'Mâu thuẫn Tôn giáo giữa các Tuyển hầu tước Tin Lành và Hoàng đế Habsburg Công giáo đã châm ngòi cho Chiến tranh Ba Mươi Năm (1618–1648).',
    ],
    relatedCountryIsos: ['DEU', 'AUT', 'CZE'],
    relatedWarIds: ['thirty-years-war', 'napoleonic-wars'],
  },

  // ======================== 4. BINH CHẾ & ĐỘI HÌNH QUÂN SỰ KINH ĐIỂN (8 MỤC) ========================
  {
    id: 'ngu-binh-u-nong',
    term: 'Binh chế "Ngụ binh ư nông" (Gửi binh ở nhà nông)',
    hanVietOrOrigin: '寓兵於農 • Đỉnh cao thời Lý – Trần – Lê Sơ tại Đại Việt',
    category: 'military-systems',
    eraScope: 'Thế kỷ 11 – Thế kỷ 18 (Đại Việt)',
    coreDefinition:
      'Chính sách quốc phòng kiệt xuất giải quyết bài toán cốt tử của một quốc gia quy mô dân số vừa phải nằm sát siêu cường phương Bắc: thời bình chia quân lính chính quy làm nhiều phiên luân lưu về quê cày ruộng tự túc lương thực (không làm cạn ngân khố triều đình); khi có giặc ngoại xâm lập tức tổng động viên toàn bộ trai tráng đã đăng ký sổ "Hoàng nam" thành đại quân hàng chục vạn người thiện chiến chỉ trong vài tuần.',
    hierarchyOrComparison:
      'Thời Trần kết hợp quân Cấm vệ tinh nhuệ ở Thăng Long (Thánh Dực quân thích chữ "Sát Thát"), lộ quân địa phương và hương binh – quân vương hầu, giúp Đại Việt chỉ khoảng 4–5 triệu dân có thể huy động tới 20–30 vạn quân đánh bại 50 vạn đại quân Nguyên Mông. Thời Lê Thánh Tông chia quân Ngũ phủ làm 5 phiên: 1 phiên tại ngũ luyện tập, 4 phiên về làm ruộng!',
    concreteExamples: [
      'Lời di huấn của Trần Hưng Đạo năm 1300: "Quân cốt tinh nhuệ, không cốt đông... Khoan thư sức dân để làm kế sâu rễ bền gốc, đó là thượng sách giữ nước".',
    ],
    relatedCountryIsos: ['VNM'],
    relatedWarIds: ['song-dai-viet-war-1075', 'dai-viet-mongol-wars', 'lam-son-uprising'],
  },
  {
    id: 'bat-ky-man-thanh',
    term: 'Chế độ Bát Kỳ (Tám Lá Cờ Quân – Dân Hợp Nhất Của Mãn Thanh)',
    hanVietOrOrigin: '八旗 (Eight Banners – Jakūn Gūsa) • Sáng lập bởi Thanh Thái Tổ Nỗ Nhĩ Cáp Xích (1601–1615)',
    category: 'military-systems',
    eraScope: '1615 – 1911 (Hậu Kim & Triều Thanh)',
    coreDefinition:
      'Hệ thống tổ chức xã hội – hành chính – quân sự hợp nhất toàn bộ tộc người Nữ Chân (Mãn Châu), sau mở rộng thêm Bát Kỳ Mông Cổ và Bát Kỳ Hán Quân thành 24 Kỳ tinh nhuệ chinh phục toàn cõi Trung Hoa.',
    hierarchyOrComparison:
      'Gồm 4 màu cờ cơ bản (Vàng – Hoàng, Trắng – Bạch, Đỏ – Hồng, Xanh – Lam) chia thành cờ Thuần màu ("Chính") và cờ Có viền ("Tương"): Thượng Tam Kỳ do đích thân Hoàng đế thống lĩnh (Chính Hoàng kỳ, Tương Hoàng kỳ, Chính Bạch kỳ) và Hạ Ngũ Kỳ do các Thân vương nắm giữ (Tương Bạch, Chính Hồng, Tương Hồng, Chính Lam, Tương Lam). Cứ 300 hộ hợp thành 1 Ngưu lục (Niru), 5 Ngưu lục thành 1 Giáp lạt, 5 Giáp lạt thành 1 Cố sơn (1 Kỳ ~7.500 chiến binh kỵ xạ).',
    concreteExamples: [
      'Thế kỷ 17 kỵ binh Bát Kỳ bách chiến bách thắng tiến qua Sơn Hải Quan (1644), nhưng sau hơn một thế kỷ hưởng bổng lộc thái bình đã suy thoái sức chiến đấu, bị quân Tây Sơn đánh tan năm 1789 và phải dựa vào Tương Quân – Hoài Quân người Hán để dẹp Thái Bình Thiên Quốc.',
    ],
    relatedCountryIsos: ['CHN'],
    relatedWarIds: ['tay-son-qing-war', 'first-opium-war', 'taiping-rebellion'],
  },
  {
    id: 'tumen-thap-phan-mong-co',
    term: 'Hệ thống Thập phân Kỵ binh Mông Cổ (Arban – Jagun – Mingghan – Tumen)',
    hanVietOrOrigin: 'Vạn hộ (Tumen – 10.000) • Thiên hộ (Mingghan – 1.000) • Bách hộ (Jagun – 100) • Thập hộ (Arban – 10)',
    category: 'military-systems',
    eraScope: '1206 – TK 15 (Đế quốc Mông Cổ)',
    coreDefinition:
      'Cải cách tổ chức quân đội căn bản của Thành Cát Tư Hãn: xóa bỏ ranh giới bộ lạc truyền thống để trộn lẫn chiến binh các bộ tộc vào hệ thống thập phân 10 – 100 – 1.000 – 10.000 với kỷ luật thép và thăng tiến hoàn toàn theo chiến công.',
    hierarchyOrComparison:
      'Mỗi kỵ binh Mông Cổ có 3–5 con ngựa cái dự bị để đổi lưng liên tục trên đường hành quân 100 km/ngày mà không cần xe hậu cần chậm chạp, trang bị cung kép hồi lực bắn xa hơn 300 m. Một TUMEN (Vạn hộ = 10.000 kỵ binh) thực chất là một sư đoàn kỵ binh độc lập tự chủ tác chiến, phối hợp bởi đội Kheshig (10.000 Cấm vệ kiêm học viện đào tạo tướng lĩnh của Đại Hãn).',
    concreteExamples: [
      'Chỉ với 2 Tumen (20.000 kỵ binh), hai danh tướng Tốc Bất Đài và Triết Biệt đã thực hiện cuộc trinh sát vũ trang vĩ đại vòng quanh biển Caspi (1220–1223) đánh bại hàng loạt đạo quân Gruzia, Kipchak và vương công Nga tại sông Kalka.',
    ],
    relatedCountryIsos: ['MNG'],
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
  },
  {
    id: 'phalanx-sarissa',
    term: 'Đội hình Phalanx Hoplite Hy Lạp & Phalanx Giáo dài Sarissa Macedonia',
    hanVietOrOrigin: 'Φάλαγξ (Phalanx – Khối nhím giáo đồng tâm)',
    category: 'military-systems',
    eraScope: 'TK 7 TCN – 168 TCN (Hy Lạp cổ đại & Đế chế Macedonia thời Philip II – Alexander Đại đế)',
    coreDefinition:
      'Đội hình bộ binh nặng xếp khít vai kề vai sâu từ 8 đến 16 hàng: khiên tròn lớn Hoplon của người đứng bên phải che nửa người cho đồng đội bên trái, biến toàn khối quân thành bức tường đồng giáo sắt không thể xuyên thủng từ chính diện.',
    hierarchyOrComparison:
      'Vua Philip II và con trai là Alexander Đại đế đã cách mạng hóa Phalanx truyền thống thành PHALANX MACEDONIA (Syntagma 16 × 16 = 256 người): thay giáo ngắn 2,5 m bằng cây trường thương gỗ sồi SARISSA dài tới 5,5 – 6,5 mét! Năm hàng đầu tiên hạ giáo tạo ra rừng mũi nhọn vươn xa hơn mọi đối thủ để ghim chặt chính diện quân Ba Tư ("cái đe"), tạo thời cơ cho Kỵ binh Chiến hữu Hetairoi của Alexander bọc sườn tung đòn quyết định ("chiếc búa"). Điểm yếu duy nhất của Phalanx là rất khó xoay trở trên địa hình gồ ghề đồi núi và dễ vỡ nếu bị đánh thọc vào sườn (như trước Quân đoàn La Mã ở trận Pydna 168 TCN).',
    concreteExamples: [
      'Chiến thuật "Búa và Đe" bằng Phalanx Sarissa + Kỵ binh Hetairoi đã giúp Alexander Đại đế toàn thắng tại Granicus, Issus và Gaugamela (331 TCN).',
    ],
    relatedCountryIsos: ['GRC', 'MKD'],
    relatedWarIds: ['greco-persian-wars', 'peloponnesian-war', 'alexander-conquests'],
  },
  {
    id: 'roman-legion-manipulus',
    term: 'Quân đoàn La Mã (Roman Legion – Đội hình Ô bàn cờ Manipulus & Cohors)',
    hanVietOrOrigin: 'Legio Romana (~4.800 – 5.200 bộ binh nặng chính quy + kỵ binh & quân trợ chiến Auxilia)',
    category: 'military-systems',
    eraScope: 'TK 4 TCN – TK 5 SCN (Cộng hòa & Đế chế La Mã)',
    coreDefinition:
      'Tổ chức quân sự chuyên nghiệp, linh hoạt và tiêu chuẩn hóa cao nhất thế giới cổ đại, khắc phục hoàn toàn tính cứng nhắc của đội hình Phalanx Hy Lạp nhờ chia nhỏ thành các khối tự chủ xoay trở trên mọi địa hình.',
    hierarchyOrComparison:
      'Thay vì một khối đặc duy nhất, Quân đoàn La Mã xếp thành 3 tuyến ô bàn cờ xen kẽ ("Triplex Acies" gồm các đơn vị Manipulus 120 người và sau cải cách Marius 107 TCN là 10 tiểu đoàn COHORS 480 người do các Đại đội trưởng Centurion dày dạn chỉ huy). Khi xung trận, lính Legion ném 2 loạt lao nặng PILUM (mũi sắt mềm cố ý uốn cong khi cắm vào khiên địch khiến địch không thể rút ra và phải vứt bỏ khiên!), rồi lập tức rút đoản kiếm hai lưỡi GLADIUS và khiên cong chữ nhật SCUTUM (có thể ghép kín thành mai rùa "Testudo" chống mưa tên) áp sát đâm cận chiến với kỷ luật thay tuyến luân phiên không biết mệt.',
    concreteExamples: [
      'Julius Caesar chỉ huy các Quân đoàn danh tiếng (như Quân đoàn X Equestris) chinh phục toàn bộ xứ Gaul và thắng trận nội chiến Pharsalus.',
    ],
    relatedCountryIsos: ['ITA'],
    relatedWarIds: ['second-punic-war', 'gallic-wars', 'teutoburg-forest'],
  },
  {
    id: 'janissary-ottoman',
    term: 'Quân đoàn Cấm vệ Janissary (Yeniçeri – Bộ binh Súng hỏa mai Thường trực Đầu tiên)',
    hanVietOrOrigin: 'ينى چرى (Yeniçeri – nghĩa là "Tân Quân") • Tuyển từ chế độ Devshirme',
    category: 'military-systems',
    eraScope: '1363 – 1826 (Đế quốc Ottoman)',
    coreDefinition:
      'Đội quân bộ binh chuyên nghiệp thường trực đầu tiên ở châu Âu thời trung – cận đại, trực thuộc duy nhất cá nhân Sultan Ottoman và tiên phong ứng dụng đồng loạt súng hỏa mai cùng pháo binh công thành.',
    hierarchyOrComparison:
      'Tuyển chọn qua chế độ "Devshirme" (thu tuyển các thiếu niên Kitô giáo khỏe mạnh thông minh từ vùng Balkan đưa về Istanbul cải sang Hồi giáo, đào tạo quân sự – hành chính khắt khe, cấm kết hôn hay kinh doanh thời kỳ đầu để chỉ tuyệt đối trung thành với Sultan; những người xuất sắc nhất còn trở thành Đại Tể tướng Grand Vizier!). Janissary nhận lương tiền mặt đều đặn hàng quý, có quân nhạc hành quân Mehter đầu tiên trên thế giới và là mũi nhọn đột phá tường thành Constantinople 1453, Mohács 1526.',
    concreteExamples: [
      'Về cuối TK 18–19 Janissary trở thành tập đoàn bảo thủ chống lại hiện đại hóa quân đội, dẫn tới việc Sultan Mahmud II giải tán bằng vũ lực năm 1826 ("Sự biến Cát tường").',
    ],
    relatedCountryIsos: ['TUR'],
    relatedWarIds: ['fall-of-constantinople'],
  },
  {
    id: 'spanish-tercio',
    term: 'Đội hình Ô vuông Giáo dài – Súng hỏa mai Tercio Tây Ban Nha',
    hanVietOrOrigin: 'Tercio Español (~3.000 chiến binh kết hợp Pikemen & Arquebusiers/Musketeers)',
    category: 'military-systems',
    eraScope: '1534 – 1643 (Đế quốc Tây Ban Nha thời Habsburg thống trị chiến trường châu Âu)',
    coreDefinition:
      'Bước chuyển tiếp thiên tài từ thời đại vũ khí lạnh sang hỏa khí: kết hợp rừng giáo dài 5 mét ở trung tâm (bảo vệ xạ thủ khỏi kỵ binh địch xung phong) với 4 "tay áo" xạ thủ súng hỏa mai Arquebus / Musket ở bốn góc luân phiên bắn cuốn chiếu.',
    hierarchyOrComparison:
      'Nhờ sức mạnh hiệp đồng vừa có tường giáo chống kỵ binh vừa có hỏa lực đạn chì xuyên thủng giáp sắt hiệp sĩ, các Tercio Tây Ban Nha bất bại trên chiến trường châu Âu suốt hơn 100 năm (từ Pavia 1525 đến đầu Chiến tranh Ba Mươi Năm), chỉ nhường ngôi khi Vua Thụy Điển Gustavus Adolphus cải cách đội hình tuyến mỏng cơ động kết hợp pháo dã chiến nhẹ (Breitenfeld 1631 & Rocroi 1643).',
    concreteExamples: [
      'Cách phối hợp giáo – súng của Tercio có nét tương đồng chiến thuật với đội hình xe chiến + súng điểu thương thời Oda Nobunaga ở trận Nagashino (1575) tại Nhật Bản.',
    ],
    relatedCountryIsos: ['ESP', 'DEU', 'FRA'],
    relatedWarIds: ['thirty-years-war'],
  },
  {
    id: 'corps-darmee-napoleon',
    term: 'Hệ thống Quân đoàn Hợp thành Độc lập (Corps d’Armée) Của Napoleon',
    hanVietOrOrigin: 'Corps d’Armée (Mỗi Quân đoàn 20.000 – 35.000 quân gồm đầy đủ Bộ binh + Kỵ binh + Pháo binh + Công binh)',
    category: 'military-systems',
    eraScope: '1800 – 1815 (Các cuộc Chiến tranh Napoleon & Nền tảng tổ chức lục quân hiện đại toàn cầu)',
    coreDefinition:
      'Cuộc cách mạng tổ chức tác chiến cấp chiến dịch vĩ đại nhất cận đại: thay vì đi thành một khối đại quân nặng nề duy nhất trên một con đường dễ kẹt hậu cần, Napoleon chia Đại quân (Grande Armée) thành 6–8 QUÂN ĐOÀN (Corps) giống như "các đạo quân thu nhỏ" có đủ 3 binh chủng.',
    hierarchyOrComparison:
      'Nguyên lý vàng của Napoleon: "Phân tán để hành quân và kiếm lương, Tập trung chớp nhoáng để quyết chiến!". Các Quân đoàn hành quân trên những tuyến đường song song cách nhau đúng 1 ngày đường (25–30 km). Bất kỳ Quân đoàn nào chạm trán toàn bộ chủ lực địch cũng đủ sức tự cầm cự độc lập suốt 24–48 giờ, tạo thời gian để các Quân đoàn lân cận nghe tiếng đại bác lập tức khép gọng kìm bọc sườn tiêu diệt địch (như trận Ulm và Austerlitz 1805!). Toàn bộ lục quân thế giới từ Thế chiến I, Thế chiến II đến nay đều kế thừa cấu trúc Quân đoàn – Sư đoàn – Trung đoàn này.',
    concreteExamples: [
      'Tại trận Austerlitz (02/12/1805), Quân đoàn III của Thống chế Davout hành quân cưỡng bức 110 km trong 48 giờ kịp giữ cánh phải để Quân đoàn IV của Soult đâm xuyên cao điểm Pratzen.',
    ],
    relatedCountryIsos: ['FRA'],
    relatedWarIds: ['napoleonic-wars'],
  },

  // ======================== 5. HỌC THUYẾT QUÂN SỰ & ĐỊA CHÍNH TRỊ (6 MỤC) ========================
  {
    id: 'chien-tranh-nhan-dan-viet-nam',
    term: 'Học Thuyết Chiến Tranh Nhân Dân Toàn Dân – Toàn Diện Việt Nam',
    hanVietOrOrigin: 'Kết tinh từ Trần Hưng Đạo – Nguyễn Trãi – Quang Trung đến Hồ Chí Minh – Võ Nguyên Giáp',
    category: 'strategic-doctrines',
    eraScope: 'Thế kỷ 13 – Thế kỷ 20 (Đỉnh cao Kháng chiến chống Pháp & chống Mỹ)',
    coreDefinition:
      'Học thuyết nghệ thuật quân sự lấy sức mạnh chính nghĩa của toàn thể dân tộc làm gốc để đánh thắng các đạo quân viễn chinh nhà nghề có tiềm lực kinh tế và vũ khí kỹ thuật vượt trội gấp nhiều lần.',
    hierarchyOrComparison:
      'Đặc trưng bởi: (1) Kết hợp chặt chẽ ba thứ quân (Bộ đội chủ lực cơ động – Bộ đội địa phương – Dân quân du kích rộng khắp) tạo thế trận "thiên la địa võng" không có tiền tuyến – hậu phương tách biệt đối với kẻ xâm lược; (2) Nghệ thuật lấy nhỏ thắng lớn, lấy ít địch nhiều, tránh chỗ mạnh đánh chỗ yếu, kết hợp đấu tranh Quân sự – Chính trị – Ngoại giao ("vừa đánh vừa đàm"); (3) Chuyển hóa linh hoạt từ chiến tranh du kích tiêu hao sang vận động chiến và tổng tiến công hợp đồng binh chủng quy mô lớn khi thời cơ chín muồi (như phương châm "Đánh chắc, tiến chắc" ở Điện Biên Phủ 1954 và "Thần tốc, táo bạo, bất ngờ, chắc thắng" mùa Xuân 1975).',
    concreteExamples: [
      'Chiến thắng Điện Biên Phủ (07/05/1954) trở thành hình mẫu kinh điển được giảng dạy tại các học viện quân sự khắp thế giới về chiến tranh giải phóng dân tộc.',
    ],
    relatedCountryIsos: ['VNM'],
    relatedWarIds: ['dai-viet-mongol-wars', 'lam-son-uprising', 'first-indochina-dien-bien-phu', 'vietnam-war'],
  },
  {
    id: 'clausewitz-total-war',
    term: 'Học Thuyết Clausewitz ("Bàn Về Chiến Tranh") & Điểm Trọng Tâm (Schwerpunkt)',
    hanVietOrOrigin: 'Carl von Clausewitz – Tác phẩm "Vom Kriege" (On War, xuất bản năm 1832)',
    category: 'strategic-doctrines',
    eraScope: 'Thế kỷ 19 – Hiện đại',
    coreDefinition:
      'Công trình triết học quân sự nền tảng của phương Tây hiện đại với luận điểm bất hủ: "Chiến tranh chẳng qua là sự kế tục của chính trị bằng những phương tiện khác".',
    hierarchyOrComparison:
      'Clausewitz đưa ra 4 khái niệm trụ cột vẫn dùng trong mọi bộ tham mưu ngày nay: (1) Bộ ba kỳ diệu (Trinity): Cảm xúc của Nhân dân – Sự ứng biến xác suất của Tướng lĩnh & Quân đội – Mục tiêu lý tính của Chính phủ; (2) "Sương mù chiến tranh" (Fog of War) và "Ma sát" (Friction): thực tế chiến trường luôn bất định khiến mọi kế hoạch trên giấy bị biến dạng; (3) "Điểm trọng tâm" (Center of Gravity / Schwerpunkt): huyệt đạo sức mạnh cốt lõi của đối phương mà nếu đánh gãy nó thì toàn bộ hệ thống sụp đổ.',
    concreteExamples: [
      'Tổng tham mưu trưởng Đức Helmuth von Moltke và các học viện quân sự Mỹ, Nga, châu Âu đều lấy Clausewitz làm giáo trình lý luận chiến lược cơ bản.',
    ],
    relatedCountryIsos: ['DEU', 'FRA', 'RUS'],
    relatedWarIds: ['napoleonic-wars', 'world-war-i'],
  },
  {
    id: 'mahan-sea-power',
    term: 'Học Thuyết Quyền Lực Biển (Sea Power) Của Đô Đốc Alfred Thayer Mahan',
    hanVietOrOrigin: 'The Influence of Sea Power upon History, 1660–1783 (Xuất bản năm 1890)',
    category: 'strategic-doctrines',
    eraScope: '1890 – Hiện đại (Định hình Hải quân Anh, Mỹ, Nhật Bản, Trung Quốc)',
    coreDefinition:
      'Học thuyết địa chính trị khẳng định quốc gia nào làm chủ các đại dương và các eo biển huyết mạch thương mại thế giới sẽ nắm quyền bá chủ kinh tế và quân sự toàn cầu.',
    hierarchyOrComparison:
      'Mahan chỉ ra rằng sức mạnh biển không nằm ở chiến tranh cướp tàu buôn nhỏ lẻ ("Guerre de course") mà phải xây dựng một Hạm đội Thiết giáp hạm / Tàu sân bay chủ lực tập trung có khả năng tiêu diệt hoàn toàn hạm đội đối phương trong một trận hải chiến quyết định (Decisive Fleet Battle), kết hợp hệ thống căn cứ tiếp than/dầu và kênh đào chiến lược (Panama, Suez, Malacca). Cuốn sách của Mahan ngay lập tức trở thành "Kinh Thánh" thúc đẩy Tổng thống Mỹ Theodore Roosevelt xây kênh đào Panama, Kaiser Wilhelm II chạy đua hải quân với Anh trước Thế chiến I và Hải quân Nhật Bản thiết kế trận hải chiến hủy diệt Đối Mã (Tsushima 1905)!',
    concreteExamples: [
      'Trận hải chiến Tsushima (1905) của Đô đốc Tōgō Heihachirō và chiến lược kiểm soát chuỗi đảo Thái Bình Dương là hiện thân trực tiếp của học thuyết Mahan.',
    ],
    relatedCountryIsos: ['USA', 'GBR', 'JPN'],
    relatedWarIds: ['russo-japanese-war', 'world-war-i', 'pearl-harbor-pacific-opening', 'world-war-ii'],
  },
  {
    id: 'mackinder-heartland',
    term: 'Học Thuyết Vùng Tim Đất Lục Địa Á – Âu (Heartland Theory) & Vành Đai Rimland',
    hanVietOrOrigin: 'Halford Mackinder (1904/1919) & Nicholas Spykman (Rimland 1942)',
    category: 'strategic-doctrines',
    eraScope: 'Thế kỷ 20 – Thế kỷ 21',
    coreDefinition:
      'Đối trọng trực diện với Quyền lực Biển của Mahan: nhà địa chính trị Anh Halford Mackinder coi đại lục Á – Âu – Phi là "Đảo Thế Giới" (World-Island) chiếm 2/3 diện tích đất liền và 7/8 dân số nhân loại, trong đó vùng nội địa Đông Âu – Nga – Trung Á không hạm đội biển nào chạm tới được chính là "Vùng Tim Đất" (Heartland).',
    hierarchyOrComparison:
      'Công thức trứ danh năm 1919 của Mackinder: "Ai cai trị Đông Âu sẽ khống chế Vùng Tim Đất; Ai cai trị Vùng Tim Đất sẽ khống chế Đảo Thế Giới; Ai cai trị Đảo Thế Giới sẽ khống chế Toàn Thế Giới". Năm 1942, Nicholas Spykman bổ sung học thuyết "Vành đai ven biển" (Rimland – chạy từ Tây Âu qua Trung Đông, Nam Á, Đông Nam Á đến Đông Á): cường quốc biển muốn ngăn chặn cường quốc lục địa phải kiểm soát dải Rimland bao quanh Á – Âu.',
    concreteExamples: [
      'Giải thích bản chất địa chính trị của cả Thế chiến II ở Mặt trận Phía Đông, cấu trúc NATO – Khối Warszawa thời Chiến tranh Lạnh lẫn cạnh tranh địa chiến lược Ấn Độ Dương – Thái Bình Dương thế kỷ 21.',
    ],
    relatedCountryIsos: ['GBR', 'RUS', 'USA', 'DEU'],
    relatedWarIds: ['world-war-i', 'world-war-ii', 'russia-ukraine-war'],
  },
  {
    id: 'blitzkrieg-deep-battle',
    term: 'Đối Sánh Học Thuyết Chiến Tranh Chớp Nhoáng (Blitzkrieg) vs Tác Chiến Chiều Sâu (Deep Battle)',
    hanVietOrOrigin: 'Blitzkrieg (Heinz Guderian – Đức) ⇄ Глубокая операция / Deep Battle (Tukhachevsky & Zhukov – Liên Xô)',
    category: 'strategic-doctrines',
    eraScope: '1930 – 1945 (Thế chiến II) & Chiến tranh Cơ giới Hiện đại',
    coreDefinition:
      'Hai học thuyết tác chiến cơ giới hóa vĩ đại nhất thế kỷ 20 đã đụng độ trực diện với quy mô hàng vạn xe tăng trên Mặt trận Xô – Đức (1941–1945).',
    hierarchyOrComparison:
      '(1) BLITZKRIEG (Đức): Tập trung toàn bộ Sư đoàn Thiết giáp Panzer độc lập + Máy bay bổ nhào Stuka + Điện đài vô tuyến trên một chính diện rất hẹp để chọc thủng tiền tuyến, luồn sâu bao vây hợp vây ("Kesselschlacht") làm tê liệt thần kinh chỉ huy địch chỉ trong vài tuần (thành công rực rỡ ở Ba Lan 1939, Pháp 1940), nhưng dễ hụt hơi hậu cần khi chiến trường trải sâu hàng nghìn km ở Liên Xô. (2) TÁC CHIẾN CHIỀU SÂU (Glubokaya Operatsiya – do các lý luận gia Liên Xô Tukhachevsky, Triandafillov khởi xướng từ thập niên 1930 và Zhukov, Vasilevsky hoàn thiện 1943–1945): Không chỉ đột phá một điểm chiến thuật mà sử dụng nhiều Phương diện quân đánh đồng thời và kế tiếp nhau xuyên suốt toàn bộ chiều sâu chiến dịch của địch (từ tiền duyên tới pháo binh, sân bay, sở chỉ huy và lực lượng dự bị chiến lược sâu hàng trăm km phía sau), đỉnh cao là Chiến dịch Sao Thiên Vương ở Stalingrad, Chiến dịch Bagration (1944) và Chiến dịch Mãn Châu (08/1945).',
    concreteExamples: [
      'Chiến dịch Bagration mùa hè 1944 của Hồng quân Liên Xô ứng dụng Tác chiến Chiều sâu kết hợp nghi binh Maskirovka đã xóa sổ hoàn toàn Cụm Tập đoàn quân Trung tâm của Đức chỉ trong 5 tuần.',
    ],
    relatedCountryIsos: ['DEU', 'RUS'],
    relatedWarIds: ['world-war-ii'],
  },
  {
    id: 'containment-mad-cold-war',
    term: 'Chiến Lược Ngăn Chặn (Containment) & Răn Đe Hạt Nhân Hủy Diệt Lẫn Nhau (MAD)',
    hanVietOrOrigin: 'George F. Kennan ("Bức điện dài" 1946) & Mutually Assured Destruction (John von Neumann / McNamara)',
    category: 'strategic-doctrines',
    eraScope: '1946 – 1991 (Chiến tranh Lạnh) & Răn đe Chiến lược Thế kỷ 21',
    coreDefinition:
      'Hai khái niệm trụ cột định hình trật tự thế giới thời Chiến tranh Lạnh: ngăn không để hai siêu cường hạt nhân Mỹ – Liên Xô nổ ra Thế chiến III trực diện, đồng thời dịch chuyển xung đột sang các cuộc chiến tranh khu vực và chạy đua công nghệ – vũ trụ.',
    hierarchyOrComparison:
      'Học thuyết MAD dựa trên Lý thuyết Trò chơi (Cân bằng Nash): khi cả hai bên đều sở hữu "Bộ ba Hạt nhân" (Nuclear Triad: Tên lửa đạn đạo liên lục địa ICBM dưới hầm phóng + Tàu ngầm hạt nhân mang tên lửa đạn đạo SLBM ẩn dưới đáy đại dương + Máy bay ném bom chiến lược) đảm bảo khả năng "Đòn đáp trả thứ hai" (Second-strike capability), thì kẻ nào bấm nút tấn công trước cũng chắc chắn bị hủy diệt hoàn toàn cùng đối thủ – nghịch lý thay lại tạo ra sự thận trọng tối đa giữa Washington và Moskva từ sau Khủng hoảng Tên lửa Cuba 1962.',
    concreteExamples: [
      'Các hiệp ước kiểm soát vũ khí chiến lược SALT, START và đường dây nóng Đỏ trực tiếp giữa Nhà Trắng và Điện Kremlin đều ra đời từ logic răn đe MAD.',
    ],
    relatedCountryIsos: ['USA', 'RUS'],
    relatedWarIds: ['korean-war', 'vietnam-war'],
  },
];

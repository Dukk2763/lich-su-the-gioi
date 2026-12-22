export interface HistoricalEmpireRecord {
  id: string;
  name: string;
  nativeName: string;
  periodDisplay: string;
  peakYearDisplay: string;
  peakAreaDisplay: string;
  worldLandShare: string;
  peakPopulation: string;
  colorHex: string;
  coreCountryIso: string;
  territoryIsoCodes: string[];
  capital: {
    name: string;
    lat: number;
    lng: number;
  };
  keyCities: {
    name: string;
    role: string;
    lat: number;
    lng: number;
  }[];
  mapView: {
    center: [number, number];
    zoom: number;
  };
  supremeRulers: string[];
  summary: string;
  governanceAndMilitary: string;
  fallAndLegacy: string;
  relatedWarIds: string[];
}

export const HISTORICAL_EMPIRES: HistoricalEmpireRecord[] = [
  {
    id: 'achaemenid-persia',
    name: 'Đế Chế Ba Tư Achaemenid (Đệ Nhất Đế Quốc Ba Tư)',
    nativeName: 'Xšāça • Đế chế Achaemenid',
    periodDisplay: '550 TCN – 330 TCN',
    peakYearDisplay: '~500 – 480 TCN (Thời Darius Đại đế)',
    peakAreaDisplay: '~5,5 triệu km²',
    worldLandShare: '~4,1% diện tích đất nổi (~44% dân số thế giới cổ đại!)',
    peakPopulation: '~35 – 50 triệu người',
    colorHex: '#f59e0b',
    coreCountryIso: 'IRN',
    territoryIsoCodes: [
      'IRN', 'IRQ', 'TUR', 'SYR', 'LBN', 'ISR', 'PSE', 'JOR', 'EGY', 'ARM',
      'AZE', 'GEO', 'AFG', 'TKM', 'UZB', 'TJK', 'PAK', 'CYP', 'BGR',
    ],
    capital: { name: 'Persepolis & Susa', lat: 29.9352, lng: 52.8916 },
    keyCities: [
      { name: 'Babylon', role: 'Kinh đô hành chính Lưỡng Hà', lat: 32.5422, lng: 44.421 },
      { name: 'Sardis', role: 'Điểm cuối Hoàng gia Đại đạo tại Tiểu Á', lat: 38.4883, lng: 28.0403 },
      { name: 'Memphis', role: 'Thủ phủ hành tỉnh Ai Cập', lat: 29.8447, lng: 31.2508 },
    ],
    mapView: { center: [33.5, 46.5], zoom: 4 },
    supremeRulers: ['Cyrus Đại đế', 'Cambyses II', 'Darius I Đại đế', 'Xerxes I'],
    summary:
      'Siêu đế chế đa sắc tộc đầu tiên trong lịch sử nhân loại trải dài từ sông Ấn (Ấn Độ) tới sông Nile (Ai Cập) và vùng Balkan châu Âu.',
    governanceAndMilitary:
      'Tổ chức 20 hành tỉnh (Satrapy), đồng tiền vàng Daric, tuyến đường trạm Hoàng gia dài 2.700 km và đội Cận vệ 10.000 Quân Bất Tử (Immortals).',
    fallAndLegacy:
      'Sụp đổ trước cuộc viễn chinh của Alexander Đại đế (334–330 TCN), để lại mô hình hành chính đế quốc và Trụ văn bản nhân quyền Cyrus.',
    relatedWarIds: ['greco-persian-wars', 'alexander-conquests'],
  },
  {
    id: 'alexander-macedon',
    name: 'Đế Chế Macedonia Của Alexander Đại Đế',
    nativeName: 'Βασιλεία Μακεδόνων',
    periodDisplay: '336 TCN – 323 TCN',
    peakYearDisplay: '323 TCN',
    peakAreaDisplay: '~5,2 triệu km²',
    worldLandShare: '~3,9% diện tích đất nổi',
    peakPopulation: '~30 – 40 triệu người',
    colorHex: '#eab308',
    coreCountryIso: 'GRC',
    territoryIsoCodes: [
      'GRC', 'MKD', 'ALB', 'BGR', 'TUR', 'SYR', 'LBN', 'ISR', 'PSE', 'JOR',
      'EGY', 'IRQ', 'IRN', 'AFG', 'PAK', 'TJK', 'UZB', 'TKM', 'KWT',
    ],
    capital: { name: 'Pella & Babylon', lat: 40.76, lng: 22.525 },
    keyCities: [
      { name: 'Alexandria (Ai Cập)', role: 'Trung tâm tri thức Hy Lạp hóa', lat: 31.2001, lng: 29.9187 },
      { name: 'Gaugamela', role: 'Chiến trường quyết định hạ Ba Tư', lat: 36.36, lng: 43.25 },
      { name: 'Alexandria Eschate', role: 'Tiền đồn cực Đông ở Trung Á', lat: 40.28, lng: 69.62 },
    ],
    mapView: { center: [34.5, 44.0], zoom: 4 },
    supremeRulers: ['Philip II xứ Macedon', 'Alexander III Đại đế'],
    summary:
      'Đế chế được kiến tạo chỉ trong 13 năm hành quân bất bại trên ba châu lục Âu – Á – Phi, mở ra Kỷ nguyên Hy Lạp hóa (Hellenistic) rực rỡ.',
    governanceAndMilitary:
      'Đội hình Phalanx giáo dài Sarissa (6 m) phối hợp kỵ binh nặng Companion theo chiến thuật "Búa và Đe".',
    fallAndLegacy:
      'Phân rã thành các vương quốc Diadochi (Ptolemy, Seleucid, Antigonid) sau khi Alexander băng hà ở tuổi 32 tại Babylon.',
    relatedWarIds: ['alexander-conquests'],
  },
  {
    id: 'roman-empire-trajan',
    name: 'Đế Chế La Mã Cực Thịnh (Pax Romana)',
    nativeName: 'Imperium Romanum • SPQR',
    periodDisplay: '27 TCN – 476 SCN (Đông La Mã đến 1453)',
    peakYearDisplay: '117 SCN (Thời Hoàng đế Trajan)',
    peakAreaDisplay: '~5,0 triệu km² (bao trọn biển Địa Trung Hải – Mare Nostrum)',
    worldLandShare: '~3,7% diện tích đất nổi (~21% dân số thế giới)',
    peakPopulation: '~55 – 70 triệu người',
    colorHex: '#ef4444',
    coreCountryIso: 'ITA',
    territoryIsoCodes: [
      'ITA', 'ESP', 'PRT', 'FRA', 'BEL', 'LUX', 'CHE', 'AUT', 'GBR', 'GRC',
      'TUR', 'SYR', 'LBN', 'ISR', 'PSE', 'JOR', 'EGY', 'LBY', 'TUN', 'DZA',
      'MAR', 'ROU', 'BGR', 'SRB', 'HRV', 'SVN', 'BIH', 'MNE', 'MKD', 'ALB',
      'HUN', 'CYP', 'IRQ',
    ],
    capital: { name: 'Rome (Kinh đô Vĩnh hằng)', lat: 41.8902, lng: 12.4922 },
    keyCities: [
      { name: 'Constantinople', role: 'Đông đô Đế chế từ năm 330', lat: 41.0086, lng: 28.9802 },
      { name: 'Londinium', role: 'Thủ phủ tỉnh Britannia', lat: 51.513, lng: -0.089 },
      { name: 'Carthage', role: 'Đô thị trọng yếu Bắc Phi', lat: 36.8528, lng: 10.3233 },
    ],
    mapView: { center: [40.5, 16.0], zoom: 4 },
    supremeRulers: ['Augustus Caesar', 'Vespasian', 'Trajan', 'Hadrian', 'Marcus Aurelius', 'Constantine Đại đế'],
    summary:
      'Nền tảng của luật pháp, kiến trúc, ngôn ngữ và quân sự phương Tây — đế chế duy nhất trong lịch sử biến toàn bộ biển Địa Trung Hải thành "Ao nhà của chúng ta" (Mare Nostrum).',
    governanceAndMilitary:
      'Khoảng 28–30 Quân đoàn Lê dương chuyên nghiệp (Legions), mạng lưới 400.000 km đường lát đá, cầu dẫn nước Aqueduct và Bộ luật La Mã.',
    fallAndLegacy:
      'Tây La Mã sụp đổ năm 476 SCN; Đông La Mã (Byzantine) tiếp tục trường tồn thêm gần 1.000 năm đến 1453.',
    relatedWarIds: ['second-punic-war', 'julius-caesar-wars', 'teutoburg-forest'],
  },
  {
    id: 'han-dynasty-empire',
    name: 'Đế Chế Đại Hán (Tây Hán – Đông Hán)',
    nativeName: '大漢帝國 (Tây Hán & Đông Hán)',
    periodDisplay: '202 TCN – 220 SCN',
    peakYearDisplay: '~100 TCN – 89 SCN (Hán Vũ Đế & Ban Siêu Tây Vực)',
    peakAreaDisplay: '~6,0 – 6,5 triệu km²',
    worldLandShare: '~4,8% diện tích đất nổi (~26% dân số thế giới)',
    peakPopulation: '~58 – 60 triệu người (điều tra hộ khẩu năm 2 SCN)',
    colorHex: '#dc2626',
    coreCountryIso: 'CHN',
    territoryIsoCodes: ['CHN', 'MNG', 'PRK', 'KGZ', 'TJK'],
    capital: { name: 'Trường An (Tây An) & Lạc Dương', lat: 34.2658, lng: 108.9541 },
    keyCities: [
      { name: 'Đôn Hoàng (Ngọc Môn Quan)', role: 'Cửa ngõ Con đường Tơ lụa', lat: 40.1421, lng: 94.662 },
      { name: 'Lạc Dương', role: 'Kinh đô Đông Hán', lat: 34.6197, lng: 112.454 },
    ],
    mapView: { center: [36.5, 104.0], zoom: 4 },
    supremeRulers: ['Hán Cao Tổ Lưu Bang', 'Hán Văn Đế', 'Hán Vũ Đế Lưu Triệt', 'Hán Quang Vũ Đế Lưu Tú'],
    summary:
      'Triều đại định hình bản sắc văn hóa Hoa Hạ, đánh dẹp bá quyền Hung Nô ở Mạc Bắc và khai thông Con đường Tơ lụa kết nối Á – Âu.',
    governanceAndMilitary:
      'Đại quân kỵ binh viễn chinh của Vệ Thanh – Hoắc Khứ Bệnh, chế độ Đô hộ Tây Vực, phát minh giấy Thái Luân và Sử ký Tư Mã Thiên.',
    fallAndLegacy:
      'Suy yếu cuối thế kỷ 2 dẫn đến cục diện Tam Quốc (220–280), để lại tên gọi tộc người, chữ Hán và thể chế quan liêu Nho học.',
    relatedWarIds: ['chu-han-contention', 'han-xiongnu-war', 'three-kingdoms-war'],
  },
  {
    id: 'tang-dynasty-empire',
    name: 'Đế Chế Đại Đường Thịnh Thế',
    nativeName: '大唐帝國',
    periodDisplay: '618 – 907 SCN',
    peakYearDisplay: '669 SCN (Đường Cao Tông) & 715 SCN (Khai Nguyên Thịnh Thế)',
    peakAreaDisplay: '~10,7 triệu km² (gồm cả 6 Đô hộ phủ thảo nguyên & Tây Vực)',
    worldLandShare: '~8,0% diện tích đất nổi',
    peakPopulation: '~80 triệu người',
    colorHex: '#f97316',
    coreCountryIso: 'CHN',
    territoryIsoCodes: ['CHN', 'MNG', 'KGZ', 'TJK', 'UZB', 'KAZ'],
    capital: { name: 'Trường An (Đô thị 1 triệu dân lớn nhất thế giới TK 7–8)', lat: 34.2658, lng: 108.9541 },
    keyCities: [
      { name: 'Kucha (An Tây Đô hộ phủ)', role: 'Trung tâm kiểm soát lòng chảo Tarim', lat: 41.717, lng: 82.962 },
      { name: 'Dương Châu', role: 'Thương cảng quốc tế Đại Vận Hà', lat: 32.3942, lng: 119.4129 },
    ],
    mapView: { center: [38.0, 98.0], zoom: 4 },
    supremeRulers: ['Đường Thái Tông Lý Thế Dân', 'Võ Tắc Thiên', 'Đường Huyền Tông Lý Long Cơ'],
    summary:
      'Kỷ nguyên hoàng kim văn hóa, thi ca, ngoại giao và quân sự Đông Á; kinh đô Trường An là siêu đô thị đa quốc gia hội tụ thương nhân Ba Tư, Ả Rập, Nhật Bản, Trung Á.',
    governanceAndMilitary:
      'Chế độ Phủ binh, Luật Đường (hình mẫu luật pháp toàn Đông Á), Khoa cử hoàn chỉnh và thi ca Lý Bạch – Đỗ Phủ.',
    fallAndLegacy:
      'Chuyển sang suy thoái sau đại loạn An Sử (755–763) và tan rã thành thời kỳ Ngũ Đại Thập Quốc năm 907.',
    relatedWarIds: ['an-lushan-rebellion', 'five-dynasties-ten-kingdoms-wars'],
  },
  {
    id: 'umayyad-abbasid-caliphate',
    name: 'Đế Quốc Ả Rập Hồi Giáo (Caliphate Umayyad – Abbasid)',
    nativeName: 'الخلافة الأموية والعباسية',
    periodDisplay: '661 – 1258 SCN',
    peakYearDisplay: '~750 SCN',
    peakAreaDisplay: '~11,1 triệu km² (từ Bán đảo Iberia đến sông Ấn & Trung Á)',
    worldLandShare: '~8,3% diện tích đất nổi (~29% dân số thế giới)',
    peakPopulation: '~62 triệu người',
    colorHex: '#10b981',
    coreCountryIso: 'SAU',
    territoryIsoCodes: [
      'SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'BHR', 'KWT', 'IRQ', 'SYR', 'JOR',
      'LBN', 'ISR', 'PSE', 'EGY', 'LBY', 'TUN', 'DZA', 'MAR', 'ESP', 'PRT',
      'IRN', 'AFG', 'PAK', 'UZB', 'TKM', 'TJK', 'AZE', 'ARM',
    ],
    capital: { name: 'Damascus (Umayyad) & Baghdad (Abbasid)', lat: 33.3152, lng: 44.3661 },
    keyCities: [
      { name: 'Córdoba', role: 'Kinh đô học thuật Al-Andalus châu Âu', lat: 37.8882, lng: -4.7794 },
      { name: 'Cairo (Fustat)', role: 'Trung tâm Bắc Phi', lat: 30.0444, lng: 31.2357 },
      { name: 'Samarkand', role: 'Giao điểm giấy & khoa học Trung Á', lat: 39.6542, lng: 66.9597 },
    ],
    mapView: { center: [31.5, 26.0], zoom: 3 },
    supremeRulers: ['Muawiyah I', 'Abd al-Malik', 'Al-Mansur', 'Harun al-Rashid', 'Al-Ma’mun'],
    summary:
      'Một trong những đế chế liên lục địa rộng lớn nhất lịch sử, nối liền Đại Tây Dương với biên giới Ấn Độ – Trung Hoa và mở ra Thời kỳ Hoàng kim Khoa học Hồi giáo.',
    governanceAndMilitary:
      'Kỵ binh cơ động sa mạc, mạng lưới thương mại đồng Dinar vàng và Viện Thông thái (Bayt al-Hikma) tại Baghdad khai sinh Đại số học & Quang học.',
    fallAndLegacy:
      'Phân tách thành nhiều vương triều địa phương (Fatimid, Seljuk, Al-Andalus); Baghdad thất thủ trước quân Mông Cổ năm 1258.',
    relatedWarIds: ['early-muslim-conquests', 'the-crusades'],
  },
  {
    id: 'mongol-empire',
    name: 'Đế Quốc Mông Cổ Cực Thịnh',
    nativeName: 'Их Монгол Улс • Yeke Mongɣol Ulus',
    periodDisplay: '1206 – 1368 SCN',
    peakYearDisplay: '1279 SCN (Đế chế lục địa liền khối lớn nhất mọi thời đại!)',
    peakAreaDisplay: '~24,0 triệu km²',
    worldLandShare: '~17,8% diện tích đất nổi Trái Đất',
    peakPopulation: '~110 triệu người (>25% dân số nhân loại thế kỷ 13)',
    colorHex: '#8b5cf6',
    coreCountryIso: 'MNG',
    territoryIsoCodes: [
      'MNG', 'CHN', 'RUS', 'KAZ', 'UZB', 'TKM', 'KGZ', 'TJK', 'AFG', 'IRN',
      'IRQ', 'TUR', 'SYR', 'GEO', 'ARM', 'AZE', 'UKR', 'BLR', 'MDA', 'PRK',
      'KOR', 'PAK',
    ],
    capital: { name: 'Karakorum & Đại Đô (Bắc Kinh)', lat: 47.1975, lng: 102.8464 },
    keyCities: [
      { name: 'Sarai (Kim Trướng Hãn quốc)', role: 'Trung tâm thảo nguyên sông Volga', lat: 47.18, lng: 47.43 },
      { name: 'Tabriz (Y Nhi Hãn quốc)', role: 'Thủ phủ Mông Cổ tại Ba Tư', lat: 38.0962, lng: 46.2738 },
      { name: 'Bạch Đằng (Đại Việt)', role: 'Giới hạn chặn đứng vó ngựa Nguyên – Mông ở Đông Nam Á!', lat: 20.95, lng: 106.77 },
    ],
    mapView: { center: [44.0, 82.0], zoom: 3 },
    supremeRulers: ['Thành Cát Tư Hãn (Thiết Mộc Chân)', 'Oa Khoát Đài', 'Mông Kha', 'Hốt Tất Liệt'],
    summary:
      'Đế chế lục địa liền dải rộng lớn nhất lịch sử loài người trải dài từ Biển Nhật Bản tới tận lưu vực sông Danube Đông Âu, thiết lập nền Hòa bình Mông Cổ (Pax Mongolica) xuyên Á – Âu.',
    governanceAndMilitary:
      'Tổ chức thập phân Tumen (10.000 kỵ cung thủ composite), hệ thống trạm dịch truyền tin hỏa tốc Yam và chiến thuật bao vây nghi binh cơ động siêu việt — chỉ chịu thất bại chiến lược trước Đại Việt (3 lần: 1258, 1285, 1288), Mamluk (Ain Jalut 1260) và bão biển Nhật Bản.',
    fallAndLegacy:
      'Phân hóa thành 4 Hãn quốc lớn (Nhà Nguyên, Kim Trướng, Y Nhi, Sát Hợp Đài) trước khi lần lượt tan rã vào thế kỷ 14–15.',
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
  },
  {
    id: 'dai-viet-golden-realm',
    name: 'Đại Việt – Việt Nam Thời Cực Thịnh (Hồng Đức – Minh Mạng)',
    nativeName: 'Đại Việt Quốc • Đại Nam Quốc',
    periodDisplay: '938 – 1884 (Đỉnh cao cương vực: Lê Thánh Tông 1471–1497 & Minh Mạng 1834–1838)',
    peakYearDisplay: '1497 (Hồng Đức Bản Đồ) & 1838 (Đại Nam Nhất Thống Toàn Đồ)',
    peakAreaDisplay: '~400.000 – 570.000 km² (bao gồm quần đảo Hoàng Sa – Trường Sa)',
    worldLandShare: 'Cường quốc trụ cột Đông Nam Á lục địa',
    peakPopulation: '~8 – 10 triệu người (đầu thế kỷ 19)',
    colorHex: '#f43f5e',
    coreCountryIso: 'VNM',
    territoryIsoCodes: ['VNM', 'LAO', 'KHM'],
    capital: { name: 'Đông Kinh (Thăng Long – Hà Nội) & Phú Xuân (Huế)', lat: 21.0285, lng: 105.8542 },
    keyCities: [
      { name: 'Phú Xuân (Kinh đô Huế)', role: 'Kinh đô thống nhất thời Tây Sơn & Nhà Nguyễn', lat: 16.4637, lng: 107.5909 },
      { name: 'Gia Định (Sài Gòn)', role: 'Trung tâm kinh tế – quân sự phương Nam', lat: 10.7769, lng: 106.7009 },
      { name: 'Vạn lý Trường Sa & Hoàng Sa', role: 'Đội Hoàng Sa – Bắc Hải xác lập chủ quyền biển đảo', lat: 16.5, lng: 112.0 },
    ],
    mapView: { center: [16.5, 106.5], zoom: 5 },
    supremeRulers: [
      'Ngô Quyền',
      'Lý Thường Kiệt / Lý Nhân Tông',
      'Trần Nhân Tông & Trần Hưng Đạo',
      'Lê Thái Tổ & Lê Thánh Tông',
      'Quang Trung Nguyễn Huệ',
      'Hoàng đế Minh Mạng',
    ],
    summary:
      'Quốc gia kiên cường đánh bại mọi cuộc xâm lược của các đế chế phương Bắc (Nam Hán, Tống, 3 lần Nguyên – Mông, Minh, Thanh), đồng thời mở mang bờ cõi Nam tiến và xác lập chủ quyền biển Đông trên Hoàng Sa – Trường Sa.',
    governanceAndMilitary:
      'Quốc triều Hình luật (Luật Hồng Đức tiến bộ bậc nhất châu Á thế kỷ 15), nghệ thuật chiến tranh nhân dân "Ngụ binh ư nông", thủy chiến cọc ngầm Bạch Đằng và cải cách hành chính 31 tỉnh thống nhất thời Minh Mạng.',
    fallAndLegacy:
      'Vượt qua thời kỳ thực dân & chiến tranh thế kỷ 20 để thống nhất toàn vẹn lãnh thổ và vươn lên mạnh mẽ trong thế kỷ 21.',
    relatedWarIds: ['bach-dang-938', 'dai-viet-mongol-wars', 'tay-son-qing-war-1789', 'vietnam-war'],
  },
  {
    id: 'ottoman-empire-peak',
    name: 'Đế Quốc Ottoman Cực Thịnh',
    nativeName: 'دولت علیه عثمانیه • Devlet-i Aliyye-i Osmâniyye',
    periodDisplay: '1299 – 1922',
    peakYearDisplay: '1566 (Suleiman Đại đế) – 1683',
    peakAreaDisplay: '~5,2 triệu km² trên 3 châu lục Âu – Á – Phi',
    worldLandShare: '~3,9% diện tích đất nổi',
    peakPopulation: '~30 – 35 triệu người',
    colorHex: '#14b8a6',
    coreCountryIso: 'TUR',
    territoryIsoCodes: [
      'TUR', 'GRC', 'BGR', 'ROU', 'HUN', 'SRB', 'BIH', 'HRV', 'MNE', 'ALB',
      'MKD', 'MDA', 'SYR', 'IRQ', 'LBN', 'ISR', 'PSE', 'JOR', 'SAU', 'YEM',
      'KWT', 'EGY', 'LBY', 'TUN', 'DZA', 'CYP',
    ],
    capital: { name: 'Constantinople / Kostantiniyye (Istanbul)', lat: 41.0086, lng: 28.9802 },
    keyCities: [
      { name: 'Buda (Budapest)', role: 'Tiền đồn Ottoman tại Trung Âu', lat: 47.4979, lng: 19.0402 },
      { name: 'Cairo', role: 'Trung tâm kinh tế Bắc Phi – Hồng Hải', lat: 30.0444, lng: 31.2357 },
      { name: 'Algiers', role: 'Căn cứ Hạm đội Hải quân Tây Địa Trung Hải', lat: 36.7538, lng: 3.0588 },
    ],
    mapView: { center: [36.5, 26.0], zoom: 4 },
    supremeRulers: ['Osman I', 'Mehmed II Người Chinh Phạt', 'Selim I', 'Suleiman I Đại đế'],
    summary:
      'Siêu cường Hồi giáo trường tồn hơn 6 thế kỷ, kiểm soát yết hầu giao thương Đông – Tây từ sau năm 1453, buộc các nước Tây Âu phải tìm đường hàng hải vòng qua châu Phi và sang châu Mỹ.',
    governanceAndMilitary:
      'Đại bác công thành hạng nặng, quân đoàn tinh nhuệ Janissary, kiến trúc kiệt xuất Mimar Sinan và hệ thống tự trị đa tôn giáo Millet.',
    fallAndLegacy:
      'Suy yếu từ sau cuộc vây thành Vienna (1683) và giải thể sau Thế chiến I, chuyển mình thành Cộng hòa Thổ Nhĩ Kỳ năm 1923.',
    relatedWarIds: ['fall-of-constantinople', 'world-war-i'],
  },
  {
    id: 'spanish-empire',
    name: 'Đế Quốc Tây Ban Nha ("Đế Chế Mặt Trời Không Bao Giờ Lặn")',
    nativeName: 'Imperio Español',
    periodDisplay: '1492 – 1898',
    peakYearDisplay: '~1790 (Thời Quốc vương Carlos III – Carlos IV)',
    peakAreaDisplay: '~13,7 triệu km²',
    worldLandShare: '~10,2% diện tích đất nổi Trái Đất',
    peakPopulation: '~68 triệu người',
    colorHex: '#eab308',
    coreCountryIso: 'ESP',
    territoryIsoCodes: [
      'ESP', 'MEX', 'GTM', 'HND', 'SLV', 'NIC', 'CRI', 'PAN', 'CUB', 'DOM',
      'PRI', 'COL', 'VEN', 'ECU', 'PER', 'BOL', 'CHL', 'ARG', 'URY', 'PRY',
      'PHL',
    ],
    capital: { name: 'Madrid', lat: 40.4168, lng: -3.7038 },
    keyCities: [
      { name: 'Thành phố Mexico (Phó vương quốc Tân Tây Ban Nha)', role: 'Trung tâm Bắc & Trung Mỹ', lat: 19.4326, lng: -99.1332 },
      { name: 'Lima (Phó vương quốc Peru)', role: 'Trung tâm Nam Mỹ & kho bạc Potosí', lat: -12.0464, lng: -77.0428 },
      { name: 'Manila', role: 'Trạm trung chuyển thương đoàn Galleon Thái Bình Dương', lat: 14.5995, lng: 120.9842 },
    ],
    mapView: { center: [14.0, -45.0], zoom: 2 },
    supremeRulers: ['Quân chủ Công giáo Ferdinand & Isabella', 'Hoàng đế Karl V (Carlos I)', 'Felipe II', 'Carlos III'],
    summary:
      'Đế chế toàn cầu thực sự đầu tiên trong lịch sử nhân loại, kết nối châu Âu, toàn dải châu Mỹ và Philippines qua các tuyến thương thuyền xuyên Đại Tây Dương và Thái Bình Dương.',
    governanceAndMilitary:
      'Đội hình bộ binh giáo – súng hỏa mai Tercios bất khả chiến bại ở châu Âu thế kỷ 16 và đồng bạc chuẩn toàn cầu "Real de a ocho" (Spanish Dollar).',
    fallAndLegacy:
      'Phần lớn châu Mỹ Latinh giành độc lập giai đoạn 1810–1825 (Simón Bolívar, José de San Martín); để lại ngôn ngữ Tây Ban Nha với hơn 500 triệu người bản ngữ.',
    relatedWarIds: ['spanish-conquest-aztec-inca', 'south-american-independence-wars'],
  },
  {
    id: 'napoleonic-french-empire',
    name: 'Đệ Nhất Đế Chế Pháp & Hệ Thống Chư Hầu Napoleon',
    nativeName: 'Empire Français',
    periodDisplay: '1804 – 1815',
    peakYearDisplay: '1812 (Đỉnh cao trước Chiến dịch nước Nga)',
    peakAreaDisplay: '~2,1 triệu km² (cùng toàn bộ lục địa Tây – Trung Âu liên minh/phụ thuộc)',
    worldLandShare: 'Bá chủ lục địa châu Âu',
    peakPopulation: '~44 triệu dân trực thuộc (~70+ triệu toàn khối lục địa)',
    colorHex: '#3b82f6',
    coreCountryIso: 'FRA',
    territoryIsoCodes: [
      'FRA', 'BEL', 'NLD', 'LUX', 'ITA', 'ESP', 'CHE', 'DEU', 'AUT', 'POL',
      'HRV', 'SVN',
    ],
    capital: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
    keyCities: [
      { name: 'Austerlitz', role: 'Đỉnh cao nghệ thuật chiến dịch "Trận đánh Ba Hoàng đế" (1805)', lat: 49.128, lng: 16.762 },
      { name: 'Warsaw', role: 'Công quốc Warsaw đồng minh phương Đông', lat: 52.2297, lng: 21.0122 },
      { name: 'Waterloo', role: 'Trận quyết chiến cuối cùng (18/06/1815)', lat: 50.68, lng: 4.412 },
    ],
    mapView: { center: [48.5, 9.5], zoom: 4 },
    supremeRulers: ['Hoàng đế Napoleon I Bonaparte'],
    summary:
      'Đế chế quân sự làm rung chuyển toàn bộ trật tự phong kiến châu Âu, truyền bá Bộ luật Dân sự Napoleon, hệ đo lường Mét và tư tưởng dân quyền khắp lục địa.',
    governanceAndMilitary:
      'Hệ thống Quân đoàn độc lập cơ động (Corps d’Armée), pháo binh tập trung tốc độ cao và chế độ tổng động viên quốc dân.',
    fallAndLegacy:
      'Thiệt hại nặng trong mùa đông Nga 1812 và thất bại chung cuộc trước Liên minh thứ 7 tại Waterloo năm 1815.',
    relatedWarIds: ['napoleonic-wars'],
  },
  {
    id: 'british-empire-peak',
    name: 'Đế Quốc Anh Cực Thịnh',
    nativeName: 'British Empire',
    periodDisplay: '1583 – 1997',
    peakYearDisplay: '1920 (Sau Hiệp ước Versailles — Đế chế rộng nhất lịch sử loài người!)',
    peakAreaDisplay: '~35,5 triệu km²',
    worldLandShare: '~26,3% tổng diện tích đất nổi Trái Đất!',
    peakPopulation: '~458 triệu người (~23% dân số toàn cầu năm 1920)',
    colorHex: '#06b6d4',
    coreCountryIso: 'GBR',
    territoryIsoCodes: [
      'GBR', 'IRL', 'CAN', 'AUS', 'NZL', 'IND', 'PAK', 'BGD', 'LKA', 'MMR',
      'MYS', 'SGP', 'PNG', 'EGY', 'SDN', 'ZAF', 'NGA', 'GHA', 'KEN', 'UGA',
      'TZA', 'ZMB', 'ZWE', 'BWA', 'NAM', 'MWI', 'IRQ', 'JOR', 'ISR', 'PSE',
      'OMN', 'YEM', 'ARE', 'QAT', 'KWT', 'CYP', 'JAM', 'BHS', 'BLZ', 'GUY',
    ],
    capital: { name: 'London', lat: 51.5074, lng: -0.1278 },
    keyCities: [
      { name: 'New Delhi / Calcutta', role: '"Viên ngọc quý trên Vương miện" Ấn Độ thuộc Anh', lat: 28.6139, lng: 77.209 },
      { name: 'Kênh đào Suez (Ai Cập)', role: 'Huyết mạch hàng hải nối Âu – Á', lat: 30.5852, lng: 32.2654 },
      { name: 'Singapore & Hồng Kông', role: 'Hai thương cảng chiến lược Viễn Đông', lat: 1.3521, lng: 103.8198 },
    ],
    mapView: { center: [22.0, 20.0], zoom: 2 },
    supremeRulers: ['Nữ vương Elizabeth I', 'Nữ vương Victoria (1837–1901)', 'Quốc vương George V'],
    summary:
      'Đế chế hàng hải, thương mại và công nghiệp có diện tích lãnh thổ lớn nhất từng tồn tại trong toàn bộ lịch sử nhân loại, trải rộng khắp cả 6 châu lục có người ở.',
    governanceAndMilitary:
      'Bá quyền Hải quân Hoàng gia (Royal Navy "Two-Power Standard"), Cách mạng Công nghiệp than – thép – đường sắt, hệ thống tài chính Luân Đôn và mạng cáp điện báo ngầm toàn cầu.',
    fallAndLegacy:
      'Thực hiện tiến trình phi thực dân hóa hòa bình là chủ đạo sau Thế chiến II (Ấn Độ 1947, châu Phi thập niên 1960), chuyển hóa thành Khối Thịnh vượng chung (Commonwealth) 56 quốc gia và phổ biến tiếng Anh toàn cầu.',
    relatedWarIds: ['seven-years-war', 'napoleonic-wars', 'opium-wars', 'world-war-i', 'world-war-ii'],
  },
];

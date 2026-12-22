export type CataclysmCategory =
  | 'pandemic'
  | 'climate-shift'
  | 'volcano-earthquake';

export interface CataclysmRecord {
  id: string;
  name: string;
  englishOrScientificName: string;
  category: CataclysmCategory;
  periodDisplay: string;
  yearNumeric: number;
  epicenter: {
    name: string;
    lat: number;
    lng: number;
  };
  mapView: {
    center: [number, number];
    zoom: number;
  };
  colorHex: string;
  casualtiesOrScaleEstimate: string;
  causalAgentOrMechanism: string;
  affectedRegionsDisplay: string;
  spreadPaths?: [number, number][][];
  historicalTurningPoint: string;
  dynasticAndMilitaryImpact: string;
  scientificOrSocialLegacy: string;
  relatedWarId?: string;
  relatedCountryIsos: string[];
}

export const CATACLYSM_CATEGORY_META: Record<
  CataclysmCategory,
  { label: string; badgeClass: string }
> = {
  pandemic: {
    label: 'Đại dịch Sinh học & Y tế',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  'climate-shift': {
    label: 'Biến đổi Khí hậu & Hạn hán Lịch sử',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  'volcano-earthquake': {
    label: 'Siêu Núi lửa, Động đất & Sóng thần',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
};

export const HISTORICAL_CATACLYSMS: CataclysmRecord[] = [
  {
    id: 'toba-supervolcano-74000bc',
    name: 'Siêu Phun Trào Núi Lửa Toba — Mùa Đông Núi Lửa Thử Thách Loài Người Thời Đồ Đá',
    englishOrScientificName: 'Youngest Toba Tuff Supereruption (VEI-8 • Hồ Toba, Sumatra)',
    category: 'volcano-earthquake',
    periodDisplay: '~74.000 TCN (Thời kỳ Đồ Đá Cũ)',
    yearNumeric: -74000,
    epicenter: { name: 'Hồ miệng núi lửa Toba, Đảo Sumatra (Indonesia)', lat: 2.68, lng: 98.83 },
    mapView: { center: [8.0, 82.0], zoom: 3 },
    colorHex: '#f97316',
    casualtiesOrScaleEstimate: 'VEI-8 (Phun ~2.800 km³ magma — lớn nhất Trái Đất trong 2,5 triệu năm qua)',
    causalAgentOrMechanism: 'Sụp đổ vòm siêu núi lửa phun hàng tỷ tấn khí lưu huỳnh dioxide (SO₂) che mờ tầng bình lưu toàn cầu.',
    affectedRegionsDisplay: 'Đông Nam Á, Nam Á (lớp tro dày 15 cm phủ khắp Ấn Độ), Đông Phi và khí hậu toàn cầu',
    spreadPaths: [
      [[2.68, 98.83], [14.0, 80.0], [22.0, 74.0]],
      [[2.68, 98.83], [-2.0, 55.0], [-5.0, 36.0]],
    ],
    historicalTurningPoint:
      'Gây ra "Mùa đông núi lửa" làm nhiệt độ trung bình Trái Đất giảm 3–5°C trong nhiều năm liên tiếp ngay trước làn sóng đại di cư quyết định của người tinh khôn Homo sapiens rời khỏi châu Phi (~70.000–60.000 TCN).',
    dynasticAndMilitaryImpact:
      'Thúc đẩy các nhóm cư dân Homo sapiens ven biển Nam Phi và Đông Phi phát triển công cụ đá mảnh vi thạch, cung tên và mạng lưới chia sẻ thức ăn xã hội vượt trội so với các loài người cổ khác.',
    scientificOrSocialLegacy:
      'Để lại Hồ Toba dài 100 km tại Sumatra và lớp tro đánh dấu địa tầng đồng thời quý giá cho khảo cổ học tiền sử khắp Ấn Độ Dương.',
    relatedCountryIsos: ['IDN', 'IND', 'ZAF', 'ETH'],
  },
  {
    id: 'late-bronze-age-drought-collapse',
    name: 'Siêu Hạn Hán 300 Năm & Sự Sụp Đổ Đồng Loạt Thời Đại Đồ Đồng Muộn',
    englishOrScientificName: '3.2 Kiloyear Aridification Event & Late Bronze Age Collapse',
    category: 'climate-shift',
    periodDisplay: '~1200 – 1150 TCN',
    yearNumeric: -1177,
    epicenter: { name: 'Đông Địa Trung Hải, Tiểu Á & Vùng Lưỡi liềm Màu mỡ', lat: 35.5, lng: 33.5 },
    mapView: { center: [36.0, 31.0], zoom: 5 },
    colorHex: '#eab308',
    casualtiesOrScaleEstimate: 'Sụp đổ 70%+ đô thị Đông Địa Trung Hải; thương mại đồng – thiếc đứt gãy suốt 3 thế kỷ',
    causalAgentOrMechanism: 'Phân tích phấn hoa cổ và đồng vị lõi trầm tích tại Cyprus, Syria, Hy Lạp xác nhận đợt lạnh – khô hạn kéo dài làm mất mùa diện rộng kết hợp chuỗi bão động đất (Earthquake Storm).',
    affectedRegionsDisplay: 'Hy Lạp Mycenae, Đế chế Hittite (Tiểu Á), Ugarit (Syria), Canaan và Tân Vương quốc Ai Cập',
    spreadPaths: [
      [[38.0, 23.0], [35.1, 33.3], [31.2, 31.5]],
      [[40.0, 34.6], [35.6, 35.8], [32.5, 35.0]],
    ],
    historicalTurningPoint:
      'Chỉ trong vòng chưa đầy 50 năm, toàn bộ mạng lưới ngoại giao – cung điện Thời Đồ Đồng rực rỡ (Mycenae, Hattusa, Ugarit, Troy) bị thiêu rụi và bỏ hoang!',
    dynasticAndMilitaryImpact:
      'Nạn đói đẩy hàng vạn "Hải dân" (Sea Peoples) di cư vũ trang tràn xuống đánh sập Đế chế Hittite; chỉ duy nhất Ai Cập dưới thời Pharaoh Ramesses III chặn được họ tại trận hải chiến Cửa sông Nile (1175 TCN) nhưng cũng suy kiệt.',
    scientificOrSocialLegacy:
      'Việc đứt gãy nguồn cung thiếc từ Afghanistan/Cornwall để luyện đồng đã buộc thợ rèn vùng Đông Địa Trung Hải chuyển sang luyện quặng SẮT sẵn có tại chỗ — trực tiếp khai sinh THỜI ĐẠI ĐỒ SẮT và bảng chữ cái Phoenicia!',
    relatedWarId: 'trojan-war',
    relatedCountryIsos: ['GRC', 'TUR', 'EGY', 'SYR', 'CYP'],
  },
  {
    id: 'plague-of-athens-430bc',
    name: 'Đại Dịch Thành Athens — Cơn Bão Dịch Bệnh Xoay Chuyển Chiến Tranh Peloponnesus',
    englishOrScientificName: 'Plague of Athens (Thucydides Chronicle • Nghi vấn Thương hàn Salmonella enterica)',
    category: 'pandemic',
    periodDisplay: '430 – 426 TCN',
    yearNumeric: -430,
    epicenter: { name: 'Cảng Piraeus & Đô thị Athens (Hy Lạp Cổ đại)', lat: 37.971, lng: 23.726 },
    mapView: { center: [38.0, 23.5], zoom: 6 },
    colorHex: '#f43f5e',
    casualtiesOrScaleEstimate: '~75.000 – 100.000 người thiệt mạng (xóa sổ 25% – 33% dân số & quân đội Athens)',
    causalAgentOrMechanism: 'Phân tích ADN răng từ mộ tập thể Kerameikos (2006) phát hiện vi khuẩn thương hàn (Salmonella enterica serovar Typhi) hoặc sốt xuất huyết cổ theo tàu lương thực từ Bắc Phi vào cảng Piraeus.',
    affectedRegionsDisplay: 'Thành bang Athens (bên trong Hệ thống Tường Dài đang bị quân Sparta bao vây)',
    historicalTurningPoint:
      'Chiến lược của nhà lãnh đạo Pericles là rút toàn bộ nông dân vùng Attica vào trong Tường Dài nối Athens với cảng Piraeus để dựa vào hải quân đánh lâu dài — nhưng mật độ dân cư chật chội biến Athens thành lò ấp đại dịch!',
    dynasticAndMilitaryImpact:
      'Cướp đi sinh mạng của chính nhà chiến lược kiệt xuất PERICLES (năm 429 TCN) cùng hai con trai và 1/3 bộ binh hoplite – thủy thủ đoàn Athens, khiến nền dân chủ Athens rơi vào tay các chính khách hiếu chiến mạo hiểm dẫn tới thất bại hoàn toàn trước Sparta năm 404 TCN.',
    scientificOrSocialLegacy:
      'Sử gia Thucydides (chính ông mắc bệnh rồi sống sót) đã ghi chép triệu chứng lâm sàng khách quan không mê tín và lần đầu tiên trong lịch sử nhân loại nhận ra hiện tượng MIỄN DỊCH THU ĐƯỢC (người khỏi bệnh không bao giờ mắc lại lần thứ hai có tử vong)!',
    relatedWarId: 'peloponnesian-war',
    relatedCountryIsos: ['GRC'],
  },
  {
    id: 'vesuvius-pompeii-79ad',
    name: 'Thảm Họa Núi Lửa Vesuvius Chôn Vùi Pompeii & Herculaneum',
    englishOrScientificName: 'Eruption of Mount Vesuvius (79 AD • Plinian Eruption VEI-5)',
    category: 'volcano-earthquake',
    periodDisplay: '79 SCN (Triều Hoàng đế La Mã Titus)',
    yearNumeric: 79,
    epicenter: { name: 'Núi lửa Vesuvius, Vịnh Napoli (Ý — Đế quốc La Mã)', lat: 40.821, lng: 14.426 },
    mapView: { center: [40.85, 14.35], zoom: 8 },
    colorHex: '#fb923c',
    casualtiesOrScaleEstimate: '~13.000 – 16.000 cư dân khu vực vịnh Napoli; chôn vùi nguyên vẹn 4 đô thị La Mã',
    causalAgentOrMechanism: 'Cột tro bụi Plinian bốc cao 33 km lên tầng bình lưu kèm 6 đợt dòng chảy mây tro nóng (Pyroclastic Surge) nhiệt độ 300–500°C lao xuống với tốc độ >100 km/h.',
    affectedRegionsDisplay: 'Pompeii, Herculaneum, Stabiae và Oplontis (Vịnh Napoli, Đế quốc La Mã)',
    historicalTurningPoint:
      'Đô đốc Hải quân La Mã kiêm nhà tự nhiên học vĩ đại Pliny Già (tác giả bộ bách khoa Naturalis Historia) đã dũng cảm chỉ huy hạm đội Misenum vượt vịnh đi cứu dân và hy sinh trên bờ biển Stabiae; cháu ông là Pliny Trẻ ghi lại bức thư khai sinh ngành Núi lửa học.',
    dynasticAndMilitaryImpact:
      'Hoàng đế Titus mới lên ngôi lập tức trích toàn bộ ngân khố hoàng gia cứu trợ người sống sót ở Campania, củng cố uy tín Vương triều Flavian giữa liên tiếp thảm họa hỏa hoạn Rome (năm 80).',
    scientificOrSocialLegacy:
      'Lớp đá bọt và tro núi lửa dày 4–20 mét bảo quản nguyên trạng từng lò nướng bánh mì, bích họa, đấu trường và hơn 1.100 cuộn giấy cói triết học Herculaneum (đến năm 2024–2026 đang được trí tuệ nhân tạo AI đọc giải mã thành công mà không cần mở cuộn than hóa!).',
    relatedCountryIsos: ['ITA'],
  },
  {
    id: 'plague-of-justinian-541',
    name: 'Đại Dịch Hạch Justinian — Chấm Dứt Giấc Mơ Tái Thống Nhất Đế Chế La Mã',
    englishOrScientificName: 'Plague of Justinian (Yersinia pestis — Đại dịch Dịch hạch lần thứ Nhất)',
    category: 'pandemic',
    periodDisplay: '541 – 549 SCN (Tái phát từng đợt đến 750 SCN)',
    yearNumeric: 541,
    epicenter: { name: 'Cảng Pelusium (Ai Cập) -> Kinh đô Constantinople', lat: 41.008, lng: 28.978 },
    mapView: { center: [36.5, 25.0], zoom: 4 },
    colorHex: '#e11d48',
    casualtiesOrScaleEstimate: '~25 – 50 triệu người thiệt mạng (xóa sổ 40% cư dân kinh đô Constantinople)',
    causalAgentOrMechanism: 'Trực khuẩn dịch hạch Yersinia pestis lây qua bọ chét chuột đen trên các đoàn tàu chở lúa mì từ Ai Cập nuôi sống kinh đô Constantinople.',
    affectedRegionsDisplay: 'Toàn bộ Đế quốc Đông La Mã (Byzantine), Đế chế Ba Tư Sassanid và các vương quốc Tây Âu – Địa Trung Hải',
    spreadPaths: [
      [[31.0, 32.5], [41.01, 28.98], [41.9, 12.5], [43.3, 5.37]],
      [[31.0, 32.5], [33.1, 44.5]],
    ],
    historicalTurningPoint:
      'Bùng phát ngay đỉnh cao triều đại Hoàng đế Justinian I (người vừa xây Thánh đường Hagia Sophia và sai danh tướng Belisarius thu hồi Bắc Phi, Nam Tây Ban Nha cùng Bán đảo Ý để khôi phục Đế chế La Mã hoàn chỉnh).',
    dynasticAndMilitaryImpact:
      'Ở đỉnh dịch mỗi ngày Constantinople có 5.000–10.000 người chết, chính Hoàng đế Justinian cũng mắc dịch hạch suýt băng hà; nguồn thuế nông nghiệp và tân binh cạn kiệt làm cả Đông La Mã lẫn Ba Tư Sassanid suy yếu trầm trọng trước khi các đạo quân Hồi giáo Ả Rập xuất hiện ở thế kỷ 7!',
    scientificOrSocialLegacy:
      'Đánh dấu đường phân giới thực sự khép lại Thế giới Cổ đại Hậu kỳ để bước hẳn sang Thời kỳ Trung Cổ châu Âu.',
    relatedWarId: 'early-muslim-conquests',
    relatedCountryIsos: ['TUR', 'EGY', 'GRC', 'ITA', 'IRN'],
  },
  {
    id: 'black-death-1346',
    name: 'Đại Dịch Cái Chết Đen (Black Death) — Đánh Sập Chế Độ Nông Nô & Mở Đường Phục Hưng',
    englishOrScientificName: 'The Black Death (Yersinia pestis — Đại dịch Dịch hạch lần thứ Hai)',
    category: 'pandemic',
    periodDisplay: '1346 – 1353',
    yearNumeric: 1347,
    epicenter: { name: 'Thương cảng Caffa (Crimea) -> Messina, Genova, Venice & Toàn Châu Âu', lat: 45.048, lng: 35.379 },
    mapView: { center: [44.0, 18.0], zoom: 4 },
    colorHex: '#be123c',
    casualtiesOrScaleEstimate: '~75 – 200 triệu người Á – Âu – Bắc Phi (xóa sổ 30% – 50% tổng dân số Châu Âu!)',
    causalAgentOrMechanism: 'Trực khuẩn Yersinia pestis (cả 3 thể: hạch, nhiễm khuẩn huyết và dịch hạch thể phổi lây trực tiếp qua hô hấp) theo tuyến hàng hải thương nhân Ý và Con đường Tơ lụa.',
    affectedRegionsDisplay: 'Thảo nguyên Trung Á, Trung Đông, Bắc Phi và toàn bộ lục địa Châu Âu từ Sicily tới Iceland – Nga',
    spreadPaths: [
      [[45.05, 35.38], [41.01, 28.98], [38.19, 15.55], [43.3, 5.37], [48.85, 2.35], [51.5, -0.12], [60.39, 5.32]],
      [[41.01, 28.98], [31.2, 29.9], [30.04, 31.23]],
    ],
    historicalTurningPoint:
      'Năm 1346 trong cuộc vây thành Caffa (Crimea), quân Kim Trướng Hãn quốc dùng máy bắn đá ném xác binh sĩ chết vì dịch hạch vào trong thành (vụ tác chiến sinh học sớm nhất được ghi chép); các thuyền buôn Genova tháo chạy đã mang đại dịch lan khắp Địa Trung Hải năm 1347.',
    dynasticAndMilitaryImpact:
      'Buộc Anh và Pháp phải tạm ngừng giao chiến giữa Chiến tranh Trăm Năm; làm rung chuyển bộ máy thu thuế của Nhà Nguyên và Vương quốc Mamluk Ai Cập.',
    scientificOrSocialLegacy:
      'Sự thiếu hụt sức lao động khủng khiếp khiến tiền công nông dân tăng gấp đôi – gấp ba, làm TAN RÃ CHẾ ĐỘ NÔNG NÔ PHONG KIẾN Tây Âu, kích thích cơ giới hóa (máy in Gutenberg dùng ít thợ chép sách!) và năm 1377 cảng Ragusa (Dubrovnik) phát minh quy chế cách ly y tế 40 ngày "Quarantena" (Quarantine)!',
    relatedWarId: 'hundred-years-war',
    relatedCountryIsos: ['ITA', 'FRA', 'GBR', 'DEU', 'ESP', 'HRV', 'EGY'],
  },
  {
    id: 'columbian-smallpox-americas-1519',
    name: 'Đại Dịch Đậu Mùa & Sởi Châu Mỹ — Biến Cố Sinh Học Lớn Nhất Kỷ Nguyên Chinh Phạt',
    englishOrScientificName: 'Cocoliztli & Smallpox Epidemics of the Columbian Exchange (Variola major)',
    category: 'pandemic',
    periodDisplay: '1519 – 1600',
    yearNumeric: 1520,
    epicenter: { name: 'Kinh đô Tenochtitlan (Mexico) -> Đế chế Inca (Cusco, Peru)', lat: 19.432, lng: -99.133 },
    mapView: { center: [4.0, -78.0], zoom: 3 },
    colorHex: '#dc2626',
    casualtiesOrScaleEstimate: '~50 – 56 triệu cư dân bản địa Châu Mỹ thiệt mạng (giảm 80% – 90% dân số bản địa!)',
    causalAgentOrMechanism: 'Virus Đậu mùa (Variola), Sởi, Cúm và Thương hàn Cocoliztli từ Cựu Thế giới truyền sang quần thể thổ dân châu Mỹ bị cô lập di truyền 15.000 năm chưa từng có kháng thể.',
    affectedRegionsDisplay: 'Vùng Caribe, Đế chế Aztec (Mexico), Maya, Đế chế Inca (Dãy Andes) và thổ dân Bắc Mỹ',
    spreadPaths: [
      [[23.1, -82.3], [19.43, -99.13], [14.6, -90.5], [-0.22, -78.5], [-13.53, -71.96]],
    ],
    historicalTurningPoint:
      'Giải thích câu hỏi lớn nhất của lịch sử quân sự thế kỷ 16: vì sao chỉ vài trăm binh sĩ Tây Ban Nha của Hernán Cortés và Francisco Pizarro lại có thể đánh sập hai đế chế Aztec và Inca hùng mạnh có hàng triệu dân!',
    dynasticAndMilitaryImpact:
      'Năm 1520 dịch đậu mùa giết chết Hoàng đế Aztec Cuitláhuac chỉ sau 80 ngày lên ngôi và làm tê liệt quân phòng thủ Tenochtitlan; tại Nam Mỹ, dịch đậu mùa lan xuống Andes TRƯỚC cả khi Pizarro đặt chân tới, giết chết Hoàng đế Inca Huayna Capac cùng Thái tử kế vị (1527), châm ngòi nội chiến huynh đệ Atahualpa – Huáscar!',
    scientificOrSocialLegacy:
      'Sự suy giảm 50 triệu nông dân châu Mỹ khiến rừng nhiệt đới mọc phủ trở lại hàng chục triệu héc-ta đất canh tác, hấp thụ CO₂ làm nhiệt độ toàn cầu giảm nhẹ vào năm 1610 ("Orbis Spike" ghi nhận trong lõi băng Nam Cực!).',
    relatedWarId: 'spanish-conquest-aztec',
    relatedCountryIsos: ['MEX', 'PER', 'ECU', 'BOL', 'GTM', 'ESP'],
  },
  {
    id: 'little-ice-age-17c-crisis',
    name: 'Đỉnh Điểm Thời Kỳ Tiểu Băng Hà — Tổng Khủng Hoảng Thế Kỷ 17 & Sụp Đổ Nhà Minh',
    englishOrScientificName: 'The Little Ice Age & The General Crisis of the 17th Century (Maunder Minimum)',
    category: 'climate-shift',
    periodDisplay: '~1300 – 1850 (Lạnh cực đại: 1620 – 1715)',
    yearNumeric: 1644,
    epicenter: { name: 'Bắc Bán Cầu (Bắc Trung Hoa, Bắc Âu & Tây Âu)', lat: 44.0, lng: 45.0 },
    mapView: { center: [42.0, 60.0], zoom: 3 },
    colorHex: '#0ea5e9',
    casualtiesOrScaleEstimate: 'Nhiệt độ giảm 1–2°C; hàng chục triệu người chết đói trong chuỗi mất mùa Á – Âu thế kỷ 17',
    causalAgentOrMechanism: 'Cực tiểu vết đen Mặt Trời Maunder (1645–1715) kết hợp chuỗi phun trào núi lửa nhiệt đới làm suy yếu gió mùa châu Á và đóng băng sông Thames (London), kênh đào Hà Lan, eo biển Đan Mạch.',
    affectedRegionsDisplay: 'Trung Quốc cuối Minh, Nhật Bản, Bán đảo Scandinavia, Nga, Đức, Pháp và Anh',
    historicalTurningPoint:
      'Năm 1658 eo biển Great Belt đóng băng cứng đến mức Vua Thụy Điển Karl X Gustav dẫn toàn bộ kỵ binh và đại bác đi bộ thẳng qua mặt biển băng đánh tới tận Copenhagen!',
    dynasticAndMilitaryImpact:
      'Tại Trung Quốc, đợt đại hạn hán – sương giá tồi tệ nhất 500 năm (Hạn hán Sùng Trinh 1637–1643) làm nông dân Thiểm Tây chết đói hàng loạt, đẩy hàng triệu người gia nhập quân khởi nghĩa Lý Tự Thành lật đổ NHÀ ĐẠI MINH (04/1644) và thúc quân Mãn Châu vượt Trường Thành lập Nhà Thanh!',
    scientificOrSocialLegacy:
      'Thúc đẩy phổ biến giống KHOAI TÂY và NGÔ (từ châu Mỹ) chịu lạnh tốt hơn lúa mì khắp châu Âu – Đông Á, cứu sống hàng trăm triệu người và tạo bùng nổ dân số thế kỷ 18–19.',
    relatedWarId: 'thirty-years-war',
    relatedCountryIsos: ['CHN', 'GBR', 'SWE', 'DNK', 'NLD', 'FRA', 'RUS'],
  },
  {
    id: 'lisbon-earthquake-1755',
    name: 'Đại Động Đất & Sóng Thần Lisbon (1755) — Cú Sốc Triết Học Khai Sáng & Địa Chấn Học',
    englishOrScientificName: '1755 Lisbon Earthquake, Tsunami & Firestorm (~8,5 – 9,0 Mw)',
    category: 'volcano-earthquake',
    periodDisplay: 'Sáng Lễ Các Thánh 01/11/1755',
    yearNumeric: 1755,
    epicenter: { name: 'Đứt gãy Đại Tây Dương ngoài khơi Thủ đô Lisbon (Bồ Đào Nha)', lat: 38.722, lng: -9.139 },
    mapView: { center: [37.5, -9.0], zoom: 5 },
    colorHex: '#d97706',
    casualtiesOrScaleEstimate: '~30.000 – 50.000 người thiệt mạng; 85% công trình kiến trúc kinh đô Lisbon bị san phẳng',
    causalAgentOrMechanism: 'Động đất siêu mạnh ~8,7 Mw kéo theo 3 đợt sóng thần cao tới 15–20 mét ập vào cửa sông Tagus và bão lửa từ hàng vạn ngọn nến nhà thờ ngày lễ cháy suốt 5 ngày.',
    affectedRegionsDisplay: 'Bồ Đào Nha, Tây Nam Tây Ban Nha, Bờ biển Maroc (Bắc Phi); sóng thần lan tới tận Caribe & Anh',
    historicalTurningPoint:
      'Xảy ra đúng vào sáng Lễ Các Thánh khi các nhà thờ Lisbon chật kín tín đồ, thảm họa làm chấn động toàn bộ giới tư tưởng Khai sáng châu Âu (Voltaire viết "Bài thơ về Thảm họa Lisbon" và tiểu thuyết Candide; Immanuel Kant viết 3 chuyên luận khoa học đầu tiên giải thích động đất bằng địa vật lý tự nhiên thay vì sự trừng phạt thần linh!).',
    dynasticAndMilitaryImpact:
      'Phá hủy cung điện Ribeira cùng 70.000 cuốn sách và hải đồ vô giá thời Vasco da Gama, chấm dứt vĩnh viễn tham vọng siêu cường đế quốc của Bồ Đào Nha.',
    scientificOrSocialLegacy:
      'Thủ tướng Hầu tước Pombal gửi bảng câu hỏi khảo sát chấn động tới tất cả giáo xứ toàn quốc (khai sinh ngành ĐỊA CHẤN HỌC HIỆN ĐẠI) và tái thiết Lisbon bằng khung gỗ chữ X chống động đất ("Gaiola Pombalina") — công nghệ kiến trúc kháng chấn đầu tiên trên thế giới!',
    relatedCountryIsos: ['PRT', 'ESP', 'MAR'],
  },
  {
    id: 'tambora-year-without-summer-1815',
    name: 'Vụ Nổ Núi Lửa Tambora & "Năm Không Có Mùa Hè" (1815 – 1816)',
    englishOrScientificName: '1815 Eruption of Mount Tambora (VEI-7) & Year Without a Summer (1816)',
    category: 'volcano-earthquake',
    periodDisplay: '10/04/1815 – Mùa hè 1816',
    yearNumeric: 1816,
    epicenter: { name: 'Núi lửa Tambora, Đảo Sumbawa (Indonesia)', lat: -8.25, lng: 118.0 },
    mapView: { center: [18.0, 55.0], zoom: 2 },
    colorHex: '#f59e0b',
    casualtiesOrScaleEstimate: '>100.000 người thiệt mạng trực tiếp & do nạn đói toàn cầu (VEI-7 — lớn nhất 10.000 năm qua)',
    causalAgentOrMechanism: 'Vụ nổ thổi bay 1.400 mét đỉnh núi Tambora (tiếng nổ nghe thấy ở cách xa 2.600 km!), phun 150 km³ tro đá và màn sương axit sunfuric phản xạ ánh nắng Mặt Trời toàn cầu.',
    affectedRegionsDisplay: 'Đông Nam Á, Vân Nam (Trung Quốc), Ấn Độ, Tây Âu và Đông Bắc Hoa Kỳ',
    spreadPaths: [
      [[-8.25, 118.0], [25.0, 102.0], [46.2, 6.14], [42.36, -71.06]],
    ],
    historicalTurningPoint:
      'Mùa hè năm 1816 tuyết rơi dày giữa tháng 6 ở New England (Mỹ) và mưa lạnh ngập lụt không ngừng khắp Tây Âu gây nạn đói tồi tệ nhất thế kỷ 19.',
    dynasticAndMilitaryImpact:
      'Nghiên cứu khí tượng hiện đại chỉ ra bụi tro điện tích từ Tambora góp phần gây những trận mưa xối xả bất thường tại Bỉ giữa tháng 06/1815 làm lầy lội trận địa pháo binh của Napoleon ngay sáng trận WATERLOO (18/06/1815)!',
    scientificOrSocialLegacy:
      'Bất ngờ sản sinh hàng loạt phát minh văn hóa – kỹ thuật: do yến mạch đắt đỏ làm ngựa chết đói, Nam tước Đức Karl Drais phát minh ra XE ĐẠP đầu tiên (1817); bị mưa lạnh giam chân bên hồ Genève tháng 06/1816, nữ văn sĩ 18 tuổi Mary Shelley viết kiệt tác khoa học viễn tưởng FRANKENSTEIN; còn biến đổi sinh thái vịnh Bengal kích hoạt đại dịch Tả toàn cầu đầu tiên (1817)!',
    relatedWarId: 'napoleonic-wars',
    relatedCountryIsos: ['IDN', 'CHE', 'DEU', 'FRA', 'BEL', 'USA', 'CHN'],
  },
  {
    id: 'cholera-plague-microbiology-19c',
    name: 'Các Đại Dịch Tả – Dịch Hạch Thế Kỷ 19 & Cuộc Cách Mạng Vi Sinh Học (John Snow, Pasteur, Yersin)',
    englishOrScientificName: '19th-Century Cholera & Third Plague Pandemic -> Modern Epidemiology',
    category: 'pandemic',
    periodDisplay: '1817 – 1896 (Bước ngoặt 1854 & 1894)',
    yearNumeric: 1854,
    epicenter: { name: 'Sông Hằng -> Phố Broad (Luân Đôn 1854) & Hồng Kông / Nha Trang (Yersin 1894)', lat: 51.513, lng: -0.136 },
    mapView: { center: [28.0, 62.0], zoom: 3 },
    colorHex: '#06b6d4',
    casualtiesOrScaleEstimate: '~40+ triệu người thiệt mạng qua 6 đại dịch Tả & Đại dịch Hạch lần thứ 3 tại châu Á',
    causalAgentOrMechanism: 'Phẩy khuẩn Tả (Vibrio cholerae) truyền qua nguồn nước ô nhiễm theo tàu hơi nước thương mại và trực khuẩn Dịch hạch (Yersinia pestis).',
    affectedRegionsDisplay: 'Ấn Độ, Anh, Pháp, Nga, Bắc Mỹ, Trung Quốc và Đông Dương',
    historicalTurningPoint:
      'Năm 1854 tại khu Soho (Luân Đôn), bác sĩ John Snow vẽ BẢN ĐỒ ĐIỂM CA BỆNH quanh chiếc máy bơm nước phố Broad, bác bỏ thuyết "chướng khí" ngàn năm và chứng minh dịch tả lây qua nguồn nước!',
    dynasticAndMilitaryImpact:
      'Dịch tả từng cướp đi sinh mạng của triết gia Hegel (1831), Tổng thống Mỹ James K. Polk (1849), nhạc sĩ Tchaikovsky (1893) và làm suy giảm nặng quân số Anh – Pháp trong Chiến tranh Crimea (1854).',
    scientificOrSocialLegacy:
      'Buộc Luân Đôn, Paris, New York xây dựng hệ thống cống ngầm và nước sạch đô thị hiện đại; đặc biệt tháng 06/1894 bác sĩ ALEXANDRE YERSIN (người học trò kiệt xuất của Louis Pasteur sống trọn đời tại Nha Trang, lập Viện Pasteur Nha Trang 1895 và Trường Y Hà Nội 1902!) đã phân lập thành công vi khuẩn gây bệnh Dịch hạch — loài vi khuẩn được đặt tên Yersinia pestis để vinh danh ông!',
    relatedCountryIsos: ['GBR', 'IND', 'FRA', 'VNM', 'HKG'],
  },
  {
    id: 'spanish-flu-1918',
    name: 'Đại Dịch Cúm Tây Ban Nha (1918 – 1920) — Cơn Sóng Thần Sinh Học Cuối Thế Chiến I',
    englishOrScientificName: '1918 Influenza Pandemic (Virus Cúm A/H1N1)',
    category: 'pandemic',
    periodDisplay: '03/1918 – 04/1920 (3 làn sóng toàn cầu)',
    yearNumeric: 1918,
    epicenter: { name: 'Trại huấn luyện quân sự Camp Funston (Kansas, Mỹ) -> Các chiến hào Tây Âu & Toàn cầu', lat: 39.099, lng: -96.727 },
    mapView: { center: [35.0, -35.0], zoom: 3 },
    colorHex: '#f43f5e',
    casualtiesOrScaleEstimate: '~50 – 100 triệu người thiệt mạng; lây nhiễm ~500 triệu người (1/3 dân số thế giới năm 1918!)',
    causalAgentOrMechanism: 'Chủng virus Cúm A/H1N1 nguồn gốc gia cầm kích hoạt phản ứng miễn dịch quá mức ("Bão Cytokine") gây tử vong đặc biệt cao ở thanh niên khỏe mạnh từ 20–40 tuổi!',
    affectedRegionsDisplay: 'Toàn bộ 6 châu lục từ chiến trường Châu Âu, Bắc Mỹ, Ấn Độ (~17 triệu người mất) tới tận Bắc Cực',
    spreadPaths: [
      [[39.1, -96.7], [40.7, -74.0], [48.39, -4.48], [48.85, 2.35], [19.07, 72.87]],
      [[48.39, -4.48], [8.48, -13.23], [-33.9, 18.4]],
    ],
    historicalTurningPoint:
      'Không hề bắt nguồn từ Tây Ban Nha! Do các nước tham chiến (Mỹ, Anh, Pháp, Đức) kiểm duyệt báo chí giấu dịch để giữ tinh thần quân sĩ, chỉ có Tây Ban Nha đứng trung lập tự do đưa tin (kể cả khi Vua Tây Ban Nha Alfonso XIII mắc bệnh) nên thế giới gọi nhầm là "Cúm Tây Ban Nha".',
    dynasticAndMilitaryImpact:
      'Làm tê liệt Tổng tiến công Mùa Xuân 1918 của Tướng Đức Ludendorff trên Mặt trận phía Tây (hàng trăm nghìn lính Đức sốt liệt giường trong chiến hào) và khiến Tổng thống Mỹ Woodrow Wilson suy kiệt nặng ngay giữa Hội nghị Hòa bình Versailles 1919!',
    scientificOrSocialLegacy:
      'Thúc đẩy hầu hết các quốc gia thành lập Bộ Y tế công cộng quốc gia, mạng lưới giám sát dịch tễ quốc tế (tiền thân của Tổ chức Y tế Thế giới WHO) và ngành Virus học hiện đại.',
    relatedWarId: 'world-war-i',
    relatedCountryIsos: ['USA', 'FRA', 'GBR', 'DEU', 'ESP', 'IND'],
  },
  {
    id: 'indian-ocean-tohoku-megathrust-21c',
    name: 'Hai Trận Siêu Động Đất – Sóng Thần Thế Kỷ 21: Ấn Độ Dương (2004) & Đông Nhật Bản – Fukushima (2011)',
    englishOrScientificName: '2004 Indian Ocean (9,1–9,3 Mw) & 2011 Tōhoku Earthquake and Tsunami (9,1 Mw)',
    category: 'volcano-earthquake',
    periodDisplay: '26/12/2004 & 11/03/2011',
    yearNumeric: 2011,
    epicenter: { name: 'Ngoài khơi Aceh (Sumatra 2004) & Ngoài khơi vùng Tōhoku – Fukushima (Nhật Bản 2011)', lat: 38.297, lng: 142.373 },
    mapView: { center: [18.0, 118.0], zoom: 3 },
    colorHex: '#fbbf24',
    casualtiesOrScaleEstimate: '~227.898 người thiệt mạng tại 14 nước Ấn Độ Dương (2004) & ~19.759 người thiệt mạng tại Nhật Bản (2011)',
    causalAgentOrMechanism: 'Đứt gãy hút chìm mảng kiến tạo đáy đại dương nâng cột nước khổng lồ tạo sóng thần cao 30–40 mét lao vào đất liền với vận tốc ngang máy bay phản lực trên biển sâu (800 km/h).',
    affectedRegionsDisplay: 'Indonesia (Aceh), Thái Lan, Sri Lanka, Ấn Độ (2004) & Vùng Đông Bắc Nhật Bản – Nhà máy điện hạt nhân Fukushima Daiichi (2011)',
    historicalTurningPoint:
      'Tại Aceh (Indonesia), thảm họa sóng thần 2004 bất ngờ thúc đẩy Chính phủ Indonesia và Phong trào Aceh Tự do (GAM) ký Hòa ước Helsinki (08/2005) chấm dứt 30 năm xung đột vũ trang để cùng tái thiết quê hương!',
    dynasticAndMilitaryImpact:
      'Sự cố tan chảy lõi lò phản ứng Fukushima Daiichi (03/2011) khiến Đức quyết định đóng cửa toàn bộ điện hạt nhân (tạo hệ lụy phụ thuộc khí đốt trước cuộc khủng hoảng năng lượng 2022) và làm thay đổi tiêu chuẩn an toàn lò phản ứng thế hệ III+/IV toàn cầu.',
    scientificOrSocialLegacy:
      'Thiết lập Hệ thống Cảnh báo Sóng thần Ấn Độ Dương – Thái Bình Dương bằng phao cảm biến áp suất đáy biển sâu DART kết nối vệ tinh thời gian thực.',
    relatedCountryIsos: ['IDN', 'JPN', 'THA', 'LKA', 'IND', 'DEU'],
  },
  {
    id: 'covid19-and-climate-records-2026',
    name: 'Đại Dịch COVID-19 (2019 – 2023) & Kỷ Nguyên Khí Hậu Cực Đoan Kỷ Lục (2024 – 12/2026)',
    englishOrScientificName: 'SARS-CoV-2 Pandemic & Anthropocene +1.5°C Climate Threshold (2020–2026)',
    category: 'pandemic',
    periodDisplay: '12/2019 – 05/2023 (COVID-19) & Kỷ lục Khí hậu 2024 – 12/2026',
    yearNumeric: 2020,
    epicenter: { name: 'Phạm vi Toàn cầu (Từ cú sốc y tế 2020 đến Kỷ lục nhiệt độ & Siêu bão 2024–2026)', lat: 21.028, lng: 105.854 },
    mapView: { center: [24.0, 30.0], zoom: 2 },
    colorHex: '#10b981',
    casualtiesOrScaleEstimate: '~7,1 triệu ca tử vong xác nhận chính thức (WHO ước tính tử vong vượt mức toàn cầu ~15–20 triệu người); >13,5 tỷ liều vắc-xin đã tiêm',
    causalAgentOrMechanism: 'Virus corona SARS-CoV-2 lây truyền qua giọt bắn/khí dung đường hô hấp; song hành với nồng độ CO₂ khí quyển vượt 425 ppm đẩy nhiệt độ toàn cầu năm 2024–2026 lập đỉnh nóng nhất lịch sử quan trắc.',
    affectedRegionsDisplay: 'Toàn bộ 242 quốc gia và vùng lãnh thổ trên Trái Đất',
    historicalTurningPoint:
      'Lần đầu tiên trong lịch sử nhân loại, hơn 4 tỷ người cùng thực hiện giãn cách xã hội năm 2020 — và cũng lần đầu tiên khoa học chế tạo thành công VẮC-XIN CÔNG NGHỆ mRNA (Giải Nobel Y sinh 2023 cho Katalin Karikó & Drew Weissman) chỉ trong chưa đầy 11 tháng kể từ khi giải mã bộ gen virus!',
    dynasticAndMilitaryImpact:
      'Làm đứt gãy chuỗi cung ứng chip bán dẫn – hàng hải, thúc đẩy lạm phát toàn cầu 2021–2023 và tái cấu trúc chuỗi sản xuất đa dạng hóa ("Trung Quốc + 1" hướng mạnh vào Việt Nam, Ấn Độ, Mexico). Giai đoạn 2024–2026 chứng kiến các hiện tượng thời tiết cực đoan như Siêu bão Yagi (09/2024 — mạnh nhất Biển Đông trong 30 năm đổ bộ Bắc Bộ Việt Nam), thúc đẩy năng lực ứng cứu thiên tai quân – dân sự hiện đại.',
    scientificOrSocialLegacy:
      'Tăng tốc 10 năm chuyển đổi số (làm việc từ xa, thanh toán không tiền mặt, y tế từ xa, giáo dục trực tuyến), đặt nền móng sinh học phân tử mRNA cho vắc-xin ung thư và thúc đẩy cuộc đua chuyển dịch năng lượng tái tạo – lưu trữ pin toàn cầu năm 2026.',
    relatedCountryIsos: ['VNM', 'CHN', 'USA', 'IND', 'ITA', 'GBR', 'DEU'],
  },
  {
    id: 'antonine-plague-165',
    name: 'Đại Dịch Antonine — Cơn Chấn Động Làm Lung Lay Kỷ Nguyên "Hòa Bình La Mã" (Pax Romana)',
    englishOrScientificName: 'Antonine Plague / Plague of Galen (165 – 180 SCN)',
    category: 'pandemic',
    periodDisplay: '165 – 180 SCN (Triều Hoàng đế Marcus Aurelius)',
    yearNumeric: 165,
    epicenter: { name: 'Seleucia (Lưỡng Hà) lan tới Rome & toàn Đế chế La Mã', lat: 41.9, lng: 12.49 },
    mapView: { center: [40.0, 22.0], zoom: 4 },
    colorHex: '#e11d48',
    casualtiesOrScaleEstimate: '~5 – 10 triệu người tử vong (~10–15% dân số Đế chế La Mã); lúc đỉnh điểm ~2.000 người chết mỗi ngày tại Rome',
    causalAgentOrMechanism: 'Được giới dịch tễ học hiện đại xác định nhiều khả năng là virus Đậu mùa (Variola) hoặc Sởi, được các quân đoàn La Mã mang về sau chiến dịch tại Lưỡng Hà.',
    affectedRegionsDisplay: 'Toàn bộ lưu vực Địa Trung Hải, Ý, Gaul, Ai Cập và biên giới sông Danube',
    historicalTurningPoint:
      'Ghi chép lâm sàng tỉ mỉ của danh y Hy Lạp Galen (ngự y của Hoàng đế Marcus Aurelius) là một trong những tài liệu mô tả dịch tễ học sớm và chuẩn xác nhất thời cổ đại.',
    dynasticAndMilitaryImpact:
      'Cướp đi sinh mạng của đồng Hoàng đế Lucius Verus và làm suy giảm nghiêm trọng quân số các quân đoàn bảo vệ biên giới sông Danube, buộc Marcus Aurelius phải tuyển cả nô lệ và đấu sĩ vào quân đội.',
    scientificOrSocialLegacy:
      'Đánh dấu mốc chấm dứt thời kỳ cực thịnh Pax Romana, làm suy giảm thương mại La Mã – Ấn Độ Dương và thúc đẩy sự lan truyền nhanh chóng của Kitô giáo sơ khai nhờ mạng lưới chăm sóc người bệnh.',
    relatedCountryIsos: ['ITA', 'GRC', 'EGY', 'IRQ'],
  },
  {
    id: 'volcanic-winter-536ad',
    name: 'Năm 536 Tăm Tối Nhất Lịch Sử — Mùa Đông Núi Lửa & Kỷ Băng Hà Nhỏ Hậu Cổ Đại',
    englishOrScientificName: 'Volcanic Winter of 536 AD & Late Antique Little Ice Age (536 – 547)',
    category: 'volcano-earthquake',
    periodDisplay: '536 – 547 SCN (Đỉnh điểm sương mù che mặt trời suốt 18 tháng)',
    yearNumeric: 536,
    epicenter: { name: 'Phun trào siêu núi lửa tại Iceland & Trung Mỹ (phủ bụi toàn Bắc Bán cầu)', lat: 64.96, lng: -19.02 },
    mapView: { center: [46.0, 15.0], zoom: 3 },
    colorHex: '#f59e0b',
    casualtiesOrScaleEstimate: 'Nhiệt độ mùa hè Bắc Bán cầu tụt giảm 1,5°C – 2,5°C; mất mùa và nạn đói lan rộng từ châu Âu tới Trung Quốc',
    causalAgentOrMechanism: 'Chuỗi phun trào núi lửa cực lớn năm 536, 540 và 547 bơm hàng chục triệu tấn sol khí lưu huỳnh lên tầng bình lưu, khiến ánh nắng mặt trời mờ đục như ánh trăng suốt 18 tháng.',
    affectedRegionsDisplay: 'Châu Âu, Địa Trung Hải, Trung Á, Trung Quốc (tuyết rơi giữa tháng 8 thời Bắc Ngụy) và Trung Mỹ',
    historicalTurningPoint:
      'Sử gia Byzantine Procopius ghi chép: "Mặt trời tỏa ra ánh sáng không có độ chói như mặt trăng suốt cả năm". Cú sốc khí hậu này trực tiếp đẩy nhân loại vào nạn đói lớn và mở đường cho Đại dịch Justinian năm 541.',
    dynasticAndMilitaryImpact:
      'Góp phần làm suy sụp nền kinh tế Đế chế Đông La Mã, đẩy nhanh sự tan rã của các bộ tộc thảo nguyên Á – Âu (di cư người Avar sang châu Âu) và biến động chính trị tại Bắc Triều Trung Quốc.',
    scientificOrSocialLegacy:
      'Phân tích lõi băng Greenland và vòng cây cổ thụ thế kỷ 21 đã giải mã chính xác niên đại vụ phun trào, trở thành bằng chứng kinh điển về mối liên hệ giữa cú sốc khí hậu và sự sụp đổ xã hội.',
    relatedCountryIsos: ['ISL', 'ITA', 'GRC', 'CHN'],
  },
  {
    id: 'irish-great-famine-1845',
    name: 'Đại Nạn Đói Khoai Tây Ireland — Bi Kịch Dịch Bệnh Cây Trồng & Làn Sóng Di Cư Đại Tây Dương',
    englishOrScientificName: 'Great Famine of Ireland / An Gorta Mór (1845 – 1852)',
    category: 'climate-shift',
    periodDisplay: '1845 – 1852',
    yearNumeric: 1845,
    epicenter: { name: 'Đảo Ireland (chịu tác động nặng nhất tại miền Tây & Nam Ireland)', lat: 53.14, lng: -7.69 },
    mapView: { center: [53.3, -7.8], zoom: 6 },
    colorHex: '#0ea5e9',
    casualtiesOrScaleEstimate: '~1 triệu người chết vì đói và dịch sốt phát ban; ~1,5 – 2 triệu người buộc phải di cư sang Mỹ, Canada, Anh và Úc',
    causalAgentOrMechanism: 'Nấm mốc sương Phytophthora infestans phá hủy hàng loạt mùa màng khoai tây đơn canh, trầm trọng thêm bởi chính sách kinh tế thị trường tự do cứng nhắc thời bấy giờ.',
    affectedRegionsDisplay: 'Ireland, Scotland và làn sóng di cư sang Bắc Mỹ – Châu Đại Dương',
    historicalTurningPoint:
      'Dân số Ireland tụt giảm gần 25% chỉ trong 7 năm và đến tận năm 2026 vẫn chưa phục hồi về mức trước năm 1845 (~8,2 triệu dân).',
    dynasticAndMilitaryImpact:
      'Làm sâu sắc phong trào đòi độc lập dân tộc Ireland khỏi Đế quốc Anh và định hình cộng đồng người Mỹ gốc Ireland có ảnh hưởng lớn trong chính trường Hoa Kỳ (từ gia tộc Kennedy đến Tổng thống Joe Biden).',
    scientificOrSocialLegacy:
      'Khai sinh ngành Bệnh học Thực vật hiện đại (Plant Pathology) và để lại bài học kinh điển về rủi ro của nông nghiệp đơn canh thiếu đa dạng sinh học.',
    relatedCountryIsos: ['IRL', 'GBR', 'USA', 'CAN'],
  },
  {
    id: 'krakatoa-eruption-1883',
    name: 'Vụ Nổ Siêu Núi Lửa Krakatoa — Tiếng Nổ Lớn Nhất Lịch Sử Hiện Đại & Sóng Thần Eo Biển Sunda',
    englishOrScientificName: '1883 Eruption of Krakatoa (26 – 27/08/1883)',
    category: 'volcano-earthquake',
    periodDisplay: '26 – 27/08/1883',
    yearNumeric: 1883,
    epicenter: { name: 'Đảo núi lửa Krakatoa, Eo biển Sunda (Indonesia)', lat: -6.102, lng: 105.423 },
    mapView: { center: [-6.1, 105.4], zoom: 6 },
    colorHex: '#f97316',
    casualtiesOrScaleEstimate: '>36.400 người thiệt mạng (chủ yếu do sóng thần cao tới 30–40m); nhiệt độ toàn cầu giảm ~0,4–1,2°C trong năm kế tiếp',
    causalAgentOrMechanism: 'Vụ nổ núi lửa cấp VEI-6 tương đương ~200 megaton TNT (gấp 13.000 lần bom nguyên tử Hiroshima), phát ra sóng xung kích khí áp đi vòng quanh Trái Đất tới 7 lần.',
    affectedRegionsDisplay: 'Eo biển Sunda, Java, Sumatra (Indonesia); tiếng nổ nghe rõ cách 4.800 km tận đảo Mauritius và Perth (Úc)',
    historicalTurningPoint:
      'Là thảm họa thiên nhiên toàn cầu đầu tiên được truyền tin tức thời khắp thế giới nhờ mạng lưới cáp điện báo xuyên đại dương mới lắp đặt cuối thế kỷ 19.',
    dynasticAndMilitaryImpact:
      'Làm rung chuyển bộ máy cai trị thuộc địa Đông Ấn Hà Lan tại Java – Sumatra và thúc đẩy sự ra đời của các đài quan trắc địa chấn – khí tượng quốc tế.',
    scientificOrSocialLegacy:
      'Các hạt bụi mịn tầng bình lưu tạo nên bầu trời hoàng hôn đỏ rực khắp châu Âu năm 1883–1884 — được cho là nguồn cảm hứng cho nền trời đỏ rực trong kiệt tác hội họa "Tiếng Thét" (The Scream) của Edvard Munch.',
    relatedCountryIsos: ['IDN', 'NLD', 'AUS'],
  },
  {
    id: 'dust-bowl-1930s',
    name: 'Thảm Họa Bão Bụi Dust Bowl — Cuộc Khủng Hoảng Sinh Thái Nông Nghiệp Bắc Mỹ',
    englishOrScientificName: 'The Dust Bowl (1930 – 1936 • Great Plains, Hoa Kỳ & Canada)',
    category: 'climate-shift',
    periodDisplay: '1930 – 1936 (Đỉnh điểm "Ngày Chủ Nhật Đen" 14/04/1935)',
    yearNumeric: 1934,
    epicenter: { name: 'Vùng Đại Bình Nguyên (Oklahoma, Texas, Kansas, Colorado, Hoa Kỳ)', lat: 36.7, lng: -101.5 },
    mapView: { center: [37.5, -100.0], zoom: 5 },
    colorHex: '#d97706',
    casualtiesOrScaleEstimate: '~2,5 triệu nông dân phải rời bỏ nhà cửa di cư về California; hơn 400.000 km² đất canh tác bị xói mòn nghiêm trọng',
    causalAgentOrMechanism: 'Sự kết hợp chết người giữa đợt hạn hán kéo dài nhiều năm và kỹ thuật cày xới công nghiệp quá mức phá hủy lớp cỏ bản địa giữ đất của Đại Bình Nguyên.',
    affectedRegionsDisplay: 'Trung Tây Hoa Kỳ và Nam Thảo nguyên Canada; mây bụi đen bay tận Washington, D.C. và Đại Tây Dương',
    historicalTurningPoint:
      'Cộng hưởng với cuộc Đại Suy Thoái 1929, buộc chính quyền Tổng thống Franklin D. Roosevelt triển khai chương trình bảo tồn đất đai quy mô lớn nhất lịch sử (Soil Conservation Service).',
    dynasticAndMilitaryImpact:
      'Thay đổi căn bản cơ cấu dân số bờ Tây Hoa Kỳ và định hình hệ thống trợ cấp – bảo hiểm nông nghiệp hiện đại.',
    scientificOrSocialLegacy:
      'Truyền cảm hứng cho kiệt tác văn học đoạt giải Pulitzer "Chùm Nho Phẫn Nộ" (The Grapes of Wrath — John Steinbeck) và đặt nền móng cho nông nghiệp bảo tồn (trồng đai rừng chắn gió, canh tác không làm đất).',
    relatedCountryIsos: ['USA', 'CAN'],
  },
  {
    id: 'smallpox-eradication-1980',
    name: 'Chiến Thắng Tuyệt Đối Trước Bệnh Đậu Mùa — Kỳ Tích Thanh Toán Hoàn Toàn Một Đại Dịch Lịch Sử',
    englishOrScientificName: 'Global Eradication of Smallpox (WHO • 08/05/1980)',
    category: 'pandemic',
    periodDisplay: '1967 – 08/05/1980 (Chấm dứt 3.000 năm bệnh Đậu mùa)',
    yearNumeric: 1980,
    epicenter: { name: 'Chiến dịch tiêm chủng vòng toàn cầu do WHO điều phối (ca tự nhiên cuối cùng tại Somalia 1977)', lat: 46.204, lng: 6.143 },
    mapView: { center: [15.0, 35.0], zoom: 2 },
    colorHex: '#10b981',
    casualtiesOrScaleEstimate: 'Chấm dứt căn bệnh từng cướp đi ~300 – 500 triệu sinh mạng chỉ riêng trong thế kỷ 20; tiết kiệm >1 tỷ USD chi phí y tế mỗi năm kể từ 1980',
    causalAgentOrMechanism: 'Chiến lược "giám sát và tiêm chủng bao vây" (Ring Vaccination) kết hợp kim tiêm hai chĩa (bifurcated needle) và vắc-xin đông khô bền nhiệt của Tổ chức Y tế Thế giới (WHO).',
    affectedRegionsDisplay: 'Toàn cầu — hợp tác y tế hiếm hoi vượt qua ranh giới Chiến tranh Lạnh giữa Mỹ, Liên Xô và các nước đang phát triển',
    historicalTurningPoint:
      'Ngày 08/05/1980, Đại hội đồng Y tế Thế giới chính thức tuyên bố Trái Đất hoàn toàn sạch bóng bệnh Đậu mùa — căn bệnh truyền nhiễm ở người đầu tiên và duy nhất tính đến nay bị tiêu diệt tuyệt đối.',
    dynasticAndMilitaryImpact:
      'Chứng minh ngay cả giữa đỉnh điểm Chiến tranh Lạnh, hợp tác khoa học quốc tế vẫn có thể đạt được kỳ tích bảo vệ toàn nhân loại.',
    scientificOrSocialLegacy:
      'Trở thành hình mẫu chuẩn mực cho Chương trình Tiêm chủng Mở rộng (EPI) bảo vệ hàng trăm triệu trẻ em khỏi bại liệt, sởi, uốn ván và bạch hầu trên toàn thế giới.',
    relatedCountryIsos: ['CHE', 'USA', 'RUS', 'IND', 'SOM', 'VNM'],
  },
];

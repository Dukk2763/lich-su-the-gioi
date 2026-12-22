export type WonderCategoryId =
  | 'ancient-7'
  | 'new-7'
  | 'civilization-masterpieces'
  | 'natural-7';

export type WonderPreservationStatus = 'extant' | 'destroyed';

export interface WonderCategoryMeta {
  id: WonderCategoryId;
  label: string;
  shortLabel: string;
  badgeColor: string;
  markerColor: string;
  description: string;
}

export interface WorldWonderRecord {
  id: string;
  name: string;
  nativeOrEnglishName: string;
  category: WonderCategoryId;
  status: WonderPreservationStatus;
  statusLabel: string;
  country: string;
  countryIso3: string;
  locationDisplay: string;
  coordinates: [number, number]; // [lat, lng]
  dateBuiltOrAge: string;
  sortYear: number;
  builderOrOrigin: string;
  dimensionsAndScale: string;
  unescoInfo: string;
  summary: string;
  architecturalOrNaturalHighlights: string[];
  historicalFateOrConservation: string;
  imageUrl: string;
  imageSource: string;
}

export const WONDER_CATEGORIES: WonderCategoryMeta[] = [
  {
    id: 'ancient-7',
    label: '7 Kỳ Quan Thế Giới Cổ Đại',
    shortLabel: '7 Kỳ Quan Cổ Đại',
    badgeColor: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
    markerColor: '#f59e0b',
    description:
      'Danh sách 7 tuyệt tác kiến trúc & điêu khắc vĩ đại nhất vùng Địa Trung Hải – Lưỡng Hà cổ đại do Antipater xứ Sidon và Philo xứ Byzantium ghi chép (TK 2 TCN). Chỉ duy nhất Đại Kim tự tháp Giza còn tồn tại đến ngày nay.',
  },
  {
    id: 'new-7',
    label: '7 Tân Kỳ Quan Thế Giới (New7Wonders)',
    shortLabel: '7 Tân Kỳ Quan',
    badgeColor: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
    markerColor: '#f43f5e',
    description:
      '7 công trình biểu tượng vĩ đại của văn minh nhân loại trên khắp các châu lục được hơn 100 triệu lượt bình chọn toàn cầu công bố ngày 07/07/2007 tại Lisbon (Bồ Đào Nha).',
  },
  {
    id: 'civilization-masterpieces',
    label: 'Kỳ Quan Trung Đại & Tuyệt Tác Văn Minh',
    shortLabel: 'Kỳ Quan Văn Minh',
    badgeColor: 'text-violet-300 border-violet-500/40 bg-violet-500/15',
    markerColor: '#a855f7',
    description:
      'Những đỉnh cao kiến trúc, tôn giáo và lăng tẩm huyền thoại từng được tôn vinh là kỳ quan thế giới thời Trung đại hoặc biểu tượng trường tồn của các nền văn minh Á – Âu – Phi.',
  },
  {
    id: 'natural-7',
    label: 'Kỳ Quan Thiên Nhiên Thế Giới',
    shortLabel: 'Kỳ Quan Thiên Nhiên',
    badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
    markerColor: '#10b981',
    description:
      '7 Tân Kỳ quan Thiên nhiên Thế giới (New7Wonders of Nature, trong đó có Vịnh Hạ Long của Việt Nam) cùng Rạn san hô Great Barrier Reef — những kiệt tác địa chất và sinh thái ngoạn mục nhất hành tinh.',
  },
];

export const WORLD_WONDERS: WorldWonderRecord[] = [
  // ============================================================================
  // I. 7 KỲ QUAN THẾ GIỚI CỔ ĐẠI (7/7)
  // ============================================================================
  {
    id: 'wonder-great-pyramid-giza',
    name: 'Đại Kim Tự Tháp Giza (Khufu)',
    nativeOrEnglishName: 'Great Pyramid of Giza • أهرامات الجيزة',
    category: 'ancient-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại nguyên vẹn (~4.580 năm)',
    country: 'Ai Cập',
    countryIso3: 'EGY',
    locationDisplay: 'Cao nguyên Giza, ngoại ô Cairo, Ai Cập',
    coordinates: [29.9792, 31.1342],
    dateBuiltOrAge: '~2580 – 2560 TCN (Vương triều thứ 4 Cổ Vương quốc)',
    sortYear: -2560,
    builderOrOrigin: 'Pharaoh Khufu (Cheops) & Tể tướng kiến trúc sư Hemiunu',
    dimensionsAndScale:
      'Cao nguyên thủy 146,6 m (nay 138,5 m) • Cạnh đáy 230,3 m • ~2,3 triệu khối đá vôi & đá hoa cương Aswan (~5,75 triệu tấn)',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1979 (Memphis & Necropolis) • Kỳ quan Danh dự New7Wonders',
    summary:
      'Kỳ quan cổ đại lâu đời nhất và là công trình duy nhất trong 7 Kỳ quan Thế giới Cổ đại còn đứng vững đến thế kỷ 21; giữ kỷ lục công trình nhân tạo cao nhất Trái Đất suốt hơn 3.800 năm.',
    architecturalOrNaturalHighlights: [
      'Độ chính xác trắc địa phi thường: bốn cạnh đáy dài ~230,3 m lệch nhau chưa tới 4,4 cm và định hướng thẳng bốn hướng Bắc – Nam – Đông – Tây với sai số chỉ 3/60 độ.',
      'Hầm mộ Nhà Vua ở tâm kim tự tháp được ghép bằng những dầm đá granite đỏ Aswan nặng 50–80 tấn vận chuyển xuôi sông Nile từ cách xa hơn 800 km.',
      'Năm 2017–2023, dự án ScanPyramids dùng tia vũ trụ muon phát hiện khoang trống lớn (Big Void dài 30 m) và hành lang ẩn phía Bắc chưa từng có người bước vào suốt 45 thế kỷ.',
    ],
    historicalFateOrConservation:
      'Lớp vỏ đá vôi trắng Tura mài nhẵn phản chiếu ánh mặt trời bị bong tróc sau trận động đất Cairo năm 1303 và bị tháo dỡ xây công trình trung đại, nhưng khối lõi khổng lồ vẫn trường tồn bất biến.',
    imageUrl: '/images/wonders/great-pyramid-giza.jpg',
    imageSource: 'Wikimedia Commons – Giza Pyramids Panorama',
  },
  {
    id: 'wonder-hanging-gardens-babylon',
    name: 'Vườn Treo Babylon',
    nativeOrEnglishName: 'Hanging Gardens of Babylon',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Đã biến mất trong cổ sử (Bí ẩn khảo cổ Lưỡng Hà)',
    country: 'Iraq (Lưỡng Hà cổ đại)',
    countryIso3: 'IRQ',
    locationDisplay: 'Kinh đô Babylon (gần Hillah) hoặc Nineveh, Lưỡng Hà (Iraq)',
    coordinates: [32.5422, 44.421],
    dateBuiltOrAge: '~605 – 562 TCN (Đế quốc Tân Babylon)',
    sortYear: -600,
    builderOrOrigin: 'Truyền thống gắn với Quốc vương Nebuchadnezzar II tặng Hoàng hậu Amytis xứ Media (giả thuyết hiện đại của Stephanie Dalley gắn với Vua Sennacherib tại Nineveh)',
    dimensionsAndScale:
      'Mô tả cổ sử: đài bậc thang vuông mỗi cạnh ~120 m, cao ~23–25 m ngang tường thành Babylon, nâng đỡ bởi hệ thống vòm gạch nung chống thấm nhựa đường bitum & chì',
    unescoInfo: 'Khu khảo cổ thành cổ Babylon được UNESCO công nhận Di sản Thế giới năm 2019',
    summary:
      'Kỳ quan lãng mạn và bí ẩn bậc nhất cổ đại: một ngọn núi nhân tạo xanh rợp cây cổ thụ, cọ và hoa thơm mọc trên những tầng sân thượng xây bằng vòm đá – gạch giữa vùng đồng bằng khô hạn Lưỡng Hà.',
    architecturalOrNaturalHighlights: [
      'Sử gia Strabo và Philo xứ Byzantium mô tả hệ thống bơm nước trục vít và guồng gàu liên hoàn đưa nước từ sông Euphrates lên tầng cao nhất để tưới đẫm các bồn đất sâu trồng cây thân gỗ lớn.',
      'Mỗi tầng vườn được chống thấm tinh vi bằng lớp lau sậy trộn nhựa đường (bitumen), hai lớp gạch nung và tấm chì đúc ngăn hơi ẩm ăn mòn móng vòm phía dưới.',
      'Nhà Đông phương học Oxford Stephanie Dalley giải mã văn bia chữ hình nêm Assyria cho thấy một khu vườn bậc thang có vít nâng nước tương tự từng được Vua Sennacherib kiến thiết tại Nineveh (~700 TCN).',
    ],
    historicalFateOrConservation:
      'Đây là kỳ quan duy nhất trong 7 Kỳ quan Cổ đại chưa xác định được nền móng khảo cổ dứt khoát tại Babylon; theo sử liệu Hy Lạp – La Mã, công trình suy tàn và sụp đổ do động đất cùng sự đổi dòng của sông Euphrates sau thế kỷ 1 TCN.',
    imageUrl: '/images/world-wonders/hanging-gardens-babylon.jpg',
    imageSource: 'Wikimedia Commons – Hanging Gardens of Babylon (Tranh khắc màu lịch sử thế kỷ 19)',
  },
  {
    id: 'wonder-statue-of-zeus',
    name: 'Tượng Thần Zeus Ở Olympia',
    nativeOrEnglishName: 'Statue of Zeus at Olympia • Άγαλμα του Ολυμπίου Διός',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Bị hủy hoại trong hỏa hoạn thế kỷ 5 SCN',
    country: 'Hy Lạp',
    countryIso3: 'GRC',
    locationDisplay: 'Thánh địa Olympia, bán đảo Peloponnese, Hy Lạp',
    coordinates: [37.6379, 21.63],
    dateBuiltOrAge: '~438 – 435 TCN (Thời kỳ Hoàng kim Hy Lạp Cổ điển)',
    sortYear: -435,
    builderOrOrigin: 'Đại danh sư điêu khắc Phidias xứ Athens (tác giả tượng Athena Parthenos)',
    dimensionsAndScale:
      'Tượng ngồi cao ~12,4 – 13 m (chạm sát trần đền Zeus) • Đế rộng 6,5 m × sâu 1 m • Kỹ thuật Chryselephantine (khung gỗ tuyết tùng ốp ngà voi và tấm vàng ròng chạm trổ)',
    unescoInfo: 'Khu khảo cổ Olympia là Di sản Thế giới UNESCO từ năm 1989',
    summary:
      'Tuyệt phẩm điêu khắc tôn nghiêm nhất thế giới Hy Lạp cổ đại, ngự tại thánh địa khai sinh Thế vận hội Olympic — uy nghi đến mức người Hy Lạp cổ truyền tụng rằng ai chết mà chưa từng chiêm bái tượng Zeus tại Olympia là một nỗi bất hạnh.',
    architecturalOrNaturalHighlights: [
      'Thần tối cao Zeus ngự trên ngai gỗ mun khảm vàng, đá quý và ngà voi: tay phải nâng tượng Nữ thần Chiến thắng Nike có cánh, tay trái cầm quyền trượng đậu chim đại bàng vàng.',
      'Để bảo vệ các phiến ngà voi ghép tạo làn da thần Zeus không bị nứt nẻ trong khí hậu ẩm đầm lầy Olympia, một hồ cạn lát đá đen chứa dầu ô-liu được thiết kế ngay trước chân tượng vừa giữ ẩm vừa phản chiếu ánh sáng lung linh.',
      'Năm 1954–1958, các nhà khảo cổ Đức khai quật chính xác xưởng điêu khắc của Phidias ngay cạnh đền Zeus, tìm thấy khuôn đất nung đúc áo choàng vàng và chiếc cốc gốm khắc dòng chữ "Tôi thuộc về Phidias" (ΦΕΙΔΙΟΥ ΕΙΜΙ).',
    ],
    historicalFateOrConservation:
      'Sau khi Hoàng đế Đông La Mã Theodosius I bãi bỏ lễ hội ngoại giáo (~391 SCN), bức tượng được chở về cung điện Lausus ở Constantinople rồi bị thiêu rụi trong trận đại hỏa hoạn năm 475 SCN.',
    imageUrl: '/images/world-wonders/statue-of-zeus.jpg',
    imageSource: 'Wikimedia Commons – Le Jupiter Olympien (Quatremère de Quincy, 1815)',
  },
  {
    id: 'wonder-temple-of-artemis',
    name: 'Đền Thờ Thần Artemis Ở Ephesus',
    nativeOrEnglishName: 'Temple of Artemis at Ephesus • Ἀρτεμίσιον',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Phế tích nền móng & 1 cột cẩm thạch phục dựng',
    country: 'Thổ Nhĩ Kỳ (Ionia Hy Lạp cổ đại)',
    countryIso3: 'TUR',
    locationDisplay: 'Ephesus (gần thị trấn Selçuk, tỉnh İzmir), Thổ Nhĩ Kỳ',
    coordinates: [37.9497, 27.3639],
    dateBuiltOrAge: '~550 TCN (khởi dựng bởi Vua Croesus) • Tái thiết quy mô lớn nhất: 323 TCN',
    sortYear: -550,
    builderOrOrigin: 'Kiến trúc sư Chersiphron & con trai Metagenes (đền Croesus); Cheirocrates tái thiết sau năm 356 TCN',
    dimensionsAndScale:
      'Dài 115 m × rộng 55 m (gấp đôi diện tích đền Parthenon ở Athens!) • 127 cột đá cẩm thạch nguyên khối thức Ionic cao 18 m, trong đó 36 cột chạm khắc phù điêu nổi quanh chân cột',
    unescoInfo: 'Quần thể thành cổ Ephesus là Di sản Thế giới UNESCO từ năm 2015',
    summary:
      'Ngôi đền cẩm thạch tráng lệ đến mức nhà thơ Antipater xứ Sidon người lập danh sách 7 Kỳ quan từng sững sờ viết: "Khi nhìn thấy ngôi nhà của Artemis vươn tận mây xanh, mọi kỳ quan khác đều lu mờ như ánh sao trước Mặt Trời".',
    architecturalOrNaturalHighlights: [
      'Công trình kiến trúc tôn giáo Hy Lạp đầu tiên được xây dựng hoàn toàn bằng đá cẩm thạch trắng lấp lánh từ chân móng, rừng cột kép (dipteral) tới hệ mái ngói.',
      'Đêm 21/07/356 TCN (tương truyền trùng đêm Alexander Đại đế chào đời), kẻ háo danh Herostratus đã phóng hỏa thiêu rụi ngôi đền chỉ để tên mình được ghi vào lịch sử — khai sinh thuật ngữ "danh tiếng Herostratus".',
      'Người dân Ephesus đã từ chối tiền tài trợ của chính Alexander Đại đế để tự lực xây dựng lại ngôi đền lần thứ ba còn cao rộng và nguy nga hơn trước trên nền bậc tam cấp 13 bậc.',
    ],
    historicalFateOrConservation:
      'Bị người Goth cướp phá năm 268 SCN và đóng cửa vĩnh viễn đầu thế kỷ 5; nhiều cột đá được mang về trang trí Hagia Sophia ở Constantinople, các phù điêu chân cột tinh xảo nay lưu giữ tại Bảo tàng Anh (London).',
    imageUrl: '/images/world-wonders/temple-of-artemis.jpg',
    imageSource: 'Wikimedia Commons – Mô hình phục dựng Đền Artemis tỷ lệ chuẩn tại Miniatürk Istanbul',
  },
  {
    id: 'wonder-mausoleum-halicarnassus',
    name: 'Lăng Mộ Mausolus Ở Halicarnassus',
    nativeOrEnglishName: 'Mausoleum at Halicarnassus • Μαυσωλεῖον τῆς Ἁλικαρνασσοῦ',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Sụp đổ do động đất thế kỷ 12–15 (còn nền khảo cổ & tượng gốc tại bảo tàng)',
    country: 'Thổ Nhĩ Kỳ (Xứ Caria cổ đại)',
    countryIso3: 'TUR',
    locationDisplay: 'Halicarnassus (nay là thành phố cảng Bodrum), Thổ Nhĩ Kỳ',
    coordinates: [37.0379, 27.4241],
    dateBuiltOrAge: '~353 – 350 TCN',
    sortYear: -350,
    builderOrOrigin: 'Nữ vương Artemisia II xứ Caria xây tưởng niệm phu quân/anh trai Mausolus • Kiến trúc sư Satyros & Pythius xứ Priene',
    dimensionsAndScale:
      'Cao ~45 m (tương đương tòa nhà 14 tầng) • Đế 38 × 32 m • Kết hợp 3 tầng kiến trúc: bệ cao Lycia – Tiểu Á, 36 cột Ionic Hy Lạp và mái kim tự tháp 24 bậc Ai Cập đội cỗ xe tứ mã',
    unescoInfo: 'Nằm trong danh sách dự kiến UNESCO (Lâu đài Bodrum tái sử dụng đá của lăng)',
    summary:
      'Công trình lăng tẩm vĩ đại kết tinh ba truyền thống kiến trúc Hy Lạp, Cận Đông và Ai Cập — danh tiếng vang dội đến mức tên riêng của Tổng trấn Mausolus đã trở thành danh từ chung "Mausoleum" (Lăng tẩm) trong hầu hết các ngôn ngữ phương Tây.',
    architecturalOrNaturalHighlights: [
      'Quy tụ 4 bậc thầy điêu khắc lỗi lạc nhất Hy Lạp thế kỷ 4 TCN, mỗi người phụ trách chạm khắc một mặt của công trình: Scopas (Đông), Bryaxis (Bắc), Timotheos (Nam) và Leochares (Tây).',
      'Trên đỉnh mái kim tự tháp 24 bậc là tác phẩm điêu khắc cỗ xe bốn ngựa kéo khổng lồ bằng đá cẩm thạch cao ~6 m chở tượng Mausolus và Hoàng hậu Artemisia II nhìn ra biển Aegean.',
      'Bao quanh công trình là hơn 400 bức tượng người, sư tử, chiến binh cưỡi ngựa và các dải phù điêu bất hủ mô tả trận chiến Amazonomachy (người Hy Lạp giao chiến với nữ chiến binh Amazon).',
    ],
    historicalFateOrConservation:
      'Đứng vững suốt gần 1.600 năm (sống sót lâu thứ nhì chỉ sau Kim tự tháp Giza!) trước khi bị loạt động đất thế kỷ 12–14 đánh sập; năm 1494–1522 các Hiệp sĩ Cứu tế Thánh John dùng đá lăng gia cố Lâu đài Bodrum. Tượng Mausolus và phù điêu gốc nay trưng bày tại Bảo tàng Anh.',
    imageUrl: '/images/world-wonders/mausoleum-halicarnassus.jpg',
    imageSource: 'Wikimedia Commons – Mô hình kiến trúc phục dựng Lăng mộ Mausolus ở Halicarnassus',
  },
  {
    id: 'wonder-colossus-of-rhodes',
    name: 'Tượng Thần Mặt Trời Helios Ở Rhodes',
    nativeOrEnglishName: 'Colossus of Rhodes • Κολοσσὸς Ῥόδιος',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Gãy sập trong trận động đất lớn năm 226 TCN',
    country: 'Hy Lạp',
    countryIso3: 'GRC',
    locationDisplay: 'Cảng Mandraki / Đồi thành cổ đảo Rhodes, Biển Aegean, Hy Lạp',
    coordinates: [36.4511, 28.2278],
    dateBuiltOrAge: '292 – 280 TCN (12 năm đúc & lắp dựng)',
    sortYear: -280,
    builderOrOrigin: 'Nhà điêu khắc Chares xứ Lindos (học trò của danh sư Lysippos)',
    dimensionsAndScale:
      'Tượng đồng cao ~33 m (tương đương chiều cao phần tượng Nữ thần Tự do ở New York!) đứng trên bệ đá cẩm thạch trắng cao 15 m • Khung xương sắt rèn gia cố bằng các khối đá bên trong',
    unescoInfo: 'Thành cổ Trung đại Rhodes là Di sản Thế giới UNESCO từ năm 1988',
    summary:
      'Đài kỷ niệm chiến thắng bằng đồng khổng lồ của cư dân đảo Rhodes dâng lên thần Mặt Trời Helios sau khi đánh bại cuộc vây hãm kéo dài một năm của "Kẻ công thành" Demetrius Poliorcetes (305–304 TCN).',
    architecturalOrNaturalHighlights: [
      'Người dân Rhodes đã bán toàn bộ các tháp công thành khổng lồ Helepolis và vũ khí mà quân Demetrius bỏ lại, thu về 300 talent bạc để mua đồng và sắt đúc bức tượng thần bảo hộ hòn đảo.',
      'Chares xứ Lindos đúc từng tầng tấm đồng từ chân lên đỉnh; mỗi khi hoàn thành một tầng lại đắp một gò đất khổng lồ bao quanh để thợ đứng đúc tầng kế tiếp — kỹ thuật cơ học kiệt xuất của thế kỷ 3 TCN.',
      'Trái với tranh vẽ thời Phục Hưng tưởng tượng tượng dạng hai chân bắc qua cửa cảng (vốn bất khả thi với kỹ thuật đúc đồng cổ đại), khảo cứu cơ học hiện đại chứng minh tượng đứng khép chân vững chãi trên bệ đá nhìn ra cửa biển.',
    ],
    historicalFateOrConservation:
      'Đứng sừng sững 54 năm rồi bị gãy ngang đầu gối trong trận động đất cực mạnh năm 226 TCN; theo lời sấm đền Delphi, người Rhodes không dựng lại, và ngay cả khi nằm trên mặt đất suốt gần 900 năm, học giả Pliny Già vẫn kinh ngạc vì ít người có thể vòng hai tay ôm hết một ngón cái của tượng, cho tới năm 653 SCN khi mảnh đồng bị thương nhân mua nấu chảy.',
    imageUrl: '/images/world-wonders/colossus-of-rhodes.jpg',
    imageSource: 'Wikimedia Commons – Colossus of Rhodes (Bản khắc lịch sử lừng danh)',
  },
  {
    id: 'wonder-lighthouse-alexandria',
    name: 'Hải Đăng Alexandria (Ngọn Tháp Đảo Pharos)',
    nativeOrEnglishName: 'Lighthouse of Alexandria • Φάρος τῆς Ἀλεξανδρείας',
    category: 'ancient-7',
    status: 'destroyed',
    statusLabel: 'Sụp đổ sau các trận động đất năm 956, 1303 & 1323 (phế tích đá dưới đáy biển)',
    country: 'Ai Cập',
    countryIso3: 'EGY',
    locationDisplay: 'Mũi đảo Pharos, cửa cảng Alexandria, Địa Trung Hải, Ai Cập',
    coordinates: [31.2139, 29.8856],
    dateBuiltOrAge: '~284 – 247 TCN (Vương triều Ptolemy Hy Lạp hóa)',
    sortYear: -275,
    builderOrOrigin: 'Khởi công thời Ptolemy I Soter, hoàn thành thời Ptolemy II Philadelphus • Kiến trúc sư Sostratus xứ Cnidus',
    dimensionsAndScale:
      'Tổng chiều cao ước tính ~100 – 118 m (cao thứ nhì thế giới cổ đại chỉ sau Kim tự tháp Giza!) • Kết cấu 3 tầng thu nhỏ dần: tầng đáy hình vuông (~60 m), tầng giữa bát giác (~30 m), tầng đỉnh hình trụ đội tượng thần Zeus Soter / Poseidon',
    unescoInfo: 'Công viên khảo cổ dưới nước Alexandria (hơn 3.000 khối đá & tượng Sphinx khổng lồ được tìm thấy năm 1994)',
    summary:
      'Kỳ quan duy nhất trong 7 Kỳ quan Cổ đại mang công năng khoa học – hàng hải thực tiễn, tỏa sáng dẫn đường cho tàu thuyền Địa Trung Hải từ khoảng cách 40–50 km suốt hơn 1.500 năm và để lại từ "Pharos" nghĩa là Hải đăng trong tiếng Pháp (phare), Ý, Tây Ban Nha (faro).',
    architecturalOrNaturalHighlights: [
      'Xây bằng các khối đá vôi sáng màu ghép mộng chì chống ăn mòn nước biển; bên trong có đường dốc xoắn ốc rộng để la thồ nhiên liệu thẳng lên buồng đốt trên đỉnh.',
      'Ban ngày dùng tấm gương đồng đánh bóng khổng lồ phản chiếu ánh Mặt Trời, ban đêm đốt ngọn lửa lớn phản xạ qua gương lõm khiến thủy thủ ngoài khơi xa hàng chục hải lý nhìn thấy như một ngôi sao rực sáng trên đường chân trời.',
      'Kiến trúc sư Sostratus khắc tên mình vào lớp đá gốc rồi phủ vữa thạch cao ghi tên nhà vua lên trên; nhiều thế kỷ sau lớp vữa bong ra để lộ dòng chữ bất tử: "Sostratus xứ Cnidus dâng tặng các Vị thần Cứu tinh vì sự an toàn của những người đi biển".',
    ],
    historicalFateOrConservation:
      'Chịu đựng ba trận động đất lớn năm 956, 1303 và 1323; năm 1477 Sultan Mamluk Qaitbay dùng đá nền còn lại xây Thành cổ Qaitbay ngay đúng vị trí hải đăng. Từ năm 1994, đoàn khảo cổ Pháp – Ai Cập của Jean-Yves Empereur đã trục vớt và lập bản đồ 3D hàng nghìn khối đá hoa cương dưới đáy cảng Alexandria.',
    imageUrl: '/images/world-wonders/lighthouse-alexandria.png',
    imageSource: 'Wikimedia Commons – Bản vẽ khảo cổ phục dựng 3D Hải đăng Pharos của Hermann Thiersch (1909)',
  },

  // ============================================================================
  // II. 7 TÂN KỲ QUAN THẾ GIỚI HIỆN ĐẠI — NEW7WONDERS (7/7)
  // ============================================================================
  {
    id: 'wonder-great-wall-china',
    name: 'Vạn Lý Trường Thành',
    nativeOrEnglishName: 'Great Wall of China • 万里长城',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Trải dài qua 15 tỉnh thành Bắc Trung Quốc)',
    country: 'Trung Quốc',
    countryIso3: 'CHN',
    locationDisplay: 'Từ Sơn Hải Quan / Hổ Sơn (phía Đông) đến Gia Dục Quan & Ngọc Môn Quan (phía Tây)',
    coordinates: [40.4319, 116.5704],
    dateBuiltOrAge: 'Thế kỷ 7 TCN (Xuân Thu – Chiến Quốc), nối liền năm 221 TCN (Tần Thủy Hoàng), đại kiến thiết 1368–1644 (Nhà Minh)',
    sortYear: -221,
    builderOrOrigin: 'Các nước Chiến Quốc, Tần Thủy Hoàng (Đại tướng Mông Điềm) và Hoàng triều Nhà Minh (Thích Kế Quang)',
    dimensionsAndScale:
      'Tổng chiều dài khảo sát khảo cổ chính thức toàn tuyến: 21.196,18 km (riêng Trường Thành thời Minh dài 8.851,8 km với >25.000 đài canh & tháp khói lửa)',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1987 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      'Hệ thống phòng tuyến quân sự nhân tạo dài nhất và quy mô lớn nhất lịch sử nhân loại, uốn lượn như con rồng đá khổng lồ dọc sống núi hiểm trở phân định nền văn minh nông nghiệp Hoa Hạ với thảo nguyên Á – Âu suốt hơn 2.000 năm.',
    architecturalOrNaturalHighlights: [
      'Đoạn Trường Thành thời Minh (Bát Đạt Lĩnh, Mộ Điền Dụ, Kim Sơn Lĩnh) ốp gạch thanh nung và đá tảng liên kết bằng vữa vôi trộn cháo gạo nếp amylopectin siêu bền chống phong hóa hàng thế kỷ.',
      'Hệ thống truyền tin quang – khói hỏa tốc (Phong hỏa đài): kết hợp khói phân sói/cỏ khô ban ngày, lửa đuốc ban đêm và pháo hiệu giúp tin báo động biên ải truyền xa hơn 500 km chỉ trong vài giờ.',
      'Tích hợp pháo đài cửa ải chiến lược (Sơn Hải Quan "Thiên hạ Đệ nhất quan", Cư Dung Quan, Nhạn Môn Quan, Gia Dục Quan) làm bàn đạp điều động hàng trăm nghìn quân bảo vệ Con đường Tơ lụa.',
    ],
    historicalFateOrConservation:
      'Các đoạn trọng yếu quanh Bắc Kinh và Hà Bắc – Cam Túc được trùng tu bảo tồn nghiêm ngặt đón hàng chục triệu du khách mỗi năm, đồng thời công nghệ drone LiDAR và AI đang được ứng dụng để gia cố các đoạn tường đất nện cổ ở vùng sa mạc Tây Bắc.',
    imageUrl: '/images/wonders/great-wall-of-china.jpg',
    imageSource: 'Wikimedia Commons – The Great Wall of China at Jinshanling',
  },
  {
    id: 'wonder-petra-jordan',
    name: 'Thành Cổ Đá Hồng Petra',
    nativeOrEnglishName: 'Petra (Raqmu) • البتراء',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Kiệt tác kiến trúc tạc thẳng vào vách núi sa thạch)',
    country: 'Jordan',
    countryIso3: 'JOR',
    locationDisplay: 'Thung lũng Wadi Musa, tỉnh Ma’an, miền Nam Jordan',
    coordinates: [30.3285, 35.4444],
    dateBuiltOrAge: 'Thế kỷ 4 TCN – Thế kỷ 2 SCN (Đỉnh cao Vương quốc Ả Rập Nabataea)',
    sortYear: -312,
    builderOrOrigin: 'Người Nabataea cổ đại (đặc biệt dưới triều Quốc vương Aretas IV Philopatris, 9 TCN – 40 SCN)',
    dimensionsAndScale:
      'Khu khảo cổ rộng 264 km² với >800 công trình đục vào đá • Mặt tiền Kho báu Al-Khazneh cao 39,1 m × rộng 25,3 m • Tu viện Ad-Deir cao 48,3 m × rộng 47 m',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1985 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      '"Thành phố Hoa Hồng đỏ thẫm cổ xưa bằng nửa thời gian" ẩn mình sau hẻm núi hẹp Siq dài 1,2 km cao vút — kinh đô thương mại hương trầm và gia vị huyền thoại của người Nabataea giữa lòng sa mạc Ả Rập.',
    architecturalOrNaturalHighlights: [
      'Các nghệ nhân Nabataea đục chạm hoàn toàn từ trên đỉnh vách đá sa thạch hồng cam xuống dưới mà không dùng giàn giáo gỗ (vốn khan hiếm trên sa mạc), kết hợp phong cách Hy Lạp hóa Alexandria với biểu tượng bản địa.',
      'Kỳ tích thủy lợi sa mạc: mạng lưới đập chắn lũ quét, bể ngầm và đường ống gốm dẫn nước suối từ hàng cây số về nuôi sống đô thị ốc đảo 30.000 dân cùng đài phun nước và vườn cây giữa hoang mạc.',
      'Bị thế giới phương Tây lãng quên suốt nhiều thế kỷ sau thời Thập tự chinh cho tới khi nhà thám hiểm Thụy Sĩ Johann Ludwig Burckhardt cải trang làm học giả Ả Rập tái khám phá năm 1812.',
    ],
    historicalFateOrConservation:
      'Được Jordan và UNESCO bảo vệ nghiêm ngặt trước xói mòn gió cát và lũ quét hẻm núi; năm 2016 ảnh vệ tinh độ phân giải cao tiếp tục phát hiện thêm một nền đài nghi lễ khổng lồ mới còn chôn vùi dưới cát Petra.',
    imageUrl: '/images/world-wonders/petra-jordan.jpg',
    imageSource: 'Wikimedia Commons – Al-Khazneh (The Treasury), Petra, Jordan',
  },
  {
    id: 'wonder-colosseum-rome',
    name: 'Đấu Trường La Mã Colosseum',
    nativeOrEnglishName: 'Colosseum (Amphitheatrum Flavium) • Colosseo',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Đấu trường cổ đại lớn nhất lịch sử nhân loại)',
    country: 'Ý',
    countryIso3: 'ITA',
    locationDisplay: 'Trung tâm thành phố Rome, Ý',
    coordinates: [41.8902, 12.4922],
    dateBuiltOrAge: '70 – 80 SCN (Vương triều Flavian Đế quốc La Mã)',
    sortYear: 80,
    builderOrOrigin: 'Khởi công bởi Hoàng đế Vespasian (72 SCN), khánh thành bởi Hoàng đế Titus (80 SCN), hoàn thiện hầm ngầm bởi Domitian',
    dimensionsAndScale:
      'Hình elip trục dài 189 m × trục ngắn 156 m • Cao 48,5 m (4 tầng mặt đứng) • Hơn 100.000 m³ đá vôi Travertine ghép bằng 300 tấn móc sắt • Sức chứa 50.000 – 80.000 khán giả',
    unescoInfo: 'Trung tâm lịch sử Rome là Di sản Thế giới UNESCO từ năm 1980 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      'Đỉnh cao kỹ thuật vòm cuốn, bê tông pozzolana và tổ chức không gian công cộng của Đế chế La Mã — hình mẫu trực tiếp cho toàn bộ kiến trúc sân vận động thể thao hiện đại trên toàn thế giới.',
    architecturalOrNaturalHighlights: [
      '80 cổng vòm đánh số La Mã (vomitoria) kết nối hệ thống hành lang vòng và cầu thang phân tầng cho phép 50.000 khán giả vào chỗ hoặc thoát hiểm toàn bộ chỉ trong khoảng 15 phút.',
      'Mặt đứng ngoại thất xếp chồng chuẩn mực 3 thức cột cổ điển từ dưới lên: Toscan/Doric tầng 1, Ionic tầng 2, Corinthian tầng 3 và tầng 4 gắn 240 cột gỗ căng mái bạt khổng lồ Velarium do thủy thủ Hạm đội Misenum điều khiển che nắng.',
      'Hệ thống hầm ngầm 2 tầng Hypogeum dưới sàn gỗ phủ cát (arena) trang bị 28 thang máy tời ròng rọc đưa hổ, sư tử, voi và võ sĩ giác đấu bất ngờ trồi lên giữa sân khấu.',
    ],
    historicalFateOrConservation:
      'Cánh tường phía Nam đổ sập trong trận động đất năm 1349 và đá từng bị tận dụng xây dinh thự thời Trung đại – Phục Hưng, trước khi Giáo hoàng Benedict XIV hiến thánh bảo vệ năm 1749; ngày nay là biểu tượng vĩnh cửu của thành Rome.',
    imageUrl: '/images/wonders/colosseum-pantheon-rome.jpg',
    imageSource: 'Wikimedia Commons – Colosseum in Rome at Dusk',
  },
  {
    id: 'wonder-chichen-itza',
    name: 'Thành Cổ Maya Chichén Itzá & Kim Tự Tháp Kukulcán',
    nativeOrEnglishName: 'Chichén Itzá (El Castillo / Temple of Kukulcán)',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Trung tâm thiên văn – kiến trúc Maya – Toltec)',
    country: 'Mexico',
    countryIso3: 'MEX',
    locationDisplay: 'Bán đảo Yucatán, bang Yucatán, Mexico',
    coordinates: [20.6843, -88.5678],
    dateBuiltOrAge: '~600 – 1200 SCN (Hậu Cổ điển Maya – Toltec)',
    sortYear: 900,
    builderOrOrigin: 'Nền văn minh Maya Itzá hợp lưu tinh hoa kiến trúc Toltec Trung Mỹ',
    dimensionsAndScale:
      'Khu đô thị nghi lễ rộng ~10 km² • Kim tự tháp Kukulcán (El Castillo) cao 30 m, đáy vuông 55,3 m, 9 tầng bậc và tổng cộng đúng 365 bậc thang • Sân bóng nghi lễ lớn nhất Trung Mỹ (168 × 70 m)',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1988 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      'Bộ lịch thiên văn hóa đá kỳ diệu của văn minh Maya tiền Columbus, nơi toán học, thiên văn học và âm học hội tụ chính xác đến từng tia nắng ngày Xuân phân – Thu phân.',
    architecturalOrNaturalHighlights: [
      'Kim tự tháp Kukulcán có 4 mặt, mỗi mặt 91 bậc thang cộng bệ đền trên đỉnh bằng đúng 365 bậc — tương ứng chính xác 365 ngày của lịch Mặt Trời Maya (Haab’).',
      'Vào chiều ngày Xuân phân và Thu phân hằng năm, ánh nắng chiếu qua các cạnh bậc kim tự tháp tạo thành dải bóng 7 tam giác ánh sáng nối liền đầu rắn đá dưới chân tháp — tái hiện cảnh Thần Rắn Lông Vũ Kukulcán trườn từ trời xuống nhân gian.',
      'Hiệu ứng âm học siêu phàm: một tiếng vỗ tay đứng trước chân kim tự tháp dội lại âm vang tần số cao giống hệt tiếng hót của chim thiêng Quetzal, cùng Đài thiên văn hình vòm El Caracol theo dõi chu kỳ sao Kim.',
    ],
    historicalFateOrConservation:
      'Được Viện Nhân chủng học & Lịch sử Quốc gia Mexico (INAH) trùng tu và bảo tồn nghiêm ngặt; khảo sát chụp cắt lớp điện trở năm 2015 phát hiện kim tự tháp được xây ngay phía trên một giếng thiêng đá vôi ngầm (cenote).',
    imageUrl: '/images/world-wonders/chichen-itza.jpg',
    imageSource: 'Wikimedia Commons – El Castillo (Temple of Kukulcan), Chichen Itza',
  },
  {
    id: 'wonder-machu-picchu',
    name: 'Thành Phố Trên Mây Machu Picchu',
    nativeOrEnglishName: 'Machu Picchu • Machu Pikchu (Quechua: "Đỉnh Núi Cổ")',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại nguyên bản (Không hề bị chinh phục hay phá hủy thời thuộc địa)',
    country: 'Peru',
    countryIso3: 'PER',
    locationDisplay: 'Sống núi giữa đỉnh Machu Picchu & Huayna Picchu, dãy Andes, tỉnh Urubamba, Cusco, Peru',
    coordinates: [-13.1631, -72.545],
    dateBuiltOrAge: '~1450 – 1470 SCN (Đỉnh cao Đế chế Inca Tawantinsuyu)',
    sortYear: 1450,
    builderOrOrigin: 'Hoàng đế Inca Pachacuti Yupanqui (1438–1471)',
    dimensionsAndScale:
      'Độ cao 2.430 m trên mực nước biển • Khu bảo tồn rộng 325,9 km² với ~200 công trình đá granite và hơn 700 bậc ruộng bậc thang kè đá cùng 16 đài nước suối nối tiếp',
    unescoInfo: 'Di sản Hỗn hợp (Văn hóa & Thiên nhiên) UNESCO từ năm 1983 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      'Đô thị hoàng gia và thánh địa thiên văn treo lơ lửng giữa biển mây dãy Andes của Đế chế Inca — kiệt tác ghép đá không vữa kháng chấn hoàn hảo chưa từng bị quân đội thực dân Tây Ban Nha tìm tới.',
    architecturalOrNaturalHighlights: [
      'Kỹ thuật ghép đá đa giác không chất kết dính (ashlar masonry): các khối đá granite trắng cắt gọt khít tới mức một lưỡi dao mỏng cũng không lách qua được; khi động đất Andes xảy ra, các viên đá "nhảy múa" hấp thụ chấn động rồi tự khớp lại vị trí cũ.',
      'Trụ đá thiêng Intihuatana ("Nơi buộc Mặt Trời") được tạc thẳng từ đá gốc trên đỉnh đồi làm đồng hồ thiên văn xác định chính xác ngày Đông chí – Hạ chí và mùa vụ nông nghiệp vùng núi cao.',
      'Hơn 60% khối lượng xây dựng của Machu Picchu nằm ngầm dưới mặt đất: hệ thống móng sỏi – đá dăm thoát nước mưa rừng mây nhiệt đới giúp cả thành phố đứng vững trên vách vực sâu 400 m của sông Urubamba suốt gần 6 thế kỷ.',
    ],
    historicalFateOrConservation:
      'Bị bỏ hoang một cách trật tự vào thế kỷ 16 và được rừng mây che phủ cho tới khi nhà sử học Đại học Yale Hiram Bingham giới thiệu ra thế giới năm 1911 dưới sự dẫn đường của nông dân bản địa Melchor Arteaga.',
    imageUrl: '/images/world-wonders/machu-picchu.jpg',
    imageSource: 'Wikimedia Commons – Machu Picchu, Cusco, Peru',
  },
  {
    id: 'wonder-taj-mahal',
    name: 'Đền Taj Mahal',
    nativeOrEnglishName: 'Taj Mahal • ताज महल • تاج محل ("Vương Miện Của Các Cung Điện")',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại hoàn mỹ bên bờ sông Yamuna',
    country: 'Ấn Độ',
    countryIso3: 'IND',
    locationDisplay: 'Bờ Nam sông Yamuna, thành phố Agra, bang Uttar Pradesh, Ấn Độ',
    coordinates: [27.1751, 78.0421],
    dateBuiltOrAge: '1632 – 1653 (21 năm xây dựng dưới Đế quốc Mughal)',
    sortYear: 1648,
    builderOrOrigin: 'Hoàng đế Mughal Shah Jahan tưởng niệm Hoàng hậu Mumtaz Mahal • Tổng công trình sư Ustad Ahmad Lahori cùng >20.000 nghệ nhân',
    dimensionsAndScale:
      'Quần thể đối xứng rộng 17 ha • Vòm chính đá cẩm thạch trắng Makrana cao 73 m • 4 tháp minaret cao 40 m ở bốn góc • Khu vườn Ba Tư Charbagh 300 × 300 m',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1983 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      '"Giọt lệ đọng trên má thời gian" (Rabindranath Tagore) — viên ngọc trác tuyệt nhất của nghệ thuật kiến trúc Ấn – Ba Tư – Hồi giáo và là tượng đài bất diệt của tình yêu trong lịch sử nhân loại.',
    architecturalOrNaturalHighlights: [
      'Toàn bộ mặt ngoài ốp đá cẩm thạch trắng Makrana bán trong suốt từ Rajasthan có khả năng đổi sắc kỳ ảo: hồng phấn lúc bình minh, trắng ngọc rực rỡ giữa trưa và ánh bạc xanh dưới trăng rằm.',
      'Kỹ thuật khảm đá quý Pietra Dura (Parchin Kari): hàng vạn mảnh ngọc bích, mã não, lưu ly (lapis lazuli), ngọc lam, san hô từ khắp châu Á được mài mỏng ghép thành hoa văn dây leo và thư pháp Kinh Qur’an mượt như vẽ màu.',
      'Tính toán quang học & kháng chấn thiên tài: 4 tháp minaret bốn góc được xây hơi nghiêng ra phía ngoài khoảng 2 độ để nếu có động đất lớn xảy ra, tháp sẽ đổ ra ngoài chứ tuyệt đối không đập vào mái vòm lăng chính.',
    ],
    historicalFateOrConservation:
      'Ấn Độ thiết lập "Vùng Không gian Bảo vệ Taj Trapezium" rộng 10.400 km² hạn chế khí thải công nghiệp và định kỳ đắp mặt nạ đất sét tự nhiên (Multani Mitti) làm sạch bề mặt cẩm thạch trắng.',
    imageUrl: '/images/wonders/taj-mahal-agra.jpg',
    imageSource: 'Wikimedia Commons – Taj Mahal in Agra, India',
  },
  {
    id: 'wonder-christ-the-redeemer',
    name: 'Tượng Chúa Cứu Thế (Cristo Redentor)',
    nativeOrEnglishName: 'Christ the Redeemer • Cristo Redentor',
    category: 'new-7',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Tượng điêu khắc phong cách Art Deco lớn nhất thế giới)',
    country: 'Brazil',
    countryIso3: 'BRA',
    locationDisplay: 'Đỉnh núi Corcovado (cao 710 m), Vườn Quốc gia Tijuca, Rio de Janeiro, Brazil',
    coordinates: [-22.9519, -43.2105],
    dateBuiltOrAge: '1922 – 12/10/1931',
    sortYear: 1931,
    builderOrOrigin: 'Kỹ sư Brazil Heitor da Silva Costa, nhà điêu khắc Pháp gốc Ba Lan Paul Landowski, kỹ sư kết cấu Albert Caquot & nhà điêu khắc mặt tượng Gheorghe Leonida',
    dimensionsAndScale:
      'Thân tượng cao 30 m đặt trên bệ đá 8 m (tổng cao 38 m) • Sải hai cánh tay dang rộng 28 m • Tổng trọng lượng ~635 tấn bê tông cốt thép ốp hơn 6 triệu mảnh đá xà phòng (soapstone) tam giác',
    unescoInfo: 'Quần thể cảnh quan đô thị Rio de Janeiro là Di sản Thế giới UNESCO từ năm 2012 • 1 trong 7 Tân Kỳ quan Thế giới (2007)',
    summary:
      'Biểu tượng nhân ái và hòa bình dang rộng vòng tay ôm trọn Vịnh Guanabara cùng thành phố Rio de Janeiro từ đỉnh núi đá granite Corcovado cao hơn 700 m.',
    architecturalOrNaturalHighlights: [
      'Kết cấu bê tông cốt thép tiền phong của kỹ sư Albert Caquot chịu được sức gió bão ven Đại Tây Dương tới 250 km/h trên đỉnh núi dốc đứng mà không để lại bất kỳ vết nứt kết cấu nào.',
      'Toàn bộ vỏ ngoài tượng được hàng nghìn phụ nữ giáo dân Rio dán thủ công hơn 6 triệu viên đá xà phòng xanh xám (steatite) cắt hình tam giác nhỏ — loại đá chịu nhiệt, chống thấm mưa axit và không nứt vỡ dưới biên độ nhiệt độ lớn.',
      'Do đứng trên đỉnh núi cao nhất vùng vịnh nhiệt đới, bức tượng hứng chịu trung bình 4–6 cú sét đánh trực diện mỗi năm và được bảo vệ bởi mạng lưới gai thu lôi gắn dọc đầu cùng hai cánh tay.',
    ],
    historicalFateOrConservation:
      'Đã trải qua các đợt đại trùng tu năm 1980, 2010 và kỷ niệm 90 năm (2021) với hệ thống thang cuốn – thang máy toàn cảnh thân thiện môi trường đưa du khách lên đỉnh Corcovado.',
    imageUrl: '/images/world-wonders/christ-the-redeemer.jpg',
    imageSource: 'Wikimedia Commons – Cristo Redentor, Rio de Janeiro, Brazil',
  },

  // ============================================================================
  // III. KỲ QUAN TRUNG ĐẠI & TUYỆT TÁC VĂN MINH NHÂN LOẠI (8 CÔNG TRÌNH)
  // ============================================================================
  {
    id: 'wonder-stonehenge',
    name: 'Đài Cự Thạch Cổ Stonehenge',
    nativeOrEnglishName: 'Stonehenge',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại (~5.000 năm tuổi)',
    country: 'Vương quốc Anh',
    countryIso3: 'GBR',
    locationDisplay: 'Đồng bằng Salisbury, hạt Wiltshire, miền Nam nước Anh',
    coordinates: [51.1789, -1.8262],
    dateBuiltOrAge: '~3000 – 2000 TCN (Thời đại Đồ đá mới – Thời đại Đồ đồng)',
    sortYear: -2500,
    builderOrOrigin: 'Các cộng đồng cư dân Đồ đá mới và Văn hóa Chuông Gốm (Bell Beaker) đảo Anh tiền sử',
    dimensionsAndScale:
      'Vòng đá sa thạch Sarsen đường kính 33 m: mỗi trụ đứng cao ~4,1 m, nặng ~25 tấn đội dầm ngang ghép mộng; bên trong là móng ngựa 5 bộ cổng đá Trilithon cao tới 7,3 m nặng 35–50 tấn & vòng Đá Xanh Bluestone',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1986 (Stonehenge, Avebury and Associated Sites)',
    summary:
      'Tượng đài cự thạch tiền sử nổi tiếng nhất thế giới: một kỳ công cơ học – thiên văn được kiến tạo bởi những xã hội chưa có bánh xe kim loại hay chữ viết nhưng đã kéo những khối đá hàng chục tấn vượt hàng trăm cây số.',
    architecturalOrNaturalHighlights: [
      'Khác với các vòng đá tiền sử thông thường, các khối đá Sarsen ở Stonehenge được đẽo phẳng, tạo mộng lồi – lỗ mộng âm (mortise and tenon) và khớp rãnh y như kỹ thuật mộc tinh xảo để khóa chặt dầm ngang trên cao 4–7 m.',
      'Phân tích địa hóa năm 2020–2024 chứng minh các khối Đá Xanh (Bluestones, ~2–4 tấn) được vận chuyển từ đồi Preseli xứ Wales cách 225 km, và đặc biệt Viên Đá Bàn Thờ (Altar Stone, 6 tấn) có nguồn gốc tận đông bắc Scotland cách xa hơn 750 km!',
      'Trục đại lộ chính của Stonehenge căn chỉnh chính xác tuyệt đối với hướng Mặt Trời mọc ngày Hạ chí và Mặt Trời lặn ngày Đông chí.',
    ],
    historicalFateOrConservation:
      'Được tổ chức English Heritage và National Trust bảo vệ cùng vùng cảnh quan đồng cỏ thiêng rộng 2.600 ha bao quanh.',
    imageUrl: '/images/wonders/stonehenge.jpg',
    imageSource: 'Wikimedia Commons – Stonehenge, Salisbury Plain, Wiltshire',
  },
  {
    id: 'wonder-terracotta-army',
    name: 'Lăng Mộ Tần Thủy Hoàng & Đội Quân Đất Nung',
    nativeOrEnglishName: 'Mausoleum of the First Qin Emperor & Terracotta Army • 秦始皇陵兵马俑',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Kỳ quan khảo cổ lớn nhất thế kỷ 20 – thường gọi là Kỳ quan thứ 8)',
    country: 'Trung Quốc',
    countryIso3: 'CHN',
    locationDisplay: 'Quận Lâm Đồng, thành phố Tây An, tỉnh Thiểm Tây, Trung Quốc',
    coordinates: [34.3841, 109.2785],
    dateBuiltOrAge: '246 – 208 TCN (38 năm huy động hơn 700.000 nhân công)',
    sortYear: -210,
    builderOrOrigin: 'Hoàng đế đầu tiên thống nhất Trung Hoa Tần Thủy Hoàng (Doanh Chính) & Thừa tướng Lý Tư',
    dimensionsAndScale:
      'Quần thể lăng rộng 56,25 km² (gấp 78 lần Tử Cấm Thành!) • 3 hầm binh mã dũng rộng >20.000 m² chứa hơn 8.000 tượng chiến binh đất nung kích thước thật (cao 1,75 – 1,95 m), 130 chiến xa, 670 ngựa và >40.000 vũ khí đồng thau mạ crom',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1987',
    summary:
      'Một đế chế ngầm hoàn chỉnh dưới lòng đất được chế tác để hộ vệ Hoàng đế đầu tiên của Trung Hoa ở thế giới bên kia — nơi hơn 8.000 bức tượng tướng sĩ, cung thủ, kỵ binh mang gương mặt, râu tóc và thần thái hoàn toàn khác biệt nhau.',
    architecturalOrNaturalHighlights: [
      'Dây chuyền sản xuất tiêu chuẩn hóa sớm nhất thế giới: thân, tay, đầu tượng được nặn theo mô-đun rồi chạm khắc chân dung riêng từng người, sơn màu khoáng vật tươi sáng và đóng dấu tên thợ gốm chịu trách nhiệm chất lượng.',
      'Hơn 40.000 mũi tên, kiếm đồng, giáo kích khai quật sau 2.200 năm vẫn sắc bén sáng bóng nhờ kỹ thuật xử lý lớp oxit kim loại chống gỉ siêu việt và dung sai gia công mũi tên ba cạnh chuẩn xác đến từng phần mười milimét.',
      'Gò lăng trung tâm của Tần Thủy Hoàng (mà Sử ký Tư Mã Thiên chép có dòng sông thủy ngân chảy tuần hoàn mô phỏng Giang – Hà và bầu trời sao ngọc trai) đến nay vẫn chưa khai quật mở nắp để bảo vệ nguyên vẹn báu vật bên trong.',
    ],
    historicalFateOrConservation:
      'Ngủ yên dưới lòng đất hơn 22 thế kỷ cho tới ngày 29/03/1974 khi những nông dân họ Dương đào giếng chống hạn tại Lâm Đồng tình cờ phát hiện mảnh tượng chiến binh đầu tiên.',
    imageUrl: '/images/world-wonders/terracotta-army.jpg',
    imageSource: 'Wikimedia Commons – Hầm số 1 Đội quân Đất nung Tần Thủy Hoàng, Tây An',
  },
  {
    id: 'wonder-hagia-sophia',
    name: 'Đại Thánh Đường Hagia Sophia',
    nativeOrEnglishName: 'Hagia Sophia • Ἁγία Σοφία • Ayasofya ("Trí Tuệ Thiêng Liêng")',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại gần 1.500 năm tại Istanbul',
    country: 'Thổ Nhĩ Kỳ',
    countryIso3: 'TUR',
    locationDisplay: 'Quận Sultanahmet, bán đảo lịch sử Istanbul (Constantinople cổ), Thổ Nhĩ Kỳ',
    coordinates: [41.0086, 28.9802],
    dateBuiltOrAge: '532 – 27/12/537 SCN (Hoàn thành thần tốc chỉ trong 5 năm 10 tháng!)',
    sortYear: 537,
    builderOrOrigin: 'Hoàng đế Đông La Mã (Byzantine) Justinian I • Hai nhà vật lý – toán học Anthemius xứ Tralles & Isidore xứ Miletus',
    dimensionsAndScale:
      'Mái vòm trung tâm đường kính 31,8 m lơ lửng ở độ cao 55,6 m trên mặt sàn • Không gian nội thất 82 × 73 m không vướng cột chắn giữa • 4 tháp minaret thời Ottoman cao 60 m',
    unescoInfo: 'Khu lịch sử Istanbul là Di sản Thế giới UNESCO từ năm 1985',
    summary:
      'Đỉnh cao cách mạng của kiến trúc vòm nhân loại: nhà thờ lớn nhất thế giới suốt gần 1.000 năm, nơi giao thoa huy hoàng giữa Đế chế Đông La Mã Kitô giáo Chính thống và Đế chế Ottoman Hồi giáo trên ngã tư Á – Âu.',
    architecturalOrNaturalHighlights: [
      'Giải bài toán hình học kinh điển "đặt mái vòm tròn lên mặt bằng hình vuông" bằng 4 vòm buồm tam giác cầu khổng lồ (pendentives) truyền toàn bộ tải trọng xuống 4 trụ đá đại lực.',
      '40 cửa sổ trổ liên hoàn sát chân mái vòm tạo hiệu ứng ánh sáng huyền ảo như thể cả bầu vòm vàng khổng lồ "được treo bằng sợi dây xích vàng từ thiên đàng xuống" (sử gia Procopius).',
      'Lưu giữ song song những bức tranh ghép mảnh thủy tinh vàng Byzantine (mosaic Deesis thế kỷ 13) tuyệt mỹ cùng 8 tấm khiên thư pháp Ả Rập khổng lồ đường kính 7,5 m của danh sư Kazasker Mustafa İzzet Efendi.',
    ],
    historicalFateOrConservation:
      'Là Nhà thờ Thượng phụ Constantinople (537–1453), Đại Thánh đường Hồi giáo Đế quốc Ottoman dưới thời Sultan Mehmed II & kiến trúc sư Mimar Sinan gia cố trụ chống động đất (1453–1934), Bảo tàng (1935–2020) và nay mở cửa đón khách hành hương lẫn tham quan quốc tế.',
    imageUrl: '/images/wonders/hagia-sophia-constantinople.jpg',
    imageSource: 'Wikimedia Commons – Hagia Sophia, Sultanahmet, Istanbul',
  },
  {
    id: 'wonder-borobudur',
    name: 'Đại Bảo Tháp Phật Giáo Borobudur',
    nativeOrEnglishName: 'Borobudur Temple Compounds • Candi Borobudur',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Ngôi đền Phật giáo lớn nhất thế giới)',
    country: 'Indonesia',
    countryIso3: 'IDN',
    locationDisplay: 'Thung lũng Kedu, Magelang, Trung Java, Indonesia',
    coordinates: [-7.6079, 110.2038],
    dateBuiltOrAge: '~780 – 825 SCN (Vương triều Phật giáo Sailendra)',
    sortYear: 800,
    builderOrOrigin: 'Các quốc vương Vương triều Sailendra xứ Java • Kiến trúc sư huyền thoại Gunadharma',
    dimensionsAndScale:
      'Đế vuông 123 × 123 m, cao 35 m • Ghép từ ~2 triệu khối đá núi lửa andesite xám (~55.000 m³) không dùng vữa • 9 tầng (6 tầng vuông + 3 tầng tròn) • 2.672 bức phù điêu tự sự & 504 pho tượng Phật',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1991',
    summary:
      'Một vũ trụ Mandala Phật giáo Đại thừa ba chiều khổng lồ bằng đá núi lửa vươn lên giữa đồng bằng sương sớm và những đỉnh núi lửa Trung Java — bộ bách khoa thư bằng đá sống động bậc nhất Đông Nam Á cổ đại.',
    architecturalOrNaturalHighlights: [
      'Cấu trúc 3 tầng vũ trụ Phật giáo dẫn người hành hương đi vòng theo chiều kim đồng hồ dài 5 km từ cõi Dục giới (Kamadhatu), qua 5 tầng Sắc giới (Rupadhatu) lên 3 tầng tròn Vô sắc giới (Arupadhatu) và Đại Bảo tháp Niết bàn tối thượng.',
      '2.672 tấm phù điêu nối tiếp dài tổng cộng gần 3 km khắc họa toàn bộ kinh Hoa Nghiêm (Gandavyuha), tiền thân Đức Phật và cảnh đời sống, tàu buồm hai thân vượt đại dương của người Java thế kỷ 8–9.',
      '72 bảo tháp đá đục lỗ mắt cáo hình chuông úp trên 3 tầng tròn cao nhất, bên trong mỗi tháp ẩn giấu một pho tượng Phật tọa thiền tĩnh tại nhìn ra chân trời núi lửa Merapi.',
    ],
    historicalFateOrConservation:
      'Từng bị tro bụi núi lửa Merapi và rừng rậm nhiệt đới chôn vùi hàng thế kỷ cho tới khi Thống đốc Sir Thomas Stamford Raffles cho phát quang khảo sát năm 1814; được Chính phủ Indonesia và UNESCO đại trùng tu hoàn chỉnh giai đoạn 1973–1983.',
    imageUrl: '/images/world-wonders/borobudur.jpg',
    imageSource: 'Wikimedia Commons – Candi Borobudur, Central Java, Indonesia',
  },
  {
    id: 'wonder-angkor-wat',
    name: 'Quần Thể Đền Đài Angkor Wat',
    nativeOrEnglishName: 'Angkor Wat • អង្គរវត្ត ("Kinh Đô Đền Chùa")',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Công trình tôn giáo có diện tích lớn nhất hành tinh)',
    country: 'Campuchia',
    countryIso3: 'KHM',
    locationDisplay: 'Tỉnh Siem Reap, Tây Bắc Biển Hồ Tonlé Sap, Campuchia',
    coordinates: [13.4125, 103.867],
    dateBuiltOrAge: '~1113 – 1150 SCN (Đỉnh cao Đế quốc Khmer Angkor)',
    sortYear: 1150,
    builderOrOrigin: 'Quốc vương Khmer Suryavarman II (khởi đầu thờ thần Vishnu Ấn Độ giáo, từ cuối TK 12 chuyển sang Phật giáo)',
    dimensionsAndScale:
      'Tổng diện tích bao gồm hào nước khổng lồ: 162,6 ha (1.500 × 1.300 m, hào nước rộng 190 m!) • Tháp trung tâm hình búp sen núi Vũ trụ Meru cao 65 m • ~5 triệu tấn đá sa thạch từ núi Kulen cách 40 km',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1992 • Hình ảnh in trang trọng trên Quốc kỳ Campuchia',
    summary:
      'Quần thể kiến trúc tôn giáo lớn nhất từng được loài người xây dựng trên Trái Đất — tuyệt đỉnh nghệ thuật điêu khắc đá sa thạch và quy hoạch đô thị thủy lợi khổng lồ của nền văn minh Khmer cổ đại.',
    architecturalOrNaturalHighlights: [
      'Mô phỏng hoàn hảo vũ trụ quan Ấn Độ giáo: 5 ngọn tháp búp sen chụm hình nanh sấu tượng trưng 5 đỉnh núi thiêng Meru, các vòng tường thành là dãy núi rìa thế giới và hào nước chữ nhật rộng 190 m là Đại dương Vũ trụ.',
      'Hành lang tầng 1 lưu giữ hơn 1.200 m² phù điêu chạm nông liên hoàn dài 800 m — nổi tiếng nhất là bức "Khuấy Biển Sữa" dài 49 m và gần 2.000 nàng tiên vũ nữ Apsara với 37 kiểu búi tóc, mũ miện tinh xảo khác nhau.',
      'Khảo sát LiDAR xuyên tán rừng (2012–2016) tiết lộ Angkor Wat là tâm điểm của siêu đô thị tiền công nghiệp rộng nhất thế giới (>1.000 km²) với mạng lưới hồ chứa Baray Tây dài 8 km × rộng 2,1 km điều tiết mùa mưa gió mùa.',
    ],
    historicalFateOrConservation:
      'Không bao giờ bị bỏ hoang hoàn toàn nhờ các nhà sư Phật giáo Nam tông chăm sóc qua nhiều thế kỷ; hiện được Cơ quan APSARA Campuchia phối hợp hơn 20 quốc gia trùng tu bền vững.',
    imageUrl: '/images/wonders/angkor-wat.jpg',
    imageSource: 'Wikimedia Commons – Angkor Wat Reflection at Sunrise, Cambodia',
  },
  {
    id: 'wonder-lalibela',
    name: 'Quần Thể Nhà Thờ Đá Nguyên Khối Lalibela',
    nativeOrEnglishName: 'Rock-Hewn Churches, Lalibela • የላሊበላ ውቅር አብያተ ክርስቲያናት',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại & vẫn cử hành thánh lễ sống động suốt 800 năm',
    country: 'Ethiopia',
    countryIso3: 'ETH',
    locationDisplay: 'Cao nguyên Lasta (độ cao 2.500 m), vùng Amhara, Bắc Ethiopia',
    coordinates: [12.0319, 39.0412],
    dateBuiltOrAge: 'Cuối thế kỷ 12 – đầu thế kỷ 13 (Vương triều Zagwe)',
    sortYear: 1200,
    builderOrOrigin: 'Quốc vương – Thánh Gebre Mesqel Lalibela (1181–1221) của Vương triều Zagwe Ethiopia',
    dimensionsAndScale:
      '11 nhà thờ Chính thống giáo Ethiopia đục liền khối từ đá núi lửa scoria bazan đỏ, nối liền bởi hệ thống hào sâu, hầm ngầm • Biểu tượng nổi tiếng nhất Bete Giyorgis (Nhà thờ Thánh George) hình chữ thập đều 12 × 12 m đục sâu 12 m xuống lòng đá',
    unescoInfo: 'Di sản Thế giới UNESCO ngay đợt đầu tiên trên thế giới năm 1978',
    summary:
      '"Jerusalem Mới trên cao nguyên châu Phi" — kỳ tích kiến trúc đảo ngược mọi quy luật xây dựng thông thường: không đặt từng viên gạch chồng lên nhau mà đục rỗng cả một khối núi đá bazan đỏ từ đỉnh xuống đáy để tạo ra cả mặt ngoài lẫn thánh điện bên trong.',
    architecturalOrNaturalHighlights: [
      'Để tạo tác Nhà thờ Thánh George (Bete Giyorgis), thợ đá Ethiopia phải đào một hào vuông sâu 12 m trong nền đá đặc để cô lập khối đá chữ thập Hy Lạp ở giữa, rồi khoét rỗng từ ngoài vào trong tạo cột, vòm, cửa sổ, bàn thờ mà không được phép sai sót dù một nhát đục!',
      'Mái chữ thập ba lớp đồng tâm của Bete Giyorgis nằm ngang bằng mặt đất xung quanh kèm rãnh thoát nước mưa tinh vi chạy dọc bốn cánh chữ thập.',
      'Mạng lưới hầm ngầm, cầu đá và dòng kênh tạc trong đá mang tên "Sông Jordan" tái hiện trọn vẹn địa hình Thánh địa Jerusalem cho tín hữu châu Phi khi đường hành hương Trung Đông bị chiến tranh phong tỏa cuối thế kỷ 12.',
    ],
    historicalFateOrConservation:
      'Suốt 8 thế kỷ không ngừng nghỉ, các linh mục và tín hữu Chính thống giáo Tewahedo Ethiopia vẫn khoác áo trắng hành lễ mỗi bình minh dưới lòng các thánh đường đá đỏ này.',
    imageUrl: '/images/world-wonders/lalibela-churches.jpg',
    imageSource: 'Wikimedia Commons – Bete Giyorgis (Church of Saint George), Lalibela, Ethiopia',
  },
  {
    id: 'wonder-alhambra',
    name: 'Quần Thể Cung Điện & Pháo Đài Đỏ Alhambra',
    nativeOrEnglishName: 'Alhambra, Generalife and Albayzín • قصر الحمراء ("Pháo Đài Đỏ")',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại nguyên vẹn tại Granada',
    country: 'Tây Ban Nha',
    countryIso3: 'ESP',
    locationDisplay: 'Đồi Sabika nhìn xuống Granada, dưới chân dãy núi tuyết Sierra Nevada, Andalusia, Tây Ban Nha',
    coordinates: [37.176, -3.5881],
    dateBuiltOrAge: '1238 – 1391 (Đỉnh cao Vương triều Hồi giáo Nasrid Tiểu vương quốc Granada)',
    sortYear: 1354,
    builderOrOrigin: 'Khởi dựng bởi Sultan Muhammad I ibn al-Ahmar (1238), tuyệt đỉnh nghệ thuật dưới thời Yusuf I & Muhammad V',
    dimensionsAndScale:
      'Quần thể thành quách – cung điện – vườn thượng uyển dài 740 m × rộng 205 m (~142.000 m²) bao bọc bởi 2 km tường thành đất nện đỏ và 30 tháp canh cùng Cung vườn mùa hè Generalife',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1984 (mở rộng năm 1994)',
    summary:
      'Viên ngọc cuối cùng và lộng lẫy nhất của 800 năm văn minh Hồi giáo Al-Andalus trên bán đảo Iberia — nơi toán học hình học phân dạng, thi ca Ả Rập, ánh sáng và tiếng nước chảy hòa quyện thành thiên đường trần gian.',
    architecturalOrNaturalHighlights: [
      'Sân Sư Tử (Patio de los Leones) với đài phun nước bằng đá cẩm thạch nâng trên lưng 12 con sư tử đá quy tụ 4 rãnh nước tượng trưng 4 dòng sông Thiên đàng, bao quanh bởi 124 cột cẩm thạch thanh mảnh như rừng cọ.',
      'Mái vòm tổ ong nhũ đá Muqarnas trong Đại sảnh Hai Chị Em (Sala de las Dos Hermanas) ghép từ hơn 5.000 lăng trụ thạch cao chạm trổ hình học 3D khúc xạ ánh nắng tựa bầu trời sao chuyển động — nguồn cảm hứng trực tiếp cho danh họa toán học M.C. Escher.',
      'Hơn 10.000 bài thơ và minh văn thư pháp Ả Rập khắc kín tường thạch cao cùng gạch men ghép hình tessellation đối xứng 17 nhóm tinh thể phẳng hoàn chỉnh trước khi toán học châu Âu chứng minh nhiều thế kỷ.',
    ],
    historicalFateOrConservation:
      'Sau khi Granada đầu hàng ngày 02/01/1492, Quân chủ Công giáo Ferdinand & Isabella say mê vẻ đẹp của Alhambra đến mức ban chiếu bảo tồn nguyên trạng làm Hoàng cung thay vì phá hủy.',
    imageUrl: '/images/world-wonders/alhambra-granada.jpg',
    imageSource: 'Wikimedia Commons – Alhambra Palace overlooking Sierra Nevada, Granada',
  },
  {
    id: 'wonder-forbidden-city',
    name: 'Tử Cấm Thành Bắc Kinh (Cố Cung)',
    nativeOrEnglishName: 'Forbidden City (Palace Museum) • 紫禁城 / 故宫',
    category: 'civilization-masterpieces',
    status: 'extant',
    statusLabel: 'Còn tồn tại (Quần thể cung điện kết cấu gỗ cổ lớn nhất thế giới)',
    country: 'Trung Quốc',
    countryIso3: 'CHN',
    locationDisplay: 'Trung tâm trục Bắc – Nam thủ đô Bắc Kinh, Trung Quốc',
    coordinates: [39.9163, 116.3972],
    dateBuiltOrAge: '1406 – 1420 (14 năm kiến thiết thời Minh Thành Tổ Chu Đệ)',
    sortYear: 1420,
    builderOrOrigin: 'Minh Thành Tổ Chu Đệ (Vĩnh Lạc) • Kiến trúc sư Nguyễn An (người Việt), Thái Tín, Khoái Tường cùng >100.000 nghệ nhân & 1 triệu nhân công',
    dimensionsAndScale:
      'Diện tích 720.000 m² (dài 961 m × rộng 753 m), hào Hộ Thành rộng 52 m, tường thành cao 7,9 m • 980 tòa cung điện hiện tồn với 8.707 gian phòng (tương truyền 9.999,5 gian)',
    unescoInfo: 'Di sản Thế giới UNESCO từ năm 1987 (mở rộng cùng Trục Trung tâm Bắc Kinh 2024)',
    summary:
      'Trung tâm quyền lực tối cao của 24 vị Hoàng đế hai triều Minh – Thanh suốt 491 năm (1420–1911) và là đỉnh cao quy hoạch đô thị cung đình Á Đông cùng nghệ thuật kết cấu gỗ Đấu củng kháng chấn.',
    architecturalOrNaturalHighlights: [
      'Vai trò lịch sử đặc biệt của tổng công trình sư người Việt Nguyễn An (1381–1453): ông chủ trì quy hoạch tổng thể Tiền triều (Thái Hòa – Trung Hòa – Bảo Hòa điện), Nội đình và hệ thống thoát nước Kim Thủy Hà giúp cả Tử Cấm Thành chưa từng ngập úng suốt 600 năm.',
      'Hệ thống khung khớp mộng gỗ Đấu củng (Dougong) không dùng đinh sắt giúp các đại điện mái lưu ly vàng khổng lồ như Điện Thái Hòa (rộng 2.377 m²) đứng vững qua hơn 200 trận động đất, kể cả đại địa chấn Đường Sơn 1976.',
      'Tàng trữ hơn 1,86 triệu hiện vật quốc bảo (ngọc tỷ, tranh thủy mặc Tống – Nguyên, đồng hồ cơ khí, gốm sứ ngự dụng) trong Bảo tàng Cố Cung.',
    ],
    historicalFateOrConservation:
      'Chuyển thành Bảo tàng Cố Cung từ năm 1925 và là quần thể bảo tàng cung điện đón lượng khách tham quan lớn bậc nhất thế giới mỗi năm.',
    imageUrl: '/images/wonders/forbidden-city-beijing.jpg',
    imageSource: 'Wikimedia Commons – Hall of Supreme Harmony, Forbidden City, Beijing',
  },

  // ============================================================================
  // IV. KỲ QUAN THIÊN NHIÊN THẾ GIỚI (7 TÂN KỲ QUAN THIÊN NHIÊN + GREAT BARRIER REEF)
  // ============================================================================
  {
    id: 'wonder-ha-long-bay',
    name: 'Vịnh Hạ Long – Quần Đảo Cát Bà',
    nativeOrEnglishName: 'Hạ Long Bay – Cát Bà Archipelago',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới & Di sản UNESCO liên tỉnh của Việt Nam',
    country: 'Việt Nam',
    countryIso3: 'VNM',
    locationDisplay: 'Tỉnh Quảng Ninh & Thành phố Hải Phòng, Vịnh Bắc Bộ, Việt Nam',
    coordinates: [20.9101, 107.1839],
    dateBuiltOrAge: 'Kiến tạo địa chất đá vôi ~500 triệu năm; tiến hóa địa hình Karst biển nhiệt đới 20 triệu năm qua',
    sortYear: -20000000,
    builderOrOrigin: 'Quá trình phong hóa Karst nhiệt đới ẩm kết hợp biển tiến Holocen; gắn liền truyền thuyết Rồng Mẹ đáp xuống ("Hạ Long") phun châu ngọc lập tường thành giữ nước',
    dimensionsAndScale:
      'Vịnh Hạ Long rộng 1.553 km² với 1.969 hòn đảo đá vôi (vùng lõi UNESCO Hạ Long – Cát Bà rộng 65.650 ha gồm >1.133 đảo đá vôi muôn hình vạn trạng, tùng áng & hệ thống hang động thạch nhũ Sửng Sốt, Thiên Cung, Đầu Gỗ)',
    unescoInfo: 'Di sản Thiên nhiên Thế giới UNESCO năm 1994, 2000 & mở rộng Hạ Long – Cát Bà năm 2023 • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Bức tranh thủy mặc khổng lồ bằng đá vôi và sóng biếc độc nhất vô nhị trên Trái Đất — niềm tự hào thiên nhiên và địa khảo cổ của Việt Nam với hàng nghìn ngọn tháp đá vôi vươn thẳng từ mặt biển ngọc lục bảo cùng dấu tích người Việt cổ từ 18.000 năm trước.',
    architecturalOrNaturalHighlights: [
      'Mẫu hình hoàn chỉnh và ngoạn mục nhất hành tinh của địa hình Karst trưởng thành bị nhấn chìm bởi biển: đầy đủ phễu karst (doline), tháp đá vôi phong linh (fenglin), hồ nước mặn kín giữa lòng đảo đá (tùng, áng) và hang luồn xuyên thủy.',
      'Cái nôi khảo cổ tiền sử Việt Nam: các di chỉ Văn hóa Soi Nhụ (18.000–7.000 năm trước), Văn hóa Cái Bèo (7.000–5.000 năm) và Văn hóa Hạ Long (4.500–3.500 năm) minh chứng cư dân biển cổ đã sinh sống liên tục từ Kỷ Băng Hà cuối cùng.',
      'Hệ sinh thái đa dạng đặc hữu cao với loài Voọc Cát Bà đầu vàng cực kỳ quý hiếm (chỉ có duy nhất tại đây trên thế giới), rạn san hô, rừng ngập mặn và hệ thực vật thích nghi bám vách đá vôi dựng đứng.',
    ],
    historicalFateOrConservation:
      'Được Chính phủ Việt Nam và UNESCO bảo vệ nghiêm ngặt theo quy hoạch Di sản Thế giới liên tỉnh Quảng Ninh – Hải Phòng, cấm nhựa dùng một lần trên tàu tham quan và bảo tồn các làng chài văn hóa biển cổ Cửa Vạn – Vung Viêng.',
    imageUrl: '/images/world-wonders/ha-long-bay.jpg',
    imageSource: 'Wikimedia Commons – Hạ Long Bay Limestone Karst Islands, Vietnam',
  },
  {
    id: 'wonder-amazon',
    name: 'Rừng Mưa Nhiệt Đới & Lưu Vực Sông Amazon',
    nativeOrEnglishName: 'Amazon Rainforest & River Basin • Amazônia',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới (Khu rừng nhiệt đới & hệ sông lớn nhất hành tinh)',
    country: 'Brazil & 8 Quốc gia Nam Mỹ',
    countryIso3: 'BRA',
    locationDisplay: 'Trải dài qua 9 quốc gia Nam Mỹ: Brazil (60%), Peru, Colombia, Venezuela, Ecuador, Bolivia, Guyana, Suriname & Guiana thuộc Pháp',
    coordinates: [-3.4653, -62.2159],
    dateBuiltOrAge: 'Hình thành hệ sinh thái rừng mưa liên tục suốt hơn 55 triệu năm (từ Thế Eocen)',
    sortYear: -55000000,
    builderOrOrigin: 'Kiến tạo nâng dãy núi Andes ở phía Tây đổi hướng thoát nước toàn lục địa Nam Mỹ đổ về Đại Tây Dương',
    dimensionsAndScale:
      'Lưu vực sông rộng ~7.000.000 km² • Rừng mưa nhiệt đới ~5,5 triệu km² (chiếm hơn một nửa diện tích rừng mưa còn lại của Trái Đất) • Sông Amazon dài ~6.400–6.992 km với lưu lượng 209.000 m³/giây (~20% tổng lượng nước ngọt sông ngòi toàn thế giới đổ ra biển!)',
    unescoInfo: 'Nhiều khu bảo tồn lõi là Di sản Thế giới UNESCO (Central Amazon Conservation Complex, Manú...) • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Trái tim sinh quyển và cỗ máy điều hòa khí hậu khổng lồ của Trái Đất: nơi trú ngụ của khoảng 390 tỷ cây xanh thuộc 16.000 loài và cứ 10 loài sinh vật được biết đến trên hành tinh thì có 1 loài sống tại Amazon.',
    architecturalOrNaturalHighlights: [
      'Hiện tượng "Những dòng sông bay trên bầu trời": mỗi ngày hàng trăm tỷ cây rừng Amazon bơm vào khí quyển khoảng 20 tỷ tấn hơi nước, tạo ra các luồng mây mưa nuôi sống nông nghiệp khắp lục địa Nam Mỹ.',
      'Đa dạng sinh học vô song: hơn 3.000 loài cá nước ngọt (cá hải tượng Arapaima khổng lồ, cá heo hồng sông Amazon Boto, cá Piranha), báo đốm Jaguar, trăn Anaconda xanh, đại bàng Harpy và hơn 2,5 triệu loài côn trùng.',
      'Cái nôi văn minh bản địa: các khảo sát LiDAR mới (2022–2025) phát hiện hàng trăm khu định cư cổ xưa có mương hào, đường đắp thẳng tắp và đất đen màu mỡ nhân tạo Terra Preta dưới tán rừng rậm, nơi hơn 400 dân tộc bản địa sinh sống hàng thiên niên kỷ.',
    ],
    historicalFateOrConservation:
      'Các quốc gia thuộc Hiệp ước Hợp tác Amazon (ACTO) đang triển khai giám sát vệ tinh thời gian thực nhằm ngăn chặn phá rừng, cháy rừng và bảo vệ các vùng lãnh thổ bản địa trước ngưỡng tới hạn khí hậu.',
    imageUrl: '/images/world-wonders/amazon-rainforest.jpg',
    imageSource: 'Wikimedia Commons – Aerial View of Amazon Rainforest & River, Manaus, Brazil',
  },
  {
    id: 'wonder-iguazu-falls',
    name: 'Hệ Thống Thác Nước Iguazu (Họng Quỷ)',
    nativeOrEnglishName: 'Iguazu Falls • Cataratas del Iguazú / Cataratas do Iguaçu',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới (Hệ thống chuỗi thác nước rộng lớn nhất thế giới)',
    country: 'Argentina & Brazil',
    countryIso3: 'ARG',
    locationDisplay: 'Biên giới tỉnh Misiones (Argentina) và bang Paraná (Brazil)',
    coordinates: [-25.6953, -54.4367],
    dateBuiltOrAge: 'Hình thành qua các đợt phun trào dung nham bazan cao nguyên Paraná ~130–140 triệu năm trước',
    sortYear: -135000000,
    builderOrOrigin: 'Đứt gãy địa chất bậc thang đá bazan trên dòng sông Iguazu (tiếng Guaraní "Y guasu" nghĩa là "Nước Lớn")',
    dimensionsAndScale:
      'Trải rộng hình móng ngựa dài 2,7 km gồm 275 thác nước lớn nhỏ (cao 60–82 m) • Vực chính "Họng Quỷ" (Garganta del Diablo) hình chữ U rộng 150 m × dài 700 m × cao 82 m • Lưu lượng đỉnh lũ lên tới >12.000 – 45.000 m³/giây',
    unescoInfo: 'Vườn Quốc gia Iguazú (Argentina, 1984) & Iguaçu (Brazil, 1986) đều là Di sản Thế giới UNESCO • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Bức màn sấm nước và cầu vồng kép hùng vĩ giữa rừng cận nhiệt đới Nam Mỹ — tráng lệ tới mức Đệ nhất Phu nhân Mỹ Eleanor Roosevelt khi tận mắt chiêm ngưỡng đã thốt lên câu nói nổi tiếng: "Tội nghiệp thác Niagara nhỏ bé của chúng ta!".',
    architecturalOrNaturalHighlights: [
      'Khoảng một nửa lưu lượng toàn dòng sông Iguazu đổ dồn vào vực chữ U hẹp "Họng Quỷ" (Garganta del Diablo) cao 82 m, tạo cột bụi sương nước trắng xóa bốc cao hàng trăm mét nhìn thấy từ cách xa nhiều cây số.',
      'Địa hình bậc thang bazan hai tầng tạo nên hàng trăm dòng thác song song tách biệt bởi các đảo đá phủ cây xanh rì thay vì chỉ một vách thác đơn độc.',
      'Vùng sương nước quanh thác nuôi dưỡng rừng Đại Tây Dương nội địa (Mata Atlântica) trù phú với chim tucan mỏ lớn, vẹt đuôi dài, gấu trúc mũi dài Coati và loài chim yến thác lớn làm tổ ngay trên vách đá đằng sau màn nước đổ.',
    ],
    historicalFateOrConservation:
      'Được quản lý song phương bởi hai Vườn Quốc gia Argentina (sở hữu ~80% mặt thác) và Brazil (sở hữu góc nhìn toàn cảnh ngoạn mục nhất) với hệ thống cầu bộ hành thép bắc sát mép vực Họng Quỷ.',
    imageUrl: '/images/world-wonders/iguazu-falls.jpg',
    imageSource: 'Wikimedia Commons – Iguazu Falls Panoramic View',
  },
  {
    id: 'wonder-jeju-island',
    name: 'Đảo Núi Lửa Jeju & Hệ Thống Ống Dung Nham',
    nativeOrEnglishName: 'Jeju Volcanic Island and Lava Tubes • 제주 화산섬과 용암동굴',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới & Bộ Ba Danh Hiệu UNESCO Toàn Cầu',
    country: 'Hàn Quốc',
    countryIso3: 'KOR',
    locationDisplay: 'Tỉnh tự trị đặc biệt Jeju, Eo biển Hàn Quốc (cách bán đảo Triều Tiên ~85 km về phía Nam)',
    coordinates: [33.3617, 126.5292],
    dateBuiltOrAge: 'Hoạt động phun trào núi lửa dưới biển và trên cạn từ ~1,8 triệu năm trước đến thời lịch sử (1002 & 1007 SCN)',
    sortYear: -1800000,
    builderOrOrigin: 'Núi lửa hình khiên Hallasan cùng hơn 360 nón núi lửa vệ tinh (Oreum) và dòng chảy dung nham bazan',
    dimensionsAndScale:
      'Đảo rộng 1.849 km² • Đỉnh núi lửa Hallasan cao 1.947,06 m (cao nhất Hàn Quốc, trên đỉnh có hồ miệng núi lửa Baengnokdam) • Nón tro núi lửa Seongsan Ilchulbong cao 182 m vươn ra biển • Hệ ống dung nham Geomunoreum dài hàng chục cây số (hang Manjanggul dài 7,4 km, cao tới 23 m)',
    unescoInfo: 'Sở hữu đồng thời 3 danh hiệu UNESCO: Khu Dự trữ Sinh quyển (2002), Di sản Thiên nhiên Thế giới (2007) & Công viên Địa chất Toàn cầu (2010) • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Bảo tàng địa chất núi lửa sống động bậc nhất Đông Á: nơi hội tụ đỉnh núi lửa phủ tuyết, miệng núi lửa pháo đài mọc thẳng từ mặt biển bình minh, hệ thống hang ống dung nham có thạch nhũ cacbonat hiếm có và văn hóa nữ thợ lặn biển Haenyeo ngàn năm.',
    architecturalOrNaturalHighlights: [
      'Hệ thống ống dung nham Geomunoreum (Manjanggul, Bengdwigul, Yongcheondonggul) được đánh giá là đẹp bậc nhất hành tinh nhờ trần và sàn hang bazan kết hợp nhũ đá vôi trắng lắng đọng từ cát vỏ sò phía trên thấm xuống — hiện tượng cực hiếm trong hang núi lửa.',
      'Đỉnh Nhật Xuất Phong (Seongsan Ilchulbong) hình chiếc vương miện đá khổng lồ đường kính miệng 600 m được tạo thành từ vụ phun trào thủy – magma dưới đáy biển nông khoảng 5.000 năm trước.',
      'Gắn liền với Di sản Văn hóa Phi vật thể UNESCO của các nữ thợ lặn Haenyeo ("Hải nữ") lặn sâu 10–20 m dưới biển lạnh không dùng bình dưỡng khí suốt nhiều thế kỷ.',
    ],
    historicalFateOrConservation:
      'Tỉnh Jeju đặt mục tiêu đảo sinh thái trung hòa carbon, đóng cửa luân phiên các hang dung nham nhạy cảm và kiểm soát nghiêm ngặt tuyến leo núi Hallasan để bảo vệ hệ thực vật núi cao.',
    imageUrl: '/images/world-wonders/jeju-island.jpg',
    imageSource: 'Wikimedia Commons – Seongsan Ilchulbong Tuff Cone, Jeju Island, South Korea',
  },
  {
    id: 'wonder-komodo-national-park',
    name: 'Vườn Quốc Gia Đảo Komodo',
    nativeOrEnglishName: 'Komodo National Park • Taman Nasional Komodo',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới (Vương quốc cuối cùng của loài Rồng Komodo)',
    country: 'Indonesia',
    countryIso3: 'IDN',
    locationDisplay: 'Eo biển Sape giữa đảo Sumbawa & Flores, tỉnh Đông Nusa Tenggara, Indonesia',
    coordinates: [-8.55, 119.4833],
    dateBuiltOrAge: 'Đảo núi lửa kiến tạo kỷ Neogen; thành lập Vườn Quốc gia năm 1980',
    sortYear: -4000000,
    builderOrOrigin: 'Giao điểm kiến tạo mảng Ấn – Úc với vòng cung núi lửa Sunda và vùng ranh giới sinh địa lý Wallacea',
    dimensionsAndScale:
      'Tổng diện tích 1.733 km² (603 km² đất liền & 1.130 km² vùng biển san hô) gồm 3 đảo lớn Komodo, Rinca, Padar cùng 26 đảo nhỏ • Quần thể ~3.300 cá thể Rồng Komodo hoang dã (dài tới 3 m, nặng 70–90 kg)',
    unescoInfo: 'Di sản Thiên nhiên Thế giới UNESCO từ năm 1991 • Khu Dự trữ Sinh quyển UNESCO (1977) • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Cảnh quan savan đồi núi lửa khô cháy gặp gỡ làn nước ngọc bích và bãi biển cát hồng san hô kỳ ảo — quê hương tự nhiên duy nhất trên Trái Đất của loài thằn lằn khổng lồ lớn nhất hiện tồn: Rồng Komodo (Varanus komodoensis).',
    architecturalOrNaturalHighlights: [
      'Rồng Komodo là kẻ săn mồi đỉnh cao cổ xưa tiến hóa từ khoảng 4 triệu năm trước, sở hữu lớp vảy giáp xương dưới da (osteoderms), khứu giác đánh hơi con mồi xa 9 km qua lưỡi chẻ đôi và tuyến nọc độc chống đông máu.',
      'Đảo Padar nổi tiếng với sống núi yên ngựa nhìn xuống đồng thời 3 vịnh biển mang 3 màu cát hoàn toàn khác nhau: cát trắng ngọc, cát đen đá núi lửa và cát hồng phấn (Pink Beach) tạo từ xác trùng lỗ đỏ Foraminifera nghiền mịn.',
      'Vùng biển xung quanh nằm ngay trung tâm "Tam giác San hô" thế giới — dòng hải lưu hội tụ Thái Bình Dương – Ấn Độ Dương nuôi dưỡng hơn 1.000 loài cá, 260 loài san hô tạo rạn, cá đuối Manta khổng lồ, cá mập voi và bò biển Dugong.',
    ],
    historicalFateOrConservation:
      'Indonesia giới hạn nghiêm ngặt số lượng khách đặt chân lên đảo Komodo – Rinca mỗi ngày dưới sự giám sát trực tiếp của kiểm lâm nhằm bảo vệ môi trường làm tổ của Rồng Komodo.',
    imageUrl: '/images/world-wonders/komodo-island.jpg',
    imageSource: 'Wikimedia Commons – Komodo Dragon (Varanus komodoensis) in Komodo National Park',
  },
  {
    id: 'wonder-puerto-princesa',
    name: 'Vườn Quốc Gia Sông Ngầm Puerto Princesa',
    nativeOrEnglishName: 'Puerto Princesa Subterranean River National Park',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới (Dòng sông ngầm xuyên núi đổ thẳng ra biển)',
    country: 'Philippines',
    countryIso3: 'PHL',
    locationDisplay: 'Dãy núi Saint Paul, Sabang, cách trung tâm Puerto Princesa 80 km về phía Bắc, đảo Palawan, Philippines',
    coordinates: [10.1926, 118.9266],
    dateBuiltOrAge: 'Khối núi đá vôi hình thành từ kỷ Miocen sớm (~20 triệu năm trước)',
    sortYear: -20000000,
    builderOrOrigin: 'Sông Cabayugan bào mòn xuyên thủng khối núi đá vôi Karst Saint Paul đổ trực tiếp ra Biển Đông',
    dimensionsAndScale:
      'Vườn quốc gia rộng 22.202 ha • Dòng sông ngầm dài 8,2 km tàu thuyền có thể đi sâu vào lòng núi (vòm hang "Italian’s Chamber" dài 360 m, rộng 140 m, vòm trần cao 65 m — một trong những buồng hang lớn nhất thế giới)',
    unescoInfo: 'Di sản Thiên nhiên Thế giới UNESCO từ năm 1999 • Khu Đất ngập nước Ramsar (2012) • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Một thánh đường thạch nhũ ngầm khổng lồ dài hơn 8 km ẩn sâu dưới dãy núi đá vôi nguyên sinh đảo Palawan, nơi dòng sông ngầm chịu ảnh hưởng thủy triều đại dương chảy thẳng từ lòng núi tối thẳm ra làn nước xanh ngọc của biển nhiệt đới.',
    architecturalOrNaturalHighlights: [
      'Đoạn hạ lưu sông ngầm chịu tác động trực tiếp của thủy triều biển tạo ra hiện tượng thủy văn hiếm gặp: lớp nước ngọt từ núi chảy trượt phía trên lớp nước mặn biển dâng vào trong lòng hang.',
      'Năm 2010, đoàn thám hiểm hang động Ý – Philippines phát hiện dòng sông ngầm còn có tầng hang thứ hai phía trên với cả thác nước nhỏ chảy ngầm trong lòng núi và hóa thạch bò biển Sirenia 20 triệu năm tuổi in ngay trên vách đá.',
      'Bảo tồn trọn vẹn hệ sinh thái liên hoàn "từ đỉnh núi xuống biển" (mountain-to-sea ecosystem) với hơn 800 loài thực vật, 165 loài chim và hàng chục vạn con dơi cùng chim yến định vị tiếng vang trong bóng tối vĩnh cửu.',
    ],
    historicalFateOrConservation:
      'Du khách khám phá 1,5–4,3 km đầu của dòng sông bằng thuyền chèo tay không động cơ, dùng đèn chiếu sáng công suất thấp và tai nghe thuyết minh để giữ yên tĩnh tuyệt đối cho hệ sinh thái hang động.',
    imageUrl: '/images/world-wonders/puerto-princesa-river.jpg',
    imageSource: 'Wikimedia Commons – Cửa hang Sông ngầm Puerto Princesa, Đảo Palawan, Philippines',
  },
  {
    id: 'wonder-table-mountain',
    name: 'Núi Bàn (Table Mountain – Hoerikwaggo)',
    nativeOrEnglishName: 'Table Mountain • Tafelberg • Hoerikwaggo (Tiếng Khoisan: "Ngọn Núi Nhô Lên Từ Biển")',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Tân Kỳ Quan Thiên Nhiên Thế Giới (Một trong những ngọn núi cổ xưa nhất Trái Đất)',
    country: 'Nam Phi',
    countryIso3: 'ZAF',
    locationDisplay: 'Bán đảo Cape, bao bọc thành phố Cape Town nhìn ra Đại Tây Dương, Nam Phi',
    coordinates: [-33.9628, 18.4098],
    dateBuiltOrAge: 'Đá nền granite ~540 triệu năm; lớp sa thạch thạch anh đỉnh núi ~450–510 triệu năm (cổ gấp 6 lần dãy Himalaya!)',
    sortYear: -450000000,
    builderOrOrigin: 'Trầm tích sa thạch kỷ Ordovic nâng lên và bào mòn phẳng lì ở đỉnh, hai bên sườn là Đỉnh Quỷ (Devil’s Peak) và Đầu Sư Tử (Lion’s Head)',
    dimensionsAndScale:
      'Mặt bàn đá phẳng trên đỉnh dài ~3 km • Điểm cao nhất Maclear’s Beacon cao 1.085 m ngay sát bờ biển • Vườn Quốc gia Núi Bàn trải dài 221 km² tới tận Mũi Hảo Vọng (Cape of Good Hope)',
    unescoInfo: 'Thuộc Khu Bảo tồn Hệ thực vật Vùng Mũi Hảo Vọng — Di sản Thế giới UNESCO từ năm 2004 • 1 trong 7 Tân Kỳ quan Thiên nhiên Thế giới (2011)',
    summary:
      'Bức tường thành sa thạch phẳng lì sừng sững trên bờ sóng hai đại dương ở cực Nam châu Phi, thường xuyên khoác tấm "khăn trải bàn bằng mây trắng" tràn qua vách đá và nắm giữ mật độ loài thực vật đặc hữu cao bậc nhất hành tinh.',
    architecturalOrNaturalHighlights: [
      'Khi gió Đông Nam ẩm từ biển thổi dốc lên vách núi dựng đứng cao 1.000 m, hơi nước ngưng tụ tạo thành thảm mây trắng dày đặc phủ kín đỉnh phẳng rồi đổ tràn qua mép vách đá như thác mây rồi bốc hơi ngay lưng chừng núi — gọi là "Khăn trải bàn" (Tablecloth).',
      'Vương quốc Thực vật Cape (Fynbos): chỉ riêng trên diện tích Núi Bàn đã có khoảng 2.285 loài thực vật có mạch (nhiều hơn toàn bộ đảo quốc Anh cộng lại!), với ~70% là loài đặc hữu như Quốc hoa Nam Phi King Protea.',
      'Biểu tượng hàng hải lịch sử duy nhất trên Trái Đất được đặt tên cho một trong 88 chòm sao chính thức trên bầu trời đêm phương Nam: chòm sao Mensa (Mons Mensae, do nhà thiên văn Nicolas-Louis de Lacaille đặt năm 1756).',
    ],
    historicalFateOrConservation:
      'Được quản lý bởi SANParks (Nam Phi) với tuyến cáp treo xoay 360 độ hoạt động từ năm 1929 (nâng cấp hiện đại) và hơn 350 tuyến leo núi bảo tồn sinh thái.',
    imageUrl: '/images/world-wonders/table-mountain.jpg',
    imageSource: 'Wikimedia Commons – Table Mountain overlooking Cape Town & Table Bay, South Africa',
  },
  {
    id: 'wonder-great-barrier-reef',
    name: 'Hệ Thống Rạn San Hô Great Barrier Reef',
    nativeOrEnglishName: 'Great Barrier Reef',
    category: 'natural-7',
    status: 'extant',
    statusLabel: 'Kỳ Quan Thiên Nhiên Thế Giới (Cấu trúc do sinh vật sống kiến tạo lớn nhất Trái Đất)',
    country: 'Úc (Australia)',
    countryIso3: 'AUS',
    locationDisplay: 'Biển San Hô (Coral Sea), ngoài khơi bờ biển bang Queensland, Đông Bắc nước Úc',
    coordinates: [-18.2871, 147.6992],
    dateBuiltOrAge: 'Nền san hô cổ ~500.000 năm; cấu trúc rạn sống hiện tại phát triển sau Kỷ Băng Hà khoảng 8.000 – 10.000 năm qua',
    sortYear: -500000,
    builderOrOrigin: 'Hàng tỷ tỷ cá thể polyp san hô tí hon tiết khung xương canxi cacbonat cộng sinh cùng tảo quang hợp Zooxanthellae',
    dimensionsAndScale:
      'Trải dài hơn 2.300 km dọc thềm lục địa Queensland • Tổng diện tích 344.400 km² (lớn hơn diện tích toàn nước Ý hoặc Nhật Bản!) • Quy tụ >2.900 rạn san hô độc lập và ~900 hòn đảo nhiệt đới, nhìn thấy rõ bằng mắt thường từ quỹ đạo vũ trụ',
    unescoInfo: 'Di sản Thiên nhiên Thế giới UNESCO từ năm 1981 • 1 trong 7 Kỳ quan Thiên nhiên Thế giới (CNN Natural Wonders)',
    summary:
      'Đại đô thị ngầm rực rỡ sắc màu dưới lòng Thái Bình Dương được xây đắp bởi hàng tỷ sinh vật san hô nhỏ bé — cấu trúc sống duy nhất trên hành tinh trải dài hàng nghìn cây số nhìn thấy rõ từ Trạm Vũ trụ Quốc tế (ISS).',
    architecturalOrNaturalHighlights: [
      'Ngôi nhà sinh thái của hơn 600 loài san hô cứng và mềm, 1.625 loài cá biển, 133 loài cá mập – cá đuối, 30 loài cá voi – cá heo, trai tai tượng khổng lồ nặng hơn 200 kg và 6 trên tổng số 7 loài rùa biển của thế giới (đặc biệt đảo Raine là bãi đẻ trứng rùa xanh lớn nhất hành tinh).',
      'Nổi tiếng với những tuyệt tác địa hình tự nhiên nhìn từ trên cao như Rạn san hô hình Trái Tim (Heart Reef tại quần đảo Whitsundays) và bãi cát trắng tinh khiết 98% silica Whitehaven Beach.',
      'Gắn bó thiêng liêng hơn 60.000 năm với văn hóa biển của hơn 70 nhóm Thổ dân Úc và cư dân Eo biển Torres.',
    ],
    historicalFateOrConservation:
      'Đang đối mặt thách thức tẩy trắng san hô do đại dương ấm lên; Chính phủ Úc triển khai Kế hoạch Reef 2050 trị giá hàng tỷ AUD cùng các chương trình nhân giống san hô chịu nhiệt và kiểm soát sao biển gai ăn san hô.',
    imageUrl: '/images/world-wonders/great-barrier-reef.jpg',
    imageSource: 'Wikimedia Commons – Aerial View of the Great Barrier Reef, Queensland, Australia',
  },
];

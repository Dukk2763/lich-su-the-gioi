export type RouteCategory =
  | 'migration'
  | 'trade-network'
  | 'age-of-discovery';

export interface RouteStopPoint {
  name: string;
  role: string;
  lat: number;
  lng: number;
}

export interface HistoricalRouteRecord {
  id: string;
  name: string;
  englishName: string;
  category: RouteCategory;
  periodDisplay: string;
  pioneersOrPowers: string;
  distanceDisplay: string;
  colorHex: string;
  mapView: {
    center: [number, number];
    zoom: number;
  };
  pathCoordinates: [number, number][];
  stops: RouteStopPoint[];
  exchangedGoodsAndIdeas: string[];
  summary: string;
  historicalImpact: string;
}

export const ROUTE_CATEGORY_META: Record<
  RouteCategory,
  { label: string; badgeClass: string }
> = {
  migration: {
    label: 'Di Cư Nhân Loại & Hải Đảo Tiền Sử',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'trade-network': {
    label: 'Mạng Lưới Giao Thương Á – Âu – Phi',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'age-of-discovery': {
    label: 'Kỷ Nguyên Đại Hàng Hải & Toàn Cầu Hóa',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  },
};

export const HISTORICAL_ROUTES: HistoricalRouteRecord[] = [
  {
    id: 'homo-sapiens-out-of-africa',
    name: 'Đại Hành Trình Di Cư Của Loài Người (Homo sapiens Rời Châu Phi)',
    englishName: 'Out of Africa Human Migration (~70,000 – 12,000 BCE)',
    category: 'migration',
    periodDisplay: '~70.000 TCN – 12.000 TCN',
    pioneersOrPowers: 'Các cộng đồng săn bắt – hái lượm Homo sapiens tiền sử',
    distanceDisplay: '>35.000 km xuyên 6 lục địa qua các cầu đất Kỷ Băng Hà',
    colorHex: '#10b981',
    mapView: { center: [22, 130], zoom: 2 },
    pathCoordinates: [
      [9.0, 38.7], // Đông Phi (Ethiopia)
      [12.8, 43.4], // Eo biển Bab-el-Mandeb
      [27.0, 56.0], // Nam Ba Tư
      [21.0, 79.0], // Nam Á
      [14.0, 105.0], // Đông Nam Á lục địa (Thềm Sunda)
      [35.0, 114.0], // Đông Á
      [58.0, 140.0], // Đông Bắc Siberia
      [65.5, 190.0], // Cầu đất Beringia (continuous Pacific lng!)
      [55.0, 230.0], // Bắc Mỹ (Alaska - Canada)
      [19.4, 260.9], // Trung Mỹ
      [-12.0, 283.0], // Dãy Andes Nam Mỹ
      [-53.0, 290.0], // Tierra del Fuego (Cực Nam châu Mỹ)
    ],
    stops: [
      { name: 'Thung lũng Đứt gãy Đông Phi', role: 'Cái nôi tiến hóa Homo sapiens (~300.000 năm trước)', lat: 9.0, lng: 38.7 },
      { name: 'Thềm lục địa Sunda (Đông Nam Á)', role: 'Bàn đạp vượt biển sang Sahul (Úc ~50.000–65.000 năm trước)', lat: 14.0, lng: 105.0 },
      { name: 'Cầu đất Beringia', role: 'Hành lang Kỷ Băng Hà nối Siberia sang châu Mỹ (~20.000–15.000 TCN)', lat: 65.5, lng: 190.0 },
      { name: 'Monte Verde (Nam Mỹ)', role: 'Di chỉ định cư sớm xác thực ở cực Nam châu Mỹ (~12.500 TCN)', lat: -41.5, lng: 286.8 },
    ],
    exchangedGoodsAndIdeas: [
      'Công cụ ghè đẽo đá lửa & mũi lao xương',
      'Kỹ thuật giữ lửa, may áo da thú chống băng giá',
      'Nghệ thuật tranh hang động & tín ngưỡng mộ táng',
    ],
    summary:
      'Cuộc trường chinh vĩ đại nhất của giống loài chúng ta: từ vài nghìn cá thể vượt Hồng Hải rời châu Phi, con người đã thích nghi từ rừng mưa xích đạo, thảo nguyên băng giá Siberia đến tận mũi cực Nam châu Mỹ.',
    historicalImpact:
      'Định hình toàn bộ bản đồ di truyền nhân loại và đặt nền móng cho sự ra đời độc lập của các trung tâm nông nghiệp Lưỡng Hà, Sông Hồng – Trường Giang, Mesoamerica và Andes.',
  },
  {
    id: 'overland-silk-road',
    name: 'Con Đường Tơ Lụa Trên Bộ (Lục Địa Á – Âu)',
    englishName: 'Overland Silk Road (~130 BCE – 1453 CE)',
    category: 'trade-network',
    periodDisplay: '~130 TCN (Sứ thần Trương Khiên thời Hán Vũ Đế) – Thế kỷ 15',
    pioneersOrPowers: 'Đại Hán – Đại Đường, Sogdiana, Ba Tư, Ả Rập, Đế quốc Mông Cổ, Venice (Marco Polo)',
    distanceDisplay: '~6.400 – 10.000 km mạng lưới đoàn lữ hành lạc đà',
    colorHex: '#f59e0b',
    mapView: { center: [38.5, 66.0], zoom: 3 },
    pathCoordinates: [
      [34.2658, 108.9541], // Trường An (Tây An)
      [36.0611, 103.8343], // Lan Châu
      [40.1421, 94.662], // Đôn Hoàng - Ngọc Môn Quan
      [39.4704, 75.9898], // Kashgar
      [39.6542, 66.9597], // Samarkand
      [39.7681, 64.4556], // Bukhara
      [37.66, 62.18], // Merv
      [35.68, 51.4], // Rayy / Tehran
      [33.3152, 44.3661], // Baghdad
      [36.2, 36.16], // Antioch
      [41.0086, 28.9802], // Constantinople
      [45.4408, 12.3155], // Venice
    ],
    stops: [
      { name: 'Trường An (Tây An)', role: 'Điểm khởi phát phía Đông của tơ lụa, giấy & gốm sứ', lat: 34.2658, lng: 108.9541 },
      { name: 'Đôn Hoàng (Hang Mạc Cao)', role: 'Ngã ba sa mạc Taklamakan & kho báu kinh văn Phật giáo', lat: 40.1421, lng: 94.662 },
      { name: 'Samarkand', role: 'Trái tim thương nhân Sogdiana giữa Trung Á', lat: 39.6542, lng: 66.9597 },
      { name: 'Baghdad & Constantinople', role: 'Cầu nối tri thức – hàng hóa sang Địa Trung Hải', lat: 41.0086, lng: 28.9802 },
    ],
    exchangedGoodsAndIdeas: [
      'Tơ lụa, kỹ thuật làm giấy, thuốc súng, gốm sứ từ phương Đông',
      'Ngựa Hãn huyết Đại Uyển, thủy tinh La Mã, nho, hồ đào, thảm Ba Tư',
      'Truyền bá Phật giáo, Cảnh giáo, Hồi giáo, Toán học & Thiên văn học',
    ],
    summary:
      'Huyết mạch thương mại và văn hóa vĩ đại nhất thời Cổ – Trung đại nối liền kinh đô Trường An qua các ốc đảo sa mạc Trung Á tới tận bờ Địa Trung Hải.',
    historicalImpact:
      'Truyền tải công nghệ giấy (sau trận Talas 751), thuốc súng và in ấn từ Đông sang Tây, đồng thời đưa Phật giáo lan tỏa khắp Đông Á.',
  },
  {
    id: 'maritime-silk-spice-route',
    name: 'Con Đường Tơ Lụa & Hương Liệu Trên Biển (Qua Thương Cảng Việt Nam)',
    englishName: 'Maritime Silk & Spice Route (2nd Century BCE – 17th Century)',
    category: 'trade-network',
    periodDisplay: 'Thế kỷ 2 TCN – Thế kỷ 17',
    pioneersOrPowers: 'Thương thuyền Việt cổ (Óc Eo – Vân Đồn – Hội An), Champa, Srivijaya, Trung Hoa, Ấn Độ, Ả Rập',
    distanceDisplay: '~14.000 km nương theo nhịp gió mùa Đông Bắc – Tây Nam',
    colorHex: '#06b6d4',
    mapView: { center: [16.5, 80.0], zoom: 3 },
    pathCoordinates: [
      [24.8741, 118.6757], // Tuyền Châu
      [23.1291, 113.2644], // Quảng Châu
      [20.98, 107.45], // Thương cảng Vân Đồn (Đại Việt)
      [15.8801, 108.338], // Thương cảng Hội An / Cù Lao Chàm (Việt Nam)
      [10.25, 105.15], // Cảng thị cổ Óc Eo - Phù Nam (An Giang, Việt Nam)
      [2.1896, 102.2501], // Eo biển Malacca
      [6.9271, 79.8612], // Colombo (Sri Lanka)
      [11.2588, 75.7804], // Calicut (Bờ biển Hồ tiêu Malabar, Ấn Độ)
      [27.07, 56.45], // Eo biển Hormuz
      [12.7855, 45.0187], // Cảng Aden (Hồng Hải)
      [31.2001, 29.9187], // Alexandria (Ai Cập)
      [45.4408, 12.3155], // Venice (Ý)
    ],
    stops: [
      { name: 'Thương cảng Vân Đồn & Hội An (Việt Nam)', role: 'Trạm trung chuyển gốm Chu Đậu, tơ lụa, trầm hương Đại Việt ra thế giới', lat: 15.8801, lng: 108.338 },
      { name: 'Cảng thị Óc Eo – Phù Nam (Nam Bộ Việt Nam)', role: 'Khai quật đồng tiền vàng Hoàng đế La Mã Antoninus Pius & Marcus Aurelius (TK 2 SCN)!', lat: 10.25, lng: 105.15 },
      { name: 'Eo biển Malacca', role: 'Yết hầu hàng hải nối Biển Đông với Ấn Độ Dương', lat: 2.1896, lng: 102.2501 },
      { name: 'Calicut (Ấn Độ) & Alexandria (Ai Cập)', role: 'Chợ đầu mối hồ tiêu, đinh hương, nhục đậu khấu cung cấp cho châu Âu', lat: 11.2588, lng: 75.7804 },
    ],
    exchangedGoodsAndIdeas: [
      'Gốm sứ hoa lam (gốm Chu Đậu Việt Nam, sứ Cảnh Đức Trấn), tơ lụa, trà',
      'Trầm hương, quế, hồ tiêu, đinh hương, nhục đậu khấu, ngọc trai',
      'La bàn đi biển, kỹ thuật đóng thuyền buồm gió mùa & giao lưu Ấn – Việt – Hoa – Ả Rập',
    ],
    summary:
      'Tuyến hàng hải nhộn nhịp chuyên chở khối lượng hàng hóa lớn gấp nhiều lần đường bộ, trong đó bờ biển Việt Nam (Vân Đồn, Champa, Hội An, Óc Eo) giữ vị trí trạm dừng chân không thể thiếu suốt gần 2.000 năm.',
    historicalImpact:
      'Thúc đẩy sự phồn vinh của các quốc gia biển Đông Nam Á và là mục tiêu tối thượng thôi thúc người Bồ Đào Nha, Tây Ban Nha, Hà Lan mở ra Kỷ nguyên Đại Hàng Hải.',
  },
  {
    id: 'austronesian-polynesian-voyages',
    name: 'Hải Trình Người Đa Đảo Austronesia – Polynesia Chinh Phục Thái Bình Dương',
    englishName: 'Austronesian & Polynesian Wayfinding (~3000 BCE – 1250 CE)',
    category: 'migration',
    periodDisplay: '~3000 TCN – 1250 SCN',
    pioneersOrPowers: 'Các nhà hàng hải tiền sử hệ ngôn ngữ Nam Đảo (Austronesian & Polynesian)',
    distanceDisplay: 'Trải rộng khắp Tam giác Polynesia rộng >25 triệu km² đại dương',
    colorHex: '#a855f7',
    mapView: { center: [-5.0, 178.0], zoom: 3 },
    pathCoordinates: [
      [23.5, 121.0], // Đài Loan
      [14.0, 121.5], // Philippines
      [-4.0, 152.0], // Quần đảo Bismarck (Văn hóa Lapita)
      [-17.8, 178.0], // Fiji
      [-13.8, 188.2], // Samoa (188.2 = -171.8W continuous Pacific!)
      [-17.6, 210.4], // Tahiti / Quần đảo Society
      [19.6, 204.5], // Quần đảo Hawaii
      [-17.6, 210.4], // Từ trung tâm Đông Polynesia tỏa đi:
      [-27.1, 250.6], // Đảo Phục Sinh (Rapa Nui - tượng đá Moai)
    ],
    stops: [
      { name: 'Đài Loan & Quần đảo Philippines', role: 'Điểm xuất phát của ngữ hệ Nam Đảo (~3000–2000 TCN)', lat: 23.5, lng: 121.0 },
      { name: 'Samoa & Tonga', role: 'Cái nôi hình thành văn hóa hàng hải Polynesia (~900 TCN)', lat: -13.8, lng: 188.2 },
      { name: 'Hawaii', role: 'Chinh phục Bắc Thái Bình Dương (~900–1000 SCN)', lat: 19.6, lng: 204.5 },
      { name: 'Đảo Phục Sinh (Rapa Nui)', role: 'Điểm cực Đông xa xôi nhất giữa đại dương (~1200 SCN)', lat: -27.1, lng: 250.6 },
    ],
    exchangedGoodsAndIdeas: [
      'Thuyền buồm hai thân vượt đại dương (Double-hulled Voyaging Canoe)',
      'Nghệ thuật định vị không la bàn dựa vào sao mọc, dòng sóng phản xạ & chim biển',
      'Khoai sọ, cây sa kê, dừa và khoai lang (tiếp xúc tận bờ biển Nam Mỹ tiền Columbus!)',
    ],
    summary:
      'Hàng nghìn năm trước khi người châu Âu dám rời xa đường bờ biển, các thủy thủ Nam Đảo – Polynesia đã dùng thuyền hai thân và bản đồ sao trời chinh phục những hòn đảo biệt lập nhất Thái Bình Dương.',
    historicalImpact:
      'Tạo nên ngữ hệ phân bố địa lý rộng nhất thế giới tiền cận đại (từ đảo Madagascar ngoài khơi châu Phi, khắp Đông Nam Á hải đảo, Tây Nguyên/Chăm Việt Nam tới tận Đảo Phục Sinh và New Zealand).',
  },
  {
    id: 'zheng-he-treasure-fleets',
    name: '7 Chuyến Hải Trình Hạm Đội Bảo Thuyền Của Đô Đốc Trịnh Hòa',
    englishName: 'Zheng He’s Seven Treasure Voyages (1405 – 1433)',
    category: 'trade-network',
    periodDisplay: '1405 – 1433 (Triều Minh Thành Tổ Chu Đệ – Minh Tuyên Tông)',
    pioneersOrPowers: 'Đô đốc Tam Bảo Thái giám Trịnh Hòa (Nhà Minh)',
    distanceDisplay: '>50.000 km qua hơn 30 quốc gia Biển Đông & Ấn Độ Dương tới Đông Phi',
    colorHex: '#ef4444',
    mapView: { center: [10.0, 80.0], zoom: 3 },
    pathCoordinates: [
      [32.0603, 118.7969], // Nam Kinh
      [31.5, 121.3], // Lưu Gia Cảng
      [13.78, 109.22], // Champa (Quy Nhơn)
      [-2.9761, 104.7754], // Palembang (Sumatra)
      [2.1896, 102.2501], // Malacca
      [6.9271, 79.8612], // Sri Lanka
      [11.2588, 75.7804], // Calicut (Ấn Độ)
      [27.07, 56.45], // Hormuz (Vịnh Ba Tư)
      [12.7855, 45.0187], // Aden (Ả Rập)
      [2.0469, 45.3182], // Mogadishu (Somalia)
      [-4.0435, 39.6682], // Mombasa / Malindi (Kenya, Đông Phi)
    ],
    stops: [
      { name: 'Nam Kinh & Lưu Gia Cảng', role: 'Xưởng đóng Bảo thuyền khổng lồ với 27.800 thủy thủ & binh sĩ', lat: 32.0603, lng: 118.7969 },
      { name: 'Eo biển Malacca', role: 'Căn cứ kho hậu cần trung tâm của hạm đội tại Đông Nam Á', lat: 2.1896, lng: 102.2501 },
      { name: 'Hormuz (Ba Tư)', role: 'Trung tâm trao đổi ngọc bích, thảm và ngựa Ả Rập', lat: 27.07, lng: 56.45 },
      { name: 'Malindi & Mombasa (Kenya)', role: 'Nơi dâng tặng hươu cao cổ (được triều Minh xem là Kỳ Lân cát tường!)', lat: -4.0435, lng: 39.6682 },
    ],
    exchangedGoodsAndIdeas: [
      'Sứ thanh hoa Vĩnh Lạc – Tuyên Đức, lụa gấm, trà, tiền đồng',
      'Hươu cao cổ, ngựa vằn, sư tử Đông Phi, hương trầm Ả Rập, đá quý Nam Á',
      'Hải đồ Hàng Hải Trịnh Hòa (Vũ Bị Chí) chuẩn xác từ Biển Đông đến Đông Phi',
    ],
    summary:
      'Hạm đội hải quân nhà nước có quy mô lớn chưa từng có tiền lệ thế giới tiền công nghiệp (hơn 200–300 chiến thuyền, lớn gấp chục lần đội tàu 3 chiếc của Columbus gần một thế kỷ sau!).',
    historicalImpact:
      'Sau năm 1433, triều Minh ban lệnh Hải cấm và đốt bỏ hồ sơ đóng tàu lớn để dồn sức phòng thủ Mông Cổ phương Bắc — vô tình nhường lại đại dương mở cho sự trỗi dậy của châu Âu.',
  },
  {
    id: 'columbus-transatlantic-1492',
    name: 'Hải Trình Vượt Đại Tây Dương Của Columbus & Cuộc Trao Đổi Columbian',
    englishName: 'Voyages of Christopher Columbus & Columbian Exchange (1492 – 1504)',
    category: 'age-of-discovery',
    periodDisplay: '03/08/1492 – 1504 (4 chuyến vượt Đại Tây Dương)',
    pioneersOrPowers: 'Đô đốc Christopher Columbus dưới sự bảo trợ của Quân chủ Tây Ban Nha Ferdinand & Isabella',
    distanceDisplay: '~14.500 km khứ hồi chuyến đầu tiên với 3 con tàu Santa María, Pinta & Niña',
    colorHex: '#f43f5e',
    mapView: { center: [26.0, -42.0], zoom: 3 },
    pathCoordinates: [
      [37.228, -6.893], // Cảng Palos de la Frontera (Tây Ban Nha)
      [28.1, -17.1], // Quần đảo Canary
      [24.05, -74.53], // Đảo San Salvador / Guanahani (Bahamas - 12/10/1492)
      [21.1, -76.1], // Bờ Đông Bắc Cuba
      [19.7, -72.2], // Đảo Hispaniola (La Navidad)
      [37.74, -25.67], // Quần đảo Azores (chặng về theo gió Tây ôn đới)
      [38.72, -9.14], // Lisbon / Palos (03/1493)
    ],
    stops: [
      { name: 'Cảng Palos (Tây Ban Nha)', role: 'Khởi hành ngày 03/08/1492 với 90 thủy thủ trên 3 tàu buồm', lat: 37.228, lng: -6.893 },
      { name: 'Quần đảo Canary', role: 'Trạm tiếp nước và đón dòng hải lưu – gió Mậu dịch Đông Bắc', lat: 28.1, lng: -17.1 },
      { name: 'Guanahani / San Salvador (Bahamas)', role: 'Đặt chân tới Tân Thế giới sáng ngày 12/10/1492', lat: 24.05, lng: -74.53 },
      { name: 'Hispaniola (Haiti / Cộng hòa Dominica)', role: 'Khu định cư châu Âu thường trực đầu tiên tại châu Mỹ', lat: 19.7, lng: -72.2 },
    ],
    exchangedGoodsAndIdeas: [
      'Từ Châu Mỹ ra Thế giới: Khoai tây, Ngô, Cà chua, Ớt, Sắn, Cacao (Sô-cô-la), Cao su, Bạc',
      'Từ Cựu Lục địa sang Châu Mỹ: Ngựa, Bò, Lúa mì, Mía đường, Cà phê, Sắt thép',
      'Hệ lụy sinh học: Dịch đậu mùa & sởi tàn phá nặng nề dân số bản địa châu Mỹ',
    ],
    summary:
      'Tìm đường sang châu Á bằng hướng Tây nhưng lại chạm trán lục địa châu Mỹ, chuyến đi năm 1492 đã nối liền vĩnh viễn hai bán cầu Đông – Tây vốn tách biệt hàng vạn năm.',
    historicalImpact:
      'Kích hoạt "Cuộc Trao đổi Sinh học Columbian" làm thay đổi bữa ăn của toàn nhân loại (khoai tây & ngô giúp dân số Á – Âu tăng vọt) và mở màn kỷ nguyên đế chế thuộc địa toàn cầu.',
  },
  {
    id: 'vasco-da-gama-cape-india',
    name: 'Hải Trình Vòng Qua Mũi Hảo Vọng Mở Đường Biển Sang Ấn Độ (Vasco da Gama)',
    englishName: 'Vasco da Gama’s Sea Route to India (1497 – 1499)',
    category: 'age-of-discovery',
    periodDisplay: '08/07/1497 – 09/1499',
    pioneersOrPowers: 'Nhà hàng hải Bồ Đào Nha Vasco da Gama (tiếp nối Bartolomeu Dias)',
    distanceDisplay: '~38.600 km khứ hồi vòng quanh toàn lục địa châu Phi',
    colorHex: '#22c55e',
    mapView: { center: [4.0, 24.0], zoom: 2 },
    pathCoordinates: [
      [38.697, -9.206], // Lisbon (Belém, Bồ Đào Nha)
      [14.917, -23.509], // Quần đảo Cape Verde
      [-15.0, -25.0], // Vòng rộng ra giữa Nam Đại Tây Dương tránh ngược gió (Volta do Mar!)
      [-34.3568, 18.474], // Vòng Mũi Hảo Vọng (Nam Phi)
      [-15.034, 40.735], // Đảo Mozambique
      [-3.219, 40.117], // Malindi (Kenya - đón hoa tiêu Ấn Độ Dương)
      [11.2588, 75.7804], // Cảng Calicut (Ấn Độ - 20/05/1498!)
    ],
    stops: [
      { name: 'Cảng Belém (Lisbon)', role: 'Xuất phát với 4 tàu chiến nhẹ Caravel/Carrack và 170 thủy thủ', lat: 38.697, lng: -9.206 },
      { name: 'Mũi Hảo Vọng (Nam Phi)', role: 'Điểm giao hội Đại Tây Dương và Ấn Độ Dương', lat: -34.3568, lng: 18.474 },
      { name: 'Malindi (Đông Phi)', role: 'Tuyển hoa tiêu giàu kinh nghiệm vượt gió mùa Ấn Độ Dương chỉ trong 23 ngày', lat: -3.219, lng: 40.117 },
      { name: 'Calicut (Kozhikode, Ấn Độ)', role: 'Cập bến thủ phủ hồ tiêu ngày 20/05/1498', lat: 11.2588, lng: 75.7804 },
    ],
    exchangedGoodsAndIdeas: [
      'Hồ tiêu đen, quế, gừng, đinh hương lợi nhuận gấp 60 lần chi phí chuyến đi!',
      'Kỹ thuật hàng hải đường vòng đại dương sâu "Volta do Mar"',
      'Phá vỡ thế độc quyền thương mại gia vị qua Trung Đông của Ottoman & Venice',
    ],
    summary:
      'Chuyến đi dài hơn cả đường xích đạo Trái Đất với 93 ngày lênh đênh không thấy bóng đất liền trên Nam Đại Tây Dương, lần đầu tiên mở toang tuyến đường biển trực tiếp từ châu Âu tới châu Á.',
    historicalImpact:
      'Chuyển dịch trung tâm quyền lực kinh tế châu Âu từ Địa Trung Hải (Venice, Genoa) ra bờ Đại Tây Dương (Lisbon, Seville, Amsterdam, London).',
  },
  {
    id: 'magellan-elcano-circumnavigation',
    name: 'Chuyến Hải Trình Đi Vòng Quanh Trái Đất Đầu Tiên (Magellan – Elcano)',
    englishName: 'First Circumnavigation of the Earth (1519 – 1522)',
    category: 'age-of-discovery',
    periodDisplay: '20/09/1519 – 06/09/1522 (3 năm trừ 14 ngày)',
    pioneersOrPowers: 'Ferdinand Magellan (tử trận tại Mactan 1521) & Thuyền trưởng tàu Victoria Juan Sebastián Elcano',
    distanceDisplay: '~69.800 km băng trọn một vòng địa cầu từ Đông sang Tây',
    colorHex: '#38bdf8',
    mapView: { center: [0.0, 140.0], zoom: 2 },
    // Unwrapped continuous westward longitudes (starting at 354° = -6°W going steadily westward to -6°W!)
    pathCoordinates: [
      [36.78, 353.65], // Sanlúcar de Barrameda / Seville (-6.35°W = +353.65°)
      [28.46, 343.75], // Tenerife (-16.25°W)
      [-22.9, 316.8], // Rio de Janeiro (-43.2°W)
      [-52.6, 290.0], // Eo biển Magellan cực Nam Nam Mỹ (-70°W = 290°)
      [-20.0, 240.0], // Giữa đại dương mênh mông được Magellan đặt tên "Thái Bình Dương" (Mar Pacífico)
      [13.44, 144.79], // Đảo Guam
      [10.31, 124.02], // Đảo Mactan / Cebu (Philippines - nơi Magellan tử trận trước Tù trưởng Lapulapu 27/04/1521)
      [0.79, 127.38], // Quần đảo Gia vị Maluku (Tidore, Indonesia)
      [-25.0, 65.0], // Băng ngang Nam Ấn Độ Dương
      [-34.36, 18.47], // Vòng Mũi Hảo Vọng (Nam Phi)
      [14.92, -23.51], // Quần đảo Cape Verde (phát hiện lệch mất 1 ngày lịch do đi ngược chiều quay Trái Đất!)
      [36.78, -6.35], // Trở về Tây Ban Nha ngày 06/09/1522!
    ],
    stops: [
      { name: 'Seville / Sanlúcar (Tây Ban Nha)', role: 'Khởi hành 5 tàu với ~270 thủy thủ; sau 3 năm chỉ duy nhất tàu Victoria với 18 người sống sót trở về!', lat: 36.78, lng: -6.35 },
      { name: 'Eo biển Magellan (Chile)', role: '38 ngày luồn qua mê cung băng giá cực Nam châu Mỹ để tiến vào Thái Bình Dương', lat: -52.6, lng: -70.0 },
      { name: 'Cebu & Mactan (Philippines)', role: 'Magellan tử trận ngày 27/04/1521 trong trận giao chiến với nghĩa quân bản địa Lapulapu', lat: 10.31, lng: 124.02 },
      { name: 'Quần đảo Maluku (Indonesia)', role: 'Tàu Victoria chất đầy 26 tấn đinh hương trả đủ toàn bộ chi phí đoàn thám hiểm', lat: 0.79, lng: 127.38 },
    ],
    exchangedGoodsAndIdeas: [
      'Bằng chứng thực nghiệm không thể chối cãi về hình cầu và kích thước thật của Trái Đất',
      'Khám phá sự cần thiết của Đường Đổi Ngày Quốc Tế (International Date Line)',
      'Ghi nhận thiên văn hai đám mây thiên hà Magellan Lớn & Nhỏ ở bầu trời Nam bán cầu',
    ],
    summary:
      'Một trong những chuyến thám hiểm quả cảm nhất lịch sử nhân loại: vượt qua 99 ngày đói khát không gặp đảo có người trên Thái Bình Dương để khép kín vòng tròn quanh địa cầu lần đầu tiên.',
    historicalImpact:
      'Chứng minh mọi đại dương trên Trái Đất thông thương với nhau thành một đại dương thế giới duy nhất và đặt cơ sở trực tiếp cho khái niệm múi giờ – đường đổi ngày quốc tế.',
  },
  {
    id: 'trans-saharan-gold-salt-route',
    name: 'Tuyến Thương Mại Vàng – Muối Xuyên Sa Mạc Sahara',
    englishName: 'Trans-Saharan Gold & Salt Trade Network',
    category: 'trade-network',
    periodDisplay: 'Thế kỷ 8 – 16 (Đế chế Ghana, Mali & Songhai)',
    pioneersOrPowers: 'Thương nhân Berber, Đế chế Mali (Mansa Musa), Songhai & Vương quốc Bắc Phi',
    distanceDisplay: '~3.500 – 4.500 km xuyên sa mạc Sahara',
    colorHex: '#eab308',
    mapView: { center: [22.0, -1.0], zoom: 4 },
    pathCoordinates: [
      [35.75, -5.83],
      [31.63, -7.98],
      [22.67, -3.98],
      [16.77, -3.0],
      [13.9, -4.55],
    ],
    stops: [
      { name: 'Marrakesh & Sijilmasa (Maroc)', role: 'Cửa ngõ Bắc Phi xuất phát các đoàn lạc đà hàng nghìn con', lat: 31.63, lng: -7.98 },
      { name: 'Mỏ muối Taghaza', role: 'Khai thác từng phiến muối mỏ quý ngang vàng ở Tây Phi', lat: 23.6, lng: -5.0 },
      { name: 'Timbuktu (Mali)', role: 'Thương cảng sa mạc và trung tâm đại học Hồi giáo Sankore lừng danh', lat: 16.77, lng: -3.0 },
      { name: 'Djenné & Mỏ vàng Bambuk', role: 'Nguồn cung vàng chiếm tới hơn nửa lượng vàng lưu thông tại châu Âu trung đại', lat: 13.9, lng: -4.55 },
    ],
    exchangedGoodsAndIdeas: [
      'Vàng Tây Phi, ngà voi và hạt kola đổi lấy muối mỏ Sahara, ngựa, sách chép tay và vải vóc Bắc Phi',
      'Thư viện hàng trăm nghìn bản thảo thiên văn, luật học và y học tại Timbuktu',
    ],
    summary:
      'Nhờ thuần hóa lạc đà một bướu chịu khát, các đoàn lữ hành hàng nghìn con đã biến sa mạc nóng nhất hành tinh thành cầu nối vàng – muối nuôi dưỡng các đế chế giàu có bậc nhất châu Phi trung đại.',
    historicalImpact:
      'Chuyến hành hương năm 1324 của Hoàng đế Mali Mansa Musa với hàng chục tấn vàng đã làm thay đổi giá vàng khắp Địa Trung Hải và đưa Timbuktu lên bản đồ châu Âu.',
  },
  {
    id: 'tea-horse-road-china-tibet',
    name: 'Trà Mã Cổ Đạo — Tuyến Giao Thương Trên Nóc Nhà Thế Giới',
    englishName: 'Ancient Tea Horse Road (Chama Gudao)',
    category: 'trade-network',
    periodDisplay: 'Thế kỷ 7 (Nhà Đường) – Thế kỷ 20',
    pioneersOrPowers: 'Các triều đại Đường – Tống – Minh – Thanh, Vương quốc Thổ Phồn (Tây Tạng) & các dân tộc Vân Nam',
    distanceDisplay: '~4.000 km qua các đèo núi cao 4.000–5.000 m',
    colorHex: '#84cc16',
    mapView: { center: [28.0, 98.0], zoom: 5 },
    pathCoordinates: [
      [22.8, 100.97],
      [25.6, 100.27],
      [26.87, 100.23],
      [29.65, 91.17],
      [27.71, 85.32],
    ],
    stops: [
      { name: 'Phổ Nhĩ & Đại Lý (Vân Nam)', role: 'Vùng sản xuất bánh trà lên men ép chặt chịu được hành trình nhiều tháng', lat: 25.6, lng: 100.27 },
      { name: 'Lệ Giang & Shangri-La', role: 'Trạm trung chuyển leo lên cao nguyên Thanh Tạng', lat: 26.87, lng: 100.23 },
      { name: 'Lhasa (Tây Tạng)', role: 'Trung tâm đổi trà lấy chiến mã cao nguyên, len và dược liệu', lat: 29.65, lng: 91.17 },
      { name: 'Kathmandu (Nepal)', role: 'Nhánh kéo dài nối sang Nam Á và Ấn Độ', lat: 27.71, lng: 85.32 },
    ],
    exchangedGoodsAndIdeas: [
      'Trà bánh Phổ Nhĩ, muối, lụa đổi lấy ngựa chiến Tây Tạng, xạ hương, đông trùng hạ thảo và nghệ thuật Phật giáo Mật tông',
    ],
    summary:
      'Mạng lưới đường mòn cheo leo bậc nhất hành tinh vượt qua dãy Hoành Đoạn và Himalaya, nơi người Tạng cần trà để tiêu hóa chế độ ăn nhiều thịt – bơ còn triều đình Trung Nguyên cần chiến mã cao nguyên.',
    historicalImpact:
      'Góp phần duy trì nguồn kỵ binh chiến lược cho các triều đại Tống – Minh và hình thành bản sắc văn hóa giao thoa đặc sắc vùng Tây Nam Trung Quốc – Himalaya.',
  },
  {
    id: 'viking-varangian-trade-routes',
    name: 'Hải Trình Viking Bắc Đại Tây Dương & Tuyến Sông Varangian Đến Constantinople',
    englishName: 'Viking North Atlantic & Varangian River Routes',
    category: 'age-of-discovery',
    periodDisplay: '793 – 1066 (Kỷ nguyên Viking)',
    pioneersOrPowers: 'Người Bắc Âu (Na Uy, Thụy Điển, Đan Mạch), Leif Erikson & Công quốc Rus Kyiv',
    distanceDisplay: '>9.000 km từ Newfoundland (Bắc Mỹ) tới Biển Đen & Biển Caspi',
    colorHex: '#38bdf8',
    mapView: { center: [57.0, 2.0], zoom: 3 },
    pathCoordinates: [
      [51.59, -55.53],
      [64.14, -21.94],
      [60.39, 5.32],
      [59.33, 18.06],
      [58.52, 31.27],
      [50.45, 30.52],
      [41.01, 28.97],
    ],
    stops: [
      { name: 'L\'Anse aux Meadows (Newfoundland, Canada)', role: 'Khu định cư Bắc Âu duy nhất được xác thực tại Bắc Mỹ (~1000 SCN — trước Columbus gần 500 năm!)', lat: 51.59, lng: -55.53 },
      { name: 'Reykjavik (Iceland)', role: 'Trạm trung chuyển vượt Bắc Đại Tây Dương và nơi lập Nghị viện Althing (930)', lat: 64.14, lng: -21.94 },
      { name: 'Novgorod & Kyiv', role: 'Chuỗi thành thị sông nước trên tuyến đường "Từ người Varangian tới người Hy Lạp"', lat: 50.45, lng: 30.52 },
      { name: 'Constantinople (Miklagard)', role: 'Đích đến giao thương tơ lụa, bạc và nơi tuyển Đội Cận vệ Varangian của Hoàng đế Byzantine', lat: 41.01, lng: 28.97 },
    ],
    exchangedGoodsAndIdeas: [
      'Lông thú Bắc Âu, hổ phách Baltic, mật ong và kiếm thép Ulfberht đổi lấy bạc Dirham Ả Rập, lụa và gia vị Byzantine',
      'Kỹ thuật đóng thuyền dài đáy nông (Longship) vượt được cả đại dương lẫn sông nội địa',
    ],
    summary:
      'Vừa là chiến binh vừa là những nhà hàng hải và thương nhân kiệt xuất, người Viking đã giăng mạng lưới từ Bắc Mỹ qua Iceland đến tận Constantinople và Baghdad.',
    historicalImpact:
      'Đặt nền móng hình thành nhà nước Kyiv Rus (tiền thân Nga – Ukraine – Belarus) và thực hiện chuyến vượt Đại Tây Dương đến châu Mỹ đầu tiên của người châu Âu quanh năm 1000.',
  },
  {
    id: 'manila-galleon-transpacific',
    name: 'Tuyến Thuyền Bạc Manila Galleon — Cầu Nối Xuyên Thái Bình Dương Đầu Tiên',
    englishName: 'Manila–Acapulco Galleon Trade (1565 – 1815)',
    category: 'age-of-discovery',
    periodDisplay: '1565 – 1815 (250 năm liên tục)',
    pioneersOrPowers: 'Đế chế Tây Ban Nha, thương nhân Hoa kiều – Đông Nam Á tại Manila & Mexico',
    distanceDisplay: '~14.000 km mỗi chiều băng ngang Thái Bình Dương',
    colorHex: '#a855f7',
    mapView: { center: [22.0, -160.0], zoom: 2 },
    pathCoordinates: [
      [14.59, 120.98],
      [35.0, 155.0],
      [36.5, -122.0],
      [16.85, -99.82],
    ],
    stops: [
      { name: 'Manila (Philippines)', role: 'Đầu mối tập kết tơ lụa, gốm sứ Minh – Thanh, gia vị Đông Nam Á', lat: 14.59, lng: 120.98 },
      { name: 'Bờ biển California', role: 'Điểm nhận dạng đất liền sau 4–6 tháng vượt Bắc Thái Bình Dương theo hải lưu Kuroshio', lat: 36.5, lng: -122.0 },
      { name: 'Acapulco (Mexico)', role: 'Cảng tiếp nhận hàng Á Đông và xuất hàng triệu đồng bạc Peso Potosí sang châu Á', lat: 16.85, lng: -99.82 },
    ],
    exchangedGoodsAndIdeas: [
      'Bạc ròng châu Mỹ (đồng 8 Real / Peso Tây Ban Nha) đổi lấy tơ lụa, sứ xanh trắng, sơn mài và gia vị châu Á',
      'Cây trồng châu Mỹ (khoai lang, ngô, ớt, cà chua, thuốc lá) du nhập mạnh vào Đông Á và Việt Nam',
    ],
    summary:
      'Khởi đầu từ hải trình tìm ra luồng gió mậu dịch hồi hương (Tornaviaje) năm 1565 của Andrés de Urdaneta, tuyến Manila Galleon lần đầu tiên khép kín vòng tròn thương mại giữa cả bốn châu lục Á – Mỹ – Âu – Phi.',
    historicalImpact:
      'Được nhiều sử gia kinh tế xem là thời điểm ra đời thực sự của nền kinh tế toàn cầu hóa và chuẩn tiền tệ bạc quốc tế đầu tiên.',
  },
  {
    id: 'ibn-battuta-30-year-odyssey',
    name: 'Hành Trình 117.000 km Trong 29 Năm Của Nhà Lữ Hành Ibn Battuta',
    englishName: 'Travels of Ibn Battuta (Rihla • 1325 – 1354)',
    category: 'trade-network',
    periodDisplay: '1325 – 1354 (Gấp 3 lần quãng đường Marco Polo!)',
    pioneersOrPowers: 'Học giả – Thẩm phán người Maroc Ibn Battuta (1304 – 1369)',
    distanceDisplay: '~117.000 km đi qua hơn 40 quốc gia hiện đại',
    colorHex: '#10b981',
    mapView: { center: [24.0, 52.0], zoom: 3 },
    pathCoordinates: [
      [35.76, -5.8],
      [30.04, 31.23],
      [21.42, 39.82],
      [33.31, 44.36],
      [28.61, 77.2],
      [4.17, 73.51],
      [24.87, 118.67],
    ],
    stops: [
      { name: 'Tangier (Maroc)', role: 'Điểm khởi hành năm 1325 khi Ibn Battuta mới 21 tuổi', lat: 35.76, lng: -5.8 },
      { name: 'Cairo & Mecca', role: 'Hành hương và ghi chép đời sống Đế chế Mamluk', lat: 21.42, lng: 39.82 },
      { name: 'Delhi (Ấn Độ)', role: 'Làm Quan tòa tối cao (Qadi) suốt 7 năm dưới triều Vương quốc Hồi giáo Delhi', lat: 28.61, lng: 77.2 },
      { name: 'Tuyền Châu (Trung Quốc)', role: 'Cảng biển sầm uất nhất thế kỷ 14 nơi ông mô tả tiền giấy và tàu buồm khổng lồ nhà Nguyên', lat: 24.87, lng: 118.67 },
    ],
    exchangedGoodsAndIdeas: [
      'Tác phẩm du ký "Rihla" — tư liệu sống động vô giá về địa lý, pháp luật, ẩm thực và thương mại thế kỷ 14 từ Tây Phi tới Trung Hoa',
    ],
    summary:
      'Suốt 29 năm ròng rã qua Bắc Phi, Đông Phi, Trung Đông, Nga, Ấn Độ, Maldives, Đông Nam Á và Trung Quốc, Ibn Battuta đã lập kỷ lục du hành tiền hiện đại lớn nhất lịch sử.',
    historicalImpact:
      'Cho thấy sự liên kết đáng kinh ngạc của thế giới Á – Âu – Phi thế kỷ 14 nhờ mạng lưới thương cảng, bưu trạm và ngôn ngữ chung Ả Rập – Ba Tư.',
  },
  {
    id: 'polar-exploration-amundsen-scott-1911',
    name: 'Cuộc Đua Chinh Phục Cực Nam (Amundsen vs Scott) — Chương Cuối Kỷ Nguyên Thám Hiểm Địa Cầu',
    englishName: 'Heroic Age of Antarctic Exploration (1911 – 1912)',
    category: 'age-of-discovery',
    periodDisplay: '14/12/1911 (Roald Amundsen) & 17/01/1912 (Robert Falcon Scott)',
    pioneersOrPowers: 'Đoàn thám hiểm Na Uy (Roald Amundsen) & Đoàn thám hiểm Anh Quốc (Robert Falcon Scott)',
    distanceDisplay: '~2.900 km khứ hồi băng qua thềm băng Ross và cao nguyên Nam Cực cao >2.800 m',
    colorHex: '#06b6d4',
    mapView: { center: [-82.0, 180.0], zoom: 3 },
    pathCoordinates: [
      [-78.5, -164.0],
      [-85.0, -165.0],
      [-90.0, 0.0],
    ],
    stops: [
      { name: 'Vịnh Cá Voi (Bay of Whales)', role: 'Căn cứ Framheim của Amundsen — gần Cực Nam hơn căn cứ Anh 96 km', lat: -78.5, lng: -164.0 },
      { name: 'Sông băng Axel Heiberg', role: 'Con đường dốc đứng mới khám phá dẫn lên Cao nguyên Nam Cực', lat: -85.3, lng: -163.0 },
      { name: 'Địa Cực Nam (90° Nam)', role: 'Đoàn Na Uy cắm cờ ngày 14/12/1911 và trở về an toàn trọn vẹn; đoàn Scott tới sau 34 ngày và hy sinh trên đường về', lat: -90.0, lng: 0.0 },
    ],
    exchangedGoodsAndIdeas: [
      'Kinh nghiệm sinh tồn cực địa học từ người Inuit (quần áo lông thú, chó kéo xe, ván trượt tuyết)',
      'Đặt nền móng cho Hiệp ước Nam Cực 1959 biến cả lục địa thành khu bảo tồn khoa học hòa bình chung của nhân loại',
    ],
    summary:
      'Cuộc chạy đua sinh tử giữa cái lạnh -50°C tới điểm tận cùng chưa từng có dấu chân người trên Trái Đất, đối lập giữa cách chuẩn bị khoa học linh hoạt của Amundsen và tinh thần quả cảm bi tráng của Scott.',
    historicalImpact:
      'Khép lại Kỷ nguyên Thám hiểm bề mặt địa cầu và mở đường cho khoa học khí hậu lõi băng Nam Cực thế kỷ 20–21.',
  },
];

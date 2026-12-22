export type TreatyCategory =
  | 'ancient-medieval'
  | 'colonial-partition'
  | 'world-order'
  | 'vietnam-independence'
  | 'contemporary-governance';

export interface TreatyGeopoliticalPoint {
  name: string;
  role: string;
  lat: number;
  lng: number;
}

export interface TreatyDemarcationLine {
  label: string;
  colorHex: string;
  coordinates: [number, number][];
}

export interface HistoricalTreatyRecord {
  id: string;
  name: string;
  englishOrOriginalName: string;
  category: TreatyCategory;
  signedDateDisplay: string;
  yearNumeric: number;
  signingLocation: {
    name: string;
    lat: number;
    lng: number;
  };
  mapView: {
    center: [number, number];
    zoom: number;
  };
  colorHex: string;
  signatories: string[];
  signatoryCountryIsos: string[];
  relatedWarId?: string;
  historicalContext: string;
  keyClauses: string[];
  territorialAndGeopoliticalShift: string;
  longTermConsequences: string;
  affectedPoints: TreatyGeopoliticalPoint[];
  demarcationLines?: TreatyDemarcationLine[];
}

export const TREATY_CATEGORY_META: Record<
  TreatyCategory,
  { label: string; badgeClass: string }
> = {
  'ancient-medieval': {
    label: 'Hòa ước Cổ – Trung đại',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  'colonial-partition': {
    label: 'Phân chia Lãnh thổ & Cận đại',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
  },
  'world-order': {
    label: 'Kiến tạo Trật tự Thế giới',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  'vietnam-independence': {
    label: 'Ngoại giao & Độc lập Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  'contemporary-governance': {
    label: 'Liên kết & Quản trị Toàn cầu 2026',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
};

export const HISTORICAL_TREATIES: HistoricalTreatyRecord[] = [
  {
    id: 'treaty-of-kadesh-1259bc',
    name: 'Hòa Ước Vĩnh Cửu Ai Cập – Hittite (Hiệp Ước Kadesh)',
    englishOrOriginalName: 'Egyptian–Hittite Peace Treaty (Eternal Silver Treaty)',
    category: 'ancient-medieval',
    signedDateDisplay: '~1259 TCN (15 năm sau Đại chiến chiến xa Kadesh)',
    yearNumeric: -1259,
    signingLocation: {
      name: 'Pi-Ramesses (Châu thổ sông Nile) & Hattusa (Tiểu Á)',
      lat: 30.8,
      lng: 31.83,
    },
    mapView: { center: [34.5, 34.5], zoom: 5 },
    colorHex: '#f59e0b',
    signatories: [
      'Pharaoh Ramesses II (Tân Vương quốc Ai Cập)',
      'Đại Vương Hattusili III (Đế chế Hittite)',
    ],
    signatoryCountryIsos: ['EGY', 'TUR', 'SYR'],
    relatedWarId: 'egyptian-hittite-kadesh',
    historicalContext:
      'Sau hơn hai thế kỷ tranh giành vùng Levant đẫm máu (đỉnh điểm là trận chiến 5.000 chiến xa tại Kadesh năm 1274 TCN bất phân thắng bại) và trước sự trỗi dậy đe dọa của Đế chế Assyria ở phía Đông, hai siêu cường Thời Đồ Đồng quyết định thiết lập hòa bình toàn diện.',
    keyClauses: [
      'Tuyên bố chấm dứt vĩnh viễn thù địch giữa Ai Cập và Hittite ("Hòa bình và tình anh em tốt đẹp mãi mãi").',
      'Hiệp ước phòng thủ chung: nếu một bên bị ngoại bang tấn công hoặc có phản loạn nội bộ, bên kia phải gửi quân và chiến xa chi viện.',
      'Điều khoản dẫn độ tội phạm chính trị và tị nạn sớm nhất lịch sử nhưng cam kết không được chặt chân tay hay giết hại gia quyến người bị dẫn độ.',
    ],
    territorialAndGeopoliticalShift:
      'Phân định ổn định vùng đệm Syria – Canaan: Hittite giữ Kadesh và Amurru ở phía Bắc, Ai Cập giữ các thương cảng Phoenicia phía Nam và Canaan.',
    longTermConsequences:
      'Hiệp ước hòa bình quốc tế song phương cổ nhất thế giới còn lưu giữ được cả hai văn bản đối chiếu (bản đất sét chữ hình nêm tại Hattusa và bản khắc đá chữ tượng hình tại đền Karnak); bản sao bằng đồng hiện được treo trang trọng tại lối vào Hội đồng Bảo an Liên Hợp Quốc!',
    affectedPoints: [
      { name: 'Thành Kadesh (Orontes, Syria)', role: 'Vùng ranh giới chiến lược được phân định hòa bình', lat: 34.558, lng: 36.519 },
      { name: 'Kinh đô Hattusa (Thổ Nhĩ Kỳ)', role: 'Nơi phát hiện bản hiệp ước đất sét chữ hình nêm', lat: 40.019, lng: 34.615 },
      { name: 'Đền Karnak – Thebes (Ai Cập)', role: 'Bức tường khắc toàn văn hiệp ước chữ tượng hình', lat: 25.718, lng: 32.657 },
    ],
    demarcationLines: [
      {
        label: 'Giới tuyến ảnh hưởng Ai Cập – Hittite tại Nam Syria',
        colorHex: '#f59e0b',
        coordinates: [
          [34.45, 35.8],
          [34.56, 36.52],
          [34.5, 37.6],
        ],
      },
    ],
  },
  {
    id: 'treaty-of-verdun-843',
    name: 'Hiệp Ước Verdun — Phân Chia Đế Chế Carolingian',
    englishOrOriginalName: 'Treaty of Verdun (843 AD)',
    category: 'ancient-medieval',
    signedDateDisplay: 'Tháng 08/843 SCN',
    yearNumeric: 843,
    signingLocation: { name: 'Verdun-sur-Meuse (Đông Bắc Pháp)', lat: 49.159, lng: 5.384 },
    mapView: { center: [48.2, 6.8], zoom: 5 },
    colorHex: '#eab308',
    signatories: [
      'Charles Hói (Tây Francia)',
      'Louis Người Đức (Đông Francia)',
      'Hoàng đế Lothair I (Trung Francia)',
    ],
    signatoryCountryIsos: ['FRA', 'DEU', 'ITA', 'BEL', 'NLD'],
    historicalContext:
      'Sau khi Hoàng đế Charlemagne và con trai Louis Mộ Đạo băng hà, ba người cháu nội của Charlemagne lao vào cuộc nội chiến huynh đệ tương tàn (trận Fontenoy 841) rồi ngồi lại chia ba đế quốc Frank.',
    keyClauses: [
      'Charles Hói nhận Tây Francia (phôi thai trực tiếp của Vương quốc Pháp hiện đại).',
      'Louis Người Đức nhận Đông Francia phía đông sông Rhine (phôi thai của nước Đức và Đế quốc La Mã Thần thánh).',
      'Anh cả Lothair I giữ danh hiệu Hoàng đế cùng dải đất hẹp Trung Francia kéo dài từ Hà Lan – Lorraine – Alsace – Thụy Sĩ xuống Bắc Ý.',
    ],
    territorialAndGeopoliticalShift:
      'Xóa bỏ vĩnh viễn sự thống nhất Tây Âu thời hậu La Mã, vạch ra cấu trúc bản đồ ngôn ngữ – dân tộc Pháp và Đức nhưng biến dải đất kẹp giữa (Alsace-Lorraine, Vùng Đất Thấp) thành lò lửa tranh chấp suốt 1.100 năm cho tận Thế chiến II!',
    longTermConsequences:
      'Đặt nền móng hình thành các quốc gia dân tộc Tây Âu hiện đại và giải thích đường biên giới văn hóa Pháp ngữ – Đức ngữ kéo dài đến thế kỷ 21.',
    affectedPoints: [
      { name: 'Paris (Tây Francia)', role: 'Trung tâm lãnh thổ Charles Hói -> Vương quốc Pháp', lat: 48.856, lng: 2.352 },
      { name: 'Aachen (Trung Francia)', role: 'Hoàng đô cũ của Charlemagne nằm ở dải đất giữa Lotharingia', lat: 50.775, lng: 6.083 },
      { name: 'Regensburg / Frankfurt (Đông Francia)', role: 'Trung tâm lãnh thổ Louis Người Đức -> Nước Đức', lat: 50.11, lng: 8.682 },
    ],
    demarcationLines: [
      {
        label: 'Biên giới Tây – Trung Francia (Sông Scheldt – Meuse – Rhône)',
        colorHex: '#38bdf8',
        coordinates: [[51.3, 3.7], [49.16, 5.38], [46.5, 4.85], [43.5, 4.8]],
      },
      {
        label: 'Biên giới Trung – Đông Francia (Dọc sông Rhine – Alps)',
        colorHex: '#f43f5e',
        coordinates: [[53.4, 7.2], [50.9, 6.95], [47.55, 7.59], [45.8, 9.0]],
      },
    ],
  },
  {
    id: 'dong-quan-oath-1427',
    name: 'Hội Thề Đông Quan — Hòa Giải & Rút Quân Kết Thúc Khởi Nghĩa Lam Sơn',
    englishOrOriginalName: 'Hội thề Đông Quan (Đông Bộ Đầu, Thăng Long — 10/12/1427)',
    category: 'vietnam-independence',
    signedDateDisplay: '10/12/1427 (Ngày 22 tháng 11 năm Đinh Mùi)',
    yearNumeric: 1427,
    signingLocation: { name: 'Phía Nam Thành Đông Quan (Hà Nội)', lat: 21.028, lng: 105.854 },
    mapView: { center: [21.3, 106.1], zoom: 7 },
    colorHex: '#ef4444',
    signatories: [
      'Bình Định Vương Lê Lợi & Hàn lâm Thừa chỉ Nguyễn Trãi (Nghĩa quân Lam Sơn – Đại Việt)',
      'Tổng binh Thành Sơn Hầu Vương Thông (Quân viễn chinh Nhà Minh)',
    ],
    signatoryCountryIsos: ['VNM', 'CHN'],
    relatedWarId: 'lam-son-uprising',
    historicalContext:
      'Sau khi hai đạo viện binh 15 vạn quân Minh của Liễu Thăng và Mộc Thạnh bị tiêu diệt hoàn toàn tại Chi Lăng – Xương Giang (10–11/1427), 10 vạn quân của Tổng binh Vương Thông bị vây khốn tuyệt vọng trong thành Đông Quan. Thay vì tàn sát công thành, Lê Lợi và Nguyễn Trãi chọn mở lối thoát nhân đạo.',
    keyClauses: [
      'Toàn bộ quân đồn trú nhà Minh tại Đông Quan và các thành Tây Đô, Cổ Lộng, Chí Linh hạ vũ khí rút toàn bộ về nước trước cuối tháng Chạp năm Đinh Mùi.',
      'Phía Đại Việt không sát hại một hàng binh nào, còn cấp phát 500 chiếc thuyền chiến cho thủy quân và hàng nghìn ngựa, lương thảo cho bộ binh Minh về tới biên giới an toàn.',
      'Hai bên thiết lập lại quan hệ bang giao hòa hiếu để "tắt muôn đời chiến tranh, mở nền thái bình vạn thuở".',
    ],
    territorialAndGeopoliticalShift:
      'Chấm dứt hoàn toàn 20 năm nhà Minh đặt Quận Giao Chỉ (1407–1427), khôi phục trọn vẹn chủ quyền độc lập của nước Đại Việt từ Lạng Sơn tới Thuận Hóa.',
    longTermConsequences:
      'Đỉnh cao truyền thống ngoại giao nhân văn quân sự Việt Nam ("Đem đại nghĩa để thắng hung tàn, lấy chí nhân để thay cường bạo"), mở đường cho Nguyễn Trãi tuyên đọc Bình Ngô Đại Cáo mùa xuân 1428 và giữ yên biên cương phía Bắc suốt hơn 360 năm!',
    affectedPoints: [
      { name: 'Thành Đông Quan (Thăng Long – Hà Nội)', role: 'Đàn thề bên bờ sông Hồng giữa Lê Lợi và Vương Thông', lat: 21.035, lng: 105.849 },
      { name: 'Ải Chi Lăng – Xương Giang (Lạng Sơn – Bắc Giang)', role: 'Chiến trường đập tan viện binh Liễu Thăng buộc Vương Thông xin hòa', lat: 21.65, lng: 106.56 },
    ],
  },
  {
    id: 'treaty-of-tordesillas-1494',
    name: 'Hiệp Ước Tordesillas — Đường Kinh Tuyến Chia Đôi Tân Thế Giới',
    englishOrOriginalName: 'Treaty of Tordesillas (Tratado de Tordesillas)',
    category: 'colonial-partition',
    signedDateDisplay: '07/06/1494 (Bổ sung bởi Hiệp ước Zaragoza 1529 ở nửa kia địa cầu)',
    yearNumeric: 1494,
    signingLocation: { name: 'Tordesillas (Castilla, Tây Ban Nha)', lat: 41.501, lng: -5.0 },
    mapView: { center: [5.0, -35.0], zoom: 3 },
    colorHex: '#a855f7',
    signatories: [
      'Quốc vương Fernando II & Nữ vương Isabel I (Tây Ban Nha)',
      'Quốc vương João II (Bồ Đào Nha)',
    ],
    signatoryCountryIsos: ['ESP', 'PRT', 'BRA'],
    historicalContext:
      'Ngay sau khi Columbus tìm ra châu Mỹ (1492), hai siêu cường hàng hải Iberia đứng bên bờ vực chiến tranh tranh giành quyền sở hữu các vùng đất mới phát hiện trên đại dương.',
    keyClauses: [
      'Vạch một đường kinh tuyến Bắc – Nam từ Bắc Cực tới Nam Cực nằm cách quần đảo Cabo Verde 370 dặm hải lý về phía Tây (tương đương kinh tuyến ~46°37\' Tây).',
      'Mọi vùng đất mới phát hiện ở phía TÂY đường phân giới thuộc chủ quyền Vương quyền Tây Ban Nha.',
      'Mọi vùng đất và tuyến hàng hải ở phía ĐÔNG đường phân giới (gồm bờ biển châu Phi, Ấn Độ Dương và phần mũi nhô Đông Nam Mỹ) thuộc Vương quyền Bồ Đào Nha.',
    ],
    territorialAndGeopoliticalShift:
      'Vì đường kinh tuyến 46°37\' Tây cắt ngang qua phần nhô ra phía Đông của lục địa Nam Mỹ nên năm 1500 Pedro Álvares Cabral nhân danh Bồ Đào Nha tuyên bố chủ quyền vùng đất BRASIL!',
    longTermConsequences:
      'Giải thích trực tiếp bản đồ ngôn ngữ thế giới hiện đại: vì sao Brasil (hơn 215 triệu dân) nói tiếng Bồ Đào Nha trong khi hầu hết các quốc gia Mỹ Latinh còn lại nói tiếng Tây Ban Nha; đồng thời thúc đẩy chuyến đi vòng quanh Trái Đất của Magellan (1519) để tìm đường phía Tây tới quần đảo Gia vị.',
    affectedPoints: [
      { name: 'Tordesillas (Tây Ban Nha)', role: 'Thị trấn ký kết hiệp ước phân chia đại dương', lat: 41.501, lng: -5.0 },
      { name: 'Bờ biển Đông Bắc Brasil (Bahia / Recife)', role: 'Phần lãnh thổ Nam Mỹ nằm về phía Đông kinh tuyến nên thuộc Bồ Đào Nha', lat: -12.97, lng: -38.5 },
      { name: 'Quần đảo Cabo Verde', role: 'Mốc gốc đo 370 hải lý về phía Tây', lat: 15.12, lng: -23.6 },
    ],
    demarcationLines: [
      {
        label: 'Kinh tuyến Tordesillas 1494 (~46°37\' Tây — Tây Ban Nha ở bên trái, Bồ Đào Nha ở bên phải)',
        colorHex: '#c084fc',
        coordinates: [
          [60.0, -46.62],
          [20.0, -46.62],
          [0.0, -46.62],
          [-24.0, -46.62],
          [-55.0, -46.62],
        ],
      },
    ],
  },
  {
    id: 'peace-of-westphalia-1648',
    name: 'Hòa Ước Westphalia — Khai Sinh Chủ Quyền Quốc Gia Hiện Đại',
    englishOrOriginalName: 'Peace of Westphalia (Hiệp ước Münster & Osnabrück)',
    category: 'world-order',
    signedDateDisplay: '24/10/1648',
    yearNumeric: 1648,
    signingLocation: { name: 'Münster & Osnabrück (Vùng Westphalia, Đức)', lat: 51.96, lng: 7.626 },
    mapView: { center: [49.8, 9.5], zoom: 5 },
    colorHex: '#0ea5e9',
    signatories: [
      'Hoàng đế Ferdinand III (Đế quốc La Mã Thần thánh – Habsburg)',
      'Vương quốc Pháp (Louis XIV / Mazarin) & Vương quốc Thụy Điển',
      'Cộng hòa Hà Lan, Liên bang Thụy Sĩ & hơn 100 bang quốc châu Âu',
    ],
    signatoryCountryIsos: ['DEU', 'FRA', 'SWE', 'NLD', 'CHE', 'AUT', 'ESP'],
    relatedWarId: 'thirty-years-war',
    historicalContext:
      'Khép lại cuộc Chiến tranh Ba Mươi Năm (1618–1648) và Chiến tranh Tám Mươi Năm tàn khốc khiến ~8 triệu người châu Âu thiệt mạng và 1/3 dân số vùng Đức bị xóa sổ vì chiến sự, nạn đói và dịch bệnh.',
    keyClauses: [
      'Công nhận nền độc lập có chủ quyền hoàn toàn của Cộng hòa Liên hiệp Hà Lan (khỏi Tây Ban Nha) và Liên bang Thụy Sĩ (khỏi Đế quốc La Mã Thần thánh).',
      'Xác lập bình đẳng pháp lý cho ba hệ phái Kitô giáo (Công giáo, Tin Lành Luther và Tin Lành Calvin) và quyền tự quyết tôn giáo của từng lãnh thổ.',
      'Thiết lập nguyên tắc nền tảng: mỗi quốc gia có chủ quyền tối cao trong lãnh thổ của mình và các nước ngoài không được lấy cớ tôn giáo can thiệp nội bộ.',
    ],
    territorialAndGeopoliticalShift:
      'Pháp nhận vùng Alsace; Thụy Điển kiểm soát bờ biển Baltic (Tây Pomerania); quyền lực bá chủ châu Âu của dòng họ Habsburg sụp đổ.',
    longTermConsequences:
      'Khai sinh "Trật tự Quốc tế Westphalia" — viên gạch nền tảng của toàn bộ Luật pháp Quốc tế, Ngoại giao thường trực và Hiến chương Liên Hợp Quốc cho đến tận thế kỷ 21!',
    affectedPoints: [
      { name: 'Tòa thị chính Münster (Đức)', role: 'Phòng Hòa bình ký hiệp ước Pháp – Đế quốc & Tây Ban Nha – Hà Lan', lat: 51.962, lng: 7.628 },
      { name: 'Osnabrück (Đức)', role: 'Nơi ký hiệp ước nhánh Tin Lành Thụy Điển – Đế quốc', lat: 52.279, lng: 8.047 },
      { name: 'Amsterdam (Cộng hòa Hà Lan)', role: 'Chính thức được quốc tế công nhận độc lập chủ quyền', lat: 52.367, lng: 4.904 },
    ],
  },
  {
    id: 'treaty-of-nerchinsk-1689',
    name: 'Hiệp Ước Nerchinsk (Ni Bố Sở) — Phân Định Biên Giới Nga – Thanh',
    englishOrOriginalName: 'Treaty of Nerchinsk (Нерчинский договор / 尼布楚條約)',
    category: 'colonial-partition',
    signedDateDisplay: '27/08/1689 (Văn bản chuẩn bằng tiếng Latinh, Nga và Mãn Châu)',
    yearNumeric: 1689,
    signingLocation: { name: 'Pháo đài Nerchinsk (Đông Siberia, Nga)', lat: 51.983, lng: 116.583 },
    mapView: { center: [52.5, 125.0], zoom: 4 },
    colorHex: '#f97316',
    signatories: [
      'Đại thần Sách Ngạch Đồ đại diện Hoàng đế Khang Hy (Nhà Đại Thanh)',
      'Bá tước Fyodor Golovin đại diện Sa hoàng Peter Đại đế & Ivan V (Nước Nga Sa hoàng)',
    ],
    signatoryCountryIsos: ['RUS', 'CHN'],
    historicalContext:
      'Sau khi các toán thám hiểm Cossack Nga mở rộng xuyên Siberia tới lưu vực sông Amur (Hắc Long Giang) dựng pháo đài Albazin đụng độ quân Bát Kỳ Mãn Thanh của Hoàng đế Khang Hy (1685–1686).',
    keyClauses: [
      'Lấy dãy núi Ngoại Hưng An (Stanovoy) và sông Argun làm đường biên giới tự nhiên ổn định giữa Đế quốc Nga và Đại Thanh.',
      'Nga rút bỏ pháo đài Albazin đổi lấy quyền thông thương buôn bán lông thú, trà và hàng hóa chính thức vào Bắc Kinh.',
      'Các giáo sĩ Dòng Tên châu Âu (Gerbillon và Pereira) làm phiên dịch viên soạn thảo bản gốc bằng tiếng Latinh làm chuẩn pháp lý cho hai đế chế!',
    ],
    territorialAndGeopoliticalShift:
      'Giữ toàn bộ lưu vực sông Amur và vùng Ngoại Mãn Châu (Vladivostok ngày nay) thuộc Nhà Thanh suốt 170 năm (trước khi Nga thu lại qua Hiệp ước Ái Hồn 1858 & Bắc Kinh 1860).',
    longTermConsequences:
      'Hiệp ước bình đẳng đầu tiên giữa Trung Hoa với một cường quốc châu Âu, giúp Khang Hy rảnh tay ở phương Bắc để tập trung đánh bại Hãn quốc Chuẩn Cát Nhĩ ở Tân Cương – Mông Cổ.',
    affectedPoints: [
      { name: 'Nerchinsk (Ni Bố Sở)', role: 'Địa điểm hội đàm biên giới Nga – Thanh', lat: 51.983, lng: 116.583 },
      { name: 'Pháo đài Albazin (Nhã Khắc Tát)', role: 'Tiền đồn sông Amur được tháo dỡ theo hòa ước', lat: 53.38, lng: 124.08 },
    ],
    demarcationLines: [
      {
        label: 'Đường biên giới Nerchinsk 1689 (Sông Argun – Dãy Stanovoy ra biển Okhotsk)',
        colorHex: '#fb923c',
        coordinates: [[49.5, 117.5], [53.3, 121.5], [55.8, 130.0], [54.7, 135.5]],
      },
    ],
  },
  {
    id: 'treaty-of-paris-1783',
    name: 'Hiệp Ước Paris (1783) — Công Nhận Độc Lập Hợp Chúng Quốc Hoa Kỳ',
    englishOrOriginalName: 'Treaty of Paris (03/09/1783)',
    category: 'colonial-partition',
    signedDateDisplay: '03/09/1783',
    yearNumeric: 1783,
    signingLocation: { name: 'Khách sạn York, Phố Jacob, Paris (Pháp)', lat: 48.855, lng: 2.334 },
    mapView: { center: [37.5, -80.0], zoom: 4 },
    colorHex: '#3b82f6',
    signatories: [
      'Benjamin Franklin, John Adams & John Jay (Hợp chúng quốc Hoa Kỳ)',
      'David Hartley đại diện Vua George III (Vương quốc Anh)',
    ],
    signatoryCountryIsos: ['USA', 'GBR', 'FRA', 'ESP', 'CAN'],
    relatedWarId: 'american-revolutionary-war',
    historicalContext:
      'Hai năm sau khi liên quân Mỹ – Pháp của Đại tướng George Washington và Bá tước Rochambeau buộc Tướng Anh Cornwallis đầu hàng tại Yorktown (10/1781), Chính phủ Anh chấp nhận đàm phán hòa bình.',
    keyClauses: [
      'Điều 1: Vương miện Anh chính thức công nhận 13 bang Hợp chúng quốc Hoa Kỳ là các quốc gia tự do, có chủ quyền và độc lập hoàn toàn.',
      'Nhượng cho Hoa Kỳ toàn bộ vùng lãnh thổ rộng lớn từ dãy núi Appalachian kéo dài tới bờ Đông sông Mississippi và từ Ngũ Đại Hồ xuống phía bắc Florida (gấp đôi diện tích 13 thuộc địa ban đầu!).',
      'Bảo đảm quyền đánh bắt cá của ngư dân Mỹ tại vùng biển Newfoundland và tự do hàng hải trên sông Mississippi.',
    ],
    territorialAndGeopoliticalShift:
      'Khai sinh nền cộng hòa lập hiến độc lập đầu tiên ở Tây Bán cầu thoát khỏi ách thực dân châu Âu, trong khi Anh giữ lại Canada ở phía Bắc Ngũ Đại Hồ.',
    longTermConsequences:
      'Tạo bàn đạp lãnh thổ để Hoa Kỳ mở rộng sang Thái Bình Dương thế kỷ 19, đồng thời truyền cảm hứng trực tiếp cho Cách mạng Pháp (1789) và phong trào độc lập Mỹ Latinh của Simón Bolívar.',
    affectedPoints: [
      { name: 'Paris (Pháp)', role: 'Nơi Benjamin Franklin, John Adams, John Jay đặt bút ký', lat: 48.855, lng: 2.334 },
      { name: 'Yorktown (Virginia, Mỹ)', role: 'Chiến thắng quyết định dẫn đến bàn đàm phán', lat: 37.238, lng: -76.509 },
      { name: 'Sông Mississippi', role: 'Biên giới phía Tây mới rộng gấp đôi của Hoa Kỳ năm 1783', lat: 38.627, lng: -90.199 },
    ],
  },
  {
    id: 'congress-of-vienna-1815',
    name: 'Định Ước Đại Hội Viên — Kiến Tạo Cân Bằng Quyền Lực Châu Âu Hậu Napoleon',
    englishOrOriginalName: 'Final Act of the Congress of Vienna (1815)',
    category: 'world-order',
    signedDateDisplay: '09/06/1815 (9 ngày trước trận quyết chiến cuối cùng tại Waterloo)',
    yearNumeric: 1815,
    signingLocation: { name: 'Cung điện Hofburg, Viên (Đế quốc Áo)', lat: 48.206, lng: 16.365 },
    mapView: { center: [49.5, 11.5], zoom: 4 },
    colorHex: '#6366f1',
    signatories: [
      'Thủ tướng Hoàng thân Metternich (Áo), Tử tước Castlereagh (Anh)',
      'Sa hoàng Alexander I (Nga), Hoàng thân Hardenberg (Phổ) & Ngoại trưởng Talleyrand (Pháp)',
    ],
    signatoryCountryIsos: ['AUT', 'GBR', 'RUS', 'DEU', 'FRA', 'CHE'],
    relatedWarId: 'napoleonic-wars',
    historicalContext:
      'Sau 23 năm Chiến tranh Cách mạng Pháp và Chiến tranh Napoleon đảo lộn toàn bộ biên giới lục địa, hơn 200 phái đoàn hoàng gia tụ họp tại Viên dưới sự chủ trì của Metternich để vẽ lại bản đồ châu Âu.',
    keyClauses: [
      'Đưa nước Pháp trở về biên giới năm 1792 nhưng không trả thù cực đoan (nhờ tài ngoại giao của Talleyrand), đồng thời dựng vành đai quốc gia đệm quanh Pháp (hợp nhất Bỉ – Hà Lan, trao vùng sông Rhine cho Phổ).',
      'Thành lập Bang liên Đức gồm 39 bang (thay thế hơn 300 tiểu bang cũ); Nga kiểm soát phần lớn Vương quốc Ba Lan; Anh giữ các căn cứ hải quân chiến lược toàn cầu (Mũi Hảo Vọng, Malta, Ceylon).',
      'Công nhận quy chế TRUNG LẬP VĨNH VIỄN của Liên bang Thụy Sĩ và ra tuyên bố quốc tế đầu tiên lên án buôn bán nô lệ xuyên đại dương.',
    ],
    territorialAndGeopoliticalShift:
      'Thiết lập cơ chế "Hòa hợp Châu Âu" (Concert of Europe) dựa trên thế cân bằng quyền lực Ngũ Cường (Anh – Nga – Áo – Phổ – Pháp).',
    longTermConsequences:
      'Ngăn chặn được một cuộc đại chiến toàn châu Âu suốt đúng 99 năm (từ 1815 cho tới khi Thế chiến I nổ ra tháng 08/1914)!',
    affectedPoints: [
      { name: 'Thủ đô Viên (Áo)', role: 'Trung tâm hội nghị ngoại giao lớn nhất thế kỷ 19', lat: 48.208, lng: 16.373 },
      { name: 'Bern / Genève (Thụy Sĩ)', role: 'Được bảo đảm quy chế trung lập vĩnh viễn tới tận năm 2026', lat: 46.948, lng: 7.447 },
      { name: 'Waterloo (Bỉ)', role: 'Nơi Napoleon thất bại ngày 18/06/1815 củng cố vĩnh viễn định ước Viên', lat: 50.68, lng: 4.412 },
    ],
  },
  {
    id: 'treaty-of-nanjing-1842',
    name: 'Hiệp Ước Nam Kinh — Mở Đầu Thời Kỳ Hiệp Ước Bất Bình Đẳng Ở Đông Á',
    englishOrOriginalName: 'Treaty of Nanking (南京條約)',
    category: 'colonial-partition',
    signedDateDisplay: '29/08/1842',
    yearNumeric: 1842,
    signingLocation: { name: 'Trên chiến hạm Anh HMS Cornwallis đậu tại sông Dương Tử, Nam Kinh', lat: 32.09, lng: 118.73 },
    mapView: { center: [26.5, 117.5], zoom: 5 },
    colorHex: '#e11d48',
    signatories: [
      'Henry Pottinger đại diện Nữ hoàng Victoria (Đế quốc Anh)',
      'Kỳ Anh & Y Lý Bố đại diện Hoàng đế Đạo Quang (Nhà Đại Thanh)',
    ],
    signatoryCountryIsos: ['CHN', 'GBR', 'HKG'],
    relatedWarId: 'first-opium-war',
    historicalContext:
      'Sau khi hạm đội tàu hơi nước và pháo binh Hải quân Hoàng gia Anh đánh tan thủy quân buồm gỗ nhà Thanh, cắt đứt Đại Vận Hà ở Trấn Giang và chĩa pháo vào thành Nam Kinh trong Chiến tranh Nha phiến lần thứ Nhất (1839–1842).',
    keyClauses: [
      'Nhà Thanh buộc phải nhượng đứt đảo HỒNG KÔNG (Hong Kong Island) cho Vương quốc Anh (đến 01/07/1997 mới trao trả).',
      'Bãi bỏ độc quyền thương mại Quảng Châu, mở toang 5 thương cảng hiệp ước cho thương nhân Anh tự do cư trú: Quảng Châu, Hạ Môn, Phúc Châu, Ninh Ba và THƯỢNG HẢI.',
      'Bồi thường chiến phí 21 triệu đồng bạc và mất quyền tự chủ ấn định mức thuế quan xuất nhập khẩu.',
    ],
    territorialAndGeopoliticalShift:
      'Biến Thượng Hải và Hồng Kông từ những bến thuyền nhỏ thành hai siêu đô thị tài chính – hàng hải quốc tế lớn bậc nhất châu Á.',
    longTermConsequences:
      'Chấm dứt hệ thống triều cống "Thiên triều" hàng nghìn năm của Trung Hoa, mở đầu "Thế kỷ Ô nhục" (1842–1949) đồng thời gióng hồi chuông cảnh tỉnh giúp Nhật Bản kịp thời tiến hành Minh Trị Duy Tân để không rơi vào số phận tương tự.',
    affectedPoints: [
      { name: 'Nam Kinh (Sông Trường Giang)', role: 'Nơi ký kết trên chiến hạm HMS Cornwallis', lat: 32.06, lng: 118.796 },
      { name: 'Đảo Hồng Kông', role: 'Nhượng cho Anh năm 1842, trao trả về Trung Quốc ngày 01/07/1997', lat: 22.279, lng: 114.162 },
      { name: 'Thượng Hải', role: 'Một trong 5 thương cảng mở cửa trỗi dậy thành trung tâm tài chính Đông Á', lat: 31.23, lng: 121.473 },
    ],
  },
  {
    id: 'treaty-of-versailles-1919',
    name: 'Hòa Ước Versailles — Khép Lại Thế Chiến I & Mầm Mống Thế Chiến II',
    englishOrOriginalName: 'Treaty of Versailles (Traité de Versailles)',
    category: 'world-order',
    signedDateDisplay: '28/06/1919 (Đúng 5 năm sau vụ ám sát Thái tử Áo tại Sarajevo)',
    yearNumeric: 1919,
    signingLocation: { name: 'Phòng Gương (Hall of Mirrors), Cung điện Versailles, Pháp', lat: 48.804, lng: 2.12 },
    mapView: { center: [50.2, 11.0], zoom: 5 },
    colorHex: '#f43f5e',
    signatories: [
      'Tổng thống Mỹ Woodrow Wilson, Thủ tướng Pháp Georges Clemenceau, Thủ tướng Anh David Lloyd George, Thủ tướng Ý Vittorio Orlando',
      'Đại diện Cộng hòa Weimar Đức (cùng sự kiện Nguyễn Ái Quốc gửi Bản Yêu sách của Nhân dân An Nam tới Hội nghị!)',
    ],
    signatoryCountryIsos: ['FRA', 'GBR', 'USA', 'ITA', 'DEU', 'POL'],
    relatedWarId: 'world-war-i',
    historicalContext:
      'Chấm dứt chính thức Chiến tranh Thế giới thứ Nhất (1914–1918). Ngay bên lề Hội nghị Hòa bình Versailles tháng 06/1919, người thanh niên yêu nước Nguyễn Ái Quốc (Chủ tịch Hồ Chí Minh) đã gửi tới Hội nghị "Bản Yêu sách của Nhân dân An Nam" gồm 8 điểm đòi quyền tự do, dân chủ cho dân tộc Việt Nam!',
    keyClauses: [
      'Thành lập HỘI QUỐC LIÊN (League of Nations) — tổ chức an ninh tập thể toàn cầu đầu tiên theo đề xuất 14 điểm của Wilson.',
      'Điều 231 ("Điều khoản Tội lỗi Chiến tranh"): buộc Đức nhận toàn bộ trách nhiệm gây chiến, bồi thường 132 tỷ Mark vàng, giới hạn quân đội Đức dưới 100.000 người, cấm không quân, xe tăng và tàu ngầm.',
      'Đức trả Alsace-Lorraine cho Pháp, cắt Hành lang Ba Lan tái lập nước Ba Lan độc lập, phi quân sự hóa vùng sông Rhine và mất toàn bộ thuộc địa hải ngoại.',
    ],
    territorialAndGeopoliticalShift:
      'Cùng các hòa ước Saint-Germain, Trianon, Sèvres xóa sổ 4 đế quốc lớn (Đức, Áo – Hung, Nga Sa hoàng, Ottoman), khai sinh hàng loạt quốc gia mới tại Đông Âu (Ba Lan, Tiệp Khắc, Phần Lan, các nước Baltic, Nam Tư).',
    longTermConsequences:
      'Như Thống chế Pháp Ferdinand Foch cảnh báo ngay ngày ký: "Đây không phải là hòa bình, đây chỉ là một cuộc đình chiến 20 năm!" — nỗi uất hận và khủng hoảng kinh tế tại Đức đã bị Adolf Hitler lợi dụng để châm ngòi Thế chiến II đúng 20 năm 2 tháng sau (09/1939).',
    affectedPoints: [
      { name: 'Cung điện Versailles (Paris)', role: 'Nơi ký hòa ước & nơi Nguyễn Ái Quốc gửi Bản Yêu sách 8 điểm', lat: 48.804, lng: 2.12 },
      { name: 'Danzig / Hành lang Ba Lan (Gdańsk)', role: 'Dải đất chia tách Đông Phổ trở thành ngòi nổ trực tiếp Thế chiến II năm 1939', lat: 54.352, lng: 18.646 },
      { name: 'Genève (Thụy Sĩ)', role: 'Trụ sở chính của Hội Quốc Liên vừa thành lập', lat: 46.226, lng: 6.14 },
    ],
  },
  {
    id: 'yalta-potsdam-1945',
    name: 'Hội Nghị Yalta & Potsdam (1945) — Định Hình Trật Tự Lưỡng Cực Hậu Thế Chiến II',
    englishOrOriginalName: 'Yalta & Potsdam Conferences (02/1945 & 07–08/1945)',
    category: 'world-order',
    signedDateDisplay: '04–11/02/1945 (Yalta) & 17/07–02/08/1945 (Potsdam)',
    yearNumeric: 1945,
    signingLocation: { name: 'Cung điện Livadia (Yalta, Crimea) & Cung điện Cecilienhof (Potsdam, Đức)', lat: 44.467, lng: 34.143 },
    mapView: { center: [50.0, 18.0], zoom: 4 },
    colorHex: '#dc2626',
    signatories: [
      'I.V. Stalin (Liên Xô)',
      'Franklin D. Roosevelt / Harry S. Truman (Hoa Kỳ)',
      'Winston Churchill / Clement Attlee (Vương quốc Anh)',
    ],
    signatoryCountryIsos: ['RUS', 'USA', 'GBR', 'DEU', 'POL', 'KOR', 'JPN'],
    relatedWarId: 'world-war-ii',
    historicalContext:
      'Khi Hồng quân Liên Xô và quân Đồng minh Tây phương khép chặt gọng kìm tiêu diệt Đức Quốc xã và chuẩn bị đánh bại Quân phiệt Nhật Bản, các nhà lãnh đạo "Tam Cường" họp bàn phân định lại toàn bộ trật tự địa chính trị thế giới hậu chiến.',
    keyClauses: [
      'Chia nước Đức và thủ đô Berlin thành 4 khu vực chiếm đóng (Liên Xô, Mỹ, Anh, Pháp), phi phát xít hóa triệt để và xét xử tội phạm chiến tranh tại Tòa án Nuremberg.',
      'Ấn định biên giới phía Tây Ba Lan dọc sông Oder – Neisse; Liên Xô cam kết tham chiến đánh Nhật Bản tại Mãn Châu đúng 3 tháng sau khi Đức đầu hàng.',
      'Ra Tuyên bố Potsdam buộc Nhật Bản đầu hàng vô điều kiện; thỏa thuận giải giáp quân Nhật ở Bắc – Nam vĩ tuyến 38 tại Triều Tiên và vĩ tuyến 16 tại Đông Dương.',
    ],
    territorialAndGeopoliticalShift:
      'Vạch ra ranh giới "Trật tự Hai Cực Yalta" chia đôi châu Âu bằng Bức màn Sắt (Đông Đức vs Tây Đức, NATO vs Khối Warszawa) và chia cắt bán đảo Triều Tiên tại vĩ tuyến 38 suốt hơn 80 năm qua!',
    longTermConsequences:
      'Định hình toàn bộ cục diện Chiến tranh Lạnh (1947–1991) và cấu trúc Hội đồng Bảo an Liên Hợp Quốc với 5 nước Ủy viên Thường trực có quyền phủ quyết.',
    affectedPoints: [
      { name: 'Cung điện Livadia (Yalta)', role: 'Hội nghị Tam Cường Stalin – Roosevelt – Churchill tháng 02/1945', lat: 44.467, lng: 34.143 },
      { name: 'Potsdam & Thủ đô Berlin (Đức)', role: 'Phân chia 4 vùng chiếm đóng, nơi mọc lên Bức tường Berlin (1961–1989)', lat: 52.404, lng: 13.07 },
      { name: 'Vĩ tuyến 38 (Bán đảo Triều Tiên)', role: 'Ranh giới giải giáp quân Nhật trở thành giới tuyến chia cắt Bắc – Nam Triều Tiên', lat: 38.0, lng: 127.0 },
    ],
    demarcationLines: [
      {
        label: 'Giới tuyến Đông – Tây Châu Âu ("Bức màn Sắt" Chiến tranh Lạnh)',
        colorHex: '#ef4444',
        coordinates: [[53.9, 10.9], [51.5, 10.2], [50.3, 12.1], [48.7, 16.9], [45.6, 13.8]],
      },
    ],
  },
  {
    id: 'un-charter-san-francisco-1945',
    name: 'Hiến Chương Liên Hợp Quốc — Nền Tảng Pháp Lý Hòa Bình & An Ninh Quốc Tế',
    englishOrOriginalName: 'Charter of the United Nations (San Francisco, 26/06/1945)',
    category: 'world-order',
    signedDateDisplay: 'Ký ngày 26/06/1945 • Có hiệu lực ngày 24/10/1945',
    yearNumeric: 1945,
    signingLocation: { name: 'Nhà hát Tưởng niệm Cựu chiến binh, San Francisco (Hoa Kỳ)', lat: 37.779, lng: -122.421 },
    mapView: { center: [39.0, -98.0], zoom: 3 },
    colorHex: '#0284c7',
    signatories: [
      '50 Quốc gia Sáng lập ban đầu (Ba Lan ký bổ sung thành 51 nước sáng lập; đến năm 2026 gồm 193 quốc gia thành viên, Việt Nam gia nhập ngày 20/09/1977)',
    ],
    signatoryCountryIsos: ['USA', 'RUS', 'GBR', 'FRA', 'CHN', 'VNM'],
    relatedWarId: 'world-war-ii',
    historicalContext:
      'Rút bài học xương máu từ sự bất lực của Hội Quốc Liên và thảm kịch 75–85 triệu sinh mạng thiệt mạng trong Thế chiến II, nhân loại thiết lập một hiến pháp toàn cầu mới có cơ chế cưỡng chế an ninh thực chất.',
    keyClauses: [
      'Điều 2 Khoản 4: Nghiêm cấm đe dọa sử dụng vũ lực hoặc sử dụng vũ lực chống lại sự toàn vẹn lãnh thổ và độc lập chính trị của bất kỳ quốc gia nào.',
      'Công nhận quyền bình đẳng chủ quyền của mọi quốc gia lớn nhỏ và quyền tự quyết thiêng liêng của các dân tộc (cơ sở pháp lý thúc đẩy làn sóng giải trừ thực dân Á – Phi).',
      'Thành lập 6 cơ quan chính: Đại hội đồng, Hội đồng Bảo an (5 nước thường trực Mỹ, Nga/Liên Xô, Anh, Pháp, Trung Quốc), Hội đồng Kinh tế – Xã hội, Tòa án Công lý Quốc tế (ICJ tại La Haye), Hội đồng Quản thác và Ban Thư ký.',
    ],
    territorialAndGeopoliticalShift:
      'Chuyển đổi thế giới từ vài đế quốc thực dân năm 1945 (51 thành viên) thành cộng đồng 193 quốc gia độc lập có chủ quyền bình đẳng tại trụ sở Liên Hợp Quốc New York!',
    longTermConsequences:
      'Trụ cột tối cao của luật pháp quốc tế hiện đại, các sứ mệnh gìn giữ hòa bình Mũ nồi xanh (mà Quân đội Nhân dân Việt Nam tích cực tham gia tại Nam Sudan, Abyei, Trung Phi) và Mục tiêu Phát triển Bền vững.',
    affectedPoints: [
      { name: 'San Francisco (California, Mỹ)', role: 'Nơi 50 phái đoàn đặt bút ký Hiến chương ngày 26/06/1945', lat: 37.779, lng: -122.421 },
      { name: 'Trụ sở Liên Hợp Quốc (Manhattan, New York)', role: 'Trung tâm ngoại giao đa phương toàn cầu của 193 quốc gia', lat: 40.749, lng: -73.968 },
      { name: 'Cung Hòa bình La Haye (Hà Lan)', role: 'Trụ sở Tòa án Công lý Quốc tế (ICJ) xét xử tranh chấp quốc gia', lat: 52.086, lng: 4.295 },
    ],
  },
  {
    id: 'geneva-accords-1954',
    name: 'Hiệp Định Genève Về Đông Dương (1954) — Khép Lại Ách Thực Dân Cũ Sau Điện Biên Phủ',
    englishOrOriginalName: '1954 Geneva Accords on Indochina',
    category: 'vietnam-independence',
    signedDateDisplay: '20 – 21/07/1954 (75 ngày sau chiến thắng Điện Biên Phủ 07/05/1954)',
    yearNumeric: 1954,
    signingLocation: { name: 'Cung Vạn Quốc (Palais des Nations), Genève, Thụy Sĩ', lat: 46.226, lng: 6.14 },
    mapView: { center: [17.0, 106.5], zoom: 6 },
    colorHex: '#f59e0b',
    signatories: [
      'Phái đoàn Việt Nam Dân chủ Cộng hòa (Phó Thủ tướng kiêm Ngoại trưởng Phạm Văn Đồng dẫn đầu; Thứ trưởng Quốc phòng Tạ Quang Bửu ký Hiệp định đình chỉ chiến sự)',
      'Pháp (Thủ tướng Pierre Mendès France; Chuẩn tướng Henri Delteil ký), Anh – Liên Xô đồng chủ tịch, Trung Quốc, Hoa Kỳ, Lào, Campuchia, Quốc gia Việt Nam',
    ],
    signatoryCountryIsos: ['VNM', 'FRA', 'GBR', 'RUS', 'CHN', 'LAO', 'KHM', 'CHE'],
    relatedWarId: 'first-indochina-dien-bien-phu',
    historicalContext:
      'Ngày 08/05/1954 — chỉ đúng một ngày sau khi lá cờ "Quyết chiến Quyết thắng" tung bay trên nóc hầm Tướng De Castries tại Điện Biên Phủ — Hội nghị Genève bắt đầu phiên họp bàn về lập lại hòa bình tại Đông Dương.',
    keyClauses: [
      'Các nước tham dự cam kết tôn trọng ĐỘC LẬP, CHỦ QUYỀN, THỐNG NHẤT VÀ TOÀN VẸN LÃNH THỔ của ba nước Việt Nam, Lào và Campuchia.',
      'Lấy sông Bến Hải (Vĩ tuyến 17, Quảng Trị) làm giới tuyến quân sự TẠM THỜI để tập kết lực lượng hai bên (QĐND Việt Nam ra Bắc, quân Liên hiệp Pháp rút vào Nam rồi rút khỏi Việt Nam) — Bản tuyên bố cuối cùng khẳng định rõ: "Giới tuyến quân sự tạm thời không thể coi là một biên giới chính trị hay lãnh thổ!".',
      'Quy định tổ chức tổng tuyển cử tự do trong cả nước vào tháng 07/1956 để thống nhất Việt Nam và cấm đưa quân đội, căn cứ quân sự nước ngoài vào Đông Dương.',
    ],
    territorialAndGeopoliticalShift:
      'Giải phóng hoàn toàn miền Bắc Việt Nam (Thủ đô Hà Nội sạch bóng quân viễn chinh Pháp ngày 10/10/1954, Hải Phòng tháng 05/1955) làm hậu phương lớn cho sự nghiệp thống nhất đất nước.',
    longTermConsequences:
      'Đánh sập hoàn toàn Đế quốc thực dân Pháp tại châu Á, cổ vũ mạnh mẽ phong trào giải phóng dân tộc ở Algérie và khắp châu Phi; tuy nhiên Hoa Kỳ và chính quyền Ngô Đình Diệm phá bỏ tổng tuyển cử 1956 dẫn tới 21 năm kháng chiến chống Mỹ cứu nước.',
    affectedPoints: [
      { name: 'Cầu Hiền Lương – Sông Bến Hải (Vĩ tuyến 17, Quảng Trị)', role: 'Giới tuyến quân sự tạm thời 1954 – 1975', lat: 17.004, lng: 107.051 },
      { name: 'Điện Biên Phủ (Tây Bắc Việt Nam)', role: 'Chiến thắng quân sự vang dội quyết định thế thượng phong trên bàn đàm phán', lat: 21.386, lng: 103.016 },
      { name: 'Cung Vạn Quốc Genève (Thụy Sĩ)', role: 'Địa điểm hội đàm quốc tế 75 ngày đêm', lat: 46.226, lng: 6.14 },
    ],
    demarcationLines: [
      {
        label: 'Giới tuyến quân sự tạm thời Vĩ tuyến 17 (Sông Bến Hải – Cầu Hiền Lương, 1954)',
        colorHex: '#fbbf24',
        coordinates: [
          [17.004, 106.55],
          [17.004, 107.051],
          [17.004, 107.35],
        ],
      },
    ],
  },
  {
    id: 'paris-peace-accords-1973',
    name: 'Hiệp Định Paris Về Việt Nam (1973) — "Đánh Cho Mỹ Cút", Mở Đường Đại Thắng 1975',
    englishOrOriginalName: 'Paris Peace Accords (Hiệp định về Chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam)',
    category: 'vietnam-independence',
    signedDateDisplay: '27/01/1973 (Sau 4 năm 8 tháng 14 ngày đàm phán & 12 ngày đêm Điện Biên Phủ trên không)',
    yearNumeric: 1973,
    signingLocation: { name: 'Trung tâm Hội nghị Quốc tế Kléber, Paris, Pháp', lat: 48.871, lng: 2.293 },
    mapView: { center: [16.5, 106.8], zoom: 5 },
    colorHex: '#10b981',
    signatories: [
      'Bộ trưởng Ngoại giao Nguyễn Duy Trinh (VNDCCH) & Bộ trưởng Ngoại giao Nguyễn Thị Bình (Chính phủ Cách mạng Lâm thời Cộng hòa Miền Nam Việt Nam); Cố vấn đặc biệt Lê Đức Thọ chủ trì đàm phán với Henry Kissinger',
      'Ngoại trưởng William P. Rogers (Hoa Kỳ) & Trần Văn Lâm (Việt Nam Cộng hòa)',
    ],
    signatoryCountryIsos: ['VNM', 'USA', 'FRA'],
    relatedWarId: 'vietnam-war',
    historicalContext:
      'Cuộc đàm phán ngoại giao dài nhất và gay gắt bậc nhất thế kỷ 20 (hơn 200 phiên họp công khai và 45 cuộc gặp riêng giữa Cố vấn Lê Đức Thọ và Henry Kissinger). Cuối tháng 12/1972, thất bại nặng nề của cuộc tập kích chiến lược B-52 ("Điện Biên Phủ trên không", rơi 34 pháo đài bay B-52 trên bầu trời Hà Nội – Hải Phòng) buộc chính quyền Nixon phải trở lại ký Hiệp định!',
    keyClauses: [
      'Điều 1: Hoa Kỳ và các nước khác tôn trọng độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của nước Việt Nam như Hiệp định Genève năm 1954 đã công nhận.',
      'Hoa Kỳ chấm dứt mọi hoạt động quân sự chống miền Bắc, tháo gỡ thủy lôi phong tỏa cảng biển và RÚT TOÀN BỘ quân viễn chinh Mỹ cùng chư hầu khỏi miền Nam Việt Nam trong vòng 60 ngày (trong khi lực lượng vũ trang cách mạng miền Nam vẫn giữ nguyên vị trí chiến lược!).',
      'Trao trả toàn bộ tù binh quân sự và dân sự bị bắt giữ của các bên.',
    ],
    territorialAndGeopoliticalShift:
      'Ngày 29/03/1973, người lính viễn chinh Mỹ cuối cùng rút khỏi miền Nam Việt Nam, làm thay đổi căn bản so sánh lực lượng chiến lược trên chiến trường ("Đánh cho Mỹ cút, đánh cho ngụy nhào").',
    longTermConsequences:
      'Đỉnh cao nghệ thuật kết hợp "Vừa đánh vừa đàm" của nền ngoại giao Việt Nam hiện đại, tạo tiền đề trực tiếp cho Tổng tiến công và nổi dậy Mùa Xuân năm 1975 giải phóng hoàn toàn miền Nam, thống nhất Tổ quốc ngày 30/04/1975!',
    affectedPoints: [
      { name: ' Đại lộ Kléber, Paris (Pháp)', role: 'Phòng họp bàn tròn lịch sử ký Hiệp định ngày 27/01/1973', lat: 48.871, lng: 2.293 },
      { name: 'Thủ đô Hà Nội', role: 'Lưới lửa phòng không đánh bại B-52 (18–29/12/1972) quyết định kết cục đàm phán', lat: 21.028, lng: 105.854 },
      { name: 'Dinh Độc Lập, Sài Gòn (TP. Hồ Chí Minh)', role: 'Đích đến đại thắng thống nhất hoàn toàn đất nước 30/04/1975', lat: 10.777, lng: 106.695 },
    ],
  },
  {
    id: 'asean-maastricht-integration',
    name: 'Tuyên Bố Bangkok – Hiến Chương ASEAN & Hiệp Ước Maastricht Thành Lập Liên Minh Châu Âu (EU)',
    englishOrOriginalName: 'ASEAN Declaration (1967) / Charter (2007) & Maastricht Treaty (1992)',
    category: 'contemporary-governance',
    signedDateDisplay: '08/08/1967 (ASEAN, Việt Nam gia nhập 28/07/1995) & 07/02/1992 (Maastricht – EU)',
    yearNumeric: 1992,
    signingLocation: { name: 'Maastricht (Hà Lan) & Bangkok / Jakarta (Đông Nam Á)', lat: 50.851, lng: 5.691 },
    mapView: { center: [28.0, 55.0], zoom: 3 },
    colorHex: '#06b6d4',
    signatories: [
      '27 Quốc gia Thành viên Liên minh Châu Âu (EU)',
      '10 Quốc gia Thành viên Hiệp hội Các quốc gia Đông Nam Á (ASEAN — đang kết nạp Timor-Leste)',
    ],
    signatoryCountryIsos: ['NLD', 'FRA', 'DEU', 'VNM', 'THA', 'IDN', 'SGP', 'MYS', 'PHL'],
    historicalContext:
      'Khép lại hàng thế kỷ chiến tranh tàn khốc ở châu Âu và sự chia rẽ Chiến tranh Lạnh ở Đông Nam Á, các quốc gia lựa chọn mô hình liên kết khu vực dựa trên luật lệ, thị trường chung và đối thoại hòa bình.',
    keyClauses: [
      'Hiệp ước Maastricht (1992): Chuyển Cộng đồng Kinh tế Châu Âu thành Liên minh Châu Âu (EU), thiết lập quyền công dân chung EU, không gian đi lại không biên giới Schengen và đồng tiền chung Euro.',
      'Tuyên bố Bangkok (1967), Hiệp ước Thân thiện & Hợp tác TAC (1976) và việc Việt Nam gia nhập ASEAN (28/07/1995): Biến Đông Nam Á từ hai khối đối đầu thành một Cộng đồng ASEAN 10 nước gắn kết trên nguyên tắc đồng thuận và không can thiệp.',
      'Thiết lập các khu vực mậu dịch tự do quy mô hàng đầu hành tinh (AFTA, RCEP) và vai trò trung tâm của ASEAN trong cấu trúc an ninh Ấn Độ Dương – Thái Bình Dương.',
    ],
    territorialAndGeopoliticalShift:
      'Xóa bỏ hàng rào biên giới thù địch từng nhuốm máu tại Tây – Trung Âu và kiến tạo khu vực Đông Nam Á hơn 680 triệu dân tăng trưởng năng động bậc nhất thế giới.',
    longTermConsequences:
      'Hai hình mẫu liên kết khu vực thành công nhất lịch sử đương đại, mang về Giải Nobel Hòa bình năm 2012 cho EU và vị thế đối tác chiến lược toàn diện của Việt Nam – ASEAN năm 2026.',
    affectedPoints: [
      { name: 'Maastricht (Hà Lan) & Brussels (Bỉ)', role: 'Nơi ký Hiệp ước Maastricht 1992 & Thủ phủ điều hành EU', lat: 50.851, lng: 5.691 },
      { name: 'Thủ đô Hà Nội (Việt Nam)', role: 'Gia nhập ASEAN 28/07/1995 & Chủ tịch ASEAN 2010, 2020', lat: 21.028, lng: 105.854 },
      { name: 'Jakarta (Indonesia)', role: 'Trụ sở Ban Thư ký ASEAN', lat: -6.239, lng: 106.799 },
    ],
  },
  {
    id: 'paris-climate-and-2026-global-accords',
    name: 'Hiệp Định Khí Hậu Paris (2015) & Các Công Ước Quản Trị Không Gian – Hạt Nhân – AI Toàn Cầu (Đến 12/2026)',
    englishOrOriginalName: 'Paris Climate Agreement, High Seas Treaty & Global AI / Cyber Accords (2015–2026)',
    category: 'contemporary-governance',
    signedDateDisplay: '12/12/2015 (COP21 Paris) – Công ước Tội phạm mạng Hà Nội (10/2025) – 12/2026',
    yearNumeric: 2025,
    signingLocation: { name: 'Paris (COP21), New York & Thủ đô Hà Nội (Lễ mở ký Công ước LHQ 2025)', lat: 21.028, lng: 105.854 },
    mapView: { center: [25.0, 20.0], zoom: 2 },
    colorHex: '#22c55e',
    signatories: [
      '195 Bên tham gia Công ước Khung LHQ về Biến đổi Khí hậu (UNFCCC — Việt Nam cam kết Net Zero 2050 tại COP26)',
      'Các quốc gia thành viên LHQ ký Công ước Hà Nội về Chống tội phạm mạng (2025) & Hiệp ước Quản trị AI Toàn cầu (Global Digital Compact)',
    ],
    signatoryCountryIsos: ['FRA', 'VNM', 'USA', 'CHN', 'GBR', 'JPN', 'DEU', 'IND'],
    historicalContext:
      'Trong thập niên 2015–2026, nhân loại đối mặt với ba thách thức vượt khỏi biên giới quốc gia truyền thống: nhiệt độ Trái Đất vượt ngưỡng +1,5°C, sự rạn nứt các hiệp ước kiểm soát vũ khí hạt nhân cũ (hết hạn New START tháng 02/2026) và sự bùng nổ của Trí tuệ Nhân tạo – Không gian mạng.',
    keyClauses: [
      'Hiệp định Khí hậu Paris: Giữ mức tăng nhiệt độ toàn cầu dưới 2°C (nỗ lực ở mức 1,5°C) và lộ trình phát thải ròng bằng "0" (Net Zero) vào giữa thế kỷ 21.',
      'Công ước Liên Hợp Quốc về Chống Tội phạm mạng ("Công ước Hà Nội", mở ký tại Thủ đô Hà Nội năm 2025!): Lần đầu tiên trong lịch sử một điều ước đa phương toàn cầu của LHQ mang tên Thủ đô Hà Nội của Việt Nam!',
      'Hiệp ước Biển Cả (BBNJ có hiệu lực 2025–2026) bảo vệ 30% đại dương quốc tế và Thỏa thuận Toàn cầu về Kỹ thuật số & An toàn AI của LHQ cấm giao quyền tự động phóng vũ khí hạt nhân cho thuật toán AI.',
    ],
    territorialAndGeopoliticalShift:
      'Mở rộng không gian luật pháp quốc tế từ biên giới đất liền truyền thống sang Khí quyển, Vùng biển quốc tế (High Seas), Quỹ đạo vệ tinh tầm thấp và Không gian mạng – AI.',
    longTermConsequences:
      'Khẳng định vị thế ngoại giao đa phương ngày càng cao của Việt Nam ("Công ước Hà Nội") và định hình khung pháp lý sinh tồn của văn minh nhân loại trong nửa sau thế kỷ 21.',
    affectedPoints: [
      { name: 'Thủ đô Hà Nội (Việt Nam)', role: 'Đăng cai Lễ mở ký "Công ước Hà Nội" của Liên Hợp Quốc về chống tội phạm mạng (2025)', lat: 21.028, lng: 105.854 },
      { name: 'Paris – Le Bourget (Pháp)', role: 'Nơi thông qua Hiệp định Khí hậu Paris COP21 lịch sử (2015) & Hội nghị Thượng đỉnh Hành động AI (2025)', lat: 48.947, lng: 2.435 },
      { name: 'Bletchley Park (Anh) & Seoul (Hàn Quốc)', role: 'Chuỗi Hội nghị Thượng đỉnh An toàn AI Toàn cầu đầu tiên (2023–2025)', lat: 51.997, lng: -0.74 },
    ],
  },
  {
    id: 'treaty-of-chanyuan-1005',
    name: 'Minh Ước Thiền Uyên — Thế Kỷ Hòa Bình & Thương Mại Giữa Bắc Tống Và Nhà Liêu',
    englishOrOriginalName: 'Treaty of Chanyuan (澶淵之盟 • 1005)',
    category: 'ancient-medieval',
    signedDateDisplay: 'Tháng 01/1005',
    yearNumeric: 1005,
    signingLocation: { name: 'Thành Thiền Châu (Bộc Dương, Hà Nam, Trung Quốc)', lat: 35.76, lng: 115.03 },
    mapView: { center: [37.5, 115.5], zoom: 5 },
    colorHex: '#f59e0b',
    signatories: ['Hoàng đế Tống Chân Tông (Bắc Tống)', 'Hoàng đế Liêu Thánh Tông & Tiêu Thái Hậu (Nhà Liêu – Khiết Đan)'],
    signatoryCountryIsos: ['CHN', 'MNG'],
    historicalContext:
      'Sau nhiều thập kỷ giao tranh bất phân thắng bại tranh giành 16 châu Yên Vân, hai đế chế hùng mạnh nhất Đông Á quyết định ký minh ước chấm dứt chiến tranh, thiết lập quan hệ ngoại giao ngang hàng "huynh đệ chi bang".',
    keyClauses: [
      'Hai nước công nhận biên giới hiện trạng và thiết lập quan hệ ngoại giao bình đẳng với nhau.',
      'Bắc Tống hằng năm chuyển cho Nhà Liêu 10 vạn lạng bạc và 20 vạn tấm lụa ("tuế tệ") — chỉ bằng chưa tới 2% chi phí chiến tranh hằng năm.',
      'Mở các chợ biên giới (hỗ thị) cho phép thương nhân Tống – Liêu tự do buôn bán trà, tơ lụa, gốm sứ và chiến mã.',
    ],
    territorialAndGeopoliticalShift:
      'Định hình mô hình đa cực bình đẳng hiếm hoi tại Đông Á trung đại, chấm dứt 120 năm chiến tranh biên giới phía Bắc.',
    longTermConsequences:
      'Mang lại hơn một thế kỷ hòa bình thịnh vượng giúp Bắc Tống bùng nổ thương mại, tiền giấy Giao Tử, in chữ rời và khoa học kỹ thuật.',
    affectedPoints: [
      { name: 'Thiền Châu (Bộc Dương)', role: 'Nơi Tống Chân Tông thân chinh và ký Minh ước 1005', lat: 35.76, lng: 115.03 },
      { name: 'Biện Kinh (Khai Phong)', role: 'Kinh đô Bắc Tống', lat: 34.79, lng: 114.31 },
      { name: 'Nam Kinh (Yên Kinh / Bắc Kinh)', role: 'Nam Kinh của Nhà Liêu', lat: 39.9, lng: 116.4 },
    ],
  },
  {
    id: 'peace-of-augsburg-1555',
    name: 'Hòa Ước Augsburg — Nguyên Tắc "Vua Theo Đạo Nào, Dân Theo Đạo Ấy" Tại Đế Quốc La Mã Thần Thánh',
    englishOrOriginalName: 'Peace of Augsburg (Augsburger Religionsfrieden • 1555)',
    category: 'ancient-medieval',
    signedDateDisplay: '25/09/1555',
    yearNumeric: 1555,
    signingLocation: { name: 'Thành phố Đế chế Augsburg (Đức)', lat: 48.37, lng: 10.89 },
    mapView: { center: [50.0, 10.5], zoom: 5 },
    colorHex: '#a855f7',
    signatories: ['Hoàng đế Charles V (đại diện bởi Ferdinand I)', 'Liên minh các Công tước Tin Lành Lutheran (Schmalkaldic League)'],
    signatoryCountryIsos: ['DEU', 'AUT'],
    historicalContext:
      'Sau cuộc Cải cách Kháng cách của Martin Luther (1517) và các cuộc chiến tranh tôn giáo tàn khốc tại Đức, Hòa ước Augsburg là văn kiện pháp lý đầu tiên công nhận chính thức quyền tồn tại của đạo Tin Lành Lutheran bên cạnh Công giáo.',
    keyClauses: [
      'Xác lập nguyên tắc "Cuius regio, eius religio" — mỗi công tước lãnh địa được quyền chọn Công giáo hoặc Tin Lành làm tôn giáo chính thức cho lãnh thổ mình.',
      'Người dân không cùng đức tin với lãnh chúa được quyền tự do bán tài sản và di cư sang lãnh địa khác.',
    ],
    territorialAndGeopoliticalShift:
      'Chính thức hóa sự phân chia tôn giáo lâu dài tại Trung Âu và làm suy yếu quyền lực tập trung của Hoàng đế Habsburg.',
    longTermConsequences:
      'Duy trì hòa bình tôn giáo tại Đức suốt hơn 60 năm, nhưng do bỏ qua phái Calvin nên góp phần dẫn tới Chiến tranh Ba Mươi Năm (1618–1648).',
    affectedPoints: [
      { name: 'Augsburg (Bavaria)', role: 'Nơi Nghị viện Đế chế thông qua Hòa ước tôn giáo 1555', lat: 48.37, lng: 10.89 },
      { name: 'Wittenberg', role: 'Cái nôi phong trào Cải cách Lutheran', lat: 51.86, lng: 12.64 },
    ],
  },
  {
    id: 'treaty-of-utrecht-1713',
    name: 'Hòa Ước Utrecht — Xác Lập Thế Cân Bằng Quyền Lực Châu Âu & Đế Chế Biển Anh Quốc',
    englishOrOriginalName: 'Peace of Utrecht (1713)',
    category: 'colonial-partition',
    signedDateDisplay: '11/04/1713',
    yearNumeric: 1713,
    signingLocation: { name: 'Thành phố Utrecht (Hà Lan)', lat: 52.09, lng: 5.12 },
    mapView: { center: [46.0, -5.0], zoom: 4 },
    colorHex: '#38bdf8',
    signatories: ['Vương quốc Pháp (Louis XIV)', 'Vương quốc Đại Anh', 'Cộng hòa Hà Lan', 'Tây Ban Nha', 'Đế chế Áo'],
    signatoryCountryIsos: ['GBR', 'FRA', 'ESP', 'NLD', 'AUT'],
    historicalContext:
      'Khép lại Chiến tranh Kế vị Tây Ban Nha (1701–1714) — cuộc chiến toàn cầu đầu tiên kéo dài từ châu Âu sang Bắc Mỹ và Caribe nhằm ngăn cản Pháp và Tây Ban Nha sáp nhập thành một siêu đế chế duy nhất.',
    keyClauses: [
      'Philip V giữ ngai vàng Tây Ban Nha nhưng vĩnh viễn từ bỏ quyền kế vị ngai vàng Pháp (tách biệt hai vương miện).',
      'Anh Quốc giành được eo biển chiến lược Gibraltar, đảo Menorca, Newfoundland và Nova Scotia (Canada).',
      'Áo tiếp quản vùng Hà Lan thuộc Tây Ban Nha (Bỉ ngày nay), Milan và Naples.',
    ],
    territorialAndGeopoliticalShift:
      'Đặt nền tảng cho học thuyết "Cân bằng quyền lực" (Balance of Power) ở châu Âu và đưa Hải quân Hoàng gia Anh lên vị thế bá chủ đại dương.',
    longTermConsequences:
      'Gibraltar đến năm 2026 vẫn là lãnh thổ hải ngoại của Anh dựa trên điều khoản của Hòa ước Utrecht 1713.',
    affectedPoints: [
      { name: 'Utrecht (Hà Lan)', role: 'Nơi ký chuỗi hiệp ước hòa bình 1713', lat: 52.09, lng: 5.12 },
      { name: 'Eo biển Gibraltar', role: 'Yết hầu cửa ngõ Địa Trung Hải chuyển sang Anh Quốc', lat: 36.14, lng: -5.35 },
    ],
  },
  {
    id: 'treaty-of-shimonoseki-1895',
    name: 'Hòa Ước Mã Quan (Shimonoseki) — Bước Ngoặt Cán Cân Quyền Lực Đông Á Cuối Thế Kỷ 19',
    englishOrOriginalName: 'Treaty of Shimonoseki (馬關條約 • 17/04/1895)',
    category: 'colonial-partition',
    signedDateDisplay: '17/04/1895',
    yearNumeric: 1895,
    signingLocation: { name: 'Lầu Xuân Phàm, Shimonoseki (Yamaguchi, Nhật Bản)', lat: 33.95, lng: 130.94 },
    mapView: { center: [32.0, 124.0], zoom: 4 },
    colorHex: '#ef4444',
    signatories: ['Đế quốc Nhật Bản (Thủ tướng Ito Hirobumi)', 'Đại Thanh (Lý Hồng Chương)'],
    signatoryCountryIsos: ['JPN', 'CHN', 'KOR', 'TWN'],
    historicalContext:
      'Ký kết sau thất bại nặng nề của Hạm đội Bắc Dương nhà Thanh trong Chiến tranh Thanh – Nhật lần thứ nhất (1894–1895), đánh dấu sự trỗi dậy của Nhật Bản thời Minh Trị thành cường quốc công nghiệp – quân sự hàng đầu châu Á.',
    keyClauses: [
      'Nhà Thanh công nhận Triều Tiên hoàn toàn độc lập khỏi hệ thống triều cống truyền thống.',
      'Nhượng lại đảo Đài Loan, quần đảo Bành Hồ và bán đảo Liêu Đông (sau phải trả lại Liêu Đông do Tam quốc can thiệp Nga – Pháp – Đức).',
      'Bồi thường chiến phí 200 triệu lạng bạc và mở thêm 4 thương cảng nội địa Trung Quốc cho công xưởng nước ngoài.',
    ],
    territorialAndGeopoliticalShift:
      'Chấm dứt trật tự Đông Á lấy Trung Hoa làm trung tâm suốt hàng nghìn năm, mở đường cho cuộc tranh chấp Nga – Nhật (1904–1905) và bi kịch Đông Á nửa đầu thế kỷ 20.',
    longTermConsequences:
      'Thúc đẩy mạnh mẽ phong trào Duy tân Bách nhật (1898) và Cách mạng Tân Hợi (1911) lật đổ chế độ phong kiến nhà Thanh.',
    affectedPoints: [
      { name: 'Shimonoseki (Mã Quan)', role: 'Nơi ký Hòa ước ngày 17/04/1895', lat: 33.95, lng: 130.94 },
      { name: 'Đài Loan & Bành Hồ', role: 'Chuyển giao dưới quyền cai trị của Nhật Bản (1895–1945)', lat: 23.7, lng: 121.0 },
    ],
  },
  {
    id: 'treaty-of-brest-litovsk-1918',
    name: 'Hòa Ước Brest-Litovsk — Nước Nga Xô Viết Rút Khỏi Thế Chiến I',
    englishOrOriginalName: 'Treaty of Brest-Litovsk (03/03/1918)',
    category: 'world-order',
    signedDateDisplay: '03/03/1918',
    yearNumeric: 1918,
    signingLocation: { name: 'Thành phố Brest-Litovsk (Brest, Belarus ngày nay)', lat: 52.09, lng: 23.7 },
    mapView: { center: [53.0, 26.0], zoom: 4 },
    colorHex: '#f97316',
    signatories: ['Nước Nga Xô Viết (Chính phủ Bolshevik)', 'Phe Liên minh Trung tâm (Đức, Áo – Hung, Bulgaria, Ottoman)'],
    signatoryCountryIsos: ['RUS', 'DEU', 'UKR', 'POL', 'BLR', 'FIN'],
    relatedWarId: 'world-war-i',
    historicalContext:
      'Sau Cách mạng Tháng Mười năm 1917, chính quyền Bolshevik non trẻ cần hòa bình khẩn cấp để bảo vệ cách mạng trong nước và chấp nhận ký hòa ước riêng rẽ với phe Đức – Áo – Hung.',
    keyClauses: [
      'Nga Xô Viết chính thức rút khỏi Chiến tranh Thế giới thứ nhất.',
      'Nhượng quyền kiểm soát các vùng lãnh thổ rộng lớn ở Đông Âu: Phần Lan, Ba Lan, các nước Baltic, Belarus và Ukraine.',
    ],
    territorialAndGeopoliticalShift:
      'Xóa sổ Mặt trận phía Đông trong 8 tháng cuối Thế chiến I, cho phép Đức điều hàng trăm nghìn quân sang Mặt trận phía Tây, nhưng hiệp ước bị hủy bỏ ngay khi Đức đầu hàng tháng 11/1918.',
    longTermConsequences:
      'Góp phần định hình bản đồ các quốc gia độc lập Đông Âu – Baltic thế kỷ 20 và châm ngòi cho cuộc Nội chiến Nga (1918–1922).',
    affectedPoints: [
      { name: 'Brest-Litovsk (Belarus)', role: 'Pháo đài nơi ký hòa ước ngày 03/03/1918', lat: 52.09, lng: 23.7 },
      { name: 'Kyiv (Ukraine)', role: 'Vùng trọng điểm lương thực và địa chính trị Đông Âu', lat: 50.45, lng: 30.52 },
    ],
  },
  {
    id: 'camp-david-accords-1978',
    name: 'Hiệp Định Trại David — Hòa Ước Lịch Sử Đầu Tiên Giữa Một Quốc Gia Ả Rập Và Israel',
    englishOrOriginalName: 'Camp David Accords (17/09/1978)',
    category: 'world-order',
    signedDateDisplay: '17/09/1978 (Hòa ước chính thức 26/03/1979)',
    yearNumeric: 1978,
    signingLocation: { name: 'Trại David (Maryland, Hoa Kỳ)', lat: 39.64, lng: -77.46 },
    mapView: { center: [30.0, 33.5], zoom: 5 },
    colorHex: '#10b981',
    signatories: ['Tổng thống Ai Cập Anwar Sadat', 'Thủ tướng Israel Menachem Begin', 'Trung gian: Tổng thống Hoa Kỳ Jimmy Carter'],
    signatoryCountryIsos: ['EGY', 'ISR', 'USA'],
    historicalContext:
      'Sau 4 cuộc chiến tranh lớn giữa Ả Rập và Israel (1948, 1956, 1967, 1973), Tổng thống Ai Cập Anwar Sadat và Thủ tướng Israel Menachem Begin đã đàm phán bí mật 12 ngày tại Trại David dưới sự trung gian trực tiếp của Tổng thống Mỹ Jimmy Carter.',
    keyClauses: [
      'Israel rút hoàn toàn quân đội và khu định cư khỏi bán đảo Sinai, trao trả lại chủ quyền cho Ai Cập (hoàn tất năm 1982).',
      'Ai Cập trở thành quốc gia Ả Rập đầu tiên chính thức công nhận nhà nước Israel và thiết lập quan hệ ngoại giao đầy đủ.',
      'Đảm bảo quyền tự do hàng hải của tàu thuyền Israel qua Kênh đào Suez và Eo biển Tiran.',
    ],
    territorialAndGeopoliticalShift:
      'Thay đổi căn bản cục diện an ninh Trung Đông khi biên giới Ai Cập – Israel duy trì hòa bình ổn định suốt gần nửa thế kỷ.',
    longTermConsequences:
      'Anwar Sadat và Menachem Begin cùng nhận Giải Nobel Hòa bình 1978; hiệp định tạo khuôn mẫu cho Hòa ước Israel – Jordan (1994) và Hiệp định Abraham (2020).',
    affectedPoints: [
      { name: 'Bán đảo Sinai (Ai Cập)', role: 'Vùng lãnh thổ chiến lược được trao trả hòa bình cho Ai Cập', lat: 29.5, lng: 33.8 },
      { name: 'Kênh đào Suez', role: 'Tuyến hàng hải huyết mạch được đảm bảo tự do lưu thông', lat: 30.58, lng: 32.27 },
    ],
  },
];

import {
  EXTRA_CAPITAL_MIGRATION_CHAINS,
  EXTRA_WORLD_HISTORICAL_CAPITALS,
} from './worldHistoricalCapitalsSupplement';
import {
  EXTRA_CAPITAL_MIGRATION_CHAINS_WAVE2,
  EXTRA_WORLD_HISTORICAL_CAPITALS_WAVE2,
} from './worldHistoricalCapitalsWave2';

export type CapitalRegionCategory =
  | 'vietnam'
  | 'east-asia'
  | 'middle-east-south-asia'
  | 'europe-mediterranean'
  | 'africa-americas';

export interface HistoricalCapitalRecord {
  id: string;
  name: string;
  ancientNames: string;
  modernLocation: string;
  countryIso: string;
  regionCategory: CapitalRegionCategory;
  lat: number;
  lng: number;
  activePeriod: string;
  yearStart: number;
  yearEnd: number;
  peakPopulation: string;
  dynastiesHosted: string[];
  strategicGeography: string;
  urbanAndDefenseArchitecture: string;
  whyChosenAndRelocated: string;
  heritageToday: string;
  relatedWarIds: string[];
}

export interface CapitalMigrationWaypoint {
  step: number;
  capitalName: string;
  period: string;
  lat: number;
  lng: number;
  capitalId?: string;
  reasonForMove: string;
}

export interface CapitalMigrationChain {
  id: string;
  title: string;
  civilization: string;
  countryIso: string;
  color: string;
  summary: string;
  waypoints: CapitalMigrationWaypoint[];
}

export const CAPITAL_REGION_META: Record<
  CapitalRegionCategory,
  { label: string; badgeClass: string; color: string }
> = {
  vietnam: {
    label: 'Kinh Đô & Cố Đô Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    color: '#f43f5e',
  },
  'east-asia': {
    label: 'Đông Á & Đông Nam Á',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    color: '#f59e0b',
  },
  'middle-east-south-asia': {
    label: 'Trung Đông, Trung Á & Nam Á',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    color: '#10b981',
  },
  'europe-mediterranean': {
    label: 'Địa Trung Hải & Châu Âu',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    color: '#38bdf8',
  },
  'africa-americas': {
    label: 'Châu Phi & Châu Mỹ Cổ Đại',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
    color: '#a78bfa',
  },
};

export const HISTORICAL_CAPITALS: HistoricalCapitalRecord[] = [
  // ======================== VIỆT NAM (8 KINH ĐÔ & CỐ ĐÔ) ========================
  {
    id: 'phong-chau',
    name: 'Phong Châu (Kinh đô Văn Lang)',
    ancientNames: 'Bạch Hạc – Phong Châu – Nghĩa Lĩnh',
    modernLocation: 'Việt Trì – Lâm Thao, Phú Thọ, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 21.363,
    lng: 105.323,
    activePeriod: '~2879 TCN / TK 7 TCN – 258 TCN',
    yearStart: -700,
    yearEnd: -258,
    peakPopulation: '~30.000 – 50.000 cư dân vùng lõi trung du',
    dynastiesHosted: ['Thời đại Hùng Vương (18 đời Vua Hùng – Nhà nước Văn Lang)'],
    strategicGeography:
      'Tọa lạc tại ngã ba Hạc nơi hợp lưu ba dòng sông lớn (sông Hồng, sông Đà, sông Lô), lưng tựa núi Nghĩa Lĩnh và dãy Tam Đảo – Ba Vì, kiểm soát cửa ngõ chuyển tiếp từ miền núi trung du xuống châu thổ Bắc Bộ.',
    urbanAndDefenseArchitecture:
      'Kinh đô mở nương theo đồi gò trung du tránh lũ lụt châu thổ sớm; nhà sàn gỗ tre truyền thống kết hợp xưởng đúc đồng thau Đông Sơn, trống đồng nghi lễ và đồn lũy tre gỗ ven sông.',
    whyChosenAndRelocated:
      'Được chọn vì đất cao ráo dễ canh tác lúa nước sớm và hội tụ đường thủy ba sông. Năm 257 TCN, Thục Phán An Dương Vương hợp nhất Tây Âu và Lạc Việt lập nước Âu Lạc, dời đô xuống đồng bằng Cổ Loa để mở rộng không gian nông nghiệp và phòng thủ quy mô lớn hơn.',
    heritageToday:
      'Khu Di tích Lịch sử Quốc gia Đặc biệt Đền Hùng (núi Nghĩa Lĩnh, Phú Thọ) và Tín ngưỡng thờ cúng Hùng Vương được UNESCO ghi danh Di sản Văn hóa Phi vật thể Nhân loại.',
    relatedWarIds: ['bach-dang-938'],
  },
  {
    id: 'co-loa',
    name: 'Thành Cổ Loa (Loa Thành – Tư Long Thành)',
    ancientNames: 'Cổ Loa – Khả Lũ – Côn Lôn Thành',
    modernLocation: 'Đông Anh, Hà Nội, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 21.114,
    lng: 105.875,
    activePeriod: '257 TCN – 179 TCN & 939 – 965 SCN',
    yearStart: -257,
    yearEnd: 965,
    peakPopulation: '~50.000 – 80.000 người (quân đồn trú, xưởng đúc tên đồng & dân cư)',
    dynastiesHosted: [
      'Nhà Thục – Nước Âu Lạc (An Dương Vương Thục Phán)',
      'Nhà Ngô (Tiền Ngô Vương Ngô Quyền phục hưng độc lập năm 939)',
    ],
    strategicGeography:
      'Nằm ở trung tâm tam giác châu thổ sông Hồng, kết nối trực tiếp với sông Hoàng Giang, sông Cầu và sông Hồng, vừa thuận lợi cơ động thủy quân vừa án ngữ hướng tiến quân từ phương Bắc xuống.',
    urbanAndDefenseArchitecture:
      'Tòa thành đất đắp xoáy trôn ốc cổ nhất và đồ sộ nhất Đông Nam Á với 3 vòng thành khép kín (Thành Ngoại chu vi 8 km, Thành Trung 6,5 km, Thành Nội 1,65 km), hào nước sâu thông sông Hoàng Giang, ụ hỏa hồi và kho đúc hàng vạn mũi tên đồng ba cạnh Cầu Vực dùng cho nỏ Liên Châu.',
    whyChosenAndRelocated:
      'An Dương Vương chọn Cổ Loa để làm bàn đạp kiểm soát toàn bộ đồng bằng sông Hồng; năm 939 Ngô Quyền sau đại thắng Bạch Đằng tái định đô tại Cổ Loa để nối tiếp chính thống Âu Lạc. Đến năm 968, Đinh Bộ Lĩnh dời về Hoa Lư hiểm trở để dựa vào núi đá vôi phòng thủ trước nguy cơ Bắc Tống.',
    heritageToday:
      'Khu Di tích Quốc gia Đặc biệt Cổ Loa (Đông Anh, Hà Nội) còn bảo tồn rõ ba vòng lũy đất đắp, đền thờ An Dương Vương, giếng Ngọc và trống đồng Cổ Loa.',
    relatedWarIds: ['bach-dang-938'],
  },
  {
    id: 'van-xuan-long-bien',
    name: 'Kinh đô Vạn Xuân – Cửa sông Tô Lịch & Long Biên',
    ancientNames: 'Long Uyên – Long Biên – Cửa sông Tô Lịch',
    modernLocation: 'Hà Nội – Thuận Thành (Bắc Ninh), Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 21.045,
    lng: 105.842,
    activePeriod: '544 – 602 SCN',
    yearStart: 544,
    yearEnd: 602,
    peakPopulation: '~60.000 – 100.000 người vùng đô hội Giao Châu',
    dynastiesHosted: ['Nhà Tiền Lý – Nước Vạn Xuân (Lý Nam Đế, Triệu Việt Vương, Hậu Lý Nam Đế)'],
    strategicGeography:
      'Kiểm soát nút giao thủy bộ sông Hồng – sông Tô Lịch và vùng trung tâm Luy Lâu – Long Biên, nơi giao thoa thương mại và Phật giáo lớn nhất Giao Châu.',
    urbanAndDefenseArchitecture:
      'Thành gỗ đất kết hợp doanh trại thủy bộ tại cửa sông Tô Lịch, chùa Khai Quốc (chùa Trấn Quốc tiền thân) được dựng ngay bên bờ sông Hồng như biểu tượng độc lập văn hóa – tâm linh của nhà nước Vạn Xuân.',
    whyChosenAndRelocated:
      'Lý Bí xưng Lý Nam Đế năm 544, đặt niên hiệu Thiên Đức, dựng điện Vạn Thọ tại cửa sông Tô Lịch để khẳng định chủ quyền đế hiệu ngang hàng phương Bắc. Sau cuộc xâm lược của nhà Tùy năm 602, trung tâm hành chính bị chuyển sang thành Tống Bình / Đại La.',
    heritageToday:
      'Chùa Trấn Quốc (tiền thân là chùa Khai Quốc thời Lý Nam Đế) bên Hồ Tây và di tích thành cổ Luy Lâu – Long Biên.',
    relatedWarIds: ['bach-dang-938'],
  },
  {
    id: 'hoa-lu',
    name: 'Cố đô Hoa Lư (Kinh đô Đại Cồ Việt)',
    ancientNames: 'Hoa Lư Đô – Trường Yên',
    modernLocation: 'Hoa Lư, Ninh Bình, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 20.284,
    lng: 105.907,
    activePeriod: '968 – 1010 SCN (42 năm)',
    yearStart: 968,
    yearEnd: 1010,
    peakPopulation: '~40.000 – 70.000 người trong thung lũng thành đá',
    dynastiesHosted: [
      'Nhà Đinh (Đinh Tiên Hoàng, Đinh Phế Đế: 968 – 980)',
      'Nhà Tiền Lê (Lê Đại Hành, Lê Trung Tông, Lê Long Đĩnh: 980 – 1009)',
      'Nhà Lý năm đầu (Lý Thái Tổ trước khi ban Chiếu dời đô năm 1010)',
    ],
    strategicGeography:
      '"Thành đá thiên nhiên" có một không hai: hàng chục ngọn núi đá vôi karst dựng đứng làm tường thành tự nhiên, nối liền nhau bởi 10 đoạn tường thành đất gạch nhân tạo cao 8–10 m, bao bọc bởi sông Hoàng Long và hệ thống hang động xuyên thủy.',
    urbanAndDefenseArchitecture:
      'Gồm Thành Đông (khu triều nghi, cung điện cột gỗ dát vàng bạc thời Lê Đại Hành), Thành Tây (khu hậu cần, nuôi quân) và Thành Nam, tổng diện tích hơn 300 ha; cực kỳ lợi hại cho phòng thủ chống kỵ binh – bộ binh nhà Tống năm 981.',
    whyChosenAndRelocated:
      'Đinh Tiên Hoàng chọn Hoa Lư vì đất quê hương hiểm yếu, phù hợp bảo toàn lực lượng quốc gia non trẻ vừa chấm dứt loạn 12 sứ quân. Năm 1010, khi thế nước Đại Cồ Việt đã vững mạnh, Lý Thái Tổ viết "Chiếu dời đô" rời Hoa Lư chật hẹp ra Đại La (Thăng Long) rộng lớn để mưu toan nghiệp lớn muôn đời.',
    heritageToday:
      'Cố đô Hoa Lư nằm trong Quần thể Danh thắng Tràng An – Di sản Thế giới Hỗn hợp (Văn hóa & Thiên nhiên) đầu tiên của Đông Nam Á được UNESCO công nhận.',
    relatedWarIds: ['bach-dang-938', 'song-dai-viet-war-1075'],
  },
  {
    id: 'thang-long-dong-kinh',
    name: 'Hoàng thành Thăng Long – Đông Kinh – Hà Nội',
    ancientNames: 'Tống Bình – Đại La – Thăng Long – Đông Đô – Đông Kinh – Bắc Thành – Hà Nội',
    modernLocation: 'Ba Đình – Hoàn Kiếm, Thủ đô Hà Nội, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 21.035,
    lng: 105.84,
    activePeriod: '1010 – 1802 & 1945 – nay (Hơn 1.000 năm văn hiến)',
    yearStart: 1010,
    yearEnd: 2026,
    peakPopulation: '~150.000 – 300.000 thời Lê – Trịnh (Kẻ Chợ 36 phố phường); >8,5 triệu hiện đại',
    dynastiesHosted: [
      'Nhà Lý (1010 – 1225)',
      'Nhà Trần (1225 – 1400, cùng hành cung Thiên Trường)',
      'Nhà Hậu Lê Sơ (1428 – 1527) & Nhà Mạc (1527 – 1592)',
      'Nhà Lê Trung Hưng – Phủ Chúa Trịnh (1593 – 1789)',
      'Thủ đô nước Việt Nam Dân chủ Cộng hòa & CHXHCN Việt Nam (1945 – nay)',
    ],
    strategicGeography:
      'Đúng như lời Chiếu dời đô của Lý Thái Tổ (1010): "Ở vào nơi trung tâm trời đất, được cái thế rồng cuộn hổ ngồi, đã đúng ngôi Nam Bắc Đông Tây, lại tiện hướng nhìn sông dựa núi; địa thế rộng mà bằng, đất đai cao mà thoáng". Sông Hồng bao phía Đông Bắc, sông Tô Lịch và Hồ Tây hộ vệ Tây Nam.',
    urbanAndDefenseArchitecture:
      'Cấu trúc "Tam trùng thành quách": Vòng ngoài là La Thành (Đại La) vừa là tường lũy vừa là đê chống lũ sông Hồng; vòng giữa là Hoàng Thành (nơi đặt các cơ quan lục bộ, Quốc Tử Giám) và thị dân Kẻ Chợ 36 phố phường; vòng trong cùng là Cấm Thành (Long Phượng Thành với Điện Kính Thiên, Đoan Môn, Hậu Lâu). Cuối TK 18–19 được cải tạo thêm theo kiểu thành Vauban hình sao.',
    whyChosenAndRelocated:
      'Là trung tâm chính trị – kinh tế – văn hóa xuyên suốt Đại Việt. Từng trải qua 3 lần thực hiện kế "Thanh dã" (vườn không nhà trống) đánh bại Mông – Nguyên (1258, 1285, 1288), cuộc vây hãm Đông Quan 1427 và đại thắng Ngọc Hồi – Đống Đa mùa xuân Kỷ Dậu 1789. Năm 1802 Vua Gia Long thống nhất đất nước dời kinh đô vào Phú Xuân – Huế ở trung điểm Bắc – Nam; năm 1945 Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập đưa Hà Nội trở lại làm Thủ đô.',
    heritageToday:
      'Khu Trung tâm Hoàng thành Thăng Long – Hà Nội (Di sản Văn hóa Thế giới UNESCO năm 2010) với các tầng khảo cổ chồng xếp liên tục suốt 13 thế kỷ từ Đại La đến Lý – Trần – Lê – Nguyễn.',
    relatedWarIds: [
      'song-dai-viet-war-1075',
      'dai-viet-mongol-wars',
      'lam-son-uprising',
      'tay-son-qing-war',
      'first-indochina-dien-bien-phu',
    ],
  },
  {
    id: 'tay-do-vinh-loc',
    name: 'Thành Nhà Hồ – Tây Đô (An Tôn)',
    ancientNames: 'Tây Đô – Tây Giai Thành – An Tôn Thành',
    modernLocation: 'Vĩnh Lộc, Thanh Hóa, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 20.078,
    lng: 105.606,
    activePeriod: '1397 – 1407 SCN',
    yearStart: 1397,
    yearEnd: 1407,
    peakPopulation: '~60.000 – 90.000 người trong nội thành và La Thành rộng 155 ha',
    dynastiesHosted: ['Cuối Nhà Trần (1397 – 1400) & Nhà Hồ – Quốc hiệu Đại Ngu (1400 – 1407)'],
    strategicGeography:
      'Nằm giữa đồng bằng hẹp kẹp bởi hai con sông lớn (sông Mã phía Tây Bắc, sông Bưởi phía Đông Nam) và bao quanh bởi dãy núi Đốn Sơn – Xuân Đài – Trác Phong, tạo thế phòng ngự chiều sâu khi họa xâm lăng nhà Minh từ phương Bắc ập xuống.',
    urbanAndDefenseArchitecture:
      'Kiệt tác kiến trúc đá độc nhất vô nhị ở Đông Á: xây thần tốc chỉ trong 3 tháng mùa xuân năm 1397 bằng hàng vạn khối đá vôi xanh khổng lồ nặng từ 10 đến 26 tấn được đục đẽo vuông vức, ghép khít tuyệt đối với nhau theo nguyên lý khóa trọng lực mà không cần bất kỳ chất kết dính nào; 4 cổng vòm cuốn đá (Nam, Bắc, Đông, Tây) kết hợp La Thành đất dài gần 10 km trồng tre gai và đàn tế Nam Giao Đốn Sơn.',
    whyChosenAndRelocated:
      'Hồ Quý Ly chủ trương dời đô từ Thăng Long vào Tây Đô để chuẩn bị kháng chiến lâu dài chống Minh Thành Tổ Chu Đệ và thoát khỏi thế lực quý tộc cũ ở Thăng Long. Sau thất bại năm 1407 và thắng lợi Khởi nghĩa Lam Sơn năm 1428, Lê Thái Tổ khôi phục Đông Kinh (Thăng Long) làm Quốc đô, còn Lam Kinh – Thanh Hóa trở thành Tây Kinh.',
    heritageToday:
      'Di sản Văn hóa Thế giới UNESCO Thành Nhà Hồ (công nhận năm 2011) – tòa thành đá thế kỷ 14 nguyên vẹn bậc nhất Đông Nam Á.',
    relatedWarIds: ['jingnan-campaign', 'lam-son-uprising'],
  },
  {
    id: 'hoang-de-phuong-hoang',
    name: 'Thành Hoàng Đế (Quy Nhơn) & Phượng Hoàng Trung Đô (Nghệ An)',
    ancientNames: 'Đồ Bàn – Chà Bàn – Thành Hoàng Đế & Phượng Hoàng Trung Đô',
    modernLocation: 'An Nhơn (Bình Định) & Núi Quyết – TP. Vinh (Nghệ An), Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 13.889,
    lng: 109.108,
    activePeriod: '1778 – 1793 (Triều Tây Sơn)',
    yearStart: 1778,
    yearEnd: 1793,
    peakPopulation: '~50.000 – 80.000 quân dân kinh kỳ Tây Sơn',
    dynastiesHosted: [
      'Triều Tây Sơn – Thái Đức Hoàng đế Nguyễn Nhạc (Thành Hoàng Đế 1778 – 1793)',
      'Quang Trung Hoàng đế Nguyễn Huệ (Dự án kiến thiết Phượng Hoàng Trung Đô 1788 – 1792)',
    ],
    strategicGeography:
      'Thành Hoàng Đế kế thừa kinh đô Đồ Bàn (Vijaya) của Champa gần cảng Thị Nại chiến lược. Trong khi đó, Phượng Hoàng Trung Đô dưới chân núi Dũng Quyết (Nghệ An) được Hoàng đế Quang Trung quy hoạch ở đúng trung điểm khoảng cách giữa Thăng Long và Phú Xuân, tựa núi Hồng Lĩnh, nhìn ra sông Lam và biển Đông.',
    urbanAndDefenseArchitecture:
      'Thành Hoàng Đế có ba vòng thành Ngoại – Nội – Tử Cấm Thành bằng đá ong và gạch Chăm gia cố thêm pháo đài Tây Sơn. Phượng Hoàng Trung Đô được đắp lũy đất đá tam giác nối núi Kỳ Lân – Phượng Hoàng – Dũng Quyết.',
    whyChosenAndRelocated:
      'Hoàng đế Quang Trung quyết định xây dựng Phượng Hoàng Trung Đô sau khi đại phá 29 vạn quân Thanh năm 1789 nhằm đặt thủ đô ở trung tâm đất nước thống nhất. Tuy nhiên nhà vua đột ngột băng hà năm 1792 khi công trình chưa kịp hoàn tất, triều Cảnh Thịnh tiếp tục đóng ở Phú Xuân.',
    heritageToday:
      'Di tích Thành Hoàng Đế (An Nhơn, Bình Định) và Khu Di tích Quốc gia Phượng Hoàng Trung Đô – Đền thờ Hoàng đế Quang Trung trên núi Dũng Quyết (TP. Vinh, Nghệ An).',
    relatedWarIds: ['tay-son-qing-war'],
  },
  {
    id: 'phu-xuan-hue',
    name: 'Kinh đô Phú Xuân – Kinh thành Huế',
    ancientNames: 'Thuận Hóa – Phú Xuân – Kinh sư Huế',
    modernLocation: 'Thành phố Huế, Việt Nam',
    countryIso: 'VNM',
    regionCategory: 'vietnam',
    lat: 16.469,
    lng: 107.578,
    activePeriod: '1687 – 1945 (Thủ phủ Chúa Nguyễn, Kinh đô Tây Sơn & 13 đời Hoàng đế Triều Nguyễn)',
    yearStart: 1687,
    yearEnd: 1945,
    peakPopulation: '~120.000 – 160.000 cư dân & quan binh kinh thành thế kỷ 19',
    dynastiesHosted: [
      'Các Chúa Nguyễn Đàng Trong (Thủ phủ Phú Xuân từ 1687 & Đô thành 1738 – 1775)',
      'Triều Tây Sơn (Hoàng đế Quang Trung & Cảnh Thịnh: 1788 – 1801)',
      'Triều Nguyễn – Quốc hiệu Việt Nam / Đại Nam (13 đời vua từ Gia Long đến Bảo Đại: 1802 – 1945)',
    ],
    strategicGeography:
      'Nằm ở trung độ của dải đất chữ S từ ải Nam Quan đến mũi Cà Mau. Địa thế phong thủy bậc thầy: núi Ngự Bình làm tiền án, hai cồn Hến ("tả thanh long") và Dã Viên ("hữu bạch hổ") uốn quanh dòng sông Hương thơ mộng làm minh đường, dãy Trường Sơn hùng vĩ che chở phía Tây và cửa biển Thuận An – Tư Hiền bảo vệ hướng Đông.',
    urbanAndDefenseArchitecture:
      'Sự kết hợp độc đáo giữa quy hoạch cung điện Á Đông cổ điển (Kinh Thành – Hoàng Thành – Tử Cấm Thành với Ngọ Môn, Điện Thái Hòa) và nghệ thuật pháo đài phòng thủ hình sao kiểu Vauban châu Âu với chu vi Kinh thành gần 10 km, 24 pháo đài (kỳ đài, pháo nhãn), 10 cửa thành đường bộ, 2 cửa đường thủy và hệ thống hộ thành hào ngoằn ngoèo liên hoàn.',
    whyChosenAndRelocated:
      'Năm 1802 Vua Gia Long thống nhất lãnh thổ rộng lớn từ Bắc chí Nam nên chọn Phú Xuân – đất phát tích của các Chúa Nguyễn nằm ở trung tâm đất nước – để điều hành cả Bắc Thành lẫn Gia Định Thành. Ngày 30/08/1945, Vua Bảo Đại thoái vị tại Ngọ Môn Huế, khép lại chế độ quân chủ và trao ấn kiếm cho Chính phủ Cách mạng Lâm thời đóng thủ đô tại Hà Nội.',
    heritageToday:
      'Quần thể Di tích Cố đô Huế – Di sản Văn hóa Thế giới đầu tiên của Việt Nam được UNESCO công nhận (1993), cùng Nhã nhạc Cung đình Huế và Mộc bản – Châu bản Triều Nguyễn.',
    relatedWarIds: ['tay-son-qing-war', 'first-indochina-dien-bien-phu', 'vietnam-war'],
  },

  // ======================== ĐÔNG Á & ĐÔNG NAM Á (9 KINH ĐÔ) ========================
  {
    id: 'changan-xian',
    name: 'Trường An & Hàm Dương (Tây An)',
    ancientNames: 'Phong Hào – Hàm Dương – Trường An – Đại Hưng Thành – Tây An',
    modernLocation: 'Tây An, tỉnh Thiểm Tây, Trung Quốc',
    countryIso: 'CHN',
    regionCategory: 'east-asia',
    lat: 34.265,
    lng: 108.954,
    activePeriod: '1046 TCN – 904 SCN (Kinh đô của 13 triều đại Trung Hoa)',
    yearStart: -1046,
    yearEnd: 904,
    peakPopulation: '~1.000.000 – 1.200.000 người (Đô thị đông dân nhất thế giới thế kỷ 7–8 thời Thịnh Đường)',
    dynastiesHosted: ['Tây Chu', 'Tần (Hàm Dương)', 'Tây Hán', 'Tân, Tiền Triệu, Tiền Tần, Tây Ngụy, Bắc Chu', 'Tùy (Đại Hưng)', 'Đường (Trường An 618 – 904)'],
    strategicGeography:
      'Nằm giữa bồn địa Quan Trung màu mỡ ("Tứ quan chi trung"), được bốn cửa ải thiên hiểm bao bọc (Hàm Cốc Quan phía Đông, Vũ Quan phía Nam, Tán Quan phía Tây, Tiêu Quan phía Bắc), sông Vị Hà chảy ngang phía Bắc và dãy Tần Lĩnh chắn phía Nam – thế "tiến khả dĩ công, thoái khả dĩ thủ".',
    urbanAndDefenseArchitecture:
      'Trường An thời Tùy – Đường rộng tới 84 km² (lớn gấp 7 lần thành Constantinople đương thời), quy hoạch bàn cờ đối xứng hoàn hảo với đại lộ Chu Tước rộng 150 m chạy dọc trục Bắc – Nam, Cung Thái Cực – Cung Đại Minh đồ sộ, 108 phường dân cư khép kín và hai khu chợ Đông Thị – Tây Thị quy tụ thương nhân Ba Tư, Ả Rập, Sogdiana, Nhật Bản.',
    whyChosenAndRelocated:
      'Là điểm khởi đầu phía Đông của Con đường Tơ lụa và pháo đài quân sự số một Quan Trung. Tuy nhiên từ sau Loạn An Sử (755–763), vùng Quan Trung suy kiệt lương thực, kênh vận tải từ Giang Nam lên quá xa và hiểm trở. Năm 904 Chu Ôn đốt phá Trường An ép Đường Chiêu Tông dời sang Lạc Dương; từ đó các triều đại Trung Hoa chuyển hẳn kinh đô sang phía Đông (Khai Phong, Hàng Châu, Nam Kinh, Bắc Kinh) gần Đại Vận Hà.',
    heritageToday:
      'Di sản UNESCO Lăng mộ Tần Thủy Hoàng & Đội quân Đất nung, Tháp Đại Nhạn, Tường thành cổ Tây An và nền Cung Đại Minh.',
    relatedWarIds: ['qin-unification-wars', 'chu-han-contention', 'han-xiongnu-war', 'an-lushan-rebellion'],
  },
  {
    id: 'luoyang',
    name: 'Lạc Dương (Thần Đô Trung Nguyên)',
    ancientNames: 'Lạc Ấp – Đông Đô – Thần Đô – Tây Kinh',
    modernLocation: 'Lạc Dương, tỉnh Hà Nam, Trung Quốc',
    countryIso: 'CHN',
    regionCategory: 'east-asia',
    lat: 34.619,
    lng: 112.454,
    activePeriod: '770 TCN – 937 SCN (13 triều đại đóng đô)',
    yearStart: -770,
    yearEnd: 937,
    peakPopulation: '~500.000 – 1.000.000 người (thời Bắc Ngụy & Võ Tắc Thiên)',
    dynastiesHosted: ['Đông Chu (Xuân Thu – Chiến Quốc)', 'Đông Hán', 'Tào Ngụy', 'Tây Tấn', 'Bắc Ngụy (Hiếu Văn Đế Hán hóa)', 'Võ Chu (Thần Đô)', 'Hậu Đường'],
    strategicGeography:
      'Nằm ở thung lũng sông Lạc – sông Y giữa trung tâm bình nguyên Trung Nguyên ("Thiên hạ chi trung"), giao điểm vận tải đường thủy Hoàng Hà và hệ thống kênh đào Tùy Đường.',
    urbanAndDefenseArchitecture:
      'Kinh thành Bắc Ngụy với hơn 1.300 ngôi chùa Phật giáo, hang đá Long Môn tạc hàng chục vạn tượng Phật, Minh Đường – Thiên Đường cao vút thời Võ Tắc Thiên.',
    whyChosenAndRelocated:
      'Dễ vận chuyển lương thực từ đồng bằng Hoa Bắc hơn Trường An. Sau thời Ngũ Đại Thập Quốc, Lạc Dương nhường vị thế cho Khai Phong nằm ngay trên trục Đại Vận Hà thông xuống Giang Nam.',
    heritageToday:
      'Hang đá Long Môn (Di sản UNESCO), Chùa Bạch Mã (ngôi chùa Phật giáo đầu tiên ở Trung Quốc lập năm 68 SCN) và phế tích thành Hán – Ngụy Lạc Dương.',
    relatedWarIds: ['wu-yue-spring-autumn', 'three-kingdoms-war', 'five-dynasties-ten-kingdoms-wars'],
  },
  {
    id: 'kaifeng-linan',
    name: 'Biện Kinh (Khai Phong) & Lâm An (Hàng Châu)',
    ancientNames: 'Đại Lương – Biện Châu – Đông Kinh Khai Phong & Lâm An Phủ',
    modernLocation: 'Khai Phong (Hà Nam) & Hàng Châu (Chiết Giang), Trung Quốc',
    countryIso: 'CHN',
    regionCategory: 'east-asia',
    lat: 34.797,
    lng: 114.307,
    activePeriod: '907 – 1279 (Ngũ Đại, Bắc Tống 960–1127 & Nam Tống 1127–1279)',
    yearStart: 907,
    yearEnd: 1279,
    peakPopulation: '~1.200.000 – 1.500.000 người (Cả Biện Kinh lẫn Lâm An đều là siêu đô thị thương mại lớn nhất thế giới TK 11–13)',
    dynastiesHosted: ['Hậu Lương, Hậu Tấn, Hậu Hán, Hậu Chu', 'Bắc Tống (Biện Kinh)', 'Nam Tống (Hàng Châu – Lâm An)'],
    strategicGeography:
      'Biện Kinh nằm ngay nút giao kênh Biện Hà với Hoàng Hà – huyết mạch vận lương từ Giang Nam, không có núi hiểm che chở nên buộc nhà Bắc Tống phải duy trì đội quân thường trực khổng lồ. Lâm An (Hàng Châu) tựa Tây Hồ và sông Tiền Đường, trung tâm tơ lụa – hải thương giàu bậc nhất phương Đông.',
    urbanAndDefenseArchitecture:
      'Phá bỏ hoàn toàn chế độ phường đóng cửa ban đêm thời Đường: cửa hiệu, chợ đêm, trà lầu, xưởng in mộc bản, ngân hàng tiền giấy Giao Tử hoạt động suốt ngày đêm – được khắc họa sống động trong bức quốc bảo "Thanh Minh Thượng Hà Đồ".',
    whyChosenAndRelocated:
      'Sự kiện Tĩnh Khang chi biến (1127) khi kỵ binh Nữ Chân nhà Kim tràn qua đồng bằng không núi chắn bắt hai vua Huy Tông – Khâm Tông khiến nhà Tống phải Nam độ dời đô xuống Lâm An (Hàng Châu) cho đến khi thất thủ trước quân Nguyên năm 1279.',
    heritageToday:
      'Tây Hồ Hàng Châu & Đại Vận Hà Trung Hoa (Di sản Thế giới UNESCO), Công viên Thanh Minh Thượng Hà Viên và Tháp Sắt Khai Phong.',
    relatedWarIds: ['five-dynasties-ten-kingdoms-wars', 'song-dai-viet-war-1075', 'mongol-conquests'],
  },
  {
    id: 'nanjing',
    name: 'Kim Lăng – Kiến Khang – Nam Kinh',
    ancientNames: 'Kiến Nghiệp – Kiến Khang – Kim Lăng – Ứng Thiên Phủ – Thiên Kinh – Nam Kinh',
    modernLocation: 'Nam Kinh, tỉnh Giang Tô, Trung Quốc',
    countryIso: 'CHN',
    regionCategory: 'east-asia',
    lat: 32.06,
    lng: 118.796,
    activePeriod: '229 – 1949 (Kinh đô Lục Triều, Hồng Vũ Nhà Minh, Thái Bình Thiên Quốc & Trung Hoa Dân Quốc)',
    yearStart: 229,
    yearEnd: 1949,
    peakPopulation: '~1.000.000 người thời Minh Thái Tổ Chu Nguyên Chương (Đô thị tường thành dài nhất thế giới TK 14)',
    dynastiesHosted: [
      'Đông Ngô (Tôn Quyền 229–280), Đông Tấn & Nam Triều (Lưu Tống, Nam Tề, Lương, Trần)',
      'Nam Đường',
      'Nhà Minh thời đầu (Minh Thái Tổ, Minh Huệ Tông: 1368 – 1421)',
      'Thái Bình Thiên Quốc (Thiên Kinh 1853–1864) & Trung Hoa Dân Quốc (1912, 1927–1949)',
    ],
    strategicGeography:
      '"Chung Sơn long bàn, Thạch Đầu hổ cứ" (núi Tử Kim như rồng cuộn, núi Thạch Đầu như hổ ngồi), dựa vào hào nước thiên nhiên mênh mông của sông Trường Giang để bảo vệ miền Giang Nam trù phú.',
    urbanAndDefenseArchitecture:
      'Tường thành gạch Nam Kinh thời Minh Thái Tổ dài tới 35,3 km (hiện còn 25 km nguyên vẹn – tường thành đô thị cổ dài nhất thế giới), gồm 4 vòng (Cung thành, Hoàng thành, Kinh thành, Ngoại quách) xây từ 350 triệu viên gạch đóng dấu tên thợ.',
    whyChosenAndRelocated:
      'Chu Nguyên Chương định đô ở Ứng Thiên (Nam Kinh) năm 1368 vì là căn cứ phát tích giàu có. Tuy nhiên sau Chiến dịch Tĩnh Nan (1399–1402), Minh Thành Tổ Chu Đệ quyết định dời đô lên Bắc Kinh năm 1421 ("Thiên tử thủ quốc môn" – Hoàng đế trực tiếp trấn giữ cửa ngõ biên thùy phía Bắc chống Mông Cổ).',
    heritageToday:
      'Minh Hiếu Lăng (Di sản UNESCO), Tường thành Minh Nam Kinh, Lăng Tôn Trung Sơn và Sông Tần Hoài.',
    relatedWarIds: ['three-kingdoms-war', 'battle-of-fei-river-383', 'jingnan-campaign', 'taiping-rebellion'],
  },
  {
    id: 'beijing',
    name: 'Đại Đô – Tử Cấm Thành Bắc Kinh',
    ancientNames: 'Kế Thành – Yên Kinh – Trung Đô – Đại Đô (Khanbaliq) – Bắc Bình – Bắc Kinh',
    modernLocation: 'Thủ đô Bắc Kinh, Trung Quốc',
    countryIso: 'CHN',
    regionCategory: 'east-asia',
    lat: 39.916,
    lng: 116.397,
    activePeriod: '1153 – nay (Kim Trung Đô, Nguyên Đại Đô, Minh, Thanh & Hiện đại)',
    yearStart: 1153,
    yearEnd: 2026,
    peakPopulation: '~1.100.000 thời Càn Long (TK 18); >21,8 triệu hiện đại',
    dynastiesHosted: ['Nước Yên', 'Nhà Kim (Trung Đô)', 'Nhà Nguyên – Hốt Tất Liệt (Đại Đô 1271–1368)', 'Nhà Minh (từ Vĩnh Lạc 1421–1644)', 'Nhà Thanh (1644–1912)', 'CHND Trung Hoa (1949–nay)'],
    strategicGeography:
      'Nằm ở đỉnh phía Bắc đồng bằng Hoa Bắc, lưng tựa dãy Yên Sơn – Quân Đô Sơn với Vạn Lý Trường Thành (Cư Dung Quan, Bát Đạt Lĩnh) che chắn thảo nguyên Mông Cổ và hành lang Sơn Hải Quan nối sang Mãn Châu.',
    urbanAndDefenseArchitecture:
      'Trục trung tâm Bắc – Nam dài 7,8 km từ Vĩnh Định Môn qua Thiên An Môn, Tử Cấm Thành (Cố Cung rộng 72 ha với 9.999,5 gian phòng dành cho 24 vị Hoàng đế Minh – Thanh), Cảnh Sơn đến Tháp Chuông – Tháp Trống, kết hợp Đàn Thiên Đàn ở phía Nam và Di Hòa Viên ở Tây Bắc.',
    whyChosenAndRelocated:
      'Là bàn đạp thống hợp cả văn minh nông nghiệp Trung Nguyên lẫn thảo nguyên du mục Mông – Mãn, được nuôi sống nhờ Đại Vận Hà dài 1.794 km vận lương từ Hàng Châu lên thẳng Thông Châu – Bắc Kinh.',
    heritageToday:
      'Tử Cấm Thành (Cố Cung), Thiên Đàn, Di Hòa Viên, Thập Tam Lăng và Trục Trung tâm Bắc Kinh đều là Di sản Thế giới UNESCO.',
    relatedWarIds: ['mongol-conquests', 'jingnan-campaign', 'tay-son-qing-war', 'first-opium-war', 'world-war-ii'],
  },
  {
    id: 'kyoto-heian',
    name: 'Heian-kyō (Cố đô Kyoto)',
    ancientNames: 'Heian-kyō (Bình An Kinh) – Miyako – Kinh Đô (Kyoto)',
    modernLocation: 'Kyoto, vùng Kansai, Nhật Bản',
    countryIso: 'JPN',
    regionCategory: 'east-asia',
    lat: 35.011,
    lng: 135.768,
    activePeriod: '794 – 1869 (Kinh đô Hoàng gia Nhật Bản suốt 1.075 năm)',
    yearStart: 794,
    yearEnd: 1869,
    peakPopulation: '~400.000 – 450.000 người thời Edo',
    dynastiesHosted: ['Thời kỳ Heian (Thiên Hoàng Kanmu định đô năm 794)', 'Mạc phủ Muromachi / Ashikaga', 'Hoàng cung Thiên Hoàng đến Minh Trị Duy Tân 1869'],
    strategicGeography:
      'Nằm trong lòng chảo Yamashiro được núi bao bọc ba mặt Bắc – Đông – Tây ("Sơn thủy tứ thần tương ứng"), có sông Kamo và sông Katsura chảy qua thông xuống vịnh Osaka.',
    urbanAndDefenseArchitecture:
      'Mô phỏng quy hoạch ô bàn cờ đối xứng của Trường An nhà Đường nhưng không xây tường thành bao quanh toàn đô thị; nổi bật với Hoàng cung Kyoto (Gosho), thành Nijō của Mạc phủ Tokugawa, Chùa Vàng Kinkaku-ji, Chùa Bạc Ginkaku-ji và hơn 1.600 ngôi chùa Phật giáo cùng 400 đền Thần đạo Shinto.',
    whyChosenAndRelocated:
      'Thiên Hoàng Kanmu rời Nara lên Heian-kyō năm 794 để thoát khỏi ảnh hưởng chính trị quá lớn của các đại tự viện Phật giáo Nara. Sau cuộc Minh Trị Duy Tân năm 1868–1869, Thiên Hoàng Minh Trị dời giá sang thành Edo và đổi tên thành Tokyo (Đông Kinh) để lãnh đạo công cuộc công nghiệp hóa hướng ra Thái Bình Dương.',
    heritageToday:
      'Quần thể Di tích Lịch sử Cố đô Kyoto (17 điểm di sản UNESCO), thành phố hiếm hoi thoát khỏi bom đạn Thế chiến II nhờ giá trị văn hóa vô giá.',
    relatedWarIds: ['sengoku-jidai-sekigahara', 'imjin-war'],
  },
  {
    id: 'edo-tokyo',
    name: 'Thành Edo – Thủ đô Tokyo',
    ancientNames: 'Edo (Giang Hộ) – Tōkyō (Đông Kinh)',
    modernLocation: 'Thủ đô Tokyo, Nhật Bản',
    countryIso: 'JPN',
    regionCategory: 'east-asia',
    lat: 35.685,
    lng: 139.752,
    activePeriod: '1603 – nay (Trung tâm Mạc phủ Tokugawa & Thủ đô Đế quốc / Quốc gia Nhật Bản)',
    yearStart: 1603,
    yearEnd: 2026,
    peakPopulation: '>1.000.000 người năm 1720 (Đô thị lớn nhất thế giới đầu TK 18); ~37 triệu vùng đại đô thị hiện đại',
    dynastiesHosted: ['Mạc phủ Tokugawa / Thời kỳ Edo (1603 – 1867)', 'Hoàng thất Nhật Bản từ Minh Trị đến Lệnh Hòa (1868 – nay)'],
    strategicGeography:
      'Chiếm lĩnh đồng bằng Kantō rộng lớn nhất quần đảo Nhật Bản và vịnh Tokyo kín gió, thuận lợi kết nối hải thương Thái Bình Dương.',
    urbanAndDefenseArchitecture:
      'Lâu đài Edo (nay là Hoàng cung Tokyo) là thành lũy lớn nhất lịch sử Nhật Bản với hệ thống hào xoáy ốc hai lớp dài hàng chục km, tường đá khổng lồ chống động đất và mạng lưới khu phố võ sĩ (Yamanote) tách biệt với phố thị thương nhân – nghệ thuật Ukiyo-e (Shitamachi).',
    whyChosenAndRelocated:
      'Sau đại thắng Sekigahara (1600), Tokugawa Ieyasu đặt bản doanh Mạc phủ tại Edo và áp đặt chế độ "Sankin-kōtai" (luân phiên chầu hầu) buộc hơn 250 lãnh chúa Daimyō xây dinh thự ở Edo, biến làng chài nhỏ thành siêu đô thị 1 triệu dân. Năm 1868 Thiên Hoàng Minh Trị tiếp quản thành Edo làm Hoàng cung Đông Kinh.',
    heritageToday:
      'Hoàng cung Tokyo (nền thành cổ Edo), cổng Sakurada-mon, đền Sensō-ji Asakusa và trung tâm đại đô thị kinh tế công nghệ hàng đầu thế giới.',
    relatedWarIds: ['sengoku-jidai-sekigahara', 'russo-japanese-war', 'pearl-harbor-pacific-opening', 'world-war-ii'],
  },
  {
    id: 'angkor-yasodharapura',
    name: 'Angkor – Yasodharapura & Angkor Thom',
    ancientNames: 'Yasodharapura – Angkor Thom (Đại Đô Thị)',
    modernLocation: 'Siem Reap, Campuchia',
    countryIso: 'KHM',
    regionCategory: 'east-asia',
    lat: 13.441,
    lng: 103.859,
    activePeriod: '889 – 1431 SCN (Đế chế Khmer)',
    yearStart: 889,
    yearEnd: 1431,
    peakPopulation: '~750.000 – 900.000 cư dân (Đô thị nông – thủy lợi tiền công nghiệp rộng nhất thế giới: ~1.000 km²)',
    dynastiesHosted: ['Đế chế Khmer (Từ Yasovarman I, Suryavarman II đến Jayavarman VII)'],
    strategicGeography:
      'Nằm giữa đồng bằng bắc Biển Hồ (Tonlé Sap – hồ nước ngọt giàu tôm cá nhất Đông Nam Á) và dãy núi thiêng Phnom Kulen cung cấp nguồn nước ngọt cùng đá sa thạch xây đền.',
    urbanAndDefenseArchitecture:
      'Thành phố thủy lực vĩ đại với các hồ chứa nước nhân tạo khổng lồ (Tây Baray dài 8 km × rộng 2,1 km), mạng lưới kênh đào tưới tiêu 3 vụ lúa/năm, đền núi Angkor Wat rộng 162,6 ha và kinh thành vuông Angkor Thom cạnh 3 km có hào rộng 100 m bao quanh đền Bayon 216 gương mặt đá.',
    whyChosenAndRelocated:
      'Sức mạnh thủy lợi giúp Angkor nuôi sống gần một triệu người. Tuy nhiên biến đổi khí hậu cực đoan thế kỷ 14–15 (siêu hạn hán xen siêu lũ làm vỡ hệ thống kênh Baray) cộng với các cuộc tấn công của Vương quốc Ayutthaya năm 1431 buộc triều đình Khmer dời đô xuống Longvek và Phnom Penh ở ngã tư sông Mekong thuận lợi cho mậu dịch đường biển.',
    heritageToday:
      'Quần thể Khảo cổ Angkor – Di sản Văn hóa Thế giới UNESCO (1992), biểu tượng tối cao trên Quốc kỳ Campuchia.',
    relatedWarIds: [],
  },
  {
    id: 'ayutthaya',
    name: 'Cố đô Ayutthaya (Đảo thành Ba Dòng Sông)',
    ancientNames: 'Phra Nakhon Si Ayutthaya',
    modernLocation: 'Tỉnh Ayutthaya (cách Bangkok 80 km về phía Bắc), Thái Lan',
    countryIso: 'THA',
    regionCategory: 'east-asia',
    lat: 14.353,
    lng: 100.568,
    activePeriod: '1351 – 1767 (417 năm – 33 đời Vua Vương quốc Ayutthaya)',
    yearStart: 1351,
    yearEnd: 1767,
    peakPopulation: '~1.000.000 người khoảng năm 1700 (Thương cảng quốc tế đông đúc bậc nhất châu Á)',
    dynastiesHosted: ['Vương quốc Ayutthaya (5 vương tộc kế tiếp từ Vua Uthong / Ramathibodi I)'],
    strategicGeography:
      'Được kiến tạo trên một cù lao tự nhiên lẫn kênh đào nhân tạo nơi hợp lưu của 3 con sông lớn (Chao Phraya, Lopburi và Pa Sak), biến toàn bộ kinh thành thành một "hòn đảo pháo đài" mà tàu buôn biển có thể ngược sông cập bến nhưng quân bộ vây thành luôn bị mùa nước nổi nhấn chìm.',
    urbanAndDefenseArchitecture:
      'Tường gạch đỏ cao dày bao trọn đảo thành chu vi 12 km, hàng trăm bảo tháp Prang và Chedi dát vàng (Wat Phra Si Sanphet, Wat Mahathat, Wat Chaiwatthanaram), cùng các khu phố ngoại kiều sầm uất của người Hoa, Nhật (Yamada Nagamasa), Ba Tư, Bồ Đào Nha, Hà Lan, Pháp.',
    whyChosenAndRelocated:
      'Thịnh vượng suốt hơn 4 thế kỷ nhờ độc quyền ngoại thương Hoàng gia trên sông Chao Phraya. Năm 1767, quân Miến Điện triều Konbaung vây thành suốt 14 tháng bất chấp mùa lũ và thiêu hủy Ayutthaya; Vua Taksin và sau đó là Vua Rama I (Vương triều Chakri năm 1782) dời đô xuôi dòng xuống Thonburi – Bangkok sát vịnh Thái Lan dễ phòng thủ hơn.',
    heritageToday:
      'Thành phố Lịch sử Ayutthaya – Di sản Văn hóa Thế giới UNESCO (1991).',
    relatedWarIds: [],
  },

  // ======================== TRUNG ĐÔNG, TRUNG Á & NAM Á (6 KINH ĐÔ) ========================
  {
    id: 'babylon',
    name: 'Thành Babylon Cổ Đại (Cổng Của Thần Linh)',
    ancientNames: 'Bābilim – Babylonia',
    modernLocation: 'Hilla, tỉnh Babil (cách Baghdad 85 km về phía Nam), Iraq',
    countryIso: 'IRQ',
    regionCategory: 'middle-east-south-asia',
    lat: 32.542,
    lng: 44.421,
    activePeriod: '1894 TCN – 539 TCN (Đỉnh cao thời Hammurabi & Nebuchadnezzar II)',
    yearStart: -1894,
    yearEnd: -539,
    peakPopulation: '~200.000 người thời Nebuchadnezzar II (Đô thị đầu tiên của nhân loại cán mốc 20 vạn dân)',
    dynastiesHosted: ['Đế chế Cổ Babylon (Vua Hammurabi)', 'Kassite', 'Đế chế Tân Babylon (Nabopolassar, Nebuchadnezzar II)', 'Đô thành hành chính của Cyrus Đại đế & Alexander Đại đế'],
    strategicGeography:
      'Nằm bên đôi bờ sông Euphrates nơi hai dòng Tigris và Euphrates tiến lại gần nhau nhất tại trung tâm đồng bằng Lưỡng Hà, khống chế giao lộ thương mại từ Vịnh Ba Tư đi Địa Trung Hải.',
    urbanAndDefenseArchitecture:
      'Tường thành kép bằng gạch nung trát nhựa đường dày tới mức xe tứ mã chạy song song trên mặt thành, Cổng Ishtar ốp gạch men xanh lapis lazuli chạm rồng Mushhushshu và bò thần, Đại lộ Rước lễ và tháp tầng Ziggurat Etemenanki cao 91 m (nguyên mẫu Tháp Babel).',
    whyChosenAndRelocated:
      'Năm 539 TCN Cyrus Đại đế của Ba Tư chiếm Babylon bằng mưu kế chuyển dòng sông Euphrates; năm 323 TCN Alexander Đại đế băng hà ngay tại cung điện Nebuchadnezzar ở Babylon khi đang dự định biến nơi đây thành thủ đô đế chế Á – Âu. Sau đó các vua Seleucid xây Seleucia bên bờ Tigris khiến Babylon dần hoang phế.',
    heritageToday:
      'Khu Di tích Khảo cổ Babylon (Di sản Thế giới UNESCO năm 2019) và Cổng Ishtar nguyên bản trưng bày tại Bảo tàng Pergamon (Berlin).',
    relatedWarIds: ['greco-persian-wars', 'alexander-conquests'],
  },
  {
    id: 'persepolis',
    name: 'Persepolis (Parsa – Đế Đô Nghi Lễ Ba Tư)',
    ancientNames: 'Pārsa – Takht-e Jamshīd',
    modernLocation: 'Cách Shiraz 60 km về phía Đông Bắc, tỉnh Fars, Iran',
    countryIso: 'IRN',
    regionCategory: 'middle-east-south-asia',
    lat: 29.935,
    lng: 52.891,
    activePeriod: '518 TCN – 330 TCN (Đế chế Ba Tư Achaemenid)',
    yearStart: -518,
    yearEnd: -330,
    peakPopulation: '~50.000 – 100.000 quý tộc, vệ binh Bất Tử và phái đoàn triều cống từ 23 xứ Satrapy',
    dynastiesHosted: ['Đế chế Ba Tư Achaemenid (Darius I Đại đế khởi công, Xerxes I & Artaxerxes hoàn thiện)'],
    strategicGeography:
      'Tựa lưng vào sườn núi Rahmat cao trên cao nguyên Fars – quê hương cội nguồn của tộc người Ba Tư, nối liền với Susa và Sardis qua Con đường Hoàng gia (Royal Road) dài 2.700 km có trạm ngựa trạm thư tín.',
    urbanAndDefenseArchitecture:
      'Xây dựng trên nền đá nhân tạo khổng lồ rộng 125.000 m²: Cổng Vạn Quốc của Xerxes, Cung điện trăm cột và Điện yết kiến Apadana với các cột đá cao 20 m đầu bò kép cùng bức phù điêu cầu thang nổi tiếng chạm khắc 23 dân tộc khắp Á – Âu – Phi mang lễ vật mừng Tết Năm mới Nowruz.',
    whyChosenAndRelocated:
      'Là kinh đô nghi lễ và kho bạc đế chế của các Đại Vương Ba Tư (song song với kinh đô hành chính Susa, Babylon và Ecbatana). Năm 330 TCN, quân Macedonia của Alexander Đại đế chiếm và thiêu rụi Persepolis để trả thù việc Xerxes đốt thành Athens 150 năm trước.',
    heritageToday:
      'Phế tích Persepolis – Di sản Văn hóa Thế giới UNESCO (1979), bảo tàng đá ngoài trời kỳ vĩ nhất về Đế chế Achaemenid.',
    relatedWarIds: ['greco-persian-wars', 'alexander-conquests'],
  },
  {
    id: 'baghdad-round-city',
    name: 'Thành Tròn Baghdad ("Thành Phố Hòa Bình" Thời Hoàng Kim Hồi Giáo)',
    ancientNames: 'Madīnat as-Salām (Thành phố Hòa bình) – Baghdad',
    modernLocation: 'Thủ đô Baghdad, Iraq',
    countryIso: 'IRQ',
    regionCategory: 'middle-east-south-asia',
    lat: 33.348,
    lng: 44.335,
    activePeriod: '762 – 1258 (Đế chế Khalip Abbasid) & Hiện đại',
    yearStart: 762,
    yearEnd: 1258,
    peakPopulation: '~1.000.000 – 1.200.000 người thế kỷ 9–10 (Trung tâm khoa học và tri thức hàng đầu nhân loại trung đại)',
    dynastiesHosted: ['Vương triều Khalip Abbasid (Al-Mansur khởi dựng năm 762, cực thịnh thời Harun al-Rashid & Al-Ma’mun)'],
    strategicGeography:
      'Đặt bên bờ Tây sông Tigris tại nơi có mạng lưới kênh đào nối thẳng sang sông Euphrates chỉ cách 30 km, kết nối cả Ấn Độ Dương (qua Basra) lẫn Địa Trung Hải và Con đường Tơ lụa.',
    urbanAndDefenseArchitecture:
      'Quy hoạch "Thành Tròn" (Round City) hình học hoàn hảo đường kính ~2,4 km với 3 vòng tường đồng tâm, 4 cổng lớn hướng về Khorasan, Basra, Kufa, Damascus; chính tâm là Cung điện Cổng Vàng mái vòm xanh và Đại Thánh đường. Tại đây đặt "Ngôi nhà Trí tuệ" (Bayt al-Hikma) – nơi Al-Khwarizmi khai sinh Đại số học (Algebra) và dịch thuật kho tàng Hy Lạp, Ba Tư, Ấn Độ.',
    whyChosenAndRelocated:
      'Khalip Al-Mansur rời Damascus sang Baghdad năm 762 để đứng gần cơ sở ủng hộ ở Ba Tư và vùng đất Lưỡng Hà trù phú. Năm 1258, đại quân Mông Cổ của Húc Liệt Ngột (Hulagu Khan) vây phá Baghdad, thiêu hủy thư viện Ngôi nhà Trí tuệ, khép lại Thời kỳ Hoàng kim Abbasid.',
    heritageToday:
      'Thủ đô Baghdad hiện đại vẫn lưu giữ Trường Đại học cổ Mustansiriya Madrasah (lập năm 1227) và Cung điện Abbasid bên bờ sông Tigris.',
    relatedWarIds: ['early-muslim-conquests', 'battle-of-talas', 'the-crusades', 'mongol-conquests'],
  },
  {
    id: 'karakorum',
    name: 'Hòa Lâm – Karakorum (Đế Đô Thảo Nguyên Mông Cổ)',
    ancientNames: 'Kharkhorin – Hòa Lâm (Karakorum)',
    modernLocation: 'Thung lũng sông Orkhon, tỉnh Övörkhangai, Mông Cổ',
    countryIso: 'MNG',
    regionCategory: 'middle-east-south-asia',
    lat: 47.201,
    lng: 102.847,
    activePeriod: '1220 – 1264 (Đế quốc Mông Cổ thống nhất)',
    yearStart: 1220,
    yearEnd: 1264,
    peakPopulation: '~30.000 – 50.000 cư dân thường trú + hàng vạn lều trại Yurt lưu động của quý tộc và sứ đoàn Á – Âu',
    dynastiesHosted: ['Đế quốc Mông Cổ (Thành Cát Tư Hãn lập căn cứ 1220; Oa Khoát Đài, Quý Do, Mông Kha xây cung điện 1235–1259)'],
    strategicGeography:
      'Nằm giữa thung lũng sông Orkhon tươi tốt đồng cỏ dưới chân dãy Khangai – vùng đất thiêng truyền thống của các đế chế du mục từ Hung Nô, Đột Quyết, Hồi Cốt đến Mông Cổ.',
    urbanAndDefenseArchitecture:
      'Thành phố đa tôn giáo kỳ lạ nhất thế kỷ 13: Cung điện Vạn An của Oa Khoát Đài, cây Bạc phun 4 loại rượu sữa ngựa do thợ kim hoàn Pháp Guillaume Boucher chế tác cho Đại Hãn Mông Kha, cùng 12 đền chùa Phật giáo, Đạo giáo, nhà thờ Hồi giáo và nhà thờ Kitô giáo Nestorian tồn tại hòa bình cạnh nhau.',
    whyChosenAndRelocated:
      'Là trung tâm điều phối các cuộc chinh phạt từ Đông Âu, Ba Tư đến Tống – Đại Việt. Sau cuộc nội chiến Toluid (1260–1264) đánh bại A Lý Bất Ca, Hốt Tất Liệt dời đại bản doanh sang Thượng Đô và Đại Đô (Bắc Kinh) để cai trị lãnh thổ Trung Hoa đông dân giàu có.',
    heritageToday:
      'Cảnh quan Văn hóa Thung lũng Orkhon & Tu viện Erdene Zuu (xây từ vật liệu phế tích Karakorum) – Di sản Thế giới UNESCO (2004).',
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
  },
  {
    id: 'samarkand',
    name: 'Samarkand (Viên Ngọc Lam Của Con Đường Tơ Lụa)',
    ancientNames: 'Maracanda – Afrasiab – Samarkand',
    modernLocation: 'Samarkand, Uzbekistan',
    countryIso: 'UZB',
    regionCategory: 'middle-east-south-asia',
    lat: 39.654,
    lng: 66.975,
    activePeriod: 'TK 7 TCN – TK 16 (Đỉnh cao Đế chế Timurid 1370 – 1505)',
    yearStart: -700,
    yearEnd: 1505,
    peakPopulation: '~150.000 – 200.000 người thời Thiếp Mộc Nhi (Timur) & nhà thiên văn học Ulugh Beg',
    dynastiesHosted: ['Sogdiana cổ đại', 'Đế quốc Khwarazmian', 'Đế chế Timurid (Thiếp Mộc Nhi / Tamerlane & Ulugh Beg 1370–1505)'],
    strategicGeography:
      'Ốc đảo trù phú trong thung lũng sông Zeravshan, đúng ngã tư trung tâm Con đường Tơ lụa nối Trung Hoa, Ba Tư, Ấn Độ và thảo nguyên Á – Âu.',
    urbanAndDefenseArchitecture:
      'Quảng trường Registan với 3 học viện Madrasah ốp gạch men lam ngọc lộng lẫy, Thánh đường Bibi-Khanym khổng lồ, Lăng mộ Gur-e-Amir của Timur và Đài thiên văn Ulugh Beg (đo độ dài năm thiên văn năm 1437 chính xác tới sai số dưới 1 phút!).',
    whyChosenAndRelocated:
      'Từng bị Alexander Đại đế chiếm năm 329 TCN và Thành Cát Tư Hãn tàn phá năm 1220, nhưng được Timur phục hưng năm 1370 bằng cách đưa những nghệ nhân giỏi nhất từ Damascus, Delhi, Shiraz về xây dựng Samarkand thành kinh đô tráng lệ nhất Trung Á.',
    heritageToday:
      'Samarkand – Ngã tư các Nền văn hóa (Di sản Thế giới UNESCO năm 2001).',
    relatedWarIds: ['alexander-conquests', 'mongol-conquests'],
  },
  {
    id: 'shahjahanabad-agra',
    name: 'Agra & Shahjahanabad (Đế Đô Hoàng Kim Mughal Ấn Độ)',
    ancientNames: 'Akbarabad (Agra) – Fatehpur Sikri – Shahjahanabad (Old Delhi)',
    modernLocation: 'Agra (Uttar Pradesh) & Old Delhi, Ấn Độ',
    countryIso: 'IND',
    regionCategory: 'middle-east-south-asia',
    lat: 27.175,
    lng: 78.042,
    activePeriod: '1526 – 1857 (Đế chế Mughal)',
    yearStart: 1526,
    yearEnd: 1857,
    peakPopulation: '~500.000 – 600.000 người tại Agra / Delhi thế kỷ 17 (lớn hơn London và Paris gộp lại đương thời)',
    dynastiesHosted: ['Đế chế Mughal (Babur, Akbar Đại đế, Jahangir, Shah Jahan, Aurangzeb)'],
    strategicGeography:
      'Nằm bên bờ sông Yamuna thuộc bình nguyên Ấn – Hằng phì nhiêu, kiểm soát hành lang giao thông từ đèo Khyber xuống vùng Vịnh Bengal và cao nguyên Deccan.',
    urbanAndDefenseArchitecture:
      'Sự giao hòa đỉnh cao giữa kiến trúc Ba Tư – Hồi giáo và Ấn Độ bản địa: Pháo đài Đỏ Agra bằng sa thạch đỏ chu vi 2,5 km, tuyệt tác lăng cẩm thạch trắng Taj Mahal, và kinh thành mới Shahjahanabad (1639) ở Delhi với Pháo đài Đỏ Lal Qila cùng Ngai vàng Công (Peacock Throne) nạm ngọc.',
    whyChosenAndRelocated:
      'Akbar Đại đế đặt đô tại Agra (và Fatehpur Sikri) để cai trị Bắc Ấn; năm 1639–1648 Hoàng đế Shah Jahan dời đô từ Agra nóng bức chật hẹp lên Shahjahanabad (Delhi) rộng rãi hơn. Năm 1857 thực dân Anh truất phế Hoàng đế Mughal cuối cùng Bahadur Shah II và sau đó xây dựng New Delhi (1911).',
    heritageToday:
      'Taj Mahal, Pháo đài Agra và Quần thể Pháo đài Đỏ Delhi đều là Di sản Thế giới UNESCO.',
    relatedWarIds: [],
  },

  // ======================== ĐỊA TRUNG HẢI & CHÂU ÂU (5 KINH ĐÔ) ========================
  {
    id: 'athens-acropolis',
    name: 'Thành bang Athens & Thành Vệ Acropolis',
    ancientNames: 'Athēnai (Ἀθῆναι)',
    modernLocation: 'Thủ đô Athens, Hy Lạp',
    countryIso: 'GRC',
    regionCategory: 'europe-mediterranean',
    lat: 37.971,
    lng: 23.725,
    activePeriod: 'TK 8 TCN – 322 TCN (Cực thịnh Thế kỷ Hoàng kim Pericles TK 5 TCN) & Thủ đô Hy Lạp hiện đại (từ 1834)',
    yearStart: -750,
    yearEnd: -322,
    peakPopulation: '~250.000 – 300.000 cư dân toàn vùng Attica thời Pericles',
    dynastiesHosted: ['Thành bang Dân chủ Athens & Liên minh Hàng hải Delos', 'Thủ đô Hy Lạp hiện đại (từ 1834 – nay)'],
    strategicGeography:
      'Nằm trên bán đảo Attica cách cảng biển sâu Piraeus 8 km, dễ dàng thống trị biển Aegean bằng hạm đội thuyền chiến ba tầng chèo Trireme.',
    urbanAndDefenseArchitecture:
      'Đồi đá thiêng Acropolis cao 150 m với Đền Parthenon thờ nữ thần Athena bằng đá cẩm thạch Pentelic, Quảng trường dân sinh Agora, Đồi hội đồng công dân Pnyx, Nhà hát Dionysus và "Bức Tường Dài" (Long Walls) kiên cố nối liền thành Athens ra tận quân cảng Piraeus để không thể bị bỏ đói khi bị Sparta vây trên bộ.',
    whyChosenAndRelocated:
      'Cái nôi của nền dân chủ trực tiếp, triết học (Socrates, Plato, Aristotle), sử học (Herodotus, Thucydides) và kịch nghệ phương Tây. Sau thất bại trong Chiến tranh Peloponnesus (404 TCN) và sự trỗi dậy của Macedonia – La Mã, Athens chuyển từ cường quốc quân sự thành trung tâm học thuật của Địa Trung Hải.',
    heritageToday:
      'Thành Vệ Acropolis Athens – Di sản Văn hóa Thế giới UNESCO (1987), biểu tượng nền văn minh cổ điển phương Tây.',
    relatedWarIds: ['greco-persian-wars', 'peloponnesian-war', 'alexander-conquests'],
  },
  {
    id: 'rome-eternal-city',
    name: 'Kinh thành Rome ("Thành Phố Vĩnh Hằng")',
    ancientNames: 'Roma – Caput Mundi (Thủ đô của Thế giới)',
    modernLocation: 'Thủ đô Rome, Ý',
    countryIso: 'ITA',
    regionCategory: 'europe-mediterranean',
    lat: 41.892,
    lng: 12.485,
    activePeriod: '753 TCN – 476 SCN & Thủ đô nước Ý thống nhất (1871 – nay)',
    yearStart: -753,
    yearEnd: 476,
    peakPopulation: '~1.000.000 – 1.200.000 người thế kỷ 1–2 SCN (Đô thị đầu tiên trong lịch sử nhân loại vượt mốc 1 triệu dân)',
    dynastiesHosted: [
      'Vương quốc La Mã (753 – 509 TCN)',
      'Cộng hòa La Mã (509 – 27 TCN)',
      'Đế chế La Mã (Augustus đến Thời kỳ Ngũ Hiền Đế & Severus)',
      'Lãnh địa Giáo hoàng & Thủ đô Cộng hòa Ý',
    ],
    strategicGeography:
      'Tọa lạc trên 7 ngọn đồi bên khúc cạn dễ vượt của sông Tiber cách biển Tyrrhenian 24 km (cảng Ostia) – đủ gần để làm chủ giao thương Địa Trung Hải ("Mare Nostrum") nhưng đủ sâu trong đất liền để tránh hải tặc tập kích bất ngờ.',
    urbanAndDefenseArchitecture:
      'Mạng lưới 11 cầu dẫn nước ngọt Aqueduct cung cấp hơn 1 triệu m³ nước mỗi ngày, Quảng trường Forum Romanum, Đấu trường Colosseum 50.000 chỗ ngồi, Đền Pantheon mái vòm bê tông không cốt thép đường kính 43,3 m, hệ thống cống ngầm Cloaca Maxima, chung cư cao tầng Insulae và Tường thành Aurelian dài 19 km.',
    whyChosenAndRelocated:
      'Trái tim của đế chế 5 triệu km². Từ cuối thế kỷ 3–4 SCN, khi áp lực quân sự chuyển sang biên giới sông Rhine – Danube và Ba Tư ở phía Đông, các Hoàng đế La Mã chuyển đại bản doanh tới Mediolanum (Milan), Ravenna và đặc biệt là năm 330 Hoàng đế Constantine Đại đế dời đế đô chính sang Constantinople.',
    heritageToday:
      'Trung tâm Lịch sử Rome và Tòa thánh Vatican – Di sản Thế giới UNESCO với mật độ di tích cổ đại dày đặc nhất hành tinh.',
    relatedWarIds: ['second-punic-war', 'gallic-wars'],
  },
  {
    id: 'constantinople',
    name: 'Constantinople – Istanbul (Đế Đô Hai Lục Địa)',
    ancientNames: 'Byzantium – Nova Roma – Konstantinoupolis – Konstantiniyye – Istanbul',
    modernLocation: 'Istanbul, Thổ Nhĩ Kỳ',
    countryIso: 'TUR',
    regionCategory: 'europe-mediterranean',
    lat: 41.008,
    lng: 28.978,
    activePeriod: '330 – 1922 (Đế quốc Đông La Mã Byzantine 330–1453 & Đế quốc Ottoman 1453–1922)',
    yearStart: 330,
    yearEnd: 1922,
    peakPopulation: '~500.000 – 800.000 người (Đô thị giàu có nhất châu Âu trung cổ & thời Suleiman Đại đế)',
    dynastiesHosted: [
      'Đế quốc Đông La Mã / Byzantine (Từ Constantine Đại đế, Justinian I đến Constantine XI: 1.123 năm)',
      'Đế quốc Ottoman (Từ Sultan Mehmed II Nhà Chinh phạt đến 1922: 469 năm)',
    ],
    strategicGeography:
      'Vị trí địa chiến lược độc nhất thế giới: bán đảo tam giác nằm vắt ngang hai châu lục Á – Âu, khống chế eo biển Bosphorus nối Biển Đen với Địa Trung Hải, ba mặt giáp biển (vịnh Sừng Vàng có xích sắt khổng lồ chắn cửa vịnh, biển Marmara và Bosphorus).',
    urbanAndDefenseArchitecture:
      'Bức tường thành ba lớp Theodosian dài 6,5 km ở hướng đất liền đã đứng vững suốt hơn 1.000 năm trước hơn 20 cuộc vây hãm (cộng thêm vũ khí bí mật "Lửa Hy Lạp" đốt cháy chiến thuyền trên mặt nước), Đại giáo đường Hagia Sophia mái vòm khổng lồ xây năm 537, Trường đua xe ngựa Hippodrome, Cung điện Topkapi và Thánh đường Xanh Sultan Ahmed.',
    whyChosenAndRelocated:
      'Constantine Đại đế chọn Byzantium năm 330 làm "Tân La Mã" vì gần biên giới phía Đông giàu có và dễ phòng thủ hơn Rome gấp bội. Năm 1453, Sultan Mehmed II dùng đại bác khổng lồ Basilica và kéo 70 chiến thuyền vượt đồi trên ván gỗ mỡ trơn vào vịnh Sừng Vàng để hạ thành, biến nơi đây thành kinh đô Đế quốc Ottoman cho tới khi Kemal Atatürk lập Cộng hòa Thổ Nhĩ Kỳ và chuyển thủ đô vào Ankara sâu trong nội địa Anatolia năm 1923.',
    heritageToday:
      'Các Khu vực Lịch sử của Istanbul – Di sản Văn hóa Thế giới UNESCO (1985).',
    relatedWarIds: ['early-muslim-conquests', 'the-crusades', 'fall-of-constantinople', 'world-war-i'],
  },
  {
    id: 'paris-versailles',
    name: 'Kinh thành Paris & Cung điện Versailles',
    ancientNames: 'Lutetia Parisiorum – Paris',
    modernLocation: 'Thủ đô Paris & Versailles, Pháp',
    countryIso: 'FRA',
    regionCategory: 'europe-mediterranean',
    lat: 48.856,
    lng: 2.352,
    activePeriod: '508 / 987 – nay (Vương quốc Pháp, Đế chế Napoleon & Cộng hòa Pháp)',
    yearStart: 508,
    yearEnd: 2026,
    peakPopulation: '~650.000 năm 1789; ~2,5 triệu năm 1900; >11 triệu vùng đô thị hiện đại',
    dynastiesHosted: ['Vương triều Meroving (Clovis I năm 508)', 'Vương triều Capet – Valois – Bourbon (987–1792)', 'Đế chế Pháp của Napoleon I & Napoleon III', 'Các nền Cộng hòa Pháp'],
    strategicGeography:
      'Phát triển từ đảo Île de la Cité giữa dòng sông Seine ở trung tâm bồn địa Paris màu mỡ, nơi hội tụ các con sông Marne, Oise và mạng lưới đường bộ Bắc Âu – Địa Trung Hải.',
    urbanAndDefenseArchitecture:
      'Nhà thờ Đức Bà Notre-Dame theo phong cách Gothic khởi công 1163, Cung điện Louvre, Cung điện Versailles tuyệt đỉnh Baroque của Vua Mặt Trời Louis XIV (tập trung toàn bộ quý tộc Pháp về cung đình để củng cố quân chủ chuyên chế), Khải Hoàn Môn và cuộc đại cải tạo đại lộ hình sao của Nam tước Haussmann thế kỷ 19.',
    whyChosenAndRelocated:
      'Trừ giai đoạn triều đình Bourbon dời về Versailles (1682–1789) và giai đoạn Chiến tranh Trăm Năm tạm dời về Bourges/Chinon, Paris luôn là trái tim chính trị, Cách mạng Pháp 1789, Khai sáng và nghệ thuật châu Âu.',
    heritageToday:
      'Đôi bờ sông Seine tại Paris và Cung điện – Công viên Versailles đều là Di sản Thế giới UNESCO.',
    relatedWarIds: ['hundred-years-war', 'seven-years-war', 'napoleonic-wars', 'world-war-i', 'world-war-ii'],
  },
  {
    id: 'saint-petersburg-moscow',
    name: 'Điện Kremlin Moskva & Cố đô Đế quốc Saint Petersburg',
    ancientNames: 'Moskva & Sankt-Peterburg – Petrograd – Leningrad',
    modernLocation: 'Moskva & Saint Petersburg, Liên bang Nga',
    countryIso: 'RUS',
    regionCategory: 'europe-mediterranean',
    lat: 55.752,
    lng: 37.617,
    activePeriod: '1328 – 1712 (Moskva), 1712 – 1918 (Saint Petersburg), 1918 – nay (Moskva)',
    yearStart: 1328,
    yearEnd: 2026,
    peakPopulation: '~2,4 triệu tại Saint Petersburg năm 1917; >13 triệu tại Moskva hiện đại',
    dynastiesHosted: ['Đại công quốc Moskva & Sa hoàng Rurik / Romanov đầu kỳ', 'Đế quốc Nga (Pyotr Đại đế dời đô ra Saint Petersburg 1712–1918)', 'Liên Xô & Liên bang Nga (Moskva 1918–nay)'],
    strategicGeography:
      'Moskva nằm ở trung tâm đồng bằng Đông Âu tại đầu nguồn hệ thống sông Moskva – Volga an toàn sâu trong lục địa. Ngược lại, Saint Petersburg được Pyotr Đại đế dựng trên đầm lầy châu thổ sông Neva ngay cửa vịnh Phần Lan như "cửa sổ mở toang ra châu Âu" và căn cứ Hạm đội Baltic.',
    urbanAndDefenseArchitecture:
      'Pháo đài gạch đỏ Điện Kremlin Moskva hình tam giác với 20 tháp canh và Nhà thờ Thánh Basil mái hành tây rực rỡ; đối lập với Saint Petersburg mang quy hoạch kênh đào – đại lộ Tân cổ điển & Baroque châu Âu (Cung điện Mùa Đông Hermitage, Pháo đài Peter & Paul).',
    whyChosenAndRelocated:
      'Năm 1712 Pyotr Đại đế sau chiến thắng Thụy Điển đã dời đô ra Saint Petersburg để hiện đại hóa nước Nga theo chuẩn hải quân châu Âu. Tháng 3/1918, giữa Thế chiến I khi quân Đức tiến gần vùng Baltic, Lenin quyết định dời thủ đô trở về Điện Kremlin Moskva ở trung tâm đất nước để bảo đảm chiều sâu phòng thủ chiến lược.',
    heritageToday:
      'Điện Kremlin – Quảng trường Đỏ Moskva và Trung tâm Lịch sử Saint Petersburg đều là Di sản Văn hóa Thế giới UNESCO.',
    relatedWarIds: ['great-northern-war', 'napoleonic-wars', 'world-war-i', 'world-war-ii'],
  },

  // ======================== CHÂU PHI & CHÂU MỸ CỔ ĐẠI (3 KINH ĐÔ) ========================
  {
    id: 'memphis-thebes-alexandria',
    name: 'Thebes (Waset / Luxor) – Đế Đô Hoàng Kim Của Các Pharaoh',
    ancientNames: 'Waset – No-Amun – Thebai (Thebes) – Luxor',
    modernLocation: 'Luxor, Thượng Ai Cập',
    countryIso: 'EGY',
    regionCategory: 'africa-americas',
    lat: 25.718,
    lng: 32.657,
    activePeriod: '2055 TCN – 1069 TCN (Trung Vương quốc & Tân Vương quốc Ai Cập)',
    yearStart: -2055,
    yearEnd: -1069,
    peakPopulation: '~80.000 – 100.000 người (Đô thị lớn nhất thế giới thời Pharaoh Thutmose III – Ramesses II khoảng 1400–1250 TCN)',
    dynastiesHosted: ['Vương triều thứ 11–12 (Trung Vương quốc)', 'Vương triều thứ 18, 19, 20 – Tân Vương quốc (Hatshepsut, Thutmose III, Amenhotep III, Tutankhamun, Ramesses II)'],
    strategicGeography:
      'Trải rộng đôi bờ sông Nile ở Thượng Ai Cập: bờ Đông ("Thành phố của Người sống") là các đền thờ mặt trời đón bình minh và cung điện; bờ Tây ("Thành phố của Người chết") là dãy núi sa mạc khô ráo che chở Thung lũng các Vị Vua an toàn khỏi lũ sông Nile.',
    urbanAndDefenseArchitecture:
      'Quần thể Đền Karnak thờ thần tối cao Amun-Ra (quần thể tôn giáo lớn nhất thế giới cổ đại với Đại sảnh 134 cột đá khổng lồ), Đền Luxor nối bằng Đại lộ Nhân sư dài 3 km, Đền Hatshepsut tạc vào vách đá và hơn 60 lăng mộ ngầm trong Thung lũng các Vị Vua (KV62 Tutankhamun).',
    whyChosenAndRelocated:
      'Là quê hương của các Pharaoh đánh đuổi người Hyksos mở ra kỷ nguyên đế chế Ai Cập vươn tới Syria – Nubia. Riêng Pharaoh Akhenaten từng dời đô ngắn ngủi tới Amarna (1346 TCN), và Ramesses II lập thêm đô thành quân sự Pi-Ramesses ở châu thổ sông Nile để tiện đối đầu Đế chế Hittite tại Kadesh.',
    heritageToday:
      'Thành Thebes Cổ đại cùng Khu Lăng mộ (Luxor – Karnak – Thung lũng các Vị Vua) – Di sản Văn hóa Thế giới UNESCO (1979).',
    relatedWarIds: ['battle-of-megiddo', 'egyptian-hittite-kadesh'],
  },
  {
    id: 'tenochtitlan',
    name: 'Tenochtitlan (Đô Thị Đảo Giữa Hồ Texcoco Của Đế Chế Aztec)',
    ancientNames: 'México-Tenochtitlán',
    modernLocation: 'Trung tâm Lịch sử Thành phố Mexico (Mexico City), Mexico',
    countryIso: 'MEX',
    regionCategory: 'africa-americas',
    lat: 19.435,
    lng: -99.131,
    activePeriod: '1325 – 1521 (Đế chế Aztec / Liên minh Tam Quốc Mexica)',
    yearStart: 1325,
    yearEnd: 1521,
    peakPopulation: '~200.000 – 250.000 người năm 1519 (Lớn gấp 3–4 lần Seville hay London đương thời)',
    dynastiesHosted: ['Đế chế Aztec (Từ Acamapichtli, Moctezuma I đến Moctezuma II & Cuauhtémoc)'],
    strategicGeography:
      'Xây dựng trên quần đảo nhân tạo mở rộng giữa lòng hồ nước lợ Texcoco ở độ cao 2.240 m trong Thung lũng Mexico, nối với đất liền bằng 3 con đường đắp lớn có cầu rút gỗ phòng thủ.',
    urbanAndDefenseArchitecture:
      'Kỳ quan kỹ thuật thủy lợi Trung Mỹ: đê chắn mặn Nezahualcoyotl dài 16 km tách nước ngọt khỏi nước lợ, hàng nghìn đảo ruộng nổi "Chinampa" năng suất tới 7 vụ/năm, hai cầu dẫn nước sạch từ đồi Chapultepec, Đại Kim tự tháp đôi Templo Mayor cao 45 m và chợ Tlatelolco đón 60.000 người giao dịch mỗi ngày.',
    whyChosenAndRelocated:
      'Theo truyền thuyết, người Mexica định đô nơi nhìn thấy đại bàng đậu trên cây xương rồng ngậm rắn giữa hồ (hiện là Quốc huy Mexico). Năm 1521, Hernán Cortés cùng liên minh bản địa Tlaxcala đóng 13 chiến thuyền Brigantine hạ thủy ngay trên hồ kết hợp dịch đậu mùa để vây hạ Tenochtitlan, rồi xây Thành phố Mexico thuộc Tây Ban Nha chồng lên nền kinh đô cũ.',
    heritageToday:
      'Phế tích Templo Mayor ngay cạnh Quảng trường Zócalo ở Trung tâm Lịch sử Mexico City & Khu vườn nổi Xochimilco (Di sản UNESCO).',
    relatedWarIds: ['spanish-conquest-aztec'],
  },
  {
    id: 'cusco',
    name: 'Cusco ("Rốn Của Thế Giới" – Kinh Đô Đá Đế Chế Inca)',
    ancientNames: 'Qosqo – Cuzco',
    modernLocation: 'Cusco, dãy Andes, Peru',
    countryIso: 'PER',
    regionCategory: 'africa-americas',
    lat: -13.516,
    lng: -71.978,
    activePeriod: 'TK 13 – 1533 (Đế chế Inca – Tawantinsuyu)',
    yearStart: 1200,
    yearEnd: 1533,
    peakPopulation: '~125.000 – 150.000 người vùng thung lũng kinh kỳ thời Huayna Capac',
    dynastiesHosted: ['Vương quốc Cusco & Đế chế Inca (Manco Cápac, Pachacuti Đại đế, Tupac Inca Yupanqui, Huayna Capac, Atahualpa)'],
    strategicGeography:
      'Tọa lạc trong thung lũng Huatanay trù phú ở độ cao 3.400 m trên dãy Andes, tâm điểm hội tụ mạng lưới Đường Hoàng gia Inca (Qhapaq Ñan) dài hơn 40.000 km tỏa đi khắp 4 phương ("Tawantinsuyu" – Bốn Vùng Đất) từ Colombia xuống tận Chile.',
    urbanAndDefenseArchitecture:
      'Hoàng đế Pachacuti quy hoạch toàn bộ thành phố theo hình dáng con báo thiêng Puma: đầu báo là đại pháo đài đá Sacsayhuamán với những tảng đá nặng tới 125 tấn được mài ghép đa giác khít đến mức một lưỡi dao mỏng cũng không lọt qua và đứng vững qua mọi trận động đất Andes; trái tim là Đền Mặt Trời Coricancha có tường bọc vàng ròng.',
    whyChosenAndRelocated:
      'Năm 1533 đội viễn chinh Tây Ban Nha của Francisco Pizarro chiếm Cusco. Do Cusco nằm quá cao và sâu trên núi Andes bất tiện tiếp viện đường biển, năm 1535 Pizarro lập thủ phủ Phó vương quốc Peru mới tại Lima sát bờ Thái Bình Dương.',
    heritageToday:
      'Thành phố Cusco (Di sản Thế giới UNESCO năm 1983) và Mạng lưới đường Inca Qhapaq Ñan.',
    relatedWarIds: ['spanish-conquest-inca'],
  },
  ...EXTRA_WORLD_HISTORICAL_CAPITALS,
  ...EXTRA_WORLD_HISTORICAL_CAPITALS_WAVE2,
];

export const CAPITAL_MIGRATION_CHAINS: CapitalMigrationChain[] = [
  {
    id: 'vietnam-thien-do',
    title: 'Hành Trình Thiên Đô Ngàn Năm Việt Nam',
    civilization: 'Văn Lang – Âu Lạc – Đại Cồ Việt – Đại Việt – Việt Nam',
    countryIso: 'VNM',
    color: '#f43f5e',
    summary:
      'Từ vùng đồi gò trung du Phong Châu thời Vua Hùng, tiến xuống châu thổ Cổ Loa, dựa núi đá Hoa Lư giữ nền độc lập, vươn ra "rồng bay" Thăng Long suốt gần 8 thế kỷ, dựng thành đá Tây Đô, mở cõi phương Nam định đô Phú Xuân – Huế và hội tụ về Thủ đô Hà Nội hiện đại.',
    waypoints: [
      {
        step: 1,
        capitalName: 'Phong Châu (Phú Thọ)',
        period: 'Thời Hùng Vương (~TK 7 – 258 TCN)',
        lat: 21.363,
        lng: 105.323,
        capitalId: 'phong-chau',
        reasonForMove: 'Định đô đầu tiên của nước Văn Lang tại ngã ba sông Hồng – Đà – Lô vùng trung du cao ráo tránh lũ.',
      },
      {
        step: 2,
        capitalName: 'Cổ Loa (Đông Anh, Hà Nội)',
        period: 'Âu Lạc (257–179 TCN) & Nhà Ngô (939–965)',
        lat: 21.114,
        lng: 105.875,
        capitalId: 'co-loa',
        reasonForMove: 'An Dương Vương tiến xuống trung tâm đồng bằng sông Hồng đắp Loa Thành 3 vòng; Ngô Quyền tái định đô năm 939 sau chiến thắng Bạch Đằng.',
      },
      {
        step: 3,
        capitalName: 'Hoa Lư (Ninh Bình)',
        period: 'Đại Cồ Việt – Đinh & Tiền Lê (968 – 1010)',
        lat: 20.284,
        lng: 105.907,
        capitalId: 'hoa-lu',
        reasonForMove: 'Đinh Tiên Hoàng dựa vào dãy núi đá vôi thiên hiểm làm thành lũy tự nhiên bảo vệ nền độc lập non trẻ trước nhà Tống.',
      },
      {
        step: 4,
        capitalName: 'Thăng Long – Đông Kinh (Hà Nội)',
        period: 'Lý – Trần – Hậu Lê – Mạc (1010 – 1397 & 1428 – 1789)',
        lat: 21.035,
        lng: 105.84,
        capitalId: 'thang-long-dong-kinh',
        reasonForMove: 'Năm 1010 Lý Thái Tổ ban "Chiếu dời đô" ra thành Đại La ở trung tâm trời đất, thế rồng cuộn hổ ngồi để mở mang cơ nghiệp muôn đời.',
      },
      {
        step: 5,
        capitalName: 'Tây Đô – Thành Nhà Hồ (Thanh Hóa)',
        period: 'Nhà Hồ – Đại Ngu (1397 – 1407)',
        lat: 20.078,
        lng: 105.606,
        capitalId: 'tay-do-vinh-loc',
        reasonForMove: 'Hồ Quý Ly xây thành đá vôi khổng lồ giữa sông Mã – sông Bưởi để lập căn cứ phòng thủ chiều sâu chống quân Minh (năm 1428 Lê Lợi khôi phục Đông Kinh).',
      },
      {
        step: 6,
        capitalName: 'Phú Xuân – Kinh thành Huế',
        period: 'Tây Sơn & Triều Nguyễn (1788 – 1945)',
        lat: 16.469,
        lng: 107.578,
        capitalId: 'phu-xuan-hue',
        reasonForMove: 'Sau công cuộc Nam tiến mở rộng bờ cõi từ Bắc chí Nam, Phú Xuân – Huế trở thành trung điểm địa lý điều hành toàn cõi Việt Nam thống nhất.',
      },
      {
        step: 7,
        capitalName: 'Thủ đô Hà Nội Hiện Đại',
        period: 'Cách mạng Tháng Tám 1945 – Nay (12/2026)',
        lat: 21.028,
        lng: 105.854,
        capitalId: 'thang-long-dong-kinh',
        reasonForMove: 'Ngày 02/09/1945 Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, đưa Thăng Long – Hà Nội trở lại làm Thủ đô quốc gia độc lập.',
      },
    ],
  },
  {
    id: 'china-thien-do',
    title: 'Trục Dịch Chuyển Đế Đô Trung Hoa (Tây → Đông → Nam → Bắc)',
    civilization: 'Chu – Tần – Hán – Đường – Tống – Minh – Thanh',
    countryIso: 'CHN',
    color: '#f59e0b',
    summary:
      'Quỹ đạo thiên đô của Trung Hoa phản ánh sự chuyển dịch trọng tâm kinh tế từ lưu vực Quan Trung (Hoàng Hà) sang vùng lúa nước Giang Nam qua Đại Vận Hà, rồi neo chặt lên cực Bắc (Bắc Kinh) để trực diện bảo vệ biên giới thảo nguyên.',
    waypoints: [
      {
        step: 1,
        capitalName: 'Trường An / Hàm Dương (Tây An)',
        period: 'Tây Chu, Tần, Tây Hán, Tùy, Đường (1046 TCN – 904)',
        lat: 34.265,
        lng: 108.954,
        capitalId: 'changan-xian',
        reasonForMove: 'Pháo đài tự nhiên Quan Trung bốn mặt núi ải hiểm trở, đầu mối Con đường Tơ lụa.',
      },
      {
        step: 2,
        capitalName: 'Lạc Dương (Hà Nam)',
        period: 'Đông Chu, Đông Hán, Ngụy – Tấn, Bắc Ngụy, Võ Chu',
        lat: 34.619,
        lng: 112.454,
        capitalId: 'luoyang',
        reasonForMove: 'Tiến ra trung tâm đồng bằng Trung Nguyên để rút ngắn đường vận lương đường thủy.',
      },
      {
        step: 3,
        capitalName: 'Biện Kinh (Khai Phong)',
        period: 'Ngũ Đại & Bắc Tống (907 – 1127)',
        lat: 34.797,
        lng: 114.307,
        capitalId: 'kaifeng-linan',
        reasonForMove: 'Đặt ngay nút giao Đại Vận Hà để nuôi đội quân thường trực gần 1 triệu người nhờ lúa gạo Giang Nam.',
      },
      {
        step: 4,
        capitalName: 'Lâm An (Hàng Châu)',
        period: 'Nam Tống (1127 – 1279)',
        lat: 30.274,
        lng: 120.155,
        capitalId: 'kaifeng-linan',
        reasonForMove: 'Biến cố Tĩnh Khang 1127 buộc triều Tống rút qua bên kia sông Hoài – Trường Giang, phát triển cực thịnh kinh tế hải thương phương Nam.',
      },
      {
        step: 5,
        capitalName: 'Ứng Thiên – Nam Kinh',
        period: 'Minh Thái Tổ (1368 – 1421) & Trung Hoa Dân Quốc',
        lat: 32.06,
        lng: 118.796,
        capitalId: 'nanjing',
        reasonForMove: 'Chu Nguyên Chương đánh đuổi nhà Nguyên từ căn cứ Giang Nam, xây tường thành Nam Kinh dài nhất thế giới.',
      },
      {
        step: 6,
        capitalName: 'Bắc Kinh (Tử Cấm Thành)',
        period: 'Nguyên Đại Đô, Minh Vĩnh Lạc – Nhà Thanh – Hiện đại (1421 – nay)',
        lat: 39.916,
        lng: 116.397,
        capitalId: 'beijing',
        reasonForMove: 'Năm 1421 Minh Thành Tổ Chu Đệ dời đô lên Bắc Kinh thực hiện chiến lược "Thiên tử thủ quốc môn" ngay sát Vạn Lý Trường Thành.',
      },
    ],
  },
  {
    id: 'roman-byzantine-thien-do',
    title: 'Trục Thiên Đô Đế Chế La Mã & Đông La Mã',
    civilization: 'La Mã Cổ Đại → Tây La Mã → Byzantine',
    countryIso: 'ITA',
    color: '#38bdf8',
    summary:
      'Khi biên giới đế chế kéo dài hàng nghìn km, Rome ở giữa bán đảo Ý trở nên quá xa tiền tuyến sông Danube – Rhine và mặt trận Ba Tư, dẫn tới cuộc thiên đô vĩ đại sang Constantinople giữ mạch sống văn minh La Mã thêm hơn 1.000 năm.',
    waypoints: [
      {
        step: 1,
        capitalName: 'Rome (Sông Tiber)',
        period: '753 TCN – 286 SCN',
        lat: 41.892,
        lng: 12.485,
        capitalId: 'rome-eternal-city',
        reasonForMove: 'Cội nguồn Cộng hòa và Đế chế La Mã thống nhất toàn bộ lòng chảo Địa Trung Hải.',
      },
      {
        step: 2,
        capitalName: 'Mediolanum (Milan, Bắc Ý)',
        period: '286 – 402 SCN (Tây La Mã thời Tứ Đế chế)',
        lat: 45.464,
        lng: 9.19,
        reasonForMove: 'Hoàng đế Maximian chọn Milan sát chân dãy Alps để phản ứng tức thì với các cuộc vượt sông Rhine – Danube của tộc German.',
      },
      {
        step: 3,
        capitalName: 'Ravenna (Bờ Đông Bắc Ý)',
        period: '402 – 476 SCN (Đế đô cuối cùng của Tây La Mã)',
        lat: 44.418,
        lng: 12.203,
        reasonForMove: 'Hoàng đế Honorius rút về Ravenna được đầm lầy bao bọc và thông cảng biển Adriatic nhận viện binh từ Đông La Mã.',
      },
      {
        step: 4,
        capitalName: 'Constantinople (Istanbul)',
        period: '330 – 1453 SCN (Đông La Mã / Byzantine)',
        lat: 41.008,
        lng: 28.978,
        capitalId: 'constantinople',
        reasonForMove: 'Constantine Đại đế hiến tặng "Tân La Mã" năm 330 tại eo biển Bosphorus – pháo đài bất khả xâm phạm nối hai châu lục suốt 11 thế kỷ.',
      },
    ],
  },
  {
    id: 'japan-thien-do',
    title: 'Hành Trình Kinh Đô Thiên Hoàng & Trung Tâm Mạc Phủ Nhật Bản',
    civilization: 'Asuka – Nara – Heian (Kyoto) – Kamakura – Edo (Tokyo)',
    countryIso: 'JPN',
    color: '#ec4899',
    summary:
      'Sự song hành độc đáo trong lịch sử Nhật Bản giữa Kinh đô nghi lễ của Thiên Hoàng ở vùng Kansai (Nara – Kyoto) và Thủ phủ quân sự của Tướng quân Shogun ở vùng đồng bằng Kantō phía Đông (Kamakura – Edo/Tokyo).',
    waypoints: [
      {
        step: 1,
        capitalName: 'Asuka & Heijō-kyō (Nara)',
        period: '592 – 784 SCN',
        lat: 34.685,
        lng: 135.804,
        reasonForMove: 'Định hình nhà nước Luật lệnh Ritsuryō đầu tiên và Đại Phật điện Tōdai-ji mô phỏng Trường An.',
      },
      {
        step: 2,
        capitalName: 'Heian-kyō (Kyoto)',
        period: '794 – 1869 (1.075 năm Hoàng đô)',
        lat: 35.011,
        lng: 135.768,
        capitalId: 'kyoto-heian',
        reasonForMove: 'Thiên Hoàng Kanmu dời đô lên Kyoto lập nền văn hóa quý tộc Heian lâu bền suốt hơn một thiên niên kỷ.',
      },
      {
        step: 3,
        capitalName: 'Kamakura (Thủ phủ Mạc phủ đầu tiên)',
        period: '1185 – 1333 (Mạc phủ Kamakura)',
        lat: 35.319,
        lng: 139.546,
        reasonForMove: 'Tướng quân Minamoto no Yoritomo lập chính quyền võ sĩ Samurai đầu tiên ở miền Đông ven biển ba mặt núi vây.',
      },
      {
        step: 4,
        capitalName: 'Edo – Tokyo (Đông Kinh)',
        period: '1603 – nay (Mạc phủ Tokugawa & Minh Trị Duy Tân 1868)',
        lat: 35.685,
        lng: 139.752,
        capitalId: 'edo-tokyo',
        reasonForMove: 'Tokugawa Ieyasu kiến thiết đại đô thị Edo năm 1603; năm 1868–1869 Thiên Hoàng Minh Trị hợp nhất Hoàng quyền và Hành chính tại Tokyo.',
      },
    ],
  },
  {
    id: 'persia-iran-thien-do',
    title: 'Trục Thiên Đô 2.500 Năm Văn Minh Ba Tư (Iran)',
    civilization: 'Achaemenid → Sassanid → Safavid → Hiện đại',
    countryIso: 'IRN',
    color: '#10b981',
    summary:
      'Từ cao nguyên Fars cổ đại vươn sang lưu vực Lưỡng Hà đối đầu La Mã, rồi trở về trung tâm cao nguyên Iran với tuyệt tác quy hoạch Isfahan và hội tụ dưới chân dãy Alborz tại Tehran.',
    waypoints: [
      {
        step: 1,
        capitalName: 'Persepolis & Susa',
        period: '550 – 330 TCN (Đế chế Achaemenid)',
        lat: 29.935,
        lng: 52.891,
        capitalId: 'persepolis',
        reasonForMove: 'Cyrus & Darius đặt trung tâm đế chế liên lục địa nối cao nguyên Ba Tư với Lưỡng Hà.',
      },
      {
        step: 2,
        capitalName: 'Ctesiphon (Bên sông Tigris)',
        period: '140 TCN – 637 SCN (Đế chế Parthia & Sassanid)',
        lat: 33.093,
        lng: 44.58,
        reasonForMove: 'Đặt sát vùng nông nghiệp Lưỡng Hà giàu thuế khóa nhất đế chế để đương đầu trực diện với La Mã – Byzantine.',
      },
      {
        step: 3,
        capitalName: 'Isfahan ("Isfahan là một nửa thế giới")',
        period: '1598 – 1736 (Đế chế Safavid – Shah Abbas Đại đế)',
        lat: 32.657,
        lng: 51.677,
        reasonForMove: 'Shah Abbas lùi sâu vào trung tâm cao nguyên Iran để tránh pháo binh Ottoman ở biên giới Tây Bắc, xây Quảng trường Naqsh-e Jahan kỳ vĩ.',
      },
      {
        step: 4,
        capitalName: 'Tehran (Chân núi Alborz)',
        period: '1786 – nay (Triều Qajar, Pahlavi & CH Hồi giáo Iran)',
        lat: 35.689,
        lng: 51.389,
        reasonForMove: 'Agha Mohammad Khan Qajar chọn Tehran năm 1786 để đứng gần vùng căn cứ bộ lạc phía Bắc và kiểm soát mặt trận Kavkaz – Biển Caspi.',
      },
    ],
  },
  {
    id: 'russia-thien-do',
    title: 'Trục Thiên Đô Đông Slav & Đế Quốc Nga',
    civilization: 'Kievan Rus’ → Vladimir → Moskva → Saint Petersburg → Moskva',
    countryIso: 'RUS',
    color: '#a78bfa',
    summary:
      'Hành trình dịch chuyển từ lưu vực sông Dnieper lên vùng rừng – sông Đông Bắc, vươn ra cửa biển Baltic để hiện đại hóa hải quân châu Âu rồi rút về trung tâm lục địa Moskva trong thế kỷ 20.',
    waypoints: [
      {
        step: 1,
        capitalName: 'Kiev (Kievan Rus’)',
        period: '882 – 1240',
        lat: 50.45,
        lng: 30.523,
        reasonForMove: 'Trung tâm nhà nước Đông Slav đầu tiên trên tuyến thương mại đường sông từ Bắc Âu xuống Constantinople.',
      },
      {
        step: 2,
        capitalName: 'Vladimir – Suzdal',
        period: '1157 – 1328',
        lat: 56.129,
        lng: 40.406,
        reasonForMove: 'Các Đại vương công dịch chuyển lên vùng rừng Đông Bắc an toàn hơn trước các cuộc tập kích thảo nguyên.',
      },
      {
        step: 3,
        capitalName: 'Điện Kremlin Moskva (Giai đoạn 1)',
        period: '1328 – 1712 (Đại công quốc & Sa hoàng Nga)',
        lat: 55.752,
        lng: 37.617,
        capitalId: 'saint-petersburg-moscow',
        reasonForMove: 'Ivan Kalita, Dmitry Donskoy và Ivan III quy tụ các xứ Nga quanh đầu mối đường sông Moskva – Volga.',
      },
      {
        step: 4,
        capitalName: 'Saint Petersburg (Cửa sông Neva – Baltic)',
        period: '1712 – 1918 (Đế quốc Nga)',
        lat: 59.934,
        lng: 30.335,
        capitalId: 'saint-petersburg-moscow',
        reasonForMove: 'Pyotr Đại đế mở cửa sổ ra biển Tây Âu, biến Nga thành đại cường hải – lục quân châu Âu.',
      },
      {
        step: 5,
        capitalName: 'Thủ đô Moskva (Khôi phục)',
        period: '03/1918 – nay',
        lat: 55.752,
        lng: 37.617,
        capitalId: 'saint-petersburg-moscow',
        reasonForMove: 'Trở về trái tim lục địa có chiều sâu chiến lược bảo vệ đất nước qua Thế chiến II 1941–1945 đến hiện đại.',
      },
    ],
  },
  ...EXTRA_CAPITAL_MIGRATION_CHAINS,
  ...EXTRA_CAPITAL_MIGRATION_CHAINS_WAVE2,
];

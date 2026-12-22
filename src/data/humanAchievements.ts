import { EraId } from '../types/history';

export type AchievementDomainId =
  | 'tools-materials'
  | 'agriculture-urban'
  | 'writing-math-print'
  | 'energy-transport'
  | 'medicine-genetics'
  | 'physics-space'
  | 'electronics-ai';

export interface HumanAchievementRecord {
  id: string;
  title: string;
  subtitle: string;
  eraId: EraId;
  domain: AchievementDomainId;
  dateDisplay: string;
  yearNumeric: number;
  civilizationOrOrigin: string;
  pioneers: string[];
  imageUrl: string;
  imageSource: string;
  metrics: { label: string; value: string }[];
  summary: string;
  keyBreakthroughs: string[];
  historicalImpact: string;
}

export const ACHIEVEMENT_DOMAINS: Record<
  AchievementDomainId,
  { label: string; badgeClass: string }
> = {
  'tools-materials': {
    label: 'Công Cụ, Lửa & Vật Liệu',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'agriculture-urban': {
    label: 'Nông Nghiệp & Thủy Lợi',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'writing-math-print': {
    label: 'Chữ Viết, Toán Học & In Ấn',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
  },
  'energy-transport': {
    label: 'Cơ Khí, Năng Lượng & Giao Thông',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
  },
  'medicine-genetics': {
    label: 'Y Sinh, Vắc-xin & Di Truyền',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  'physics-space': {
    label: 'Vật Lý, Hạt Nhân & Vũ Trụ',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  },
  'electronics-ai': {
    label: 'Bán Dẫn, Internet & AI',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
};

export const HUMAN_ACHIEVEMENTS: HumanAchievementRecord[] = [
  {
    id: 'paleolithic-stone-tools',
    title: 'Chế Tác Công Cụ Đá Ghè Đẽo (Lomekwi – Oldowan – Rìu Tay Acheulean)',
    subtitle: 'Bước nhảy vọt tách biệt chi Người (Homo) khỏi giới tự nhiên hoang dã',
    eraId: 'stone-age',
    domain: 'tools-materials',
    dateDisplay: '~3.300.000 – 1.760.000 TCN',
    yearNumeric: -3300000,
    civilizationOrOrigin: 'Đông Phi (Hồ Turkana – Kenya & Hẻm núi Olduvai – Tanzania)',
    pioneers: ['Australopithecus / Homo habilis', 'Homo erectus (Kỹ nghệ Acheulean)'],
    imageUrl: '/images/achievements/stone-tools.jpg',
    imageSource: 'Wikimedia Commons Paleolithic Archaeology Archive',
    metrics: [
      { label: 'Niên đại sớm nhất', value: '3,3 triệu năm (Lomekwi 3)' },
      { label: 'Thời gian sử dụng', value: '>1,5 triệu năm (Rìu Acheulean)' },
      { label: 'Tăng thể tích não', value: '450 cm³ → 1.000+ cm³' },
    ],
    summary:
      'Con người tiền sử biết chọn đá lửa (flint), thạch anh và đá bazan ghè đẽo có chủ đích tạo lưỡi sắc đối xứng hai mặt để xẻ thịt, đập tủy xương và gia công gỗ.',
    keyBreakthroughs: [
      'Kỹ nghệ Lomekwi (3,3 triệu năm) & Oldowan (2,6 triệu năm): ghè văng mảnh tước tạo cạnh bén sắc hơn móng vuốt thú săn mồi.',
      'Rìu tay hình giọt nước Acheulean (1,76 triệu năm): đòi hỏi tư duy hình học không gian đối xứng 3 chiều trong não bộ Homo erectus.',
      'Mũi lao gắn cán gỗ và cung tên thời Đồ Đá cũ muộn (~64.000 TCN tại Nam Phi) mở ra vũ khí tầm xa đầu tiên.',
    ],
    historicalImpact:
      'Khởi điểm của toàn bộ nền kỹ thuật cơ khí nhân loại: đôi bàn tay cầm công cụ kích thích sự phát triển vùng ngôn ngữ và tư duy trừu tượng của vỏ não người.',
  },
  {
    id: 'control-of-fire',
    title: 'Thuần Hóa, Duy Trì & Đánh Lửa Chủ Động',
    subtitle: 'Nguồn năng lượng hóa học – nhiệt học đầu tiên thay đổi cấu trúc sinh học loài người',
    eraId: 'stone-age',
    domain: 'tools-materials',
    dateDisplay: '~1.000.000 – 400.000 TCN',
    yearNumeric: -1000000,
    civilizationOrOrigin: 'Hang Wonderwerk (Nam Phi), Gesher Benot Ya\'aqov (Cận Đông) & Chu Khẩu Điếm',
    pioneers: ['Homo erectus', 'Homo heidelbergensis & Homo sapiens'],
    imageUrl: '/images/achievements/control-of-fire.jpg',
    imageSource: 'Wikimedia Commons Anthropological Archive',
    metrics: [
      { label: 'Bằng chứng bếp lửa cổ', value: '~1.000.000 năm trước' },
      { label: 'Nhiệt độ nung gốm sơ kỳ', value: '600°C – 900°C' },
      { label: 'Tiết kiệm năng lượng tiêu hóa', value: '+35% – 50% calo hấp thụ' },
    ],
    summary:
      'Làm chủ ngọn lửa giúp con người nấu chín thức ăn, sưởi ấm chinh phục vùng băng giá Á – Âu, xua đuổi mãnh thú đêm tối và mở ra không gian giao tiếp xã hội quanh bếp lửa.',
    keyBreakthroughs: [
      'Nấu chín tinh bột và protein làm ngắn đường ruột, giải phóng năng lượng khổng lồ nuôi bộ não Homo sapiens (tiêu thụ 20% tổng năng lượng cơ thể!).',
      'Đánh lửa chủ động bằng ma sát gỗ cứng hoặc đập đá lửa với quặng pirit sắt.',
      'Dùng nhiệt xử lý nhựa cây gắn công cụ và nung đất sét thành đồ gốm (~20.000–10.000 TCN).',
    ],
    historicalImpact:
      'Tiền đề tuyệt đối của luyện kim, gốm sứ, hóa học, động cơ nhiệt và mọi nền công nghiệp năng lượng hiện đại.',
  },
  {
    id: 'neolithic-agriculture-rice-wheat',
    title: 'Cách Mạng Nông Nghiệp Đá Mới & Thủy Lợi Lúa Nước – Lúa Mì',
    subtitle: 'Bước ngoặt từ săn bắt hái lượm du cư sang định cư, thặng dư lương thực và nhà nước',
    eraId: 'stone-age',
    domain: 'agriculture-urban',
    dateDisplay: '~9.500 – 7.000 TCN',
    yearNumeric: -9500,
    civilizationOrOrigin: 'Lưỡi liềm Màu mỡ (Lưỡng Hà), Lưu vực Trường Giang – Sông Hồng (Lúa nước) & Trung Mỹ (Ngô)',
    pioneers: ['Các cộng đồng nông dân Đá Mới Cận Đông, Bách Việt – Đông Á & Bản địa Châu Mỹ'],
    imageUrl: '/images/culture/neolithic-agricultural-revolution.jpg',
    imageSource: 'Wikimedia Commons Neolithic Heritage',
    metrics: [
      { label: 'Mật độ dân số tăng', value: 'Gấp 10 – 50 lần săn bắt' },
      { label: 'Dân số toàn cầu', value: '~5 triệu → >50 triệu người' },
      { label: 'Trung tâm thuần hóa độc lập', value: '7 vùng lớn trên Trái Đất' },
    ],
    summary:
      'Con người chủ động chọn giống lúa mì, lúa mạch, lúa nước, ngô, khoai tây và thuần dưỡng bò, cừu, lợn, trâu nước, tạo ra thặng dư lương thực nuôi sống các thành thị đầu tiên.',
    keyBreakthroughs: [
      'Thuần hóa lúa mì – lúa mạch tại Cận Đông (~9.500 TCN) và cây lúa nước (Oryza sativa) tại lưu vực Dương Tử – Đông Nam Á (~8.000–7.000 TCN).',
      'Xây dựng đê điều, mương phai thủy lợi theo thủy triều ("ruộng Lạc" thời Văn Lang) và kho dự trữ hạt giống.',
      'Chuyên môn hóa lao động xã hội: xuất hiện thợ thủ công, tư tế, chiến binh, kiến trúc sư và thị trấn cổ Jericho – Çatalhöyük.',
    ],
    historicalImpact:
      'Đặt nền móng vật chất trực tiếp cho sự ra đời của mọi thành phố, vương triều, luật pháp và chữ viết nhân loại.',
  },
  {
    id: 'wheel-axle-chariot',
    title: 'Phát Minh Bánh Xe, Trục Quay & Bàn Xoay Gốm',
    subtitle: 'Đột phá cơ học vĩ đại bậc nhất giải phóng vận tải đường bộ và cơ khí truyền động',
    eraId: 'bronze-river',
    domain: 'energy-transport',
    dateDisplay: '~3.500 – 2.000 TCN',
    yearNumeric: -3500,
    civilizationOrOrigin: 'Lưỡng Hà (Sumer), Thảo nguyên Pontic-Caspian & Đông Âu',
    pioneers: ['Các thợ gốm và thợ đóng xe cổ Sumer & Văn hóa Sintashta'],
    imageUrl: '/images/achievements/wheel-invention.jpg',
    imageSource: 'Bảo tàng Anh (Standard of Ur) / Wikimedia Commons',
    metrics: [
      { label: 'Bánh xe cổ nhất', value: '~3.500 TCN (Bàn xoay & Xe gỗ)' },
      { label: 'Bánh xe nan hoa nhẹ', value: '~2.000 TCN (Sintashta)' },
      { label: 'Tăng tải trọng vận chuyển', value: 'Gấp 8 – 12 lần sức thồ' },
    ],
    summary:
      'Việc kết hợp chính xác giữa bánh xe tròn với trục quay cố định (ổ trục – lỗ mộng giảm ma sát) là cấu trúc cơ học không hề tồn tại sẵn trong giới sinh vật vĩ mô.',
    keyBreakthroughs: [
      'Bàn xoay gốm tốc độ cao ở Uruk (~3.500 TCN) cho phép sản xuất đồ gốm hàng loạt đầu tiên.',
      'Xe bốn bánh gỗ đặc kéo bằng bò/lừa ở Sumer (~3.200 TCN) vận chuyển nông sản và đá xây dựng.',
      'Cải tiến bánh xe nan hoa mỏng nhẹ (~2.000 TCN) tạo ra chiến xa ngựa kéo làm đảo lộn học thuyết quân sự từ Ai Cập đến Nhà Thương.',
    ],
    historicalImpact:
      'Nguyên lý bánh xe – trục quay chính là trái tim của bánh răng đồng hồ, guồng nước, tua-bin điện và mọi phương tiện giao thông hiện đại.',
  },
  {
    id: 'writing-systems-alphabet',
    title: 'Sáng Tạo Hệ Thống Chữ Viết: Hình Nêm, Tượng Hình, Giáp Cốt & Bảng Chữ Cái',
    subtitle: 'Bộ nhớ ngoại vi bất tử truyền tải tri thức nhân loại vượt qua cái chết cá nhân',
    eraId: 'bronze-river',
    domain: 'writing-math-print',
    dateDisplay: '~3.400 – 1.050 TCN',
    yearNumeric: -3400,
    civilizationOrOrigin: 'Sumer (Uruk), Ai Cập, Ân Khư (Trung Hoa), Trung Mỹ Maya & Bờ biển Phoenicia',
    pioneers: ['Các thư lại Sumer – Ai Cập, vu sử Nhà Thương & Thương nhân Phoenicia'],
    imageUrl: '/images/culture/invention-of-writing-gilgamesh.jpg',
    imageSource: 'Bảo tàng Anh / Louvre (Wikimedia Commons)',
    metrics: [
      { label: 'Chữ hình nêm Uruk', value: '~3.400 – 3.200 TCN' },
      { label: 'Bảng chữ cái Phoenicia', value: '22 ký tự phụ âm (~1.050 TCN)' },
      { label: 'Ranh giới lịch sử', value: 'Tiền sử → Chính sử thành văn' },
    ],
    summary:
      'Từ những thẻ đất sét kiểm kê thóc lúa ở đền thờ Uruk, loài người phát minh ra khả năng mã hóa âm thanh lời nói thành ký hiệu thị giác bền vững.',
    keyBreakthroughs: [
      'Chữ Hình nêm (Cuneiform) trên bảng đất sét Lưỡng Hà ghi lại Sử thi Gilgamesh và Bộ luật Hammurabi (282 điều luật khắc đá).',
      'Chữ Tượng hình Ai Cập trên cuộn giấy cói Papyrus và Chữ Giáp Cốt nhà Thương (~1.250 TCN) — tổ tiên trực tiếp của chữ Hán.',
      'Bảng chữ cái biểu âm Phoenicia (~1.050 TCN) dân chủ hóa việc đọc viết, trở thành gốc của chữ Hy Lạp, Latinh, Ả Rập, Do Thái và Cyrillic.',
    ],
    historicalImpact:
      'Nếu không có chữ viết, không thể có tích lũy khoa học, luật pháp thành văn, hành chính nhà nước quy mô lớn hay sử học.',
  },
  {
    id: 'bronze-metallurgy-dong-son',
    title: 'Kỹ Thuật Luyện Kim Đồng Thau & Đúc Khuôn Tinh Xảo (Đỉnh Tư Mẫu Mậu – Trống Đồng Đông Sơn)',
    subtitle: 'Chế ngự phản ứng hóa nhiệt hợp kim Đồng – Thiếc mở ra Thời đại Đồ Đồng huy hoàng',
    eraId: 'bronze-river',
    domain: 'tools-materials',
    dateDisplay: '~3.300 – 300 TCN',
    yearNumeric: -3300,
    civilizationOrOrigin: 'Cận Đông, Lưu vực Hoàng Hà, Châu Âu & Văn minh Sông Hồng (Đông Sơn – Việt Nam)',
    pioneers: ['Nghệ nhân đúc đồng Lưỡng Hà, Nhà Thương – Chu & Cư dân Lạc Việt (Văn hóa Đông Sơn)'],
    imageUrl: '/images/achievements/bronze-dongson.jpg',
    imageSource: 'Bảo tàng Lịch sử Quốc gia Việt Nam (Trống đồng Ngọc Lũ) / Wikimedia Commons',
    metrics: [
      { label: 'Nhiệt độ nóng chảy đồng', value: '1.085°C (Pha 10–15% Thiếc)' },
      { label: 'Đỉnh đồng lớn nhất cổ đại', value: '832,8 kg (Hậu Mẫu Mậu)' },
      { label: 'Đỉnh cao Đông Sơn', value: 'Trống Ngọc Lũ đúc liền khối' },
    ],
    summary:
      'Pha trộn đồng đỏ với thiếc theo tỷ lệ chuẩn tạo ra hợp kim đồng thau cứng gấp nhiều lần đồng nguyên chất, đúc được lưỡi cày, kiếm sắc, chuông nhạc và trống đồng rỗng ruột cực mỏng.',
    keyBreakthroughs: [
      'Lò nung ống thổi gió đạt nhiệt độ trên 1.100°C và mạng lưới thương mại thiếc xuyên lục địa.',
      'Kỹ thuật khuôn sáp chảy (lost-wax) và khuôn ghép nhiều mảnh tạo nên Trống đồng Ngọc Lũ – Hoàng Hạ (Việt Nam) khắc họa tinh xảo thuyền chiến, giã gạo, chim Lạc và ngôi sao mặt trời.',
      'Hợp kim đồng mạ muối crôm chống rỉ sét trên Kiếm Việt Vương Câu Tiễn đi trước kỹ thuật hiện đại hơn 2.000 năm.',
    ],
    historicalImpact:
      'Mở đầu ngành khoa học vật liệu và luyện kim học, thúc đẩy thương mại đường dài và nông nghiệp cày bừa năng suất cao.',
  },
  {
    id: 'iron-steel-metallurgy',
    title: 'Luyện Sắt Rèn & Thép Carbon (Từ Tiểu Á Hittite Đến Thép Wootz Ấn Độ & Lò Cao Nhà Hán)',
    subtitle: 'Kim loại phổ biến thứ 4 vỏ Trái Đất dân chủ hóa công cụ nông nghiệp và quân sự',
    eraId: 'classical',
    domain: 'tools-materials',
    dateDisplay: '~1.200 TCN – 400 SCN',
    yearNumeric: -1200,
    civilizationOrOrigin: 'Tiểu Á (Hittite), Ấn Độ (Thép Wootz / Trụ sắt Delhi) & Trung Hoa (Gang đúc lò cao)',
    pioneers: ['Thợ rèn Anatolia, Luyện kim gia Nam Ấn & Kỹ sư lò cao thời Chiến Quốc – Nhà Hán'],
    imageUrl: '/images/achievements/iron-metallurgy.jpg',
    imageSource: 'Trụ sắt không gỉ Delhi (Thế kỷ 4 SCN) / Wikimedia Commons',
    metrics: [
      { label: 'Nhiệt độ nóng chảy sắt', value: '1.538°C' },
      { label: 'Trụ sắt Delhi (402 SCN)', value: '>1.600 năm không bị gỉ sét' },
      { label: 'Khai hoang rừng rậm', value: 'Mở rộng đất cày gấp 4 lần' },
    ],
    summary:
      'Khác với thiếc hiếm hoi, quặng sắt phân bố rộng khắp mọi châu lục; khi làm chủ kỹ thuật thấm carbon và tôi thép, nhân loại có được lưỡi cày sắt phá rừng sâu và vũ khí thép bền bỉ.',
    keyBreakthroughs: [
      'Kỹ thuật rèn sắt xốp thấm carbon và tôi nước lạnh (~1.200–1.000 TCN) mở màn Thời đại Đồ Sắt.',
      'Trung Hoa phát minh lò cao ống bễ sức nước (Đỗ Thi năm 31 SCN) nấu chảy gang lỏng và luyện thép Bách luyện sớm hơn châu Âu trên 1.200 năm.',
      'Ấn Độ luyện Thép nồi nấu Wootz (nguồn gốc thép Damascus huyền thoại) và đúc Trụ sắt Delhi nặng 6 tấn chứa hàm lượng phốt-pho bảo vệ bề mặt suốt 16 thế kỷ không gỉ!',
    ],
    historicalImpact:
      'Sắt và thép trở thành bộ xương sống của toàn bộ hạ tầng văn minh từ cày sắt cổ đại đến đường sắt, cầu treo và tòa nhà chọc trời.',
  },
  {
    id: 'greek-geometry-scientific-method',
    title: 'Hình Học Tiên Đề Euclid, Cơ Học Archimedes & Tính Chu Vi Trái Đất',
    subtitle: 'Đặt nền móng tư duy chứng minh toán học chặt chẽ và thực nghiệm vật lý cổ điển',
    eraId: 'classical',
    domain: 'writing-math-print',
    dateDisplay: '~600 – 200 TCN',
    yearNumeric: -300,
    civilizationOrOrigin: 'Hy Lạp Cổ đại, Syracuse & Viện Bảo tàng – Thư viện Alexandria (Ai Cập)',
    pioneers: ['Pythagoras, Aristóteles, Euclid', 'Archimedes xứ Syracuse', 'Eratosthenes & Hipparchus'],
    imageUrl: '/images/culture/axial-age-philosophy-science.jpg',
    imageSource: 'Trường học Athens (Raphael) / Wikimedia Commons',
    metrics: [
      { label: 'Bộ Cơ sở của Euclid', value: '13 quyển (In nhiều nhất sau Kinh Thánh)' },
      { label: 'Eratosthenes đo Trái Đất', value: 'Sai số chỉ <2% (~39.690 km)!' },
      { label: 'Máy tính bánh răng cổ', value: 'Cỗ máy Antikythera (~150 TCN)' },
    ],
    summary:
      'Chuyển từ kinh nghiệm đo đạc thực hành sang hệ thống chứng minh logic từ tiên đề, khám phá định luật đòn bẩy, lực đẩy thủy tĩnh và khẳng định Trái Đất hình cầu.',
    keyBreakthroughs: [
      'Euclid hệ thống hóa Hình học phẳng và không gian trong bộ "Cơ sở" (~300 TCN) dùng làm sách giáo khoa suốt 2.200 năm.',
      'Archimedes tìm ra lực đẩy chất lỏng, nguyên lý đòn bẩy – ròng rọc, đinh ốc bơm nước và phương pháp vét kiệt (tiền thân phép tính vi tích phân!).',
      'Năm ~240 TCN Eratosthenes chỉ dùng bóng nắng tại Aswan và Alexandria ngày Hạ chí đã tính ra chu vi Trái Đất chính xác đáng kinh ngạc.',
    ],
    historicalImpact:
      'Xây dựng ngôn ngữ logic suy diễn và mô hình hóa hình học cho thiên văn học, kiến trúc, bản đồ học và vật lý hiện đại.',
  },
  {
    id: 'papermaking-cai-lun',
    title: 'Phát Minh Nghề Làm Giấy (Thái Luân — Đông Hán Năm 105 SCN)',
    subtitle: 'Vật liệu lưu trữ nhẹ, rẻ và bền bỉ thay thế thẻ tre nặng nề cùng da cừu đắt đỏ',
    eraId: 'classical',
    domain: 'writing-math-print',
    dateDisplay: 'TK 2 TCN – 105 SCN',
    yearNumeric: 105,
    civilizationOrOrigin: 'Kinh đô Lạc Dương (Nhà Đông Hán — Trung Hoa), lan sang Thế giới Ả Rập (751) & Châu Âu (TK 12)',
    pioneers: ['Thái Luân (Cai Lun — Thượng phương lệnh Đông Hán)', 'Các thợ giấy Samarkand – Baghdad – Dương Bưởi'],
    imageUrl: '/images/achievements/papermaking.jpg',
    imageSource: 'Quy trình xeo giấy truyền thống Thiên Công Khai Vật / Wikimedia Commons',
    metrics: [
      { label: 'Mốc chuẩn hóa công nghệ', value: 'Năm 105 SCN (Thái Luân)' },
      { label: 'Giảm giá thành sách viết', value: 'Rẻ hơn lụa & da cừu >20 lần' },
      { label: 'Truyền sang Tây Á', value: 'Sau Trận sông Talas (751)' },
    ],
    summary:
      'Thái Luân chuẩn hóa quy trình nghiền vỏ cây dâu, sợi gai, giẻ rách và lưới đánh cá cũ thành bột xơ thực vật tráng mỏng phơi khô, tạo ra tờ giấy phẳng nhẹ ưu việt.',
    keyBreakthroughs: [
      'Tận dụng nguyên liệu xơ thực vật tái chế cực rẻ thay cho thẻ tre cồng kềnh (Học giả Huệ Thi đi đâu phải chở 5 xe thẻ tre mới đủ sách!) và lụa đắt đỏ.',
      'Sau trận sông Talas (751), kỹ thuật làm giấy truyền tới Samarkand và Baghdad (793), giúp Thời Hoàng kim Hồi giáo xây dựng các thư viện hàng trăm nghìn cuốn sách.',
      'Truyền tới Tây Ban Nha – Ý thế kỷ 12–13, tạo điều kiện vật chất tiên quyết cho máy in Gutenberg sau này.',
    ],
    historicalImpact:
      'Một trong Tứ Đại Phát Minh làm bùng nổ tốc độ phổ cập giáo dục, hành chính nhà nước, tiền giấy và văn học toàn cầu.',
  },
  {
    id: 'zero-decimal-algebra',
    title: 'Hệ Đếm Thập Phân Vị Trí, Phát Minh Chữ Số 0 & Đại Số Học (Al-Khwarizmi)',
    subtitle: 'Cuộc cách mạng toán học giải phóng nhân loại khỏi chữ số La Mã cồng kềnh và khai sinh Thuật toán',
    eraId: 'medieval',
    domain: 'writing-math-print',
    dateDisplay: 'TK 3 – TK 9 SCN (628 & 820)',
    yearNumeric: 628,
    civilizationOrOrigin: 'Ấn Độ Cổ điển (Bản thảo Bakhshali – Aryabhata – Brahmagupta) & Viện Trí Tuệ Baghdad',
    pioneers: ['Aryabhata (476–550)', 'Brahmagupta (628 — Định nghĩa phép toán số 0)', 'Muhammad ibn Musa al-Khwarizmi (Baghdad)'],
    imageUrl: '/images/achievements/zero-mathematics.jpg',
    imageSource: 'Bản thảo toán học Bakhshali khắc ký hiệu số 0 cổ nhất / Bảo tàng Bodleian Oxford',
    metrics: [
      { label: 'Định luật toán học số 0', value: 'Năm 628 (Brahmasphutasiddhanta)' },
      { label: 'Khai sinh Đại số & Algorithm', value: '~820 SCN (Al-Khwarizmi)' },
      { label: 'Ký hiệu biểu diễn mọi số', value: 'Chỉ cần đúng 10 chữ số (0–9)' },
    ],
    summary:
      'Các nhà toán học Ấn Độ không chỉ dùng dấu chấm làm chỗ trống vị trí mà chính thức định nghĩa Số 0 (Śūnya) cùng số âm như những con số độc lập, sau đó được các học giả Hồi giáo Baghdad phát triển thành Đại số học (Algebra) và truyền sang châu Âu.',
    keyBreakthroughs: [
      'Năm 628, Brahmagupta lần đầu tiên lập quy tắc cộng, trừ, nhân với số 0 và số âm (khoản nợ).',
      'Khoảng năm 820 tại Baghdad, Al-Khwarizmi viết chuyên luận "Al-Jabr" khai sinh ngành Đại số học (Algebra); tên Latinh hóa của ông (Algoritmi) trở thành từ "Algorithm" (Thuật toán)!',
      'Năm 1202 Fibonacci qua cuốn Liber Abaci phổ biến hệ chữ số Ấn Độ – Ả Rập khắp châu Âu mở đường cho kế toán ngân hàng và vật lý toán học.',
    ],
    historicalImpact:
      'Không có số 0 và thuật toán của Al-Khwarizmi sẽ không thể có vi tích phân, hệ nhị phân (0 và 1) hay bất kỳ chiếc máy tính điện tử nào.',
  },
  {
    id: 'compass-gunpowder-movable-type',
    title: 'La Bàn Hàng Hải, Thuốc Súng & Kỹ Thuật In Chữ Rời (Bắc Tống – Triều Tiên – Gutenberg)',
    subtitle: 'Bộ ba công nghệ trung đại phá vỡ biên giới đại dương, thành lũy phong kiến và độc quyền sách vở',
    eraId: 'medieval',
    domain: 'writing-math-print',
    dateDisplay: '1040 – 1450',
    yearNumeric: 1045,
    civilizationOrOrigin: 'Nhà Tống (Trung Hoa), Vương triều Goryeo (Triều Tiên 1377) & Mainz (Đức — Gutenberg 1450)',
    pioneers: ['Tất Thăng (In chữ đất nung 1045)', 'Thợ in kim loại Goryeo (Jikji 1377)', 'Johannes Gutenberg (Máy in trục vít 1450)'],
    imageUrl: '/images/culture/renaissance-gutenberg-press.jpg',
    imageSource: 'Wikimedia Commons Printing & Maritime Technology Archive',
    metrics: [
      { label: 'In chữ rời đầu tiên', value: '1045 (Tất Thăng) & 1377 (Kim loại Jikji)' },
      { label: 'Bùng nổ sách tại Châu Âu', value: '20 triệu bản in chỉ trong 50 năm!' },
      { label: 'La bàn từ tính đi biển', value: 'Thế kỷ 11 (Mộng Khê Bút Đàm)' },
    ],
    summary:
      'Như triết gia Francis Bacon năm 1620 từng nhận định: In ấn, Thuốc súng và La bàn là ba phát minh đã thay đổi toàn bộ diện mạo và trạng thái vạn vật trên toàn thế giới.',
    keyBreakthroughs: [
      'Kim nam châm chỉ hướng trên la bàn nước giúp tàu biển vượt đại dương mù sương không cần nhìn sao trời, trực tiếp mở ra Thời đại Khám phá (Trịnh Hòa, Columbus, Magellan).',
      'Công thức thuốc súng đen (diêm tiêu, lưu huỳnh, than củi trong Vũ Kinh Tổng Yếu 1044) khai sinh hỏa thương, súng thần cơ và đại bác đánh sập tường thành hiệp sĩ trung cổ.',
      'Máy in hợp kim chì – thiếc – antimon và mực dầu của Gutenberg (1450) giảm giá sách 85%, châm ngòi Phong trào Phục hưng, Cải cách Tôn giáo và Cách mạng Khoa học.',
    ],
    historicalImpact:
      'Kết thúc Thời Trung Cổ, kết nối toàn bộ các lục địa thành một hệ thống thương mại – tri thức toàn cầu duy nhất.',
  },
  {
    id: 'scientific-revolution-newton',
    title: 'Thuyết Nhật Tâm, Kính Thiên Văn, Giải Tích & Định Luật Vạn Vật Hấp Dẫn',
    subtitle: 'Cuộc Cách mạng Khoa học giải mã vũ trụ bằng phương trình toán học chính xác',
    eraId: 'early-modern',
    domain: 'physics-space',
    dateDisplay: '1543 – 1687',
    yearNumeric: 1687,
    civilizationOrOrigin: 'Châu Âu Cận đại (Ba Lan – Ý – Đức – Anh – Hà Lan)',
    pioneers: ['Nicolaus Copernicus', 'Galileo Galilei & Johannes Kepler', 'Sir Isaac Newton & Gottfried Leibniz'],
    imageUrl: '/images/culture/scientific-revolution-enlightenment.jpg',
    imageSource: 'Principia Mathematica (1687) / Wikimedia Commons',
    metrics: [
      { label: 'Tác phẩm bước ngoặt', value: '1543 (De revolutionibus) & 1687 (Principia)' },
      { label: 'Độ phóng đại kính Galileo', value: '30x (Phát hiện 4 vệ tinh Sao Mộc 1610)' },
      { label: 'Công cụ toán học mới', value: 'Phép tính Vi phân & Tích phân' },
    ],
    summary:
      'Con người chứng minh Trái Đất không phải trung tâm vũ trụ và phát hiện ra rằng quả táo rơi trên mặt đất cùng quỹ đạo Mặt Trăng trên bầu trời đều tuân theo cùng một định luật vật lý vạn năng.',
    keyBreakthroughs: [
      'Copernicus đặt Mặt Trời ở tâm (1543), Kepler tìm ra quỹ đạo elip hành tinh và Galileo hướng kính thiên văn lên bầu trời đêm năm 1609–1610.',
      'Francis Bacon và René Descartes xác lập Phương pháp Khoa học thực nghiệm kiểm chứng giả thuyết.',
      'Năm 1687, Isaac Newton công bố cuốn Principia: thiết lập 3 Định luật Chuyển động, Định luật Vạn vật hấp dẫn và đồng sáng lập phép tính Giải tích (cùng Leibniz).',
    ],
    historicalImpact:
      'Nền tảng cơ học cổ điển giúp con người thiết kế cầu cống, máy móc công nghiệp và tính toán chính xác quỹ đạo phóng tàu vũ trụ ngày nay.',
  },
  {
    id: 'watt-steam-engine-railways',
    title: 'Động Cơ Hơi Nước Cải Tiến (James Watt) & Mạng Lưới Đường Sắt – Tàu Thủy',
    subtitle: 'Chuyển hóa năng lượng nhiệt than đá thành cơ năng liên tục — Trái tim Cách mạng Công nghiệp I',
    eraId: 'industrial-19c',
    domain: 'energy-transport',
    dateDisplay: '1712 / 1769 – 1830',
    yearNumeric: 1769,
    civilizationOrOrigin: 'Vương quốc Anh (Glasgow – Birmingham – Manchester) & Lan tỏa toàn cầu',
    pioneers: ['Thomas Newcomen (1712)', 'James Watt (Bình ngưng tách rời 1769)', 'George Stephenson (Đầu máy xe lửa Rocket 1829)'],
    imageUrl: '/images/achievements/steam-engine.jpg',
    imageSource: 'Bảo tàng Khoa học Luân Đôn (Động cơ James Watt) / Wikimedia Commons',
    metrics: [
      { label: 'Giảm tiêu hao nhiên liệu', value: 'Tiết kiệm 75% than so với máy cũ' },
      { label: 'Đường sắt thế giới 1830→1900', value: '150 km → >800.000 km!' },
      { label: 'Năng suất dệt sợi cơ khí', value: 'Tăng gấp >100 lần thủ công' },
    ],
    summary:
      'Lần đầu tiên trong lịch sử, loài người thoát khỏi giới hạn sinh học của cơ bắp người – súc vật và sự phụ thuộc vào gió hay dòng sông để đặt nhà máy sản xuất hàng loạt ở bất kỳ đâu.',
    keyBreakthroughs: [
      'Bình ngưng tụ hơi nước riêng biệt và cơ cấu bánh răng hành tinh – bộ điều tốc ly tâm của James Watt (1769–1784) tạo chuyển động quay êm ái chạy máy dệt, búa rèn, lò luyện thép.',
      'Tàu thủy hơi nước của Robert Fulton (1807) vượt ngược dòng sông và vượt Đại Tây Dương bất chấp chiều gió.',
      'Tuyến đường sắt chở khách liên tỉnh đầu tiên Liverpool – Manchester (1830) của Stephenson thu nhỏ lục địa và khai sinh hệ thống múi giờ chuẩn quốc tế.',
    ],
    historicalImpact:
      'Phá vỡ "Bẫy thu nhập Malthus" kéo dài suốt 10.000 năm nông nghiệp, khởi đầu thời kỳ tăng trưởng GDP bình quân đầu người theo hàm mũ.',
  },
  {
    id: 'electricity-ac-grid-telegraph',
    title: 'Điện Từ Học, Lưới Điện Xoay Chiều, Bóng Đèn & Viễn Thông Điện Tín – Vô Tuyến',
    subtitle: 'Chinh phục lực điện từ thắp sáng đêm tối và truyền tin tức thời với vận tốc ánh sáng',
    eraId: 'industrial-19c',
    domain: 'energy-transport',
    dateDisplay: '1831 – 1895',
    yearNumeric: 1879,
    civilizationOrOrigin: 'Châu Âu & Bắc Mỹ (Anh – Mỹ – Đức – Ý)',
    pioneers: [
      'Michael Faraday & James Clerk Maxwell',
      'Thomas Edison (Đèn dây tóc & Trạm điện 1879–1882)',
      'Nikola Tesla (Động cơ & Lưới điện xoay chiều AC)',
      'Samuel Morse, Alexander Graham Bell & Guglielmo Marconi',
    ],
    imageUrl: '/images/achievements/electricity-grid.jpg',
    imageSource: 'Nikola Tesla & Thí nghiệm Điện cao tần / Wikimedia Commons',
    metrics: [
      { label: 'Cảm ứng điện từ Faraday', value: 'Năm 1831 (Máy phát điện đầu tiên)' },
      { label: 'Cáp điện tín xuyên Đại Tây Dương', value: '1858–1866 (Từ 2 tuần còn vài phút!)' },
      { label: 'Nhà máy thủy điện xoay chiều', value: 'Thác Niagara (Tesla – Westinghouse 1895)' },
    ],
    summary:
      'Từ khám phá cảm ứng điện từ của Faraday và 4 phương trình sóng điện từ tuyệt đẹp của Maxwell, nhân loại xây dựng mạng lưới điện năng truyền tải đi xa hàng trăm km và thông tin liên lạc tức thời xuyên đại dương.',
    keyBreakthroughs: [
      'Định luật cảm ứng điện từ Faraday (1831) biến cơ năng thành dòng điện và ngược lại (động cơ điện).',
      'Hệ thống dòng điện xoay chiều nhiều pha (AC) và máy biến áp của Nikola Tesla giải bài toán truyền tải điện cao thế đi xa với hao phí cực thấp.',
      'Điện tín Morse (1844), điện thoại Bell (1876) và sóng vô tuyến radio (Hertz – Marconi 1895) xóa bỏ khoảng cách thời gian thông tin toàn cầu.',
    ],
    historicalImpact:
      'Điện năng trở thành dòng máu nuôi sống toàn bộ nền văn minh hiện đại từ chiếu sáng, sản xuất, y tế đến trung tâm dữ liệu số.',
  },
  {
    id: 'vaccines-germ-theory-penicillin',
    title: 'Vắc-xin, Thuyết Vi Trùng Gây Bệnh & Kháng Sinh Penicillin',
    subtitle: 'Cuộc cách mạng y sinh học nhân đôi tuổi thọ trung bình của toàn nhân loại',
    eraId: 'twentieth-century',
    domain: 'medicine-genetics',
    dateDisplay: '1796 / 1860s – 1928 / 1942',
    yearNumeric: 1928,
    civilizationOrOrigin: 'Anh, Pháp, Đức & Hoa Kỳ (Phổ cập toàn cầu qua WHO)',
    pioneers: [
      'Edward Jenner (Vắc-xin Đậu mùa 1796)',
      'Louis Pasteur & Robert Koch (Thuyết Vi trùng & Tiệt trùng)',
      'Sir Alexander Fleming (Phát hiện Penicillin 1928)',
      'Howard Florey & Ernst Chain (Tinh chế sản xuất hàng loạt 1941)',
    ],
    imageUrl: '/images/achievements/vaccines-penicillin.jpg',
    imageSource: 'Alexander Fleming trong phòng thí nghiệm St Mary / Wikimedia Commons',
    metrics: [
      { label: 'Tuổi thọ bình quân thế giới', value: '~31 tuổi (1900) → >73 tuổi (2026)' },
      { label: 'Sinh mạng kháng sinh cứu sống', value: '>200.000.000 người!' },
      { label: 'Xóa sổ hoàn toàn bệnh Đậu mùa', value: 'Năm 1980 (Tiêm chủng toàn cầu)' },
    ],
    summary:
      'Suốt hàng vạn năm, nhiễm trùng vết thương nhỏ hay dịch bệnh cướp đi mạng sống một nửa trẻ em trước tuổi trưởng thành; thuyết vi trùng, vắc-xin và thuốc kháng sinh đã lật ngược hoàn toàn cuộc chiến sinh tồn với vi sinh vật.',
    keyBreakthroughs: [
      'Edward Jenner tạo vắc-xin ngừa đậu mùa đầu tiên (1796); Louis Pasteur và Robert Koch chứng minh vi khuẩn gây bệnh, phát triển vắc-xin bệnh dại, khử trùng phẫu thuật (Joseph Lister) và nước sạch đô thị.',
      'Tháng 09/1928, Alexander Fleming phát hiện nấm mốc Penicillium notatum tiết chất tiêu diệt tụ cầu khuẩn, mở ra kỷ nguyên Kháng sinh.',
      'Florey và Chain tinh chế sản xuất công nghiệp Penicillin kịp cứu sống hàng trăm nghìn thương binh Thế chiến II và hàng trăm triệu bệnh nhân hậu chiến.',
    ],
    historicalImpact:
      'Thành tựu nhân đạo cứu sống nhiều sinh mạng con người nhất trong lịch sử (cùng với phân đạm tổng hợp Haber-Bosch nuôi nửa dân số thế giới).',
  },
  {
    id: 'automobile-aviation-wright',
    title: 'Động Cơ Đốt Trong, Ô Tô Dây Chuyền & Chuyến Bay Có Động Cơ Đầu Tiên (Anh Em Nhà Wright)',
    subtitle: 'Hiện thực hóa giấc mơ bay lượn ngàn đời và kết nối giao thông cá nhân – hàng không toàn cầu',
    eraId: 'twentieth-century',
    domain: 'energy-transport',
    dateDisplay: '1886 – 17/12/1903',
    yearNumeric: 1903,
    civilizationOrOrigin: 'Đức (Karl Benz – Rudolf Diesel) & Hoa Kỳ (Orville & Wilbur Wright tại Kitty Hawk)',
    pioneers: ['Nikolaus Otto, Karl Benz & Bertha Benz (1886)', 'Orville & Wilbur Wright (Chuyến bay 17/12/1903)', 'Henry Ford (Dây chuyền lắp ráp 1913)', 'Frank Whittle & Hans von Ohain (Động cơ phản lực)'],
    imageUrl: '/images/achievements/wright-flyer.jpg',
    imageSource: 'Khoảnh khắc cất cánh đầu tiên của chiếc Wright Flyer ngày 17/12/1903 / Thư viện Quốc hội Mỹ',
    metrics: [
      { label: 'Chuyến bay đầu tiên 17/12/1903', value: '12 giây • Xa 36,5 mét' },
      { label: 'Từ máy bay gỗ đến Mặt Trăng', value: 'Chỉ mất đúng 66 năm (1903→1969)!' },
      { label: 'Hành khách hàng không 2026', value: '~5 tỷ lượt khách/năm' },
    ],
    summary:
      'Động cơ đốt trong tỷ số công suất/trọng lượng cao không chỉ khai sinh ngành công nghiệp ô tô mà còn giúp anh em nhà Wright chế tạo chiếc máy bay nặng hơn không khí có điều khiển 3 trục đầu tiên.',
    keyBreakthroughs: [
      'Karl Benz chế tạo xe hơi chạy xăng đầu tiên (1886) và dây chuyền lắp ráp tự động Ford Model T (1913) giảm thời gian lắp xe từ 12 giờ xuống còn 93 phút.',
      'Ngày 17/12/1903 tại đồi cát Kitty Hawk (Bắc Carolina), anh em nhà Wright thực hiện thành công chuyến bay có động cơ và điều khiển liệng cánh 3 chiều đầu tiên.',
      'Sự ra đời của động cơ phản lực và máy bay thân rộng biến mọi điểm trên địa cầu chỉ còn cách nhau dưới 20 giờ bay.',
    ],
    historicalImpact:
      'Tái định hình hoàn toàn quy hoạch đô thị, chuỗi cung ứng thương mại, du lịch quốc tế và chiến tranh không quân hiện đại.',
  },
  {
    id: 'relativity-quantum-nuclear',
    title: 'Thuyết Tương Đối (Einstein), Cơ Học Lượng Tử & Năng Lượng Nguyên Tử ($E = mc^2$)',
    subtitle: 'Cuộc cách mạng vật lý thế kỷ 20 khám phá bản chất không – thời gian, hạt hạ nguyên tử và năng lượng hạt nhân',
    eraId: 'twentieth-century',
    domain: 'physics-space',
    dateDisplay: '1900 – 1945',
    yearNumeric: 1905,
    civilizationOrOrigin: 'Đức – Thụy Sĩ – Đan Mạch – Anh – Pháp – Hoa Kỳ',
    pioneers: [
      'Albert Einstein (Thuyết Tương đối Hẹp 1905 & Rộng 1915)',
      'Max Planck, Niels Bohr, Werner Heisenberg & Erwin Schrödinger',
      'Marie Curie, Ernest Rutherford, Lise Meitner & Enrico Fermi',
    ],
    imageUrl: '/images/achievements/relativity-einstein.jpg',
    imageSource: 'Albert Einstein (1921 — Giải Nobel Vật lý) / Wikimedia Commons',
    metrics: [
      { label: 'Phương trình nổi tiếng nhất', value: 'E = mc² (1 gram vật chất ≈ 90 TJ)' },
      { label: 'Lò phản ứng hạt nhân đầu tiên', value: '02/12/1942 (Chicago Pile-1 – Fermi)' },
      { label: 'Ứng dụng GPS hiện đại', value: 'Bắt buộc hiệu chỉnh Tương đối tính!' },
    ],
    summary:
      'Vật lý hiện đại lật đổ quan niệm không – thời gian tuyệt đối, giải thích thế giới lượng tử vi mô của nguyên tử – photon và giải phóng nguồn năng lượng khổng lồ bên trong hạt nhân nguyên tử.',
    keyBreakthroughs: [
      'Albert Einstein thống nhất không gian – thời gian, khối lượng – năng lượng và giải thích hấp dẫn là sự uốn cong không-thời gian (tiên đoán lỗ đen và sóng hấp dẫn được LIGO xác nhận năm 2015).',
      'Cơ học lượng tử (Planck, Bohr, Heisenberg, Schrödinger, Dirac) đặt nền tảng lý thuyết trực tiếp cho chất bán dẫn, tia Laser, chụp cộng hưởng từ MRI và máy tính lượng tử.',
      'Phản ứng phân hạch dây chuyền có kiểm soát của Enrico Fermi (1942) mở ra điện hạt nhân không phát thải carbon (cũng như răn đe hạt nhân toàn cầu).',
    ],
    historicalImpact:
      'Mọi thiết bị điện tử bán dẫn, định vị vệ tinh GPS (nếu không hiệu chỉnh giãn thời gian tương đối sẽ lệch 10 km mỗi ngày!), laser cáp quang và y học hạt nhân đều sinh ra từ cuộc cách mạng này.',
  },
  {
    id: 'transistor-integrated-circuit-computer',
    title: 'Máy Tính Lý Thuyết Turing, Bóng Bán Dẫn Transistor & Vi Mạch Tích Hợp (Microchip)',
    subtitle: 'Viên gạch nguyên tử của Kỷ nguyên Số — Thu nhỏ hàng chục tỷ công tắc logic vào một móng tay silicon',
    eraId: 'twentieth-century',
    domain: 'electronics-ai',
    dateDisplay: '1936 / 1947 – 1971',
    yearNumeric: 1947,
    civilizationOrOrigin: 'Vương quốc Anh (Alan Turing) & Hoa Kỳ (Bell Labs – Thung lũng Silicon)',
    pioneers: [
      'Alan Turing & John von Neumann (Kiến trúc Máy tính Đa năng)',
      'John Bardeen, Walter Brattain & William Shockley (Transistor 1947)',
      'Jack Kilby & Robert Noyce (Vi mạch IC 1958–1959)',
      'Federico Faggin & Ted Hoff (Vi xử lý Intel 4004 năm 1971)',
    ],
    imageUrl: '/images/achievements/transistor-microchip.jpg',
    imageSource: 'Mô hình bóng bán dẫn Transistor đầu tiên tại Bell Labs (12/1947) / Wikimedia Commons',
    metrics: [
      { label: 'Phát minh Transistor', value: '23/12/1947 (Bell Labs — Nobel 1956)' },
      { label: 'Định luật Moore (1971 → 2026)', value: '2.300 → >200.000.000.000 bóng bán dẫn/chip!' },
      { label: 'Tiến trình quang khắc 2026', value: '2 nanomet (High-NA EUV)' },
    ],
    summary:
      'Việc thay thế đèn chân không thủy tinh cồng kềnh dễ cháy bằng bóng bán dẫn chất rắn trên tinh thể bán dẫn Silicon đã tạo ra sản phẩm nhân tạo được sản xuất nhiều nhất trong toàn bộ lịch sử vũ trụ.',
    keyBreakthroughs: [
      'Bài báo năm 1936 của Alan Turing định nghĩa "Máy Turing vạn năng" và kiến trúc bộ nhớ lưu chương trình Von Neumann (1945).',
      'Bóng bán dẫn Transistor (1947) và Vi mạch tích hợp phẳng (IC 1958–1959) khắc hàng loạt linh kiện lên một đế Silicon duy nhất.',
      'Định luật Moore nhân đôi mật độ bóng bán dẫn mỗi ~2 năm, đưa sức mạnh siêu máy tính chiếm cả tòa nhà thập niên 1960 vào chiếc điện thoại bỏ túi.',
    ],
    historicalImpact:
      'Bóng bán dẫn được giới sử học công nghệ đánh giá là phát minh công nghiệp quan trọng nhất thế kỷ 20, làm nền tảng phần cứng cho mọi máy tính, điện thoại và mô hình AI.',
  },
  {
    id: 'dna-double-helix-genome-crispr',
    title: 'Khám Phá Chuỗi Xoắn Kép DNA, Giải Mã Bộ Gen Người & Chỉnh Sửa Gen CRISPR / mRNA',
    subtitle: 'Đọc và viết lại "Mã nguồn sự sống" — Kỷ nguyên Y học Chính xác & Sinh học Phân tử',
    eraId: 'twentieth-century',
    domain: 'medicine-genetics',
    dateDisplay: '1953 – 2020 / 2026',
    yearNumeric: 1953,
    civilizationOrOrigin: 'Cambridge – London (Anh), Hoa Kỳ, Pháp, Đức & Quốc tế',
    pioneers: [
      'Rosalind Franklin, James Watson, Francis Crick & Maurice Wilkins (1953)',
      'Dự án Bộ Gen Người Quốc tế (1990–2003)',
      'Emmanuelle Charpentier & Jennifer Doudna (CRISPR-Cas9 — Nobel 2020)',
      'Katalin Karikó & Drew Weissman (Công nghệ vắc-xin mRNA — Nobel 2023)',
    ],
    imageUrl: '/images/achievements/dna-crispr.png',
    imageSource: 'Cấu trúc Chuỗi xoắn kép phân tử DNA / Wikimedia Commons',
    metrics: [
      { label: 'Giải mã cấu trúc DNA', value: '25/04/1953 (Bức ảnh nhiễu xạ Tia X số 51)' },
      { label: 'Chi phí giải trình tự 1 bộ gen', value: '3 tỷ USD (2003) → <200 USD (2026)!' },
      { label: 'Độ dài mã di truyền người', value: '~3,2 tỷ cặp base (A-T, G-C)' },
    ],
    summary:
      'Khám phá cấu trúc xoắn kép DNA năm 1953 giúp nhân loại hiểu cách mọi sinh vật trên Trái Đất lưu trữ, sao chép thông tin di truyền qua 4 chữ cái hóa học A, T, G, C.',
    keyBreakthroughs: [
      'Từ ảnh nhiễu xạ tia X số 51 sắc nét của Rosalind Franklin, Watson và Crick công bố mô hình xoắn kép DNA tháng 04/1953.',
      'Hoàn thành giải mã trọn vẹn Bộ Gen Người (Human Genome Project 2003–2022 T2T) mở đường chẩn đoán sớm ung thư và bệnh di truyền.',
      '"Chiếc kéo phân tử" CRISPR-Cas9 cho phép chữa khỏi lâm sàng bệnh hồng cầu hình liềm (được phê duyệt điều trị thực tế 2023–2026) và vắc-xin mRNA cứu hàng chục triệu người trong đại dịch COVID-19.',
    ],
    historicalImpact:
      'Đưa nhân loại từ chỗ chịu đựng số phận di truyền sang khả năng chủ động sửa chữa đột biến gen, thiết kế liệu pháp miễn dịch ung thư cá thể hóa và chọn tạo giống cây trồng chịu hạn.',
  },
  {
    id: 'spaceflight-apollo-11-moon',
    title: 'Kỷ Nguyên Du Hành Vũ Trụ: Vệ Tinh Sputnik, Chuyến Bay Gagarin & Đổ Bộ Mặt Trăng Apollo 11',
    subtitle: '"Một bước chân nhỏ của một con người, một bước tiến khổng lồ của cả nhân loại" (20/07/1969)',
    eraId: 'twentieth-century',
    domain: 'physics-space',
    dateDisplay: '04/10/1957 – 20/07/1969 (Và Trạm Vũ trụ Quốc tế ISS)',
    yearNumeric: 1969,
    civilizationOrOrigin: 'Liên Xô (Baikonur — Korolev & Gagarin) & Hoa Kỳ (NASA — Apollo 11)',
    pioneers: [
      'Konstantin Tsiolkovsky, Robert Goddard, Sergei Korolev & Wernher von Braun',
      'Yuri Gagarin (Người đầu tiên bay vào vũ trụ 12/04/1961)',
      'Neil Armstrong, Buzz Aldrin & Michael Collins (Apollo 11 — 20/07/1969)',
      'Katherine Johnson & Margaret Hamilton (Phần mềm dẫn đường Apollo)',
    ],
    imageUrl: '/images/achievements/apollo-11-space.jpg',
    imageSource: 'Phi hành gia Buzz Aldrin trên bề mặt Mặt Trăng (Biển Tĩnh Lặng, 20/07/1969) / NASA',
    metrics: [
      { label: 'Vệ tinh & Người đầu tiên', value: 'Sputnik 1 (1957) & Gagarin (12/04/1961)' },
      { label: 'Đặt chân lên Mặt Trăng', value: '20/07/1969 (Tên lửa Saturn V cao 110,6 m)' },
      { label: 'Xa nhất tàu nhân tạo vươn tới', value: '>24,5 tỷ km (Voyager 1 ở không gian liên sao)' },
    ],
    summary:
      'Sau hàng triệu năm gắn chặt với bầu khí quyển Trái Đất, loài người đạt vận tốc vũ trụ cấp 1 & cấp 2 thoát khỏi trọng lực hành tinh mẹ để đặt dấu chân lên một thiên thể khác.',
    keyBreakthroughs: [
      'Liên Xô phóng vệ tinh nhân tạo đầu tiên Sputnik 1 (04/10/1957) và đưa Yuri Gagarin bay vòng quanh Trái Đất trên tàu Vostok 1 (12/04/1961).',
      'Ngày 20/07/1969, mô-đun Đại Bàng của sứ mệnh NASA Apollo 11 hạ cánh xuống Mặt Trăng; tổng cộng 12 con người đã bước đi trên Mặt Trăng qua 6 chuyến Apollo (1969–1972).',
      'Hệ thống hàng nghìn vệ tinh quỹ đạo cung cấp dự báo bão khí tượng, viễn thám môi trường, viễn thông và định vị toàn cầu GPS/Galileo/Bắc Đẩu.',
    ],
    historicalImpact:
      'Mở ra nền kinh tế không gian, thay đổi nhận thức triết học của loài người khi lần đầu nhìn thấy bức ảnh "Viên bi Xanh" Trái Đất mong manh lơ lửng giữa vũ trụ đen thẳm.',
  },
  {
    id: 'internet-world-wide-web-smartphone',
    title: 'Mạng Internet (TCP/IP), Cáp Quang Toàn Cầu & World Wide Web',
    subtitle: 'Hệ thần kinh kỹ thuật số kết nối tức thời hơn 5,6 tỷ con người trên toàn hành tinh',
    eraId: 'twentieth-century',
    domain: 'electronics-ai',
    dateDisplay: '1969 / 1983 – 1991 / 2007',
    yearNumeric: 1989,
    civilizationOrOrigin: 'Hoa Kỳ (ARPANET), Thụy Sĩ (CERN — Tim Berners-Lee) & Hạ tầng Cáp quang Quốc tế',
    pioneers: [
      'Vint Cerf & Bob Kahn (Giao thức TCP/IP 1974–1983)',
      'Sir Tim Berners-Lee (Phát minh World Wide Web tại CERN 1989–1991)',
      'Charles K. Kao (Cáp sợi quang học — Nobel Vật lý 2009)',
    ],
    imageUrl: '/images/culture/twentieth-century-mass-culture-space-internet.jpg',
    imageSource: 'CERN & Lịch sử Hạ tầng Mạng Toàn cầu / Wikimedia Commons',
    metrics: [
      { label: 'Người dùng Internet 2026', value: '~5,65 tỷ người (~68% nhân loại)' },
      { label: 'Cáp quang ngầm dưới đáy biển', value: '>1.400.000 km nối các châu lục' },
      { label: 'Bản quyền World Wide Web', value: 'Tặng miễn phí cho toàn nhân loại (1993)!' },
    ],
    summary:
      'Sự kết hợp giữa kiến trúc mạng chuyển mạch gói phi tập trung (TCP/IP), truyền dẫn ánh sáng qua sợi cáp quang thủy tinh siêu tinh khiết và siêu văn bản Web (HTTP/HTML) đã xóa nhòa mọi rào cản địa lý về tri thức.',
    keyBreakthroughs: [
      'Từ 4 nút mạng đại học ARPANET (1969), Vint Cerf và Bob Kahn thiết kế bộ giao thức chuẩn TCP/IP (chính thức vận hành ngày 01/01/1983).',
      'Năm 1989–1991 tại CERN, Tim Berners-Lee phát minh URL, HTTP, HTML và tặng miễn phí bản quyền WWW giúp Internet bùng nổ ra toàn xã hội.',
      'Mạng di động băng rộng 4G/5G và điện thoại thông minh (từ 2007) đưa thư viện tri thức toàn nhân loại, thương mại điện tử và tài chính số đến từng ngôi làng xa xôi nhất.',
    ],
    historicalImpact:
      'Cuộc cách mạng thông tin sâu rộng nhất kể từ sau chữ viết và máy in Gutenberg, định hình lại toàn bộ nền kinh tế, giáo dục, văn hóa và quản trị thế kỷ 21.',
  },
  {
    id: 'jwst-reusable-rockets-deep-space',
    title: 'Kính Viễn Vọng Không Gian James Webb (JWST), Tên Lửa Tái Sử Dụng & Chương Trình Artemis',
    subtitle: 'Nhìn ngược 13,5 tỷ năm về bình minh vũ trụ và mở kỷ nguyên vận tải không gian tái sử dụng',
    eraId: 'twenty-first-century',
    domain: 'physics-space',
    dateDisplay: '2015 – 12/2026',
    yearNumeric: 2022,
    civilizationOrOrigin: 'Liên minh NASA – ESA – CSA, SpaceX, CNSA (Hằng Nga 6) & ISRO (Chandrayaan-3)',
    pioneers: [
      'Đội ngũ 20.000 kỹ sư & nhà thiên văn JWST (NASA / ESA / CSA)',
      'Kỹ sư SpaceX (Hạ cánh thu hồi tầng đẩy Falcon 9 & Super Heavy Mechazilla)',
      'Sứ mệnh Ấn Độ Chandrayaan-3 (Cực Nam Mặt Trăng 2023) & Trung Quốc Hằng Nga 6 (Mẫu vật vùng tối Mặt Trăng 2024)',
    ],
    imageUrl: '/images/achievements/james-webb-telescope.png',
    imageSource: 'Kính viễn vọng Không gian Hồng ngoại James Webb (Gương vàng Beryllium 6,5 m) / NASA',
    metrics: [
      { label: 'Vị trí quỹ đạo JWST', value: 'Điểm Lagrange L2 (Cách Trái Đất 1,5 triệu km)' },
      { label: 'Nhìn ngược chiều sâu thời gian', value: '>13,5 tỷ năm ánh sáng (Sát Big Bang!)' },
      { label: 'Giảm chi phí phóng quỹ đạo', value: 'Giảm >10 lần nhờ tên lửa tái sử dụng' },
    ],
    summary:
      'Thập niên 2020 đánh dấu thời đại hoàng kim thứ hai của khám phá không gian với đài quan sát hồng ngoại lớn nhất lịch sử ở khoảng cách 1,5 triệu km và công nghệ bắt thu hồi tên lửa đẩy khổng lồ.',
    keyBreakthroughs: [
      'Kính viễn vọng James Webb (phóng 12/2021, hoạt động 2022–2026) với 18 tấm gương mạ vàng gấp mở tự động quan sát những thiên hà sơ khai nhất hình thành chỉ ~290 triệu năm sau Vụ Nổ Lớn và phân tích khí quyển ngoại hành tinh.',
      'Tên lửa tái sử dụng hạ cánh thẳng đứng (Falcon 9 bay hàng trăm chuyến và cánh tay cơ khí bắt tầng đẩy Super Heavy Starship 2024–2026) cắt giảm đột biến chi phí lên quỹ đạo.',
      'Cuộc trở lại Mặt Trăng quốc tế: Chandrayaan-3 đáp cực Nam (2023), Hằng Nga 6 lần đầu tiên mang đất đá từ vùng tối Mặt Trăng về Trái Đất (06/2024) và chương trình có người lái Artemis.',
    ],
    historicalImpact:
      'Đưa nhân loại tiến gần hơn bao giờ hết tới câu trả lời về nguồn gốc vũ trụ, sự sống ngoài Trái Đất và căn cứ định cư liên hành tinh.',
  },
  {
    id: 'renewable-energy-fusion-green-transition',
    title: 'Cách Mạng Năng Lượng Tái Tạo, Pin Lithium-Ion & Đột Phá Lãi Ròng Nhiệt Hạch (Fusion Ignition)',
    subtitle: 'Chuyển dịch năng lượng xanh quy mô hành tinh và chinh phục nguồn năng lượng của các vì sao',
    eraId: 'twenty-first-century',
    domain: 'energy-transport',
    dateDisplay: '1991 / 2022 – 12/2026',
    yearNumeric: 2024,
    civilizationOrOrigin: 'Toàn cầu (Mỹ NIF, Châu Âu ITER/JET, Nhật Bản, Trung Quốc, Việt Nam...)',
    pioneers: [
      'John B. Goodenough, M. Stanley Whittingham & Akira Yoshino (Pin Lithium-ion — Nobel 2019)',
      'Phòng thí nghiệm Quốc gia Lawrence Livermore NIF (Đạt ngưỡng Lãi năng lượng Nhiệt hạch Q > 1 tháng 12/2022–2025)',
      'Các kỹ sư Quang điện Mặt trời Perovskite-Silicon & Điện gió ngoài khơi',
    ],
    imageUrl: '/images/culture/industrial-scientific-culture-19c.jpg',
    imageSource: 'Wikimedia Commons Clean Energy & Science Archive',
    metrics: [
      { label: 'Giá điện mặt trời giảm (2010→2026)', value: 'Giảm ~90% (Nguồn điện rẻ nhất lịch sử!)' },
      { label: 'Mốc Lãi ròng Nhiệt hạch NIF', value: '12/2022 & lặp lại Q > 2 (2024–2025)' },
      { label: 'Công suất năng lượng sạch mới', value: '>600 GW lắp đặt mới mỗi năm' },
    ],
    summary:
      'Để ứng phó biến đổi khí hậu toàn cầu, nhân loại đã hạ giá điện mặt trời – điện gió – pin lưu trữ Lithium-ion xuống thấp hơn nhiên liệu hóa thạch, đồng thời lần đầu tiên tạo ra phản ứng tổng hợp hạt nhân sinh năng lượng lớn hơn năng lượng laser kích hoạt.',
    keyBreakthroughs: [
      'Pin sạc Lithium-ion mật độ năng lượng cao (Nobel Hóa học 2019) thúc đẩy cuộc cách mạng xe điện toàn cầu và hệ thống lưu trữ lưới điện gigawatt.',
      'Tháng 12/2022 (và các mốc công suất cao hơn năm 2023–2025), 192 chùm tia laser tại NIF (Mỹ) lần đầu tiên đạt "Fusion Ignition" — tạo ra năng lượng nhiệt hạch cao hơn năng lượng chùm tia chiếu vào, bên cạnh kỷ lục duy trì plasma từ trường Tokamak (EAST, WEST, KSTAR, ITER).',
      'Năng lượng tái tạo + hạt nhân vượt 40% tổng sản lượng điện toàn thế giới vào giai đoạn 2025–2026.',
    ],
    historicalImpact:
      'Mở lối thoát bền vững cho văn minh công nghiệp thoát khỏi sự phụ thuộc vào nhiên liệu hóa thạch hữu hạn.',
  },
  {
    id: 'artificial-intelligence-alphafold-quantum-2026',
    title: 'Trí Tuệ Nhân Tạo Đa Phương Thức & Tác Nhân (Agentic AI), AlphaFold Giải Mã Protein & Điện Toán Lượng Tử',
    subtitle: 'Từ kiến trúc Transformer (2017) đến AI suy luận khoa học, giải cấu trúc 200 triệu protein và sửa lỗi lượng tử 2026',
    eraId: 'twenty-first-century',
    domain: 'electronics-ai',
    dateDisplay: '2012 / 2017 – 12/2026',
    yearNumeric: 2026,
    civilizationOrOrigin: 'Toàn cầu (Google DeepMind, OpenAI, Anthropic, Meta, Stanford, MIT & Các Viện Nghiên cứu Quốc tế)',
    pioneers: [
      'Geoffrey Hinton & John Hopfield (Mạng nơ-ron học sâu — Nobel Vật lý 2024)',
      'Demis Hassabis & John Jumper (AlphaFold giải cấu trúc Protein — Nobel Hóa học 2024)',
      'Các nhóm tác giả Kiến trúc Transformer ("Attention Is All You Need" 2017) & Sửa lỗi Qubit Lượng tử (Willow / Logical Qubits 2024–2026)',
    ],
    imageUrl: '/images/culture/ai-agentic-era-cultural-reckoning-2026.jpg',
    imageSource: 'Wikimedia Commons Modern AI & Quantum Computing Archive',
    metrics: [
      { label: 'Cấu trúc Protein AlphaFold giải mã', value: '>200.000.000 protein toàn sinh giới!' },
      { label: 'Hai Giải Nobel Khoa học cho AI', value: 'Nobel Vật lý & Nobel Hóa học 2024' },
      { label: 'Bước ngoặt 2025 – 12/2026', value: 'AI suy luận sâu, Agent tự hành & Qubit sửa lỗi' },
    ],
    summary:
      'Trí tuệ nhân tạo chuyển từ nhận dạng mẫu sang các mô hình nền tảng đa phương thức có khả năng suy luận toán học, lập trình, điều khiển tác nhân tự động (Agentic AI) và tăng tốc khám phá thuốc mới – vật liệu mới ở tốc độ chưa từng có trong lịch sử.',
    keyBreakthroughs: [
      'Kiến trúc mạng nơ-ron sâu và Transformer (2017) khai sinh các Mô hình Ngôn ngữ & Đa phương thức Lớn (Gemini, GPT, Claude...) cùng hệ thống Tác nhân AI tự lập kế hoạch và kiểm chứng mã nguồn giai đoạn 2024–2026.',
      'Hệ thống AlphaFold (Google DeepMind — Giải Nobel Hóa học 2024) dự đoán chính xác cấu trúc không gian 3D của hơn 200 triệu protein đã biết (công việc trước đây nhân loại phải mất hàng trăm triệu năm thực nghiệm tia X!).',
      'Đột phá Sửa lỗi Điện toán Lượng tử dưới ngưỡng (Sub-threshold Quantum Error Correction như chip lượng tử Willow 2024–2026) chứng minh tỷ lệ lỗi giảm theo cấp số nhân khi tăng quy mô qubit vật lý.',
    ],
    historicalImpact:
      'Được đánh giá là bộ khuếch đại trí tuệ khoa học lớn nhất lịch sử loài người, định hình toàn bộ năng suất lao động, nghiên cứu y dược, vật liệu siêu dẫn/pin mới và khung quản trị đạo đức toàn cầu đến tháng 12/2026.',
  },
];

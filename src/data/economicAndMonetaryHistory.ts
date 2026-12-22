import { EraId } from '../types/history';

export type EconomicDomain =
  | 'monetary-evolution'
  | 'institutions-production'
  | 'financial-crises'
  | 'modern-geoeconomics';

export interface EconomicMilestoneRecord {
  id: string;
  title: string;
  englishSubtitle: string;
  domain: EconomicDomain;
  eraId: EraId;
  periodDisplay: string;
  yearNumeric: number;
  originRegion: string;
  monetaryFormOrInstrument: string;
  scaleOrQuantitativeMetric: string;
  mechanismAndInnovation: string;
  historicalAndSocialImpact: string;
  keyLessonsOrFacts: string[];
  relatedCountryIsos: string[];
  relatedWarId?: string;
}

export const ECONOMIC_DOMAIN_META: Record<
  EconomicDomain,
  { label: string; badgeClass: string }
> = {
  'monetary-evolution': {
    label: 'Tiến hóa Tiền tệ & Ngân hàng',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  'institutions-production': {
    label: 'Thể chế Thương mại & Cách mạng Sản xuất',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  'financial-crises': {
    label: 'Bong bóng Đầu cơ & Khủng hoảng Tài chính',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  'modern-geoeconomics': {
    label: 'Trật tự Kinh tế Hiện đại & Số hóa 2026',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
};

export const ECONOMIC_HISTORY_RECORDS: EconomicMilestoneRecord[] = [
  {
    id: 'barter-cowrie-sumerian-credit',
    title: 'Hàng Đổi Hàng, Vỏ Ốc Tiền Tệ Cowrie & Sổ Tín Dụng Đất Sét Lưỡng Hà',
    englishSubtitle: 'Neolithic Commodity Money, Cowrie Shells & Sumerian Shekel Ledgers',
    domain: 'monetary-evolution',
    eraId: 'bronze-river',
    periodDisplay: '~9000 – 1750 TCN',
    yearNumeric: -3200,
    originRegion: 'Lưỡng Hà (Sumer – Babylon), Ai Cập, Trung Hoa (Nhà Thương) & Ấn Độ Dương',
    monetaryFormOrInstrument: 'Gia súc, thóc lúa, bạc cân theo trọng lượng Shekel (~8,3 gram) & vỏ ốc biển Monetaria moneta',
    scaleOrQuantitativeMetric: 'Hơn 100.000 bảng đất sét chữ hình nêm Lưỡng Hà tìm thấy là hóa đơn kế toán, thuế & khế ước vay nợ!',
    mechanismAndInnovation:
      'Trước khi có đồng xu đúc, các đền thờ Sumer tại Uruk và Ur đã vận hành hệ thống sổ cái tín dụng tinh vi: ghi nợ bằng đơn vị trọng lượng bạc "Shekel" và giạ lúa mạch. Tại phương Đông, vỏ ốc biển Cowrie bền chắc, không thể làm giả trở thành vật ngang giá xuyên Á – Phi (chữ Hán liên quan đến tiền tài như Tài 財, Quý 貴, Mãi 買, Bán 賣 đều mang bộ Bối 貝 nghĩa là vỏ ốc!).',
    historicalAndSocialImpact:
      'Chính nhu cầu kiểm kê kho lương thực, thuế khóa và hợp đồng vay mượn đã thúc đẩy loài người phát minh ra CHỮ VIẾT và phép tính toán học; Bộ luật Hammurabi (~1750 TCN) thậm chí đã quy định trần lãi suất vay thóc (33,3%/năm) và vay bạc (20%/năm)!',
    keyLessonsOrFacts: [
      'Tín dụng và sổ ghi nợ xuất hiện trong lịch sử nhân loại SỚM HƠN tiền xu kim loại tới hơn 2.500 năm.',
      'Từ "Capital" (Tư bản) và "Pecuniary" (Tiền bạc) trong ngôn ngữ châu Âu bắt nguồn từ chữ Latinh "Caput / Pecus" nghĩa là số đầu gia súc!',
    ],
    relatedCountryIsos: ['IRQ', 'EGY', 'CHN'],
  },
  {
    id: 'lydian-electrum-coinage-600bc',
    title: 'Phát Minh Đồng Tiền Đúc Kim Loại Đầu Tiên Tại Vương Quốc Lydia',
    englishSubtitle: 'First Stamped Electrum, Gold & Silver Coins of Lydia (King Alyattes & Croesus)',
    domain: 'monetary-evolution',
    eraId: 'classical',
    periodDisplay: '~620 – 550 TCN',
    yearNumeric: -600,
    originRegion: 'Kinh đô Sardis, Vương quốc Lydia (Tây Tiểu Á — Thổ Nhĩ Kỳ ngày nay)',
    monetaryFormOrInstrument: 'Đồng xu hợp kim vàng – bạc tự nhiên (Electrum) đóng dấu đầu sư tử & bò mộng hoàng gia',
    scaleOrQuantitativeMetric: 'Chuẩn hóa trọng lượng Stater (~14,1 gram), xóa bỏ việc phải cân và thử tuổi bạc trong từng giao dịch',
    mechanismAndInnovation:
      'Vua Alyattes và con trai là Vua Croesus (nổi tiếng với thành ngữ "Giàu như Croesus") dùng con dấu nhà nước dập lên từng viên hợp kim vàng-bạc sông Pactolus rồi tách luyện thành đồng vàng và đồng bạc thuần khiết (Croeseid) bảo chứng giá trị bằng uy tín nhà vua.',
    historicalAndSocialImpact:
      'Chỉ trong vài thập kỷ, tiền xu lan khắp các thành bang Hy Lạp (đồng cú mèo Drachma của Athens), Ba Tư (đồng vàng Daric) và La Mã (đồng bạc Denarius), cho phép trả lương tiền mặt cho lính đánh thuê/quân đoàn chuyên nghiệp và khai sinh chợ bán lẻ dân chủ Agora!',
    keyLessonsOrFacts: [
      'Cùng thời Xuân Thu – Chiến Quốc ở phương Đông, các nước Chu, Tấn, Tề, Yên, Sở độc lập phát minh tiền đúc bằng đồng hình cái thuổng (tiền Bố), hình con dao (tiền Đao) trước khi Tần Thủy Hoàng thống nhất thành đồng Bán Lượng tròn lỗ vuông (221 TCN).',
    ],
    relatedCountryIsos: ['TUR', 'GRC', 'IRN', 'ITA', 'CHN'],
    relatedWarId: 'greco-persian-wars',
  },
  {
    id: 'thai-binh-hung-bao-vietnam-970',
    title: 'Đồng Tiền "Thái Bình Hưng Bảo" (970) — Tuyên Ngôn Chủ Quyền Tiền Tệ Độc Lập Của Việt Nam',
    englishSubtitle: 'Thái Bình Hưng Bảo (970 AD) — First Sovereign Coinage of Independent Đại Cồ Việt',
    domain: 'monetary-evolution',
    eraId: 'medieval',
    periodDisplay: 'Năm Canh Ngọ 970 SCN (Triều Đinh Tiên Hoàng)',
    yearNumeric: 970,
    originRegion: 'Kinh đô Hoa Lư (Ninh Bình), Nước Đại Cồ Việt (Việt Nam)',
    monetaryFormOrInstrument: 'Đồng tiền đúc bằng đồng đỏ hình tròn lỗ vuông, mặt trước đúc 4 chữ Hán "Thái Bình Hưng Bảo", mặt sau chữ "Đinh"',
    scaleOrQuantitativeMetric: 'Mở đầu hơn 975 năm tiền đúc quốc gia độc lập liên tục của các vương triều Việt Nam (970 – 1945)',
    mechanismAndInnovation:
      'Chỉ 2 năm sau khi dẹp loạn 12 sứ quân lên ngôi Hoàng đế lập nước Đại Cồ Việt (968) và đặt niên hiệu riêng "Thái Bình" (970), Đinh Tiên Hoàng cho mở lò đúc đồng tiền quốc gia đầu tiên mang niên hiệu của chính Hoàng đế Việt Nam thay vì dùng tiền nhà Đường – nhà Tống phương Bắc!',
    historicalAndSocialImpact:
      'Trong tư tưởng chính trị Đông Á trung đại, ba biểu tượng tối cao của một Đế quốc độc lập ngang hàng phương Bắc là: Xưng Hoàng đế – Đặt Quốc hiệu & Niên hiệu riêng – Đúc đồng tiền riêng. Đồng Thái Bình Hưng Bảo khẳng định chủ quyền kinh tế tự chủ và kích thích lưu thông hàng hóa vùng châu thổ sông Hồng.',
    keyLessonsOrFacts: [
      'Nối tiếp Đinh Tiên Hoàng, Lê Hoàn đúc tiền "Thiên Phúc Trấn Bảo" (984), các triều Lý – Trần – Hậu Lê (Thuận Thiên, Hồng Đức Thông Bảo) – Tây Sơn (Quang Trung Thông Bảo) – Nguyễn đều đúc tiền riêng.',
    ],
    relatedCountryIsos: ['VNM'],
    relatedWarId: 'bach-dang-938',
  },
  {
    id: 'paper-money-jiaozi-ho-quy-ly',
    title: 'Phát Minh Tiền Giấy Đầu Tiên Thế Giới: "Giao Tử" Thời Tống (1024) & "Thông Bảo Hội Sao" Của Hồ Quý Ly (1396)',
    englishSubtitle: 'World\'s First Paper Banknotes: Song Jiaozi (1024) & Vietnam\'s Thông Bảo Hội Sao (1396)',
    domain: 'monetary-evolution',
    eraId: 'medieval',
    periodDisplay: '1024 SCN (Bắc Tống) & Tháng 04/1396 (Đại Việt – Hồ Quý Ly)',
    yearNumeric: 1396,
    originRegion: 'Thành Đô – Tứ Xuyên (Trung Quốc) & Kinh đô Thăng Long / Tây Đô (Việt Nam)',
    monetaryFormOrInstrument: 'Giấy bạc in mộc bản đóng dấu son nhà nước ("Giao Tử", "Hội Tử", "Bảo Sao" & "Thông Bảo Hội Sao")',
    scaleOrQuantitativeMetric: 'Ra đời sớm hơn tờ tiền giấy ngân hàng đầu tiên của Châu Âu (Thụy Điển 1661) tới hơn 600 năm!',
    mechanismAndInnovation:
      'Do tiền sắt ở Tứ Xuyên quá nặng, thương nhân phát hành biên lai gửi tiền "Giao Tử" rồi nhà Bắc Tống quốc hữu hóa năm 1024. Đặc biệt tại Đại Việt tháng 04/1396, Phụ chính HỒ QUÝ LY thực hiện cuộc cải cách tiền tệ táo bạo bậc nhất thế giới trung đại: in tiền giấy "Thông Bảo Hội Sao" đủ 7 mệnh giá (từ 10 đồng vẽ rêu biển, 30 đồng vẽ sóng nước, 1 tiền vẽ mây, đến 1 quan vẽ hình Rồng!), ra lệnh thu hồi toàn bộ tiền đồng về kho đúc vũ khí chống giặc Minh!',
    historicalAndSocialImpact:
      'Khi nhà thám hiểm Venice Marco Polo tới Đại Đô thời Hốt Tất Liệt cuối thế kỷ 13 và kể cho người châu Âu chuyện hoàng đế phương Đông in vỏ cây dâu thành tiền mua được vàng ngọc khắp thiên hạ, người châu Âu đã sửng sốt không tin nổi!',
    keyLessonsOrFacts: [
      'Cả nhà Tống, nhà Nguyên lẫn nhà Minh đều từng in quá mức tiền giấy không có dự trữ bảo chứng để bù chi chiến tranh, để lại bài học lịch sử đầu tiên của nhân loại về LẠM PHÁT TIỀN PHÁP ĐỊNH.',
      'Trên tờ tiền giấy Thông Bảo Hội Sao năm 1396 của Việt Nam đã có dòng chữ cảnh báo nghiêm khắc: "Kẻ làm giả bị xử tử, điền sản tịch thu sung công!".',
    ],
    relatedCountryIsos: ['VNM', 'CHN'],
  },
  {
    id: 'medici-banking-double-entry-renaissance',
    title: 'Ngân Hàng Gia Tộc Medici & Phát Minh Kế Toán Ghi Sổ Kép Thời Phục Hưng Ý',
    englishSubtitle: 'House of Medici International Banking & Luca Pacioli\'s Double-Entry Bookkeeping (1494)',
    domain: 'monetary-evolution',
    eraId: 'medieval',
    periodDisplay: '1397 – 1494',
    yearNumeric: 1494,
    originRegion: 'Florence, Venice & Genova (Bán đảo Ý)',
    monetaryFormOrInstrument: 'Hối phiếu quốc tế (Bill of Exchange /匯票), Sổ cái Kế toán Kép (Nợ – Có / Debit – Credit)',
    scaleOrQuantitativeMetric: 'Chi nhánh Ngân hàng Medici phủ khắp Rome, Venice, Bruges, London, Genève tài trợ toàn bộ nghệ thuật Phục Hưng',
    mechanismAndInnovation:
      'Giovanni và Cosimo de\' Medici sử dụng Hối phiếu ngoại tệ giúp thương nhân gửi vàng ở Florence rồi rút tiền bản địa tại London hay Bruges mà không sợ cướp biển và không vi phạm luật cấm cho vay nặng lãi của Giáo hội; năm 1494 tu sĩ toán học Luca Pacioli (bạn thân Leonardo da Vinci) xuất bản cuốn Summa hệ thống hóa phương pháp Kế toán Kép (Tài sản = Nợ phải trả + Vốn chủ sở hữu).',
    historicalAndSocialImpact:
      'Lợi nhuận ngân hàng của nhà Medici trực tiếp bảo trợ cho Michelangelo, Botticelli, Brunelleschi (Mái vòm Florence), Galileo; còn Kế toán Kép của Pacioli vẫn là ngôn ngữ tài chính chuẩn của 100% tập đoàn toàn cầu năm 2026!',
    keyLessonsOrFacts: [
      'Từ "Bank" (Ngân hàng) bắt nguồn từ tiếng Ý "Banco" (chiếc bàn dài đổi tiền của thương nhân Ý), còn "Bankrupt" (Phá sản) bắt nguồn từ "Banca rotta" (đập gãy chiếc bàn của người vỡ nợ!).',
    ],
    relatedCountryIsos: ['ITA', 'BEL', 'GBR', 'CHE'],
  },
  {
    id: 'potosi-silver-globalization-16c',
    title: 'Núi Bạc Potosí, Đồng Bạc Tây Ban Nha & Vòng Tuần Hoàn Tiền Tệ Toàn Cầu Đầu Tiên',
    englishSubtitle: 'Cerro Rico of Potosí, Spanish Piece of Eight (Real de a Ocho) & The Price Revolution',
    domain: 'monetary-evolution',
    eraId: 'early-modern',
    periodDisplay: '1545 – 1700',
    yearNumeric: 1571,
    originRegion: 'Mỏ bạc Potosí (Bolivia) & Zacatecas (Mexico) -> Manila -> Hội An / Quảng Châu -> Châu Âu',
    monetaryFormOrInstrument: 'Đồng bạc Tây Ban Nha 8 Reales ("Piece of Eight" — tổ tiên trực tiếp của ký hiệu đồng Đô-la $)',
    scaleOrQuantitativeMetric: 'Khai thác >45.000 tấn bạc nguyên chất (chiếm ~60–80% tổng sản lượng bạc toàn thế giới thế kỷ 16–17!)',
    mechanismAndInnovation:
      'Từ năm 1571 (khi Tây Ban Nha lập cảng Manila), những con thuyền buồm Manila Galleon chở hàng trăm tấn bạc châu Mỹ vượt Thái Bình Dương sang đổi lấy tơ lụa, gốm sứ nhà Minh (do chính sách Nhất Điều Biên Pháp thu thuế bằng bạc) và giao thương sôi động qua thương cảng HỘI AN của Chúa Nguyễn Đàng Trong!',
    historicalAndSocialImpact:
      'Đồng bạc 8 Reales Tây Ban Nha trở thành đồng tiền dự trữ quốc tế đầu tiên được chấp nhận ở cả 5 châu lục; tuy nhiên lượng bạc đổ về châu Âu quá lớn đã gây ra "Cách mạng Giá cả" (lạm phát gấp 4–5 lần làm suy sụp tài chính Đế quốc Tây Ban Nha).',
    keyLessonsOrFacts: [
      'Khi nguồn cung bạc từ châu Mỹ và Nhật Bản đột ngột sụt giảm vào thập niên 1630–1640, khủng hoảng thiếu bạc đóng thuế góp phần trực tiếp làm sụp đổ tài chính cuối triều Nhà Minh (1644).',
    ],
    relatedCountryIsos: ['BOL', 'MEX', 'ESP', 'PHL', 'CHN', 'VNM'],
  },
  {
    id: 'voc-amsterdam-stock-exchange-1602',
    title: 'Công Ty Đông Ấn Hà Lan (VOC) & Sàn Giao Dịch Chứng Khoán Cổ Phiếu Đầu Tiên Nhân Loại (1602)',
    englishSubtitle: 'Dutch East India Company (VOC) & World\'s First Public Stock Exchange in Amsterdam',
    domain: 'institutions-production',
    eraId: 'early-modern',
    periodDisplay: '20/03/1602 – 1799',
    yearNumeric: 1602,
    originRegion: 'Amsterdam (Cộng hòa Liên hiệp Hà Lan)',
    monetaryFormOrInstrument: 'Cổ phiếu đại chúng chuyển nhượng tự do, cổ tức định kỳ & Trách nhiệm hữu hạn',
    scaleOrQuantitativeMetric: 'Huy động 6,42 triệu Guilder từ >1.100 công dân; sở hữu 4.785 tàu buồm, 150.000 nhân viên & quân đội riêng!',
    mechanismAndInnovation:
      'Thay vì góp vốn rồi chia hết sau từng chuyến tàu đầy rủi ro bão biển, năm 1602 VOC phát hành vốn cổ phần VĨNH VIỄN cho mọi tầng lớp người dân Amsterdam (kể cả thợ thủ công, người giúp việc): cổ đông không được rút vốn gốc từ công ty, nhưng có thể BÁN LẠI CỔ PHIẾU bất cứ lúc nào trên Sàn chứng khoán Amsterdam!',
    historicalAndSocialImpact:
      'Khai sinh mô hình Tập đoàn Cổ phần Đại chúng hiện đại (Public Corporation), giao dịch hợp đồng tương lai, bán khống và Ngân hàng Hối đoái Amsterdam (1609), đưa Hà Lan nhỏ bé trở thành siêu cường tài chính – hàng hải số một thế kỷ 17.',
    keyLessonsOrFacts: [
      'Cổ phiếu giấy cổ nhất thế giới còn tồn tại đến nay là tờ cổ phiếu VOC phát hành tại thành phố Enkhuizen ngày 09/09/1606!',
    ],
    relatedCountryIsos: ['NLD', 'IDN', 'JPN', 'ZAF'],
  },
  {
    id: 'dutch-tulip-mania-1637',
    title: 'Cơn Sốt Bong Bóng Hoa Tulip Hà Lan (1636 – 1637) — Vụ Vỡ Bong Bóng Đầu Cơ Sớm Nhất Lịch Sử',
    englishSubtitle: 'Dutch Tulip Mania (Tulpenmanie — Vỡ bong bóng tháng 02/1637 tại Haarlem)',
    domain: 'financial-crises',
    eraId: 'early-modern',
    periodDisplay: '1634 – 03/02/1637',
    yearNumeric: 1637,
    originRegion: 'Haarlem, Amsterdam & Utrecht (Cộng hòa Hà Lan)',
    monetaryFormOrInstrument: 'Hợp đồng quyền chọn / kỳ hạn mua bán củ hoa Tulip ("Thương mại gió" — Windhandel)',
    scaleOrQuantitativeMetric: '1 củ hoa Tulip Semper Augustus có giá 5.500–10.000 Guilder (= giá một biệt thự sang trọng bên kênh đào Amsterdam!)',
    mechanismAndInnovation:
      'Loài hoa Tulip quý hiếm có vân lửa rực rỡ (thực chất do nhiễm virus khảm hoa!) du nhập từ Đế quốc Ottoman khiến giới thượng lưu và thương nhân Hà Lan say mê; mùa đông 1636 khi củ hoa còn nằm dưới đất, giới đầu cơ mua đi bán lại hợp đồng giấy trong các quán rượu với giá tăng gấp 20 lần chỉ trong 3 tháng.',
    historicalAndSocialImpact:
      'Ngày 03/02/1637 tại phiên đấu giá ở Haarlem, đột nhiên không còn ai dám trả giá mua tiếp — giá củ hoa Tulip sụp đổ mất 95%–99% giá trị chỉ trong vài ngày, để lại hàng loạt vụ kiện tụng vỡ nợ hợp đồng kỳ hạn.',
    keyLessonsOrFacts: [
      'Trở thành thuật ngữ kinh tế học kinh điển cho mọi cơn sốt đầu cơ tâm lý đám đông ("Hội chứng Hoa Tulip") từ bong bóng Công ty Biển Nam 1720 (khiến cả thiên tài Isaac Newton thua lỗ!) đến bong bóng Dot-com 2000.',
    ],
    relatedCountryIsos: ['NLD', 'TUR'],
  },
  {
    id: 'bank-of-england-industrial-revolution',
    title: 'Ngân Hàng Trung Ương Anh (1694), Trái Phiếu Quốc Gia & Cách Mạng Công Nghiệp Hơi Nước',
    englishSubtitle: 'Bank of England, Sovereign Debt Finance & The First Industrial Revolution',
    domain: 'institutions-production',
    eraId: 'industrial-19c',
    periodDisplay: '1694 – 1850',
    yearNumeric: 1776,
    originRegion: 'Luân Đôn, Manchester & Glasgow (Vương quốc Anh)',
    monetaryFormOrInstrument: 'Trái phiếu Chính phủ vô thời hạn (Consols), Tiền giấy Bảng Anh (Pound Sterling) & Vốn đầu tư nhà máy cơ khí',
    scaleOrQuantitativeMetric: 'Năm 1776 Adam Smith xuất bản "Của cải của các Quốc gia" cùng lúc James Watt thương mại hóa máy hơi nước!',
    mechanismAndInnovation:
      'Sự kết hợp giữa Nhà nước pháp quyền Nghị viện (sau Cách mạng Vinh quang 1688), Ngân hàng Anh (1694) phát hành trái phiếu nợ công uy tín lãi suất thấp (3–4% so với 8–10% của Pháp quân chủ chuyên chế) và bằng sáng chế bảo hộ phát minh đã bơm nguồn vốn khổng lồ vào máy dệt, luyện gang than cốc, máy hơi nước và đường sắt.',
    historicalAndSocialImpact:
      'Phá vỡ "Bẫy thu nhập Malthus" suốt 10.000 năm nông nghiệp: lần đầu tiên thu nhập bình quân đầu người và sản lượng công nghiệp tăng trưởng theo hàm mũ, đồng thời giúp nước Anh tài trợ hạm đội đánh bại Napoleon năm 1815.',
    keyLessonsOrFacts: [
      'Tác phẩm "Của cải của các Quốc gia" (The Wealth of Nations, 1776) của triết gia Scotland Adam Smith đã đặt nền móng cho kinh tế học cổ điển hiện đại (chuyên môn hóa lao động và "Bàn tay vô hình" của thị trường).',
    ],
    relatedCountryIsos: ['GBR', 'FRA'],
    relatedWarId: 'napoleonic-wars',
  },
  {
    id: 'gold-standard-weimar-hyperinflation',
    title: 'Chế Độ Bản Vị Vàng Quốc Tế (1870 – 1914) & Cơn Ác Mộng Siêu Lạm Phát Weimar (1923)',
    englishSubtitle: 'Classical Gold Standard Collapse & 1923 Weimar Republic Hyperinflation',
    domain: 'financial-crises',
    eraId: 'twentieth-century',
    periodDisplay: '1870 – 1914 (Bản vị Vàng) & 1921 – 11/1923 (Siêu lạm phát Đức)',
    yearNumeric: 1923,
    originRegion: 'Luân Đôn, Paris, New York & Berlin (Cộng hòa Weimar Đức)',
    monetaryFormOrInstrument: 'Tiền giấy quy đổi cố định ra Vàng -> In tiền giấy Papiermark không giới hạn trả chiến phí & bồi thường',
    scaleOrQuantitativeMetric: 'Tháng 11/1923 tại Đức: 1 Đô-la Mỹ = 4.200.000.000.000 (4,2 nghìn tỷ) Mark; giá cả tăng gấp đôi sau mỗi 3,7 ngày!',
    mechanismAndInnovation:
      'Suốt 1870–1914, các cường quốc neo chặt đồng tiền vào trọng lượng vàng cố định giúp thương mại toàn cầu hóa bùng nổ. Khi Thế chiến I nổ ra (1914), các nước đình chỉ đổi vàng để in tiền tài trợ chiến tranh; sau Hòa ước Versailles, Chính phủ Đức in tiền trả lương công nhân đình công vùng Ruhr khiến đồng Mark mất giá hoàn toàn.',
    historicalAndSocialImpact:
      'Người dân Berlin phải đẩy cả xe cút kít tiền giấy đi mua một ổ bánh mì và dùng cọc tiền đốt lò sưởi vì rẻ hơn củi! Tầng lớp trung lưu Đức trắng tay tiền tiết kiệm cả đời, làm xói mòn niềm tin vào nền dân chủ Weimar antes khi đồng Rentenmark ổn định lại cuối năm 1923.',
    keyLessonsOrFacts: [
      'Bài học chấn động năm 1923 khắc sâu vào tâm thức chính sách tiền tệ châu Âu, trở thành lý do cốt lõi khiến Ngân hàng Trung ương Đức (Bundesbank) và sau này là Ngân hàng Trung ương Châu Âu (ECB) luôn coi kiểm soát lạm phát là nhiệm vụ tối thượng.',
    ],
    relatedCountryIsos: ['DEU', 'GBR', 'FRA', 'USA'],
    relatedWarId: 'world-war-i',
  },
  {
    id: 'great-depression-1929',
    title: 'Thứ Ba Đen Tối Phố Wall & Đại Suy Thoái Kinh Tế Toàn Cầu (1929 – 1939)',
    englishSubtitle: 'Wall Street Crash of 1929, The Great Depression, FDR\'s New Deal & Keynesian Economics',
    domain: 'financial-crises',
    eraId: 'twentieth-century',
    periodDisplay: '24–29/10/1929 – 1939',
    yearNumeric: 1929,
    originRegion: 'Sàn chứng khoán Phố Wall (New York, Hoa Kỳ) -> Lan rộng toàn bộ thế giới tư bản',
    monetaryFormOrInstrument: 'Đổ vỡ đòn bẩy cổ phiếu (Margin Call), sụp đổ 9.000 ngân hàng Mỹ & chiến tranh thuế quan bảo hộ Smoot-Hawley',
    scaleOrQuantitativeMetric: 'Chỉ số Dow Jones bốc hơi 89%; thương mại quốc tế sụt giảm 65%; tỷ lệ thất nghiệp Mỹ chạm mức 25% (Đức ~30%)!',
    mechanismAndInnovation:
      'Sau cơn sốt mua cổ phiếu bằng tiền vay ký quỹ thập niên 1920, cú sập sàn New York tháng 10/1929 kết hợp chính sách thắt chặt tiền tệ sai lầm và đạo luật tăng thuế quan trả đũa Smoot-Hawley (1930) đã đẩy toàn thế giới vào cuộc suy thoái công nghiệp sâu nhất thế kỷ 20.',
    historicalAndSocialImpact:
      'Tại Hoa Kỳ, Tổng thống Franklin D. Roosevelt triển khai chính sách kinh tế mới "NEW DEAL" (1933: lập Bảo hiểm Tiền gửi Ngân hàng FDIC, an sinh xã hội, đầu tư công đập thủy điện Hoover); trong khi tại Đức và Nhật Bản, khủng hoảng thất nghiệp đã đưa chủ nghĩa phát xít và quân phiệt lên nắm quyền dẫn tới Thế chiến II.',
    keyLessonsOrFacts: [
      'Năm 1936, nhà kinh tế học Anh John Maynard Keynes xuất bản "Lý thuyết Tổng quát về Việc làm, Lãi suất và Tiền tệ" — khai sinh KINH TẾ HỌC VĨ MÔ hiện đại với nguyên lý Nhà nước phải chủ động kích cầu tài khóa và tiền tệ khi kinh tế suy thoái.',
    ],
    relatedCountryIsos: ['USA', 'DEU', 'GBR', 'JPN'],
    relatedWarId: 'world-war-ii',
  },
  {
    id: 'bretton-woods-nixon-shock',
    title: 'Hệ Thống Tiền Tệ Bretton Woods (1944) & Cú Sốc Nixon Khai Sinh Kỷ Nguyên Tiền Pháp Định (1971)',
    englishSubtitle: '1944 Bretton Woods Conference (IMF, World Bank) & 1971 Nixon Shock Ending Gold Convertibility',
    domain: 'modern-geoeconomics',
    eraId: 'twentieth-century',
    periodDisplay: '07/1944 – 15/08/1971',
    yearNumeric: 1944,
    originRegion: 'Khách sạn Mount Washington, Bretton Woods (New Hampshire, Hoa Kỳ)',
    monetaryFormOrInstrument: 'Đồng Đô-la Mỹ neo cố định vào Vàng (35 USD = 1 ounce vàng) -> Tiền pháp định thả nổi hoàn toàn (Fiat Currency)',
    scaleOrQuantitativeMetric: '44 quốc gia Đồng minh ký kết năm 1944 thành lập Quỹ Tiền tệ Quốc tế (IMF) và Ngân hàng Thế giới (World Bank)',
    mechanismAndInnovation:
      'Hội nghị Bretton Woods (07/1944) đặt đồng USD (lúc đó Mỹ nắm 2/3 dự trữ vàng thế giới) làm đồng tiền dự trữ trung tâm quy đổi ra vàng ở mức 35 USD/ounce, các đồng tiền khác neo tỷ giá vào USD. Tuy nhiên chi phí khổng lồ của Chiến tranh Việt Nam và chương trình phúc lợi Mỹ làm thâm hụt vàng, buộc Tổng thống Richard Nixon ngày 15/08/1971 tuyên bố ĐÌNH CHỈ đổi USD ra vàng!',
    historicalAndSocialImpact:
      'Khép lại 30 năm tăng trưởng vàng son hậu Thế chiến II tại Tây Âu – Nhật Bản, chuyển toàn bộ nhân loại sang hệ thống tỷ giá hối đoái thả nổi và đồng "Petrodollar" gắn với thương mại dầu mỏ thế giới.',
    keyLessonsOrFacts: [
      'Từ sau ngày 15/08/1971 đến năm 2026, không còn một đồng tiền quốc gia lớn nào trên Trái Đất được bảo chứng trực tiếp bằng vàng vật chất — giá trị tiền tệ dựa hoàn toàn vào năng lực sản xuất quốc gia và uy tín Ngân hàng Trung ương.',
    ],
    relatedCountryIsos: ['USA', 'GBR', 'FRA', 'JPN', 'DEU'],
    relatedWarId: 'vietnam-war',
  },
  {
    id: 'vietnam-doi-moi-economic-miracle',
    title: 'Công Cuộc Đổi Mới Kinh Tế Việt Nam (1986 – 2026) — Từ Bao Cấp & Cấm Vận Đến Điểm Sáng Tăng Trưởng Toàn Cầu',
    englishSubtitle: 'Vietnam\'s Đổi Mới Reform (1986–2026): Socialist-Oriented Market Economy & Global FTA Hub',
    domain: 'institutions-production',
    eraId: 'twentieth-century',
    periodDisplay: '12/1986 (Đại hội VI) – 12/2026 (40 Năm Đổi Mới)',
    yearNumeric: 1986,
    originRegion: 'Việt Nam (Từ Khoán 10 Nông nghiệp đến Công nghiệp Bán dẫn – Xuất khẩu Công nghệ cao)',
    monetaryFormOrInstrument: 'Kinh tế thị trường định hướng XHCN, kiềm chế siêu lạm phát (774% năm 1986 xuống 1 con số) & 17+ Hiệp định FTA',
    scaleOrQuantitativeMetric: 'Tỷ lệ hộ nghèo giảm từ >58% (1993) xuống <2%; quy mô GDP tăng hơn 60 lần đạt ~470–510 tỷ USD giai đoạn 2025–2026; kim ngạch XNK ~800 tỷ USD!',
    mechanismAndInnovation:
      'Đại hội VI (12/1986) xóa bỏ cơ chế tập trung quan liêu bao cấp, chuyển sang nền kinh tế nhiều thành phần, giao quyền tự chủ ruộng đất cho nông dân (Nghị quyết Khoán 10 năm 1988), ban hành Luật Đầu tư nước ngoài, bình thường hóa quan hệ với Mỹ & gia nhập ASEAN (1995), gia nhập WTO (2007) và ký kết mạng lưới FTA thế hệ mới (CPTPP, EVFTA, RCEP).',
    historicalAndSocialImpact:
      'Chỉ đúng 1 năm sau Khoán 10 (1989), từ chỗ thiếu lương thực triền miên dưới vòng vây cấm vận, Việt Nam bất ngờ vươn lên thành quốc gia XUẤT KHẨU GẠO hàng đầu thế giới! Sau 40 năm Đổi Mới (1986–2026), Việt Nam trở thành mắt xích sản xuất điện tử, nông sản, phần mềm và thu hút FDI chiến lược hàng đầu Đông Nam Á.',
    keyLessonsOrFacts: [
      'Ngân hàng Thế giới (World Bank) đánh giá 40 năm Đổi Mới của Việt Nam là một trong những câu chuyện phát triển xóa đói giảm nghèo nhanh và bao trùm thành công nhất lịch sử kinh tế hiện đại.',
    ],
    relatedCountryIsos: ['VNM'],
  },
  {
    id: '1997-asian-and-2008-global-financial-crises',
    title: 'Khủng Hoảng Tài Chính Châu Á (1997) & Đại Khủng Hoảng Tín Dụng Toàn Cầu Lehman Brothers (2008)',
    englishSubtitle: '1997 Asian Financial Crisis & 2008 Global Subprime Mortgage Crisis (QE & Birth of Bitcoin)',
    domain: 'financial-crises',
    eraId: 'twenty-first-century',
    periodDisplay: '07/1997 – 1998 & 15/09/2008 – 2010',
    yearNumeric: 2008,
    originRegion: 'Bangkok – Seoul – Jakarta (1997) & Phố Wall, New York – Toàn cầu (2008)',
    monetaryFormOrInstrument: 'Chứng khoán hóa nợ dưới chuẩn (MBS / CDO), Hợp đồng hoán đổi rủi ro tín dụng (CDS) & Nới lỏng Định lượng (QE)',
    scaleOrQuantitativeMetric: 'Ngân hàng Lehman Brothers phá sản với khoản nợ 613 tỷ USD (15/09/2008) — vụ phá sản doanh nghiệp lớn nhất lịch sử!',
    mechanismAndInnovation:
      'Năm 1997 sự sụp đổ tỷ giá đồng Baht Thái Lan lan sang Hàn Quốc, Indonesia do vay nợ ngắn hạn USD quá mức. Năm 2008 tại Mỹ, các ngân hàng đầu tư đóng gói hàng triệu khoản vay mua nhà dưới chuẩn thành trái phiếu xếp hạng AAA bán khắp thế giới; khi bong bóng nhà đất vỡ, hệ thống ngân hàng toàn cầu đóng băng thanh khoản chỉ trong vài tuần.',
    historicalAndSocialImpact:
      'Cục Dự trữ Liên bang Mỹ (Fed) và các Ngân hàng Trung ương tung ra chính sách Nới lỏng Định lượng (QE) chưa từng có tiền lệ và Hiệp ước vốn ngân hàng Basel III; đồng thời đúng ngày 31/10/2008 giữa tâm bão mất niềm tin vào ngân hàng, nhân vật ẩn danh Satoshi Nakamoto công bố sách trắng BITCOIN & công nghệ chuỗi khối Blockchain!',
    keyLessonsOrFacts: [
      'Khủng hoảng 2008 dẫn trực tiếp tới Khủng hoảng nợ công Khu vực đồng Euro (Hy Lạp, Tây Ban Nha, Ý giai đoạn 2010–2012) và định hình lại quy chế giám sát các tổ chức tài chính "Quá lớn để sụp đổ" (Too Big to Fail).',
    ],
    relatedCountryIsos: ['USA', 'THA', 'KOR', 'IDN', 'GBR', 'GRC'],
  },
  {
    id: 'semiconductor-supply-chain-geoeconomics',
    title: 'Địa Kinh Tế Bán Dẫn, Đất Hiếm & Tái Cấu Trúc Chuỗi Cung Ứng Toàn Cầu (2020 – 2026)',
    englishSubtitle: 'Semiconductor Silicon Shield, Critical Minerals & Supply Chain Resilience (2nm Era)',
    domain: 'modern-geoeconomics',
    eraId: 'twenty-first-century',
    periodDisplay: '2020 – 12/2026',
    yearNumeric: 2024,
    originRegion: 'Đông Á (Đài Loan, Hàn Quốc, Nhật Bản, Trung Quốc), Hoa Kỳ, Hà Lan & Đông Nam Á (Việt Nam)',
    monetaryFormOrInstrument: 'Đạo luật CHIPS, Kiểm soát xuất khẩu quang khắc EUV, Vốn hóa các tập đoàn hạ tầng chip AI vượt 3.000–4.000 tỷ USD',
    scaleOrQuantitativeMetric: 'Chip bán dẫn tiến trình 2 nanomet chứa >20–50 tỷ bóng bán dẫn trở thành "dầu mỏ mới" của kinh tế & quốc phòng thế kỷ 21',
    mechanismAndInnovation:
      'Một con chip AI tiên tiến là chuỗi cung ứng phức tạp nhất lịch sử loài người: thiết kế kiến trúc tại Mỹ/Anh (NVIDIA, Apple, AMD, ARM), chế tạo bằng cỗ máy quang khắc tia cực tím siêu ngắn EUV độc quyền của ASML (Hà Lan), đúc tấm wafer tại TSMC (Đài Loan) / Samsung (Hàn Quốc) và đóng gói – kiểm thử tại Đông Nam Á (trong đó có Việt Nam & Malaysia).',
    historicalAndSocialImpact:
      'Biến công nghệ bán dẫn, pin xe điện, đất hiếm và năng lượng xanh thành tâm điểm cạnh tranh chiến lược giữa các siêu cường, thúc đẩy hàng trăm tỷ USD đầu tư xây dựng nhà máy fab mới và trung tâm R&D bán dẫn tại Mỹ, Nhật Bản, Châu Âu và Việt Nam giai đoạn 2024–2026.',
    keyLessonsOrFacts: [
      'Việt Nam đã ban hành Chiến lược Phát triển Công nghiệp Bán dẫn đến năm 2030, tầm nhìn 2050 với mục tiêu đào tạo ≥50.000 kỹ sư thiết kế vi mạch và đóng gói tiên tiến.',
    ],
    relatedCountryIsos: ['USA', 'NLD', 'TWN', 'KOR', 'JPN', 'CHN', 'VNM'],
  },
  {
    id: 'digital-payments-cbdc-ai-economy-2026',
    title: 'Thanh Toán Số Tức Thời, Tiền Số Ngân Hàng Trung Ương (CBDC) & Nền Kinh Tế Trí Tuệ Nhân Tạo (12/2026)',
    englishSubtitle: 'Real-Time QR Payments, Central Bank Digital Currencies (CBDC) & The Generative AI Productivity Boom',
    domain: 'modern-geoeconomics',
    eraId: 'twenty-first-century',
    periodDisplay: '2022 – Hiện tại (12/2026)',
    yearNumeric: 2026,
    originRegion: 'Phạm vi Toàn cầu (Đông Á, Đông Nam Á, Ấn Độ, Bắc Mỹ & Châu Âu)',
    monetaryFormOrInstrument: 'Hạ tầng Thanh toán Nhanh QR liên biên giới, Thử nghiệm CBDC của >130 Ngân hàng Trung ương & Hạ tầng Tính toán AI',
    scaleOrQuantitativeMetric: '>90% GDP thế giới đang nghiên cứu/thử nghiệm CBDC; đầu tư trung tâm dữ liệu & năng lượng AI toàn cầu đạt hàng trăm tỷ USD/năm',
    mechanismAndInnovation:
      'Cuộc chuyển dịch kép của kinh tế thế giới giữa thập niên 2020: (1) Tiền mặt vật lý nhường chỗ cho hạ tầng thanh toán số tức thời chi phí gần bằng 0 (như VietQR tại Việt Nam, UPI Ấn Độ, PIX Brasil kết nối xuyên biên giới ASEAN); (2) Các tác nhân Trí tuệ Nhân tạo (AI Agents) tự động hóa lập trình, nghiên cứu thuốc mới, tài chính, dịch thuật và chuỗi cung ứng.',
    historicalAndSocialImpact:
      'Khép lại hành trình 11.000 năm tiến hóa tiền tệ từ vỏ ốc và bảng đất sét Sumer đến những dòng dữ liệu mã hóa tức thời trên đám mây, đồng thời đặt ra bài toán lịch sử mới về an ninh năng lượng hạt nhân sạch cho trung tâm dữ liệu và chuyển đổi kỹ năng lao động toàn cầu.',
    keyLessonsOrFacts: [
      'Đến năm 2026, Việt Nam nằm trong nhóm quốc gia có tốc độ tăng trưởng thanh toán không dùng tiền mặt qua mã QR nhanh hàng đầu khu vực châu Á – Thái Bình Dương.',
    ],
    relatedCountryIsos: ['VNM', 'USA', 'CHN', 'IND', 'BRA', 'SGP'],
  },
  {
    id: 'hanseatic-league-1241',
    title: 'Liên Minh Thương Mại Hanseatic — Mạng Lưới Thành Bang Tự Do Thống Trị Biển Baltic & Biển Bắc',
    englishSubtitle: 'The Hanseatic League (Hanse • 1241 – 1669)',
    domain: 'institutions-production',
    eraId: 'medieval',
    periodDisplay: '1241 – 1669 (Đỉnh cao thế kỷ 14–15)',
    yearNumeric: 1241,
    originRegion: 'Lübeck, Hamburg & hơn 150 thương cảng Bắc Âu (Đức, Ba Lan, Baltic, London, Novgorod)',
    monetaryFormOrInstrument: 'Luật Hàng hải Lübeck, Trạm giao dịch Kontor, Tàu buôn Cog & Tín dụng thương phiếu Bắc Âu',
    scaleOrQuantitativeMetric: 'Kết nối hơn 150–200 thành phố thương mại từ London (Anh) đến Novgorod (Nga) suốt hơn 4 thế kỷ',
    mechanismAndInnovation:
      'Một liên minh tự nguyện của các thương hội và thành phố tự do nhằm thống nhất đo lường, bảo vệ tàu buôn trước hải tặc, thương lượng miễn thuế quan chung và xây dựng các trạm giao dịch (Kontor) tại nước ngoài.',
    historicalAndSocialImpact:
      'Đặt nền tảng cho khái niệm liên minh thương mại tự do xuyên biên giới, luật thương mại hàng hải và sự trỗi dậy của tầng lớp thị dân tư sản tại Bắc Âu.',
    keyLessonsOrFacts: [
      'Tên hãng hàng không quốc gia Đức "Lufthansa" ngày nay chính là bắt nguồn từ di sản của Liên minh Hanseatic ("Hansa trên không").',
    ],
    relatedCountryIsos: ['DEU', 'POL', 'GBR', 'RUS', 'SWE'],
  },
  {
    id: 'south-sea-mississippi-bubbles-1720',
    title: 'Bong Bóng Biển Nam & Công Ty Mississippi — Cơn Sốt Cổ Phiếu Tài Chính Hiện Đại Đầu Tiên',
    englishSubtitle: 'South Sea Bubble (London) & Mississippi Bubble (Paris) — 1720',
    domain: 'financial-crises',
    eraId: 'early-modern',
    periodDisplay: '1719 – 1720',
    yearNumeric: 1720,
    originRegion: 'London (Anh) & Paris (Pháp)',
    monetaryFormOrInstrument: 'Hoán đổi nợ công quốc gia sang cổ phiếu công ty thương mại độc quyền & tiền giấy Banque Royale',
    scaleOrQuantitativeMetric: 'Cổ phiếu South Sea tăng gần 10 lần từ £100 lên ~£1.000 rồi sụp đổ 85% chỉ trong vài tháng cuối năm 1720',
    mechanismAndInnovation:
      'Cả chính phủ Anh lẫn Pháp đều tìm cách xóa nợ chiến tranh khổng lồ bằng việc chuyển nợ công thành cổ phiếu của các công ty thương mại thuộc địa đầy hứa hẹn, thổi bùng cơn sốt đầu cơ đại chúng chưa từng có.',
    historicalAndSocialImpact:
      'Khi bong bóng vỡ, hàng chục nghìn nhà đầu tư phá sản (kể cả nhà vật lý thiên tài Isaac Newton mất tới ~£20.000 — tương đương hàng triệu USD ngày nay!), buộc Nghị viện Anh ban hành Đạo luật Bong bóng (Bubble Act) siết chặt quản trị công ty cổ phần.',
    keyLessonsOrFacts: [
      'Sau khi thua lỗ nặng vì cổ phiếu South Sea, Isaac Newton thốt lên câu nói bất hủ: "Tôi có thể tính toán chuyển động của các thiên thể, nhưng không thể tính được sự điên rồ của con người."',
    ],
    relatedCountryIsos: ['GBR', 'FRA'],
  },
  {
    id: 'suez-panama-canals-global-trade',
    title: 'Kênh Đào Suez (1869) & Kênh Đào Panama (1914) — Tái Thiết Kế Bản Đồ Hàng Hải Thế Giới',
    englishSubtitle: 'Suez & Panama Canals — The Maritime Logistics Revolution',
    domain: 'institutions-production',
    eraId: 'industrial-19c',
    periodDisplay: '1869 (Suez) & 1914 (Panama)',
    yearNumeric: 1869,
    originRegion: 'Ai Cập (nối Địa Trung Hải – Biển Đỏ) & Panama (nối Đại Tây Dương – Thái Bình Dương)',
    monetaryFormOrInstrument: 'Hạ tầng yết hầu hàng hải công suất lớn, hệ thống âu tàu thủy lực & chuẩn tàu container Panamax / Suezmax',
    scaleOrQuantitativeMetric: 'Rút ngắn ~7.000 km tuyến Âu – Á (Suez) và ~13.000 km tuyến Đông – Tây châu Mỹ (Panama); hiện gánh ~17–18% thương mại biển toàn cầu',
    mechanismAndInnovation:
      'Cắt xuyên qua hai eo đất chiến lược nhất hành tinh, kết hợp tàu hơi nước vỏ sắt giúp chi phí vận tải biển xuyên lục địa giảm mạnh và đồng bộ hóa giá hàng hóa toàn cầu.',
    historicalAndSocialImpact:
      'Biến hai con kênh đào thành huyết mạch địa kinh tế – địa chính trị nhạy cảm bậc nhất thế giới (như sự cố tàu Ever Given tắc Kênh Suez 2021 và khủng hoảng Biển Đỏ 2024–2026 làm cước tàu biển biến động mạnh).',
    keyLessonsOrFacts: [
      'Mỗi ngày tắc nghẽn tại Kênh đào Suez gây gián đoạn dòng hàng hóa trị giá ước tính gần 9–10 tỷ USD trên toàn cầu.',
    ],
    relatedCountryIsos: ['EGY', 'PAN', 'FRA', 'USA', 'GBR'],
  },
  {
    id: 'opec-oil-shock-1973',
    title: 'Cú Sốc Dầu Mỏ 1973 & Hệ Thống Đô-la Dầu Mỏ (Petrodollar)',
    englishSubtitle: '1973 OPEC Oil Crisis & The Petrodollar Architecture',
    domain: 'financial-crises',
    eraId: 'twentieth-century',
    periodDisplay: '10/1973 – 03/1974 (và Cú sốc lần 2 năm 1979)',
    yearNumeric: 1973,
    originRegion: 'Trung Đông (OAPEC) tác động toàn cầu tới Mỹ, Tây Âu & Nhật Bản',
    monetaryFormOrInstrument: 'Vũ khí năng lượng địa chính trị, định giá dầu thô bằng USD & khái niệm Đình lạm (Stagflation)',
    scaleOrQuantitativeMetric: 'Giá dầu thô tăng gấp 4 lần chỉ trong 5 tháng (từ ~3 USD lên ~12 USD/thùng), gây suy thoái kinh tế toàn cầu',
    mechanismAndInnovation:
      'Khởi phát từ lệnh cấm vận dầu mỏ của các nước Ả Rập trong Chiến tranh Yom Kippur 1973, đẩy các nền kinh tế công nghiệp phương Tây vào tình trạng "đình lạm" (lạm phát cao đi kèm tăng trưởng trì trệ).',
    historicalAndSocialImpact:
      'Thúc đẩy mạnh mẽ điện hạt nhân tại Pháp, xe tiết kiệm nhiên liệu của Nhật Bản (Toyota, Honda bứt phá toàn cầu), thành lập Cơ quan Năng lượng Quốc tế (IEA) và hình thành cơ chế thanh toán dầu mỏ bằng đồng USD.',
    keyLessonsOrFacts: [
      'Cú sốc dầu mỏ 1973 đã chấm dứt kỷ nguyên "30 năm huy hoàng" tăng trưởng thần tốc hậu Thế chiến II tại Tây Âu và Nhật Bản.',
    ],
    relatedCountryIsos: ['SAU', 'USA', 'JPN', 'FRA', 'GBR'],
  },
  {
    id: 'china-reform-wto-1978-2001',
    title: 'Cải Cách Mở Cửa Trung Quốc (1978) & Cú Hích Gia Nhập WTO (2001)',
    englishSubtitle: 'Chinese Economic Reform (Gaige Kaifang) & WTO Integration',
    domain: 'modern-geoeconomics',
    eraId: 'twentieth-century',
    periodDisplay: '1978 – 2001 – Hiện đại',
    yearNumeric: 1978,
    originRegion: 'Đặc khu kinh tế Thâm Quyến, Quảng Đông & toàn Trung Quốc đại lục',
    monetaryFormOrInstrument: 'Khoán sản phẩm nông nghiệp, Đặc khu kinh tế (SEZ), thu hút FDI & chuỗi cung ứng "Công xưởng thế giới"',
    scaleOrQuantitativeMetric: 'Đưa hơn 800 triệu người thoát nghèo cùng cực — quy mô giảm nghèo lớn nhất lịch sử nhân loại; GDP tăng từ ~150 tỷ USD (1978) lên >18 nghìn tỷ USD',
    mechanismAndInnovation:
      'Khởi xướng bởi Đặng Tiểu Bình từ Hội nghị Trung ương 3 khóa XI (12/1978), chuyển từ kinh tế kế hoạch hóa tập trung sang kinh tế thị trường định hướng xã hội chủ nghĩa và mở cửa đón vốn – công nghệ toàn cầu.',
    historicalAndSocialImpact:
      'Đưa Trung Quốc trở thành nền kinh tế lớn thứ 2 thế giới, cường quốc sản xuất công nghiệp, xe điện, pin năng lượng mặt trời và hạ tầng đường sắt cao tốc lớn nhất hành tinh.',
    keyLessonsOrFacts: [
      'Thâm Quyến từ một làng chài ~30.000 dân năm 1979 đã hóa thân thành siêu đô thị công nghệ hơn 17 triệu dân chỉ trong bốn thập kỷ.',
    ],
    relatedCountryIsos: ['CHN', 'USA', 'VNM', 'JPN', 'DEU'],
  },
  {
    id: 'euro-currency-launch-1999',
    title: 'Sự Ra Đời Của Đồng Tiền Chung Euro (€) — Thí Nghiệm Liên Minh Tiền Tệ Lớn Nhất Lịch Sử',
    englishSubtitle: 'Launch of the Euro & European Central Bank (1999 – 2002)',
    domain: 'monetary-evolution',
    eraId: 'twenty-first-century',
    periodDisplay: '01/01/1999 (Kế toán) & 01/01/2002 (Tiền mặt)',
    yearNumeric: 1999,
    originRegion: 'Khu vực Đồng tiền chung Châu Âu (Eurozone — trụ sở ECB tại Frankfurt, Đức)',
    monetaryFormOrInstrument: 'Đồng tiền siêu quốc gia Euro (€), Ngân hàng Trung ương Châu Âu (ECB) & hệ thống thanh toán SEPA',
    scaleOrQuantitativeMetric: 'Hơn 350 triệu người dân tại 20+ quốc gia châu Âu sử dụng chung một đồng tiền; đồng tiền dự trữ lớn thứ 2 thế giới (~20% dự trữ ngoại hối toàn cầu)',
    mechanismAndInnovation:
      'Lần đầu tiên trong lịch sử hiện đại, các quốc gia có chủ quyền tự nguyện từ bỏ đồng nội tệ lâu đời (Mark Đức, Franc Pháp, Lira Ý, Peseta Tây Ban Nha...) để chia sẻ chung một đồng tiền và chính sách tiền tệ thống nhất.',
    historicalAndSocialImpact:
      'Xóa bỏ rủi ro tỷ giá và chi phí chuyển đổi ngoại tệ trong nội khối thị trường chung châu Âu, đồng thời để lại bài học sâu sắc về quản trị kỷ luật tài khóa sau Khủng hoảng nợ công Eurozone 2010–2012.',
    keyLessonsOrFacts: [
      'Các tờ tiền giấy Euro cố ý in hình những cây cầu và cổng vòm kiến trúc châu Âu mang tính biểu tượng thay vì công trình cụ thể của riêng một nước nào để thể hiện sự bình đẳng.',
    ],
    relatedCountryIsos: ['DEU', 'FRA', 'ITA', 'ESP', 'NLD'],
  },
];

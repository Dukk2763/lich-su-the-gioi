export type DocumentTraditionCategory =
  | 'vietnam-sacred'
  | 'law-constitutional'
  | 'liberty-human-rights';

export interface ImmortalDocumentRecord {
  id: string;
  title: string;
  originalTitleOrSubtitle: string;
  category: DocumentTraditionCategory;
  dateDisplay: string;
  yearNumeric: number;
  authorOrIssuer: string;
  placeOfProclamation: string;
  originalMediumAndArchive: string;
  countryIso: string;
  relatedWarId?: string;
  immortalExcerpts: string[];
  historicalBackground: string;
  coreIdeasAndPhilosophy: string[];
  enduringLegacy: string;
}

export const DOCUMENT_CATEGORY_META: Record<
  DocumentTraditionCategory,
  { label: string; badgeClass: string }
> = {
  'vietnam-sacred': {
    label: 'Hùng Văn, Chiếu Hịch & Tuyên Ngôn Việt Nam (9)',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  'law-constitutional': {
    label: 'Pháp Điển, Hiến Chương & Cải Cách Cổ – Trung Đại (6)',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  'liberty-human-rights': {
    label: 'Tuyên Ngôn Độc Lập, Dân Chủ & Nhân Quyền Thế Giới (5)',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
};

export const IMMORTAL_DOCUMENTS: ImmortalDocumentRecord[] = [
  {
    id: 'code-of-hammurabi-1750bc',
    title: 'Bộ Luật Hammurabi — Pháp Điển Thành Văn Đầy Đủ Cổ Nhất Nhân Loại',
    originalTitleOrSubtitle: 'Code of Hammurabi (282 Điều luật khắc chữ hình nêm Akkad • ~1750 TCN)',
    category: 'law-constitutional',
    dateDisplay: '~1750 TCN (Đế chế Cổ Babylon)',
    yearNumeric: -1750,
    authorOrIssuer: 'Quốc vương Hammurabi (Vị vua thứ 6 Vương triều thứ Nhất Babylon)',
    placeOfProclamation: 'Đền thờ Esagila tại Kinh đô Babylon (Lưỡng Hà — Iraq ngày nay)',
    originalMediumAndArchive: 'Trụ đá Bazan đen cao 2,25 mét, hiện lưu giữ tại Bảo tàng Louvre (Paris, Pháp)',
    countryIso: 'IRQ',
    immortalExcerpts: [
      '"Anu và Bel đã gọi tên ta — Hammurabi, bậc quân vương sùng kính — để đem công lý ngự trị khắp đất nước, tiêu diệt kẻ gian ác bạo ngược, để kẻ mạnh không được ức hiếp kẻ yếu..."',
      '"Điều 196 & 200: Nếu một người tự do làm hỏng mắt của một người tự do khác, mắt người đó sẽ bị làm hỏng; nếu làm gãy răng người ngang hàng, răng người đó sẽ bị đánh gãy."',
      '"Điều 3: Nếu một người ra tòa làm chứng buộc tội tử hình người khác mà không chứng minh được lời mình nói, chính người vu khống đó phải chịu án tử hình."',
    ],
    historicalBackground:
      'Sau khi thống nhất toàn vùng Lưỡng Hà dọc hai bờ sông Tigris và Euphrates, Vua Hammurabi cho khắc trọn bộ 282 điều luật lên các trụ đá dựng giữa quảng trường công cộng để bất kỳ thần dân nào cũng biết rõ quyền lợi và hình phạt của pháp luật.',
    coreIdeasAndPhilosophy: [
      'Đặt nền móng cho nguyên tắc "Pháp luật công khai": nhà cầm quyền không được xử án tùy hứng mà phải căn cứ vào văn bản khắc trên đá.',
      'Chứa đựng một trong những biểu đạt sớm nhất lịch sử về nguyên tắc SUY ĐOÁN VÔ TỘI (nghĩa vụ đưa ra bằng chứng thuộc về bên buộc tội).',
      'Điều chỉnh chi tiết hợp đồng thương mại, tiền công thợ xây (nếu xây nhà sập làm chết chủ nhà phải đền mạng), hôn nhân, quyền sở hữu của hồi môn phụ nữ và lãi suất tín dụng.',
    ],
    enduringLegacy:
      'Tượng đài khai sinh truyền thống Nhà nước Pháp quyền thành văn của văn minh nhân loại; chân dung Hammurabi được chạm khắc trang trọng trên tường Phòng Hạ viện Điện Capitol Hoa Kỳ bên cạnh các nhà lập pháp vĩ đại nhất thế giới.',
  },
  {
    id: 'chieu-doi-do-1010',
    title: 'Chiếu Dời Đô (Thiên Đô Chiếu) — Tầm Nhìn Ngàn Năm Định Đô Thăng Long – Hà Nội',
    originalTitleOrSubtitle: '遷都詔 — Thiên Đô Chiếu (Mùa xuân năm Thuận Thiên thứ nhất • 1010)',
    category: 'vietnam-sacred',
    dateDisplay: 'Mùa xuân năm Canh Tuất 1010',
    yearNumeric: 1010,
    authorOrIssuer: 'Hoàng đế Lý Thái Tổ (Lý Công Uẩn)',
    placeOfProclamation: 'Ban bố tại Kinh đô Hoa Lư (Ninh Bình) trước khi rước thuyền rồng ra thành Đại La',
    originalMediumAndArchive: 'Văn chữ Hán lưu truyền nguyên vẹn trong Đại Việt Sử Ký Toàn Thư (Ngô Sĩ Liên)',
    countryIso: 'VNM',
    immortalExcerpts: [
      '"Xưa nhà Thương đến vua Bàn Canh năm lần dời đô, nhà Chu đến vua Thành Vương cũng ba lần dời đô. Phải đâu các vua thời Tam đại theo ý riêng mình mà tự tiện chuyển dời? Chỉ vì muốn đóng đô ở nơi trung tâm, mưu toan nghiệp lớn, tính kế muôn đời cho con cháu..."',
      '"Huống gì thành Đại La, kinh đô cũ của Cao Vương: ở vào nơi trung tâm trời đất, được cái thế rồng cuộn hổ ngồi. Đã đúng ngôi Nam Bắc Đông Tây, lại tiện hướng nhìn sông dựa núi. Địa thế rộng mà bằng, đất đai cao mà thoáng; dân cư khỏi chịu cảnh khốn khổ ngập lụt, muôn vật cũng rất mực phong phú tốt tươi. Xem khắp đất Việt ta, chỉ nơi này là thắng địa. Thật là chốn tụ hội trọng yếu của bốn phương đất nước, cũng là nơi kinh đô bậc nhất của đế vương muôn đời!"',
    ],
    historicalBackground:
      'Sau thế kỷ 10 phòng thủ hiểm trở giữa núi đá Hoa Lư thời Đinh – Tiền Lê, khi thế và lực đất nước đã lớn mạnh, Lý Công Uẩn ngay năm đầu tiên đặt niên hiệu Thuận Thiên (1010) quyết định rời vùng núi hẹp Hoa Lư vươn ra trung tâm đồng bằng châu thổ sông Hồng.',
    coreIdeasAndPhilosophy: [
      'Chuyển tư duy quốc gia từ "phòng thủ hiểm địa" sang "phát triển mở rộng kinh tế – văn hiến – giao thương sông biển".',
      'Thể hiện tinh thần dân chủ hiếm có thời phong kiến khi câu kết bài chiếu hỏi ý kiến quần thần: "Trẫm muốn dựa vào sự thuận lợi của đất ấy để định chỗ ở, các khanh nghĩ thế nào?".',
    ],
    enduringLegacy:
      'Trải qua hơn 1.016 năm (1010 – 2026), Thăng Long – Hà Nội vẫn giữ vững vị thế trái tim chính trị, văn hóa và Thủ đô ngàn năm văn hiến của nước Việt Nam độc lập!',
  },
  {
    id: 'nam-quoc-son-ha-1077',
    title: 'Nam Quốc Sơn Hà — Bản Tuyên Ngôn Độc Lập Đầu Tiên Của Dân Tộc Việt Nam',
    originalTitleOrSubtitle: '南國山河 — Bài thơ Thần trên phòng tuyến sông Như Nguyệt (1077)',
    category: 'vietnam-sacred',
    dateDisplay: 'Mùa xuân năm Đinh Tỵ 1077',
    yearNumeric: 1077,
    authorOrIssuer: 'Tương truyền gắn liền với Thái úy Lý Thường Kiệt trên chiến tuyến sông Như Nguyệt',
    placeOfProclamation: 'Đền thờ Trương Hống – Trương Hát bên bờ Nam sông Như Nguyệt (sông Cầu, Bắc Ninh)',
    originalMediumAndArchive: 'Thơ thất ngôn tứ tuyệt chữ Hán lưu danh trong Việt Điện U Linh Tập & Đại Việt Sử Ký Toàn Thư',
    countryIso: 'VNM',
    relatedWarId: 'song-dai-viet-war-1075',
    immortalExcerpts: [
      '"Nam quốc sơn hà Nam đế cư,\nTiệt nhiên định phận tại thiên thư.\nNhư hà nghịch lỗ lai xâm phạm,\nNhữ đẳng hành khan thủ bại hư!"',
      'Dịch thơ: "Sông núi nước Nam vua Nam ở, / Vằng vặc sách trời chia xứ sở. / Giặc dữ cớ sao phạm đến đây, / Chúng bay nhất định phải tan vỡ!"',
    ],
    historicalBackground:
      'Đầu năm 1077, đại quân Bắc Tống do Quách Quỳ – Triệu Tiết chỉ huy bị chặn đứng trước phòng tuyến cọc gỗ và lũy đất dài hàng chục km của Lý Thường Kiệt bên bờ Nam sông Như Nguyệt. Giữa đêm thanh vắng, tiếng ngâm bài thơ vang lên từ đền Trương Tướng quân cổ vũ sĩ khí quân Đại Việt vượt sông phản công tiêu diệt quá nửa quân Tống!',
    coreIdeasAndPhilosophy: [
      'Khẳng định đanh thép hai chân lý chủ quyền thiêng liêng: Lãnh thổ riêng có ranh giới rõ ràng ("Nam quốc sơn hà") và Đế quyền ngang hàng phương Bắc ("Nam đế cư" — Vua Nam xưng ĐẾ ngang với Tống Đế, không phải chư hầu!).',
      'Cảnh báo quy luật tất yếu: mọi thế lực ngoại xâm chà đạp chủ quyền Đại Việt đều chuốc lấy thất bại hoàn toàn.',
    ],
    enduringLegacy:
      'Được tôn vinh là Bản Tuyên ngôn Độc lập lần thứ nhất của dân tộc Việt Nam, kết tinh ý thức quốc gia – dân tộc tự chủ suốt một thiên niên kỷ.',
  },
  {
    id: 'magna-carta-1215',
    title: 'Đại Hiến Chương Magna Carta — Đặt Ngai Vàng Nhà Vua Dưới Quyền Tối Thượng Của Pháp Luật',
    originalTitleOrSubtitle: 'Magna Carta Libertatum ("Đại Hiến chương Tự do" bằng tiếng Latinh • 15/06/1215)',
    category: 'law-constitutional',
    dateDisplay: '15/06/1215',
    yearNumeric: 1215,
    authorOrIssuer: 'Các Nam tước nước Anh & Tổng Giám mục Stephen Langton buộc Quốc vương John (John Lackland) đóng ấn',
    placeOfProclamation: 'Thảo nguyên Runnymede bên bờ sông Thames (Gần Windsor, Vương quốc Anh)',
    originalMediumAndArchive: '4 bản gốc da cừu năm 1215 còn tồn tại tại Thư viện Quốc gia Anh (British Library), Nhà thờ Lincoln & Salisbury',
    countryIso: 'GBR',
    relatedWarId: 'hundred-years-war',
    immortalExcerpts: [
      '"Điều 39: Không một người tự do nào có thể bị bắt giữ, giam cầm, tước đoạt tài sản, đặt ra ngoài vòng pháp luật, lưu đày hay làm tổn hại dưới bất kỳ hình thức nào, trừ phi có phán quyết hợp pháp của những người đồng đẳng với họ hoặc theo đúng luật pháp của xứ sở."',
      '"Điều 40: Chúng ta sẽ không bán, không khước từ và cũng không trì hoãn quyền được hưởng công lý và lẽ phải đối với bất kỳ một ai!"',
    ],
    historicalBackground:
      'Sau khi Vua John của Anh liên tiếp thua trận mất đất Normandy vào tay Pháp và tự tiện đánh thuế hà khắc, tịch thu tài sản bất chấp luật tục, các lãnh chúa Nam tước nổi dậy chiếm Luân Đôn và ép nhà vua đóng ấn hoàng gia lên 63 điều khoản tại Runnymede.',
    coreIdeasAndPhilosophy: [
      'Chấm dứt quyền lực tuyệt đối đứng trên pháp luật của nhà vua ("Lex Rex" — Luật pháp là Vua, chứ không phải Vua là Luật pháp!).',
      'Đặt nền móng cho quyền xét xử công bằng bởi bồi thẩm đoàn (Trial by Jury), lệnh bảo toàn thân thể chống bắt giữ tùy tiện (Habeas Corpus) và nguyên tắc không được thu thuế nếu không có sự đồng thuận của hội đồng đại diện.',
    ],
    enduringLegacy:
      'Nguồn cội trực tiếp của Chế độ Nghị viện Anh, Hiến pháp & Tuyên ngôn Nhân quyền Hoa Kỳ (Tu chính án thứ 5 "Due Process of Law") và các bản hiến pháp dân chủ hiện đại khắp hành tinh.',
  },
  {
    id: 'hich-tuong-si-1285',
    title: 'Hịch Tướng Sĩ — Khúc Tráng Ca Sát Thát Khơi Dậy Hào Khí Đông A Bất Diệt',
    originalTitleOrSubtitle: '諭諸裨將檄文 — Dụ Chư Tỳ Tướng Hịch Văn (Trước kháng chiến chống Nguyên – Mông lần II)',
    category: 'vietnam-sacred',
    dateDisplay: 'Cuối năm 1284 – Đầu năm 1285',
    yearNumeric: 1285,
    authorOrIssuer: 'Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn',
    placeOfProclamation: 'Thăng Long / Vạn Kiếp — truyền phát tới toàn thể tướng lĩnh các lộ quân Đại Việt',
    originalMediumAndArchive: 'Văn biền ngẫu chữ Hán đi kèm bộ Binh Thư Yếu Lược, chép trong Đại Việt Sử Ký Toàn Thư',
    countryIso: 'VNM',
    relatedWarId: 'dai-viet-mongol-wars',
    immortalExcerpts: [
      '"Ta thường tới bữa quên ăn, nửa đêm vỗ gối; ruột đau như cắt, nước mắt đầm đìa; chỉ căm tức chưa xả thịt lột da, nuốt gan uống máu quân thù. Dẫu cho trăm thân này phơi ngoài nội cỏ, nghìn xác này gói trong da ngựa, ta cũng vui lòng!"',
      '"Nay các ngươi nhìn chủ nhục mà không biết lo, thấy nước nhục mà không biết thẹn. Làm tướng triều đình phải hầu quân giặc mà không biết tức; nghe nhạc thái thường để đãi yến ngụy sứ mà không biết căm..."',
      '"Nếu các ngươi biết chuyên tập sách Binh thư yếu lược này, theo lời dạy bảo của ta, thì mới phải đạo thần chủ; nhược bằng khinh bỏ sách này, trái lời dạy bảo của ta, tức là kẻ nghịch thù!"',
    ],
    historicalBackground:
      'Trước thời khắc 50 vạn đại quân Nguyên – Mông của Thoát Hoan chuẩn bị tràn qua biên giới xâm lược Đại Việt lần thứ hai (1285), Quốc công Tiết chế Trần Quốc Tuấn viết bài hịch để thức tỉnh những tỳ tướng còn ham vui chọi gà, đánh bạc, truyền ngọn lửa quyết tử học tập Binh thư bảo vệ non sông.',
    coreIdeasAndPhilosophy: [
      'Hòa quyện sâu sắc danh dự gia tộc – quyền lợi tướng sĩ với sự tồn vong độc lập của Tổ quốc.',
      'Đề cao kỷ luật học thuật quân sự chuyên nghiệp ("Học tập Binh thư yếu lược") chứ không chỉ dựa vào lòng dũng cảm cảm tính.',
    ],
    enduringLegacy:
      'Truyền lửa khiến hàng chục vạn chiến sĩ nhà Trần thích hai chữ "SÁT THÁT" lên cánh tay, đồng thanh hô "Đánh!" tại Hội nghị Diên Hồng và làm nên đại thắng Chương Dương – Hàm Tử – Bạch Đằng lừng lẫy địa cầu!',
  },
  {
    id: 'binh-ngo-dai-cao-1428',
    title: 'Bình Ngô Đại Cáo — Áng "Thiên Cổ Hùng Văn" & Tuyên Ngôn Độc Lập Nhân Nghĩa Đại Việt',
    originalTitleOrSubtitle: '平吳大誥 — Bình Ngô Đại Cáo (Tháng Chạp Đinh Mùi / Đầu xuân Mậu Thân 1428)',
    category: 'vietnam-sacred',
    dateDisplay: 'Đầu năm 1428 (Sau đại thắng Chi Lăng – Xương Giang & Hội thề Đông Quan)',
    yearNumeric: 1428,
    authorOrIssuer: 'Nguyễn Trãi (Ức Trai) thừa lệnh Bình Định Vương Lê Lợi soạn thảo',
    placeOfProclamation: 'Ban bố trước toàn dân tại Đông Kinh (Thăng Long – Hà Nội)',
    originalMediumAndArchive: 'Tuyệt tác văn biền ngẫu chữ Hán 1.300 chữ chép trong Đại Việt Sử Ký Toàn Thư & Ức Trai Tập',
    countryIso: 'VNM',
    relatedWarId: 'lam-son-uprising',
    immortalExcerpts: [
      '"Việc nhân nghĩa cốt ở yên dân,\nQuân điếu phạt trước lo trừ bạo.\nNhư nước Đại Việt ta từ trước,\nVốn xưng nền văn hiến đã lâu.\nNúi sông bờ cõi đã chia,\nPhong tục Bắc Nam cũng khác.\nTừ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập,\nCùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương!"',
      '"Đem đại nghĩa để thắng hung tàn,\nLấy chí nhân để thay cường bạo... / Xã tắc từ đây vững bền, / Giang sơn từ đây đổi mới!"',
    ],
    historicalBackground:
      'Khép lại 10 năm "nếm mật nằm gai" khởi nghĩa Lam Sơn (1418–1427) quét sạch ách đô hộ nhà Minh, Nguyễn Trãi viết bài Đại Cáo bố cáo thiên hạ việc nước Đại Việt hoàn toàn giải phóng, mở đầu Vương triều Hậu Lê.',
    coreIdeasAndPhilosophy: [
      'Nâng khái niệm quốc gia có chủ quyền lên đỉnh cao lý luận toàn diện nhất thời trung đại: Nước Đại Việt độc lập dựa trên 5 yếu tố khách quan là Nền văn hiến lâu đời – Cương vực lãnh thổ riêng – Phong tục tập quán riêng – Lịch sử các triều đại riêng – Hào kiệt đời nào cũng có!',
      'Đặt tư tưởng NHÂN NGHĨA LẤY DÂN LÀM GỐC ("Việc nhân nghĩa cốt ở yên dân") làm mục tiêu tối thượng của chính trị và chiến tranh chính nghĩa.',
    ],
    enduringLegacy:
      'Được hậu thế tôn vinh là "Thiên cổ hùng văn" (áng văn hào hùng muôn thuở) và là Bản Tuyên ngôn Độc lập lần thứ hai vĩ đại của dân tộc Việt Nam.',
  },
  {
    id: 'luther-95-theses-1517',
    title: '95 Luận Đề Của Martin Luther — Ngọn Lửa Khai Mở Cải Cách Tôn Giáo & Sức Mạnh Máy In',
    originalTitleOrSubtitle: 'Disputatio pro declaratione virtutis indulgentiarum (Ninety-five Theses • 31/10/1517)',
    category: 'law-constitutional',
    dateDisplay: '31/10/1517',
    yearNumeric: 1517,
    authorOrIssuer: 'Giáo sư Thần học – Tu sĩ Martin Luther (1483 – 1546)',
    placeOfProclamation: 'Nhà thờ Lâu đài Wittenberg (Tuyển hầu quốc Sachsen, Đức)',
    originalMediumAndArchive: 'Bản in chữ rời Latinh & tiếng Đức lan truyền khắp châu Âu trong 4 tuần (Thư viện Bang Berlin & Vatican)',
    countryIso: 'DEU',
    relatedWarId: 'thirty-years-war',
    immortalExcerpts: [
      '"Luận đề 27: Họ rao giảng điều phi lý của con người khi nói rằng vừa lúc đồng tiền rơi xuống thùng kêu lanh canh thì linh hồn lập tức bay vụt khỏi luyện ngục!"',
      '"Luận đề 62: Kho báu chân thật và cao quý nhất của Hội Thánh chính là Phúc Âm chí thánh về vinh quang và ân sủng của Thiên Chúa, chứ không phải giấy bán phép ân xá."',
    ],
    historicalBackground:
      'Phản đối việc bán "Phép ân xá" (Indulgences) bằng tiền mặt để gom kinh phí xây Đại Vương cung Thánh đường Thánh Phêrô ở Rome, Martin Luther gửi và niêm yết 95 luận đề tranh luận học thuật ngày 31/10/1517.',
    coreIdeasAndPhilosophy: [
      'Nhờ phát minh MÁY IN CHỮ RỜI GUTENBERG, 95 luận đề được dịch ra tiếng Đức và in phát tán khắp châu Âu chỉ trong 1 tháng ("Sự kiện truyền thông lan truyền nhanh đầu tiên của lịch sử cận đại").',
      'Martin Luther dịch Kinh Thánh sang tiếng Đức phổ thông, thúc đẩy xóa mù chữ toàn dân (mỗi tín đồ tự đọc sách bằng tiếng mẹ đẻ!) và lương tâm cá nhân độc lập.',
    ],
    enduringLegacy:
      'Châm ngòi Phong trào Cải cách Tin Lành (Protestant Reformation), định hình lại bản đồ tôn giáo, giáo dục phổ cập, đạo đức kinh doanh tư bản chủ nghĩa và trật tự chủ quyền quốc gia châu Âu.',
  },
  {
    id: 'us-declaration-of-independence-1776',
    title: 'Tuyên Ngôn Độc Lập Hợp Chúng Quốc Hoa Kỳ — Quyền Sống, Quyền Tự Do & Mưu Cầu Hạnh Phúc',
    originalTitleOrSubtitle: 'The Unanimous Declaration of the Thirteen United States of America (04/07/1776)',
    category: 'liberty-human-rights',
    dateDisplay: '04/07/1776',
    yearNumeric: 1776,
    authorOrIssuer: 'Thomas Jefferson chấp bút (cùng Ủy ban 5 người: John Adams, Benjamin Franklin, Roger Sherman, Robert Livingston)',
    placeOfProclamation: 'Hội trường Độc lập (Independence Hall), Philadelphia, Pennsylvania',
    originalMediumAndArchive: 'Bản viết tay trên giấy da thuộc trưng bày tại Cục Lưu trữ Quốc gia Hoa Kỳ (Washington, D.C.)',
    countryIso: 'USA',
    relatedWarId: 'american-revolutionary-war',
    immortalExcerpts: [
      '"Chúng tôi khẳng định những chân lý này là hiển nhiên: Tất cả mọi người sinh ra đều có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc."',
      '"Để bảo đảm những quyền ấy, các Chính phủ được lập nên trong nhân dân và có được quyền lực chính đáng từ sự đồng thuận của những người chịu sự quản lý..."',
    ],
    historicalBackground:
      'Giữa khói lửa Chiến tranh Cách mạng Mỹ chống lại sự áp đặt thuế khóa không có đại diện của Vương triều Anh George III, Đệ Nhị Quốc hội Lục địa nhất trí thông qua bản Tuyên ngôn ngày 04/07/1776 tuyên bố 13 thuộc địa Bắc Mỹ tách khỏi Đế quốc Anh.',
    coreIdeasAndPhilosophy: [
      'Đưa triết học Khế ước Xã hội và Quyền Tự nhiên của John Locke thành văn kiện lập quốc chính thức đầu tiên trong lịch sử hiện đại.',
      'Khẳng định quyền tối cao của nhân dân được thay đổi hoặc bãi bỏ chính quyền nếu chính quyền đó chà đạp lên các quyền tự nhiên cơ bản của con người.',
    ],
    enduringLegacy:
      'Trở thành hình mẫu cảm hứng cho hàng trăm bản tuyên ngôn độc lập trên thế giới — trong đó ngày 02/09/1945 Chủ tịch Hồ Chí Minh đã trích dẫn trang trọng câu mở đầu bất hủ này để suy rộng từ quyền cá nhân sang quyền bình đẳng độc lập của tất cả các dân tộc trên thế giới!',
  },
  {
    id: 'chieu-quang-trung-xuat-quan-1788',
    title: 'Chiếu Lên Ngôi & Lời Hiểu Dụ Quân Sĩ Của Hoàng Đế Quang Trung Trước Đại Chiến Ngọc Hồi – Đống Đa',
    originalTitleOrSubtitle: 'Lời Hiểu dụ Tướng sĩ tại Thọ Hạc (Thanh Hóa) — Tháng Chạp năm Mậu Thân (12/1788)',
    category: 'vietnam-sacred',
    dateDisplay: '25/11 – 29/11 Âm lịch Mậu Thân (Cuối tháng 12/1788)',
    yearNumeric: 1788,
    authorOrIssuer: 'Quang Trung Hoàng đế (Nguyễn Huệ)',
    placeOfProclamation: 'Núi Bân (Phú Xuân – Huế) & Lễ thề sư tại Thọ Hạc (Thanh Hóa)',
    originalMediumAndArchive: 'Ghi chép trong Hoàng Lê Nhất Thống Chí, Đại Nam Chính Biên Liệt Truyện & Quốc Sử Di Biên',
    countryIso: 'VNM',
    relatedWarId: 'tay-son-qing-war',
    immortalExcerpts: [
      '"Đánh cho để dài tóc,\nĐánh cho để đen răng,\nĐánh cho nó chích luân bất phản,\nĐánh cho nó phiến giáp bất hoàn,\nĐánh cho sử tri Nam quốc anh hùng chi hữu chủ!"',
      '"Trong khoảng vũ trụ, đất nào sao ấy, đều đã phân biệt rõ ràng, phương Nam phương Bắc chia nhau mà cai trị... Nay ta kén binh mã đem đi đánh dẹp, hẹn đúng ngày mồng Bảy năm mới thì vào thành Thăng Long mở tiệc ăn mừng. Các ngươi nhớ lấy, đừng cho là ta nói khoác!"',
    ],
    historicalBackground:
      'Khi Lê Chiêu Thống rước 29 vạn quân Mãn Thanh của Tôn Sĩ Nghị chiếm đóng Thăng Long cuối năm 1788, Bắc Bình Vương Nguyễn Huệ lập đàn tế trời đất ở núi Bân lên ngôi Hoàng đế đặt niên hiệu Quang Trung rồi thần tốc tiến quân ra Bắc, dừng chân duyệt 10 vạn quân và 100 voi chiến ở Thọ Hạc tuyên đọc lời thề xuất trận.',
    coreIdeasAndPhilosophy: [
      'Gắn chặt chủ quyền lãnh thổ với BẢN SẮC VĂN HÓA DÂN TỘC ("để dài tóc, để đen răng" — quyết không cạo đầu tết tóc đuôi sam theo phong tục Mãn Thanh!).',
      'Ý chí tiến công tiêu diệt triệt để ý đồ xâm lược ("một bánh xe không quay về, một mảnh giáp không còn sót") để lịch sử muôn đời khắc ghi nước Nam anh hùng là nước có chủ!',
    ],
    enduringLegacy:
      'Đúng 5 ngày sau giao thừa Tết Kỷ Dậu (mồng 5 Tết — sớm hơn cả lời hẹn mồng 7!), đại quân Quang Trung quét sạch 29 vạn quân Thanh khỏi bờ cõi, lập nên chiến dịch hành quân thần tốc vĩ đại bậc nhất lịch sử quân sự thế giới.',
  },
  {
    id: 'french-rights-of-man-1789',
    title: 'Tuyên Ngôn Nhân Quyền Và Dân Quyền Pháp (1789) — Cương Lĩnh Khai Sáng Xóa Bỏ Đặc Quyền Phong Kiến',
    originalTitleOrSubtitle: 'Déclaration des droits de l\'homme et du citoyen (26/08/1789)',
    category: 'liberty-human-rights',
    dateDisplay: '26/08/1789 (6 tuần sau ngày phá ngục Bastille 14/07/1789)',
    yearNumeric: 1789,
    authorOrIssuer: 'Quốc hội Lập hiến Quốc gia Pháp (Hầu tước Lafayette đề xuất, Tu viện trưởng Sieyès hiệu đính)',
    placeOfProclamation: 'Versailles / Paris (Pháp)',
    originalMediumAndArchive: '17 điều khoản lưu giữ tại Cơ quan Lưu trữ Quốc gia Pháp (Paris), Di sản Tư liệu Thế giới UNESCO',
    countryIso: 'FRA',
    relatedWarId: 'napoleonic-wars',
    immortalExcerpts: [
      '"Điều 1: Người ta sinh ra tự do và bình đẳng về quyền lợi, và phải luôn luôn được tự do và bình đẳng về quyền lợi. Sự khác biệt xã hội chỉ có thể dựa trên lợi ích chung."',
      '"Điều 3: Nguồn gốc của mọi chủ quyền tối cao bản chất nằm ở Quốc dân. Không một tập thể hay cá nhân nào có thể thực thi quyền lực mà không xuất phát trực tiếp từ Quốc dân."',
      '"Điều 11: Tự do trao đổi tư tưởng và ý kiến là một trong những quyền quý giá nhất của con người..."',
    ],
    historicalBackground:
      'Sau đêm lịch sử 04/08/1789 bãi bỏ toàn bộ chế độ đẳng cấp đặc quyền quý tộc – tăng lữ phong kiến Pháp kéo dài hàng nghìn năm, Quốc hội Lập hiến thông qua 17 điều làm lời nói đầu cho bản Hiến pháp mới.',
    coreIdeasAndPhilosophy: [
      'Chuyển biến mọi "thần dân của nhà vua" (sujets) thành "công dân bình đẳng trước pháp luật" (citoyens).',
      'Xác lập rõ ràng nguyên tắc phân chia quyền lực, tự do ngôn luận, tự do tín ngưỡng và quyền tư hữu bất khả xâm phạm.',
    ],
    enduringLegacy:
      'Vẫn giữ nguyên giá trị hiến định trong Hiến pháp Đệ Ngũ Cộng hòa Pháp hiện hành năm 2026 và lan tỏa tinh thần pháp quyền khắp lục địa châu Âu và thế giới.',
  },
  {
    id: 'gettysburg-address-emancipation-1863',
    title: 'Tuyên Ngôn Giải Phóng Nô Lệ & Diễn Văn Gettysburg Của Abraham Lincoln (1863)',
    originalTitleOrSubtitle: 'Emancipation Proclamation (01/01/1863) & The Gettysburg Address (19/11/1863)',
    category: 'liberty-human-rights',
    dateDisplay: '01/01/1863 & 19/11/1863',
    yearNumeric: 1863,
    authorOrIssuer: 'Tổng thống thứ 16 Hoa Kỳ Abraham Lincoln (1809 – 1865)',
    placeOfProclamation: 'Nghĩa trang Chiến sĩ Quốc gia tại chiến trường Gettysburg, Pennsylvania',
    originalMediumAndArchive: '5 bản thảo viết tay của chính Abraham Lincoln (Thư viện Quốc hội Hoa Kỳ & Nhà Trắng)',
    countryIso: 'USA',
    relatedWarId: 'american-civil-war',
    immortalExcerpts: [
      '"Tám mươi bảy năm về trước, cha ông chúng ta đã khai sinh trên lục địa này một quốc gia mới, được thai nghén trong Tự do và hiến dâng cho mệnh đề rằng tất cả mọi người sinh ra đều bình đẳng..."',
      '"Từ những người đã ngã xuống danh dự nơi đây, chúng ta nguyện dốc hết tâm sức để quốc gia này, dưới sự che chở của Thượng đế, sẽ có một sự tái sinh mới của tự do — và để CHÍNH PHỦ CỦA DÂN, DO DÂN, VÌ DÂN sẽ không bao giờ lụi tàn trên mặt đất này!"',
    ],
    historicalBackground:
      'Bốn tháng rưỡi sau trận quyết chiến đẫm máu nhất Nội chiến Mỹ tại Gettysburg (51.000 thương vong trong 3 ngày), Tổng thống Abraham Lincoln bước lên bục phát biểu chỉ vỏn vẹn 271 từ trong đúng 2 phút — nhưng trở thành bài diễn văn chính trị bất hủ nhất ngôn ngữ tiếng Anh.',
    coreIdeasAndPhilosophy: [
      'Cùng với Sắc lệnh Giải phóng Nô lệ (01/01/1863 trả tự do cho gần 4 triệu người nô lệ da màu), Lincoln nâng cuộc Nội chiến Mỹ từ cuộc chiến giữ toàn vẹn liên bang thành cuộc chiến đạo đức xóa bỏ vĩnh viễn chế độ nô lệ (Tu chính án thứ 13).',
      'Đúc kết định nghĩa kinh điển nhất mọi thời đại về nền Dân chủ: "Government of the people, by the people, for the people" (Chính phủ của dân, do dân, vì dân).',
    ],
    enduringLegacy:
      'Khắc trọn vẹn trên bức tường đá cẩm thạch Đài tưởng niệm Lincoln tại Washington, D.C. và truyền cảm hứng trực tiếp cho bài diễn văn "Tôi có một giấc mơ" của Martin Luther King Jr. đúng 100 năm sau (1963).',
  },
  {
    id: 'vietnam-declaration-of-independence-1945',
    title: 'Tuyên Ngôn Độc Lập Khai Sinh Nước Việt Nam Dân Chủ Cộng Hòa (02/09/1945)',
    originalTitleOrSubtitle: 'Tuyên ngôn Độc lập (Chủ tịch Hồ Chí Minh đọc tại Quảng trường Ba Đình, Hà Nội)',
    category: 'vietnam-sacred',
    dateDisplay: 'Chiều ngày 02/09/1945',
    yearNumeric: 1945,
    authorOrIssuer: 'Chủ tịch Hồ Chí Minh soạn thảo tại căn gác số 48 phố Hàng Ngang, Hà Nội',
    placeOfProclamation: 'Quảng trường Ba Đình, Thủ đô Hà Nội (trước 50 vạn đồng bào)',
    originalMediumAndArchive: 'Bản gốc và bản ghi âm giọng đọc của Chủ tịch Hồ Chí Minh lưu giữ tại Trung tâm Lưu trữ Quốc gia & Bảo tàng Hồ Chí Minh',
    countryIso: 'VNM',
    relatedWarId: 'first-indochina-dien-bien-phu',
    immortalExcerpts: [
      '"Hỡi đồng bào cả nước! Tất cả mọi người đều sinh ra có quyền bình đẳng... Suy rộng ra, câu ấy có ý nghĩa là: tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do!"',
      '"Một dân tộc đã gan góc chống ách nô lệ của Pháp hơn 80 năm nay, một dân tộc đã gan góc đứng về phe Đồng minh chống phát xít mấy năm nay, dân tộc đó phải được tự do! Dân tộc đó phải được độc lập!"',
      '"Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy!"',
    ],
    historicalBackground:
      'Sau thắng lợi vang dội của Tổng khởi nghĩa Cách mạng Tháng Tám trong vòng 15 ngày (08/1945) và sự kiện Vua Bảo Đại thoái vị (30/08/1945), trước âm mưu quay trở lại xâm lược của thực dân Pháp núp bóng quân Đồng minh, Chủ tịch Hồ Chí Minh thay mặt Chính phủ Lâm thời trịnh trọng tuyên bố trước quốc dân và thế giới sự ra đời của Nhà nước công nông dân chủ đầu tiên tại Đông Nam Á.',
    coreIdeasAndPhilosophy: [
      'Lập luận pháp lý sắc bén bậc thầy: trích dẫn chính hai bản Tuyên ngôn 1776 của Mỹ và 1789 của Pháp làm tiền đề không thể bác bỏ để khẳng định QUYỀN DÂN TỘC TỰ QUYẾT của Việt Nam.',
      'Bác bỏ hoàn toàn luận điệu "bảo hộ" của thực dân Pháp (chỉ rõ Pháp hai lần quỳ gối bán nước ta cho Nhật năm 1940 và 09/03/1945; nhân dân ta lấy lại đất nước từ tay phát xít Nhật chứ không phải từ tay Pháp!).',
    ],
    enduringLegacy:
      'Bản Tuyên ngôn Độc lập lần thứ ba mở ra kỷ nguyên Độc lập – Tự do – Chủ nghĩa xã hội của dân tộc Việt Nam và thổi bùng ngọn lửa giải phóng dân tộc khắp Á – Phi – Mỹ Latinh thế kỷ 20.',
  },
  {
    id: 'loi-keu-goi-toan-quoc-khang-chien-1946',
    title: 'Lời Kêu Gọi Toàn Quốc Kháng Chiến — Ý Chí "Thà Hy Sinh Tất Cả Chứ Nhất Định Không Chịu Mất Nước"',
    originalTitleOrSubtitle: 'Lời kêu gọi Toàn quốc Kháng chiến (Viết tại Làng Vạn Phúc, Hà Đông • 19/12/1946)',
    category: 'vietnam-sacred',
    dateDisplay: 'Đêm 19/12/1946 – Phát sóng sáng 20/12/1946 trên Đài Tiếng nói Việt Nam',
    yearNumeric: 1946,
    authorOrIssuer: 'Chủ tịch Hồ Chí Minh',
    placeOfProclamation: 'Ngôi nhà ông Nguyễn Văn Dương, Làng lụa Vạn Phúc (Hà Đông, Hà Nội)',
    originalMediumAndArchive: 'Bút tích viết tay của Chủ tịch Hồ Chí Minh — Bảo vật Quốc gia lưu giữ tại Bảo tàng Lịch sử Quốc gia Việt Nam',
    countryIso: 'VNM',
    relatedWarId: 'first-indochina-dien-bien-phu',
    immortalExcerpts: [
      '"Hỡi đồng bào toàn quốc! Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa!"',
      '"Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ! Hỡi đồng bào! Chúng ta phải đứng lên!"',
      '"Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc. Ai có súng dùng súng. Ai có gươm dùng gươm, không có gươm thì dùng cuốc, thuổng, gậy gộc. Ai cũng phải ra sức chống thực dân Pháp cứu nước!"',
    ],
    historicalBackground:
      'Suốt năm 1946 Việt Nam đã hết sức thiện chí hòa bình (ký Hiệp định Sơ bộ 06/03 và Tạm ước 14/09), nhưng ngày 18/12/1946 quân Pháp gửi tối hậu thư đòi tước vũ khí Công an và Tự vệ Thủ đô Hà Nội. Đúng 20 giờ tối 19/12/1946 pháo đài Láng nổ súng mở đầu Toàn quốc kháng chiến!',
    coreIdeasAndPhilosophy: [
      'Cương lĩnh cô đọng súc tích nhất của Học thuyết CHIẾN TRANH NHÂN DÂN VIỆT NAM hiện đại: toàn dân, toàn diện, trường kỳ, tự lực cánh sinh.',
      'Khẳng định khát vọng hòa bình chính nghĩa đi đôi với giới hạn đỏ tuyệt đối không thể nhân nhượng là Độc lập và Tự do.',
    ],
    enduringLegacy:
      'Hiệu triệu cả dân tộc bước vào 9 năm kháng chiến thần thánh kết thúc bằng chiến thắng "lừng lẫy năm châu, chấn động địa cầu" Điện Biên Phủ (07/05/1954).',
  },
  {
    id: 'universal-declaration-human-rights-1948',
    title: 'Tuyên Ngôn Quốc Tế Nhân Quyền Của Liên Hợp Quốc (1948) — Tiêu Chuẩn Chung Của Toàn Nhân Loại',
    originalTitleOrSubtitle: 'Universal Declaration of Human Rights (Nghị quyết 217A • 10/12/1948)',
    category: 'liberty-human-rights',
    dateDisplay: '10/12/1948 (Ngày Nhân quyền Quốc tế hằng năm)',
    yearNumeric: 1948,
    authorOrIssuer: 'Ủy ban Nhân quyền LHQ do Eleanor Roosevelt làm Chủ tịch (cùng René Cassin – Pháp, Trương Bành Xuân – Trung Quốc, Charles Malik – Liban, Hansa Mehta – Ấn Độ)',
    placeOfProclamation: 'Cung điện Chaillot (Palais de Chaillot), Paris, Pháp',
    originalMediumAndArchive: '30 điều khoản được dịch ra >550 ngôn ngữ — Kỷ lục Guinness văn kiện được dịch ra nhiều thứ tiếng nhất thế giới!',
    countryIso: 'FRA',
    relatedWarId: 'world-war-ii',
    immortalExcerpts: [
      '"Điều 1: Tất cả mọi người sinh ra đều được tự do và bình đẳng về nhân phẩm và quyền. Mọi con người đều được phú bẩm lý trí và lương tâm và cần phải đối xử với nhau trong tinh thần bác ái."',
      '"Điều 26: Ai cũng có quyền được học hành. Giáo dục phải được miễn phí, ít nhất là ở bậc tiểu học và giáo dục cơ bản..."',
    ],
    historicalBackground:
      'Từ nỗi kinh hoàng của nạn diệt chủng Holocaust và tội ác Thế chiến II, một ủy ban đa văn hóa gồm các học giả Đông – Tây (trong đó nữ đại biểu Ấn Độ Hansa Mehta chính là người đề xuất sửa cụm "All men are born free" thành "All human beings are born free" để khẳng định bình đẳng giới!) đã soạn thảo 30 điều chuẩn mực chung.',
    coreIdeasAndPhilosophy: [
      'Lần đầu tiên trong lịch sử kết hợp cả hai nhóm quyền: Quyền Dân sự – Chính trị (sống, tự do, không bị tra tấn hay nô dịch) VÀ Quyền Kinh tế – Xã hội – Văn hóa (việc làm, an sinh xã hội, nghỉ ngơi, giáo dục miễn phí).',
      'Khẳng định nhân phẩm con người là phổ quát cho mọi chủng tộc, giới tính, ngôn ngữ và quốc gia.',
    ],
    enduringLegacy:
      'Nền tảng của hơn 70 công ước nhân quyền quốc tế của Liên Hợp Quốc và hiến pháp của hầu hết các quốc gia hiện đại tính đến năm 2026.',
  },
  {
    id: 'cyrus-cylinder-539bc',
    title: 'Trụ Đất Sét Cyrus Đại Đế — Tuyên Ngôn Khoan Dung Tôn Giáo & Tự Do Cư Trú Cổ Đại',
    originalTitleOrSubtitle: 'Cyrus Cylinder (Chữ hình nêm Babylon • ~539 TCN)',
    category: 'law-constitutional',
    dateDisplay: '~539 TCN (Đế chế Ba Tư Achaemenid)',
    yearNumeric: -539,
    authorOrIssuer: 'Hoàng đế Cyrus II Đại Đế (Người sáng lập Đế chế Ba Tư Achaemenid)',
    placeOfProclamation: 'Thành cổ Babylon (Lưỡng Hà — Iraq ngày nay)',
    originalMediumAndArchive: 'Trụ đất sét nung dài 22,5 cm khắc chữ hình nêm Akkad, lưu giữ tại Bảo tàng Anh (British Museum, London)',
    countryIso: 'IRN',
    immortalExcerpts: [
      '"Ta đã trả lại các vị thần về đền thờ xưa của họ, tập hợp những dân tộc bị lưu đày trở về quê hương bản quán và phục hồi nơi ăn chốn ở cho họ trong hòa bình."',
    ],
    historicalBackground:
      'Sau khi tiến vào chinh phục thành Babylon gần như không đổ máu năm 539 TCN, Cyrus Đại Đế ban hành chiếu chỉ cho phép các sắc dân bị Đế chế Tân Babylon bắt đi lưu đày (bao gồm người Do Thái) được hồi hương, tự do tín ngưỡng và tái thiết đền thờ.',
    coreIdeasAndPhilosophy: [
      'Quản trị đế chế đa sắc tộc bằng chính sách khoan dung tôn giáo và tôn trọng phong tục bản địa thay vì cưỡng bức đồng hóa.',
      'Đặt tiền lệ sớm về quyền tự do tín ngưỡng và hồi hương trong lịch sử cổ đại.',
    ],
    enduringLegacy:
      'Bản sao của Trụ Cyrus được trưng bày tại trụ sở Liên Hợp Quốc (New York) như một trong những chứng tích cổ xưa nhất về tinh thần khoan dung và quản trị đa văn hóa.',
  },
  {
    id: 'corpus-juris-civilis-529',
    title: 'Bộ Luật Justinian (Corpus Juris Civilis) — Nền Móng Dân Luật Châu Âu & Hiện Đại',
    originalTitleOrSubtitle: 'Corpus Juris Civilis (529 – 534 SCN • Đế chế Đông La Mã / Byzantine)',
    category: 'law-constitutional',
    dateDisplay: '529 – 534 SCN',
    yearNumeric: 529,
    authorOrIssuer: 'Hoàng đế Justinian I & Đại pháp gia Tribonian cùng hội đồng luật học Constantinople',
    placeOfProclamation: 'Kinh đô Constantinople (Istanbul, Thổ Nhĩ Kỳ ngày nay)',
    originalMediumAndArchive: '4 tập pháp điển tiếng Latinh & Hy Lạp: Codex, Digesta (Pandectae), Institutiones và Novellae',
    countryIso: 'GRC',
    immortalExcerpts: [
      '"Công lý là ý chí bền bỉ và vĩnh hằng nhằm trao cho mỗi người phần quyền lợi xứng đáng thuộc về họ."',
      '"Mọi con người theo luật tự nhiên vốn sinh ra đều tự do."',
    ],
    historicalBackground:
      'Nhằm thống nhất hơn 1.000 năm sắc lệnh và án lệ chồng chéo của Đế chế La Mã, Hoàng đế Justinian I đã giao cho pháp gia Tribonian hệ thống hóa toàn bộ tinh hoa luật học La Mã thành một bộ pháp điển mạch lạc.',
    coreIdeasAndPhilosophy: [
      'Phân định rõ ràng Luật Công (Public Law) và Luật Tư (Private Law — hợp đồng, sở hữu, thừa kế).',
      'Xác lập nguyên tắc suy đoán vô tội và bình đẳng trước hợp đồng dân sự.',
    ],
    enduringLegacy:
      'Khi được tái phát hiện tại Đại học Bologna thế kỷ 11, Bộ luật Justinian trở thành xương sống của hệ thống Dân luật (Civil Law) tại Pháp (Bộ luật Napoleon), Đức, Nhật Bản, Việt Nam và phần lớn thế giới hiện đại.',
  },
  {
    id: 'quoc-trieu-hinh-luat-hong-duc-1483',
    title: 'Quốc Triều Hình Luật (Luật Hồng Đức) — Đỉnh Cao Pháp Điển Cổ Điển Việt Nam',
    originalTitleOrSubtitle: 'Quốc Triều Hình Luật (722 Điều • 6 Quyển • 13 Chương • Triều Lê Thánh Tông)',
    category: 'vietnam-sacred',
    dateDisplay: '1483 (Niên hiệu Hồng Đức năm thứ 14)',
    yearNumeric: 1483,
    authorOrIssuer: 'Hoàng đế Lê Thánh Tông & các đại thần triều Lê Sơ',
    placeOfProclamation: 'Kinh đô Đông Kinh (Thăng Long — Hà Nội)',
    originalMediumAndArchive: 'Văn bản Hán Nôm khắc in mộc bản, hiện lưu giữ tại Viện Nghiên cứu Hán Nôm (Hà Nội)',
    countryIso: 'VNM',
    immortalExcerpts: [
      '"Pháp luật là phép công của nhà nước, trẫm cùng các quan phải cùng nhau tuân giữ, không được lấy tình riêng mà làm sai lệch."',
      '"Con gái cũng được hưởng quyền thừa kế tài sản hương hỏa khi gia đình không có con trai; vợ có quyền sở hữu tài sản riêng và quyền ly hôn nếu chồng bỏ rơi."',
    ],
    historicalBackground:
      'Dưới thời trị vì thịnh trị nhất của triều Lê Sơ (1460–1497), Vua Lê Thánh Tông ban hành bộ Quốc Triều Hình Luật tổng hợp tinh hoa pháp trị Nho giáo kết hợp sâu sắc với tập quán nhân văn của người Việt.',
    coreIdeasAndPhilosophy: [
      'Đi trước thời đại nhiều thế kỷ về bảo vệ quyền tài sản, quyền thừa kế và quyền ly hôn của phụ nữ tại Á Đông.',
      'Quy định chặt chẽ tội tham nhũng của quan lại, bảo vệ đất đai công điền, đê điều và chủ quyền biên giới quốc gia.',
    ],
    enduringLegacy:
      'Được giới luật học quốc tế đánh giá là bộ luật tiến bộ và độc đáo bậc nhất khu vực Đông Á thời trung đại, còn ảnh hưởng sâu rộng tới tư duy lập pháp Việt Nam hiện đại.',
  },
  {
    id: 'us-constitution-1787',
    title: 'Hiến Pháp Hợp Chủng Quốc Hoa Kỳ — Mô Hình Tam Quyền Phân Lập Thành Văn',
    originalTitleOrSubtitle: 'Constitution of the United States (17/09/1787 • Kèm Tuyên ngôn Nhân quyền 1791)',
    category: 'law-constitutional',
    dateDisplay: '17/09/1787 (Hiệu lực 04/03/1789)',
    yearNumeric: 1787,
    authorOrIssuer: 'Hội nghị Lập hiến Philadelphia (James Madison, George Washington, Benjamin Franklin, Alexander Hamilton...)',
    placeOfProclamation: 'Independence Hall, Philadelphia, Pennsylvania, Hoa Kỳ',
    originalMediumAndArchive: '4 tờ giấy da bê viết tay, lưu giữ tại Cục Lưu trữ Quốc gia Hoa Kỳ (Washington, D.C.)',
    countryIso: 'USA',
    immortalExcerpts: [
      '"Chúng tôi, Nhân dân Hợp chúng quốc Hoa Kỳ, để xây dựng một Liên bang hoàn hảo hơn, thiết lập công lý, bảo đảm an ninh nội địa, phòng thủ chung và giữ gìn phúc lợi tự do cho chúng tôi và các thế hệ mai sau..."',
    ],
    historicalBackground:
      'Sau khi Các Điều khoản Liên bang (1781) tỏ ra quá yếu ớt trong điều hành kinh tế và quốc phòng, 55 đại biểu của 12 bang đã họp kín suốt mùa hè 1787 để thiết kế một nhà nước liên bang vừa mạnh mẽ vừa bị kiểm soát quyền lực chặt chẽ.',
    coreIdeasAndPhilosophy: [
      'Hiện thực hóa học thuyết Tam quyền phân lập (Lập pháp – Hành pháp – Tư pháp) kèm cơ chế kiềm chế và đối trọng (Checks and Balances).',
      'Thiết kế quy trình tu chính án linh hoạt, mở đường cho 10 Tu chính án đầu tiên (Bill of Rights) bảo vệ tự do ngôn luận, báo chí và xét xử công bằng.',
    ],
    enduringLegacy:
      'Là bản hiến pháp quốc gia thành văn có hiệu lực liên tục lâu đời nhất thế giới còn tồn tại đến năm 2026 và truyền cảm hứng cho làn sóng lập hiến toàn cầu.',
  },
  {
    id: 'chieu-can-vuong-1885',
    title: 'Chiếu Cần Vương — Lời Hịch Khởi Nghĩa Chống Thực Dân Pháp Cuối Thế Kỷ 19',
    originalTitleOrSubtitle: 'Chiếu Cần Vương (13/07/1885 • Tân Sở, Quảng Trị)',
    category: 'vietnam-sacred',
    dateDisplay: '13/07/1885 (Ngày 02 tháng 6 năm Ất Dậu)',
    yearNumeric: 1885,
    authorOrIssuer: 'Hoàng đế Hàm Nghi (Tôn Thất Thuyết & Nguyễn Văn Tường phụng thảo)',
    placeOfProclamation: 'Sơn phòng Tân Sở (Cam Lộ, Quảng Trị, Việt Nam)',
    originalMediumAndArchive: 'Bản chiếu Hán văn truyền rộng khắp các tỉnh Bắc Kỳ và Trung Kỳ năm 1885',
    countryIso: 'VNM',
    immortalExcerpts: [
      '"Từ xưa kế sách giữ nước không ngoài ba điều: đánh, giữ và hòa... Phàm người giàu bỏ của, kẻ mạnh bỏ sức, người có mưu lược hiến kế, cùng nhau đồng tâm hiệp lực giúp nước trong cơn nguy biến."',
    ],
    historicalBackground:
      'Sau cuộc phản công tại Kinh thành Huế thất bại đêm mùng 5/7/1885, Phụ chính đại thần Tôn Thất Thuyết đưa Vua Hàm Nghi ra chiến khu Tân Sở, ban hành Chiếu Cần Vương kêu gọi văn thân, sĩ phu và nhân dân cả nước đứng lên kháng chiến.',
    coreIdeasAndPhilosophy: [
      'Khẳng định khí phách bất khuất của một vị vua trẻ thà chịu gian khổ nơi rừng núi chứ không làm bù nhìn cho ngoại bang.',
      'Quy tụ toàn dân không phân biệt giàu nghèo, tầng lớp vào mặt trận yêu nước chung.',
    ],
    enduringLegacy:
      'Thổi bùng phong trào Cần Vương kéo dài hơn một thập kỷ với các cuộc khởi nghĩa lừng danh: Ba Đình, Bãi Sậy, Hùng Lĩnh và Hương Khê (Phan Đình Phùng), mở đường cho các phong trào giải phóng dân tộc thế kỷ 20.',
  },
  {
    id: 'atlantic-charter-1941',
    title: 'Hiến Chương Đại Tây Dương — Khung Trật Tự Hòa Bình & Quyền Dân Tộc Tự Quyết Hậu Thế Chiến II',
    originalTitleOrSubtitle: 'Atlantic Charter (14/08/1941 • Trên chiến hạm HMS Prince of Wales)',
    category: 'liberty-human-rights',
    dateDisplay: '14/08/1941',
    yearNumeric: 1941,
    authorOrIssuer: 'Tổng thống Hoa Kỳ Franklin D. Roosevelt & Thủ tướng Anh Winston Churchill',
    placeOfProclamation: 'Vịnh Placentia, Newfoundland (ngoài khơi Bắc Đại Tây Dương)',
    originalMediumAndArchive: 'Tuyên bố chung 8 điểm được 26 quốc gia Đồng minh phê chuẩn trong Tuyên bố Liên Hợp Quốc (01/01/1942)',
    countryIso: 'GBR',
    relatedWarId: 'world-war-ii',
    immortalExcerpts: [
      '"Tôn trọng quyền của mọi dân tộc được tự do lựa chọn hình thức chính thể mà họ muốn sống dưới đó; mong muốn thấy quyền chủ quyền và quyền tự trị được khôi phục cho những dân tộc đã bị tước đoạt bằng vũ lực."',
    ],
    historicalBackground:
      'Được ký kết bí mật ngay giữa lúc phát xít Đức đang càn quét châu Âu và trước khi Mỹ chính thức tham chiến, Hiến chương Đại Tây Dương vạch ra 8 nguyên tắc cho trật tự thế giới sau khi đánh bại chủ nghĩa phát xít.',
    coreIdeasAndPhilosophy: [
      'Không mưu cầu mở rộng lãnh thổ; mọi thay đổi lãnh thổ phải phù hợp với nguyện vọng tự do của người dân.',
      'Thúc đẩy tự do thương mại, hợp tác kinh tế toàn cầu, giải trừ quân bị và thành lập hệ thống an ninh tập thể quốc tế.',
    ],
    enduringLegacy:
      'Là tiền thân trực tiếp của Hiến chương Liên Hợp Quốc (1945) và trở thành cơ sở pháp lý – tinh thần mạnh mẽ thúc đẩy phong trào phi thực dân hóa khắp châu Á và châu Phi.',
  },
];

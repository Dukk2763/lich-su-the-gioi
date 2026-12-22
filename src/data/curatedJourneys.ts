export interface JourneyChapterStop {
  id: string;
  chapterOrder: number;
  periodDisplay: string;
  title: string;
  narrative: string;
  keyTakeaway: string;
  linkedCountryIso?: string;
  linkedWarId?: string;
  linkedModulePath?: string;
  linkedModuleLabel?: string;
}

export interface CuratedJourneyRecord {
  id: string;
  title: string;
  subtitle: string;
  themeBadge: string;
  accentHex: string;
  estimatedMinutes: number;
  overview: string;
  stops: JourneyChapterStop[];
}

export const CURATED_HISTORICAL_JOURNEYS: CuratedJourneyRecord[] = [
  {
    id: 'vietnam-4000-years-defending-nation',
    title: '4.000 Năm Dựng Nước, Giữ Nước & Văn Hiến Việt Nam',
    subtitle: 'Từ Trống đồng Đông Sơn, Thành ốc Cổ Loa đến Điện Biên Phủ, Đại thắng 1975 & Đổi Mới 2026',
    themeBadge: 'Chuyên đề Lịch sử Dân tộc Việt Nam',
    accentHex: '#ef4444',
    estimatedMinutes: 18,
    overview:
      'Lộ trình xuyên suốt 7 bước ngoặt sinh tử định hình bản lĩnh, nghệ thuật quân sự "lấy nhỏ thắng lớn" và nền văn hiến độc lập tự chủ của dân tộc Việt Nam.',
    stops: [
      {
        id: 'vn-j1',
        chapterOrder: 1,
        periodDisplay: '~700 – 179 TCN',
        title: 'Văn Minh Trống Đồng Đông Sơn, Thành Ốc Cổ Loa & Nỏ Liên Châu',
        narrative:
          'Từ nhà nước Văn Lang thời Hùng Vương đến khi An Dương Vương hợp nhất Âu Việt – Lạc Việt lập nước Âu Lạc (257 TCN), cư dân sông Hồng đã đúc trống đồng Ngọc Lũ tinh xảo, đắp ba vòng thành đất xoáy trôn ốc Cổ Loa và chế tạo Nỏ Liên Châu bắn hàng loạt mũi tên đồng ba cạnh.',
        keyTakeaway:
          'Đặt nền tảng bản sắc văn minh lúa nước bản địa vững chắc giúp người Việt không bị đồng hóa suốt 1.000 năm Bắc thuộc sau đó.',
        linkedCountryIso: 'VNM',
        linkedModulePath: '/vu-khi-chien-thuat/co-loa-repeating-crossbow',
        linkedModuleLabel: 'Xem hồ sơ Nỏ Liên Châu Cổ Loa',
      },
      {
        id: 'vn-j2',
        chapterOrder: 2,
        periodDisplay: 'Tháng 11/938',
        title: 'Ngô Quyền & Trận Thủy Chiến Cọc Ngầm Bạch Đằng Khai Mở Độc Lập',
        narrative:
          'Lợi dụng nhịp thủy triều lên xuống mạnh trên cửa sông Bạch Đằng, Ngô Quyền cho đóng bãi cọc gỗ lim bịt sắt ngầm dưới mặt nước, nhử hạm đội Nam Hán của Thái tử Lưu Hoằng Tháo vượt qua bãi cọc lúc triều lên rồi tổng phản công khi triều rút làm thuyền giặc vỡ tan.',
        keyTakeaway:
          'Chấm dứt vĩnh viễn hơn một thiên niên kỷ Bắc thuộc, mở ra kỷ nguyên quân chủ độc lập tự chủ và đồng tiền Thái Bình Hưng Bảo (970).',
        linkedCountryIso: 'VNM',
        linkedWarId: 'bach-dang-938',
      },
      {
        id: 'vn-j3',
        chapterOrder: 3,
        periodDisplay: '1010 – 1077',
        title: 'Chiếu Dời Đô Ra Thăng Long & Phòng Tuyến Như Nguyệt Vang Vọng Nam Quốc Sơn Hà',
        narrative:
          'Lý Thái Tổ dời đô về Đại La – Thăng Long (1010), Lý Thánh Tông đặt quốc hiệu Đại Việt (1054); năm 1075–1077 Thái úy Lý Thường Kiệt chủ động "Tiên phát chế nhân" phá kho lương Ung Châu rồi dựng phòng tuyến sông Như Nguyệt đọc bài thơ Thần đánh bại 10 vạn quân Tống.',
        keyTakeaway:
          'Kết hợp trọn vẹn giữa tầm nhìn kiến thiết kinh đô ngàn năm văn hiến với nghệ thuật phòng ngự – phản công chiến lược.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'song-dai-viet-war-1075',
        linkedModulePath: '/van-kien-lich-su/nam-quoc-son-ha-1077',
        linkedModuleLabel: 'Đọc & Nghe Nam Quốc Sơn Hà',
      },
      {
        id: 'vn-j4',
        chapterOrder: 4,
        periodDisplay: '1258 – 1288',
        title: 'Hào Khí Đông A Nhà Trần — Ba Lần Đánh Bại Đế Quốc Nguyên – Mông',
        narrative:
          'Dưới thể chế Thái Thượng Hoàng đoàn kết, Hội nghị Diên Hồng và tài thống soái của Quốc công Tiết chế Trần Hưng Đạo (tác giả Hịch Tướng Sĩ), quân dân Đại Việt thực hiện "Vườn không nhà trống" Thăng Long và tiêu diệt toàn bộ binh đoàn thuyền lương Ô Mã Nhi trên sông Bạch Đằng ngày 09/04/1288.',
        keyTakeaway:
          'Đại Việt chặn đứng làn sóng bành trướng xuống Đông Nam Á của đội quân kỵ binh từng chinh phục từ Á sang Âu.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'dai-viet-mongol-wars',
        linkedModulePath: '/pha-he-ke-vi/tran-dynasty-vietnam',
        linkedModuleLabel: 'Xem Cây Phả hệ Nhà Trần',
      },
      {
        id: 'vn-j5',
        chapterOrder: 5,
        periodDisplay: '1418 – 1428',
        title: 'Khởi Nghĩa Lam Sơn, Hội Thề Đông Quan & Bình Ngô Đại Cáo',
        narrative:
          'Từ 10 năm nếm mật nằm gai ở núi rừng Thanh Hóa, Bình Định Vương Lê Lợi và Nguyễn Trãi đại thắng Tốt Động – Chúc Động, chém Liễu Thăng ở Chi Lăng, rồi mở Hội thề Đông Quan cấp thuyền ngựa cho Vương Thông rút quân về nước trước khi tuyên đọc Bình Ngô Đại Cáo.',
        keyTakeaway:
          '"Đem đại nghĩa để thắng hung tàn, lấy chí nhân để thay cường bạo" — mở đường cho đỉnh cao pháp quyền Bộ luật Hồng Đức thời Lê Thánh Tông.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'lam-son-uprising',
        linkedModulePath: '/van-kien-lich-su/binh-ngo-dai-cao-1428',
        linkedModuleLabel: 'Đọc & Nghe Bình Ngô Đại Cáo',
      },
      {
        id: 'vn-j6',
        chapterOrder: 6,
        periodDisplay: 'Tết Kỷ Dậu 1789',
        title: 'Hành Quân Thần Tốc Của Hoàng Đế Quang Trung Đại Phá 29 Vạn Quân Thanh',
        narrative:
          'Chỉ trong 5 ngày Tết Kỷ Dậu (từ đêm 30 đến trưa mồng 5 Tết 1789), đại quân Tây Sơn với tượng binh gắn đại bác và ván gỗ quấn rơm ướt chắn hỏa công đã san phẳng đồn Ngọc Hồi – Đống Đa khiến Tổng đốc Tôn Sĩ Nghị phải cắt cầu phao chạy trốn.',
        keyTakeaway:
          'Đỉnh cao tốc độ cơ động chiến dịch của quân sử Việt Nam thế kỷ 18, bảo vệ vững chắc độc lập và bản sắc dân tộc.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'tay-son-qing-war',
      },
      {
        id: 'vn-j7',
        chapterOrder: 7,
        periodDisplay: '1945 – 1954 – 1975 – 12/2026',
        title: 'Tuyên Ngôn Ba Đình, Điện Biên Phủ, Đại Thắng Mùa Xuân 1975 & 40 Năm Đổi Mới',
        narrative:
          'Từ Tuyên ngôn Độc lập 02/09/1945 của Chủ tịch Hồ Chí Minh, chiến thắng Điện Biên Phủ 07/05/1954 – Hiệp định Genève, chiến thắng B-52 Hà Nội – Hiệp định Paris 1973 đến ngày toàn thắng thống nhất non sông 30/04/1975 và công cuộc Đổi Mới (1986–2026) đưa Việt Nam hội nhập sâu rộng toàn cầu.',
        keyTakeaway:
          'Khép lại hơn một thế kỷ kháng chiến chống thực dân – đế quốc để vươn lên thành quốc gia hòa bình, năng động có quy mô kinh tế nửa nghìn tỷ USD năm 2026.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'first-indochina-dien-bien-phu',
        linkedModulePath: '/kinh-te-tien-te/vietnam-doi-moi-economic-miracle',
        linkedModuleLabel: 'Xem Hồ sơ 40 năm Đổi Mới Kinh tế',
      },
    ],
  },

  {
    id: 'decisive-world-naval-battles',
    title: '7 Trận Thủy Chiến Định Đoạt Quyền Bá Chủ Biển Cả & Vận Mệnh Thế Giới',
    subtitle: 'Từ eo biển Salamis Hy Lạp, lửa Xích Bích, cọc Bạch Đằng đến tàu sân bay Midway',
    themeBadge: 'Chuyên đề Hải chiến & Địa Chiến lược Đại dương',
    accentHex: '#0ea5e9',
    estimatedMinutes: 15,
    overview:
      'Ai làm chủ các eo biển và đại dương sẽ nắm giữ huyết mạch thương mại và xoay chuyển cục diện lục địa — theo dấu sự tiến hóa từ thuyền chèo ba tầng Trireme tới hạm đội mẫu hạm hiện đại.',
    stops: [
      {
        id: 'nav-1',
        chapterOrder: 1,
        periodDisplay: '480 TCN',
        title: 'Hải Chiến Salamis — Thuyền Chèo Trireme Hy Lạp Cứu Nền Dân Chủ Phương Tây',
        narrative:
          'Đô đốc Athens Themistocles dùng mưu tin giả nhử đại hạm đội 800–1.200 tàu Ba Tư của Hoàng đế Xerxes I chui vào eo biển Salamis chật hẹp khiến đội hình Ba Tư rối loạn rồi dùng mũi đồng húc chìm hơn 200 chiến thuyền.',
        keyTakeaway:
          'Bảo toàn nền văn minh Hy Lạp cổ điển (triết học Socrates – Plato – Aristotle, kịch nghệ và dân chủ Athens) khỏi nguy cơ bị Ba Tư thôn tính.',
        linkedWarId: 'greco-persian-wars',
      },
      {
        id: 'nav-2',
        chapterOrder: 2,
        periodDisplay: 'Mùa đông 208 SCN',
        title: 'Đại Chiến Xích Bích — Ngọn Lửa Trường Giang Định Hình Cục Diện Tam Quốc',
        narrative:
          'Quân Tào Tháo hơn 20 vạn người miền Bắc xích các chiến thuyền lại trên sông Trường Giang để chống say sóng; liên quân Tôn – Lưu dưới sự chỉ huy của Chu Du, Hoàng Cái và Gia Cát Lượng nhân gió Đông Nam phóng thuyền hỏa công thiêu rụi toàn bộ thủy trại Tào.',
        keyTakeaway:
          'Chặn đứng Tào Tháo thống nhất phương Nam, xác lập thế chân vạc Ngụy – Thục – Ngô.',
        linkedWarId: 'three-kingdoms-war',
      },
      {
        id: 'nav-3',
        chapterOrder: 3,
        periodDisplay: '938 & 1288',
        title: 'Hai Đại Chiến Bạch Đằng — Đỉnh Cao Chiến Thuật Thủy Triều & Trận Địa Cọc Ngầm',
        narrative:
          'Dòng sông Bạch Đằng chứng kiến hai chiến thắng hủy diệt hạm đội ngoại xâm của Ngô Quyền (938 đánh Nam Hán) và Trần Quốc Tuấn – Trần Nhân Tông (1288 bắt sống Ô Mã Nhi của nhà Nguyên).',
        keyTakeaway:
          'Biến địa hình thủy văn cửa sông thành vũ khí chiến lược bách thắng của quân dân Đại Việt.',
        linkedWarId: 'dai-viet-mongol-wars',
      },
      {
        id: 'nav-4',
        chapterOrder: 4,
        periodDisplay: '1592 – 1598',
        title: 'Đô Đốc Lý Thuần Thần (Yi Sun-sin) & Tàu Con Rùa Bọc Sắt Tại Eo Biển Myeongnyang',
        narrative:
          'Trong Chiến tranh Nhâm Thìn chống quân Nhật của Toyotomi Hideyoshi, Đô đốc Triều Tiên Yi Sun-sin chỉ với 13 chiến thuyền Panokseon đã lợi dụng dòng xoáy hải lưu eo biển Myeongnyang đánh lui 133–330 tàu Nhật mà không mất một chiếc tàu nào!',
        keyTakeaway:
          'Cắt đứt hoàn toàn tuyến tiếp tế trên biển buộc quân viễn chinh Nhật Bản phải rút khỏi bán đảo Triều Tiên.',
        linkedWarId: 'imjin-war',
      },
      {
        id: 'nav-5',
        chapterOrder: 5,
        periodDisplay: '01/1785 & 10/1805',
        title: 'Rạch Gầm – Xoài Mút (Nguyễn Huệ) & Hải Chiến Trafalgar (Đô Đốc Nelson)',
        narrative:
          'Năm 1785 trên sông Tiền, Nguyễn Huệ khóa chặt hai đầu tiêu diệt gần hết 300 chiến thuyền Xiêm chỉ trong một buổi sáng. Hai mươi năm sau ở Mũi Trafalgar (21/10/1805), Đô đốc Anh Horatio Nelson xẻ đôi tuyến hạm đội Liên quân Pháp – Tây Ban Nha, dập tắt ý định đổ bộ sang Anh của Napoleon.',
        keyTakeaway:
          'Trafalgar xác lập quyền bá chủ đại dương tuyệt đối suốt 100 năm (Pax Britannica) cho Hải quân Hoàng gia Anh.',
        linkedWarId: 'napoleonic-wars',
      },
      {
        id: 'nav-6',
        chapterOrder: 6,
        periodDisplay: '27–28/05/1905',
        title: 'Hải Chiến Đối Mã (Tsushima) — Thiết Giáp Hạm Thép Nhật Bản Hủy Diệt Hạm Đội Baltic Nga',
        narrative:
          'Đô đốc Tōgō Heihachirō thực hiện cú cơ động "Cắt chữ T" hoàn hảo bằng hạm đội thiết giáp hạm hiện đại trang bị máy đo xa quang học và thuốc nổ Shimose, đánh chìm hoặc bắt giữ gần như toàn bộ Hạm đội Baltic Nga vừa đi vòng nửa vòng Trái Đất tới.',
        keyTakeaway:
          'Lần đầu tiên trong thời cận đại một quốc gia châu Á đánh bại hoàn toàn một cường quốc đế quốc châu Âu trên biển!',
        linkedWarId: 'russo-japanese-war',
      },
      {
        id: 'nav-7',
        chapterOrder: 7,
        periodDisplay: '12/1941 – 06/1942',
        title: 'Trân Châu Cảng & Hải Chiến Midway — Kỷ Nguyên Tàu Sân Bay Thay Thế Thiết Giáp Hạm',
        narrative:
          'Cuộc tập kích 6 tàu sân bay Nhật vào Trân Châu Cảng (07/12/1941) kéo Mỹ vào Thế chiến II; nhưng chỉ 6 tháng sau tại đảo Midway (04–07/06/1942), nhờ giải mã tình báo, các phi đội bổ nhào SBD Dauntless Mỹ đánh chìm cả 4 tàu sân bay chủ lực Nhật chỉ trong vài phút định mệnh!',
        keyTakeaway:
          'Hai hạm đội giao chiến ở khoảng cách hàng trăm km mà không hề nhìn thấy nhau bằng mắt thường — Tàu sân bay chính thức lên ngôi vua đại dương.',
        linkedWarId: 'pearl-harbor-pacific-opening',
      },
    ],
  },

  {
    id: 'rome-republic-to-empire-legacy',
    title: 'Sự Trỗi Dậy, Cực Thịnh & Sụp Đổ Của Nền Văn Minh La Mã',
    subtitle: 'Từ thành bang bên bờ sông Tiber qua quyết chiến Hannibal, Caesar, Pax Romana đến 1453',
    themeBadge: 'Chuyên đề Đế chế Cổ điển Phương Tây',
    accentHex: '#f59e0b',
    estimatedMinutes: 14,
    overview:
      'Làm thế nào một thành bang nhỏ ở miền Trung nước Ý xây dựng được cỗ máy quân đoàn Legion, hệ thống luật pháp, cầu cống bê tông và đế chế bao trọn Địa Trung Hải ("Biển Của Chúng Ta" — Mare Nostrum).',
    stops: [
      {
        id: 'rm-1',
        chapterOrder: 1,
        periodDisplay: '218 – 201 TCN',
        title: 'Thử Lửa Sinh Tử: Cộng Hòa La Mã Đối Đầu Thiên Tài Hannibal Barca',
        narrative:
          'Danh tướng Carthage Hannibal vượt dãy Alps phủ tuyết bằng voi chiến và bao vây tiêu diệt 70.000 quân La Mã tại trận Cannae (216 TCN). Nhưng La Mã kiên cường không đầu hàng, để rồi tướng trẻ Scipio Africanus mang quân đánh thẳng sang Bắc Phi hạ gục Hannibal tại trận Zama (202 TCN)!',
        keyTakeaway:
          'Chiến thắng Carthage biến La Mã thành bá chủ không đối thủ khắp Tây Địa Trung Hải.',
        linkedCountryIso: 'ITA',
        linkedWarId: 'second-punic-war',
      },
      {
        id: 'rm-2',
        chapterOrder: 2,
        periodDisplay: '58 – 44 TCN',
        title: 'Julius Caesar Chinh Phạt Xứ Gaul & Bước Qua Dòng Sông Rubicon',
        narrative:
          'Trong 8 năm Chiến tranh xứ Gaul, Julius Caesar xây dựng hai vòng lũy công thành kép dài 35 km tại Alesia (52 TCN) khuất phục thủ lĩnh Vercingetorix, sáp nhập toàn bộ lãnh thổ Pháp – Bỉ ngày nay trước khi vượt sông Rubicon (49 TCN) nắm quyền Độc tài suốt đời.',
        keyTakeaway:
          'Vụ ám sát Caesar tại Viện Nguyên lão (15/03/44 TCN) khép lại nền Cộng hòa và mở đường cho cháu nuôi Octavian lập nên Đế chế.',
        linkedCountryIso: 'ITA',
        linkedWarId: 'gallic-wars',
      },
      {
        id: 'rm-3',
        chapterOrder: 3,
        periodDisplay: '27 TCN – 180 SCN',
        title: 'Hoàng Đế Augustus, Đỉnh Cao Pax Romana & Kỳ Quan Colosseum – Pantheon',
        narrative:
          'Dưới thời Augustus tới "Ngũ Hiền Đế" (Trajan mở rộng cương vực cực đại 5 triệu km² năm 117 SCN, Hadrian, Marcus Aurelius), La Mã kiến thiết 80.000 km đường lát đá, cầu dẫn nước, Đấu trường Colosseum và mái vòm bê tông không cốt thép Pantheon.',
        keyTakeaway:
          'Hai thế kỷ Hòa bình La Mã (Pax Romana) định hình hệ thống Luật La Mã, chữ Latinh và kiến trúc đô thị châu Âu.',
        linkedCountryIso: 'ITA',
        linkedModulePath: '/atlas-de-che/roman-empire',
        linkedModuleLabel: 'Định vị Đế chế La Mã trên Atlas',
      },
      {
        id: 'rm-4',
        chapterOrder: 4,
        periodDisplay: '9 SCN',
        title: 'Rừng Teutoburg — Giới Hạn Phía Bắc Không Thể Vượt Qua Của Quân Đoàn Legion',
        narrative:
          'Thủ lĩnh người Đức Arminius phục kích xóa sổ trọn vẹn 3 Quân đoàn tinh nhuệ số XVII, XVIII, XIX của Thống đốc Varus trong rừng rậm Teutoburg khiến Hoàng đế Augustus đập đầu vào tường than khóc: "Varus, hãy trả lại các quân đoàn cho ta!".',
        keyTakeaway:
          'Ấn định sông Rhine làm biên giới vĩnh viễn ngăn cách thế giới Latinh và các dân tộc Germania.',
        linkedWarId: 'teutoburg-forest',
      },
      {
        id: 'rm-5',
        chapterOrder: 5,
        periodDisplay: '395 – 476 – 541 SCN',
        title: 'Phân Đôi Đông – Tây La Mã, Sụp Đổ Rome (476) & Đại Dịch Justinian (541)',
        narrative:
          'Tây La Mã sụp đổ năm 476 trước làn sóng di cư Germania; Đông La Mã (Byzantine) tại Constantinople rực rỡ dưới Hoàng đế Justinian I (Bộ Dân luật Corpus Juris Civilis & Thánh đường Hagia Sophia) nhưng bị Đại dịch Hạch năm 541 ngăn cản giấc mơ tái thống nhất.',
        keyTakeaway:
          'Đông La Mã tiếp tục bảo tồn tri thức Hy – La suốt thêm 1.000 năm sau khi Rome thất thủ.',
        linkedModulePath: '/dai-dich-khi-hau/plague-of-justinian-541',
        linkedModuleLabel: 'Xem Hồ sơ Đại dịch Justinian',
      },
      {
        id: 'rm-6',
        chapterOrder: 6,
        periodDisplay: '29/05/1453',
        title: 'Đại Bác Ottoman Phá Vỡ Thành Constantinople — Khép Lại Trung Cổ, Mở Kỷ Nguyên Đại Hàng Hải',
        narrative:
          'Sultan 21 tuổi Mehmed II dùng siêu đại bác đồng Orban bắn đá 600 kg và kéo 70 chiến thuyền vượt qua đồi đất vào vịnh Sừng Vàng hạ gục bức tường thành Theodosius bất khả xâm phạm suốt 1.000 năm.',
        keyTakeaway:
          'Các học giả Hy Lạp chạy sang Ý mang theo sách cổ kích hoạt Phục Hưng, còn việc Ottoman kiểm soát Đông Địa Trung Hải thúc đẩy Tây Âu tìm đường biển sang châu Á!',
        linkedCountryIso: 'TUR',
        linkedWarId: 'fall-of-constantinople',
      },
    ],
  },

  {
    id: 'stone-age-fire-to-generative-ai-2026',
    title: 'Từ Ngọn Lửa Thời Đồ Đá Đến Chip Bán Dẫn 2nm & Trí Tuệ Nhân Tạo 2026',
    subtitle: 'Hành trình 3,3 triệu năm bứt phá công nghệ, khoa học và năng suất của loài người',
    themeBadge: 'Chuyên đề Khoa học, Kinh tế & Văn minh Nhân loại',
    accentHex: '#10b981',
    estimatedMinutes: 14,
    overview:
      'Đi qua 6 cuộc cách mạng kỹ thuật cốt lõi đã đưa Homo sapiens từ những người thợ ghè đá ven hồ Turkana lên Mặt Trăng và kiến tạo siêu máy tính trí tuệ nhân tạo năm 2026.',
    stops: [
      {
        id: 'tech-1',
        chapterOrder: 1,
        periodDisplay: '3,3 Triệu – 10.000 TCN',
        title: 'Công Cụ Đá Lomekwi, Làm Chủ Ngọn Lửa & Cách Mạng Nông Nghiệp',
        narrative:
          'Từ mảnh tước đá sắc cắt thịt, thuần hóa ngọn lửa nấu chín thức ăn giúp thể tích não bộ tăng gấp ba, đến cuộc Cách mạng Đá Mới (~10.000 TCN) thuần hóa lúa mì ở Lưỡi liềm Màu mỡ và lúa nước sông Hồng – Trường Giang.',
        keyTakeaway:
          'Thặng dư lương thực giải phóng con người khỏi săn bắt du mục để xây dựng đô thị, nhà nước và giai tầng thợ thủ công.',
        linkedModulePath: '/thanh-tuu',
        linkedModuleLabel: 'Mở trang Thành Tựu Nhân Loại',
      },
      {
        id: 'tech-2',
        chapterOrder: 2,
        periodDisplay: '~3200 TCN – 105 SCN',
        title: 'Chữ Viết Lưỡng Hà, Bánh Xe, Luyện Sắt & Phát Minh Làm Giấy Thái Luân',
        narrative:
          'Chữ hình nêm Sumer và chữ tượng hình Ai Cập cho phép ký ức nhân loại vượt qua cái chết cá nhân; luyện sắt phổ cập công cụ sản xuất; năm 105 SCN Thái Luân thời Đông Hán hoàn thiện nghề làm giấy thay thế thẻ tre và da cừu đắt đỏ.',
        keyTakeaway:
          'Hạ tầng lưu trữ tri thức đầu tiên của văn minh thành văn.',
        linkedCountryIso: 'IRQ',
      },
      {
        id: 'tech-3',
        chapterOrder: 3,
        periodDisplay: '~1450 – 1687',
        title: 'Máy In Chữ Rời Gutenberg & Cuộc Cách Mạng Khoa Học Galileo – Newton',
        narrative:
          'Máy in hợp kim chì của Johannes Gutenberg (Mainz, ~1450) hạ giá thành sách xuống hàng chục lần, châm ngòi cho Phục Hưng, Cải cách 95 Luận đề và cuộc Cách mạng Khoa học thực nghiệm đạt đỉnh với Định luật Vạn vật Hấp dẫn của Isaac Newton (1687).',
        keyTakeaway:
          'Tri thức thoát khỏi độc quyền tu viện để trở thành tài sản chung được kiểm chứng bằng toán học và thí nghiệm.',
        linkedCountryIso: 'DEU',
        linkedModulePath: '/van-kien-lich-su/luther-95-theses-1517',
        linkedModuleLabel: 'Xem tác động Máy in qua 95 Luận đề',
      },
      {
        id: 'tech-4',
        chapterOrder: 4,
        periodDisplay: '1769 – 1903',
        title: 'Máy Hơi Nước James Watt, Điện Năng Faraday – Tesla & Chuyến Bay Anh Em Nhà Wright',
        narrative:
          'Than đá và hơi nước biến nước Anh thành công xưởng thế giới; tiếp nối bởi Cách mạng Công nghiệp lần thứ Hai với động cơ đốt trong, lưới điện xoay chiều, điện báo xuyên đại dương và máy bay có động cơ đầu tiên năm 1903.',
        keyTakeaway:
          'Thu hẹp khoảng cách vượt đại dương từ nhiều tháng buồm gió xuống vài ngày tàu hơi nước và vài giờ bay.',
        linkedCountryIso: 'GBR',
        linkedModulePath: '/kinh-te-tien-te/bank-of-england-industrial-revolution',
        linkedModuleLabel: 'Xem Tài chính & Cách mạng Công nghiệp',
      },
      {
        id: 'tech-5',
        chapterOrder: 5,
        periodDisplay: '1928 – 1969 – 1991',
        title: 'Kháng Sinh Penicillin, Bóng Bán Dẫn Transistor, Tàu Apollo 11 Lên Mặt Trăng & Internet',
        narrative:
          'Penicillin của Alexander Fleming nâng tuổi thọ trung bình nhân loại thêm hàng chục năm; Transistor tại Bell Labs (1947) mở đường cho máy tính dẫn đường đưa Neil Armstrong đặt chân lên Mặt Trăng (20/07/1969) và mạng ARPANET -> World Wide Web (1989–1991).',
        keyTakeaway:
          'Chuyển nền văn minh từ kỷ nguyên cơ khí – nguyên tử sang kỷ nguyên Thông tin số toàn cầu.',
        linkedCountryIso: 'USA',
      },
      {
        id: 'tech-6',
        chapterOrder: 6,
        periodDisplay: '2020 – 12/2026',
        title: 'Vắc-xin Sinh Học mRNA, Quang Khắc Chip 2nm & Kỷ Nguyên Trí Tuệ Nhân Tạo Tạo Sinh',
        narrative:
          'Thập niên 2020 chứng kiến vắc-xin mRNA chế tạo trong thời gian kỷ lục, kính viễn vọng không gian James Webb nhìn về buổi bình minh vũ trụ, chip bán dẫn 2 nanomet và các mô hình AI đa phương thức giải cấu trúc protein (AlphaFold — Nobel Hóa học 2024) và hỗ trợ nghiên cứu khoa học.',
        keyTakeaway:
          'Trí tuệ nhân tạo trở thành công cụ khuếch đại năng lực sáng tạo lớn nhất kể từ sau phát minh máy in Gutenberg.',
        linkedModulePath: '/kinh-te-tien-te/semiconductor-supply-chain-geoeconomics',
        linkedModuleLabel: 'Xem Địa kinh tế Bán dẫn & AI 2026',
      },
    ],
  },

  {
    id: 'outnumbered-tactical-masterpieces',
    title: '6 Kiệt Tác Chiến Thuật "Lấy Ít Địch Nhiều" Kinh Điển Nhất Quân Sử Nhân Loại',
    subtitle: 'Khi thiên tài địa hình, nghi binh và hỏa lực đánh gục ưu thế quân số áp đảo',
    themeBadge: 'Chuyên đề Nghệ thuật Chiến dịch & Chỉ huy',
    accentHex: '#a855f7',
    estimatedMinutes: 13,
    overview:
      'Phân tích 6 trận quyết chiến nơi bên yếu thế hơn về quân số đã biến địa hình, thời tiết và tâm lý đối phương thành cạm bẫy hủy diệt.',
    stops: [
      {
        id: 'tac-1',
        chapterOrder: 1,
        periodDisplay: '01/10/331 TCN',
        title: 'Gaugamela — Đòn Đột Kích Chéo Cánh "Búa Và Đe" Của Alexander Đại Đế',
        narrative:
          'Chỉ với 47.000 quân Macedonia đối đầu đại quân Ba Tư đông gấp 2–3 lần của Darius III trên đồng bằng rộng, Alexander kéo giãn cánh phải nhử kỵ binh Ba Tư tách khỏi trung tâm rồi lập tức quay ngựa lao thẳng như mũi dao vào khe hở trực diện chiến xa Darius III!',
        keyTakeaway:
          'Đánh sập tâm lý chỉ huy tối cao của đối phương để làm tan rã toàn bộ đạo quân khổng lồ.',
        linkedWarId: 'alexander-conquests',
      },
      {
        id: 'tac-2',
        chapterOrder: 2,
        periodDisplay: '02/08/216 TCN',
        title: 'Trận Cannae — Bẫy Bao Vây Kép Hình Trăng Khuyết Hoàn Hảo Của Hannibal',
        narrative:
          'Với 50.000 quân đối đầu 86.000 quân La Mã đông nhất lịch sử Cộng hòa, Hannibal cố tình bố trí trung tâm lồi mỏng yếu rồi rút lùi có kiểm soát thành hình trăng khuyết lõm, hút khối bộ binh La Mã lún sâu vào túi trước khi kỵ binh hai cánh vòng ra khóa chặt phía sau.',
        keyTakeaway:
          'Bài giảng mẫu mực suốt 2.200 năm tại mọi học viện quân sự thế giới về nghệ thuật bao vây tiêu diệt hoàn toàn.',
        linkedWarId: 'second-punic-war',
      },
      {
        id: 'tac-3',
        chapterOrder: 3,
        periodDisplay: '25/10/1415',
        title: 'Trận Agincourt — Cung Dài Longbow Nước Anh Trên Cánh Đồng Bùn Lầy',
        narrative:
          ' ~6.000–8.000 quân Anh kiệt sức của Vua Henry V (80% là cung thủ Longbow cắm cọc nhọn vát chéo) đứng giữa hai cánh rừng hẹp đón đánh 20.000–25.000 hiệp sĩ giáp thép Pháp lún sâu trong bùn đất cày vừa mưa ngập.',
        keyTakeaway:
          'Mưa tên xuyên giáp ở địa hình thắt cổ chai kết liễu thời kỳ thống trị của kỵ binh hiệp sĩ phong kiến châu Âu.',
        linkedWarId: 'hundred-years-war',
        linkedModulePath: '/vu-khi-chien-thuat/english-longbow-pike-square',
        linkedModuleLabel: 'Xem hồ sơ Cung dài Longbow',
      },
      {
        id: 'tac-4',
        chapterOrder: 4,
        periodDisplay: '07/11/1426',
        title: 'Tốt Động – Chúc Động — 6.000 Tinh Binh Lam Sơn Phá Tan 10 Vạn Quân Minh Vương Thông',
        narrative:
          'Các danh tướng Lam Sơn Đinh Lễ, Nguyễn Xí, Lý Triện chỉ với vài nghìn quân và 2 thớt voi chiến đã tương kế tựu kế bắn pháo hiệu giả nhử đại quân Vương Thông lọt vào cánh đồng lầy Tốt Động trong đêm mưa, tiêu diệt trên 5 vạn quân Minh!',
        keyTakeaway:
          'Chuyển hẳn cục diện Khởi nghĩa Lam Sơn từ thế phòng ngự sang vây hãm Đông Quan giành toàn thắng.',
        linkedWarId: 'lam-son-uprising',
      },
      {
        id: 'tac-5',
        chapterOrder: 5,
        periodDisplay: '02/12/1805',
        title: 'Austerlitz ("Trận Đánh Tam Hoàng") — Cú Lừa Cao Điểm Pratzen Của Napoleon',
        narrative:
          'Với 68.000 quân Pháp đối đầu 85.000 liên quân Nga – Áo của hai Hoàng đế, Napoleon cố ý rút bỏ cao điểm trung tâm Pratzen và làm yếu cánh phải để dụ liên quân lao xuống sườn, rồi tung Quân đoàn Soult ẩn dưới sương mù đánh thẳng lên chiếm cao điểm bổ đôi đội hình địch!',
        keyTakeaway:
          'Đánh sập Liên minh thứ Ba và giải thể Đế quốc La Mã Thần thánh nghìn năm tuổi.',
        linkedWarId: 'napoleonic-wars',
      },
      {
        id: 'tac-6',
        chapterOrder: 6,
        periodDisplay: '03/1896',
        title: 'Chiến Thắng Adwa (1896) — Ethiopia Bảo Vệ Độc Lập Giữa Cơn Bão Thực Dân Phân Chia Châu Phi',
        narrative:
          'Hoàng đế Menelik II và Hoàng hậu Taytu Betul đoàn kết toàn dân Ethiopia, trang bị pháo sơn cước và súng trường hiện đại kết hợp thông thuộc địa hình núi hiểm trở đánh bại hoàn toàn quân xâm lược Ý tại trận Adwa ngày 01/03/1896.',
        keyTakeaway:
          'Buộc châu Âu phải ký Hiệp ước Addis Ababa công nhận Ethiopia là quốc gia châu Phi độc lập có chủ quyền!',
        linkedCountryIso: 'ETH',
        linkedWarId: 'first-italo-ethiopian-adwa',
      },
    ],
  },

  {
    id: '20th-century-crucible-to-2026-multipolar',
    title: 'Khúc Quanh Thế Kỷ 20 & Sự Hình Thành Thế Giới Đa Cực Đương Đại (1914 – 12/2026)',
    subtitle: 'Hai Thế chiến, Chiến tranh Lạnh, Làn sóng Độc lập Dân tộc & Biến động Địa chính trị 2026',
    themeBadge: 'Chuyên đề Lịch sử Cận – Hiện đại & Đương đại',
    accentHex: '#38bdf8',
    estimatedMinutes: 15,
    overview:
      'Giải mã sợi dây nhân quả chặt chẽ nối liền phát súng Sarajevo năm 1914 với trật tự thế giới, công nghệ quốc phòng và bản đồ địa chính trị tháng 12/2026.',
    stops: [
      {
        id: 'm20-1',
        chapterOrder: 1,
        periodDisplay: '1914 – 1919',
        title: 'Thế Chiến I, Sự Sụp Đổ Của Bốn Đế Quốc & Hòa Ước Versailles',
        narrative:
          'Cuộc chiến hào công nghiệp hóa đầu tiên với súng máy, khí độc và xe tăng cướp đi ~20 triệu sinh mạng, xóa sổ 4 đế quốc (Đức, Áo – Hung, Nga Sa hoàng, Ottoman) nhưng điều khoản bồi thường khắc nghiệt tại Versailles (1919) lại gieo hạt giống cho Thế chiến II.',
        keyTakeaway:
          'Khép lại thế kỷ bá quyền châu Âu cổ điển và chứng kiến sự ra đời của Nhà nước Xô Viết cùng vai trò toàn cầu của Mỹ.',
        linkedWarId: 'world-war-i',
        linkedModulePath: '/hiep-uoc-lich-su/treaty-of-versailles-1919',
        linkedModuleLabel: 'Xem Hòa ước Versailles 1919',
      },
      {
        id: 'm20-2',
        chapterOrder: 2,
        periodDisplay: '1929 – 1939',
        title: 'Đại Suy Thoái Kinh Tế 1929 & Sự Trỗi Dậy Của Chủ Nghĩa Phát Xít – Quân Phiệt',
        narrative:
          'Cú sập Phố Wall 1929 kéo theo thất nghiệp 25–30% và chiến tranh thuế quan bảo hộ đã tạo mảnh đất cho Hitler nắm quyền tại Đức (1933) và phe quân phiệt Nhật Bản mở rộng xâm lược châu Á.',
        keyTakeaway:
          'Chứng minh mối liên hệ sống còn giữa ổn định kinh tế vĩ mô quốc tế với an ninh – hòa bình thế giới.',
        linkedModulePath: '/kinh-te-tien-te/great-depression-1929',
        linkedModuleLabel: 'Xem Đại Suy Thoái 1929',
      },
      {
        id: 'm20-3',
        chapterOrder: 3,
        periodDisplay: '1939 – 1945',
        title: 'Thế Chiến II — Từ Stalingrad, Midway, Normandy Đến Kỷ Nguyên Vũ Khí Hạt Nhân',
        narrative:
          'Cuộc xung đột lớn nhất lịch sử nhân loại (>100 triệu quân huy động, 75–85 triệu người chết) đạt bước ngoặt tại Stalingrad – Kursk ở mặt trận Xô – Đức, Midway ở Thái Bình Dương và đổ bộ Normandy (06/06/1944), kết thúc trong bóng mây nấm nguyên tử tháng 08/1945.',
        keyTakeaway:
          'Khai sinh Liên Hợp Quốc (1945), hệ thống tiền tệ Bretton Woods và trật tự hai siêu cường Mỹ – Xô.',
        linkedWarId: 'world-war-ii',
      },
      {
        id: 'm20-4',
        chapterOrder: 4,
        periodDisplay: '1945 – 1975',
        title: 'Bão Táp Giải Trừ Thực Dân Á – Phi & Thắng Lợi Lịch Sử Của Việt Nam',
        narrative:
          'Hơn 100 quốc gia Á – Phi giành độc lập khỏi chủ nghĩa thực dân cũ và mới; trong đó hai cuộc kháng chiến của nhân dân Việt Nam (Điện Biên Phủ 1954 và Đại thắng Mùa Xuân 30/04/1975) trở thành tâm điểm thời đại của phong trào giải phóng dân tộc thế giới.',
        keyTakeaway:
          'Biến cộng đồng quốc tế từ 51 nước năm 1945 lên gần 200 quốc gia có chủ quyền.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'vietnam-war',
      },
      {
        id: 'm20-5',
        chapterOrder: 5,
        periodDisplay: '1989 – 2008',
        title: 'Kết Thúc Chiến Tranh Lạnh, Toàn Cầu Hóa Internet & Sự Trỗi Dậy Của Châu Á',
        narrative:
          'Bức tường Berlin sụp đổ (1989) và Liên Xô giải thể (12/1991) khép lại Chiến tranh Lạnh; Liên minh Châu Âu EU và Cộng đồng ASEAN mở rộng, Trung Quốc – Ấn Độ – Việt Nam bứt phá kinh tế giữa làn sóng Toàn cầu hóa và Internet.',
        keyTakeaway:
          'Trọng tâm tăng trưởng sản xuất công nghiệp thế giới dịch chuyển mạnh mẽ trở lại khu vực Châu Á – Thái Bình Dương.',
        linkedModulePath: '/hiep-uoc-lich-su/asean-maastricht-integration',
        linkedModuleLabel: 'Xem Liên kết ASEAN & EU',
      },
      {
        id: 'm20-6',
        chapterOrder: 6,
        periodDisplay: '2022 – 12/2026',
        title: 'Cục Diện Đa Cực, Chiến Tranh Công Nghệ Cao (UAV – Siêu Vượt Âm – AI) & Thách Thức Toàn Cầu 2026',
        narrative:
          'Thế giới bước vào giữa thập niên 2020 với các cuộc xung đột cường độ cao tại Đông Âu (Nga – Ukraine), Trung Đông, Nam Á – Châu Phi chứng kiến tác chiến Drone FPV, tên lửa siêu vượt âm và AI chiến trường, song hành cùng cuộc đua bán dẫn, biến đổi khí hậu và Công ước Hà Nội của LHQ.',
        keyTakeaway:
          'Hiểu sâu lịch sử từ Thời Đồ Đá đến 12/2026 chính là chìa khóa để nhận diện quy luật hòa bình, công nghệ và vị thế quốc gia trong tương lai.',
        linkedWarId: 'russia-ukraine-war',
        linkedModulePath: '/vu-khi-chien-thuat/hypersonic-drone-ai-warfare-2026',
        linkedModuleLabel: 'Xem Học thuyết Tác chiến Drone – AI 2026',
      },
    ],
  },
  {
    id: 'silk-road-to-maritime-empires',
    title: 'Từ Con Đường Tơ Lụa Đến Kỷ Nguyên Đại Hàng Hải & Toàn Cầu Hóa Biển',
    subtitle: 'Trương Khiên khai thông Tây Vực, hạm đội Trịnh Hòa, Vasco da Gama & mạng lưới kênh đào Suez – Panama',
    themeBadge: 'Giao thương & Đế chế Hàng hải',
    accentHex: '#0ea5e9',
    estimatedMinutes: 14,
    overview:
      'Hành trình 5 chặng theo dấu các đoàn lạc đà và những cánh buồm vượt đại dương đã nối liền Á – Âu – Phi – Mỹ thành một nền kinh tế toàn cầu duy nhất.',
    stops: [
      {
        id: 'silk-1',
        chapterOrder: 1,
        periodDisplay: '138 TCN – TK 13',
        title: 'Con Đường Tơ Lụa: Cầu Nối Giữa Trường An, Samarkand & La Mã',
        narrative:
          'Từ sứ mệnh đi sứ Tây Vực của Trương Khiên thời Hán Vũ Đế, mạng lưới thương lộ dài hơn 6.400 km không chỉ vận chuyển tơ lụa, trà, gốm sứ mà còn lan tỏa kỹ thuật làm giấy, thuốc súng, Phật giáo và thiên văn học khắp lục địa Á – Âu.',
        keyTakeaway:
          'Giao thương hòa bình là động cơ trao đổi tri thức và công nghệ mạnh mẽ nhất thời cổ – trung đại.',
        linkedCountryIso: 'CHN',
        linkedModulePath: '/giao-thuong-tham-hiem',
        linkedModuleLabel: 'Xem Bản đồ Tuyến Giao thương',
      },
      {
        id: 'silk-2',
        chapterOrder: 2,
        periodDisplay: '1405 – 1433',
        title: 'Bảy Chuyến Hải Trình Khổng Lồ Của Đô Đốc Trịnh Hòa Trên Ấn Độ Dương',
        narrative:
          'Dưới triều Minh Thành Tổ, hạm đội Bảo thuyền của Trịnh Hòa gồm hàng trăm chiến thuyền khổng lồ với gần 28.000 thủy thủ đã dong buồm qua Biển Đông, Malacca, Ấn Độ, Ba Tư đến tận bờ Đông châu Phi trước châu Âu hơn nửa thế kỷ.',
        keyTakeaway:
          'Cho thấy trình độ đóng tàu và hàng hải đỉnh cao của phương Đông đầu thế kỷ 15 trước khi nhà Minh chuyển sang chính sách Hải cấm.',
        linkedCountryIso: 'CHN',
      },
      {
        id: 'silk-3',
        chapterOrder: 3,
        periodDisplay: '1492 – 1522',
        title: 'Columbus, Vasco da Gama & Chuyến Đi Vòng Quanh Trái Đất Đầu Tiên Của Magellan – Elcano',
        narrative:
          'Những chuyến hải trình vượt Đại Tây Dương (1492), vòng qua Mũi Hảo Vọng tới Ấn Độ (1498) và hoàn tất vòng quanh địa cầu (1519–1522) đã mở ra cuộc Trao đổi Columbia và kỷ nguyên kinh tế đại dương.',
        keyTakeaway:
          'Trọng tâm quyền lực kinh tế thế giới chuyển từ các thương lộ lục địa sang các đế chế kiểm soát đại dương.',
        linkedCountryIso: 'PRT',
        linkedModulePath: '/hiep-uoc-lich-su/treaty-of-tordesillas-1494',
        linkedModuleLabel: 'Xem Hiệp ước Tordesillas 1494',
      },
      {
        id: 'silk-4',
        chapterOrder: 4,
        periodDisplay: '1602 – 1869',
        title: 'Công Ty Đông Ấn Hà Lan (VOC), Sàn Chứng Khoán Đầu Tiên & Kênh Đào Suez',
        narrative:
          'Sự ra đời của công ty cổ phần đại chúng đầu tiên VOC (1602) tại Amsterdam và việc khánh thành Kênh đào Suez (1869) đã chuẩn hóa tài chính hàng hải và rút ngắn hàng nghìn cây số hải trình Âu – Á.',
        keyTakeaway:
          'Sự kết hợp giữa thể chế tài chính hiện đại và hạ tầng hàng hải tạo nên bước nhảy vọt về quy mô thương mại toàn cầu.',
        linkedCountryIso: 'NLD',
        linkedModulePath: '/kinh-te-tien-te/suez-panama-canals-global-trade',
        linkedModuleLabel: 'Xem Kênh đào Suez & Panama',
      },
      {
        id: 'silk-5',
        chapterOrder: 5,
        periodDisplay: '1956 – 12/2026',
        title: 'Cách Mạng Container & Chuỗi Cung Ứng Biển Toàn Cầu Thế Kỷ 21',
        narrative:
          'Chiếc thùng container tiêu chuẩn của Malcolm McLean (1956) giảm hơn 90% chi phí bốc dỡ cảng biển, biến các cảng Singapore, Thượng Hải, Rotterdam và Cái Mép – Thị Vải (Việt Nam) thành mắt xích sống còn của kinh tế thế giới 2026.',
        keyTakeaway:
          'Chuẩn hóa logistics là cuộc cách mạng thầm lặng đứng sau toàn cầu hóa hiện đại.',
        linkedCountryIso: 'SGP',
      },
    ],
  },
  {
    id: 'great-revolutions-and-constitutional-birth',
    title: 'Hành Trình Pháp Quyền: Từ Luật Hammurabi, Luật Hồng Đức Đến Nhân Quyền Hiện Đại',
    subtitle: 'Cách nhân loại từng bước giới hạn quyền lực tuyệt đối để xây dựng nhà nước pháp quyền & hiến pháp',
    themeBadge: 'Pháp điển, Hiến pháp & Nhân quyền',
    accentHex: '#d97706',
    estimatedMinutes: 14,
    overview:
      'Lộ trình 5 chặng khám phá sự tiến hóa của tư tưởng công lý, luật thành văn và quyền con người qua 3.700 năm lịch sử Đông – Tây.',
    stops: [
      {
        id: 'law-1',
        chapterOrder: 1,
        periodDisplay: '~1750 TCN – 534 SCN',
        title: 'Từ Trụ Đá Hammurabi Babylon Đến Bộ Luật Justinian La Mã',
        narrative:
          'Hammurabi khắc công khai 282 điều luật trên đá để mọi người dân đều biết quyền và nghĩa vụ; 2.200 năm sau, Bộ luật Justinian hệ thống hóa tinh hoa Dân luật La Mã thành nền móng pháp lý cho cả châu Âu.',
        keyTakeaway:
          'Pháp luật công khai, minh bạch là bước tiến đầu tiên đưa xã hội thoát khỏi sự tùy tiện của quyền lực cá nhân.',
        linkedModulePath: '/van-kien-lich-su/corpus-juris-civilis-529',
        linkedModuleLabel: 'Xem Bộ Luật Justinian (529)',
      },
      {
        id: 'law-2',
        chapterOrder: 2,
        periodDisplay: '1215 & 1483',
        title: 'Đại Hiến Chương Magna Carta (Anh) & Quốc Triều Hình Luật Hồng Đức (Đại Việt)',
        narrative:
          'Nếu Magna Carta (1215) lần đầu đặt nhà vua Anh dưới pháp luật thì tại phương Đông năm 1483, Quốc Triều Hình Luật thời Lê Thánh Tông đã bảo vệ quyền tài sản, quyền thừa kế của phụ nữ và trừng trị nghiêm quan lại tham nhũng.',
        keyTakeaway:
          'Cả phương Tây lẫn phương Đông đều sớm phát triển những thiết chế pháp trị nhân văn tiến bộ vượt thời đại.',
        linkedCountryIso: 'VNM',
        linkedModulePath: '/van-kien-lich-su/quoc-trieu-hinh-luat-hong-duc-1483',
        linkedModuleLabel: 'Xem Quốc Triều Hình Luật Hồng Đức',
      },
      {
        id: 'law-3',
        chapterOrder: 3,
        periodDisplay: '1776 – 1789',
        title: 'Hiến Pháp Hoa Kỳ (1787) & Tuyên Ngôn Nhân Quyền – Dân Quyền Pháp (1789)',
        narrative:
          'Hai cuộc cách mạng bên bờ Đại Tây Dương hiện thực hóa tư tưởng Khai sáng: quyền lực nhà nước xuất phát từ nhân dân, được phân chia làm 3 nhánh độc lập và ràng buộc bởi các quyền tự do cơ bản.',
        keyTakeaway:
          'Khai sinh mô hình nhà nước lập hiến hiện đại và nguyên tắc chủ quyền thuộc về nhân dân.',
        linkedCountryIso: 'USA',
        linkedModulePath: '/van-kien-lich-su/us-constitution-1787',
        linkedModuleLabel: 'Xem Hiến Pháp Hoa Kỳ 1787',
      },
      {
        id: 'law-4',
        chapterOrder: 4,
        periodDisplay: '1945 – 1948',
        title: 'Tuyên Ngôn Độc Lập Việt Nam (1945) & Tuyên Ngôn Quốc Tế Nhân Quyền LHQ (1948)',
        narrative:
          'Từ Quảng trường Ba Đình lịch sử ngày 02/09/1945 đến Cung điện Chaillot (Paris, 1948), quyền bình đẳng của con người được nâng tầm thành quyền tự quyết của mọi dân tộc trên toàn cầu.',
        keyTakeaway:
          'Mở ra làn sóng giải phóng thuộc địa và xác lập chuẩn mực nhân quyền phổ quát cho thế giới hiện đại.',
        linkedCountryIso: 'VNM',
        linkedModulePath: '/van-kien-lich-su/vietnam-declaration-of-independence-1945',
        linkedModuleLabel: 'Xem Tuyên ngôn Độc lập 1945',
      },
    ],
  },
  {
    id: 'east-asian-dynasties-rise-and-fall',
    title: 'Hưng Thịnh & Suy Vong Của Các Đại Triều Đại Đông Á',
    subtitle: 'Tần – Hán – Đường – Tống – Minh – Thanh, Lý – Trần – Lê Đại Việt & Mạc Phủ Nhật Bản',
    themeBadge: 'Vương triều & Văn minh Đông Á',
    accentHex: '#a855f7',
    estimatedMinutes: 15,
    overview:
      'Hành trình 4 chặng nhìn xuyên qua vòng tuần hoàn trị – loạn, cải cách khoa cử, giao lưu văn hóa và sức bật tự chủ của vòng văn minh Đông Á suốt 2.200 năm.',
    stops: [
      {
        id: 'ea-1',
        chapterOrder: 1,
        periodDisplay: '221 TCN – 220 SCN',
        title: 'Tần Thủy Hoàng Thống Nhất & Đế Chế Hán Định Hình Thể Chế Đông Á',
        narrative:
          'Nhà Tần thống nhất chữ viết, đo lường và hệ thống quận huyện; Nhà Hán phát triển khoa học (giấy Thái Luân, địa chấn kế Trương Hành), mở Con đường Tơ lụa và đưa Nho giáo trở thành hệ tư tưởng quản trị trung tâm.',
        keyTakeaway:
          'Đặt khuôn mẫu hành chính và văn hóa cho khu vực Đông Á suốt hai thiên niên kỷ.',
        linkedCountryIso: 'CHN',
        linkedModulePath: '/pha-he-ke-vi',
        linkedModuleLabel: 'Xem Phả hệ Vương triều Đông Á',
      },
      {
        id: 'ea-2',
        chapterOrder: 2,
        periodDisplay: '618 – 1279',
        title: 'Thịnh Đường, Bùng Nổ Khoa Học Nhà Tống & Hoàng Kim Lý – Trần Đại Việt',
        narrative:
          'Cùng thời với Trường An phồn hoa nhà Đường và cuộc cách mạng tiền giấy – in chữ rời – la bàn nhà Tống, Đại Việt dưới triều Lý – Trần dựng Quốc Tử Giám (1076), định đô Thăng Long và ba lần đánh tan đế quốc Nguyên Mông.',
        keyTakeaway:
          'Giai đoạn đỉnh cao rực rỡ nhất về kinh tế, khoa học và quân sự của các nền văn minh Đông Á trung đại.',
        linkedCountryIso: 'VNM',
        linkedWarId: 'dai-viet-mongol-wars',
      },
      {
        id: 'ea-3',
        chapterOrder: 3,
        periodDisplay: '1603 – 1868',
        title: 'Mạc Phủ Tokugawa, Hòa Bình Edo & Cuộc Duy Tân Minh Trị Của Nhật Bản',
        narrative:
          'Sau hơn 260 năm hòa bình nội trị và phát triển giáo dục – đô thị thời Edo, Nhật Bản chủ động tiến hành cuộc Duy tân Minh Trị (1868), trở thành quốc gia châu Á đầu tiên công nghiệp hóa thành công.',
        keyTakeaway:
          'Cải cách thể chế kịp thời và đầu tư giáo dục là yếu tố quyết định vận mệnh quốc gia trước làn sóng phương Tây thế kỷ 19.',
        linkedCountryIso: 'JPN',
      },
      {
        id: 'ea-4',
        chapterOrder: 4,
        periodDisplay: '1950 – 12/2026',
        title: 'Kỳ Tích Kinh Tế Đông Á & Động Lực Tăng Trưởng Thế Kỷ 21',
        narrative:
          'Từ "Kỳ tích sông Hàn" Hàn Quốc, sự trỗi dậy thần kỳ của Nhật Bản, công cuộc Cải cách Mở cửa Trung Quốc (1978) đến Đổi Mới Việt Nam (1986), Đông Á – Đông Nam Á vươn lên thành trung tâm sản xuất và công nghệ bán dẫn hàng đầu thế giới năm 2026.',
        keyTakeaway:
          'Từ vùng đất từng chịu nhiều chiến tranh, Đông Á trở thành đầu tàu kinh tế năng động nhất toàn cầu.',
        linkedCountryIso: 'KOR',
        linkedModulePath: '/kinh-te-tien-te/china-reform-wto-1978-2001',
        linkedModuleLabel: 'Xem Lịch sử Kinh tế Đông Á',
      },
    ],
  },
  {
    id: 'pandemics-climate-and-human-resilience',
    title: 'Nhân Loại Trước Đại Dịch, Biến Đổi Khí Hậu & Cuộc Cách Mạng Y Học',
    subtitle: 'Từ Mùa đông núi lửa 536, Cái Chết Đen 1346 đến chiến thắng Đậu mùa 1980 & vắc-xin mRNA 2020–2026',
    themeBadge: 'Y học, Sinh thái & Sinh tồn',
    accentHex: '#10b981',
    estimatedMinutes: 13,
    overview:
      'Hành trình 4 chặng nhìn lại những cú sốc sinh học – khí hậu từng làm đổi dòng lịch sử và cách khoa học y tế hiện đại giải cứu hàng trăm triệu sinh mạng.',
    stops: [
      {
        id: 'med-1',
        chapterOrder: 1,
        periodDisplay: '536 – 549 SCN',
        title: 'Năm 536 Tăm Tối & Đại Dịch Justinian Làm Đảo Lộn Thế Giới Hậu Cổ Đại',
        narrative:
          'Chuỗi phun trào núi lửa che mờ mặt trời suốt 18 tháng gây mất mùa toàn Bắc Bán cầu, mở đường cho đại dịch hạch Justinian (541) làm suy kiệt Đế chế Đông La Mã và thay đổi cán cân quyền lực Địa Trung Hải.',
        keyTakeaway:
          'Biến đổi khí hậu đột ngột và dịch bệnh thường cộng hưởng, tạo ra những bước ngoặt lịch sử sâu sắc.',
        linkedModulePath: '/dai-dich-khi-hau/volcanic-winter-536ad',
        linkedModuleLabel: 'Xem Hồ sơ Năm 536 Tăm Tối',
      },
      {
        id: 'med-2',
        chapterOrder: 2,
        periodDisplay: '1346 – 1353',
        title: 'Cái Chết Đen & Sự Ra Đời Của Khái Niệm Cách Ly (Quarantine)',
        narrative:
          'Dịch hạch Yersinia pestis cướp đi 30–50% dân số châu Âu, làm lung lay trật tự nông nô phong kiến nhưng cũng thúc đẩy Venice thiết lập quy tắc cách ly tàu biển 40 ngày ("quaranta giorni") — nguồn gốc từ "Quarantine" ngày nay.',
        keyTakeaway:
          'Thiếu hụt lao động sau đại dịch thúc đẩy tăng tiền công, cải tiến kỹ thuật và mở màn thời Phục Hưng.',
        linkedModulePath: '/dai-dich-khi-hau/black-death-1346',
        linkedModuleLabel: 'Xem Hồ sơ Cái Chết Đen 1346',
      },
      {
        id: 'med-3',
        chapterOrder: 3,
        periodDisplay: '1796 – 1980',
        title: 'Từ Vắc-xin Edward Jenner, Kháng Sinh Penicillin Đến Thanh Toán Bệnh Đậu Mùa',
        narrative:
          'Trong chưa đầy hai thế kỷ, khoa học y học lần lượt chinh phục lý thuyết vi trùng (Pasteur, Koch), kháng sinh Penicillin (Fleming, 1928) và chiến dịch tiêm chủng toàn cầu xóa sổ hoàn toàn bệnh Đậu mùa năm 1980.',
        keyTakeaway:
          'Tuổi thọ trung bình loài người tăng hơn gấp đôi từ ~32 tuổi (thế kỷ 18) lên trên 73 tuổi trong thế kỷ 21.',
        linkedModulePath: '/dai-dich-khi-hau/smallpox-eradication-1980',
        linkedModuleLabel: 'Xem Kỳ tích Thanh toán Đậu mùa 1980',
      },
      {
        id: 'med-4',
        chapterOrder: 4,
        periodDisplay: '2020 – 12/2026',
        title: 'Công Nghệ mRNA, Y Tế Số & Ứng Phó Khí Hậu +1,5°C',
        narrative:
          'Đại dịch COVID-19 đánh dấu kỷ lục lịch sử khi vắc-xin mRNA ra đời chỉ sau 11 tháng; bước sang 2024–2026, nhân loại kết hợp AI thiết kế protein (AlphaFold) với năng lượng tái tạo để ứng phó kỷ nguyên khí hậu cực đoan.',
        keyTakeaway:
          'Tri thức khoa học mở và hợp tác quốc tế là lá chắn bền vững nhất của nhân loại trước các cú sốc toàn cầu.',
        linkedModulePath: '/dai-dich-khi-hau/covid19-and-climate-records-2026',
        linkedModuleLabel: 'Xem Hồ sơ COVID-19 & Khí hậu 2026',
      },
    ],
  },
];

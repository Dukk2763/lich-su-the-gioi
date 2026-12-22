export type EspionageCategory =
  | 'vietnam-stratagems'
  | 'classical-stratagems'
  | 'cryptography-signals'
  | 'deception-cold-war';

export interface EspionageDossier {
  id: string;
  title: string;
  codenameOrStratagem: string;
  category: EspionageCategory;
  periodDisplay: string;
  year: number;
  countryIso: string;
  keyFigures: string[];
  historicalContext: string;
  mechanismAndExecution: string;
  decisiveImpact: string;
  militaryLesson: string;
  relatedWarIds: string[];
}

export const ESPIONAGE_CATEGORY_META: Record<
  EspionageCategory,
  { label: string; badgeClass: string; subtitle: string }
> = {
  'vietnam-stratagems': {
    label: 'Mưu Lược, Nghi Binh & Tình Báo Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    subtitle: 'Từ cọc ngầm thủy triều Bạch Đằng, tâm công Nguyễn Trãi đến tình báo chiến lược TK 20',
  },
  'classical-stratagems': {
    label: 'Mưu Kế & Phản Gián Cổ – Trung Đại',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    subtitle: 'Ngựa gỗ Troy, bức thư giả Salamis, Câu Tiễn phục quốc, Liên hoàn kế Xích Bích & trinh sát Mông Cổ',
  },
  'cryptography-signals': {
    label: 'Mật Mã Học & Phá Mã Tín Hiệu',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
    subtitle: 'Mật mã Caesar, bức điện Zimmermann, Alan Turing phá máy Enigma, mật mã JN-25 Midway & Navajo',
  },
  'deception-cold-war': {
    label: 'Nghi Binh Chiến Lược & Điệp Báo Hiện Đại',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
    subtitle: 'Chiến dịch Mincemeat, Đạo quân ma Fortitude D-Day và điệp viên huyền thoại Richard Sorge',
  },
};

export const ESPIONAGE_AND_STRATAGEMS: EspionageDossier[] = [
  // ======================== 1. VIỆT NAM (6 HỒ SƠ) ========================
  {
    id: 'bach-dang-tidal-trap',
    title: 'Trận Địa Cọc Ngầm & Mưu Kế Nhử Thủy Triều Sông Bạch Đằng',
    codenameOrStratagem: 'Dĩ đoản chế trường • Nghi binh giả thua theo con nước thủy triều',
    category: 'vietnam-stratagems',
    periodDisplay: 'Năm 938 (Ngô Quyền) & Ngày 09/04/1288 (Trần Hưng Đạo)',
    year: 938,
    countryIso: 'VNM',
    keyFigures: [
      'Tiền Ngô Vương Ngô Quyền',
      'Hưng Đạo Đại Vương Trần Quốc Tuấn',
      'Thái thượng hoàng Trần Thánh Tông & Vua Trần Nhân Tông',
      'Nguyễn Khoái, Phạm Ngũ Lão',
    ],
    historicalContext:
      'Cả đạo quân Nam Hán của Lưu Hoằng Tháo (938) lẫn hạm đội hơn 600 chiến thuyền Ô Mã Nhi – Phàn Tiếp của nhà Nguyên (1288) đều sở hữu tàu chiến lớn vượt trội nhưng chưa thông thuộc quy luật thủy triều lên xuống chênh lệch 3–4 mét mỗi ngày tại cửa sông Bạch Đằng.',
    mechanismAndExecution:
      'Quân dân Việt bí mật đẵn hàng nghìn cây lim, sến lớn vạt nhọn bịt sắt đóng ngầm xuống các bãi cạn và luồng lạch sông Chanh – Kênh Nam – cửa Bạch Đằng sao cho khi triều dâng mặt nước che khuất hoàn toàn đầu cọc. Đội thuyền nhẹ do tướng giỏi chỉ huy ra khiêu chiến đúng lúc triều cường rồi giả thua rút chạy; địch hăng máu dốc toàn hạm đội đuổi sâu vào thượng lưu. Đúng khoảnh khắc nước ròng rút chảy xiết, đại quân mai phục hai bờ đổ ra đánh ngược kèm bè lửa chắn ngang hạ lưu.',
    decisiveImpact:
      'Năm 938 tiêu diệt quá nửa hạm đội Nam Hán và giết thái tử Lưu Hoằng Tháo, chấm dứt hơn 1.000 năm Bắc thuộc. Năm 1288 bắt sống toàn bộ thống lĩnh Ô Mã Nhi, Phàn Tiếp, Tích Lệ Cơ và thu hơn 400 chiến thuyền Nguyên Mông, đập tan vĩnh viễn mộng xâm lăng Đại Việt của Hốt Tất Liệt.',
    militaryLesson:
      'Kết hợp hoàn hảo tình báo địa hình – thủy văn bản địa với nghệ thuật điều khiển nhịp độ thời gian chiến đấu (timing deception), biến sức mạnh tàu lớn của đối phương thành tử huyệt.',
    relatedWarIds: ['bach-dang-938', 'dai-viet-mongol-wars'],
  },
  {
    id: 'ly-thuong-kiet-psychological-preemptive',
    title: '"Tiên Phát Chế Nhân" & Đòn Tâm Lý Chiến Bài Thơ Thần Sông Như Nguyệt',
    codenameOrStratagem: 'Ngồi yên đợi giặc không bằng đem quân đánh trước để bẻ gãy mũi nhọn của giặc',
    category: 'vietnam-stratagems',
    periodDisplay: '1075 – 1077 (Kháng chiến chống Tống thời Lý)',
    year: 1077,
    countryIso: 'VNM',
    keyFigures: ['Thái úy Lý Thường Kiệt', 'Tôn Đản', 'Lý Kế Nguyên'],
    historicalContext:
      'Tể tướng Bắc Tống Vương An Thạch bí mật tích trữ lương thảo, vũ khí tại ba thành Ung Châu – Khâm Châu – Liêm Châu làm bàn đạp xâm lược Đại Việt. Mạng lưới tình báo biên giới của nhà Lý phát hiện chính xác kế hoạch tập kết này.',
    mechanismAndExecution:
      'Tháng 10/1075, Lý Thường Kiệt bất ngờ mở chiến dịch tiến công phòng ngự trước với 10 vạn quân thủy bộ, đồng thời cho dán "Phạt Tống lộ bố văn" tuyên bố đánh dẹp chính sách hà khắc để phân hóa lòng dân biên giới Tống, triệt hạ hoàn toàn 3 căn cứ hậu cần Khâm – Liêm – Ung rồi rút quân nguyên vẹn về lập phòng tuyến sông Như Nguyệt. Đầu năm 1077, khi 10 vạn quân Quách Quỳ – Triệu Tiết mỏi mệt trước chiến lũy sông Cầu, Lý Thường Kiệt cho người tâm phúc ban đêm vào đền Trương Hống – Trương Hát ngâm vang bài thơ "Nam quốc sơn hà Nam đế cư" như lời sấm truyền của thần linh bảo hộ Đại Việt.',
    decisiveImpact:
      'Sĩ khí quân Đại Việt tăng vọt gấp bội trong khi quân Tống hoang mang cực độ; ngay trong đêm quân Lý vượt sông tập kích doanh trại Triệu Tiết tiêu diệt quá nửa quân Tống, buộc Quách Quỳ chấp nhận giảng hòa rút quân.',
    militaryLesson:
      'Đỉnh cao kết hợp tình báo chiến lược sớm, đòn đánh phủ đầu phá hủy hậu cần đối phương, chiến tranh tâm lý tôn giáo – tín ngưỡng và ngoại giao "mở lối thoát giữ thể diện" để chấm dứt chiến tranh lâu dài.',
    relatedWarIds: ['song-dai-viet-war-1075'],
  },
  {
    id: 'tran-scorched-earth-intelligence',
    title: 'Chiến Lược "Thanh Dã" (Vườn Không Nhà Trống) & Đánh Phá Đoàn Thuyền Lương Trương Văn Hổ',
    codenameOrStratagem: 'Lấy nhàn đợi nhọc • Triệt đứt dạ dày của 50 vạn kỵ binh thảo nguyên',
    category: 'vietnam-stratagems',
    periodDisplay: '1258, 1285 & 1287 – 1288 (Ba lần kháng chiến chống Mông – Nguyên)',
    year: 1288,
    countryIso: 'VNM',
    keyFigures: [
      'Hưng Đạo Đại Vương Trần Quốc Tuấn',
      'Nhân Huệ Vương Trần Khánh Dư',
      'Trần Quang Khải, Trần Nhật Duật',
    ],
    historicalContext:
      'Kỵ binh Mông – Nguyên bách chiến bách thắng khắp Á – Âu dựa vào tốc độ càn quét thần tốc và phương châm "lấy chiến tranh nuôi chiến tranh" (thu cướp lương thảo ngay tại các đô thị chiếm được).',
    mechanismAndExecution:
      'Triều Trần chủ động sơ tán triệt để toàn bộ dân cư, kho tàng, thóc lúa khỏi kinh thành Thăng Long trước khi quân Thoát Hoan ập tới – biến kinh thành thành chiếc bẫy rỗng không một hạt gạo. Đặc biệt tháng 01/1288, nắm rõ tin tình báo quân Nguyên mang theo 70 vạn thạch lương trên đoàn thuyền vận tải của Trương Văn Hổ đi sau hạm đội hộ tống Ô Mã Nhi, Trần Khánh Dư cố ý để đoàn tàu chiến Ô Mã Nhi đi lọt qua Vân Đồn trước, rồi bất thần tung toàn lực đánh úp tiêu diệt sạch đoàn thuyền lương Trương Văn Hổ không có quân bảo vệ đi phía sau.',
    decisiveImpact:
      '50 vạn đại quân Thoát Hoan ở Thăng Long – Vạn Kiếp rơi vào cảnh đói khát, dịch bệnh giữa mùa hè nhiệt đới mà không thể tìm được tin tức đoàn thuyền lương, buộc phải tháo chạy dẫn đến thảm bại hoàn toàn trên sông Bạch Đằng.',
    militaryLesson:
      'Trong chiến tranh bất đối xứng với siêu cường, đánh sập chuỗi hậu cần bằng tình báo chính xác còn quyết định hơn giao chiến trực diện với chủ lực địch.',
    relatedWarIds: ['dai-viet-mongol-wars'],
  },
  {
    id: 'nguyen-trai-tam-cong-chi-lang',
    title: '"Mưu Phạt Tâm Công" Của Nguyễn Trãi & Liên Hoàn Bẫy Nghi Binh Chi Lăng – Xương Giang',
    codenameOrStratagem: 'Công tâm vi thượng (Đánh vào lòng người là thượng sách) • Vây thành diệt viện',
    category: 'vietnam-stratagems',
    periodDisplay: '1426 – 1427 (Khởi nghĩa Lam Sơn)',
    year: 1427,
    countryIso: 'VNM',
    keyFigures: [
      'Bình Định Vương Lê Lợi',
      'Quân sư Nguyễn Trãi (tác giả Quân trung từ mệnh tập & Bình Ngô đại cáo)',
      'Trần Nguyên Hãn, Lê Sát, Lưu Nhân Chú',
    ],
    historicalContext:
      'Quân Minh đóng giữ hàng chục thành trì kiên cố với đại quân Vương Thông ở Đông Quan và hai đạo viện binh 15 vạn quân do An Viễn hầu Liễu Thăng (hướng Quảng Tây) cùng Kiềm Quốc công Mộc Thạnh (hướng Vân Nam) kéo sang cứu viện.',
    mechanismAndExecution:
      'Một mặt, Nguyễn Trãi viết hàng chục bức thư "Quân trung từ mệnh tập" phân tích rõ thế tất thắng của Lam Sơn và mâu thuẫn nội bộ triều Minh, khiến nhiều thành trì quân Minh (Nghệ An, Diễn Châu, Tân Bình, Thuận Hóa) mở cửa đầu hàng không tốn một mũi tên. Mặt khác, tại ải Chi Lăng (10/1427), tướng Trần Lựu liên tiếp giả thua bỏ ải Pha Lũy – Chi Lăng kích động tính kiêu ngạo của Liễu Thăng khiến y chỉ dẫn 100 kỵ binh hộ vệ lao lên trước và bị chém chết tại núi Mã Yên; sau đó nghĩa quân mang ấn tín, sắc phong của Liễu Thăng sang doanh trại Mộc Thạnh ở ải Lê Hoa khiến 5 vạn quân Mộc Thạnh kinh hoàng tự vỡ trận tháo chạy.',
    decisiveImpact:
      'Tiêu diệt và bắt sống gần 10 vạn viện binh Minh tại Chi Lăng – Xương Giang, buộc Tổng binh Vương Thông lập Hội thề Đông Quan (12/1427) rút toàn bộ quân Minh về nước trong hòa bình.',
    militaryLesson:
      'Biến ngòi bút tâm lý chiến thành đạo quân có sức công phá ngang hàng vạn binh mã, kết hợp nghệ thuật "vây thành diệt viện" chuẩn mực.',
    relatedWarIds: ['lam-son-uprising'],
  },
  {
    id: 'quang-trung-deception-march-1789',
    title: 'Nghi Binh Chiến Lược & Hành Quân Thần Tốc Đêm Giao Thừa Tết Kỷ Dậu Của Quang Trung',
    codenameOrStratagem: 'Binh quý thần tốc • Nội ngoại hư thực nghi binh',
    category: 'vietnam-stratagems',
    periodDisplay: 'Tháng 12/1788 – Mùng 5 Tết Kỷ Dậu (30/01/1789)',
    year: 1789,
    countryIso: 'VNM',
    keyFigures: [
      'Hoàng đế Quang Trung (Nguyễn Huệ)',
      'Ngô Thì Nhậm',
      'Đô đốc Bảo, Đô đốc Long, Đô đốc Tuyết, Đô đốc Lộc',
    ],
    historicalContext:
      '29 vạn đại quân Mãn Thanh của Tổng đốc Lưỡng Quảng Tôn Sĩ Nghị chiếm Thăng Long và lên kế hoạch nghỉ ăn Tết Nguyên đán Kỷ Dậu xong mới tiến vào Nam ngày mùng 6 tháng Giêng.',
    mechanismAndExecution:
      'Theo kế Ngô Thì Nhậm, quân Tây Sơn chủ động rút về phòng tuyến Tam Điệp – Biện Sơn để Tôn Sĩ Nghị kiêu ngạo chủ quan. Từ Phú Xuân, Quang Trung tổ chức hành quân ba người cáng võng luân phiên đi suốt ngày đêm (vượt hơn 500 km trong hơn 10 ngày), đồng thời sai người giả danh Lê Chiêu Thống hoặc gửi thư cầu hòa khẩn thiết đến Tôn Sĩ Nghị khiến tướng Thanh tin chắc Nguyễn Huệ đang khiếp sợ ở rất xa. Đêm 30 Tết, quân Tây Sơn bí mật bắt gọn toàn bộ trạm gián điệp tiền tiêu của quân Thanh ở sông Gián Khẩu – Phú Xuyên để giữ bí mật tuyệt đối cho trận tổng công kích Ngọc Hồi – Đống Đa.',
    decisiveImpact:
      'Chỉ trong 5 ngày Tết (từ đêm 30 đến trưa mùng 5 Tết Kỷ Dậu), đại quân Tây Sơn quét sạch 29 vạn quân Thanh; Sầm Nghi Đống thắt cổ tự vẫn ở gò Đống Đa, Tôn Sĩ Nghị bỏ cả ấn tín lẫn yên cương ngựa vượt cầu phao sông Hồng tháo chạy.',
    militaryLesson:
      'Nghi binh ngoại giao làm tê liệt cảnh giác của chỉ huy địch cộng với tốc độ cơ động vượt ngưỡng phán đoán thông thường tạo nên bất ngờ chiến lược tuyệt đối.',
    relatedWarIds: ['tay-son-qing-war'],
  },
  {
    id: 'vietnam-strategic-intelligence-clusters',
    title: 'Mạng Lưới Tình Báo Chiến Lược Việt Nam: Cụm H.63, A.22 & Những Điệp Viên Hoàn Hảo',
    codenameOrStratagem: 'Ẩn mình giữa tim não đối phương • Không một lần bị lộ',
    category: 'vietnam-stratagems',
    periodDisplay: '1954 – 1975 (Kháng chiến chống Mỹ cứu nước)',
    year: 1968,
    countryIso: 'VNM',
    keyFigures: [
      'Thiếu tướng Tình báo Phạm Xuân Ẩn (bí danh X6 – Hai Trung, Cụm H.63)',
      'Thiếu tướng Vũ Ngọc Nhạ (bí danh Ông Cố Vấn, Cụm A.22)',
      'Đại tá Đinh Thị Vân (nữ tướng tình báo nội thành)',
      'Đại tá Lê Hữu Thúy, Phạm Ngọc Thảo, Trần Quốc Hương (Mười Hương)',
    ],
    historicalContext:
      'Để đối phó với bộ máy chiến tranh hiện đại nhất thế giới tại Sài Gòn, Tình báo Quốc phòng Việt Nam đã xây dựng các cụm điệp báo đơn tuyến thâm nhập sâu tới tận Phủ Tổng thống Việt Nam Cộng hòa, Bộ Tổng tham mưu và giới báo chí – tình báo phương Tây.',
    mechanismAndExecution:
      'Điệp viên X6 Phạm Xuân Ẩn dưới vỏ bọc ký giả chính thức của hãng tin Reuters và tạp chí Time Mỹ đã tiếp cận trực tiếp các tướng lĩnh Mỹ – VNCH, gửi về căn cứ 498 báo cáo và cuộn phim tài liệu nguyên bản cực kỳ chuẩn xác (từ học thuyết "Chiến tranh Đặc biệt", kế hoạch Staley-Taylor đến chiến lược "Việt Nam hóa chiến tranh"). Song song đó, Cụm A.22 của Vũ Ngọc Nhạ đóng vai cố vấn Công giáo thân tín ngay cạnh Tổng thống Ngô Đình Diệm và Nguyễn Văn Thiệu, chuyển giao nguyên bản nhiều tài liệu chiến lược cấp cao.',
    decisiveImpact:
      'Cung cấp bức tranh chiến lược chính xác từ cấp hoạch định cao nhất của đối phương cho Bộ Chính trị và Quân ủy Trung ương suốt 20 năm cho đến Đại thắng Mùa Xuân 30/04/1975.',
    militaryLesson:
      'Sức mạnh của tình báo nhân lực (HUMINT) dựa trên bản lĩnh văn hóa, trí tuệ phân tích chiến lược sắc sảo và tổ chức giao liên đơn tuyến tuyệt mật (như nữ giao liên Nguyễn Thị Ba).',
    relatedWarIds: ['first-indochina-dien-bien-phu', 'vietnam-war'],
  },

  // ======================== 2. CỔ – TRUNG ĐẠI THẾ GIỚI (6 HỒ SƠ) ========================
  {
    id: 'trojan-horse-stratagem',
    title: 'Mưu Kế Con Ngựa Gỗ Thành Troy – Nguyên Mẫu Nghi Binh Xâm Nhập',
    codenameOrStratagem: 'Món quà tri ân thần linh ẩn chứa biệt kích mở cổng thành',
    category: 'classical-stratagems',
    periodDisplay: '~1184 TCN (Thời đại Đồ Đồng Địa Trung Hải)',
    year: -1184,
    countryIso: 'GRC',
    keyFigures: ['Odysseus (Vua xứ Ithaca)', 'Agamemnon', 'Sinon (điệp viên đóng kịch bị bỏ rơi)'],
    historicalContext:
      'Sau 10 năm vây hãm bất thành trước bức tường đá kiên cố của thành Troy ở cửa ngõ Dardanelles, liên quân Achaean Hy Lạp không thể công phá bằng sức mạnh vũ lực thuần túy.',
    mechanismAndExecution:
      'Theo mưu kế của Odysseus, quân Hy Lạp đóng một con ngựa gỗ khổng lồ (biểu tượng thiêng của thành Troy và thần Poseidon) giấu đội cảm tử tinh nhuệ bên trong bụng ngựa, đốt trại và cho toàn bộ hạm đội nhổ neo rút ra khuất sau đảo Tenedos. Điệp viên Sinon ở lại giả làm tù binh trốn thoát, khai rằng ngựa gỗ là lễ vật dâng nữ thần Athena và nếu người Troy kéo vào thành thì Troy sẽ bất khả xâm phạm. Đêm tiệc ăn mừng chiến thắng của thành Troy, Sinon ra hiệu cho biệt kích chui khỏi bụng ngựa mở toang cổng thành đón hạm đội Hy Lạp quay lại.',
    decisiveImpact:
      'Thành Troy thất thủ chỉ trong một đêm sau 10 năm bất bại; khái niệm "Trojan Horse" trở thành thuật ngữ kinh điển của cả quân sự lẫn an ninh mạng hiện đại.',
    militaryLesson:
      'Đánh vào tâm lý khát khao chiến thắng và niềm tin tôn giáo của đối phương sau cuộc vây hãm dài ngày để họ tự tay phá bỏ phòng tuyến của chính mình.',
    relatedWarIds: ['trojan-war'],
  },
  {
    id: 'themistocles-salamis-double-message',
    title: 'Bức Mật Thư Giả Của Themistocles Nhử Hạm Đội Ba Tư Vào Eo Biển Hẹp Salamis',
    codenameOrStratagem: 'Phản gián hai mặt • Buộc hạm đội đông gấp 3 tự trói mình trong luồng nước hẹp',
    category: 'classical-stratagems',
    periodDisplay: 'Tháng 09/480 TCN (Hải chiến Salamis – Chiến tranh Hy Lạp – Ba Tư)',
    year: -480,
    countryIso: 'GRC',
    keyFigures: ['Đô đốc Themistocles (Athens)', 'Sicinnus (gia nhân mang mật thư)', 'Đại Vương Ba Tư Xerxes I'],
    historicalContext:
      'Sau khi thành Athens bị đốt cháy, liên minh hải quân Hy Lạp chỉ có ~370 thuyền Trireme bị áp đảo bởi hơn 800–1.000 chiến thuyền Ba Tư của Xerxes I và nội bộ các thành bang Peloponnesus muốn rút chạy về eo đất Corinth.',
    mechanismAndExecution:
      'Trong đêm trước trận đánh, Themistocles bí mật phái gia nhân trung thành gốc Ba Tư là Sicinnus chèo thuyền sang bản doanh Xerxes I, giả vờ tiết lộ tin mật rằng Themistocles muốn ngầm theo Ba Tư và báo rằng người Hy Lạp đang hoảng loạn định lợi dụng bóng đêm trốn thoát khỏi đảo Salamis. Tin là thật, Xerxes lập tức ra lệnh toàn bộ thủy quân Ba Tư thức trắng đêm chèo thuyền chia quân phong tỏa rồi tiến thẳng vào eo biển Salamis chật hẹp chỉ rộng chưa đầy 1,5 km.',
    decisiveImpact:
      'Trong không gian chật hẹp, hàng trăm thuyền Ba Tư va đâm hỗn loạn vào nhau không thể triển khai ưu thế số lượng, bị thuyền Trireme Hy Lạp bọc thép mũi đồng đâm chìm hơn 200 chiếc, xoay chuyển hoàn toàn cục diện cuộc chiến.',
    militaryLesson:
      'Tin tình báo giả hiệu quả nhất là tin nói đúng điều mà chỉ huy đối phương đang khao khát được nghe nhất.',
    relatedWarIds: ['greco-persian-wars'],
  },
  {
    id: 'goujian-fan-li-wu-yue',
    title: 'Nằm Gai Nếm Mật & Chiến Tranh Kinh Tế – Nội Gián Phục Quốc Của Câu Tiễn – Phạm Lãi',
    codenameOrStratagem: 'Thập niên tụ huấn • Mỹ nhân kế, Hối lộ nội gián & Triệt giống thóc luộc chín',
    category: 'classical-stratagems',
    periodDisplay: '494 TCN – 473 TCN (Cuối thời Xuân Thu)',
    year: -473,
    countryIso: 'CHN',
    keyFigures: ['Việt Vương Câu Tiễn', 'Phạm Lãi', 'Văn Chủng', 'Tây Thi', 'Thái tể Bá Hi (quan tham nước Ngô)'],
    historicalContext:
      'Năm 494 TCN, nước Việt đại bại trước Ngô Vương Phù Sai và tướng Ngũ Tử Tư; Câu Tiễn bị vây khốn trên núi Cối Kê chỉ còn 5.000 tàn quân trước nguy cơ diệt quốc.',
    mechanismAndExecution:
      'Phạm Lãi và Văn Chủng triển khai chiến dịch tình báo tổng lực "Cửu thuật phạt Ngô" kéo dài 20 năm: (1) Đút lót hậu hĩnh cho quyền thần nước Ngô là Thái tể Bá Hi làm nội gián ly gián khiến Phù Sai bức tử trung thần Ngũ Tử Tư; (2) Tiến cống mỹ nhân Tây Thi và gỗ quý kích thích Phù Sai xây cung Cô Tô hao kiệt sức dân; (3) Mượn thóc giống của Ngô năm mất mùa rồi trả lại bằng hạt thóc tốt đã luộc chín ngầm khiến vụ mùa sau của nước Ngô mất trắng không mọc mầm; (4) Chờ đúng lúc Phù Sai đem đại quân tinh nhuệ đi hội chư hầu ở Hoàng Trì (482 TCN), Câu Tiễn bất ngờ đánh úp kinh đô Cô Tô.',
    decisiveImpact:
      'Năm 473 TCN nước Việt tiêu diệt hoàn toàn nước Ngô hùng mạnh, Câu Tiễn trở thành vị Bá chủ cuối cùng của thời Xuân Thu.',
    militaryLesson:
      'Chiến thắng tình báo tối thượng là làm rỗng nội lực kinh tế, lương thực và đội ngũ cố vấn chiến lược của đối thủ từ bên trong suốt nhiều năm trước khi nổ ra trận quyết chiến.',
    relatedWarIds: ['wu-yue-spring-autumn'],
  },
  {
    id: 'red-cliffs-chain-stratagem',
    title: 'Phản Gián Tưởng Cán, Khổ Nhục Kế Hoàng Cái & Liên Hoàn Kế Đại Chiến Xích Bích',
    codenameOrStratagem: 'Phản gián kế • Khổ nhục kế • Liên hoàn kế • Hỏa công mượn gió Đông Nam',
    category: 'classical-stratagems',
    periodDisplay: 'Mùa đông năm 208 SCN (Thời Tam Quốc)',
    year: 208,
    countryIso: 'CHN',
    keyFigures: ['Đô đốc Chu Du', 'Quân sư Gia Cát Lượng', 'Lão tướng Hoàng Cái', 'Bàng Thống', 'Tào Tháo'],
    historicalContext:
      'Thừa tướng Tào Tháo thống lĩnh hơn 20 vạn đại quân phương Bắc xuôi dòng Trường Giang áp đảo hoàn toàn 5 vạn liên quân Tôn Quyền – Lưu Bị, nhưng binh sĩ Bắc phương chưa quen sóng nước chỉ chờ Sái Mạo – Trương Doãn huấn luyện thủy quân.',
    mechanismAndExecution:
      'Chu Du lập chuỗi kế liên hoàn: (1) Nhân lúc mưu sĩ Tào là Tưởng Cán sang do thám, Chu Du cố ý để lộ bức thư giả mạo Sái Mạo – Trương Doãn thông đồng với Đông Ngô, khiến Tào Tháo nổi giận chém chết hai đô đốc thủy quân giỏi nhất của mình; (2) Bàng Thống hiến "Liên hoàn kế" xúi Tào Tháo dùng xích sắt khóa chặt các chiến thuyền lại thành mảng lớn chống say sóng; (3) Lão tướng Hoàng Cái chịu đòn trượng trước mặt bá quan ("Khổ nhục kế") rồi gửi mật thư trá hàng; (4) Đêm gió Đông Nam nổi lên theo dự báo khí tượng của Gia Cát Lượng – Chu Du, thuyền trá hàng Hoàng Cái chở đầy cỏ khô tẩm dầu lao thẳng vào hạm đội Tào đang bị xích cứng không thể tách rời.',
    decisiveImpact:
      'Biển lửa thiêu rụi toàn bộ thủy trại Tào Tháo trên sông Trường Giang, định hình thế chân vạc Tam Quốc Ngụy – Thục – Ngô suốt hơn nửa thế kỷ.',
    militaryLesson:
      'Mẫu mực kinh điển về việc ghép nhiều mưu kế đơn lẻ (phản gián + kỹ thuật + trá hàng + khí tượng) thành một chuỗi mắt xích hoàn chỉnh dẫn đối phương vào tử địa.',
    relatedWarIds: ['three-kingdoms-war'],
  },
  {
    id: 'mongol-spy-merchants-psychological',
    title: 'Mạng Lưới Thương Đoàn Tình Báo & Chiến Tranh Tâm Lý Của Thành Cát Tư Hãn – Tốc Bất Đài',
    codenameOrStratagem: 'Trinh sát chiến lược trước 2 năm • Trạm ngựa Yam & Bóng ma tâm lý',
    category: 'classical-stratagems',
    periodDisplay: '1206 – 1242 (Các cuộc viễn chinh Á – Âu của Đế quốc Mông Cổ)',
    year: 1221,
    countryIso: 'MNG',
    keyFigures: ['Thành Cát Tư Hãn (Thiết Mộc Chân)', 'Danh tướng Tốc Bất Đài (Subutai)', 'Triết Biệt (Jebe)'],
    historicalContext:
      'Quân số Mông Cổ luôn ít hơn nhiều lần so với nhà Kim (50 triệu dân), Đế quốc Khwarazmian hay liên quân các vương quốc Đông – Trung Âu, nhưng họ chinh phạt trên địa bàn xa quê hương tới 7.000 km.',
    mechanismAndExecution:
      'Một đến hai năm trước mọi chiến dịch (như cuộc viễn chinh châu Âu 1241), Tốc Bất Đài đều tung hàng trăm thương nhân Hồi giáo, Nestorian và sứ giả đi lập bản đồ chi tiết từng con đèo, mùa sông đóng băng, kho lương và mâu thuẫn chính trị giữa các vương công đối địch (như thù hằn giữa Giáo hoàng, Hoàng đế La Mã Thần thánh và Vua Hungary). Khi giao chiến, mỗi kỵ binh Mông Cổ đốt 5 đống lửa ban đêm và buộc hình nộm lên ngựa dự bị để phóng đại quân số gấp 5 lần, đồng thời dùng mạng lưới trạm ngựa Yam và cờ hiệu khói điều phối các cánh quân cách nhau 500 km hợp kích đúng một ngày đã định.',
    decisiveImpact:
      'Giúp Tốc Bất Đài đánh bại đồng thời hai đạo quân hiệp sĩ Ba Lan tại Legnica và Hungary tại Mohi cách nhau hàng trăm km chỉ trong vòng 48 giờ vào tháng 04/1241.',
    militaryLesson:
      'Tình báo địa lý – chính trị sâu rộng là nền móng giúp một đạo quân nhỏ cơ động chính xác như phẫu thuật trên phạm vi lục địa.',
    relatedWarIds: ['mongol-conquests'],
  },
  {
    id: 'sengoku-shinobi-iga-koga',
    title: 'Nhẫn Giả Shinobi (Iga & Kōga) & Tình Báo Chiến Trường Thời Chiến Quốc Nhật Bản',
    codenameOrStratagem: 'Ngũ độn thuật • Thâm nhập thành lũy, mật hiệu & hộ tống Tokugawa Ieyasu',
    category: 'classical-stratagems',
    periodDisplay: '1467 – 1615 (Thời Chiến Quốc Sengoku – Mạc phủ Tokugawa)',
    year: 1582,
    countryIso: 'JPN',
    keyFigures: ['Hattori Hanzō', 'Fujibayashi Nagato', 'Tokugawa Ieyasu', 'Takeda Shingen ("Rappa")'],
    historicalContext:
      'Trong thời kỳ quần hùng cát cứ Sengoku với hàng trăm lãnh chúa Daimyō xây lâu đài kiên cố, nhu cầu thu thập tin tức ngầm, phóng hỏa kho lương và truyền tin mật qua lãnh địa thù địch trở nên sống còn.',
    mechanismAndExecution:
      'Hai vùng núi biệt lập Iga và Kōga (gần Kyoto) đào tạo các gia tộc Shinobi chuyên nghiệp (được hệ thống hóa trong binh thư "Bansenshūkai"): cải trang thành nhà sư du hành Komusō, thương nhân, nghệ nhân hát rong để vẽ sơ đồ hào lũy lâu đài ("chōhō"), cài điệp viên ngủ đông nhiều năm ("kusa" – ngọn cỏ), sử dụng mật mã gạo màu ("Goshiki-mai" – 5 màu gạo xếp thành hơn 100 tổ hợp chữ cái bên vệ đường) và pháo hiệu khói. Năm 1582 khi Oda Nobunaga bị ám sát tại chùa Honnō-ji, thủ lĩnh Hattori Hanzō đã huy động 300 nhẫn giả Iga – Kōga mở đường máu bí mật đưa Tokugawa Ieyasu băng qua rừng núi Iga thoát hiểm về Mikawa.',
    decisiveImpact:
      'Cứu sống Tokugawa Ieyasu trong thời khắc sinh tử năm 1582; sau này Ieyasu tuyển các nhẫn giả Iga làm đội cận vệ mật cảnh bảo vệ cổng Hanzō-mon của thành Edo suốt 250 năm Mạc phủ Tokugawa.',
    militaryLesson:
      'Khác xa huyền thoại phép thuật, sức mạnh thật sự của Shinobi nằm ở hóa trang xã hội, mật mã thực địa, tâm lý học và mạng lưới cơ sở địa phương.',
    relatedWarIds: ['sengoku-jidai-sekigahara'],
  },

  // ======================== 3. MẬT MÃ HỌC & PHÁ MÃ TÍN HIỆU (5 HỒ SƠ) ========================
  {
    id: 'julius-caesar-scytale-ciphers',
    title: 'Gậy Mật Mã Scytale Của Sparta & Mật Mã Dịch Vòng Của Julius Caesar',
    codenameOrStratagem: 'Mật mã hoán vị hình trụ & Mật mã thay thế dịch k = 3 vị trí bảng chữ cái',
    category: 'cryptography-signals',
    periodDisplay: 'TK 5 TCN (Sparta) – 58–44 TCN (Julius Caesar)',
    year: -54,
    countryIso: 'ITA',
    keyFigures: ['Julius Caesar', 'Lysander (Đô đốc Sparta)', 'Augustus Caesar'],
    historicalContext:
      'Trên chiến trường xứ Gaul rộng lớn bị bao vây bởi hàng chục bộ lạc bản địa, các kỵ binh đưa tin của các Quân đoàn La Mã thường xuyên bị phục kích bắt giữ thư tín quân sự.',
    mechanismAndExecution:
      'Trước đó người Sparta dùng "Scytale" – quấn dải da cừu quanh hai cây gậy gỗ có đường kính bằng nhau tuyệt đối; khi tháo dải da ra các chữ cái đảo lộn hoàn toàn, chỉ người có cây gậy đúng kích cỡ mới đọc được. Julius Caesar nâng lên bước mật mã thay thế toán học: như sử gia Suetonius ghi lại, khi gửi thư mật cho tướng Cicero đang bị vây khốn ở Gaul (54 TCN), Caesar vừa viết bằng chữ Hy Lạp vừa dịch chuyển mỗi chữ cái tiến lên 3 bậc trong bảng chữ cái (A → D, B → E, C → F..., Z → C). Người không biết khóa dịch k chỉ nhìn thấy chuỗi phụ âm vô nghĩa.',
    decisiveImpact:
      'Bảo mật tuyệt đối mệnh lệnh điều quân giải vây cho Quân đoàn Cicero tại Gaul và đặt nền móng cho toàn bộ khoa học mật mã thay thế (Substitution Cipher) suốt gần một thiên niên kỷ cho tới khi học giả Ả Rập Al-Kindi phát minh phép phân tích tần suất chữ cái thế kỷ 9.',
    militaryLesson:
      'Khởi nguyên của nguyên tắc Kerckhoffs: độ an toàn của truyền tin chiến trường phụ thuộc vào khóa mật mã chứ không chỉ vào việc giấu người đưa tin.',
    relatedWarIds: ['peloponnesian-war', 'gallic-wars'],
  },
  {
    id: 'zimmermann-telegram-room-40',
    title: 'Phòng 40 Hải Quân Anh Giải Mã Bức Điện Zimmermann Đưa Hoa Kỳ Vào Thế Chiến I',
    codenameOrStratagem: 'Cắt cáp ngầm Đại Tây Dương & Giải mã sổ mật mã ngoại giao 0075 của Đức',
    category: 'cryptography-signals',
    periodDisplay: 'Tháng 01 – 04/1917 (Thế chiến I)',
    year: 1917,
    countryIso: 'GBR',
    keyFigures: [
      'Đô đốc William "Blinker" Hall (Giám đốc Tình báo Hải quân Anh)',
      'Nigel de Grey & William Montgomery (chuyên gia phá mã Phòng 40)',
      'Arthur Zimmermann (Ngoại trưởng Đế quốc Đức)',
      'Tổng thống Mỹ Woodrow Wilson',
    ],
    historicalContext:
      'Đầu năm 1917, mặt trận phía Tây Thế chiến I bế tắc đẫm máu; Đức quyết định mở chiến dịch tàu ngầm U-boat không hạn chế nhưng lo ngại Mỹ tham chiến nên muốn lôi kéo Mexico mở mặt trận đánh Mỹ từ phía Nam.',
    mechanismAndExecution:
      'Ngay ngày mở màn Thế chiến I (1914), tàu Anh đã cắt đứt toàn bộ tuyến cáp điện báo ngầm xuyên Đại Tây Dương của Đức, ép Berlin phải gửi điện mật đi châu Mỹ qua tuyến cáp trung lập Thụy Điển và Mỹ đi ngang lãnh thổ Anh! Ngày 16/01/1917, Ngoại trưởng Đức Zimmermann gửi bức điện mã hóa bằng bộ mã 0075 đề nghị Mexico liên minh chống Mỹ để đổi lấy việc thu hồi Texas, New Mexico và Arizona. Hai nhà giải mã Phòng 40 Hải quân Anh đã phá được bức điện, rồi Đô đốc Hall khéo léo lấy bản sao bức điện ngay tại trạm điện báo Mexico City để trao cho Mỹ mà Đức không hề biết tuyến cáp ngoại giao và mã 0075 đã bị Anh đọc trộm!',
    decisiveImpact:
      'Khi báo chí Mỹ công bố bức điện và chính Zimmermann thừa nhận là thật ngày 03/03/1917, dư luận Hoa Kỳ phẫn nộ tột độ; ngày 06/04/1917 Quốc hội Mỹ tuyên chiến với Đức, đưa hơn 2 triệu quân Mỹ sang châu Âu định đoạt chiến thắng phe Hiệp Ước.',
    militaryLesson:
      'Một bức điện được giải mã và tung ra đúng thời điểm ngoại giao có sức mạnh xoay chuyển bàn cờ thế giới tương đương hàng trăm sư đoàn.',
    relatedWarIds: ['world-war-i'],
  },
  {
    id: 'bletchley-park-enigma-ultra',
    title: 'Alan Turing, Bletchley Park & Cỗ Máy Cơ Điện Bombe Phá Mật Mã Enigma (Chiến Dịch Ultra)',
    codenameOrStratagem: 'Phá tổ hợp 158 tỷ tỷ cấu hình máy Enigma của Quân đội Đức Quốc xã',
    category: 'cryptography-signals',
    periodDisplay: '1939 – 1945 (Thế chiến II)',
    year: 1941,
    countryIso: 'GBR',
    keyFigures: [
      'Alan Turing & Gordon Welchman (Bletchley Park – Anh)',
      'Marian Rejewski, Jerzy Różycki & Henryk Zygalski (Cục Mật mã Ba Lan mở đường từ 1932)',
      'Tommy Flowers (cha đẻ máy tính điện tử Colossus phá mã Lorenz)',
    ],
    historicalContext:
      'Quân đội Đức Quốc xã tin tuyệt đối rằng cỗ máy mã hóa cơ điện Enigma (với 3–4 bánh xe Rotor xoay đổi mạch điện sau mỗi phím bấm kết hợp bảng cắm dây Plugboard tạo ra 158.962.555.217.826.360.000 cách thiết lập mỗi ngày) là bất khả xâm phạm.',
    mechanismAndExecution:
      'Kế thừa công trình toán học đột phá của 3 nhà mật mã Ba Lan trước chiến tranh, Alan Turing và đội ngũ hơn 10.000 nhà toán học, nữ nhân viên vận hành tại Bletchley Park đã thiết kế cỗ máy cơ điện "Bombe". Máy Bombe khai thác điểm yếu toán học chí mạng của gương phản xạ Enigma (không chữ cái nào có thể tự mã hóa thành chính nó!) kết hợp các cụm từ lặp lại cố định hàng ngày của lính điện đài Đức (như bản tin dự báo thời tiết "WETTERBERICHT" lúc 6 giờ sáng) để loại trừ hàng triệu cấu hình sai chỉ trong chưa đầy 20 phút, giải mã tới 84.000 bức điện mật Đức mỗi tháng dưới mật danh tuyệt mật "ULTRA".',
    decisiveImpact:
      'Giúp Đồng minh định vị đánh bại đàn tàu ngầm U-boat trong Trận Đại Tây Dương, bẻ gãy hạm đội Ý tại Mũi Matapan, cắt đứt tiếp tế của Rommel ở Bắc Phi và kiểm chứng thành công chiến dịch lừa D-Day; các sử gia ước tính Ultra đã rút ngắn Thế chiến II từ 2 đến 4 năm và cứu sống hàng chục triệu sinh mạng.',
    militaryLesson:
      'Khai sinh ngành Khoa học Máy tính hiện đại và chứng minh không hệ thống mật mã nào an toàn khi con người vận hành mắc lỗi quy trình lặp lại.',
    relatedWarIds: ['world-war-ii'],
  },
  {
    id: 'station-hypo-jn25-midway',
    title: 'Trạm Tình Báo HYPO Phá Mật Mã Hải Quân Nhật JN-25 & Cái Bẫy Nước Ngọt Midway ("AF")',
    codenameOrStratagem: 'Bức điện giả hỏng máy lọc nước ngọt vạch trần mục tiêu tấn công tuyệt mật của Yamamoto',
    category: 'cryptography-signals',
    periodDisplay: 'Tháng 05 – 06/1942 (Bước ngoặt Mặt trận Thái Bình Dương)',
    year: 1942,
    countryIso: 'USA',
    keyFigures: [
      'Trung tá Giải mã Joseph Rochefort (Trạm HYPO – Trân Châu Cảng)',
      'Đô đốc Chester W. Nimitz',
      'Jasper Holmes (người nảy ra mẹo điện báo hỏng máy lọc nước)',
    ],
    historicalContext:
      'Năm tháng sau đòn Trân Châu Cảng, Đô đốc Yamamoto Isoroku huy động siêu hạm đội 4 tàu sân bay chủ lực Nhật mở đòn quyết chiến tiêu diệt nốt các tàu sân bay Mỹ còn lại. Tình báo Trạm HYPO giải mã được 15–20% bức điện mật mã Hải quân Nhật JN-25b, biết rõ mục tiêu mang ký hiệu mật là "AF", nhưng Bộ Tư lệnh ở Washington tranh cãi không biết "AF" là đảo Midway, quần đảo Aleutian hay Fiji.',
    mechanismAndExecution:
      'Theo sáng kiến của sĩ quan Jasper Holmes và Trung tá Rochefort (làm việc dưới căn hầm kín ở Hawaii suốt 20 giờ/ngày), Đô đốc Nimitz bí mật dùng cáp ngầm dưới đáy biển ra lệnh cho căn cứ đảo Midway phát đi một bức điện vô tuyến KHÔNG MÃ HÓA than phiền rằng: "Hệ thống chưng cất nước ngọt trên đảo Midway bị nổ hỏng, nước uống dự trữ chỉ còn đủ dùng trong 2 tuần". Đúng 48 giờ sau, Trạm HYPO thu và giải mã được bức điện JN-25 của Tình báo Hải quân Nhật báo cho các hạm đội: "Mục tiêu AF đang thiếu nước ngọt, lực lượng đổ bộ nhớ mang thêm thiết bị cấp nước!".',
    decisiveImpact:
      'Xác nhận 100% mục tiêu, ngày giờ và đội hình hạm đội Nagumo! Đô đốc Nimitz đưa 3 tàu sân bay Enterprise, Hornet, Yorktown phục kích sẵn ở hướng Đông Bắc Midway, đánh chìm cả 4 tàu sân bay chủ lực Nhật (Akagi, Kaga, Sōryū, Hiryū) ngày 04/06/1942, đảo ngược hoàn toàn thế chủ động trên Thái Bình Dương.',
    militaryLesson:
      'Một phép thử tin tức chủ động ("Canary Trap" / "Barium Meal") thông minh có thể giải bài toán mật mã hóc búa nhất chỉ trong 48 giờ.',
    relatedWarIds: ['pearl-harbor-pacific-opening', 'world-war-ii'],
  },
  {
    id: 'navajo-code-talkers',
    title: 'Mật Mã Ngôn Ngữ Chiến Sĩ Truyền Tin Thổ Dân Navajo – Mật Mã Bất Khả Giải Mặt Trận Thái Bình Dương',
    codenameOrStratagem: 'Ngôn ngữ thanh điệu không chữ viết + Mã hóa quân sự hai tầng',
    category: 'cryptography-signals',
    periodDisplay: '1942 – 1945 (Chiến trường các đảo Thái Bình Dương)',
    year: 1945,
    countryIso: 'USA',
    keyFigures: ['Philip Johnston', 'Chester Nez & 29 chiến sĩ Navajo tiên phong (mở rộng lên hơn 400 người)'],
    historicalContext:
      'Các chuyên gia giải mã Nhật Bản giỏi tiếng Anh thường xuyên nghe trộm và phá được mã vô tuyến chiến thuật của Thủy quân Lục chiến Mỹ, trong khi máy mã hóa cơ khí truyền thống mất tới 30 phút để mã/giải một bức điện dưới làn đạn đổ bộ.',
    mechanismAndExecution:
      'Thủy quân Lục chiến Mỹ tuyển hơn 400 thanh niên bộ tộc thổ dân Navajo: tiếng Navajo có ngữ pháp – thanh điệu cực kỳ phức tạp, không có chữ viết phổ biến lúc bấy giờ và gần như không học giả nước ngoài nào biết. Các chiến sĩ Navajo còn xây dựng thêm tầng mật mã thứ hai bằng hình ảnh thiên nhiên (ví dụ: tàu ngầm = "cá sắt" Besh-lo; máy bay ném bom bổ nhào = "chim ưng gà" Gini; thiết giáp hạm = "cá voi" Lo-tso) kèm bảng đánh vần đa từ đồng nghĩa, giúp truyền và dịch một bức điện 3 dòng chỉ trong 20 giây thay vì 30 phút!',
    decisiveImpact:
      'Trong trận đổ bộ Iwo Jima (02–03/1945), 6 chiến sĩ Navajo truyền đi hơn 800 bức điện điều chỉnh pháo binh và tiếp viện không sai một chữ nào. Đây là hệ thống mật mã quân sự tiền tuyến duy nhất trong Thế chiến II không một lần bị đối phương giải được.',
    militaryLesson:
      'Đa dạng văn hóa – ngôn ngữ bản địa có thể trở thành "vũ khí mật mã tự nhiên" vượt qua mọi máy móc phân tích đương thời.',
    relatedWarIds: ['world-war-ii'],
  },

  // ======================== 4. NGHI BINH CHIẾN LƯỢC & ĐIỆP BÁO HIỆN ĐẠI (3 HỒ SƠ) ========================
  {
    id: 'operation-mincemeat-1943',
    title: 'Chiến Dịch Mincemeat ("Người Không Bao Giờ Tồn Tại") – Mánh Lừa Trước Cuộc Đổ Bộ Sicily',
    codenameOrStratagem: 'Thiếu tá giả tưởng William Martin trôi dạt vào bờ biển Tây Ban Nha cùng cặp tài liệu tuyệt mật',
    category: 'deception-cold-war',
    periodDisplay: 'Tháng 04 – 07/1943 (Mặt trận Địa Trung Hải – Thế chiến II)',
    year: 1943,
    countryIso: 'GBR',
    keyFigures: ['Thiếu tá Ewen Montagu & Đại úy Charles Cholmondeley (MI5 / Tình báo Hải quân Anh)', 'Ian Fleming (tác giả điệp viên 007 tham gia nhóm ý tưởng)'],
    historicalContext:
      'Sau khi thắng lợi ở Bắc Phi (1943), mục tiêu hiển nhiên tiếp theo của Đồng minh là đảo Sicily (Ý) – tới mức Thủ tướng Churchill nói: "Chỉ có kẻ ngốc mới không biết mục tiêu là Sicily". Làm sao thuyết phục Hitler rút xe tăng khỏi Sicily?',
    mechanismAndExecution:
      'Tình báo Anh dựng nên một nhân thân hoàn hảo đến từng chi tiết cho một sĩ quan Thủy quân Hoàng gia không có thật tên là "Thiếu tá William Martin" (sử dụng thi thể một người vô gia cư qua đời vì viêm phổi): trong ví có ảnh vị hôn thê tên Pam, hóa đơn mua nhẫn kim cương, cuống vé xem kịch London, thư cha dặn dò và đặc biệt là chiếc cặp xích vào thắt lưng chứa bức thư cá nhân "tuyệt mật" giữa hai tướng cấp cao Anh hé lộ rằng Đồng minh chỉ nghi binh ở Sicily còn mũi đổ bộ thật sự sẽ đánh vào Hy Lạp và đảo Sardinia! Ngày 30/04/1943, tàu ngầm HMS Seraph thả thi thể trôi dạt vào bờ biển Huelva (Tây Ban Nha thân trục Phát xít) để mật vụ Abwehr Đức chụp ảnh toàn bộ thư rồi trả lại cặp.',
    decisiveImpact:
      'Hitler hoàn toàn sập bẫy (ngay cả khi Mussolini nghi ngờ vẫn là Sicily!), ra lệnh điều Sư đoàn Thiết giáp số 1 từ Pháp chạy tuốt sang Hy Lạp và dồn xuồng phóng ngư lôi rời khỏi Sicily. Ngày 10/07/1943, 160.000 quân Đồng minh đổ bộ lên Sicily với thương vong thấp hơn dự kiến hàng vạn người, dẫn tới sự sụp đổ của chế độ Mussolini hai tuần sau.',
    militaryLesson:
      'Một huyền thoại điệp báo chỉ đáng tin khi có "bụi đời thật" (cuống vé, thư tình, hóa đơn nợ) bao bọc quanh hạt nhân thông tin chiến lược giả.',
    relatedWarIds: ['world-war-ii'],
  },
  {
    id: 'operation-fortitude-dday-1944',
    title: 'Chiến Dịch Fortitude & Điệp Viên Hai Mang "Garbo" – Đạo Quân Ma Lừa Hitler Ngày D-Day',
    codenameOrStratagem: 'Cụm Tập đoàn quân Mỹ số 1 giả tạo bằng xe tăng cao su bơm hơi & điện đài ma đối diện Pas-de-Calais',
    category: 'deception-cold-war',
    periodDisplay: '1943 – Tháng 07/1944 (Chiến dịch Overlord – Đổ bộ Normandy)',
    year: 1944,
    countryIso: 'GBR',
    keyFigures: [
      'Juan Pujol García (điệp viên hai mang mật danh "Garbo" – người duy nhất nhận cả Huân chương Chữ thập Sắt của Đức lẫn Huân chương MBE của Anh!)',
      'Đại tướng George S. Patton (đóng vai Tư lệnh Đạo quân ma FUSAG)',
      'Hệ thống Ủy ban XX (Double-Cross System của MI5)',
    ],
    historicalContext:
      'Cuộc đổ bộ đường biển lớn nhất lịch sử nhân loại lên bãi biển Normandy ngày 06/06/1944 chắc chắn sẽ thất bại đẫm máu nếu 15 sư đoàn tinh nhuệ và lực lượng thiết giáp dự bị của Tập đoàn quân 15 Đức ở Pas-de-Calais kéo xuống phản kích ngay trong 48 giờ đầu.',
    mechanismAndExecution:
      'Đồng minh dựng lên cả một "Cụm Tập đoàn quân Mỹ số 1" (FUSAG) hoàn toàn hư cấu ở Đông Nam nước Anh ngay đối diện eo biển hẹp nhất Pas-de-Calais, đặt dưới quyền danh tướng thiết giáp lừng lẫy nhất của Mỹ là Tướng Patton: hàng trăm xe tăng Sherman cao su bơm hơi, máy bay gỗ dán, tàu đổ bộ vải bạt, xe lăn tạo vết xích xe tăng trên cỏ cho máy bay trinh sát Đức chụp ảnh, cùng mạng điện đài phát hàng nghìn bức điện giả mỗi ngày. Đỉnh cao là vào rạng sáng 06/06/1944, khi lính Đồng minh đã đổ bộ lên Normandy, điệp viên hai mang "Garbo" (người mà Tình báo Đức tin tưởng nhất với mạng lưới 27 điệp viên con hoàn toàn do anh tự bịa ra!) gửi báo cáo khẩn thuyết phục Bộ Tổng tư lệnh Đức rằng cuộc đổ bộ Normandy chỉ là đòn nghi binh để hút quân Đức khỏi đòn đánh chính sắp tới của Patton tại Calais!',
    decisiveImpact:
      'Hitler và Bộ Tổng tham mưu Đức giữ chặt Tập đoàn quân 15 cùng nhiều sư đoàn xe tăng Panzer bất động tại Pas-de-Calais suốt hơn 6 tuần sau ngày D-Day vì vẫn chờ "đạo quân của Patton", cho phép hơn 1 triệu quân Đồng minh củng cố vững chắc đầu cầu Normandy giải phóng Tây Âu.',
    militaryLesson:
      'Chiến dịch nghi binh tổng hợp vĩ đại nhất lịch sử quân sự hiện đại: kết hợp mô hình thị giác, tín hiệu vô tuyến, uy danh tướng lĩnh và mạng lưới phản gián khép kín.',
    relatedWarIds: ['world-war-ii'],
  },
  {
    id: 'richard-sorge-tokyo-ring-1941',
    title: 'Điệp Viên Huyền Thoại Richard Sorge Tại Tokyo & Tin Tình Báo Cứu Nguy Thủ Đô Moskva',
    codenameOrStratagem: 'Tổ điệp báo "Ramsay" ngay trong Đại sứ quán Đức và Văn phòng Thủ tướng Nhật Bản',
    category: 'deception-cold-war',
    periodDisplay: '1933 – Tháng 10/1941 (Thế chiến II)',
    year: 1941,
    countryIso: 'RUS',
    keyFigures: [
      'Tiến sĩ Richard Sorge (mật danh "Ramsay", Anh hùng Liên Xô)',
      'Hotsumi Ozaki (cố vấn thân cận của Thủ tướng Nhật Konoe Fumimaro)',
      'Max Clausen (điện báo viên mật)',
      'Nguyên soái Georgy Zhukov',
    ],
    historicalContext:
      'Mùa thu năm 1941, xe tăng Đức Quốc xã áp sát cách Điện Kremlin Moskva chưa đầy 30 km, trong khi Liên Xô vẫn phải giam chân hàng chục sư đoàn thiện chiến nhất ở vùng Viễn Đông Siberia vì lo sợ Đạo quân Quan Đông của Nhật Bản tấn công gọng kìm từ phía Đông.',
    mechanismAndExecution:
      'Dưới vỏ bọc nhà báo kỳ cựu người Đức cực kỳ được Đại sứ Đức tại Tokyo là Eugen Ott tin cậy (thậm chí Đại sứ Đức còn nhờ Sorge soạn thảo báo cáo gửi về Berlin!), kết hợp với nhà báo Hotsumi Ozaki trong nội các Thủ tướng Nhật, Richard Sorge trước đó đã cảnh báo chính xác kế hoạch Chiến dịch Barbarossa của Đức tấn công Liên Xô. Đặc biệt ngày 14/09/1941, sau cuộc họp Ngự tiền tuyệt mật của Hoàng gia Nhật quyết định "Nam tiến" đánh Mỹ – Anh ở Đông Nam Á / Thái Bình Dương thay vì "Bắc tiến" đánh Liên Xô trong năm 1941, Sorge phát bức điện lịch sử về Moskva khẳng định Nhật Bản chắc chắn sẽ không tấn công Liên Xô.',
    decisiveImpact:
      'Stalin và Bộ Tổng tư lệnh Liên Xô lập tức rút hàng chục sư đoàn Siberia trang bị mùa đông thiện chiến cùng hơn 1.000 xe tăng và máy bay từ Viễn Đông lên tàu hỏa xuyên Siberia về tung đòn phản công đại thắng trước cửa ngõ Moskva ngày 05/12/1941, bẻ gãy cuộc chiến chớp nhoáng Blitzkrieg của Hitler.',
    militaryLesson:
      'Một tin tình báo chiến lược chuẩn xác ở cấp quyết sách quốc gia có giá trị trực tiếp bằng cả một phương diện quân dự bị trên bàn cân sinh tử.',
    relatedWarIds: ['world-war-ii', 'pearl-harbor-pacific-opening'],
  },
  {
    id: 'sun-tzu-five-types-of-spies',
    title: 'Học Thuyết "Dụng Gián" Của Tôn Tử — Hệ Thống Hóa 5 Loại Gián Điệp Đầu Tiên Trong Lịch Sử',
    codenameOrStratagem: 'Thiên thứ 13 "Dụng Gián" (Binh Pháp Tôn Tử): Nhân gián, Nội gián, Phản gián, Tử gián, Sinh gián',
    category: 'classical-stratagems',
    periodDisplay: '~500 TCN (Thời Xuân Thu)',
    year: -500,
    countryIso: 'CHN',
    keyFigures: ['Tôn Vũ (Tôn Tử)', 'Ngô Vương Hạp Lư'],
    historicalContext:
      'Trong thời Xuân Thu đầy biến động, Tôn Tử là nhà tư tưởng quân sự đầu tiên dành trọn chương kết của bộ binh pháp để phân tích khoa học tình báo như yếu tố quyết định thắng bại trước khi xuất quân.',
    mechanismAndExecution:
      'Phân loại mạng lưới tình báo thành 5 tầng bổ trợ nhau: Nhân gián (người bản địa), Nội gián (quan chức nội bộ địch), Phản gián (dùng chính gián điệp của địch đánh lừa lại địch), Tử gián (cố ý tung tin giả qua điệp viên để địch mắc bẫy) và Sinh gián (trinh sát sống sót mang tin thực về).',
    decisiveImpact:
      'Đặt nền tảng lý luận cho toàn bộ ngành tình báo quân sự Á Đông lẫn phương Tây suốt 2.500 năm; nguyên tắc "Biết người biết ta, trăm trận không nguy" xuất phát trực tiếp từ năng lực tình báo.',
    militaryLesson:
      'Chi phí nuôi dưỡng mạng lưới tình báo chỉ bằng một phần nhỏ chi phí chiến tranh nhưng quyết định sinh mạng của hàng vạn binh sĩ.',
    relatedWarIds: [],
  },
  {
    id: 'empty-fort-strategy-zhuge-liang',
    title: 'Không Thành Kế (Tây Thành) — Nghệ Thuật Tâm Lý Chiến Đảo Ngược Sự Đa Nghi Của Đối Thủ',
    codenameOrStratagem: 'Không Thành Kế (Kế thứ 32 trong Binh Pháp Tam Thập Lục Kế)',
    category: 'classical-stratagems',
    periodDisplay: '228 SCN (Bắc phạt lần 1 thời Tam Quốc — giai thoại kinh điển)',
    year: 228,
    countryIso: 'CHN',
    keyFigures: ['Gia Cát Lượng (Khổng Minh)', 'Tư Mã Ý (Trọng Đạt)'],
    historicalContext:
      'Sau thất bại tại Nhai Đình, trong hình tượng kinh điển của Tam Quốc Diễn Nghĩa (dựa trên mô típ tâm lý chiến có thật của Triệu Vân ở Hán Thủy và Văn Sính thời Tam Quốc), thành Tây Thành chỉ còn khoảng 2.500 binh sĩ già yếu trước 15 vạn đại quân Ngụy đang ập tới.',
    mechanismAndExecution:
      'Thay vì đóng chặt cổng thành cố thủ hay bỏ chạy, chủ tướng cho mở toang 4 cửa thành, hạ hết cờ xí, sai quân lính cải trang thường dân quét đường bình thản còn mình ngồi trên lầu thành thắp hương gảy đàn. Chính sự điềm tĩnh bất thường đánh trúng vào tâm lý thận trọng vốn biết đối thủ "cả đời cẩn mật, không bao giờ mạo hiểm", khiến đối phương nghi có đại phục binh bên trong và hạ lệnh rút quân.',
    decisiveImpact:
      'Trở thành biểu tượng kinh điển nhất thế giới về đòn tâm lý chiến "lấy hư làm thực, lấy yếu thắng mạnh" bằng sự thấu hiểu sâu sắc tính cách đối thủ.',
    militaryLesson:
      'Không Thành Kế chỉ thành công một lần duy nhất khi bạn hiểu rõ tư duy thận trọng của đối phương — dùng sai đối tượng nóng nảy sẽ dẫn tới thảm họa.',
    relatedWarIds: ['three-kingdoms-war'],
  },
  {
    id: 'culper-spy-ring-washington',
    title: 'Mạng Lưới Điệp Báo Culper Của George Washington — Tai Mắt Quyết Định Chiến Thắng Độc Lập Hoa Kỳ',
    codenameOrStratagem: 'Culper Spy Ring (Mực tàng hình, Mã số 711 – 722 & Tín hiệu dây phơi đồ)',
    category: 'cryptography-signals',
    periodDisplay: '1778 – 1783 (Chiến tranh Độc lập Hoa Kỳ)',
    year: 1778,
    countryIso: 'USA',
    keyFigures: ['Tướng George Washington (mật danh 711)', 'Thiếu tá Benjamin Tallmadge', 'Abraham Woodhull', 'Robert Townsend', 'Anna Strong'],
    historicalContext:
      'Khi quân đội Anh chiếm đóng thành phố New York — đầu não hậu cần và hải quân của Đế quốc Anh tại Bắc Mỹ — Lục quân Lục địa của Washington bị áp đảo về quân số lẫn trang bị nên buộc phải dựa vào tình báo.',
    mechanismAndExecution:
      'Thiếu tá Benjamin Tallmadge xây dựng mạng lưới dân sự tại New York và Long Island sử dụng sách mật mã 763 từ khóa, mực tàng hình hóa học (Sympathetic Stain) do James Jay pha chế viết giữa các dòng thư thương mại, và hệ thống tín hiệu phơi váy đen – khăn tay trên dây phơi đồ của nữ điệp viên Anna Strong để báo điểm hẹn thuyền chèo qua eo biển Long Island.',
    decisiveImpact:
      'Phát hiện kịp thời âm mưu phản bội bán pháo đài West Point của Benedict Arnold (1780) và cảnh báo hạm đội Anh chuẩn bị tập kích quân viễn chinh Pháp tại Rhode Island, mở đường cho chiến thắng quyết định tại Yorktown (1781).',
    militaryLesson:
      'Mạng lưới điệp viên dân sự nằm vùng với quy trình bảo mật nhiều lớp và mật mã gọn nhẹ có thể xoay chuyển cục diện một cuộc chiến bất đối xứng.',
    relatedWarIds: [],
  },
  {
    id: 'mata-hari-wwi-espionage',
    title: 'Hồ Sơ Nữ Điệp Viên H-21 Mata Hari — Bi Kịch Phản Gián & Nỗi Ám Ảnh Gián Điệp Trong Thế Chiến I',
    codenameOrStratagem: 'Mật danh H-21 (Vũ công ngoại lai giữa các phòng khách giới tướng lĩnh Paris – Berlin)',
    category: 'deception-cold-war',
    periodDisplay: '1914 – 1917 (Chiến tranh Thế giới thứ nhất)',
    year: 1917,
    countryIso: 'FRA',
    keyFigures: ['Margaretha Geertruida Zelle (Mata Hari)', 'Đại úy Georges Ladoux (Phản gián Pháp)'],
    historicalContext:
      'Giữa lúc Mặt trận phía Tây sa lầy đẫm máu năm 1917 và tinh thần quân đội Pháp suy sụp, chính quyền Paris ráo riết săn lùng gián điệp Đức trong giới thượng lưu châu Âu.',
    mechanismAndExecution:
      'Là vũ công nổi tiếng người Hà Lan (nước trung lập) có quan hệ rộng với nhiều sĩ quan cao cấp cả hai phe Đồng minh và Đức, Mata Hari nhận lời làm điệp viên hai mang nhưng không được đào tạo nghiệp vụ bài bản. Khi tình báo Pháp chặn giải mã bức điện từ tùy viên quân sự Đức tại Madrid nhắc tới "điệp viên H-21" (nhiều sử gia hiện đại cho rằng Đức cố tình dùng mã cũ đã bị Pháp phá để "thí tốt" cô!), Mata Hari bị bắt tại Paris và xử bắn tháng 10/1917.',
    decisiveImpact:
      'Dù giá trị tình báo thực tế cô cung cấp rất nhỏ, cái tên Mata Hari đã đi vào văn hóa đại chúng toàn cầu như biểu tượng của gián điệp "mỹ nhân kế" và bài học về tâm lý tìm vật tế thần thời chiến.',
    militaryLesson:
      'Trong phản gián, một bức điện dễ dàng bị đối phương chặn giải mã thường chính là cái bẫy "đốt" điệp viên hai mang.',
    relatedWarIds: ['world-war-i'],
  },
  {
    id: 'cambridge-five-cold-war',
    title: 'Mạng Lưới Tình Báo "Bộ Ngũ Cambridge" — Cuộc Xâm Nhập Sâu Nhất Vào Đầu Não Tình Báo Anh – Mỹ',
    codenameOrStratagem: 'Cambridge Five (Kim Philby, Guy Burgess, Donald Maclean, Anthony Blunt, John Cairncross)',
    category: 'deception-cold-war',
    periodDisplay: '1934 – 1963 (Thế chiến II & Đầu Chiến tranh Lạnh)',
    year: 1951,
    countryIso: 'GBR',
    keyFigures: ['Kim Philby (Sĩ quan cấp cao MI6)', 'Donald Maclean', 'Guy Burgess', 'Anthony Blunt', 'John Cairncross'],
    historicalContext:
      'Được tình báo Liên Xô (NKVD) tuyển mộ từ thập niên 1930 ngay khi còn là sinh viên ưu tú tại Đại học Cambridge vì lý tưởng chống phát xít, năm trí thức Anh này dần leo lên những vị trí tối mật nhất trong Bộ Ngoại giao, MI5, MI6 và Bletchley Park.',
    mechanismAndExecution:
      'John Cairncross chuyển các bản giải mã Enigma từ Bletchley Park giúp Liên Xô nắm rõ kế hoạch xe tăng Đức trước Trận Vòng cung Kursk (1943); Kim Philby trở thành trưởng phòng phản gián chống Liên Xô của MI6 kiêm sĩ quan liên lạc tại CIA Washington, làm tê liệt hàng loạt chiến dịch ngầm của phương Tây suốt giai đoạn 1945–1951 trước khi dự án giải mã Venona của Mỹ lần ra dấu vết.',
    decisiveImpact:
      'Làm rúng động toàn bộ cộng đồng tình báo Anh – Mỹ, buộc MI6 và CIA phải cải tổ triệt để quy trình thẩm tra nhân sự an ninh suốt phần còn lại của Chiến tranh Lạnh.',
    militaryLesson:
      'Điệp viên tuyển mộ bằng lý tưởng dài hạn và thâm nhập từ sớm nguy hiểm và khó phát hiện hơn gấp nhiều lần so với điệp viên mua chuộc bằng tiền.',
    relatedWarIds: ['world-war-ii'],
  },
  {
    id: 'stuxnet-cyber-espionage-2010',
    title: 'Chiến Dịch Mã Độc Stuxnet (Olympic Games) — Vũ Khí Không Gian Mạng Phá Hủy Vật Lý Đầu Tiên',
    codenameOrStratagem: 'Chiến dịch Olympic Games (Stuxnet — 4 lỗ hổng Zero-Day & tấn công SCADA/PLC)',
    category: 'cryptography-signals',
    periodDisplay: '2007 – 2010 (Kỷ nguyên Tác chiến Mạng Thế kỷ 21)',
    year: 2010,
    countryIso: 'IRN',
    keyFigures: ['Các chuyên gia an ninh mạng quốc tế (Kaspersky, Symantec phát hiện 2010)'],
    historicalContext:
      'Mở ra một chương hoàn toàn mới trong lịch sử chiến tranh và tình báo khi mã máy tính lần đầu tiên vượt qua không gian mạng để trực tiếp phá hủy hạ tầng cơ khí vật lý trong một cơ sở tách biệt hoàn toàn với Internet (air-gapped).',
    mechanismAndExecution:
      'Lây lan qua ổ USB bị nhiễm mã độc, Stuxnet khai thác đồng thời 4 lỗ hổng Zero-Day của Windows, âm thầm tìm đúng bộ điều khiển công nghiệp Siemens PLC dùng cho máy ly tâm làm giàu uranium tại Natanz. Nó tinh vi ghi lại thông số vận hành bình thường phát lại cho kỹ sư giám sát xem, đồng thời âm thầm thay đổi tốc độ quay đột ngột khiến gần 1.000 máy ly tâm tự rung vỡ từ bên trong.',
    decisiveImpact:
      'Đánh dấu bình minh của kỷ nguyên Chiến tranh Không gian mạng (Cyber Warfare) cấp nhà nước, dẫn tới sự thành lập các Bộ Tư lệnh Tác chiến Không gian mạng trên toàn thế giới và Công ước Hà Nội 2025 của LHQ về chống tội phạm mạng.',
    militaryLesson:
      'Trong thế kỷ 21, mặt trận thứ năm (Không gian mạng) có thể gây thiệt hại chiến lược tương đương một cuộc không kích mà không cần một viên đạn nào.',
    relatedWarIds: [],
  },
];

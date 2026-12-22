import { EraId } from '../types/history';

export type MilitaryDomain =
  | 'cold-arms-formation'
  | 'cavalry-siege'
  | 'gunpowder-naval'
  | 'mechanized-nuclear'
  | 'modern-ai-drone';

export interface WeaponDoctrineRecord {
  id: string;
  title: string;
  subtitle: string;
  eraId: EraId;
  domain: MilitaryDomain;
  periodDisplay: string;
  originCivilizations: string;
  imageUrl: string;
  imageSource: string;
  specs: {
    rangeOrSpeed: string;
    coreUnit: string;
    counterMeasure: string;
  };
  summary: string;
  tacticalBreakthroughs: string[];
  relatedWarIds: string[];
}

export const MILITARY_DOMAIN_META: Record<
  MilitaryDomain,
  { label: string; badgeClass: string }
> = {
  'cold-arms-formation': {
    label: 'Vũ Khí Lạnh & Đội Hình Bộ Binh Cổ Điển',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'cavalry-siege': {
    label: 'Chiến Xa, Kỵ Binh, Thủy Chiến & Công Thành',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'gunpowder-naval': {
    label: 'Thuốc Súng, Đại Bác & Hải Quân Buồm – Thiết Giáp',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  'mechanized-nuclear': {
    label: 'Cơ Giới Hóa, Không – Hải Quân & Vũ Khí Hạt Nhân',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  },
  'modern-ai-drone': {
    label: 'Tác Chiến Nhân Dân, Phòng Không & Bầy Đàn Drone – AI',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
  },
};

export const WEAPONS_AND_DOCTRINES: WeaponDoctrineRecord[] = [
  {
    id: 'stone-spear-bow-atlatl',
    title: 'Lao Phóng Đòn Bẩy Atlatl & Cung Tên Đá Lửa Thời Đồ Đá',
    subtitle: 'Cuộc cách mạng sát thương tầm xa đầu tiên của loài người',
    eraId: 'stone-age',
    domain: 'cold-arms-formation',
    periodDisplay: '~70.000 TCN – 4.000 TCN',
    originCivilizations: 'Châu Phi (Hang Sibudu), Châu Âu & Thung lũng sông Nile (Jebel Sahaba)',
    imageUrl: '/images/wars/jebel-sahaba.jpg',
    imageSource: 'Tư liệu Khảo cổ Jebel Sahaba & Công cụ Đá lửa Tiền sử',
    specs: {
      rangeOrSpeed: 'Lao phóng Atlatl đạt vận tốc >150 km/h; cung sơ khai bắn hiệu quả 40–70 m',
      coreUnit: 'Nhóm thợ săn – chiến binh bộ tộc cơ động',
      counterMeasure: 'Khiên da thú dày, công sự rào gỗ & địa hình che khuất',
    },
    summary:
      'Việc phát minh đòn bẩy phóng lao và cánh cung đàn hồi giúp con người tích trữ thế năng cơ học để hạ gục mục tiêu từ xa mà không cần giáp lá cà trực diện.',
    tacticalBreakthroughs: [
      'Đầu mũi tên đá lửa vi thạch (microliths) gắn nhựa cây tìm thấy găm trong xương cốt tại nghĩa địa Jebel Sahaba (~11.500 TCN) chứng minh xung đột tập thể có tổ chức đã xuất hiện từ cuối Kỷ Băng Hà.',
      'Chuyển đổi chiến thuật từ đâm cận chiến sang phục kích tầm xa và bao vây hỏa lực tên.',
    ],
    relatedWarIds: ['jebel-sahaba'],
  },
  {
    id: 'bronze-war-chariot-composite-bow',
    title: 'Chiến Xa Hai Bánh Ngựa Kéo & Cung Ghép Composite Thời Đồ Đồng',
    subtitle: '"Xe tăng tốc độ cao" thống trị chiến trường Cận Đông & Thượng Cổ',
    eraId: 'bronze-river',
    domain: 'cavalry-siege',
    periodDisplay: '~1700 TCN – 1100 TCN',
    originCivilizations: 'Ai Cập Tân Vương quốc, Đế chế Hittite, Lưỡng Hà & Nhà Thương Trung Hoa',
    imageUrl: '/images/wars/egyptian-hittite-kadesh.jpg',
    imageSource: 'Phù điêu Pharaoh Ramesses II trên Chiến xa tại Trận Kadesh',
    specs: {
      rangeOrSpeed: 'Tốc độ xung kích 35–40 km/h • Cung ghép sừng–gân–gỗ tầm bắn 180–250 m',
      coreUnit: 'Chiến xa nhẹ Ai Cập (2 người: lái xe + cung thủ) vs Chiến xa nặng Hittite (3 người cầm giáo dài)',
      counterMeasure: 'Địa hình đồi núi gồ ghề, hố chông và đội hình giáo dài bộ binh dày đặc',
    },
    summary:
      'Sự kết hợp giữa bánh xe nan hoa siêu nhẹ, ngựa thuần hóa và cung ghép nhiều lớp (gỗ, sừng trâu, gân thú) tạo nên binh chủng cơ động chủ lực suốt hơn nửa thiên niên kỷ.',
    tacticalBreakthroughs: [
      'Trận Kadesh (1274 TCN) giữa Ramesses II và Vua Hittite Muwatalli II quy tụ tới ~5.000–6.000 chiến xa — trận chiến xe ngựa lớn nhất lịch sử cổ đại.',
      'Đòi hỏi tầng lớp quý tộc chiến binh tập luyện suốt đời và hệ thống hậu cần xưởng đóng xe – trại ngựa quy mô quốc gia.',
    ],
    relatedWarIds: ['battle-of-megiddo', 'battle-of-kadesh'],
  },
  {
    id: 'dongson-crossbow-co-loa',
    title: 'Nỏ Liên Châu Cổ Loa, Vũ Khí Đồng Đông Sơn & Thành Ốc Thủy Quân',
    subtitle: 'Đỉnh cao kỹ thuật quân sự Bách Việt – Âu Lạc thời Đồ Đồng sang Đồ Sắt',
    eraId: 'classical',
    domain: 'cold-arms-formation',
    periodDisplay: 'Thế kỷ 7 TCN – Thế kỷ 2 TCN',
    originCivilizations: 'Văn Lang – Âu Lạc (Việt Nam cổ đại) & Chiến Quốc Đông Á',
    imageUrl: '/images/achievements/bronze-dongson.jpg',
    imageSource: 'Trống đồng & Kỹ thuật Đúc đồng Văn hóa Đông Sơn (Bảo tàng Lịch sử Quốc gia)',
    specs: {
      rangeOrSpeed: 'Lẫy nỏ đồng cơ khí bắn loạt nhiều mũi tên đồng ba cạnh xuyên giáp ở cự ly 100–180 m',
      coreUnit: 'Nỏ thủ phòng thành Cổ Loa, bộ binh giáo–rìu xéo Đông Sơn & thuyền chiến sông nước',
      counterMeasure: 'Phá hỏng cơ cấu lẫy nỏ hoặc vây hãm cắt nguồn tiếp tế lâu dài',
    },
    summary:
      'Khai quật tại Cầu Vực (Thành Cổ Loa, Hà Nội) phát hiện kho gần 10.000 mũi tên đồng ba cạnh đúc hàng loạt bằng khuôn đá nhiều mang cùng lẫy nỏ đồng tinh vi.',
    tacticalBreakthroughs: [
      'Mũi tên đồng Cổ Loa có thiết diện ba cánh tạo độ xoáy ổn định đường bay và vết thương cực hiểm, sản xuất theo tiêu chuẩn hóa công nghiệp cổ đại.',
      'Kết hợp ba vòng thành đất xoáy trôn ốc Cổ Loa nối liền hào nước sông Hoàng tạo thế phòng thủ thủy – bộ liên hoàn.',
    ],
    relatedWarIds: ['qin-unification-wars'],
  },
  {
    id: 'macedonian-phalanx-sarissa',
    title: 'Đội Hình Phalanx Giáo Dài Sarissa & Chiến Thuật "Búa Và Đe"',
    subtitle: 'Cỗ máy nghiền nát Đế chế Ba Tư của Philip II & Alexander Đại đế',
    eraId: 'classical',
    domain: 'cold-arms-formation',
    periodDisplay: '359 TCN – 168 TCN',
    originCivilizations: 'Hy Lạp Cổ điển (Hoplite) & Vương quốc Macedonia',
    imageUrl: '/images/wars/alexander-conquests.jpg',
    imageSource: 'Tranh ghép Mosaic Alexander Đại đế tại Trận Issus',
    specs: {
      rangeOrSpeed: 'Giáo gỗ tần bì Sarissa dài 5,5 – 6,5 m (5 hàng giáo đầu tiên vươn ra trước mặt khối quân)',
      coreUnit: 'Khối bộ binh Syntagma (256 người xếp 16×16) + Kỵ binh nặng quý tộc Companion',
      counterMeasure: 'Tấn công vào hai bên sườn hoặc khe hở đội hình khi di chuyển trên đất gồ ghề (như Lê dương La Mã tại trận Pydna)',
    },
    summary:
      'Bức tường mũi nhọn không thể xuyên thủng từ chính diện đóng vai trò "Chiếc Đe" ghim chặt toàn bộ chủ lực địch để kỵ binh nặng làm "Chiếc Búa" giáng đòn chí mạng từ sườn và sau lưng.',
    tacticalBreakthroughs: [
      'Cho phép 47.000 quân Macedonia của Alexander đánh bại đại quân Ba Tư đông gấp nhiều lần tại Gaugamela (331 TCN).',
      'Khai sinh nguyên lý hiệp đồng binh chủng (Combined Arms) kinh điển của học thuyết quân sự phương Tây.',
    ],
    relatedWarIds: ['greco-persian-wars', 'alexander-conquests'],
  },
  {
    id: 'roman-legion-manipular-siege',
    title: 'Quân Đoàn Lê Dương La Mã (Roman Legion) & Công Nghệ Công Thành',
    subtitle: 'Đội hình ô bàn cờ linh hoạt cùng kỹ năng xây dựng chiến lũy trong một đêm',
    eraId: 'classical',
    domain: 'cold-arms-formation',
    periodDisplay: 'Thế kỷ 3 TCN – Thế kỷ 5 SCN',
    originCivilizations: 'Cộng hòa & Đế chế La Mã',
    imageUrl: '/images/wars/gallic-wars.jpg',
    imageSource: 'Chiến dịch vây thành Alesia của Quân đoàn Julius Caesar',
    specs: {
      rangeOrSpeed: 'Lao phóng Pilum (cong oằn khi cắm vào khiên địch) 30 m + Kiếm ngắn Gladius cận chiến',
      coreUnit: 'Quân đoàn ~5.000 chiến binh chuyên nghiệp chia thành 10 Cohort linh hoạt & Đội hình Mai rùa Testudo',
      counterMeasure: 'Kỵ cung du mục bắn tỉa ngoài tầm (Parthia tại Carrhae) hoặc phục kích rừng rậm (Teutoburg)',
    },
    summary:
      'Khác với khối Phalanx cứng nhắc, Quân đoàn La Mã chia thành các đơn vị chiến thuật nhỏ tự chủ, vừa chiến đấu vừa là những kỹ sư công binh siêu hạng.',
    tacticalBreakthroughs: [
      'Trong trận Alesia (52 TCN), Julius Caesar cho quân đoàn đắp hai vòng chiến lũy kép dài tổng cộng 35 km chỉ trong vài tuần để vừa vây 80.000 quân Gaul bên trong vừa đánh bại 250.000 viện binh bên ngoài!',
      'Tích hợp pháo bắn đá xoắn dây gân Ballista, máy ném đá Onager và cầu thang công thành di động.',
    ],
    relatedWarIds: ['second-punic-war', 'julius-caesar-wars', 'teutoburg-forest'],
  },
  {
    id: 'bach-dang-naval-stakes-dai-viet',
    title: 'Thủy Chiến Trận Địa Cọc Ngầm Bạch Đằng, Thủy Triều & Hỏa Công Đại Việt',
    subtitle: 'Tuyệt đỉnh nghệ thuật lợi dụng địa hình sông biển đánh bại các hạm đội đế quốc',
    eraId: 'medieval',
    domain: 'cavalry-siege',
    periodDisplay: '938 (Ngô Quyền), 981 (Lê Hoàn) & 1288 (Hưng Đạo Đại Vương)',
    originCivilizations: 'Đại Việt (Việt Nam)',
    imageUrl: '/images/wars/dai-viet-mongol-wars.jpg',
    imageSource: 'Trận địa cọc gỗ Bạch Đằng (Di tích Quốc gia Đặc biệt Bãi cọc Cao Quỳ – Yên Giang)',
    specs: {
      rangeOrSpeed: 'Nhử địch lúc nước triều cường che khuất đầu cọc bịt sắt, phản công tổng lực đúng khoảnh khắc nước ròng chảy xiết',
      coreUnit: 'Thuyền chiến nhẹ Mông Đồng cơ động nhanh, bè lửa hỏa công & quân mai phục hai bờ',
      counterMeasure: 'Hầu như vô phương cứu vãn khi chiến thuyền đáy sâu nặng nề đã lọt vào bãi cọc lúc triều rút',
    },
    summary:
      'Ba lần trên cùng một dòng sông cửa biển, người Việt đã biến quy luật thủy văn tự nhiên thành chiếc bẫy hủy diệt toàn bộ hạm đội xâm lược Nam Hán và Nguyên – Mông.',
    tacticalBreakthroughs: [
      'Kết hợp tính toán thiên văn – thủy triều chính xác đến từng khắc đồng hồ với chiến thuật thuyền nhẹ khiêu chiến giả thua nhử chiến hạm lớn vào đúng bãi cọc lim/táu vát nhọn.',
      'Trong trận Bạch Đằng ngày 09/04/1288, quân nhà Trần tiêu diệt và bắt sống trọn vẹn hơn 400 chiến thuyền cùng toàn bộ bộ chỉ huy thủy quân Nguyên (Ô Mã Nhi, Phàn Tiếp).',
    ],
    relatedWarIds: ['bach-dang-938', 'dai-viet-mongol-wars'],
  },
  {
    id: 'mongol-horse-archers-tumen',
    title: 'Kỵ Cung Thảo Nguyên Mông Cổ & Học Thuyết Cơ Động Chiều Sâu Tumen',
    subtitle: 'Bậc thầy chiến tranh tâm lý, thông tin trinh sát và bao vây liên lục địa',
    eraId: 'medieval',
    domain: 'cavalry-siege',
    periodDisplay: '1206 – 1368',
    originCivilizations: 'Đế quốc Mông Cổ (Thành Cát Tư Hãn, Tốc Bất Đài)',
    imageUrl: '/images/wars/mongol-conquests.jpg',
    imageSource: 'Tranh minh họa Kỵ cung Mông Cổ trong Jami al-Tawarikh',
    specs: {
      rangeOrSpeed: 'Mỗi kỵ sĩ dẫn theo 3–5 ngựa dự bị, hành quân thần tốc 100–130 km/ngày • Cung composite lực kéo 100–160 lbs tầm xa >300 m',
      coreUnit: 'Vạn hộ Tumen (10.000 kỵ binh tổ chức hệ thập phân nghiêm ngặt) + Công binh công thành đa quốc gia',
      counterMeasure: 'Chiến tranh vườn không nhà trống cắt hậu cần kết hợp địa hình sông rạch nhiệt đới (như Đại Việt nhà Trần!)',
    },
    summary:
      'Đội quân tiền công nghiệp vận hành với tư duy chiến dịch hiện đại: tiến quân thành nhiều cánh cách nhau hàng trăm dặm nhưng hội quân đúng ngày giờ nhờ cờ hiệu và trạm ngựa.',
    tacticalBreakthroughs: [
      'Chiến thuật "Giả thua rút chạy Mangudai" kéo giãn đội hình hiệp sĩ châu Âu hoặc kỵ binh Trung Đông suốt nhiều ngày trước khi quay đầu phục kích tiêu diệt.',
      'Nhanh chóng tiếp thu máy bắn đá đối trọng Trebuchet Hồi giáo và thuốc súng Trung Hoa để hạ các thành trì kiên cố nhất Á – Âu.',
    ],
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
  },
  {
    id: 'english-longbow-heavy-knights',
    title: 'Hiệp Sĩ Thiết Giáp Châu Âu & Cơn Mưa Tên Cung Dài Anh (Longbow)',
    subtitle: 'Sự chấm dứt ưu thế tuyệt đối của kỵ binh quý tộc phong kiến tại Crécy & Agincourt',
    eraId: 'medieval',
    domain: 'cold-arms-formation',
    periodDisplay: 'Thế kỷ 11 – Thế kỷ 15',
    originCivilizations: 'Tây Âu Phong kiến (Anh – xứ Wales & Pháp)',
    imageUrl: '/images/wars/hundred-years-war.jpg',
    imageSource: 'Biên niên sử Froissart – Trận Crécy (1346) trong Chiến tranh Trăm Năm',
    specs: {
      rangeOrSpeed: 'Cung gỗ thủy tùng (Yew Longbow) dài 1,8–2 m bắn 10–12 phát/phút, tầm xa 250–300 m với đầu tên xuyên giáp Bodkin',
      coreUnit: 'Cung thủ bình dân Anh cắm cọc nhọn phòng ngự đối đầu Kỵ binh Hiệp sĩ mặc giáp tấm thép (Plate Armor)',
      counterMeasure: 'Pháo binh dã chiến tầm xa (như quân Pháp của anh em nhà Bureau dùng đánh bại cung thủ Anh tại trận Castillon 1453!)',
    },
    summary:
      'Cuộc đối đầu xã hội – quân sự tiêu biểu nhất Trung Cổ châu Âu: những nông dân tự do Anh luyện bắn cung từ nhỏ đã quật ngã tầng lớp hiệp sĩ quý tộc Pháp đắt giá nhất lục địa.',
    tacticalBreakthroughs: [
      'Tại Agincourt (1415), ~6.000 quân Anh (80% là cung thủ Longbow) tận dụng bùn lầy và rừng hẹp hai sườn bắn gục hàng nghìn hiệp sĩ Pháp.',
      'Thúc đẩy châu Âu rèn giáp thép tấm cong làm trượt mũi tên và nhanh chóng chuyển sang vũ khí hỏa khí.',
    ],
    relatedWarIds: ['norman-conquest-1066', 'hundred-years-war'],
  },
  {
    id: 'gunpowder-cannon-than-co',
    title: 'Đại Bác Công Thành Hạng Nặng, Súng Thần Cơ & Thần Cơ Doanh',
    subtitle: 'Hỏa khí thuốc súng đánh sập tường thành Trung Cổ từ Á sang Âu',
    eraId: 'early-modern',
    domain: 'gunpowder-naval',
    periodDisplay: 'Cuối Thế kỷ 14 – Thế kỷ 16',
    originCivilizations: 'Đại Ngu – Đại Việt (Hồ Nguyên Trừng), Nhà Minh, Đế quốc Ottoman & Châu Âu',
    imageUrl: '/images/wars/fall-of-constantinople.jpg',
    imageSource: 'Đại pháo Basilic công phá tường thành Constantinople năm 1453',
    specs: {
      rangeOrSpeed: 'Đại pháo đồng Ottoman dài 8 m bắn đạn đá nặng 500–600 kg đi xa 1,6 km • Súng Thần Cơ bắn đạn ghém/đạn chì xuyên giáp',
      coreUnit: 'Binh đoàn hỏa khí chuyên trách đầu tiên thế giới (Thần Cơ Doanh do Hồ Nguyên Trừng tham gia sáng lập) & Pháo binh công thành',
      counterMeasure: 'Pháo đài ngôi sao thấp dày đắp đất nghiêng (Trace Italienne) hấp thụ chấn động đạn đại bác',
    },
    summary:
      'Tiếng gầm của đại bác năm 1453 trước bức tường thành 1.000 năm tuổi Constantinople đã tuyên bố cáo chung cho thời đại thành cao hào sâu cổ trung đại.',
    tacticalBreakthroughs: [
      'Kỹ sư quân sự người Việt Hồ Nguyên Trừng chế tạo Súng Thần Cơ và thuyền chiến hai tầng Cổ Lâu (tầng trên chèo, tầng dưới đặt pháo); sau được nhà Minh trọng dụng lập nên "Thần Cơ Doanh" — binh chủng súng pháo chuyên biệt đầu tiên và được thờ làm Thần Hỏa Khí.',
      'Buộc toàn bộ nghệ thuật kiến trúc quân sự thế giới phải chuyển sang thành lũy pháo đài đa giác ngôi sao (như kinh thành Huế thời Gia Long – Minh Mạng tiếp thu mô hình Vauban).',
    ],
    relatedWarIds: ['jingnan-campaign', 'lam-son-uprising', 'fall-of-constantinople'],
  },
  {
    id: 'turtle-ship-ship-of-the-line',
    title: 'Quy Thuyền Bọc Sắt (Geobukseon) & Chiến Hạm Tuyến Đại Bác Nhiều Boong',
    subtitle: 'Cuộc cách mạng pháo hạm thống trị đại dương thế kỷ 16 – 18',
    eraId: 'early-modern',
    domain: 'gunpowder-naval',
    periodDisplay: '1592 – 1805',
    originCivilizations: 'Triều Tiên Joseon (Đô đốc Yi Sun-sin) & Hải quân Hoàng gia châu Âu (Anh, Tây Ban Nha, Pháp, Hà Lan)',
    imageUrl: '/images/wars/imjin-war.jpg',
    imageSource: 'Hạm đội Quy thuyền của Đô đốc Yi Sun-sin trong Hải chiến Imjin',
    specs: {
      rangeOrSpeed: 'Chiến hạm tuyến hạng nhất (như HMS Victory tại Trafalgar) trang bị 100–120 khẩu đại bác bắn mạn (broadside)',
      coreUnit: 'Chiến thuyền bọc gai sắt Quy thuyền (Đông Á) & Chiến hạm buồm 3 cột đội hình hàng dọc (Line of Battle)',
      counterMeasure: 'Hỏa thuyền cảm tử, pháo bờ biển nung đạn đỏ và sau này là tàu hơi nước bọc thép',
    },
    summary:
      'Hải chiến chuyển hẳn từ áp sát nhảy sang tàu địch đánh kiếm sang đấu hỏa lực đại bác tầm xa theo đội hình kỷ luật nghiêm ngặt.',
    tacticalBreakthroughs: [
      'Quy thuyền của Đô đốc Yi Sun-sin bọc mui kín gắn chông sắt ngăn bộ binh Samurai Nhật nhảy lên boong, kết hợp đầu rồng phun khói lưu huỳnh và đại bác bốn phía lập kỷ lục 23 trận hải chiến toàn thắng.',
      'Chiến thuật cắt ngang đội hình chữ T của Đô đốc Horatio Nelson tại Trafalgar (1805) xác lập bá quyền biển cả 100 năm cho Hải quân Anh.',
    ],
    relatedWarIds: ['seven-years-war', 'napoleonic-wars'],
  },
  {
    id: 'napoleonic-corps-system',
    title: 'Quân Đoàn Độc Lập Cơ Động (Corps d’Armée) & Pháo Binh Tập Trung Napoleon',
    subtitle: '"Hành quân phân tán, tác chiến hợp vây" — Mẫu mực chiến dịch cận đại',
    eraId: 'industrial-19c',
    domain: 'gunpowder-naval',
    periodDisplay: '1792 – 1815 (Tương đồng thiên tài hành quân thần tốc của Hoàng đế Quang Trung 1789)',
    originCivilizations: 'Đệ Nhất Cộng hòa & Đế chế Pháp (Napoleon Bonaparte) • Đại Việt Tây Sơn (Quang Trung)',
    imageUrl: '/images/wars/napoleonic-wars.jpg',
    imageSource: 'Hoàng đế Napoleon điều hành Quân đoàn tại Trận Austerlitz (1805)',
    specs: {
      rangeOrSpeed: 'Mỗi Quân đoàn 20.000–30.000 quân có đủ bộ–kỵ–pháo tự chiến đấu độc lập 24–48 giờ chờ các quân đoàn lân cận khép vòng vây',
      coreUnit: 'Tổng động viên toàn dân (Levée en masse), Đại khẩu đội pháo binh cơ động Gribeauval & Kỵ binh Thiết giáp Cuirassier',
      counterMeasure: 'Chiến tranh tiêu hao chiều sâu lãnh thổ (Chiến dịch Nga 1812) và du kích nhân dân (Bán đảo Iberia)',
    },
    summary:
      'Phá vỡ lối hành quân một khối chậm chạp thời phong kiến: các quân đoàn chia làm nhiều ngả đi trên các tuyến đường song song rồi bất ngờ hội tụ tiêu diệt chủ lực địch.',
    tacticalBreakthroughs: [
      'Chế độ nghĩa vụ quân sự quốc dân nâng quy mô quân đội châu Âu từ vài vạn lính đánh thuê lên hàng trăm nghìn chiến binh chiến đấu vì Tổ quốc.',
      'Tại phương Đông năm 1789, Hoàng đế Quang Trung cũng vận dụng đỉnh cao hành quân thần tốc 5 đạo quân hiệp đồng cùng voi chiến gắn đại bác phá tan 29 vạn quân Thanh chỉ trong 5 ngày Tết.',
    ],
    relatedWarIds: ['tay-son-qing-war-1789', 'napoleonic-wars'],
  },
  {
    id: 'trench-machinegun-artillery-wwi',
    title: 'Chiến Hào Dây Thép Gai, Súng Máy Maxim, Pháo Hạng Nặng & Xe Tăng Sơ Khai',
    subtitle: 'Hỏa lực công nghiệp hóa nghiền nát học thuyết xung phong cổ điển trong Thế chiến I',
    eraId: 'twentieth-century',
    domain: 'mechanized-nuclear',
    periodDisplay: '1914 – 1918',
    originCivilizations: 'Các cường quốc Công nghiệp Âu – Mỹ (Anh, Pháp, Đức, Nga, Mỹ)',
    imageUrl: '/images/wars/world-war-i-2.jpg',
    imageSource: 'Chiến tranh Chiến hào & Xe tăng Mark của Anh trong Thế chiến I',
    specs: {
      rangeOrSpeed: 'Súng máy làm mát bằng nước bắn 600 viên/phút • Pháo binh gây ra ~70% tổng thương vong mặt trận Tây Âu',
      coreUnit: 'Hệ thống chiến hào sâu nhiều tuyến, Pháo bắn gián tiếp màn đạn di động, Tàu ngầm U-boat & Xe tăng Mark I (1916)',
      counterMeasure: 'Tiểu đội xung kích thâm nhập Stormtrooper và hiệp đồng Xe tăng – Máy bay cường kích – Vô tuyến điện',
    },
    summary:
      'Khi sức sát thương của súng máy và pháo rãnh xoắn vượt xa khả năng cơ động của đôi chân người lính và ngựa, cả mặt trận châu Âu dài 700 km chìm vào bế tắc đẫm máu.',
    tacticalBreakthroughs: [
      'Lần đầu tiên chiến tranh mở rộng sang không gian ba chiều: không chiến trên bầu trời, tàu ngầm dưới lòng đại dương và chiến tranh hóa học.',
      'Sự ra đời của xe tăng bánh xích vượt chiến hào tại trận Somme (09/1916) và Cambrai (1917) đặt viên gạch đầu tiên cho chiến tranh cơ giới hiện đại.',
    ],
    relatedWarIds: ['american-civil-war', 'russo-japanese-war', 'world-war-i'],
  },
  {
    id: 'blitzkrieg-carrier-warfare-wwii',
    title: 'Chiến Tranh Cơ Giới Chiều Sâu – Blitzkrieg, Tàu Sân Bay & Radar',
    subtitle: 'Động cơ đốt trong, vô tuyến điện và không quân hải quân định đoạt Thế chiến II',
    eraId: 'twentieth-century',
    domain: 'mechanized-nuclear',
    periodDisplay: '1939 – 1945',
    originCivilizations: 'Liên Xô (Học thuyết Tác chiến Chiều sâu), Đức, Hoa Kỳ, Anh & Nhật Bản',
    imageUrl: '/images/wars/pearl-harbor-1941.jpg',
    imageSource: 'Không đoàn Tàu sân bay Thái Bình Dương & Tác chiến Cơ giới Thế chiến II',
    specs: {
      rangeOrSpeed: 'Sư đoàn thiết giáp đột phá 60–100 km/ngày • Không đoàn tàu sân bay giáng đòn ở cự ly >400 km ngoài tầm mắt hạm đội',
      coreUnit: 'Tập đoàn quân Xe tăng (T-34, Panther, Sherman), Máy bay bổ nhào/chiến lược & Nhóm tác chiến Tàu sân bay',
      counterMeasure: 'Phòng ngự chiều sâu nhiều vành đai chống tăng (như Vòng cung Kursk 1943) kết hợp Radar & giải mã tình báo (Enigma/Magic)',
    },
    summary:
      'Khôi phục tính cơ động trên quy mô lục địa và đại dương: mũi nhọn xe tăng liên lạc vô tuyến phối hợp chặt chẽ với không quân chọc thủng hậu phương, trong khi tàu sân bay soán ngôi thiết giáp hạm.',
    tacticalBreakthroughs: [
      'Các trận Trân Châu Cảng (1941), Biển San Hô và Midway (1942) mở ra kỷ nguyên hai hạm đội tiêu diệt nhau mà không một chiến hạm nào nhìn thấy nhau bằng mắt thường.',
      'Học thuyết "Tác chiến Chiều sâu" (Deep Battle – Liên Xô, Chiến dịch Bagration 1944) phối hợp hàng vạn xe tăng, pháo phản lực Katyusha và không quân bẻ gãy hoàn toàn xương sống Wehrmacht.',
    ],
    relatedWarIds: ['pearl-harbor-pacific-opening', 'world-war-ii'],
  },
  {
    id: 'peoples-war-sam-air-defense-vietnam',
    title: 'Nghệ Thuật Chiến Tranh Nhân Dân & Thế Trận Phòng Không Ba Thứ Quân Việt Nam',
    subtitle: 'Kết hợp sức mạnh toàn dân, hậu cần chiến lược Trường Sơn với tên lửa – radar hiện đại',
    eraId: 'twentieth-century',
    domain: 'modern-ai-drone',
    periodDisplay: '1945 – 1975',
    originCivilizations: 'Việt Nam (Chủ tịch Hồ Chí Minh, Đại tướng Võ Nguyên Giáp)',
    imageUrl: '/images/wars/vietnam-war-2.jpg',
    imageSource: 'Tư liệu Chiến dịch Điện Biên Phủ & Thế trận Phòng không Việt Nam',
    specs: {
      rangeOrSpeed: 'Mạng lưới đường Trường Sơn dài >20.000 km • Lưới lửa phòng không nhiều tầng từ súng bộ binh đến tên lửa SAM-2 & tiêm kích MiG-21',
      coreUnit: 'Ba thứ quân (Bộ đội Chủ lực – Bộ đội Địa phương – Dân quân Tự vệ) phối hợp chiến tranh du kích với binh đoàn cơ giới hợp thành',
      counterMeasure: 'Làm vô hiệu hóa ưu thế tuyệt đối về trực thăng vận, bom rải thảm và tác chiến điện tử của siêu cường quân sự',
    },
    summary:
      'Một trong những học thuyết quân sự độc đáo và hiệu quả nhất thế kỷ 20: lấy nhỏ thắng lớn, biến mỗi làng xã và cánh rừng thành trận địa thiên la địa võng, tiến lên tác chiến hiệp đồng quân binh chủng quy mô lớn năm 1975.',
    tacticalBreakthroughs: [
      'Tại Điện Biên Phủ (1954), phương châm "Đánh chắc, tiến chắc" cùng hệ thống hàng trăm cây số giao thông hào siết cổ tập đoàn cứ điểm mạnh nhất Đông Dương.',
      'Tháng 12/1972, bộ đội Tên lửa – Radar – Không quân Việt Nam sáng tạo cách đánh vạch nhiễu tìm thù hạ gục pháo đài bay chiến lược B-52 trong chiến dịch "Hà Nội – Điện Biên Phủ trên không".',
    ],
    relatedWarIds: ['first-indochina-war', 'vietnam-war'],
  },
  {
    id: 'nuclear-triad-stealth-precision',
    title: 'Bộ Ba Răn Đe Hạt Nhân (Nuclear Triad), Vũ Khí Dẫn Đường Chính Xác & Tàng Hình',
    subtitle: 'Cân bằng hủy diệt lẫn nhau (MAD) và cuộc cách mạng vi điện tử quân sự',
    eraId: 'twentieth-century',
    domain: 'mechanized-nuclear',
    periodDisplay: '1945 – 2000',
    originCivilizations: 'Hoa Kỳ, Liên Xô / Nga, Anh, Pháp, Trung Quốc',
    imageUrl: '/images/achievements/relativity-einstein.jpg',
    imageSource: 'Kỷ nguyên Năng lượng Nguyên tử, Tên lửa Chiến lược & Định vị Vệ tinh GPS',
    specs: {
      rangeOrSpeed: 'Tên lửa đạn đạo liên lục địa ICBM bay Mach 23 tầm bắn >13.000 km • Bom/tên lửa dẫn đường laser–GPS sai số CEP < 3 mét',
      coreUnit: 'Bộ ba Hạt nhân (ICBM hầm phóng + Tàu ngầm hạt nhân mang SLBM + Máy bay ném bom chiến lược) & Không quân Tàng hình',
      counterMeasure: 'Hiệp ước kiểm soát vũ khí chiến lược, lá chắn phòng thủ tên lửa ngoài khí quyển & phân tán hầm ngầm kiên cố',
    },
    summary:
      'Sức công phá hàng megaton của vũ khí nhiệt hạch khiến chiến tranh tổng lực trực tiếp giữa các siêu cường trở thành tự sát chung, đồng thời chip bán dẫn và vệ tinh GPS khai sinh chiến tranh chính xác từ Chiến tranh Vùng Vịnh 1991.',
    tacticalBreakthroughs: [
      'Một tàu ngầm hạt nhân chiến lược ẩn dưới đáy đại dương mang hỏa lực vượt tổng lượng thuốc nổ toàn bộ Thế chiến II cộng lại, đảm bảo khả năng đánh trả thứ hai (Second-strike capability).',
      'Trong Chiến dịch Bão táp Sa mạc (1991), máy bay tàng hình F-117 và tên lửa hành trình Tomahawk tê liệt hệ thống chỉ huy đối phương ngay trong những giờ đầu tiên.',
    ],
    relatedWarIds: ['korean-war', 'six-day-war', 'gulf-war-1991'],
  },
  {
    id: 'drone-swarm-hypersonic-ai-2026',
    title: 'Tác Chiến Đa Miền Thế Kỷ 21: Bầy Đàn UAV/Drone, Tên Lửa Siêu Vượt Âm & AI Quân Sự',
    subtitle: 'Chiến trường trong suốt thời gian thực từ Nagorno-Karabakh, Nga – Ukraine đến Trung Đông 2025–2026',
    eraId: 'twenty-first-century',
    domain: 'modern-ai-drone',
    periodDisplay: '2020 – 12/2026',
    originCivilizations: 'Toàn cầu (Hoa Kỳ, Nga, Ukraine, Trung Quốc, Israel, Iran, Thổ Nhĩ Kỳ...)',
    imageUrl: '/images/wars/russia-ukraine-war.jpg',
    imageSource: 'Tác chiến UAV/FPV, Phòng thủ Tên lửa Đa tầng & Tác chiến Điện tử Hiện đại',
    specs: {
      rangeOrSpeed: 'Tên lửa siêu vượt âm (Hypersonic) cơ động ở tốc độ Mach 6 – Mach 12 • Hàng triệu Drone FPV cáp quang/AI chi phí thấp phủ kín tiền tuyến',
      coreUnit: 'Tổ hợp Trinh sát Vệ tinh – UAV tự hành – Xuồng không người lái (USV), Lá chắn Phòng thủ Tên lửa đa tầng (Arrow-3, Patriot, S-400, Iron Beam laser) & Tác chiến Điện tử – Không gian mạng',
      counterMeasure: 'Vũ khí năng lượng định hướng (Laser công suất cao, Vi ba chống bầy đàn drone), gây nhiễu phổ điện từ & ngụy trang phân tán ngầm',
    },
    summary:
      'Bước ngoặt quân sự lớn nhất kể từ sau xe tăng và tàu sân bay: bầu trời tầm thấp ngập tràn cảm biến không người lái và AI nhận diện mục tiêu khiến mọi hoạt động tập kết xe tăng – thiết giáp lộ thiên đều bị phát hiện và tấn công chỉ sau vài phút.',
    tacticalBreakthroughs: [
      'Sự đối lập chi phí phi đối xứng: một chiếc FPV Drone hoặc xuồng tự sát không người lái giá vài nghìn USD có thể vô hiệu hóa xe tăng chủ lực hoặc tàu hộ vệ tên lửa trị giá hàng chục đến hàng trăm triệu USD.',
      'Các cuộc xung đột năm 2024–2026 chứng kiến những trận đấu tên lửa đạn đạo – siêu vượt âm – UAV tầm xa quy mô hàng trăm quả mỗi đợt đối đầu trực tiếp với lưới đánh chặn ngoài tầng khí quyển và vũ khí laser quang học.',
    ],
    relatedWarIds: [
      'nagorno-karabakh-2020',
      'russia-ukraine-war',
      'operation-sindoor-2025',
      'iran-israel-us-wars-2025-2026',
    ],
  },
];

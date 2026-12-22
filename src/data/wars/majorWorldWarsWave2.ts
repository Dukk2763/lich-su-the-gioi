import { WarRecord } from '../../types/history';

export const MAJOR_WORLD_WARS_WAVE2: WarRecord[] = [
  // =========================================================================
  // 1. CHIẾN TRANH KALINGA CỦA ASHOKA ĐẠI ĐẾ (261 TCN)
  // =========================================================================
  {
    id: 'kalinga-war-ashoka',
    name: 'Chiến Tranh Kalinga Của Hoàng Đế Ashoka Đại Đế',
    englishName: 'Kalinga War (Maurya Empire vs. State of Kalinga)',
    eraId: 'classical',
    scale: 'major',
    region: 'Bờ Đông Tiểu lục địa Ấn Độ (Vùng Odisha / Kalinga & Sông Daya)',
    startYear: -262,
    endYear: -261,
    dateDisplay: '262 – 261 TCN',
    durationDisplay: '~1 năm giao tranh tổng lực đẫm máu',
    durationDays: 365,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Chế Maurya (Kinh đô Pataliputra / Hoa Thị Thành)',
        badge: 'Đế chế Maurya (Ashoka)',
        commanders: ['Hoàng đế Ashoka Đại đế (A Dục Vương)'],
        troopStrength: '~400.000 – 600.000 bộ binh, 30.000 kỵ binh & ~9.000 tượng binh chiến đấu',
        casualties: '~10.000 – 25.000 binh sĩ Maurya tử trận (theo Bia đá Sắc chỉ 13)',
        equipmentLosses: 'Thiệt hại nặng lực lượng voi chiến tiên phong khi vượt sông Daya',
      },
      sideB: {
        name: 'Nhà Nước Cộng Hòa – Quân Chủ Kalinga (Odisha Cổ)',
        badge: 'Vương quốc Kalinga',
        commanders: ['Quốc vương & Hội đồng Tướng lĩnh Kalinga (Dhauli – Toshali)'],
        troopStrength: '~60.000 bộ binh, 1.000 kỵ binh, 700 tượng binh cùng hàng trăm nghìn dân binh tự vệ',
        casualties: '100.000 người tử trận trên chiến trường & 150.000 người bị bắt lưu đày (Sắc chỉ Đá số XIII)',
        equipmentLosses: 'Kinh thành Toshali thất thủ, toàn bộ bờ biển Kalinga sáp nhập vào Maurya',
      },
    },
    stats: {
      totalTroopsMobilized: '~500.000 – 670.000 quân hai bên',
      troopsNumeric: 560000,
      totalDeathsEstimate: '~150.000 – 200.000 quân dân tử trận và chết vì dịch bệnh sau chiến dịch',
      deathsNumeric: 175000,
      civilianToll: '150.000 cư dân Kalinga bị cưỡng bức di dời, hàng vạn gia đình ly tán được chính Ashoka khắc bia hối hận',
      materialAndEconomicCost: 'Kiểm soát hoàn toàn tuyến hàng hải Vịnh Bengal – Đông Nam Á, nhưng cái giá nhân mạng làm rung chuyển lương tri vị Hoàng đế chiến thắng',
      dailyDeathRateEstimate: 'Trận quyết chiến bên đồi Dhauli nhuộm đỏ dòng sông Daya chỉ trong vài ngày',
    },
    weaponsAndTactics: [
      'Đội hình Tứ binh Ấn Độ cổ đại (**Chaturanga**): Tượng binh bọc giáp sắt làm mũi đột kích, Chiến xa bốn ngựa, Kỵ binh và Bộ binh cung dài tre lớn',
      'Kháng chiến toàn dân không đầu hàng của Kalinga buộc quân Maurya phải đánh giáp lá cà từng thành lũy',
      'Cuộc chiến duy nhất trong lịch sử cổ đại khiến vị Hoàng đế chiến thắng từ bỏ hoàn toàn bạo lực chinh phạt (**Digvijaya**) để chuyển sang chinh phục bằng Chính pháp (**Dhammavijaya**)',
    ],
    causes: 'Kalinga là quốc gia độc lập giàu mạnh cuối cùng trên bờ Vịnh Bengal nắm giữ thương lộ hàng hải Đông Nam Á mà cả Chandragupta lẫn Bindusara trước đó chưa khuất phục được.',
    phases: [
      {
        phaseTitle: 'Đại Quân Maurya Nam Tiến Từ Pataliputra (262 TCN)',
        period: '262 TCN',
        description: 'Năm thứ 8 sau lễ đăng cơ, Hoàng đế Ashoka thân chinh dẫn đại quân Maurya vượt đồng bằng sông Hằng tiến xuống bình nguyên ven biển Kalinga.'
      },
      {
        phaseTitle: 'Quyết Chiến Đồi Dhauli & Dòng Sông Daya Đẫm Máu (261 TCN)',
        period: '261 TCN',
        description: 'Trên cánh đồng dưới chân đồi Dhauli cạnh dòng sông Daya (gần Bhubaneswar ngày nay), quân dân Kalinga chiến đấu tới người cuối cùng trước hàng nghìn voi chiến Maurya, để lại 100.000 thi thể trên chiến địa.'
      },
      {
        phaseTitle: 'Sự Thức Tỉnh Lương Tri & Sắc Chỉ Đá Số XIII (Sau 261 TCN)',
        period: '261 – 232 TCN',
        description: 'Chứng kiến thảm cảnh bên sông Daya, Ashoka quy y Phật giáo, dựng trụ đá Sư tử và truyền bá Phật pháp ra Sri Lanka, Trung Á và vùng Địa Trung Hải Hy Lạp hóa.'
      }
    ],
    outcome: 'Đế chế Maurya thôn tính Kalinga, đạt đỉnh cao lãnh thổ rộng nhất lịch sử Tiểu lục địa Ấn Độ (~5 triệu km²); Hoàng đế Ashoka chấm dứt vĩnh viễn chiến tranh xâm lược.',
    historicalImpact: 'Biến Phật giáo từ một giáo phái vùng lưu vực sông Hằng trở thành tôn giáo thế giới; Trụ đá Sư tử của Ashoka trở thành Quốc huy Cộng hòa Ấn Độ hiện đại.',
    keyBattles: [
      {
        name: 'Trận Đồi Dhauli & Bờ Sông Daya (Gần Bhubaneswar, Odisha)',
        date: '261 TCN',
        lat: 20.192,
        lng: 85.839,
        combatants: 'Đại quân Đế chế Maurya (Ashoka) vs Quân chủ lực & dân binh Kalinga',
        casualties: '~100.000 người Kalinga & >10.000 quân Maurya tử trận',
        summary: 'Trận đánh đẫm máu bậc nhất thời Cổ đại Ấn Độ và là nơi Ashoka khắc Sắc chỉ Hòa bình trên vách đá Dhauli.'
      },
      {
        name: 'Hạ Kinh Đô Toshali & Cảng Tamralipti',
        date: '261 TCN',
        lat: 20.25,
        lng: 85.86,
        combatants: 'Quân đoàn Maurya vs Thành phòng Kalinga',
        casualties: '150.000 tù binh và cư dân bị áp giải',
        summary: 'Hoàn tất quyền kiểm soát toàn bộ duyên hải Vịnh Bengal của Đế chế Maurya.'
      }
    ],
    mapConfig: {
      center: [22.4, 85.4],
      zoom: 5,
      theaters: [
        {
          name: 'Kinh đô Pataliputra (Trung tâm Đế chế Maurya)',
          lat: 25.61,
          lng: 85.14,
          radiusKm: 180,
          side: 'A',
          description: 'Bàn đạp xuất binh của Hoàng đế Ashoka Đại đế từ lưu vực sông Hằng.'
        },
        {
          name: 'Chiến trường Kalinga – Đồi Dhauli & Sông Daya',
          lat: 20.19,
          lng: 85.84,
          radiusKm: 170,
          side: 'B',
          description: 'Tâm điểm quyết chiến và là nơi dựng Bia đá Sắc chỉ Hòa bình của Ashoka.'
        }
      ],
      movements: [
        {
          label: '262–261 TCN: Đại quân Maurya từ Pataliputra vượt Jharkhand tiến xuống hạ thành Toshali & đồi Dhauli',
          from: [25.61, 85.14],
          waypoints: [[23.6, 85.5], [21.5, 85.8]],
          to: [20.19, 85.84],
          side: 'A',
          year: '261 TCN'
        }
      ]
    }
  },

  // =========================================================================
  // 2. NỘI CHIẾN LA MÃ CỦA JULIUS CAESAR (49 – 45 TCN)
  // =========================================================================
  {
    id: 'caesar-civil-war',
    name: 'Nội Chiến La Mã Của Julius Caesar (Vượt Sông Rubicon & Trận Pharsalus)',
    englishName: "Caesar's Civil War (49–45 BC)",
    eraId: 'classical',
    scale: 'major',
    region: 'Toàn vùng Địa Trung Hải (Ý, Tây Ban Nha, Hy Lạp, Ai Cập, Bắc Phi)',
    startYear: -49,
    endYear: -45,
    dateDisplay: '10/01/49 TCN – 17/03/45 TCN',
    durationDisplay: '4 năm 2 tháng cơ động liên lục địa Âu – Phi – Á',
    durationDays: 1527,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Phe Bình Dân (Populares) — Quân Đoàn Tinh Nhuệ Của Julius Caesar',
        badge: 'Quân đoàn Julius Caesar',
        commanders: ['Gaius Julius Caesar', 'Marcus Antonius (Mark Antony)', 'Decimus Brutus'],
        troopStrength: 'Khởi đầu với 1 Quân đoàn XIII (5.000 người) vượt Rubicon; tổng huy động ~90.000 – 120.000 quân Lê dương thiện chiến xứ Gaul',
        casualties: '~15.000 – 20.000 quân Lê dương tử trận qua các chiến dịch Ý, Hy Lạp, Ai Cập, châu Phi, Tây Ban Nha',
        equipmentLosses: 'Thiệt hại nặng tại trận công kích hào lũy Dyrrhachium (07/48 TCN)',
      },
      sideB: {
        name: 'Phe Quý Tộc Viện Nguyên Lão (Optimates) — Liên Quân Pompey Vĩ Đại',
        badge: 'Viện Nguyên lão & Pompey',
        commanders: ['Gnaeus Pompeius Magnus (Pompey Vĩ đại)', 'Cato Trẻ (Cato xứ Utica)', 'Metellus Scipio', 'Titus Labienus'],
        troopStrength: '~150.000 – 200.000 quân Lê dương Đông – Tây & hơn 500 chiến thuyền thống trị Địa Trung Hải',
        casualties: '~65.000+ quân tử trận, >50.000 đầu hàng (Pompey bị ám sát tại Ai Cập, Cato tự sát tại Utica)',
        equipmentLosses: 'Toàn bộ binh quyền Viện Nguyên lão bị đánh tan ở Pharsalus, Thapsus và Munda',
      },
    },
    stats: {
      totalTroopsMobilized: '~300.000 quân Lê dương và chư hầu toàn Địa Trung Hải',
      troopsNumeric: 300000,
      totalDeathsEstimate: '~85.000 – 100.000 binh sĩ tử trận',
      deathsNumeric: 92000,
      civilianToll: 'Thư viện và khu cảng Alexandria bị cháy một phần trong Chiến tranh Alexandria (48–47 TCN)',
      materialAndEconomicCost: 'Đặt dấu chấm hết cho nền Cộng hòa La Mã 460 năm tuổi, mở đường trực tiếp tới Đế chế La Mã dưới thời Augustus',
      dailyDeathRateEstimate: 'Trận Pharsalus (09/08/48 TCN): 22.000 quân Caesar đại phá 45.000 quân Pompey chỉ trong một buổi sáng',
    },
    weaponsAndTactics: [
      'Đội hình dự bị chiến thuật **"Hàng thứ tư" (Quarta Acies — 6 cohort giáo pilum đâm thẳng mặt kỵ binh)** của Caesar tại Pharsalus đánh gục 7.000 kỵ binh Pompey',
      'Chiến lược hành quân thần tốc (**Celeritas**) bất chấp mùa đông phong tỏa hải quân để đánh chiếm Rome trong 60 ngày',
      'Công sự vây hãm kép và tác chiến đô thị tại cảng Alexandria (Ai Cập, đưa Nữ hoàng Cleopatra VII lên ngôi)',
    ],
    causes: 'Sự tan rã của Tam hùng chế lần thứ nhất, nỗi lo sợ của phe bảo thủ Viện Nguyên lão trước uy danh chinh phục xứ Gaul của Caesar và tối hậu thư buộc Caesar giải giáp quân đoàn.',
    phases: [
      {
        phaseTitle: '"Ván Xúc Xắc Đã Gieo" — Vượt Sông Rubicon & Làm Chủ Bán Đảo Ý (49 TCN)',
        period: '01 – 08/49 TCN',
        description: 'Ngày 10/01/49 TCN, Caesar dẫn Quân đoàn XIII vượt sông Rubicon tiến thẳng về Rome khiến Pompey và Viện Nguyên lão rút sang Hy Lạp; Caesar xoay sang Tây Ban Nha bình định hậu phương tại Ilerda.'
      },
      {
        phaseTitle: 'Dyrrhachium, Quyết Chiến Pharsalus & Can Thiệp Ai Cập (48 – 47 TCN)',
        period: '48 – 47 TCN',
        description: 'Sau thất bại chiến thuật tại Dyrrhachium, Caesar nhử Pompey vào đồng bằng Pharsalus (09/08/48 TCN) và dùng đội hình hàng thứ 4 đánh tan quân đội gấp đôi mình. Truy đuổi tới Alexandria, Caesar lập Cleopatra VII lên ngôi và thắng chớp nhoáng ở Zela ("Veni, vidi, vici").'
      },
      {
        phaseTitle: 'Chiến Dịch Thapsus (Bắc Phi) & Munda (Tây Ban Nha) (46 – 45 TCN)',
        period: '46 – 45 TCN',
        description: 'Caesar vượt biển đánh tan lực lượng Cato – Scipio cùng 60 voi chiến Numidia tại Thapsus (46 TCN) và thắng trận đẫm máu cuối cùng trước các con trai của Pompey tại Munda (17/03/45 TCN).'
      }
    ],
    outcome: 'Chiến thắng tuyệt đối của Julius Caesar; ông được tôn làm Quan Độc tài Trọn đời (Dictator Perpetuo) trước khi bị ám sát ngày 15/03/44 TCN.',
    historicalImpact: 'Bước ngoặt chuyển hóa Cộng hòa La Mã thành Đế chế La Mã (Principate); câu nói "Alea iacta est" (Ván xúc xắc đã gieo) và "Veni, vidi, vici" trở thành biểu tượng vĩnh cửu của lịch sử quân sự.',
    keyBattles: [
      {
        name: 'Vượt Sông Rubicon (Bắc Ý)',
        date: '10/01/49 TCN',
        lat: 44.093,
        lng: 12.396,
        combatants: 'Julius Caesar & Quân đoàn XIII Gemina (5.000 quân)',
        casualties: 'Chiếm lĩnh toàn bán đảo Ý gần như không đổ máu',
        summary: 'Quyết định lịch sử mở màn cuộc nội chiến định đoạt số phận Cộng hòa La Mã.'
      },
      {
        name: 'Trận Quyết Chiến Pharsalus (Thessaly, Hy Lạp)',
        date: '09/08/48 TCN',
        lat: 39.294,
        lng: 22.385,
        combatants: '22.000 bộ binh & 1.000 kỵ binh Caesar vs ~45.000 bộ binh & 7.000 kỵ binh Pompey',
        casualties: 'Caesar mất ~230–1.200 người; Pompey mất 6.000–15.000 tử trận & 24.000 bị bắt',
        summary: 'Kiệt tác lấy ít địch nhiều bậc nhất lịch sử La Mã nhờ đội hình Cohort hàng thứ tư.'
      },
      {
        name: 'Trận Thapsus (Tunisia) & Trận Munda (Tây Ban Nha)',
        date: '06/04/46 & 17/03/45 TCN',
        lat: 35.624,
        lng: 11.047,
        combatants: 'Quân đoàn Caesar vs Liên quân Scipio – Juba I (Thapsus) & Con trai Pompey (Munda)',
        casualties: '>40.000 quân Viện Nguyên lão tử trận qua hai trận quyết chiến cuối cùng',
        summary: 'Xóa sổ hoàn toàn các cứ điểm kháng cự cuối cùng của phe bảo thủ Cộng hòa.'
      }
    ],
    mapConfig: {
      center: [38.5, 13.5],
      zoom: 4,
      theaters: [
        {
          name: 'Bán đảo Ý & Kinh đô Rome',
          lat: 41.9,
          lng: 12.5,
          radiusKm: 220,
          side: 'A',
          description: 'Trung tâm quyền lực La Mã do Caesar thần tốc kiểm soát đầu năm 49 TCN.'
        },
        {
          name: 'Chiến trường Hy Lạp – Thessaly (Pharsalus)',
          lat: 39.29,
          lng: 22.38,
          radiusKm: 210,
          side: 'B',
          description: 'Đại bản doanh Đông Địa Trung Hải của Pompey Vĩ đại và Viện Nguyên lão.'
        },
        {
          name: 'Chiến trường Bắc Phi (Thapsus) & Alexandria',
          lat: 35.62,
          lng: 11.05,
          radiusKm: 220,
          side: 'contested',
          description: 'Mặt trận quyết định ở Tunisia và Ai Cập giai đoạn 48–46 TCN.'
        }
      ],
      movements: [
        {
          label: '49–48 TCN: Caesar vượt sông Rubicon chiếm Rome rồi vượt biển Adriatic quyết chiến Pharsalus',
          from: [44.09, 12.39],
          waypoints: [[41.9, 12.5], [40.64, 17.94], [41.32, 19.45]],
          to: [39.29, 22.38],
          side: 'A',
          year: '49–48 TCN'
        },
        {
          label: '48–45 TCN: Từ Pharsalus sang Alexandria (Ai Cập), bình định Bắc Phi (Thapsus) tới Munda (Tây Ban Nha)',
          from: [39.29, 22.38],
          waypoints: [[31.2, 29.91], [35.62, 11.05], [37.0, 2.0]],
          to: [37.36, -5.22],
          side: 'A',
          year: '48–45 TCN'
        }
      ]
    }
  },

  // =========================================================================
  // 3. KHỞI NGHĨA HAI BÀ TRƯNG (40 – 43 SCN)
  // =========================================================================
  {
    id: 'hai-ba-trung-uprising-40',
    name: 'Khởi Nghĩa Hai Bà Trưng & Quốc Gia Mê Linh Độc Lập (40 – 43 SCN)',
    englishName: 'Trưng Sisters Uprising against the Eastern Han Empire (40–43 AD)',
    eraId: 'classical',
    scale: 'regional',
    region: 'Giao Chỉ, Cửu Chân, Nhật Nam & Hợp Phố (Bắc Bộ – Bắc Trung Bộ Việt Nam & Lĩnh Nam)',
    startYear: 40,
    endYear: 43,
    dateDisplay: 'Mùa xuân năm 40 – Mùa hạ năm 43 SCN',
    durationDisplay: 'Hơn 3 năm giành và bảo vệ nền độc lập tự chủ',
    durationDays: 1150,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Nghĩa Quân Lĩnh Nam — Vương Triều Trưng Nữ Vương (Kinh đô Mê Linh)',
        badge: 'Trưng Nữ Vương (Mê Linh)',
        commanders: [
          'Trưng Nữ Vương (Trưng Trắc)',
          'Bình Khôi Công chúa Trưng Nhị',
          'Nữ tướng Lê Chân',
          'Nữ tướng Thánh Thiên',
          'Nữ tướng Bát Nàn & Phùng Thị Chính',
          'Đô Dương',
        ],
        troopStrength: '~80.000 – 100.000 nghĩa binh Lạc Việt – Âu Việt cùng hàng chục nữ tướng chỉ huy từ 65 thành trì',
        casualties: '~25.000 – 35.000 nghĩa quân tử trận & bị bắt (Hai Bà Trưng tuẫn tiết tại dòng Hát Giang năm 43)',
        equipmentLosses: 'Kinh đô Mê Linh, cổ lũy Cổ Loa và căn cứ Cấm Khê thất thủ trước đại quân viễn chinh Đông Hán',
      },
      sideB: {
        name: 'Đế Quốc Đông Hán (Thời Hán Quang Vũ Đế Lưu Tú)',
        badge: 'Quân viễn chinh Đông Hán',
        commanders: ['Phục Ba Tướng quân Mã Viện', 'Lâu Thuyền Tướng quân Đoàn Chí', 'Thái thú Tô Định (bỏ trốn năm 40)'],
        troopStrength: '20.000 quân chính quy tinh nhuệ Bắc phương, ~12.000 dân binh vận lương & 2.000 thuyền xe thủy bộ',
        casualties: '~8.000 – 10.000 binh sĩ Đông Hán chết trận và bỏ mạng vì chướng khí nhiệt đới (40–50% quân số Mã Viện!)',
        equipmentLosses: 'Đoàn Chí chết bệnh tại Hợp Phố; toàn bộ hệ thống quận huyện Đông Hán ở 65 thành bị quét sạch năm 40',
      },
    },
    stats: {
      totalTroopsMobilized: '~120.000 – 135.000 quân hai bên',
      troopsNumeric: 128000,
      totalDeathsEstimate: '~35.000 – 45.000 quân nhân và dân binh',
      deathsNumeric: 40000,
      civilianToll: 'Nhà Đông Hán thu gom trống đồng Lạc Việt đúc cột đồng và áp đặt chế độ quận huyện trực trị lên tầng lớp Lạc tướng',
      materialAndEconomicCost: 'Trưng Vương miễn thuế 2 năm liền cho toàn cõi Giao Chỉ – Cửu Chân sau khi giải phóng 65 thành trì',
      dailyDeathRateEstimate: 'Trận Lãng Bạc (Tiên Du – Bắc Ninh, mùa xuân năm 42): hàng vạn quân giao chiến ác liệt suốt nhiều ngày',
    },
    weaponsAndTactics: [
      'Tượng binh chiến đấu của Hai Bà Trưng kết hợp cung nỏ đồng Cổ Loa, rìu xéo đồng Đông Sơn và thủy trại ven sông Hồng – sông Đáy',
      'Chiến thuật tổng nổi dậy đồng loạt của các Lạc hầu, Lạc tướng khắp 65 thành trì khiến Thái thú Tô Định phải cắt tóc cạo râu trốn về Nam Hải',
      'Hành quân ven biển Đông kết hợp đường bộ ven núi ("Phục Ba đạo") của lão tướng Mã Viện để tránh thủy trại chính diện của nghĩa quân',
    ],
    causes: 'Ách cai trị bóc lột tàn bạo của Thái thú Giao Chỉ Tô Định và vụ sát hại Thi Sách (chồng bà Trưng Trắc, con quan Lạc tướng Chu Diên), thổi bùng ngọn lửa độc lập tự chủ của người Việt ("Một xin rửa sạch nước thù / Hai xin đem lại nghiệp xưa họ Hùng").',
    phases: [
      {
        phaseTitle: 'Hội Thề Hát Môn, Hạ Thành Luy Lâu & Thu Phục 65 Thành (Mùa xuân năm 40)',
        period: 'Tháng 3 năm 40 SCN',
        description: 'Hai Bà Trưng lập đàn thề bên sông Hát (Phúc Thọ, Hà Nội), dẫn nghĩa quân hạ trị sở Luy Lâu, đuổi Thái thú Tô Định; khắp Giao Chỉ, Cửu Chân, Nhật Nam, Hợp Phố hưởng ứng giải phóng 65 thành. Trưng Trắc xưng Vương, đóng đô ở Mê Linh.'
      },
      {
        phaseTitle: 'Đại Chiến Lãng Bạc & Phòng Ngự Cổ Loa – Mê Linh (Năm 42 – Đầu 43)',
        period: '42 – 05/43 SCN',
        description: 'Tháng 4/42, Hán Quang Vũ Đế sai Mã Viện dẫn 2 vạn tinh binh cùng 2.000 chiến thuyền nam xâm. Nữ tướng Thánh Thiên chặn địch ở Hợp Phố; đại quân Hai Bà Trưng quyết chiến với Mã Viện tại đầm Lãng Bạc rồi rút về giữ Cấm Khê.'
      },
      {
        phaseTitle: 'Tuẫn Tiết Sông Hát & Kháng Cự Cuối Cùng Ở Cửu Chân (Tháng 5 – 11/43)',
        period: '05 – 11/43 SCN',
        description: 'Sau các trận cầm cự sinh tử ở Cấm Khê (Ba Vì – Thạch Thất), ngày mồng 6 tháng 2 âm lịch năm 43, Hai Bà Trưng gieo mình xuống dòng Hát Giang giữ trọn khí tiết; Đô Dương tiếp tục chiến đấu ở Cửu Chân (Thanh Hóa) tới mùa thu năm 43.'
      }
    ],
    outcome: 'Đông Hán tái chiếm Giao Chỉ – Cửu Chân với tổn thất gần nửa đạo quân viễn chinh; Hai Bà Trưng anh dũng tuẫn tiết và được nhân dân tôn thờ là Nhị Vị Vua Bà ngàn đời.',
    historicalImpact: 'Cuộc khởi nghĩa giành độc lập quy mô lớn đầu tiên thời Bắc thuộc, khẳng định bản lĩnh quật cường của phụ nữ và dân tộc Việt Nam, nối mạch Quốc thống Văn Lang – Âu Lạc.',
    keyBattles: [
      {
        name: 'Hội Thề Hát Môn & Công Hạ Trị Sở Luy Lâu (Bắc Ninh)',
        date: 'Mùa xuân năm 40 SCN',
        lat: 21.038,
        lng: 106.082,
        combatants: 'Nghĩa quân Hai Bà Trưng vs Quân đồn trú Đông Hán (Thái thú Tô Định)',
        casualties: 'Quân đồn trú Đông Hán tan rã, 65 thành Lĩnh Nam đồng loạt giải phóng',
        summary: 'Đòn tổng tiến công thần tốc khôi phục nền tự chủ và dựng kinh đô Mê Linh.'
      },
      {
        name: 'Đại Chiến Đầm Lãng Bạc (Tiên Du – Yên Phong, Bắc Ninh)',
        date: 'Mùa xuân – Hạ năm 42',
        lat: 21.115,
        lng: 106.015,
        combatants: 'Chủ lực Trưng Nữ Vương vs 20.000 tinh binh Đông Hán (Mã Viện)',
        casualties: 'Hàng nghìn nghĩa binh tử trận, quân Hán tổn thất nặng bởi cung nỏ và chướng khí',
        summary: 'Trận quyết chiến lớn nhất của chiến dịch trên vùng đồi đầm phía Đông kinh đô Mê Linh.'
      },
      {
        name: 'Trận Phòng Tuyến Cấm Khê & Bến Hát Giang (Sơn Tây – Phúc Thọ)',
        date: 'Tháng 1 – Tháng 5 năm 43',
        lat: 21.118,
        lng: 105.535,
        combatants: 'Quân phòng thủ Hai Bà Trưng vs Đại quân truy kích của Mã Viện',
        casualties: 'Hai Bà Trưng anh dũng tuẫn tiết trên dòng Hát Giang',
        summary: 'Biểu tượng bất tử của tinh thần bất khuất không chịu khuất phục ngoại bang.'
      }
    ],
    mapConfig: {
      center: [21.05, 106.2],
      zoom: 7,
      theaters: [
        {
          name: 'Kinh đô Mê Linh – Cấm Khê – Hát Môn',
          lat: 21.17,
          lng: 105.72,
          radiusKm: 65,
          side: 'A',
          description: 'Trung tâm chính trị – quân sự của Vương triều Trưng Nữ Vương (40–43).'
        },
        {
          name: 'Chiến trường Lãng Bạc – Luy Lâu (Bắc Ninh)',
          lat: 21.08,
          lng: 106.05,
          radiusKm: 55,
          side: 'contested',
          description: 'Trị sở cũ của Giao Chỉ và chiến địa quyết chiến Lãng Bạc năm 42.'
        },
        {
          name: 'Hướng tiến quân thủy bộ Đông Hán từ Hợp Phố – Quảng Đông',
          lat: 21.65,
          lng: 108.35,
          radiusKm: 90,
          side: 'B',
          description: 'Bàn đạp xuất phát ven biển vịnh Bắc Bộ của đạo quân Mã Viện.'
        }
      ],
      movements: [
        {
          label: 'Năm 40: Nghĩa quân Hai Bà Trưng từ Hát Môn – Mê Linh tiến hạ thành Luy Lâu giải phóng 65 thành',
          from: [21.17, 105.72],
          waypoints: [[21.12, 105.88]],
          to: [21.04, 106.08],
          side: 'A',
          year: '40 SCN'
        },
        {
          label: 'Năm 42–43: Quân Đông Hán (Mã Viện) từ Hợp Phố men ven biển Quảng Ninh tiến sâu vào Lãng Bạc & Cấm Khê',
          from: [21.66, 109.2],
          waypoints: [[21.15, 107.4], [21.11, 106.02]],
          to: [21.12, 105.54],
          side: 'B',
          year: '42–43 SCN'
        }
      ]
    }
  },

  // =========================================================================
  // 4. CHIẾN TRANH CAO CÂU LY – TÙY & ĐƯỜNG (598 – 668)
  // =========================================================================
  {
    id: 'goguryeo-sui-tang-wars',
    name: 'Chiến Tranh Cao Câu Ly – Tùy & Đường (Đại Chiến Sông Salsu & Thành An Thị)',
    englishName: 'Goguryeo–Sui and Goguryeo–Tang Wars (598–668)',
    eraId: 'medieval',
    scale: 'major',
    region: 'Mãn Châu (Liêu Đông) & Bán đảo Triều Tiên',
    startYear: 598,
    endYear: 668,
    dateDisplay: '598 – 614 (Nhà Tùy) & 645 – 668 (Nhà Đường)',
    durationDisplay: '70 năm kháng chiến qua 2 đại triều đại Trung Hoa',
    durationDays: 25550,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Vương Quốc Cao Câu Ly (Goguryeo — Kinh đô Bình Nhưỡng)',
        badge: 'Cao Câu Ly (Ất Chi Văn Đức)',
        commanders: ['Đại tướng Ất Chi Văn Đức (Eulji Mundeok)', 'Đại Mạc Ly Chi Uyên Cái Tô Văn (Yeon Gaesomun)', 'Thành chủ An Thị (Dương Vạn Xuân)'],
        troopStrength: '~300.000 – 350.000 quân thường trực thiện chiến & hệ thống sơn thành đá Liêu Đông kiên cố',
        casualties: '~180.000 – 220.000 quân tử trận qua 70 năm & >200.000 người bị bắt dời sang Trung Nguyên năm 668',
        equipmentLosses: 'Kinh thành Bình Nhưỡng thất thủ năm 668 sau khi nội bộ các con Uyên Cái Tô Văn chia rẽ',
      },
      sideB: {
        name: 'Đế Quốc Nhà Tùy (598–614) & Liên Minh Nhà Đường – Tân La (645–668)',
        badge: 'Nhà Tùy / Liên quân Đường – Tân La',
        commanders: ['Tùy Dượng Đế Dương Quảng', 'Đường Thái Tông Lý Thế Dân', 'Lý Tích (Từ Thế Tích)', 'Tiết Nhân Quý', 'Kim Dữu Tín (Tân La)'],
        troopStrength: 'Tùy Dượng Đế năm 612 huy động kỷ lục **1.133.800 chiến binh** (& 2 triệu dân phu!); nhà Đường – Tân La huy động ~300.000 – 500.000 quân',
        casualties: 'Riêng trận Sông Salsu (612): **302.300 / 305.000 quân tiên phong Tùy bị tiêu diệt!** Tổng thương vong Tùy – Đường >500.000 người',
        equipmentLosses: 'Sự phá sản tài chính & quân sự tại Cao Câu Ly trực tiếp làm sụp đổ vương triều Nhà Tùy năm 618',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.800.000 binh sĩ chính quy (chưa tính 2 triệu dân phu vận lương năm 612)',
      troopsNumeric: 1800000,
      totalDeathsEstimate: '~700.000 – 900.000 binh sĩ và dân phu',
      deathsNumeric: 800000,
      civilianToll: 'Hàng triệu nông dân vùng Sơn Đông – Hà Bắc chết dọc đường vận lương dưới thời Tùy Dượng Đế, châm ngòi hàng trăm cuộc khởi nghĩa nông dân cuối Tùy',
      materialAndEconomicCost: 'Chiến dịch huy động binh lực đơn lẻ lớn nhất thế giới tiền hiện đại (1,13 triệu quân Tùy năm 612 theo Tùy Thư)',
      dailyDeathRateEstimate: 'Trận Sông Salsu / Thanh Xuyên (07/612): hơn 300.000 quân Tùy bị tiêu diệt chỉ trong vài ngày rút lui',
    },
    weaponsAndTactics: [
      'Hệ thống chuỗi **Sơn thành đá Liêu Đông** (Bạch Nham, Liêu Đông, An Thị) kết hợp chiến thuật vườn không nhà trống của Ất Chi Văn Đức',
      'Kế sách xả đập nước chặn ngang và tập kích hủy diệt tại **Sông Salsu (Thanh Xuyên)** năm 612 khiến 305.000 quân Tùy chỉ còn 2.700 người chạy thoát về Liêu Đông!',
      'Chiến lược kẹp hai gọng kìm Bắc – Nam của Liên minh **Đường – Tân La**: tiêu diệt Bách Tế trước (660) rồi bao vây Bình Nhưỡng từ hai hướng (668)',
    ],
    causes: 'Tham vọng tái lập trật tự bá chủ Đông Á của Hoàng đế nhà Tùy và nhà Đường đối đầu với cường quốc quân sự Cao Câu Ly kiểm soát toàn bộ Liêu Đông và Bắc bán đảo Triều Tiên.',
    phases: [
      {
        phaseTitle: 'Đại Thảm Bại Của 1,13 Triệu Quân Tùy Dượng Đế & Trận Sông Salsu (612 – 614)',
        period: '612 – 614',
        description: 'Tùy Dượng Đế huy động 1.133.800 quân vượt sông Liêu. Bị cầm chân ở thành Liêu Đông, 305.000 quân tiên phong tiến thẳng áp sát Bình Nhưỡng bị tướng Ất Chi Văn Đức cắt lương, nhử rút qua sông Salsu và đánh tan chỉ còn 2.700 người sống sót!'
      },
      {
        phaseTitle: 'Đường Thái Tông Thân Chinh Bị Chặn Đứng Tại Thành An Thị (645)',
        period: '04 – 10/645',
        description: 'Đường Thái Tông Lý Thế Dân cùng Lý Tích và Tiết Nhân Quý hạ thành Liêu Đông, nhưng vấp phải sức kháng cự sắt đá suốt 88 ngày của Thành An Thị cho tới khi mùa đông Mãn Châu ập xuống buộc quân Đường rút lui.'
      },
      {
        phaseTitle: 'Liên Minh Đường – Tân La Công Hạ Bình Nhưỡng (666 – 668)',
        period: '666 – 668',
        description: 'Sau khi Uyên Cái Tô Văn qua đời (666), các con trai tranh giành quyền bính; lão tướng Lý Tích, Tiết Nhân Quý phối hợp đại quân Tân La của Kim Dữu Tín vây hạ Bình Nhưỡng tháng 9/668.'
      }
    ],
    outcome: 'Cao Câu Ly đánh bại hoàn toàn 4 cuộc viễn chinh của nhà Tùy (góp phần làm nhà Tùy diệt vong) và cuộc thân chinh của Đường Thái Tông, nhưng cuối cùng sụp đổ năm 668 trước liên quân Đường – Tân La.',
    historicalImpact: 'Định hình cục diện Đông Á trung đại: Tân La thống nhất phần lớn bán đảo Triều Tiên, trong khi tàn quân Cao Câu Ly – Mạt Hạt dựng nên Vương quốc Bột Hải ở phương Bắc.',
    keyBattles: [
      {
        name: 'Đại Chiến Sông Salsu / Sông Thanh Xuyên (Bắc Bình Nhưỡng)',
        date: 'Tháng 7 năm 612',
        lat: 39.62,
        lng: 125.63,
        combatants: 'Quân Cao Câu Ly (Ất Chi Văn Đức) vs 305.000 quân viễn chinh Tùy (Vũ Văn Thuật, Vũ Trọng Văn)',
        casualties: '302.300 quân Tùy tử trận và bị bắt (chỉ còn 2.700 sống sót!)',
        summary: 'Một trong những trận tiêu diệt quân viễn chinh lớn nhất toàn bộ lịch sử quân sự nhân loại.'
      },
      {
        name: 'Cuộc Vây Hãm Thành An Thị (Hải Thành, Liêu Ninh)',
        date: '20/06 – 18/09/645',
        lat: 40.76,
        lng: 122.84,
        combatants: 'Quân thủ thành Cao Câu Ly vs Đại quân Đường Thái Tông Lý Thế Dân (~100.000 quân)',
        casualties: '>20.000 quân Cao Câu Ly ở trận dã chiến Chú Tất Sơn; Đường Thái Tông phải rút quân vì giá rét',
        summary: 'Pháo đài đá cản bước vị Hoàng đế kiệt xuất nhất triều Đường suốt gần 3 tháng.'
      },
      {
        name: 'Vây Hạ Kinh Đô Bình Nhưỡng',
        date: 'Tháng 9 năm 668',
        lat: 39.02,
        lng: 125.75,
        combatants: 'Liên quân Nhà Đường (Lý Tích, Tiết Nhân Quý) & Tân La (Kim Dữu Tín) vs Cao Câu Ly',
        casualties: 'Vương triều Cao Câu Ly 705 năm tuổi sụp đổ',
        summary: 'Khép lại 70 năm đại chiến trên bán đảo Triều Tiên và Liêu Đông.'
      }
    ],
    mapConfig: {
      center: [39.6, 124.2],
      zoom: 6,
      theaters: [
        {
          name: 'Kinh đô Bình Nhưỡng & Tuyến Sông Salsu (Cao Câu Ly)',
          lat: 39.25,
          lng: 125.7,
          radiusKm: 130,
          side: 'A',
          description: 'Trái tim phòng thủ của Cao Câu Ly và chiến địa huyền thoại Sông Salsu 612.'
        },
        {
          name: 'Phòng tuyến Sơn thành Liêu Đông & Thành An Thị',
          lat: 40.95,
          lng: 122.95,
          radiusKm: 140,
          side: 'contested',
          description: 'Chuỗi sơn thành đá chặn đứng cả Tùy Dượng Đế lẫn Đường Thái Tông.'
        },
        {
          name: 'Bàn đạp Trác Quận (Bắc Kinh) & Cánh Nam Tân La',
          lat: 39.9,
          lng: 116.4,
          radiusKm: 160,
          side: 'B',
          description: 'Hậu phương tập kết hơn 1 triệu đại quân nhà Tùy và nhà Đường.'
        }
      ],
      movements: [
        {
          label: '612 & 645: Quân Tùy – Đường từ Bắc Kinh vượt Sơn Hải Quan & sông Liêu công kích An Thị – Salsu',
          from: [39.9, 116.4],
          waypoints: [[40.0, 119.75], [41.26, 123.17], [40.76, 122.84]],
          to: [39.62, 125.63],
          side: 'B',
          year: '612 / 645'
        },
        {
          label: '668: Quân Tân La từ phía Nam bán đảo phối hợp quân Đường từ phía Bắc kẹp đánh Bình Nhưỡng',
          from: [35.85, 129.22],
          waypoints: [[37.56, 126.98]],
          to: [39.02, 125.75],
          side: 'B',
          year: '668'
        }
      ]
    }
  },

  // =========================================================================
  // 5. ĐẠI CHIẾN ĐÔNG LA MÃ – BA TƯ SASANIAN CUỐI CÙNG (602 – 628)
  // =========================================================================
  {
    id: 'byzantine-sasanian-war-602',
    name: 'Đại Chiến Đông La Mã – Ba Tư Sasanian Cuối Cùng (602 – 628)',
    englishName: 'Byzantine–Sasanian War of 602–628',
    eraId: 'medieval',
    scale: 'major',
    region: 'Cận Đông, Tiểu Á, Ai Cập, Lưỡng Hà & Eo biển Bosphorus',
    startYear: 602,
    endYear: 628,
    dateDisplay: '602 – Tháng 2/628',
    durationDisplay: '26 năm chiến tranh hủy diệt kiệt quệ hai siêu cường Cổ – Trung đại',
    durationDays: 9490,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Quốc Đông La Mã / Byzantine (Kinh đô Constantinople)',
        badge: 'Đông La Mã (Heraclius)',
        commanders: ['Hoàng đế Heraclius', 'Đồng minh Khả hãn Tây Đột Quyết Tong Yabghu'],
        troopStrength: '~150.000 – 200.000 quân Đông La Mã & 40.000 kỵ binh đồng minh Đột Quyết – Khazar',
        casualties: '>200.000 binh sĩ tử trận; mất Syria, Jerusalem và Ai Cập suốt hơn 1 thập kỷ trước khi thu hồi',
        equipmentLosses: 'Kho bạc đế quốc cạn kiệt đến mức Giáo hội phải nấu chảy đồ thờ vàng bạc đúc lương quân',
      },
      sideB: {
        name: 'Đế Chế Ba Tư Sasanian & Liên Minh Du Mục Avar – Slav',
        badge: 'Đế chế Sasanian (Khosrow II)',
        commanders: ['Đại Vương Khosrow II Parviz', 'Danh tướng Shahrbaraz', 'Tướng Shahin & Rhazates'],
        troopStrength: '~200.000 – 250.000 thiết kỵ Savaran Ba Tư & 80.000 quân Avar – Slav vây Constantinople năm 626',
        casualties: '>250.000 quân tử trận; Khosrow II bị chính con trai lật đổ xử tử tháng 2/628',
        equipmentLosses: 'Hạm đội độc mộc Slav bị tàu phun lửa Dromon đánh chìm ở Sừng Vàng (626); cung điện Dastagird thất thủ',
      },
    },
    stats: {
      totalTroopsMobilized: '~500.000+ quân hai đế chế và đồng minh thảo nguyên',
      troopsNumeric: 520000,
      totalDeathsEstimate: '~450.000 – 600.000 binh sĩ và dân thường',
      deathsNumeric: 520000,
      civilianToll: 'Thất thủ Jerusalem (614) với hàng vạn người thiệt mạng và Thánh Giá Đích Thực bị đưa về Ctesiphon',
      materialAndEconomicCost: 'Làm kiệt sức hoàn toàn cả Đông La Mã lẫn Ba Tư ngay trước ngưỡng cửa cuộc trỗi dậy Hồi giáo từ bán đảo Ả Rập (632)',
      dailyDeathRateEstimate: 'Cuộc vây hãm kép Constantinople (07–08/626): 80.000 quân Avar – Ba Tư thất bại trước Tường thành Theodosius',
    },
    weaponsAndTactics: [
      'Thiết kỵ bọc giáp toàn thân (**Cataphract / Savaran**) đụng độ nhau trong màn sương mù đồng bằng Nineveh (12/12/627)',
      'Hải quân chiến hạm **Dromon** Đông La Mã kiểm soát hoàn toàn eo biển Bosphorus, ngăn quân Ba Tư bên bờ châu Á hợp quân với quân Avar bên bờ châu Âu năm 626',
      'Chiến lược phản công vu hồi táo bạo bậc nhất Trung Cổ: trong khi kinh đô bị đe dọa, Heraclius đưa quân vượt Biển Đen đánh thốc từ Kavkaz thẳng xuống trái tim Lưỡng Hà',
    ],
    causes: 'Vụ binh biến của Phocas sát hại Hoàng đế Maurice năm 602 tạo cớ cho Vua Ba Tư Khosrow II phát động cuộc chiến phục ngôi rồi mở rộng thành kế hoạch tái lập biên cương Đế chế Achaemenid cổ đại.',
    phases: [
      {
        phaseTitle: 'Cơn Lốc Chinh Phạt Của Ba Tư: Chiếm Syria, Jerusalem & Ai Cập (602 – 621)',
        period: '602 – 621',
        description: 'Tướng Shahrbaraz và Shahin quét sạch phòng tuyến Đông La Mã, chiếm Damascus (613), Jerusalem (614), vựa lúa Ai Cập (619) và tiến sát Chalcedon đối diện Constantinople.'
      },
      {
        phaseTitle: 'Phòng Thủ Constantinople (626) & Phản Công Xuyên Kavkaz Của Heraclius (622 – 626)',
        period: '622 – 626',
        description: 'Heraclius huấn luyện quân đoàn mới tại Tiểu Á, liên minh với Khả hãn Tây Đột Quyết ở Kavkaz; tháng 8/626 hạm đội Đông La Mã đập tan cuộc vây hãm phối hợp của 80.000 quân Avar và Ba Tư tại Constantinople.'
      },
      {
        phaseTitle: 'Quyết Chiến Nineveh & Sụp Đổ Của Khosrow II (12/627 – 02/628)',
        period: '627 – 628',
        description: 'Tháng 12/627, Heraclius thân chinh chém tướng Ba Tư Rhazates trong trận huyết chiến Nineveh và áp sát kinh đô Ctesiphon, khiến quý tộc Ba Tư đảo chính phế truất Khosrow II và trả lại toàn bộ lãnh thổ cùng Thánh Giá cho Đông La Mã.'
      }
    ],
    outcome: 'Chiến thắng lội ngược dòng kỳ diệu của Hoàng đế Đông La Mã Heraclius; biên giới khôi phục nguyên trạng trước năm 602, nhưng cả hai đế quốc đều suy kiệt trầm trọng.',
    historicalImpact: 'Sự kiệt quệ của hai siêu cường tạo điều kiện trực tiếp để các đạo quân Caliphate Hồi giáo Rashidun chỉ vài năm sau (633–651) đánh sập hoàn toàn Đế chế Sasanian và lấy đi toàn bộ Syria – Ai Cập của Đông La Mã.',
    keyBattles: [
      {
        name: 'Thất Thủ Jerusalem & Mất Thánh Giá (614)',
        date: 'Tháng 5 năm 614',
        lat: 31.778,
        lng: 35.235,
        combatants: 'Quân Ba Tư Sasanian (Shahrbaraz) vs Quân đồn trú Đông La Mã',
        casualties: '~30.000+ quân dân thương vong',
        summary: 'Cú sốc tâm lý lớn nhất với thế giới Kitô giáo Đông Địa Trung Hải đầu thế kỷ 7.'
      },
      {
        name: 'Cuộc Vây Hãm Thành Constantinople (Avar – Slav & Ba Tư)',
        date: '29/07 – 07/08/626',
        lat: 41.008,
        lng: 28.978,
        combatants: '12.000 quân thủ thành & Hạm đội Dromon Đông La Mã vs 80.000 quân Avar–Slav & Quân đoàn Shahrbaraz',
        casualties: '>15.000 quân Avar–Slav tử trận trên bộ và vịnh Sừng Vàng',
        summary: 'Tường thành Theodosius và ưu thế hải quân cứu sống Đế quốc Đông La Mã ở bờ vực diệt vong.'
      },
      {
        name: 'Trận Quyết Chiến Nineveh (Gần Mosul, Iraq)',
        date: '12/12/627',
        lat: 36.36,
        lng: 43.15,
        combatants: '~25.000–50.000 quân Đông La Mã (Heraclius) vs ~12.000–30.000 quân Sasanian (Rhazates)',
        casualties: 'Tướng Rhazates tử trận trong cuộc đấu tay đôi với Hoàng đế Heraclius; quân Sasanian tan vỡ',
        summary: 'Đòn chí mạng định đoạt kết cục cuộc chiến 26 năm ngay tại trung tâm Lưỡng Hà.'
      }
    ],
    mapConfig: {
      center: [36.8, 36.5],
      zoom: 5,
      theaters: [
        {
          name: 'Kinh đô Constantinople & Eo biển Bosphorus',
          lat: 41.01,
          lng: 28.98,
          radiusKm: 180,
          side: 'A',
          description: 'Thành trì bất khả xâm phạm đập tan cuộc vây hãm kép năm 626.'
        },
        {
          name: 'Vùng Lưỡng Hà – Nineveh & Kinh đô Ctesiphon (Sasanian)',
          lat: 33.09,
          lng: 44.58,
          radiusKm: 220,
          side: 'B',
          description: 'Trung tâm quyền lực của Đại Vương Khosrow II bị Heraclius đánh thọc sườn năm 627.'
        },
        {
          name: 'Mặt trận Syria – Jerusalem – Ai Cập',
          lat: 31.78,
          lng: 35.23,
          radiusKm: 240,
          side: 'contested',
          description: 'Các tỉnh giàu có nhất Đông Địa Trung Hải bị Ba Tư chiếm giữ giai đoạn 613–628.'
        }
      ],
      movements: [
        {
          label: '613–619: Quân Ba Tư (Shahrbaraz) từ Lưỡng Hà tràn qua Syria, hạ Jerusalem và chiếm Ai Cập',
          from: [33.09, 44.58],
          waypoints: [[33.51, 36.29], [31.78, 35.23]],
          to: [31.2, 29.91],
          side: 'B',
          year: '613–619'
        },
        {
          label: '624–627: Hoàng đế Heraclius đi đường biển Đen qua Kavkaz thọc thẳng xuống đại thắng Nineveh',
          from: [41.01, 28.98],
          waypoints: [[41.0, 39.72], [41.71, 44.79], [38.08, 46.29]],
          to: [36.36, 43.15],
          side: 'A',
          year: '624–627'
        }
      ]
    }
  },

  // =========================================================================
  // 6. CÔNG CUỘC TÁI CHINH PHỤC BÁN ĐẢO IBERIA — RECONQUISTA (718 – 1492)
  // =========================================================================
  {
    id: 'reconquista-iberian-wars',
    name: 'Công Cuộc Tái Chinh Phục Bán Đảo Iberia (Reconquista, 718 – 1492)',
    englishName: 'The Reconquista (Iberian Peninsula, 718–1492)',
    eraId: 'medieval',
    scale: 'major',
    region: 'Bán đảo Iberia (Tây Ban Nha & Bồ Đào Nha)',
    startYear: 718,
    endYear: 1492,
    dateDisplay: '718 / 722 – 02/01/1492',
    durationDisplay: '774 năm giao tranh & hòa trộn văn minh trên bán đảo Iberia',
    durationDays: 282510,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Các Vương Quốc Kitô Giáo Iberia (Asturias, León, Castilla, Aragón, Bồ Đào Nha)',
        badge: 'Liên minh Castilla – Aragón – Bồ Đào Nha',
        commanders: ['Quốc vương Pelayo xứ Asturias', 'Rodrigo Díaz de Vivar (El Cid)', 'Quốc vương Alfonso VIII xứ Castilla', 'Vua Ferdinand II & Nữ vương Isabella I'],
        troopStrength: 'Từ vài trăm nghĩa binh núi Covadonga (722) tới ~70.000–100.000 hiệp sĩ & pháo binh tại Las Navas de Tolosa (1212) và Granada (1491–1492)',
        casualties: 'Hàng trăm nghìn hiệp sĩ và binh sĩ tử trận suốt gần 8 thế kỷ',
        equipmentLosses: 'Thất bại nặng tại trận Alarcos (1195) trước khi phục thù ở Las Navas de Tolosa (1212)',
      },
      sideB: {
        name: 'Các Vương Triều Hồi Giáo Al-Andalus (Umayyad Córdoba, Almoravid, Almohad & Granada)',
        badge: 'Các Triều đại Al-Andalus',
        commanders: ['Tể tướng Almanzor (Al-Mansur)', 'Yusuf ibn Tashfin (Almoravid)', 'Caliph Muhammad al-Nasir (Almohad)', 'Quốc vương Boabdil (Muhammad XII xứ Granada)'],
        troopStrength: 'Đỉnh cao thời Caliphate Córdoba & Đế chế Almohad huy động >120.000 kỵ binh Berber – Ả Rập & cung thủ',
        casualties: 'Riêng trận Las Navas de Tolosa (1212) mất ~50.000–70.000 quân; Tiểu vương quốc Granada đầu hàng ngày 02/01/1492',
        equipmentLosses: 'Mất Toledo (1085), Lisboa (1147), Córdoba (1236), Sevilla (1248) và thành lũy cuối cùng Alhambra – Granada (1492)',
      },
    },
    stats: {
      totalTroopsMobilized: 'Hàng triệu lượt quân qua gần 8 thế kỷ chiến dịch liên tiếp',
      troopsNumeric: 1200000,
      totalDeathsEstimate: '~700.000 – 1.000.000+ người qua 774 năm xung đột',
      deathsNumeric: 850000,
      civilianToll: 'Các đợt di cư lớn và Sắc lệnh Alhambra (1492) trục xuất người Do Thái Sephardic & người Hồi giáo Morisco không cải đạo',
      materialAndEconomicCost: 'Trung tâm dịch thuật Toledo chuyển giao toàn bộ kho tàng tri thức khoa học – triết học Ả Rập & Hy Lạp cổ đại vào châu Âu phục hưng',
      dailyDeathRateEstimate: 'Trận Las Navas de Tolosa (16/07/1212): bước ngoặt tiêu diệt hơn 50.000 quân Almohad trong một ngày',
    },
    weaponsAndTactics: [
      'Đối đầu kinh điển giữa **Hiệp sĩ trọng kỵ binh Kitô giáo** và **Khinh kỵ binh cơ động Jinete / Berber** của Al-Andalus (từ tiếng Ả Rập *Zenata*)',
      'Các Dòng Hiệp sĩ Quân sự Iberia (**Santiago, Calatrava, Alcántara**) trấn giữ hệ thống lâu đài biên giới (*Castilla* — "Xứ sở của những Lâu đài")',
      'Chiến tranh Granada (1482–1492) ứng dụng đại bác công thành hạng nặng phá sập các pháo đài trung cổ Hồi giáo',
    ],
    causes: 'Sau khi quân Umayyad chinh phục Vương quốc Visigoth năm 711, các quý tộc Kitô giáo rút lên vùng núi Asturias phương Bắc bắt đầu cuộc nam tiến thu hồi bán đảo kéo dài suốt 774 năm.',
    phases: [
      {
        phaseTitle: 'Khởi Đầu Từ Núi Covadonga Đến Hạ Cố Đô Toledo (718 – 1085)',
        period: '718 – 1085',
        description: 'Vua Pelayo thắng trận đầu tiên ở hang núi Covadonga (722). Khi Caliphate Córdoba phân rã thành các tiểu quốc Taifa (1031), Alfonso VI chiếm Toledo (1085) và hiệp sĩ El Cid lập lãnh địa tại Valencia (1094).'
      },
      {
        phaseTitle: 'Bước Ngoặt Lịch Sử Las Navas de Tolosa & Giải Phóng Andalusia (1086 – 1248)',
        period: '1086 – 1248',
        description: 'Hai đế chế Bắc Phi Almoravid và Almohad vượt eo biển Gibraltar chặn đứng quân Kitô giáo suốt 1 thế kỷ, cho tới ngày 16/07/1212 khi liên quân 4 vua Castilla – Aragón – Navarra – Bồ Đào Nha đại phá Caliph Almohad tại Las Navas de Tolosa, mở toang đường lấy Córdoba (1236) và Sevilla (1248).'
      },
      {
        phaseTitle: 'Quân Chủ Công Giáo Thống Nhất & Sự Sụp Đổ Của Granada (1482 – 02/01/1492)',
        period: '1482 – 1492',
        description: 'Sau đám cưới hợp nhất Castilla – Aragón, Vua Ferdinand II và Nữ vương Isabella I dùng pháo binh bao vây và tiếp nhận chìa khóa cung điện Alhambra từ Vua Boabdil ngày 02/01/1492 — cùng năm tài trợ cho Columbus vượt Đại Tây Dương!'
      }
    ],
    outcome: 'Hình thành Vương quốc Tây Ban Nha thống nhất và Vương quốc Bồ Đào Nha độc lập; chấm dứt sự hiện diện chính trị Hồi giáo tại Tây Âu.',
    historicalImpact: 'Trui rèn truyền thống quân sự – hàng hải giúp Bồ Đào Nha và Tây Ban Nha lập tức mở màn Kỷ nguyên Đại Hàng hải khám phá châu Mỹ và Ấn Độ Dương ngay năm 1492–1498.',
    keyBattles: [
      {
        name: 'Trận Thung Lũng Núi Covadonga (Asturias, Bắc Tây Ban Nha)',
        date: 'Năm 722 (hoặc 718)',
        lat: 43.308,
        lng: -5.054,
        combatants: 'Quân Asturias (Vua Pelayo) vs Đội tuần tiễu Umayyad',
        casualties: 'Thắng lợi bảo toàn căn cứ địa Kitô giáo duy nhất ở cực Bắc Iberia',
        summary: 'Đốm lửa khởi nguồn cho 774 năm Reconquista.'
      },
      {
        name: 'Đại Chiến Las Navas de Tolosa (Jaén, Andalusia)',
        date: '16/07/1212',
        lat: 38.343,
        lng: -3.553,
        combatants: '~50.000 liên quân Kitô giáo (Alfonso VIII) vs ~80.000–100.000 quân Đế chế Almohad (Muhammad al-Nasir)',
        casualties: 'Liên quân mất ~2.000 người; quân Almohad mất >50.000 người, lều trại Caliph bị phá vỡ',
        summary: 'Trận quyết chiến bẻ gãy vĩnh viễn sức mạnh quân sự Almohad trên bán đảo Iberia.'
      },
      {
        name: 'Vây Hạ Thành Granada & Tiếp Nhận Cung Điện Alhambra',
        date: '04/1491 – 02/01/1492',
        lat: 37.176,
        lng: -3.588,
        combatants: '~60.000 quân Castilla – Aragón (Ferdinand & Isabella) vs Tiểu vương quốc Nasrid Granada (Boabdil)',
        casualties: 'Thành Granada đầu hàng theo hiệp ước sau 8 tháng bị cắt tiếp viện',
        summary: 'Khép lại hoàn toàn thời Trung Cổ Tây Ban Nha đúng vào năm Columbus ra khơi.'
      }
    ],
    mapConfig: {
      center: [39.9, -4.2],
      zoom: 6,
      theaters: [
        {
          name: 'Dãy núi Asturias – Castilla – León (Cực Bắc Kitô giáo)',
          lat: 42.6,
          lng: -5.57,
          radiusKm: 160,
          side: 'A',
          description: 'Bàn đạp xuất phát của công cuộc Nam tiến tái chinh phục Iberia.'
        },
        {
          name: 'Trục trung tâm Toledo & Đèo Las Navas de Tolosa',
          lat: 39.86,
          lng: -4.02,
          radiusKm: 150,
          side: 'contested',
          description: 'Vùng trái tim bán đảo Iberia quyết định quyền bá chủ thế kỷ 11–13.'
        },
        {
          name: 'Andalusia: Córdoba – Sevilla – Cung điện Alhambra (Granada)',
          lat: 37.18,
          lng: -3.59,
          radiusKm: 150,
          side: 'B',
          description: 'Trung tâm văn minh Al-Andalus rực rỡ và thành trì cuối cùng Granada (1492).'
        }
      ],
      movements: [
        {
          label: '722–1212: Liên quân Castilla – León từ Asturias tiến xuống giải phóng Toledo & đại thắng Las Navas de Tolosa',
          from: [43.31, -5.05],
          waypoints: [[42.6, -5.57], [39.86, -4.02]],
          to: [38.34, -3.55],
          side: 'A',
          year: '722–1212'
        },
        {
          label: '1236–1492: Quân Castilla – Aragón thu phục Córdoba, Sevilla và hạ pháo đài cuối cùng Granada',
          from: [38.34, -3.55],
          waypoints: [[37.88, -4.78], [37.39, -5.99]],
          to: [37.18, -3.59],
          side: 'A',
          year: '1236–1492'
        }
      ]
    }
  },

  // =========================================================================
  // 7. CHIẾN TRANH KIM – TỐNG & SỰ BIẾN TĨNH KHANG (1125 – 1234)
  // =========================================================================
  {
    id: 'jin-song-wars-jingkang',
    name: 'Chiến Tranh Kim – Tống, Sự Biến Tĩnh Khang & Bắc Phạt Của Nhạc Phi (1125 – 1234)',
    englishName: 'Jin–Song Wars & Jingkang Incident (1125–1234)',
    eraId: 'medieval',
    scale: 'major',
    region: 'Hoa Bắc, Trung Nguyên & Phòng tuyến Hoài Hà – Trường Giang (Trung Quốc)',
    startYear: 1125,
    endYear: 1234,
    dateDisplay: '11/1125 – 02/1234',
    durationDisplay: '109 năm đối đầu sinh tử giữa Nữ Chân Đại Kim và Bắc Tống – Nam Tống',
    durationDays: 39785,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Quốc Đại Kim (Tộc Nữ Chân — Họ Hoàn Nuyên)',
        badge: 'Đại Kim (Ngột Thuật – Tông Hàn)',
        commanders: ['Hoàn Nuyên Tông Hàn', 'Hoàn Nuyên Tông Vọng', 'Hoàn Nuyên Ngột Thuật (Tông Bật)', 'Hoàn Nuyên Lượng (Hải Lăng Vương)'],
        troopStrength: '150.000 – 600.000 quân; nổi tiếng với trọng kỵ binh bọc sắt **"Thiết Phù Đồ"** và kỵ binh cánh **"Quải Tử Mã"**',
        casualties: '>400.000 quân tử trận qua 1 thế kỷ; cuối cùng bị liên quân Mông Cổ – Nam Tống tiêu diệt tại Thái Châu năm 1234',
        equipmentLosses: 'Thủy quân 600.000 quân của Hoàn Nuyên Lượng bị hỏa dược Nam Tống đốt cháy sạch tại trận Thái Thạch (1161)',
      },
      sideB: {
        name: 'Vương Triều Bắc Tống (đến 1127) & Nam Tống (Kinh đô Lâm An / Hàng Châu)',
        badge: 'Nhà Tống (Nhạc Phi – Hàn Thế Trung)',
        commanders: ['Nguyên soái Nhạc Phi (Nhạc Gia Quân)', 'Hàn Thế Trung & Nữ tướng Lương Hồng Ngọc', 'Tông Trạch & Lý Cương', 'Ngu Doãn Văn', 'Mạnh Củng'],
        troopStrength: '500.000 – 800.000 bộ binh, nỏ Thần Tý Cung & hạm đội tàu guồng bánh xe trang bị **thuốc súng – hỏa pháo sơ kỳ**',
        casualties: '>600.000 quân nhân tử trận; 2 Hoàng đế Bắc Tống (Huy Tông & Khâm Tông) cùng >14.000 hoàng thân bị bắt lên phương Bắc năm 1127',
        equipmentLosses: 'Mất toàn bộ Hoa Bắc và kinh đô Khai Phong (Biện Kinh) trong Sự biến Tĩnh Khang (01/1127)',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.500.000 quân Kim – Tống qua các đợt đại chiến',
      troopsNumeric: 1500000,
      totalDeathsEstimate: '~1.200.000 – 2.000.000 quân nhân và dân thường',
      deathsNumeric: 1600000,
      civilianToll: 'Sự biến Tĩnh Khang (1127) gây làn sóng di cư vĩ đại của hàng triệu cư dân Hoa Bắc vượt Trường Giang xuống Giang Nam ("Y quan Nam độ")',
      materialAndEconomicCost: 'Chuyển hẳn trọng tâm kinh tế – văn hóa – hàng hải của văn minh Trung Hoa từ Hoàng Hà xuống lưu vực Trường Giang – Hàng Châu',
      dailyDeathRateEstimate: 'Trận Yển Thành (08/1140): bộ binh câu liêm thương Nhạc Gia Quân chém gục kỵ binh Thiết Phù Đồ của Ngột Thuật',
    },
    weaponsAndTactics: [
      'Trọng kỵ binh giáp sắt **"Thiết Phù Đồ"** nối ba ngựa với nhau của Nữ Chân đối đầu đội hình **Mã trát đao & Câu liêm thương** chém chân ngựa của Nhạc Gia Quân',
      'Hải chiến sông Trường Giang đầu tiên sử dụng rộng rãi **bom thuốc súng Phích Lịch Pháo** phóng từ máy bắn đá trên chiến thuyền bánh xe guồng (Trận Hoàng Thiên Đãng 1130 & Thái Thạch 1161)',
      'Bi kịch chính trị – quân sự: Tống Cao Tông và Tể tướng Tần Cối dùng 12 đạo kim bài triệu hồi và sát hại Nhạc Phi tại Phong Ba Đình (1142) để ký Hòa ước Thiệu Hưng',
    ],
    causes: 'Bắc Tống liên minh với Kim diệt Liêu ("Liên minh trên biển" 1120) nhưng để lộ sự suy yếu quân sự của Khai Phong, khiến quân Nữ Chân lập tức quay giáo nam hạ thôn tính Bắc Tống.',
    phases: [
      {
        phaseTitle: 'Sự Biến Tĩnh Khang — Kinh Đô Khai Phong Thất Thủ & Hai Hoàng Đế Bị Bắt (1125 – 1127)',
        period: '1125 – 1127',
        description: 'Tháng 1/1127, hai cánh quân Kim của Tông Hàn và Tông Vọng phá vỡ thành Khai Phong, bắt sống Thượng hoàng Tống Huy Tông, Hoàng đế Tống Khâm Tông cùng toàn bộ hậu cung đưa về Bắc Mãn Châu, chấm dứt Bắc Tống.'
      },
      {
        phaseTitle: 'Hoàng Thiên Đãng, Bắc Phạt Của Nhạc Phi & Bi Kịch Phong Ba Đình (1129 – 1142)',
        period: '1129 – 1142',
        description: 'Hàn Thế Trung và Lương Hồng Ngọc lấy 8.000 thủy binh vây khốn 10 vạn quân Ngột Thuật 48 ngày tại Hoàng Thiên Đãng (1130). Năm 1140, Nhạc Phi đại thắng ở Yển Thành – Chu Tiên Trấn áp sát Khai Phong thì bị Tống Cao Tông – Tần Cối triệu về sát hại để đổi lấy Hòa ước Thiệu Hưng (lấy sông Hoài làm biên giới).'
      },
      {
        phaseTitle: 'Đại Thắng Hỏa Dược Thái Thạch (1161) & Liên Quân Mông – Tống Diệt Kim (1234)',
        period: '1161 – 1234',
        description: 'Năm 1161, văn thần Ngu Doãn Văn chỉ huy 18.000 thủy quân Nam Tống dùng bom thuốc súng đốt tan hạm đội vượt Trường Giang của vua Kim Hoàn Nuyên Lượng tại Thái Thạch. Đến năm 1234, tướng Nam Tống Mạnh Củng hội quân cùng Mông Cổ công hạ Thái Châu, diệt nhà Kim.'
      }
    ],
    outcome: 'Thế đối đầu Nam – Bắc suốt 1 thế kỷ dọc phòng tuyến Tần Lĩnh – Hoài Hà; năm 1234 Nam Tống liên minh với Mông Cổ tiêu diệt nhà Kim (nhưng ngay sau đó phải đối mặt trực tiếp với đại quân Mông Cổ!).',
    historicalImpact: 'Đưa vũ khí thuốc súng bước lên vũ đài chiến tranh quy mô lớn và khắc sâu hình tượng trung liệt "Tinh trung báo quốc" của Nhạc Phi trong văn hóa Á Đông.',
    keyBattles: [
      {
        name: 'Vây Hạ Khai Phong — Sự Biến Tĩnh Khang',
        date: '11/1126 – 09/01/1127',
        lat: 34.797,
        lng: 114.307,
        combatants: '~120.000 quân Đại Kim (Tông Hàn, Tông Vọng) vs Quân phòng thủ Bắc Tống',
        casualties: 'Hàng vạn quân dân thiệt mạng, 2 Hoàng đế Bắc Tống bị bắt sống',
        summary: 'Cú sụp đổ chấn động khép lại vương triều Bắc Tống phồn hoa.'
      },
      {
        name: 'Đại Chiến Yển Thành & Chu Tiên Trấn (Hà Nam)',
        date: 'Tháng 7 – 8 năm 1140',
        lat: 33.588,
        lng: 114.016,
        combatants: 'Nhạc Gia Quân của Nhạc Phi vs 15.000 Thiết kỵ Thiết Phù Đồ & 100.000 đại quân Ngột Thuật',
        casualties: 'Đội hình Thiết Phù Đồ tinh nhuệ nhất của Ngột Thuật bị bộ binh Nhạc Phi đánh tan tác',
        summary: 'Đỉnh cao chiến dịch Bắc phạt khi Nhạc Phi tiến sát kinh đô cũ Khai Phong chỉ còn 45 dặm.'
      },
      {
        name: 'Thủy Chiến Hỏa Dược Thái Thạch (Mã An Sơn, Trường Giang)',
        date: '26 – 27/11/1161',
        lat: 31.67,
        lng: 118.46,
        combatants: '18.000 thủy quân Nam Tống (Ngu Doãn Văn) vs Đại quân vượt sông của Vua Kim Hoàn Nuyên Lượng',
        casualties: 'Hàng trăm thuyền Kim bị bom thuốc súng Phích Lịch Pháo thiêu rụi, Hoàn Nuyên Lượng bị bộ hạ giết sau trận thua',
        summary: 'Trận thủy chiến hỏa dược cứu vãn giang sơn Nam Tống.'
      }
    ],
    mapConfig: {
      center: [33.2, 116.5],
      zoom: 5,
      theaters: [
        {
          name: 'Trung Nguyên & Cố đô Khai Phong (Vùng Kim chiếm đóng)',
          lat: 34.8,
          lng: 114.31,
          radiusKm: 190,
          side: 'A',
          description: 'Trung tâm Hoa Bắc rơi vào tay Đại Kim sau Sự biến Tĩnh Khang 1127.'
        },
        {
          name: 'Giang Nam & Kinh đô Lâm An / Hàng Châu (Nam Tống)',
          lat: 30.27,
          lng: 120.15,
          radiusKm: 190,
          side: 'B',
          description: 'Kinh đô mới trù phú phía Nam Trường Giang của vương triều Nam Tống.'
        },
        {
          name: 'Phòng tuyến Trường Giang – Hoài Hà (Yển Thành & Thái Thạch)',
          lat: 32.2,
          lng: 117.5,
          radiusKm: 180,
          side: 'contested',
          description: 'Chiến tuyến giằng co ác liệt suốt hơn 100 năm giữa Thiết kỵ Kim và Thủy quân Tống.'
        }
      ],
      movements: [
        {
          label: '1125–1127: Kỵ binh Nữ Chân Đại Kim từ Đông Bắc nam hạ công phá Khai Phong (Sự biến Tĩnh Khang)',
          from: [39.9, 116.4],
          waypoints: [[37.87, 112.55], [36.1, 114.35]],
          to: [34.8, 114.31],
          side: 'A',
          year: '1125–1127'
        },
        {
          label: '1140: Nhạc Gia Quân từ Ngạc Châu (Vũ Hán) bắc phạt đại thắng Yển Thành – Chu Tiên Trấn áp sát Khai Phong',
          from: [30.59, 114.3],
          waypoints: [[32.13, 114.08], [33.59, 114.02]],
          to: [34.62, 114.28],
          side: 'B',
          year: '1140'
        }
      ]
    }
  },

  // =========================================================================
  // 8. CHIẾN TRANH GIÀNH ĐỘC LẬP SCOTLAND (1296 – 1357)
  // =========================================================================
  {
    id: 'wars-of-scottish-independence',
    name: 'Chiến Tranh Giành Độc Lập Scotland (William Wallace & Robert the Bruce)',
    englishName: 'Wars of Scottish Independence (1296–1357)',
    eraId: 'medieval',
    scale: 'regional',
    region: 'Scotland & Biên giới Bắc Anh (Đảo Anh)',
    startYear: 1296,
    endYear: 1357,
    dateDisplay: '26/03/1296 – 03/10/1357',
    durationDisplay: '61 năm qua 2 cuộc chiến bảo vệ chủ quyền Vương quốc Scotland',
    durationDays: 22470,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Vương Quốc Scotland',
        badge: 'Vương quốc Scotland',
        commanders: ['Hiệp sĩ William Wallace', 'Quốc vương Robert I the Bruce', 'Andrew Moray', 'Hiệp sĩ James Douglas ("Black Douglas")'],
        troopStrength: '6.000 – 15.000 bộ binh giáo dài **Schiltron** & kỵ binh nhẹ cơ động',
        casualties: '~25.000 – 35.000 quân tử trận (thiệt hại nặng tại Falkirk 1298 & Dupplin Moor 1332)',
        equipmentLosses: 'Đá Đăng cơ Scone bị Vua Anh Edward I đưa về Tu viện Westminster năm 1296',
      },
      sideB: {
        name: 'Vương Quốc Anh (Nhà Plantagenet)',
        badge: 'Vương quốc Anh (Plantagenet)',
        commanders: ['Quốc vương Edward I ("Búa tạ đập người Scot")', 'Quốc vương Edward II', 'Quốc vương Edward III', 'Bá tước xứ Surrey'],
        troopStrength: '15.000 – 25.000 quân (gồm 2.000–3.000 hiệp sĩ trọng kỵ & hàng vạn cung thủ cung dài xứ Wales/Anh)',
        casualties: '~35.000 – 45.000 quân tử trận (riêng trận Bannockburn 1314 mất >11.000 quân và hàng trăm hiệp sĩ quý tộc!)',
        equipmentLosses: 'Toàn bộ kho lương và đoàn xe hoàng gia Anh của Edward II bị thu giữ tại Bannockburn (1314)',
      },
    },
    stats: {
      totalTroopsMobilized: '~120.000 lượt quân Anh – Scotland qua 6 thập kỷ',
      troopsNumeric: 120000,
      totalDeathsEstimate: '~70.000 – 90.000 binh sĩ và dân thường vùng biên giới',
      deathsNumeric: 80000,
      civilianToll: 'Thảm sát thành Berwick (1296) làm thiệt mạng hơn 7.500 cư dân, khơi mào thù hận kéo dài hàng thế kỷ',
      materialAndEconomicCost: 'Ra đời Tuyên ngôn Arbroath (1320) — một trong những bản tuyên ngôn độc lập dân tộc sớm và hùng hồn nhất châu Âu',
      dailyDeathRateEstimate: 'Trận Bannockburn (23–24/06/1314): 6.500 quân Scotland đánh gục ~16.000 đại quân Edward II trong 2 ngày',
    },
    weaponsAndTactics: [
      'Đội hình nhím giáo dài dày đặc **Schiltron** của bộ binh Scotland khắc chế sức xung phong của hiệp sĩ thiết kỵ Anh',
      'Nghệ thuật chọn địa hình đầm lầy chật hẹp của William Wallace tại **Cầu Stirling (1297)** và hố bẫy chống ngựa của Robert the Bruce tại **Bannockburn (1314)**',
      'Phối hợp **Cung dài Anh (Longbow)** bắn tỉa từ xa của Edward I tại trận Falkirk (1298) — tiền đề cho chiến thuật cung dài Anh trong Chiến tranh Trăm Năm sau đó',
    ],
    causes: 'Khủng hoảng kế vị ngai vàng Scotland sau năm 1290 tạo cơ hội cho Vua Anh Edward I can thiệp áp đặt quyền bá chủ phong kiến và đưa quân thôn tính trực tiếp Scotland năm 1296.',
    phases: [
      {
        phaseTitle: 'Cuộc Khởi Nghĩa Của William Wallace — Đại Thắng Cầu Stirling & Falkirk (1297 – 1305)',
        period: '1297 – 1305',
        description: 'Tháng 9/1297, William Wallace và Andrew Moray chờ quân Anh vượt nửa chừng cây cầu gỗ hẹp Stirling rồi xung phong tiêu diệt 5.000 quân Anh. Edward I thân chinh dùng cung dài thắng lại ở Falkirk (1298) và xử tử Wallace tại London năm 1305.'
      },
      {
        phaseTitle: 'Robert the Bruce Lên Ngôi & Kiệt Tác Chiến Thuật Bannockburn (1306 – 1328)',
        period: '1306 – 1328',
        description: 'Robert the Bruce đăng cơ năm 1306, kiên trì đánh du kích thu hồi từng lâu đài rồi đại phá đạo quân xâm lược hùng hậu của Vua Edward II tại đầm lầy Bannockburn (24/06/1314), buộc Anh ký Hiệp ước Edinburgh–Northampton (1328) công nhận độc lập Scotland.'
      },
      {
        phaseTitle: 'Chiến Tranh Độc Lập Lần Thứ Hai & Bảo Toàn Chủ Quyền (1332 – 1357)',
        period: '1332 – 1357',
        description: 'Edward III can thiệp trở lại nhưng bị sa lầy khi Chiến tranh Trăm Năm với Pháp bùng nổ (1337); Hiệp ước Berwick (1357) giữ vững nền độc lập của Vương quốc Scotland cho tới Liên minh Vương miện 1603.'
      }
    ],
    outcome: 'Vương quốc Scotland bảo vệ thành công nền độc lập hoàn toàn dưới vương triều Bruce và sau đó là nhà Stuart; củng cố Liên minh Auld Alliance bền chặt giữa Scotland và Pháp.',
    historicalImpact: 'Chứng minh bộ binh giáo dài có kỷ luật và địa hình tốt hoàn toàn có thể nghiền nát kỵ binh hiệp sĩ phong kiến; Tuyên ngôn Arbroath (1320) truyền cảm hứng trực tiếp cho các bản tuyên ngôn độc lập hiện đại.',
    keyBattles: [
      {
        name: 'Trận Cầu Stirling (Stirling Bridge)',
        date: '11/09/1297',
        lat: 56.129,
        lng: -3.935,
        combatants: '~6.000 bộ binh Scotland (William Wallace, Andrew Moray) vs ~9.000 quân Anh (Bá tước Surrey)',
        casualties: 'Quân Anh mất ~5.000 bộ binh & 100 hiệp sĩ khi bị chia cắt trên khúc sông Forth',
        summary: 'Trận phục kích qua cầu kinh điển làm chấn động cả đảo Anh.'
      },
      {
        name: 'Trận Falkirk',
        date: '22/07/1298',
        lat: 55.992,
        lng: -3.763,
        combatants: '15.000 quân Anh (Edward I) vs ~6.000 quân Scotland (William Wallace)',
        casualties: '~2.000 quân Scotland tử trận trước mưa tên cung dài xứ Wales',
        summary: 'Bài học xương máu buộc Scotland chuyển sang chiến tranh cơ động và đào hố bẫy kỵ binh.'
      },
      {
        name: 'Đại Chiến Bannockburn',
        date: '23 – 24/06/1314',
        lat: 56.091,
        lng: -3.937,
        combatants: '~6.500 quân Scotland (Vua Robert the Bruce) vs ~16.000 quân Anh (Vua Edward II)',
        casualties: 'Scotland mất <1.000 người; Anh mất ~11.000 bộ binh & >500 hiệp sĩ, Vua Edward II suýt bị bắt sống',
        summary: 'Chiến thắng vĩ đại nhất lịch sử quân sự Scotland, ấn định độc lập cho vương quốc.'
      }
    ],
    mapConfig: {
      center: [55.7, -3.5],
      zoom: 6,
      theaters: [
        {
          name: 'Trục Trung tâm Scotland: Stirling – Bannockburn – Edinburgh',
          lat: 56.11,
          lng: -3.93,
          radiusKm: 80,
          side: 'A',
          description: 'Yết hầu sông Forth nơi diễn ra Cầu Stirling (1297), Falkirk (1298) và Bannockburn (1314).'
        },
        {
          name: 'Biên giới Bắc Anh: Berwick – York – Durham',
          lat: 55.77,
          lng: -2.01,
          radiusKm: 95,
          side: 'B',
          description: 'Bàn đạp tiến công của quân Anh và vùng bị kỵ binh Scotland phản kích càn quét.'
        }
      ],
      movements: [
        {
          label: '1296–1314: Quân đoàn Hoàng gia Anh từ York – Berwick bắc tiến lên vây giải vây lâu đài Stirling',
          from: [53.96, -1.08],
          waypoints: [[55.77, -2.01], [55.95, -3.19]],
          to: [56.09, -3.94],
          side: 'B',
          year: '1297 / 1314'
        },
        {
          label: '1314–1327: Sau đại thắng Bannockburn, quân Robert the Bruce phản công sâu xuống Bắc Anh ép ký hòa ước',
          from: [56.09, -3.94],
          waypoints: [[55.95, -3.19], [54.9, -2.93]],
          to: [54.2, -1.35],
          side: 'A',
          year: '1314–1327'
        }
      ]
    }
  },

  // =========================================================================
  // 9. CHIẾN TRANH HOA HỒNG TẠI ANH (1455 – 1487)
  // =========================================================================
  {
    id: 'wars-of-the-roses',
    name: 'Chiến Tranh Hoa Hồng Tại Anh (Nhà Lancaster vs. Nhà York, 1455 – 1487)',
    englishName: 'Wars of the Roses (1455–1487)',
    eraId: 'medieval',
    scale: 'regional',
    region: 'Vương quốc Anh & Xứ Wales',
    startYear: 1455,
    endYear: 1487,
    dateDisplay: '22/05/1455 – 16/06/1487',
    durationDisplay: '32 năm nội chiến vương tộc Plantagenet đẫm máu',
    durationDays: 11713,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Phái Hoa Hồng Đỏ — Nhà Lancaster & Nhánh Kế Thừa Tudor',
        badge: 'Nhà Lancaster & Tudor',
        commanders: ['Hoàng hậu Margaret xứ Anjou', 'Henry Tudor (Vua Henry VII)', 'Bá tước xứ Oxford (John de Vere)', 'Công tước xứ Somerset'],
        troopStrength: '20.000 – 35.000 quân ở đỉnh cao Towton (1461); 5.000–8.000 quân của Henry Tudor & nhà Stanley tại Bosworth (1485)',
        casualties: '~50.000+ binh sĩ và hầu hết các dòng nam quý tộc Lancaster tử trận trước khi Henry Tudor chiến thắng',
        equipmentLosses: 'Vua Henry VI bị phế truất hai lần và chết tại Tháp London năm 1471',
      },
      sideB: {
        name: 'Phái Hoa Hồng Trắng — Nhà York & Bá Tước Warwick',
        badge: 'Nhà York (Edward IV – Richard III)',
        commanders: ['Quốc vương Edward IV', 'Quốc vương Richard III', 'Richard Neville — Bá tước Warwick ("Kẻ Lập Vua")', 'Richard Công tước xứ York'],
        troopStrength: '25.000 – 36.000 quân tại Towton; 10.000–12.000 quân của Vua Richard III tại Bosworth Field',
        casualties: '~50.000+ binh sĩ tử trận; Vua Richard III tử trận ngay trên chiến trường Bosworth (22/08/1485)',
        equipmentLosses: 'Chấm dứt 331 năm trị vì của đại gia tộc Plantagenet trên ngai vàng Anh',
      },
    },
    stats: {
      totalTroopsMobilized: '~150.000 lượt quân qua 17 trận đại chiến',
      troopsNumeric: 150000,
      totalDeathsEstimate: '~105.000 binh sĩ và quý tộc tử trận',
      deathsNumeric: 105000,
      civilianToll: 'Thương vong dân thường thấp bất thường do hai phe tránh cướp phá thành thị để tranh thủ lòng dân, nhưng tầng lớp lãnh chúa phong kiến Anh gần như tự tiêu diệt lẫn nhau',
      materialAndEconomicCost: 'Làm suy yếu vĩnh viễn quân đội tư nhân của các đại lãnh chúa, mở đường cho chế độ Quân chủ Tập quyền thời Tudor',
      dailyDeathRateEstimate: 'Trận Towton (29/03/1461): **~28.000 người Anh tử trận chỉ trong 1 ngày bão tuyết** — ngày đẫm máu nhất lịch sử trên đất Anh!',
    },
    weaponsAndTactics: [
      'Cung thủ **Longbow** bắn lợi dụng chiều gió bão tuyết tại Towton kết hợp bộ binh quý tộc mặc giáp tấm toàn thân (**Plate Armor**) xuống ngựa cận chiến bằng rìu chiến Poleaxe',
      'Sự xuất hiện sơ kỳ của súng hỏa mai tay và pháo dã chiến trong trận Barnet (1471) và Bosworth Field (1485)',
      'Đòn xung phong kỵ binh liều chết cuối cùng trong lịch sử của một vị Vua Anh trên chiến trường: Richard III tại **Bosworth Field (1485)**',
    ],
    causes: 'Thất bại của Anh cuối Chiến tranh Trăm Năm (1453), chứng suy sụp tinh thần của Vua Henry VI (nhà Lancaster) và cuộc tranh đoạt quyền nhiếp chính – ngôi báu giữa hai nhánh hậu duệ Vua Edward III là Lancaster (Hồng Đỏ) và York (Hồng Trắng).',
    phases: [
      {
        phaseTitle: 'Từ Trận St Albans Đến Bão Tuyết Đẫm Máu Towton — Edward IV Đoạt Ngôi (1455 – 1461)',
        period: '1455 – 1461',
        description: 'Sau khi Công tước xứ York tử trận ở Wakefield (1460), con trai ông là Edward IV cùng Bá tước Warwick đánh bại đại quân Lancaster trong trận bão tuyết Towton (29/03/1461 — 75.000 người tham chiến, 28.000 tử trận), đưa nhà York lên ngôi.'
      },
      {
        phaseTitle: '"Kẻ Lập Vua" Warwick Đổi Phe & Cặp Chiến Thắng Barnet – Tewkesbury (1469 – 1471)',
        period: '1469 – 1471',
        description: 'Bá tước Warwick bất hòa với Edward IV, quay sang phục ngôi ngắn ngủi cho Henry VI; Edward IV phản công tiêu diệt Warwick trong sương mù trận Barnet và đánh bại Hoàng hậu Margaret tại Tewkesbury (05/1471).'
      },
      {
        phaseTitle: 'Richard III Tử Trận Tại Bosworth Field & Khai Sinh Vương Triều Tudor (1483 – 1487)',
        period: '1483 – 1487',
        description: 'Richard III chiếm ngôi của hai cháu trai trong Tháp London (1483) làm nội bộ nhà York rạn nứt. Ngày 22/08/1485, Henry Tudor đổ bộ từ Pháp và đánh bại, giết chết Richard III tại Bosworth Field, hợp nhất Hồng Đỏ và Hồng Trắng thành Hoa Hồng Tudor (Henry VII cưới Elizabeth xứ York).'
      }
    ],
    outcome: 'Henry Tudor đăng cơ hiệu Henry VII, kết hôn với công chúa Elizabeth xứ York, hợp nhất hai dòng họ thành Vương triều Tudor (cha mẹ của Vua Henry VIII và ông bà của Nữ hoàng Elizabeth I).',
    historicalImpact: 'Khép lại thời Trung Cổ phong kiến nước Anh, mở ra Kỷ nguyên Phục hưng Tudor và truyền cảm hứng cho các vở kịch lịch sử của Shakespeare cùng tác phẩm *Trò Chơi Vương Quyền* hiện đại.',
    keyBattles: [
      {
        name: 'Trận Bão Tuyết Towton (Bắc Yorkshire)',
        date: '29/03/1461',
        lat: 53.844,
        lng: -1.267,
        combatants: '~36.000 quân York (Edward IV) vs ~42.000 quân Lancaster (Công tước Somerset)',
        casualties: '~28.000 người tử trận trong một ngày duy nhất',
        summary: 'Trận đánh lớn nhất và đẫm máu nhất từng diễn ra trên lãnh thổ nước Anh.'
      },
      {
        name: 'Trận Tewkesbury (Gloucestershire)',
        date: '04/05/1471',
        lat: 51.988,
        lng: -2.161,
        combatants: '~5.500 quân York (Edward IV) vs ~6.000 quân Lancaster (Hoàng hậu Margaret)',
        casualties: 'Thái tử Edward xứ Westminster tử trận, Hoàng hậu Margaret bị bắt',
        summary: 'Đòn hủy diệt dòng nam trực hệ của nhà Lancaster.'
      },
      {
        name: 'Trận Quyết Chiến Bosworth Field (Leicestershire)',
        date: '22/08/1485',
        lat: 52.591,
        lng: -1.41,
        combatants: '~5.000 quân Henry Tudor (+ 4.000 quân nhà Stanley) vs ~10.000 quân Vua Richard III',
        casualties: 'Vua Richard III tử trận giữa vòng vây (vị Vua Anh cuối cùng chết trên chiến địa)',
        summary: 'Trận đánh khép lại thời Trung Cổ nước Anh và khai sinh Vương triều Tudor.'
      }
    ],
    mapConfig: {
      center: [52.8, -1.6],
      zoom: 6,
      theaters: [
        {
          name: 'Miền Bắc Nước Anh & Yorkshire (Towton – Wakefield)',
          lat: 53.84,
          lng: -1.27,
          radiusKm: 95,
          side: 'A',
          description: 'Thành trì truyền thống của nhiều lãnh chúa Lancaster và chiến địa đẫm máu Towton.'
        },
        {
          name: 'London & Đông Nam Nước Anh (Căn cứ ủng hộ Nhà York)',
          lat: 51.51,
          lng: -0.13,
          radiusKm: 95,
          side: 'B',
          description: 'Trung tâm thương mại London luôn hậu thuẫn tài chính mạnh mẽ cho Edward IV nhà York.'
        },
        {
          name: 'Trung tâm Midlands & Bosworth Field',
          lat: 52.59,
          lng: -1.41,
          radiusKm: 80,
          side: 'contested',
          description: 'Cánh đồng quyết định vận mệnh vương quyền Anh ngày 22/08/1485.'
        }
      ],
      movements: [
        {
          label: '03/1461: Edward IV dẫn quân York từ London bắc tiến quyết chiến trong bão tuyết Towton',
          from: [51.51, -0.13],
          waypoints: [[52.63, -1.13]],
          to: [53.84, -1.27],
          side: 'B',
          year: '1461'
        },
        {
          label: '08/1485: Henry Tudor đổ bộ tại Milford Haven (Xứ Wales) tiến vào miền Trung đánh bại Richard III tại Bosworth',
          from: [51.71, -5.03],
          waypoints: [[52.71, -2.75]],
          to: [52.59, -1.41],
          side: 'A',
          year: '1485'
        }
      ]
    }
  },

  // =========================================================================
  // 10. CHIẾN TRANH TÁM MƯƠI NĂM ĐỘC LẬP HÀ LAN (1568 – 1648)
  // =========================================================================
  {
    id: 'dutch-eighty-years-war',
    name: 'Chiến Tranh Tám Mươi Năm Độc Lập Hà Lan (1568 – 1648)',
    englishName: 'Eighty Years’ War / Dutch War of Independence (1568–1648)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Vùng Đất Thấp (Hà Lan – Bỉ) & Các Đại Dương Toàn Cầu (Đông Ấn, Brasil, Caribe)',
    startYear: 1568,
    endYear: 1648,
    dateDisplay: '23/05/1568 – 30/01/1648 (Hòa ước Münster / Westphalia)',
    durationDisplay: '80 năm cách mạng tư sản – dân tộc đầu tiên ở châu Âu (có 12 năm đình chiến 1609–1621)',
    durationDays: 29200,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Cộng Hòa Bảy Tỉnh Thống Nhất Hà Lan (& Đồng Minh Anh, Pháp)',
        badge: 'Cộng hòa Hà Lan (Nhà Orange)',
        commanders: ['Thân vương William I xứ Orange (William Trầm Lặng)', 'Thân vương Maurits xứ Nassau', 'Frederick Henry xứ Orange', 'Đô đốc Maarten Tromp & Piet Hein'],
        troopStrength: '50.000 – 75.000 bộ binh tuyến cải cách & hạm đội hàng trăm chiến hạm hải quân + thương thuyền vũ trang VOC/WIC',
        casualties: '~120.000 – 150.000 binh sĩ và thủy thủ tử trận',
        equipmentLosses: 'Mất thành Antwerp (1585) và Breda (1625, trước khi tái chiếm năm 1637)',
      },
      sideB: {
        name: 'Đế Quốc Tây Ban Nha Habsburg',
        badge: 'Đế quốc Tây Ban Nha Habsburg',
        commanders: ['Quốc vương Felipe II', 'Fernando Álvarez de Toledo (Công tước xứ Alba)', 'Alexander Farnese (Công tước xứ Parma)', 'Ambrogio Spinola'],
        troopStrength: '60.000 – 88.000 tinh binh **Tercio Tây Ban Nha** (Đạo quân Flanders) & Hạm đội Đại Tây Dương',
        casualties: '>200.000 binh sĩ và thủy thủ tử trận; Kho bạc Hoàng gia Tây Ban Nha tuyên bố vỡ nợ nhiều lần',
        equipmentLosses: 'Hạm đội chở bạc Châu Mỹ bị Piet Hein bắt sống trọn vẹn năm 1628; Hạm đội 75 tàu Tây Ban Nha bị Tromp đánh tan ở Hải chiến The Downs (1639)',
      },
    },
    stats: {
      totalTroopsMobilized: '~450.000+ lượt quân châu Âu và hạm đội viễn dương',
      troopsNumeric: 460000,
      totalDeathsEstimate: '~350.000 – 500.000 quân nhân và dân thường',
      deathsNumeric: 420000,
      civilianToll: 'Các cuộc cướp phá đẫm máu "Cơn thịnh nộ Tây Ban Nha" tại Mechelen, Haarlem và Antwerp (1576 — 8.000 dân thường thiệt mạng trong 3 ngày)',
      materialAndEconomicCost: 'Đưa Cộng hòa Hà Lan trở thành siêu cường tài chính – hàng hải số 1 thế giới thế kỷ 17 (Sở Giao dịch Chứng khoán Amsterdam & Công ty VOC 1602)',
      dailyDeathRateEstimate: 'Cuộc vây hãm Ostend (1601–1604): hơn 100.000 binh sĩ hai bên thiệt mạng quanh một thành phố cảng duy nhất',
    },
    weaponsAndTactics: [
      '**Cải cách Quân sự Cận đại của Maurits xứ Nassau**: chia nhỏ khối vuông chậm chạp thành các tiểu đoàn tuyến mỏng trang bị súng hỏa mai bắn luân phiên liên tục (**Volley Fire / Countermarch**)',
      '**Pháo đài hình sao kiểu Ý – Hà Lan (Trace Italienne)** kết hợp phá đê tháo nước biển nhấn chìm quân bao vây Tây Ban Nha (Giải vây Leiden 1574!)',
      'Chiến tranh kinh tế toàn cầu: hạm đội Công ty Đông Ấn (VOC) và Tây Ấn (WIC) Hà Lan đánh chiếm thương cảng gia vị châu Á và săn hạm đội kho báu bạc Tây Ban Nha',
    ],
    causes: 'Sự áp bức thuế khóa nặng nề, chính sách tập quyền và đàn áp tôn giáo Kháng Cách (Tòa án Dị giáo & "Hội đồng Máu" của Công tước Alba) của Vua Tây Ban Nha Felipe II đối với 17 tỉnh Vùng Đất Thấp giàu có.',
    phases: [
      {
        phaseTitle: 'Khởi Nghĩa Của "Những Kẻ Ăn Mày Biển", Giải Vây Leiden & Liên Minh Utrecht (1568 – 1588)',
        period: '1568 – 1588',
        description: 'William Trầm Lặng lãnh đạo khởi nghĩa; năm 1574 người Hà Lan phá đê đưa thuyền giải cứu Leiden. Năm 1579 các tỉnh phía Bắc ký Liên minh Utrecht và ban hành Đạo luật Phế truất (1581) tuyên bố độc lập khỏi Vua Tây Ban Nha.'
      },
      {
        phaseTitle: 'Cải Cách Quân Sự Của Maurits Xứ Nassau & Chiến Tranh Hàng Hải Toàn Cầu (1588 – 1621)',
        period: '1588 – 1621',
        description: 'Maurits xứ Nassau thu hồi chuỗi pháo đài chiến lược và đánh bại Tercio Tây Ban Nha tại trận cồn cát Nieuwpoort (1600), buộc Madrid ký Đình chiến 12 năm (1609), trong khi VOC vươn ra thống lĩnh hương liệu Đông Nam Á.'
      },
      {
        phaseTitle: 'Vây Hãm Breda, Hải Chiến The Downs & Hòa Ước Münster (1621 – 1648)',
        period: '1621 – 1648',
        description: 'Chiến tranh tái bùng phát song hành với Chiến tranh 30 năm. Piet Hein cướp trọn Hạm đội Bạc Tây Ban Nha (1628), Frederick Henry tái chiếm Breda (1637) và Đô đốc Maarten Tromp hủy diệt hạm đội Tây Ban Nha ở The Downs (1639), buộc Tây Ban Nha công nhận độc lập vĩnh viễn cho Cộng hòa Hà Lan năm 1648.'
      }
    ],
    outcome: 'Cộng hòa Hà Lan giành độc lập hoàn toàn và bước vào "Kỷ nguyên Vàng Hà Lan" (thống trị thương mại biển, tài chính và hội họa thế giới); Nam Hà Lan (Bỉ ngày nay) ở lại dưới quyền Habsburg.',
    historicalImpact: 'Cuộc cách mạng giải phóng dân tộc – cộng hòa thương nghiệp thành công đầu tiên của thời Cận đại, đặt nền móng cho huấn luyện bộ binh hỏa khí tiêu chuẩn của quân đội hiện đại.',
    keyBattles: [
      {
        name: 'Phá Đê Giải Vây Thành Leiden',
        date: '05 – 03/10/1574',
        lat: 52.16,
        lng: 4.497,
        combatants: 'Thủy quân "Kẻ Ăn Mày Biển" Hà Lan (William Trầm Lặng) vs Quân bao vây Tây Ban Nha',
        casualties: 'Nước biển tràn ngập buộc quân Tây Ban Nha tháo chạy ban đêm; Đại học Leiden được lập để vinh danh thành phố',
        summary: 'Biểu tượng ý chí "Thà nhấn chìm đất nước còn hơn mất tự do" của người Hà Lan.'
      },
      {
        name: 'Trận Cồn Cát Nieuwpoort (Bờ biển Flanders)',
        date: '02/07/1600',
        lat: 51.13,
        lng: 2.751,
        combatants: '~11.000 quân Hà Lan cải cách (Maurits xứ Nassau) vs ~10.000 tinh binh Tercio Tây Ban Nha (Đại công tước Albrecht)',
        casualties: 'Tây Ban Nha mất ~4.000 quân; Hà Lan mất ~1.700 quân',
        summary: 'Đội hình tuyến mỏng bắn luân phiên của Hà Lan đánh bại Tercio Tây Ban Nha trên chiến trường mở.'
      },
      {
        name: 'Đại Hải Chiến The Downs (Eo biển Manche)',
        date: '21/10/1639',
        lat: 51.215,
        lng: 1.45,
        combatants: '95 chiến hạm Hà Lan (Đô đốc Maarten Tromp) vs 75 chiến hạm & tàu chở quân Tây Ban Nha (Antonio de Oquendo)',
        casualties: '>40 chiến hạm Tây Ban Nha bị đốt cháy, đánh chìm hoặc bắt giữ cùng ~7.000 thủy thủ tử trận',
        summary: 'Đòn chấm dứt vĩnh viễn bá quyền hải quân trên biển Bắc của Đế quốc Tây Ban Nha.'
      }
    ],
    mapConfig: {
      center: [51.6, 4.1],
      zoom: 7,
      theaters: [
        {
          name: 'Bắc Hà Lan: Amsterdam – Leiden – La Haye (Cộng hòa 7 Tỉnh)',
          lat: 52.25,
          lng: 4.65,
          radiusKm: 75,
          side: 'A',
          description: 'Trái tim Cộng hòa Hà Lan được che chở bởi mạng lưới sông ngòi, đê biển và pháo đài sao.'
        },
        {
          name: 'Nam Hà Lan / Flanders: Brussels – Antwerp (Căn cứ Tây Ban Nha)',
          lat: 51.05,
          lng: 4.35,
          radiusKm: 75,
          side: 'B',
          description: 'Đại bản doanh Đạo quân Flanders của Đế quốc Tây Ban Nha Habsburg.'
        },
        {
          name: 'Vành đai Pháo đài Breda – Ostend & Eo biển Manche',
          lat: 51.59,
          lng: 4.78,
          radiusKm: 70,
          side: 'contested',
          description: 'Hành lang công thành ác liệt nhất châu Âu suốt 8 thập kỷ.'
        }
      ],
      movements: [
        {
          label: '1572–1585: Quân Tercio Tây Ban Nha từ Brussels – Antwerp bắc tiến vây Haarlem, Leiden',
          from: [50.85, 4.35],
          waypoints: [[51.22, 4.4], [51.59, 4.78]],
          to: [52.16, 4.5],
          side: 'B',
          year: '1572–1574'
        },
        {
          label: '1590–1639: Quân đội Maurits & Hạm đội Maarten Tromp phản công thu hồi Breda và tiêu diệt hạm đội Tây Ban Nha tại The Downs',
          from: [52.37, 4.9],
          waypoints: [[51.59, 4.78], [51.13, 2.75]],
          to: [51.22, 1.45],
          side: 'A',
          year: '1600–1639'
        }
      ]
    }
  },

  // =========================================================================
  // 11. CHIẾN TRANH OTTOMAN – CHÂU ÂU: HẢI CHIẾN LEPANTO & ĐẠI CHIẾN THÀNH VIÊN 1683
  // =========================================================================
  {
    id: 'ottoman-habsburg-lepanto-vienna',
    name: 'Đại Chiến Ottoman – Habsburg: Hải Chiến Lepanto (1571) & Giải Vây Thành Viên (1683)',
    englishName: 'Ottoman–Habsburg Wars: Battle of Lepanto (1571) & Battle of Vienna (1683)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Trung Âu (Hungary – Áo) & Đông Địa Trung Hải',
    startYear: 1526,
    endYear: 1699,
    dateDisplay: '1526 – 26/01/1699 (Đỉnh cao: Lepanto 1571 & Thành Viên 1683)',
    durationDisplay: '173 năm tranh hùng quyết định ranh giới châu Âu và Đế quốc Ottoman',
    durationDays: 63145,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Liên Minh Thần Thánh Châu Âu (Habsburg Áo, Ba Lan–Litva, Tây Ban Nha, Venice, Tòa Thánh)',
        badge: 'Liên minh Habsburg – Ba Lan – Venice',
        commanders: ['Quốc vương Ba Lan Jan III Sobieski', 'Don Juan nước Áo (John of Austria)', 'Công tước Karl V xứ Lorraine', 'Thống chế Hoàng thân Eugene xứ Savoy'],
        troopStrength: '206 thuyền Galley & 6 siêu chiến hạm pháo nổi Galleass ở Lepanto (1571); 75.000–84.000 quân cứu viện Thành Viên (1683) với 18.000 kỵ binh xung phong!',
        casualties: 'Lepanto: ~7.500 tử trận; Chiến tranh Liên minh Thần thánh (1683–1699): ~120.000+ quân tử trận',
        equipmentLosses: 'Mất phần lớn Vương quốc Hungary sau trận Mohács (1526) suốt hơn 150 năm trước khi tái chiếm (1686–1699)',
      },
      sideB: {
        name: 'Đế Quốc Ottoman (Triều Đại Osman)',
        badge: 'Đế quốc Ottoman (Suleiman – Kara Mustafa)',
        commanders: ['Sultan Suleiman Đại đế', 'Đại Tể tướng Kara Mustafa Pasha', 'Đô đốc Ali Pasha & Uluj Ali', 'Kỵ binh Tartar Krym'],
        troopStrength: '251 chiến thuyền Galley tại Lepanto; ~140.000 – 150.000 đại quân bao vây Thành Viên năm 1683 (kèm bộ binh tinh nhuệ Janissary & công binh đào hầm mìn)',
        casualties: 'Lepanto: ~25.000 tử trận & 200 thuyền bị chìm/bắt; Thành Viên (1683) & Zenta (1697): >65.000 tử trận',
        equipmentLosses: 'Mất trọn vẹn vùng đồng bằng Hungary, Transylvania và Peloponnesus theo Hòa ước Karlowitz (1699)',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.000.000 lượt quân lục chiến và hải quân qua hai thế kỷ',
      troopsNumeric: 1100000,
      totalDeathsEstimate: '~600.000 – 850.000 binh sĩ và dân thường vùng biên ải Balkan – Danube',
      deathsNumeric: 720000,
      civilianToll: 'Vùng đồng bằng Hungary và Croatia bị tàn phá qua gần 2 thế kỷ chiến tranh biên giới liên miên',
      materialAndEconomicCost: 'Chặn đứng vĩnh viễn làn sóng bành trướng vào Trung Âu của Đế quốc Ottoman, đưa Quân chủ Habsburg Áo vươn lên thành đại cường quốc châu Âu',
      dailyDeathRateEstimate: 'Hải chiến Lepanto (07/10/1571): hơn 32.000 thủy binh và lính Tercio/Janissary tử trận chỉ trong 5 giờ chiều!',
    },
    weaponsAndTactics: [
      'Siêu chiến hạm **Galleass của Venice** gắn 44 khẩu đại bác bắn bốn phía phá nát đội hình thuyền chèo Galley cuối cùng trong lịch sử tại **Lepanto (07/10/1571)**',
      'Công binh hầm ngầm đặt thuốc nổ của Ottoman đối đầu pháo đài sao thành Viên suốt 60 ngày hè năm 1683',
      '**Cuộc xung phong Kỵ binh lớn nhất lịch sử nhân loại (12/09/1683)**: 18.000 kỵ mã dẫn đầu bởi 3.000 **Kỵ binh Có Cánh Ba Lan (Winged Hussars)** của Vua Jan III Sobieski lao từ đỉnh đồi Kahlenberg xuống nghiền nát đại doanh Ottoman!',
    ],
    causes: 'Cuộc đụng độ địa chiến lược giữa Đế quốc Ottoman đang ở đỉnh cao quyền lực sau khi chiếm Constantinople – Balkans và Vương triều Habsburg bảo vệ cửa ngõ Trung Âu cùng các tuyến hàng hải Địa Trung Hải.',
    phases: [
      {
        phaseTitle: 'Suleiman Đại Đế Hạ Mohács & Vây Thành Viên Lần Thứ Nhất (1526 – 1529)',
        period: '1526 – 1566',
        description: 'Sultan Suleiman Đại đế nghiền nát quân Hungary tại Mohács (1526), chiếm Buda và lần đầu bao vây thành Viên năm 1529 nhưng phải rút lui vì mưa thu và mùa đông sớm.'
      },
      {
        phaseTitle: 'Đại Hải Chiến Lepanto — Trận Chiến Thuyền Chèo Lớn Cuối Cùng Lịch Sử (07/10/1571)',
        period: '07/10/1571',
        description: 'Hơn 450 chiến thuyền và 140.000 chiến binh hai bên giao chiến dữ dội tại vịnh Patras (Hy Lạp). Hỏa lực pháo Galleass Venice và bộ binh Tercio của Don Juan nước Áo (có nhà văn Cervantes chiến đấu trên boong tàu!) hủy diệt hạm đội chính của Ali Pasha.'
      },
      {
        phaseTitle: 'Đại Chiến Giải Vây Thành Viên (12/09/1683) & Hòa Ước Karlowitz (1683 – 1699)',
        period: '1683 – 1699',
        description: 'Tháng 7/1683, Kara Mustafa Pasha dẫn 140.000 quân Ottoman vây hãm thủ đô Viên. Khi tường thành sắp sập vì mìn nổ, liên quân cứu viện Áo – Đức – Ba Lan do Vua Jan III Sobieski chỉ huy tung 18.000 kỵ binh xung phong từ đồi Kahlenberg đánh tan quân vây thành, rồi Eugene xứ Savoy thắng tiếp ở Zenta (1697) buộc Ottoman ký Hòa ước Karlowitz (1699).'
      }
    ],
    outcome: 'Thắng lợi chiến lược quyết định của Liên minh Thần thánh châu Âu; Đế quốc Ottoman lần đầu tiên phải nhượng lại lãnh thổ quy mô lớn tại châu Âu theo Hòa ước Karlowitz (1699).',
    historicalImpact: 'Hải chiến Lepanto kết thúc kỷ nguyên tàu chèo cổ đại chuyển sang chiến hạm buồm đại bác; Đại chiến Thành Viên 1683 đảo chiều vĩnh viễn cán cân quân sự giữa châu Âu và Ottoman.',
    keyBattles: [
      {
        name: 'Trận Đồng Bằng Mohács (Nam Hungary)',
        date: '29/08/1526',
        lat: 45.941,
        lng: 18.647,
        combatants: '~60.000 quân Ottoman & 160 đại bác (Suleiman Đại đế) vs ~25.000 quân Hungary (Vua Lajos II)',
        casualties: 'Vua Lajos II cùng >14.000 hiệp sĩ Hungary tử trận',
        summary: 'Mở toang đồng bằng sông Danube cho 150 năm thống trị của Ottoman tại Hungary.'
      },
      {
        name: 'Đại Hải Chiến Lepanto (Vịnh Patras, Hy Lạp)',
        date: '07/10/1571',
        lat: 38.2,
        lng: 21.3,
        combatants: '212 chiến thuyền Liên minh Thần thánh (Don Juan nước Áo) vs 251 chiến thuyền Ottoman (Ali Pasha)',
        casualties: 'Ottoman mất ~25.000 tử trận, 137 tàu bị bắt & 50 tàu chìm; 12.000 nô lệ chèo thuyền được giải phóng',
        summary: 'Trận hải chiến đẫm máu nhất Địa Trung Hải kể từ trận Actium thời La Mã.'
      },
      {
        name: 'Đại Chiến Đồi Kahlenberg — Giải Vây Thành Viên',
        date: '12/09/1683',
        lat: 48.276,
        lng: 16.336,
        combatants: '~75.000 liên quân Ba Lan – Áo – Đức (Jan III Sobieski, Karl xứ Lorraine) vs ~140.000 quân Ottoman (Kara Mustafa)',
        casualties: '~15.000 quân Ottoman tử trận & 5.000 bị bắt; Liên minh mất ~4.500 người',
        summary: 'Cuộc xung phong của 18.000 kỵ binh dẫn đầu bởi Kỵ binh Có Cánh Ba Lan cứu sống thủ đô Viên.'
      }
    ],
    mapConfig: {
      center: [43.8, 19.8],
      zoom: 5,
      theaters: [
        {
          name: 'Thủ đô Thành Viên & Thượng lưu sông Danube (Habsburg Áo)',
          lat: 48.21,
          lng: 16.37,
          radiusKm: 160,
          side: 'A',
          description: 'Bức tường thành bảo vệ Trung Âu qua hai cuộc đại vây hãm năm 1529 và 1683.'
        },
        {
          name: 'Đồng bằng Hungary (Buda – Mohács – Zenta)',
          lat: 47.5,
          lng: 19.04,
          radiusKm: 180,
          side: 'contested',
          description: 'Chiến trường lục địa khốc liệt suốt 173 năm giữa Áo – Ba Lan và Ottoman.'
        },
        {
          name: 'Vịnh Lepanto & Hậu phương Balkan – Istanbul (Ottoman)',
          lat: 38.2,
          lng: 21.3,
          radiusKm: 200,
          side: 'B',
          description: 'Mặt trận hải quân Đông Địa Trung Hải nơi diễn ra đại hải chiến Lepanto 1571.'
        }
      ],
      movements: [
        {
          label: '1683: Đại quân 140.000 người của Kara Mustafa từ Istanbul qua Belgrade – Buda tiến lên vây hãm Thành Viên',
          from: [41.01, 28.98],
          waypoints: [[44.82, 20.46], [47.5, 19.04]],
          to: [48.21, 16.37],
          side: 'B',
          year: '07/1683'
        },
        {
          label: '09/1683: Vua Ba Lan Jan III Sobieski dẫn Kỵ binh Có Cánh từ Kraków thần tốc xuống đồi Kahlenberg giải vây Thành Viên',
          from: [50.06, 19.94],
          waypoints: [[49.2, 16.61]],
          to: [48.28, 16.34],
          side: 'A',
          year: '09/1683'
        }
      ]
    }
  },

  // =========================================================================
  // 12. TRỊNH – NGUYỄN PHÂN TRANH & PHÒNG TUYẾN LŨY THẦY (1627 – 1672 / 1774)
  // =========================================================================
  {
    id: 'trinh-nguyen-war',
    name: 'Trịnh – Nguyễn Phân Tranh & Bảy Đại Chiến Quanh Lũy Thầy – Sông Gianh (1627 – 1672)',
    englishName: 'Trịnh–Nguyễn War & Gianh River Campaigns (1627–1672 / 1774)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Bố Chính – Quảng Bình – Nghệ An & Sông Gianh (Việt Nam Thời Lê Trung Hưng)',
    startYear: 1627,
    endYear: 1672,
    dateDisplay: '03/1627 – 12/1672 (Đình chiến sông Gianh 102 năm; tái xung đột 1774–1775)',
    durationDisplay: '45 năm với 7 cuộc đại chiến lớn nhất lịch sử quân sự Việt Nam thế kỷ 17',
    durationDays: 16680,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Chính Quyền Đàng Ngoài (Vua Lê – Chúa Trịnh • Kinh đô Đông Kinh / Thăng Long)',
        badge: 'Đàng Ngoài (Chúa Trịnh)',
        commanders: ['Thanh Đô Vương Trịnh Tráng', 'Tây Định Vương Trịnh Tạc', 'Định Nam Vương Trịnh Căn', 'Hoàng Nghĩa Giao', 'Đoan Quận công Hoàng Ngũ Phúc (1774)'],
        troopStrength: '100.000 – 180.000 quân thường trực tinh nhuệ ("Lính Tam phủ"), ~500 voi chiến, 500–600 chiến thuyền đại bác đồng',
        casualties: '~80.000 – 120.000 binh sĩ tử trận và thiệt mạng vì dịch bệnh qua 7 lần viễn chinh Nam – Bắc',
        equipmentLosses: '6 lần tấn công vào hệ thống Lũy Thầy đều bị chặn đứng; mất hàng trăm chiến thuyền ở cửa Nhật Lệ & cửa Eo',
      },
      sideB: {
        name: 'Chính Quyền Đàng Trong (Các Chúa Nguyễn • Phủ Chúa Phú Xuân / Huế)',
        badge: 'Đàng Trong (Chúa Nguyễn)',
        commanders: ['Chúa Sãi Nguyễn Phúc Nguyên', 'Chúa Thượng Nguyễn Phúc Lan', 'Chúa Hiền Nguyễn Phúc Tần', 'Quân sư Đào Duy Từ', 'Danh tướng Nguyễn Hữu Dật & Nguyễn Hữu Tiến'],
        troopStrength: '40.000 – 70.000 quân tinh nhuệ, 200–300 voi chiến & hệ thống đại bác đồng đúc theo kỹ thuật Bồ Đào Nha tại Phường Đúc (Huế)',
        casualties: '~50.000 – 70.000 quân tử trận (từng đánh bắc phạt chiếm 7 huyện Nghệ An suốt 5 năm 1655–1660)',
        equipmentLosses: 'Thủy quân Hà Lan (VOC) liên minh với Chúa Trịnh bị thủy quân Chúa Nguyễn đánh chìm tàu Quinam năm 1643!',
      },
    },
    stats: {
      totalTroopsMobilized: '~250.000+ quân thủy bộ, gần 1.000 chiến thuyền & >700 tượng binh (quy mô ngang các cường quốc châu Âu thế kỷ 17!)',
      troopsNumeric: 260000,
      totalDeathsEstimate: '~150.000 – 200.000 quân dân vùng Hoành Sơn – Nghệ An – Quảng Bình',
      deathsNumeric: 175000,
      civilianToll: 'Nhân dân đôi bờ sông Gianh – Nghệ An chịu cảnh chia cắt đất nước Đàng Trong – Đàng Ngoài kéo dài gần 2 thế kỷ',
      materialAndEconomicCost: 'Thúc đẩy Chúa Nguyễn mở cảng quốc tế Hội An và đẩy mạnh công cuộc mở cõi phương Nam tới tận đồng bằng sông Cửu Long – Hà Tiên',
      dailyDeathRateEstimate: 'Chiến dịch lần thứ 7 (1672): 10 vạn quân Trịnh công kích Lũy Trấn Ninh ác liệt nhưng bất phân thắng bại',
    },
    weaponsAndTactics: [
      '**Hệ thống phòng tuyến liên hoàn Lũy Thầy (Đào Duy Từ thiết kế 1630–1634)**: Lũy Trường Dục – Lũy Nhật Lệ – Lũy Trường Sa – Lũy Trấn Ninh dài hơn 30 km khóa chặt eo đất hẹp Quảng Bình giữa Trường Sơn và Biển Đông',
      'Hỏa lực đại bác đồng phương Tây: Chúa Nguyễn lập **Phường Đúc (Huế)** với sự hỗ trợ của thợ đúc Bồ Đào Nha João da Cruz; năm 1643 thủy quân thuyền chèo Đàng Trong đánh chìm cả tuần dương hạm Hà Lan của VOC!',
      'Chiến dịch Bắc phạt Nghệ An (1655–1660) của song tướng Nguyễn Hữu Dật – Nguyễn Hữu Tiến từng uy hiếp tận Nam sông Lam trước khi Trịnh Căn phản công',
    ],
    causes: 'Mâu thuẫn quyền lực giữa hai tập đoàn phong kiến từng cùng phò nhà Lê Trung Hưng sau khi Nguyễn Hoàng vào trấn thủ Thuận Hóa – Quảng Nam (1558) xây dựng cơ nghiệp tự chủ ở Đàng Trong.',
    phases: [
      {
        phaseTitle: 'Đào Duy Từ Đắp Lũy Thầy & Đánh Chìm Chiến Hạm Hà Lan (1627 – 1643)',
        period: '1627 – 1643',
        description: 'Năm 1627 Trịnh Tráng mở cuộc nam chinh đầu tiên bị mưu kế Đào Duy Từ cầm chân. Chỉ trong vài tháng năm 1630–1631, Đào Duy Từ huy động quân dân đắp xong Lũy Trường Dục và Lũy Nhật Lệ. Năm 1643, Thế tử Nguyễn Phúc Tần chỉ huy thuyền chiến áp sát đốt cháy chiến hạm De Wijdeness của Công ty Đông Ấn Hà Lan trợ chiến cho Chúa Trịnh.'
      },
      {
        phaseTitle: 'Quân Nguyễn Bắc Phạt Chiếm 7 Huyện Nghệ An (1655 – 1660)',
        period: '1655 – 1660',
        description: 'Trong cuộc giao chiến dài nhất (5 năm), hai danh tướng Đàng Trong là Nguyễn Hữu Tiến và Nguyễn Hữu Dật vượt sông Gianh đánh chiếm 7 huyện Nam sông Lam (Nghệ An), cho tới khi nguyên soái trẻ Trịnh Căn phản kích đẩy quân Nguyễn về lại bờ Nam sông Gianh cuối năm 1660.'
      },
      {
        phaseTitle: 'Đại Chiến Lũy Trấn Ninh & Lấy Sông Gianh Làm Giới Tuyến Trăm Năm (1672)',
        period: '10 – 12/1672',
        description: 'Mùa đông năm 1672, Chúa Trịnh Tạc và Trịnh Căn đem 10 vạn đại quân mở cuộc tổng công kích lần thứ 7 vào Lũy Trấn Ninh nhưng bị tài chỉ huy của Nguyễn Hữu Dật bẻ gãy. Hai bên đình chiến, lấy sông Gianh ( Linh Giang) làm ranh giới Đàng Ngoài – Đàng Trong suốt hơn 100 năm.'
      }
    ],
    outcome: 'Bất phân thắng bại sau 7 cuộc đại chiến; hai bên lấy sông Gianh (Quảng Bình) làm ranh giới phân chia Đàng Ngoài – Đàng Trong suốt 102 năm (1672–1774) trước khi phong trào Tây Sơn quét sạch cả hai tập đoàn và đặt nền tảng thống nhất đất nước.',
    historicalImpact: 'Biến Đại Việt thế kỷ 17 thành một trong những quốc gia sở hữu kỹ thuật pháo binh và công sự phòng thủ tiên tiến nhất châu Á; đồng thời mở ra tiến trình định hình trọn vẹn lãnh thổ Việt Nam từ ải Nam Quan tới mũi Cà Mau.',
    keyBattles: [
      {
        name: 'Hải Chiến Cửa Eo / Thuận An — Đánh Chìm Chiến Hạm Hà Lan (VOC)',
        date: '07/1643',
        lat: 16.57,
        lng: 107.63,
        combatants: '50 thuyền chèo chiến đấu Đàng Trong (Nguyễn Phúc Tần) vs Hải đội Công ty Đông Ấn Hà Lan (Pieter Baeck) trợ chiến Chúa Trịnh',
        casualties: 'Soái hạm De Wijdeness nổ tung chìm xuống biển cùng thuyền trưởng Hà Lan',
        summary: 'Một trong những chiến thắng hiếm hoi của hải quân châu Á trước hạm đội đại bác châu Âu thế kỷ 17.'
      },
      {
        name: 'Chiến Dịch Bảy Huyện Nam Sông Lam (Nghệ An)',
        date: '1655 – 11/1660',
        lat: 18.58,
        lng: 105.72,
        combatants: 'Quân Bắc phạt Đàng Trong (Nguyễn Hữu Tiến, Nguyễn Hữu Dật) vs Đại quân Đàng Ngoài (Trịnh Căn)',
        casualties: 'Hàng vạn quân hai bên thương vong sau 5 năm giằng co dữ dội ở Nghệ An – Hà Tĩnh',
        summary: 'Đỉnh điểm mở rộng ra phía Bắc của quân đội Chúa Nguyễn.'
      },
      {
        name: 'Đại Chiến Phòng Tuyến Lũy Trấn Ninh – Nhật Lệ (Đồng Hới, Quảng Bình)',
        date: 'Tháng 11 – 12/1672',
        lat: 17.475,
        lng: 106.615,
        combatants: '~100.000 quân Đàng Ngoài (Trịnh Tạc, Trịnh Căn) vs ~40.000 quân thủ lũy Đàng Trong (Nguyễn Hữu Dật)',
        casualties: 'Quân Trịnh thương vong nặng dưới hỏa lực đại bác trên mặt Lũy Trấn Ninh và phải rút lui',
        summary: 'Trận công thủ khép lại 45 năm đại chiến, xác lập giới tuyến sông Gianh.'
      }
    ],
    mapConfig: {
      center: [17.85, 106.5],
      zoom: 7,
      theaters: [
        {
          name: 'Hậu phương Đàng Ngoài: Đông Kinh – Thanh Hóa – Nghệ An',
          lat: 18.67,
          lng: 105.68,
          radiusKm: 95,
          side: 'A',
          description: 'Bàn đạp xuất phát và kho lương của 7 đạo quân Nam chinh Chúa Trịnh.'
        },
        {
          name: 'Phòng tuyến Sông Gianh – Hệ thống Lũy Thầy (Quảng Bình)',
          lat: 17.48,
          lng: 106.62,
          radiusKm: 55,
          side: 'contested',
          description: 'Tâm điểm quyết chiến suốt 45 năm quanh Lũy Trường Dục, Trấn Ninh và cửa Nhật Lệ.'
        },
        {
          name: 'Đàng Trong: Dinh Phú Xuân (Huế) & Thương cảng Hội An',
          lat: 16.47,
          lng: 107.58,
          radiusKm: 85,
          side: 'B',
          description: 'Trung tâm quyền lực, xưởng đúc đại bác Phường Đúc và hậu phương của Chúa Nguyễn.'
        }
      ],
      movements: [
        {
          label: '1627–1672: Bảy đợt đại quân thủy bộ Chúa Trịnh từ Nghệ An vượt đèo Ngang công kích sông Gianh & Lũy Thầy',
          from: [18.67, 105.68],
          waypoints: [[17.95, 106.49], [17.71, 106.45]],
          to: [17.48, 106.62],
          side: 'A',
          year: '1627–1672'
        },
        {
          label: '1655–1660: Quân Chúa Nguyễn (Nguyễn Hữu Dật – Nguyễn Hữu Tiến) từ Phú Xuân – Lũy Thầy bắc phạt lên tận bờ Nam sông Lam',
          from: [16.47, 107.58],
          waypoints: [[17.48, 106.62], [18.34, 105.9]],
          to: [18.58, 105.72],
          side: 'B',
          year: '1655–1660'
        }
      ]
    }
  },

  // =========================================================================
  // 13. CHIẾN TRANH MINH – THANH CHUYỂN GIAO (1618 – 1683)
  // =========================================================================
  {
    id: 'qing-ming-transition-war',
    name: 'Chiến Tranh Chuyển Giao Minh – Thanh (Trận Tùng Cẩm, Sơn Hải Quan & Thu Phục Đài Loan)',
    englishName: 'Transition from Ming to Qing (1618–1683)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Toàn lãnh thổ Trung Hoa (Liêu Đông, Bắc Kinh, Giang Nam, Vân Nam & Đài Loan)',
    startYear: 1618,
    endYear: 1683,
    dateDisplay: '07/05/1618 – 05/10/1683',
    durationDisplay: '65 năm đại chiến chuyển giao triều đại chấn động toàn Đông Á',
    durationDays: 23890,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Quốc Hậu Kim / Đại Thanh (Bát Kỳ Mãn Châu – Mông Cổ – Hán Quân)',
        badge: 'Đại Thanh (Bát Kỳ Mãn Châu)',
        commanders: ['Thanh Thái Tổ Nỗ Nhĩ Cáp Xích', 'Thanh Thái Tông Hoàng Thái Cực', 'Nhiếp chính vương Đa Nhĩ Cổn', 'Thanh Thánh Tổ Khang Hi', 'Bình Tây Vương Ngô Tam Quế (1644–1662) & Đô đốc Thi Lang'],
        troopStrength: '~200.000 kỵ binh tinh nhuệ **Bát Kỳ** kết hợp >600.000 Lục Doanh Hán quân và pháo Hồng Y Đại Pháo',
        casualties: '>350.000 quân tử trận (Nỗ Nhĩ Cáp Xích trúng đạn pháo của Viên Sùng Hoán ở Ninh Viễn năm 1626)',
        equipmentLosses: 'Thiệt hại hàng vạn quân trước Hồng Y Đại Pháo tại Ninh Viễn – Cẩm Châu trước khi đột phá năm 1642–1644',
      },
      sideB: {
        name: 'Vương Triều Đại Minh, Nam Minh, Vương Triều Đông Ninh & Quân Đại Thuận',
        badge: 'Đại Minh – Nam Minh (Trịnh Thành Công)',
        commanders: ['Đốc sư Viên Sùng Hoán', 'Hồng Thừa疇 (sau hàng Thanh)', 'Binh bộ Thượng thư Sử Khả Pháp', 'Quốc Tính Gia Trịnh Thành Công', 'Lý Tự Thành (Đại Thuận) & Lý Định Quốc'],
        troopStrength: '>1.000.000 quân Minh – Nam Minh, ~500.000 nghĩa quân Lý Tự Thành – Trương Hiến Trung & 1.000 chiến thuyền Trịnh Thành Công',
        casualties: 'Hàng triệu binh sĩ tử trận; Minh Tư Tông Sùng Trinh tự vẫn ở núi Môi Sơn (25/04/1644), Vĩnh Lịch Đế bị xử tử ở Côn Minh (1662)',
        equipmentLosses: 'Toàn bộ phòng tuyến Quan Ninh Thiết Kỵ, Bắc Kinh, Nam Kinh và căn cứ cuối cùng Đài Loan (1683) lần lượt thất thủ',
      },
    },
    stats: {
      totalTroopsMobilized: '>2.500.000 binh sĩ các phe Minh – Thanh – Đại Thuận – Nam Minh',
      troopsNumeric: 2500000,
      totalDeathsEstimate: '~20.000.000 – 25.000.000 người thiệt mạng (chiến tranh, nạn đói Tiểu Băng Hà & dịch hạch cuối Minh)',
      deathsNumeric: 22500000,
      civilianToll: 'Các thảm kịch đô thị đẫm máu như "Dương Châu thập nhật" và "Gia Định tam đồ" (1645) cùng nạn đói hạn hán trầm trọng miền Bắc Trung Quốc',
      materialAndEconomicCost: 'Một trong những cuộc chiến chuyển giao triều đại có tổn thất nhân khẩu lớn nhất lịch sử nhân loại',
      dailyDeathRateEstimate: 'Trận Sơn Hải Quan (27/05/1644): hơn 60.000 quân Đại Thuận và liên quân Ngô Tam Quế – Đa Nhĩ Cổn ngã xuống trong một ngày bão cát',
    },
    weaponsAndTactics: [
      'Tổ chức quân sự – xã hội **Chế độ Bát Kỳ (Eight Banners)** của Nỗ Nhĩ Cáp Xích và Hoàng Thái Cực kết hợp kỵ cung Mãn Châu – Mông Cổ với **Pháo binh Hán Quân (Hồng Y Đại Pháo)**',
      'Phòng tuyến pháo đài **Ninh Viễn – Cẩm Châu – Sơn Hải Quan** dùng pháo tàu châu Âu của Đốc sư Viên Sùng Hoán từng đánh bại trực tiếp Nỗ Nhĩ Cáp Xích năm 1626',
      'Thủy quân đại dương của **Quốc Tính Gia Trịnh Thành Công** (đánh bật Công ty Đông Ấn Hà Lan khỏi pháo đài Zeelandia để thu phục Đài Loan năm 1662 làm căn cứ phản Thanh phục Minh)',
    ],
    causes: 'Nỗ Nhĩ Cáp Xích ban bố "Thất Đại Hận" năm 1618 thống nhất Nữ Chân nổi dậy chống triều Minh đang suy kiệt bởi biến đổi khí hậu Tiểu Băng Hà, khủng hoảng bạc trắng, đảng tranh Đông Lâm – Hoạn quan và khởi nghĩa nông dân Lý Tự Thành.',
    phases: [
      {
        phaseTitle: 'Trận Tát Nhĩ Hử, Ninh Viễn & Đại Chiến Tùng Cẩm Ở Liêu Đông (1618 – 1642)',
        period: '1618 – 1642',
        description: 'Nỗ Nhĩ Cáp Xích đại phá 4 lộ quân Minh ở Tát Nhĩ Hử (1619) nhưng bị pháo Ninh Viễn của Viên Sùng Hoán chặn lại (1626). Sau khi Sùng Trinh Đế trúng kế phản gián xử tử oan Viên Sùng Hoán (1630), Hoàng Thái Cực tiêu diệt 13 vạn tinh binh cuối cùng của nhà Minh tại đại chiến Tùng Cẩm (1640–1642).'
      },
      {
        phaseTitle: 'Biến Cố Năm Giáp Thân 1644: Bắc Kinh Thất Thủ & Đại Chiến Sơn Hải Quan',
        period: '04 – 05/1644',
        description: 'Tháng 4/1644 Lý Tự Thành hạ Bắc Kinh khiến Sùng Trinh Đế tự vẫn. Trấn thủ Ngô Tam Quế mở cửa ải Sơn Hải Quan dẫn thiết kỵ Bát Kỳ của Đa Nhĩ Cổn tràn qua Vạn Lý Trường Thành đánh tan quân Lý Tự Thành trong bão cát ngày 27/05/1644, mở đường nhà Thanh định đô Bắc Kinh.'
      },
      {
        phaseTitle: 'Kháng Chiến Nam Minh, Loạn Tam Phiên & Thi Lang Thu Phục Đài Loan (1645 – 1683)',
        period: '1645 – 1683',
        description: 'Sử Khả Pháp tử tiết tại Dương Châu (1645); Lý Định Quốc và Trịnh Thành Công kiên cường kháng chiến ở Tây Nam và Đông Nam. Sau khi Khang Hi Đế dẹp xong Loạn Tam Phiên của Ngô Tam Quế (1681), Đô đốc Thi Lang thắng hải chiến Bành Hồ (1683) thu phục Vương triều Đông Ninh (Đài Loan).'
      }
    ],
    outcome: 'Vương triều Đại Thanh thống nhất toàn bộ Trung Hoa Đại lục và lần đầu tiên sáp nhập đảo Đài Loan vào bản đồ hành chính đế quốc (1683).',
    historicalImpact: 'Mở ra thời kỳ Khang – Ung – Càn thịnh thế kéo dài hơn 1 thế kỷ và định hình đường biên giới lãnh thổ đa sắc tộc rộng lớn của Trung Quốc cận – hiện đại.',
    keyBattles: [
      {
        name: 'Trận Tát Nhĩ Hử (Sarhu, Liêu Ninh)',
        date: '14 – 18/04/1619',
        lat: 41.89,
        lng: 124.08,
        combatants: '~60.000 kỵ binh Bát Kỳ (Nỗ Nhĩ Cáp Xích) vs ~110.000 liên quân Minh – Triều Tiên – Diệp Hách chia 4 lộ',
        casualties: 'Quân Minh mất >45.000 quân và hơn 300 tướng sĩ trong 5 ngày bị bẻ gãy từng cánh',
        summary: 'Kiệt tác "Mặc người mấy đường tiến tới, ta chỉ một đường đánh đi" của Nỗ Nhĩ Cáp Xích.'
      },
      {
        name: 'Quyết Chiến Cửa Ải Sơn Hải Quan ("Thiên Hạ Đệ Nhất Quan")',
        date: '27/05/1644',
        lat: 40.009,
        lng: 119.754,
        combatants: 'Liên quân Bát Kỳ Đa Nhĩ Cổn (~80.000) & Ngô Tam Quế (~50.000) vs ~100.000 quân Đại Thuận (Lý Tự Thành)',
        casualties: '>50.000 quân Đại Thuận tử trận khi kỵ binh Bát Kỳ bất ngờ tung ra giữa cơn bão cát',
        summary: 'Một ngày quyết định chủ nhân Tử Cấm Thành Bắc Kinh suốt 268 năm tiếp theo.'
      },
      {
        name: 'Hải Chiến Quần Đảo Bành Hồ (Eo biển Đài Loan)',
        date: '10 – 16/07/1683',
        lat: 23.565,
        lng: 119.58,
        combatants: '238 chiến thuyền & 21.000 thủy binh Thanh (Thi Lang) vs ~200 chiến thuyền Vương triều Đông Ninh (Lưu Quốc Hiên)',
        casualties: 'Đông Ninh mất >12.000 thủy binh & hầu hết chiến thuyền; Trịnh Khắc Sảng đầu hàng nhà Thanh',
        summary: 'Trận hải chiến khép lại 65 năm chiến tranh Minh – Thanh.'
      }
    ],
    mapConfig: {
      center: [33.5, 117.5],
      zoom: 4,
      theaters: [
        {
          name: 'Mãn Châu – Liêu Đông & Cửa ải Sơn Hải Quan',
          lat: 41.2,
          lng: 122.2,
          radiusKm: 230,
          side: 'A',
          description: 'Đất phát tích của Bát Kỳ Mãn Châu và hành lang tử chiến Ninh Viễn – Tùng Cẩm – Sơn Hải Quan.'
        },
        {
          name: 'Bắc Kinh & Trung Nguyên (Chiến trường Minh – Đại Thuận – Thanh)',
          lat: 39.9,
          lng: 116.4,
          radiusKm: 220,
          side: 'contested',
          description: 'Tử Cấm Thành đổi chủ hai lần chỉ trong mùa xuân – hạ năm 1644.'
        },
        {
          name: 'Giang Nam (Nam Kinh – Dương Châu) & Căn cứ Đài Loan',
          lat: 25.0,
          lng: 119.5,
          radiusKm: 260,
          side: 'B',
          description: 'Thành trì kháng chiến kiên cường của Nam Minh và Vương triều Đông Ninh họ Trịnh.'
        }
      ],
      movements: [
        {
          label: '1644–1645: Đại quân Bát Kỳ Đa Nhĩ Cổn từ Thịnh Kinh vượt Sơn Hải Quan chiếm Bắc Kinh rồi nam hạ hạ Dương Châu – Nam Kinh',
          from: [41.8, 123.43],
          waypoints: [[40.01, 119.75], [39.9, 116.4], [32.39, 119.41]],
          to: [32.06, 118.8],
          side: 'A',
          year: '1644–1645'
        },
        {
          label: '1661–1683: Trịnh Thành Công vượt biển thu phục Đài Loan (1662); năm 1683 hạm đội Thi Lang từ Phúc Kiến tiến hạ Bành Hồ – Đài Nam',
          from: [24.48, 118.09],
          waypoints: [[23.57, 119.58]],
          to: [23.0, 120.16],
          side: 'A',
          year: '1661 / 1683'
        }
      ]
    }
  },

  // =========================================================================
  // 14. NỘI CHIẾN ANH & OLIVER CROMWELL (1642 – 1651)
  // =========================================================================
  {
    id: 'english-civil-war',
    name: 'Nội Chiến Anh & Cách Mạng Nghị Viện Của Oliver Cromwell (1642 – 1651)',
    englishName: 'English Civil War / Wars of the Three Kingdoms (1642–1651)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Anh, Scotland & Ireland',
    startYear: 1642,
    endYear: 1651,
    dateDisplay: '22/08/1642 – 03/09/1651',
    durationDisplay: '9 năm qua 3 cuộc nội chiến lật đổ quân chủ chuyên chế',
    durationDays: 3299,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Phái Nghị Viện ("Đầu Tròn" — Roundheads) & Quân Đội Kiểu Mới (New Model Army)',
        badge: 'Nghị viện Anh (Cromwell)',
        commanders: ['Huân tước Bảo hộ Oliver Cromwell', 'Tổng tư lệnh Sir Thomas Fairfax', 'Bá tước xứ Manchester', 'Đô đốc Robert Blake'],
        troopStrength: '22.000 tinh binh chuyên nghiệp **Quân đội Kiểu mới (New Model Army)** áo đỏ cùng các đạo quân địa phương (~60.000–80.000 người)',
        casualties: '~34.000 binh sĩ Nghị viện tử trận',
        equipmentLosses: 'Thiệt hại tại Lostwithiel (1644) dẫn tới cải tổ toàn diện lập Quân đội Kiểu mới năm 1645',
      },
      sideB: {
        name: 'Phái Bảo Hoàng ("Kỵ Sĩ" — Cavaliers) Của Quốc Vương Charles I & Charles II',
        badge: 'Quân Bảo hoàng (Charles I)',
        commanders: ['Quốc vương Charles I (bị xử tử 1649)', 'Hoàng thân Rupert sông Rhine', 'Hầu tước xứ Montrose', 'Charles II (trận Worcester 1651)'],
        troopStrength: '~50.000 – 70.000 quân Bảo hoàng Anh, quý tộc kỵ binh & liên minh Bảo hoàng Scotland',
        casualties: '~50.000 binh sĩ Bảo hoàng tử trận; Vua Charles I bị Quốc hội xét xử và chém đầu tại Whitehall ngày 30/01/1649!',
        equipmentLosses: 'Toàn bộ bộ binh tinh nhuệ và thư từ mật của Vua Charles I bị thu giữ tại trận Naseby (14/06/1645)',
      },
    },
    stats: {
      totalTroopsMobilized: '~250.000+ quân trên khắp ba vương quốc Anh – Scotland – Ireland',
      troopsNumeric: 260000,
      totalDeathsEstimate: '~190.000 – 200.000 người tại Anh & >400.000 người trên toàn quần đảo Anh – Ireland (tỷ lệ dân số thiệt mạng cao hơn cả Thế chiến I của Anh!)',
      deathsNumeric: 250000,
      civilianToll: 'Bệnh dịch sốt phát ban chiến trường và các chiến dịch khốc liệt tại Ireland (Drogheda & Wexford 1649)',
      materialAndEconomicCost: 'Lần đầu tiên trong lịch sử châu Âu cận đại một vị Quốc vương đương nhiệm bị Nghị viện xét xử công khai vì tội phản quốc và thành lập nền Cộng hòa (Khối Thịnh vượng chung Anh)',
      dailyDeathRateEstimate: 'Trận Marston Moor (02/07/1644): 45.000 quân đụng độ, hơn 4.500 binh sĩ Bảo hoàng tử trận trong một buổi chiều tối',
    },
    weaponsAndTactics: [
      '**Kỵ binh Sườn Sắt (Ironsides)** kỷ luật thép của Oliver Cromwell: không mải mê truy kích cướp chiến lợi phẩm như Hoàng thân Rupert mà dừng lại ngay sau cú đột kích để vòng ra đánh sập sườn bộ binh đối phương!',
      '**Quân đội Kiểu mới (New Model Army — 1645)**: đạo quân thường trực chuyên nghiệp đầu tiên mặc quân phục Đỏ thống nhất, thăng tiến theo tài năng thực chiến thay vì tước vị quý tộc',
      'Chiến thuật bộ binh đan xen **Giáo dài (Pike) và Súng hỏa mai (Musket — "Pike and Shot")** tiêu chuẩn thế kỷ 17',
    ],
    causes: 'Xung đột gay gắt giữa thuyết "Quân quyền Thiên tử" chuyên chế của Vua Charles I nhà Stuart (cai trị 11 năm không triệu tập Quốc hội, tự ý thu thuế tàu biển) với quyền lập pháp – tài chính của Nghị viện và phong trào Thanh giáo (Puritan).',
    phases: [
      {
        phaseTitle: 'Từ Edgehill Đến Chiến Thắng Marston Moor Miền Bắc (1642 – 1644)',
        period: '1642 – 1644',
        description: 'Vua Charles I dựng cờ tại Nottingham, đặt hành dinh ở Oxford trong khi Nghị viện giữ London và hải quân. Ngày 02/07/1644, kỵ binh Sườn Sắt của Oliver Cromwell liên quân với người giao ước Scotland đánh tan Hoàng thân Rupert tại Marston Moor, tước đoạt toàn bộ miền Bắc Anh.'
      },
      {
        phaseTitle: 'Ra Đời Quân Đội Kiểu Mới, Quyết Chiến Naseby & Xử Tử Vua Charles I (1645 – 1649)',
        period: '1645 – 30/01/1649',
        description: 'Tháng 6/1645, Quân đội Kiểu mới của Thomas Fairfax và Cromwell nghiền nát đạo quân chính của Vua Charles I tại Naseby. Sau khi Charles I bí mật châm ngòi Nội chiến lần 2 (1648) và thất bại ở Preston, Nghị viện lập Tòa án Tối cao xét xử, xử tử nhà vua ngày 30/01/1649 và tuyên bố thành lập Cộng hòa.'
      },
      {
        phaseTitle: 'Chiến Dịch Dunbar – Worcester & Nền Bảo Hộ Của Cromwell (1649 – 1651)',
        period: '1649 – 03/09/1651',
        description: 'Cromwell chinh phục Ireland (1649), đánh bại quân Scotland ở Dunbar (1650) và tiêu diệt đạo quân xâm nhập cuối cùng của Charles II tại trận Worcester (03/09/1651), trở thành Huân tước Bảo hộ nắm quyền toàn quần đảo Anh.'
      }
    ],
    outcome: 'Chiến thắng hoàn toàn của Nghị viện và Quân đội Kiểu mới; thành lập Khối Thịnh vượng chung Anh (1649–1660). Dù vương triều phục hồi năm 1660, truyền thống quyền lực tối cao của Nghị viện được xác lập vĩnh viễn sau Cách mạng Vinh quang 1688.',
    historicalImpact: 'Mở đường trực tiếp cho chế độ Quân chủ Lập hiến và Cách mạng Công nghiệp Anh; đồng thời truyền thống quân phục áo Đỏ (Redcoats) của Quân đội Kiểu mới trở thành biểu tượng của Quân đội Anh suốt hơn 2 thế kỷ.',
    keyBattles: [
      {
        name: 'Trận Marston Moor (Gần York)',
        date: '02/07/1644',
        lat: 53.964,
        lng: -1.262,
        combatants: '~28.000 liên quân Nghị viện – Scotland (Cromwell, Fairfax) vs ~18.000 quân Bảo hoàng (Hoàng thân Rupert)',
        casualties: 'Bảo hoàng mất ~4.150 tử trận & 1.500 bị bắt; Nghị viện mất ~300 người',
        summary: 'Trận đánh lớn nhất trên đất Anh suốt Nội chiến, làm nên danh hiệu "Sườn Sắt" của Cromwell.'
      },
      {
        name: 'Trận Quyết Chiến Naseby (Northamptonshire)',
        date: '14/06/1645',
        lat: 52.416,
        lng: -0.995,
        combatants: '~14.000 Quân đội Kiểu mới (Fairfax, Cromwell) vs ~9.000 quân chủ lực Vua Charles I & Rupert',
        casualties: 'Charles I mất 1.000 tử trận & 5.000 tinh binh bị bắt cùng toàn bộ pháo binh',
        summary: 'Đòn hủy diệt không thể gượng dậy đối với quân chủ lực Hoàng gia Anh.'
      },
      {
        name: 'Trận Worcester (Trận Cuối Cùng Của Nội Chiến Anh)',
        date: '03/09/1651',
        lat: 52.189,
        lng: -2.221,
        combatants: '~28.000 quân Cromwell vs ~12.000 quân Bảo hoàng Charles II',
        casualties: '3.000 quân Bảo hoàng tử trận, 10.000 bị bắt; Charles II phải trốn trên cây sồi sang Pháp lưu vong',
        summary: 'Chiến dịch bao vây vượt sông kép khép lại hoàn toàn 9 năm Nội chiến Anh.'
      }
    ],
    mapConfig: {
      center: [52.8, -1.5],
      zoom: 6,
      theaters: [
        {
          name: 'Thủ đô London & Đông Anh (Thành trì Nghị viện & Cromwell)',
          lat: 51.51,
          lng: -0.13,
          radiusKm: 95,
          side: 'A',
          description: 'Trung tâm tài chính, hải quân và căn cứ tuyển mộ Kỵ binh Sườn Sắt miền Đông.'
        },
        {
          name: 'Hành dinh Hoàng gia Oxford & Tây Nam Anh (Charles I)',
          lat: 51.75,
          lng: -1.25,
          radiusKm: 85,
          side: 'B',
          description: 'Thủ đô thời chiến của Vua Charles I từ năm 1642 đến 1646.'
        },
        {
          name: 'Chiến trường quyết định Midlands & Bắc Anh (Naseby – Marston Moor)',
          lat: 52.9,
          lng: -1.2,
          radiusKm: 110,
          side: 'contested',
          description: 'Vùng giao tranh ác liệt định đoạt ngôi báu nước Anh.'
        }
      ],
      movements: [
        {
          label: '1644–1645: Quân đội Nghị viện & Cromwell từ Đông Anh tiến lên thắng Marston Moor rồi nghiền nát Charles I tại Naseby',
          from: [52.2, 0.12],
          waypoints: [[53.96, -1.26]],
          to: [52.42, -1.0],
          side: 'A',
          year: '1644–1645'
        },
        {
          label: '1650–1651: Cromwell bắc tiến thắng Dunbar (Scotland) rồi truy kích tiêu diệt Charles II tại Worcester',
          from: [51.51, -0.13],
          waypoints: [[56.0, -2.51]],
          to: [52.19, -2.22],
          side: 'A',
          year: '1650–1651'
        }
      ]
    }
  },

  // =========================================================================
  // 15. CHIẾN TRANH MIẾN ĐIỆN – XIÊM LA & SỰ SỤP ĐỔ AYUTTHAYA (1547 – 1793)
  // =========================================================================
  {
    id: 'siamo-burmese-wars',
    name: 'Chiến Tranh Miến Điện – Xiêm La & Sự Sụp Đổ Kinh Đô Ayutthaya (1547 – 1793)',
    englishName: 'Burmese–Siamese Wars & Fall of Ayutthaya (1547–1793)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Lục địa Đông Nam Á (Myanmar – Thái Lan – Lanna – Tenasserim)',
    startYear: 1547,
    endYear: 1793,
    dateDisplay: '1547 – 1793 (Đỉnh điểm: Sụp đổ Ayutthaya ngày 07/04/1767)',
    durationDisplay: 'Hơn 2 thế kỷ tranh hùng bá quyền lục địa Đông Nam Á (gần 20 chiến dịch lớn)',
    durationDays: 89790,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Chế Miến Điện (Vương Triều Toungoo & Vương Triều Konbaung)',
        badge: 'Đế chế Miến Điện (Toungoo – Konbaung)',
        commanders: ['Hoàng đế Bayinnaung ("Người Chiến thắng Mười Phương")', 'Quốc vương Alaungpaya', 'Quốc vương Hsinbyushin', 'Đại tướng Maha Nawrahta & Ne Myo Thihapate'],
        troopStrength: 'Thời Bayinnaung (1563–1569) huy động tới ~200.000–300.000 quân đa sắc tộc; năm 1765–1767 huy động 70.000–80.000 tinh binh Konbaung',
        casualties: '>200.000 binh sĩ tử trận qua hai thế kỷ viễn chinh xuyên rừng núi Trường Sơn – Đèo Ba Chùa',
        equipmentLosses: 'Sau khi phá hủy Ayutthaya (1767), chủ lực Miến Điện phải rút gấp về phía Bắc để đánh bại 4 lần quân Thanh xâm lược (1765–1769)',
      },
      sideB: {
        name: 'Vương Quốc Xiêm La (Triều Ayutthaya → Thonburi → Chakri / Bangkok)',
        badge: 'Vương quốc Xiêm La (Naresuan – Taksin – Rama I)',
        commanders: ['Quốc vương Naresuan Đại đế', 'Nữ anh hùng Hoàng hậu Suriyothai', 'Quốc vương Taksin Đại đế (Trịnh Quốc Anh)', 'Quốc vương Rama I (Phật Yodfa Chulalok)'],
        troopStrength: '60.000 – 120.000 bộ binh, tượng binh Hoàng gia & lính đánh thuê pháo thủ Bồ Đào Nha – Nhật Bản',
        casualties: '>250.000 quân nhân và dân thường; Kinh đô 417 năm tuổi Ayutthaya bị thiêu rụi hoàn toàn tháng 4/1767',
        equipmentLosses: 'Hàng chục vạn cư dân, nghệ nhân và kho tàng sử biên niên Ayutthaya bị phá hủy hoặc đưa về Ava năm 1767',
      },
    },
    stats: {
      totalTroopsMobilized: '>800.000 lượt quân qua các cuộc đại chiến thế kỷ 16–18',
      troopsNumeric: 850000,
      totalDeathsEstimate: '~450.000 – 600.000 quân nhân và dân thường',
      deathsNumeric: 520000,
      civilianToll: 'Thảm họa sụp đổ kinh đô đảo sông Ayutthaya (07/04/1767) làm dân số vùng trung tâm giảm từ ~300.000 xuống còn vài vạn người',
      materialAndEconomicCost: 'Dẫn tới sự ra đời của kinh đô mới Thonburi – Bangkok (1767/1782) sát biển hơn, định hình Vương triều Chakri trị vì Thái Lan đến tận ngày nay (12/2026)',
      dailyDeathRateEstimate: 'Cuộc đấu Voi chiến Hoàng gia Nong Sarai (18/01/1593 — Ngày Quân đội Hoàng gia Thái Lan hiện nay): Naresuan chém Thái tử Miến Điện ngay trên bành voi',
    },
    weaponsAndTactics: [
      '**Quyết đấu Tượng binh Hoàng gia (Yuthahathi)** kết hợp pháo binh lính đánh thuê Bồ Đào Nha trong thế kỷ 16 (trận Nong Sarai 1593)',
      'Bước ngoặt công thành năm 1766–1767 của tướng Miến Điện **Maha Nawrahta**: không rút quân khi mùa lũ sông Chao Phraya dâng ngập như mọi năm trước, mà đóng hàng nghìn thuyền chiến giữ nguyên vòng vây siết chết Ayutthaya suốt 14 tháng!',
      'Cuộc kháng chiến thần tốc của **Vua Taksin** chỉ với 500 nghĩa binh phá vây ra Chanthaburi, đóng thuyền thu hồi quốc thổ trong vòng 7 tháng và chiến lược phòng thủ 9 đạo quân (1785) của **Vua Rama I**',
    ],
    causes: 'Cuộc tranh giành quyền bá chủ đồng bằng màu mỡ lục địa Đông Nam Á, kiểm soát vương quốc Lanna (Chiang Mai), hành lang thương cảng Ấn Độ Dương (Tenasserim/Mergui) và biểu tượng vương quyền "Voi Trắng Thần".',
    phases: [
      {
        phaseTitle: 'Chiến Tranh Voi Trắng Của Bayinnaung & Cuộc Phục Quốc Của Naresuan Đại Đế (1547 – 1605)',
        period: '1547 – 1605',
        description: 'Hoàng đế Toungoo Bayinnaung chinh phục Ayutthaya lần thứ nhất năm 1569 lập nên đế chế rộng nhất lịch sử Đông Nam Á lục địa. Năm 1584, Hoàng tử Naresuan tuyên bố độc lập và đánh gục Thái tử Miến Điện Mingyi Swa trong trận đấu voi huyền thoại Nong Sarai (1593).'
      },
      {
        phaseTitle: 'Nhà Konbaung Vây Hãm Qua Mùa Lũ & Thiêu Hủy Kinh Đô Ayutthaya (1765 – 07/04/1767)',
        period: '1765 – 1767',
        description: 'Hai gọng kìm Miến Điện từ Bắc (Lanna) và Tây (Tenasserim) hợp vây đảo thành Ayutthaya suốt 14 tháng bất chấp mùa nước nổi, đào hầm đốt chân tường gạch và phá vỡ kinh thành ngày 07/04/1767, kết thúc 417 năm triều đại Ayutthaya.'
      },
      {
        phaseTitle: 'Taksin Khôi Phục Độc Lập & Rama I Đập Tan "Chiến Tranh Chín Đạo Quân" (1767 – 1793)',
        period: '1767 – 1793',
        description: 'Tướng Taksin tập hợp lực lượng ở vùng biển phía Đông đánh bật quân đồn trú Miến Điện ngay cuối năm 1767, dời đô về Thonburi. Năm 1785–1786, Vua Rama I (mở đầu Vương triều Chakri ở Bangkok) bẻ gãy cuộc xâm lăng quy mô lớn 144.000 quân "Chín Đạo Quân" của Vua Bodawpaya.'
      }
    ],
    outcome: 'Cân bằng quyền lực chiến lược: Miến Điện giữ bờ biển Tenasserim, còn Xiêm La (dưới Vương triều Chakri tại Bangkok) thống nhất chắc chắn lưu vực Chao Phraya và Lanna (Chiang Mai).',
    historicalImpact: 'Định hình ranh giới lãnh thổ và bản sắc quốc gia hiện đại của Thái Lan và Myanmar; ngày trận đấu voi Nong Sarai (18/01) trở thành Ngày Quân lực Hoàng gia Thái Lan.',
    keyBattles: [
      {
        name: 'Trận Đấu Voi Chiến Hoàng Gia Nong Sarai (Suphan Buri)',
        date: '18/01/1593',
        lat: 14.618,
        lng: 100.025,
        combatants: 'Đại quân Xiêm La (Vua Naresuan Đại đế) vs Đại quân Toungoo Miến Điện (Thái tử Mingyi Swa)',
        casualties: 'Thái tử Mingyi Swa tử trận trên lưng voi chiến, quân Miến Điện rút lui toàn diện',
        summary: 'Biểu tượng anh hùng quân sự nổi tiếng nhất lịch sử vương quốc Xiêm La.'
      },
      {
        name: 'Vây Hãm 14 Tháng & Sụp Đổ Kinh Đô Ayutthaya',
        date: '02/1766 – 07/04/1767',
        lat: 14.353,
        lng: 100.568,
        combatants: '~75.000 quân Konbaung Miến Điện (Maha Nawrahta, Ne Myo Thihapate) vs ~60.000 quân dân Ayutthaya',
        casualties: 'Hàng vạn người chết trận và chết đói, hơn 30.000 hoàng tộc – nghệ nhân bị bắt về Ava',
        summary: 'Sự hủy diệt hoàn toàn một trong những đô thị phồn hoa bậc nhất châu Á thế kỷ 18.'
      },
      {
        name: 'Chiến Dịch Đồn Bang Kaew & Chiến Tranh Chín Đạo Quân (Kanchanaburi)',
        date: '1775 & 1785 – 1786',
        lat: 14.02,
        lng: 99.53,
        combatants: 'Quân đội Xiêm La (Vua Taksin / Vua Rama I) vs 9 Đạo quân xâm nhập của Vua Bodawpaya (144.000 quân)',
        casualties: 'Miến Điện mất ~70.000 quân vì giao chiến và cạn lương tại đèo Ba Chùa – Kanchanaburi',
        summary: 'Bảo vệ vững chắc kinh đô mới Bangkok của Vương triều Chakri.'
      }
    ],
    mapConfig: {
      center: [16.2, 98.8],
      zoom: 6,
      theaters: [
        {
          name: 'Trung tâm Miến Điện: Pegu (Bago) & Ava / Amarapura',
          lat: 17.34,
          lng: 96.48,
          radiusKm: 170,
          side: 'A',
          description: 'Kinh đô xuất phát các đoàn đại quân viễn chinh Toungoo và Konbaung.'
        },
        {
          name: 'Châu thổ Chao Phraya: Cố đô Ayutthaya & Tân đô Bangkok',
          lat: 14.1,
          lng: 100.55,
          radiusKm: 150,
          side: 'B',
          description: 'Trái tim văn minh Xiêm La qua bước chuyển từ Ayutthaya (1767) xuống Thonburi – Bangkok.'
        },
        {
          name: 'Hành lang Đèo Ba Chùa (Kanchanaburi) & Vương quốc Lanna (Chiang Mai)',
          lat: 15.3,
          lng: 98.39,
          radiusKm: 160,
          side: 'contested',
          description: 'Hai cửa ngõ núi rừng chiến lược cho mọi cuộc hành quân qua lại giữa Miến Điện và Xiêm La.'
        }
      ],
      movements: [
        {
          label: '1765–1767: Hai gọng kìm Konbaung từ Chiang Mai (Bắc) và Tenasserim – Đèo Ba Chùa (Tây) hợp vây hủy diệt Ayutthaya',
          from: [18.79, 98.98],
          waypoints: [[16.82, 100.26]],
          to: [14.35, 100.57],
          side: 'A',
          year: '1765–1767'
        },
        {
          label: '10–11/1767: Taksin Đại đế từ căn cứ ven biển Chanthaburi đóng chiến thuyền ngược sông Chao Phraya thu phục Thonburi – Ayutthaya',
          from: [12.61, 102.1],
          waypoints: [[13.36, 100.98], [13.74, 100.49]],
          to: [14.35, 100.57],
          side: 'B',
          year: '11/1767'
        }
      ]
    }
  },

  // =========================================================================
  // 16. CÁCH MẠNG HAITI (1791 – 1804)
  // =========================================================================
  {
    id: 'haitian-revolution',
    name: 'Cách Mạng Độc Lập Haiti (Khởi Nghĩa Nô Lệ Thành Công Duy Nhất Lịch Sử, 1791 – 1804)',
    englishName: 'Haitian Revolution (1791–1804)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Thuộc địa Saint-Domingue / Đảo Hispaniola (Vùng biển Caribe)',
    startYear: 1791,
    endYear: 1804,
    dateDisplay: '21/08/1791 – 01/01/1804',
    durationDisplay: '12 năm 4 tháng đánh bại cả Thực dân Pháp, Quân xâm lược Anh & Tây Ban Nha',
    durationDays: 4516,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Quân Đội Cách Mạng Giải Phóng Nô Lệ Saint-Domingue (Cộng Hòa / Đế Quốc Haiti)',
        badge: 'Quân giải phóng Haiti',
        commanders: ['Đại tướng Toussaint Louverture', 'Jean-Jacques Dessalines', 'Henri Christophe', 'Alexandre Pétion'],
        troopStrength: '~30.000 – 55.000 chiến binh cựu nô lệ được tổ chức thành bán lữ đoàn chính quy kết hợp du kích rừng núi',
        casualties: '~100.000 – 200.000 chiến binh và cựu nô lệ thiệt mạng trong suốt 12 năm chiến tranh khốc liệt',
        equipmentLosses: 'Toussaint Louverture bị quân Pháp lừa bắt đưa về giam chết giá tại lâu đài Fort de Joux (dãy Jura, Pháp) năm 1803',
      },
      sideB: {
        name: 'Đạo Quân Viễn Chinh Pháp Của Napoleon (& Các Đạo Quân Can Thiệp Anh – Tây Ban Nha 1793–1798)',
        badge: 'Viễn chinh Pháp (Napoleon) & Anh',
        commanders: ['Đại tướng Charles Leclerc (em rể Napoleon)', 'Tướng Vicomte de Rochambeau', 'Thiếu tướng Anh Thomas Maitland'],
        troopStrength: '~60.000 tinh binh viễn chinh Pháp của Napoleon (1802–1803) + ~30.000 quân Anh (1793–1798) & quân Tây Ban Nha',
        casualties: '>50.000 quân viễn chinh Pháp tử trận và chết vì sốt vàng da (gồm cả Tổng tư lệnh Leclerc!); Anh cũng mất ~15.000–20.000 quân',
        equipmentLosses: 'Toàn bộ đạo quân tinh nhuệ nhất mà Napoleon gửi sang Tây bán cầu bị xóa sổ tại trận Vertières (18/11/1803)',
      },
    },
    stats: {
      totalTroopsMobilized: '~160.000+ quân bản địa và các cường quốc châu Âu',
      troopsNumeric: 165000,
      totalDeathsEstimate: '~250.000 – 350.000 người (cả hai bên và dân thường trên đảo)',
      deathsNumeric: 300000,
      civilianToll: 'Thuộc địa đường – cà phê giàu nhất thế giới thế kỷ 18 ("Hòn ngọc vùng Antilles") bị tàn phá hoàn toàn cơ sở đồn điền',
      materialAndEconomicCost: 'Thất bại tại Haiti buộc Napoleon từ bỏ mộng đế chế Bắc Mỹ và **bán rẻ toàn bộ vùng Louisiana (2,14 triệu km²) cho Hoa Kỳ năm 1803** chỉ với 15 triệu USD!',
      dailyDeathRateEstimate: 'Mùa hè–thu 1802: hàng trăm binh sĩ Pháp ngã gục mỗi ngày trước đòn phục kích của Dessalines và dịch sốt vàng da',
    },
    weaponsAndTactics: [
      'Tài thao lược thiên tài của **"Spartacus Đen" Toussaint Louverture**: rèn luyện nô lệ đồn điền thành các trung đoàn súng hỏa mai kỷ luật châu Âu, liên tiếp đánh bại cả quân Tây Ban Nha lẫn đạo quân viễn chinh Hoàng gia Anh (1793–1798)',
      'Chiến thuật tiêu thổ kháng chiến, rút vào pháo đài núi sâu (Crête-à-Pierrot) chờ mùa mưa nhiệt đới & dịch sốt vàng da bào mòn quân đoàn Napoleon trước khi tổng phản công',
      'Trận công kiên bằng pháo binh và lưỡi lê anh dũng của tướng François Capois ("Capois-la-Mort") tại **Vertières (18/11/1803)** buộc Pháp đầu hàng',
    ],
    causes: 'Sự bóc lột tàn khốc đối với 500.000 nô lệ châu Phi tại thuộc địa sản xuất 40% đường và 60% cà phê cho châu Âu, kết hợp với tư tưởng "Tự do – Bình đẳng – Bác ái" từ Cách mạng Pháp 1789.',
    phases: [
      {
        phaseTitle: 'Đêm Đốt Đồn Điền Bois Caïman & Toussaint Đánh Bại Quân Anh – Tây Ban Nha (1791 – 1801)',
        period: '1791 – 1801',
        description: 'Tháng 8/1791 nô lệ miền Bắc đồng loạt nổi dậy. Sau khi Quốc hội Cách mạng Pháp tuyên bố bãi bỏ chế độ nô lệ (1794), Toussaint Louverture đứng về phía Cộng hòa Pháp đánh bại hoàn toàn các đạo quân xâm lược Tây Ban Nha và Anh (1798), thống nhất toàn đảo Hispaniola (1801).'
      },
      {
        phaseTitle: 'Napoleon Gửi 60.000 Quân Tái Lập Nô Lệ & Trận Pháo Đài Crête-à-Pierrot (1802)',
        period: '02 – 11/1802',
        description: 'Năm 1802 Napoleon phái em rể là Tướng Leclerc đem hạm đội lớn sang tái lập chế độ nô lệ. Dù Toussaint bị lừa bắt sang Pháp, tin Pháp khôi phục nô lệ ở Guadeloupe khiến Dessalines, Christophe và Pétion hợp lực tổng kháng chiến.'
      },
      {
        phaseTitle: 'Quyết Chiến Vertières & Khai Sinh Cộng Hòa Da Đen Tự Do Đầu Tiên Thế Giới (1803 – 01/01/1804)',
        period: '18/11/1803 – 01/01/1804',
        description: 'Ngày 18/11/1803, Dessalines và Capois công phá cứ điểm cuối cùng Vertières ở ngoại ô Cap-Français buộc Tướng Rochambeau đầu hàng rút quân. Ngày 01/01/1804 tại Gonaïves, Dessalines tuyên bố độc lập, khôi phục tên gốc bản địa Taíno là **Haiti**.'
      }
    ],
    outcome: 'Cuộc khởi nghĩa nô lệ duy nhất trong lịch sử nhân loại dẫn đến việc thành lập một quốc gia độc lập có chủ quyền; Haiti trở thành quốc gia độc lập thứ hai ở châu Mỹ (chỉ sau Hoa Kỳ) và nước Cộng hòa da đen đầu tiên trên thế giới.',
    historicalImpact: 'Gây chấn động toàn bộ trật tự thực dân – nô lệ Đại Tây Dương, truyền cảm hứng và hỗ trợ vũ khí trực tiếp cho Simón Bolívar giải phóng Nam Mỹ, đồng thời gián tiếp nhân đôi diện tích nước Mỹ qua thương vụ Mua vùng Louisiana (1803).',
    keyBattles: [
      {
        name: 'Cuộc Bảo Vệ Pháo Đài Crête-à-Pierrot',
        date: '04 – 24/03/1802',
        lat: 19.124,
        lng: -72.463,
        combatants: '1.200 chiến binh Haiti (Jean-Jacques Dessalines) vs 12.000 tinh binh Pháp (Tướng Charles Leclerc)',
        casualties: 'Quân Pháp mất >2.000 binh sĩ và nhiều tướng bị thương trước khi Dessalines mở đường máu rút lui an toàn',
        summary: 'Trận đánh bẻ gãy nhuệ khí đạo quân viễn chinh của Napoleon.'
      },
      {
        name: 'Đại Chiến Vertières (Gần Cap-Haïtien)',
        date: '18/11/1803',
        lat: 19.736,
        lng: -72.224,
        combatants: '~27.000 quân Cách mạng Haiti (Dessalines, François Capois) vs Quân đồn trú Pháp cuối cùng (Tướng Rochambeau)',
        casualties: 'Cứ điểm phòng thủ cuối cùng của Pháp thất thủ, Rochambeau ký văn kiện đầu hàng ngay sáng hôm sau',
        summary: 'Trận Điện Biên Phủ / Yorktown của Cách mạng giải phóng Haiti.'
      }
    ],
    mapConfig: {
      center: [19.0, -72.3],
      zoom: 7,
      theaters: [
        {
          name: 'Đồng bằng Bắc Haiti & Cảng Cap-Haïtien / Vertières',
          lat: 19.75,
          lng: -72.2,
          radiusKm: 65,
          side: 'A',
          description: 'Cái nôi bùng nổ cuộc khởi nghĩa nô lệ tháng 8/1791 và chiến địa quyết định Vertières 1803.'
        },
        {
          name: 'Thung lũng Artibonite – Gonaïves & Crête-à-Pierrot',
          lat: 19.45,
          lng: -72.68,
          radiusKm: 65,
          side: 'A',
          description: 'Vùng căn cứ kháng chiến và nơi đọc Tuyên ngôn Độc lập Haiti ngày 01/01/1804.'
        },
        {
          name: 'Vịnh Port-au-Prince & Cửa ngõ Hải quân Pháp – Anh',
          lat: 18.54,
          lng: -72.34,
          radiusKm: 70,
          side: 'B',
          description: 'Đầu cầu đổ bộ hải quân của Anh (1794) và hạm đội Pháp Leclerc (1802).'
        }
      ],
      movements: [
        {
          label: '02/1802: Hạm đội Pháp của Tướng Leclerc đổ bộ đồng loạt vào Cap-Français và Port-au-Prince tiến đánh Crête-à-Pierrot',
          from: [19.95, -71.5],
          waypoints: [[19.76, -72.2]],
          to: [19.12, -72.46],
          side: 'B',
          year: '1802'
        },
        {
          label: '1803: Quân đoàn giải phóng Dessalines từ Port-au-Prince & Gonaïves tổng phản công bắc tiến công hạ Vertières',
          from: [18.54, -72.34],
          waypoints: [[19.45, -72.68]],
          to: [19.74, -72.22],
          side: 'A',
          year: '11/1803'
        }
      ]
    }
  },

  // =========================================================================
  // 17. CHIẾN TRANH MEXICO – HOA KỲ (1846 – 1848)
  // =========================================================================
  {
    id: 'mexican-american-war',
    name: 'Chiến Tranh Mexico – Hoa Kỳ (Đổ Bộ Veracruz & Chiếm Thành Phố Mexico, 1846 – 1848)',
    englishName: 'Mexican–American War (1846–1848)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Texas, California, Bắc Mexico & Thung lũng Thành phố Mexico',
    startYear: 1846,
    endYear: 1848,
    dateDisplay: '25/04/1846 – 02/02/1848',
    durationDisplay: '1 năm 9 tháng — Cuộc chiến mở rộng lãnh thổ Hoa Kỳ ra Thái Bình Dương',
    durationDays: 648,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Hợp Chủng Quốc Hoa Kỳ (Thời Tổng Thống James K. Polk)',
        badge: 'Hoa Kỳ (Winfield Scott – Zachary Taylor)',
        commanders: ['Thiếu tướng Tổng chỉ huy Winfield Scott', 'Thiếu tướng Zachary Taylor', 'Đại tá Stephen W. Kearny', 'Các sĩ quan trẻ: Robert E. Lee & Ulysses S. Grant'],
        troopStrength: '~78.700 binh sĩ chính quy và tình nguyện viên + Hạm đội Hải quân Mỹ phong tỏa hai bờ đại dương',
        casualties: '13.283 binh sĩ thiệt mạng (1.733 tử trận trực tiếp & ~11.550 chết vì sốt vàng da, kiết lỵ)',
        equipmentLosses: 'Tổn thất rất thấp nhờ pháo binh dã chiến cơ động ("Flying Artillery") vượt trội',
      },
      sideB: {
        name: 'Đệ Nhị Cộng Hòa Liên Bang Mexico',
        badge: 'Cộng hòa Mexico (Santa Anna)',
        commanders: ['Tổng thống – Đại tướng Antonio López de Santa Anna', 'Tướng Mariano Arista', 'Tướng Pedro de Ampudia', 'Các Thiếu sinh quân Anh hùng Chapultepec (Niños Héroes)'],
        troopStrength: '~70.000 – 82.000 quân thường trực và vệ binh quốc gia',
        casualties: '~16.000 – 25.000 quân nhân và dân thường tử trận, bị thương',
        equipmentLosses: 'Thủ đô Mexico City thất thủ (14/09/1847); Mexico phải nhượng **55% toàn bộ lãnh thổ quốc gia** (~1,36 triệu km²)!',
      },
    },
    stats: {
      totalTroopsMobilized: '~160.000 quân hai bên',
      troopsNumeric: 160000,
      totalDeathsEstimate: '~29.000 – 38.000 quân nhân và dân thường',
      deathsNumeric: 34000,
      civilianToll: 'Thương vong pháo kích tại cảng Veracruz (03/1847) và các trận chiến đường phố quanh Mexico City',
      materialAndEconomicCost: 'Hiệp ước Guadalupe Hidalgo (02/02/1848): Mỹ sáp nhập toàn bộ California, Nevada, Utah, Arizona, New Mexico... ngay đúng 9 ngày sau khi vàng được phát hiện ở California!',
      dailyDeathRateEstimate: 'Trận Lâu đài Chapultepec (12–13/09/1847): các thiếu sinh quân Mexico chiến đấu tới viên đạn cuối cùng bảo vệ thủ đô',
    },
    weaponsAndTactics: [
      '**Chiến dịch đổ bộ đường biển quy mô lớn đầu tiên trong lịch sử Quân đội Mỹ**: 12.000 quân của Tướng Winfield Scott dùng xuồng đổ bộ chuyên dụng "Surfboats" lên bãi biển Veracruz ngày 09/03/1847 mà không mất một binh sĩ nào!',
      '**Pháo binh cơ động nhanh (Flying Artillery)** của Thiếu tá Samuel Ringgold và hỏa lực súng trường nòng xoắn Mississippi đập tan kỵ binh đông gấp ba của Santa Anna tại Buena Vista',
      '"Phòng thí nghiệm thực chiến" nơi hầu hết các danh tướng Nội chiến Mỹ tương lai (Robert E. Lee, Ulysses S. Grant, Stonewall Jackson, George Meade) cùng sát cánh trinh sát mở đường qua đèo núi Cerro Gordo',
    ],
    causes: 'Học thuyết "Vận mệnh Hiển nhiên" (Manifest Destiny) mở rộng nước Mỹ tới Thái Bình Dương, việc Hoa Kỳ sáp nhập Cộng hòa Texas năm 1845 và tranh chấp dải đất biên giới giữa sông Nueces và sông Rio Grande.',
    phases: [
      {
        phaseTitle: 'Mặt Trận Phía Bắc Của Zachary Taylor: Monterrey, Buena Vista & Chiếm California (1846 – 02/1847)',
        period: '04/1846 – 02/1847',
        description: 'Tướng Zachary Taylor vượt sông Rio Grande hạ thành Monterrey và đẩy lùi 15.000 quân Santa Anna chỉ với 4.700 quân tại đèo núi Buena Vista (23/02/1847); đồng thời Kearny và Hải quân Mỹ chiếm New Mexico cùng Thượng California.'
      },
      {
        phaseTitle: 'Đổ Bộ Veracruz & Hành Quân Xuyên Sơn Đột Phá Cerro Gordo (03 – 05/1847)',
        period: '03 – 05/1847',
        description: 'Thay vì băng qua sa mạc phương Bắc, Tướng Winfield Scott đổ bộ 12.000 quân lên cảng Veracruz (theo đúng lộ trình Hernán Cortés 328 năm trước!) và nhờ Đại úy công binh Robert E. Lee tìm đường mòn vách núi đánh bọc sườn phá vỡ đèo Cerro Gordo.'
      },
      {
        phaseTitle: 'Đột Kích Đồi Lâu Đài Chapultepec & Chiếm Thủ Đô Mexico City (08 – 09/1847)',
        period: '08/1847 – 02/02/1848',
        description: 'Sau các trận Contreras và Churubusco, ngày 13/09/1847 Thủy quân lục chiến và Bộ binh Mỹ bắc thang công phá Lâu đài Chapultepec ("From the Halls of Montezuma"), tiến vào Mexico City ngày 14/09/1847, ép ký Hiệp ước Guadalupe Hidalgo (02/1848).'
      }
    ],
    outcome: 'Chiến thắng toàn diện của Hoa Kỳ; theo Hiệp ước Guadalupe Hidalgo (1848), Mexico công nhận biên giới sông Rio Grande của Texas và nhượng 1,36 triệu km² miền Tây Nam cho Mỹ (đổi lấy 15 triệu USD bồi thường).',
    historicalImpact: 'Biến Hoa Kỳ thành siêu cường lục địa trải rộng từ Đại Tây Dương sang Thái Bình Dương, nhưng cuộc tranh cãi gay gắt về việc mở rộng hay cấm chế độ nô lệ trên vùng đất mới lấy từ Mexico đã châm ngòi trực tiếp cho Nội chiến Hoa Kỳ 13 năm sau (1861)!',
    keyBattles: [
      {
        name: 'Trận Đèo Núi Buena Vista (La Angostura, Coahuila)',
        date: '22 – 23/02/1847',
        lat: 25.337,
        lng: -101.047,
        combatants: '4.759 quân Mỹ (Zachary Taylor) vs ~15.000 quân Mexico (Santa Anna)',
        casualties: 'Mỹ mất ~670 thương vong; Mexico mất ~3.400 thương vong và rút lui ban đêm',
        summary: 'Pháo binh cơ động Mỹ cứu vãn phòng tuyến Bắc Mexico, đưa Zachary Taylor đắc cử Tổng thống Mỹ năm 1848.'
      },
      {
        name: 'Chiến Dịch Đổ Bộ & Vây Hạ Cảng Veracruz',
        date: '09 – 29/03/1847',
        lat: 19.2,
        lng: -96.133,
        combatants: '12.000 quân & Hạm đội Hải quân Mỹ (Winfield Scott) vs 4.300 quân đồn trú Mexico',
        casualties: 'Cảng chính bên Vịnh Mexico đầu hàng sau 20 ngày pháo kích thủy – bộ',
        summary: 'Chiến dịch đổ bộ hiệp đồng hải – lục quân mẫu mực nhất thế kỷ 19.'
      },
      {
        name: 'Trận Lâu Đài Chapultepec & Chiếm Thủ Đô Mexico City',
        date: '12 – 14/09/1847',
        lat: 19.42,
        lng: -99.182,
        combatants: '7.200 quân Mỹ (Winfield Scott) vs ~15.000 quân phòng thủ thủ đô & Học viện Quân sự Chapultepec',
        casualties: 'Mỹ mất ~860 thương vong; Mexico mất ~2.600 thương vong (6 Thiếu sinh quân Anh hùng hy sinh)',
        summary: 'Trận công thành quyết định kết thúc cuộc chiến ngay tại trái tim thủ đô Mexico.'
      }
    ],
    mapConfig: {
      center: [23.5, -99.0],
      zoom: 5,
      theaters: [
        {
          name: 'Biên giới Sông Rio Grande & Mặt trận Bắc Mexico (Buena Vista)',
          lat: 25.9,
          lng: -97.5,
          radiusKm: 200,
          side: 'A',
          description: 'Mặt trận mở màn của Tướng Zachary Taylor từ Texas xuống Monterrey – Buena Vista.'
        },
        {
          name: 'Thung lũng Thủ đô Mexico City & Lâu đài Chapultepec',
          lat: 19.43,
          lng: -99.13,
          radiusKm: 160,
          side: 'B',
          description: 'Trung tâm đầu não của Cộng hòa Mexico trên cao nguyên 2.240m.'
        },
        {
          name: 'Hành lang đổ bộ Cảng Veracruz – Đèo Cerro Gordo',
          lat: 19.35,
          lng: -96.8,
          radiusKm: 130,
          side: 'contested',
          description: 'Tuyến tiến công chiến lược từ Vịnh Mexico xuyên dãy Sierra Madre lên thủ đô.'
        }
      ],
      movements: [
        {
          label: '1846–02/1847: Quân đoàn Zachary Taylor từ sông Rio Grande tiến chiếm Monterrey & trụ vững tại Buena Vista',
          from: [26.0, -97.15],
          waypoints: [[25.69, -100.32]],
          to: [25.34, -101.05],
          side: 'A',
          year: '1846–1847'
        },
        {
          label: '03–09/1847: Hạm đội Mỹ từ New Orleans chở quân đoàn Winfield Scott đổ bộ Veracruz, vượt Cerro Gordo hạ Mexico City',
          from: [29.95, -90.07],
          waypoints: [[23.5, -93.5], [19.2, -96.13], [19.43, -96.64]],
          to: [19.42, -99.18],
          side: 'A',
          year: '03–09/1847'
        }
      ]
    }
  },

  // =========================================================================
  // 18. CHIẾN TRANH BÁN ĐẢO CRIMEA (1853 – 1856)
  // =========================================================================
  {
    id: 'crimean-war',
    name: 'Chiến Tranh Bán Đảo Crimea (Vây Hãm Sevastopol & Lữ Đoàn Kỵ Binh Nhẹ, 1853 – 1856)',
    englishName: 'Crimean War (1853–1856)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Bán đảo Crimea, Biển Đen, Danube & Kavkaz',
    startYear: 1853,
    endYear: 1856,
    dateDisplay: '16/10/1853 – 30/03/1856 (Hòa ước Paris)',
    durationDisplay: '2 năm 5 tháng — Cuộc chiến công nghiệp hóa hiện đại đầu tiên của châu Âu',
    durationDays: 896,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Liên Minh Anh – Đệ Nhị Đế Chế Pháp – Đế Quốc Ottoman – Vương Quốc Sardinia',
        badge: 'Liên quân Anh – Pháp – Ottoman',
        commanders: ['Thống chế Pháp Patrice de MacMahon & Pélissier', 'Thống chế Anh Huân tước Raglan', 'Omar Pasha (Ottoman)', 'Nữ điều dưỡng tiên phong Florence Nightingale'],
        troopStrength: '~1.000.000 quân tổng huy động (Pháp ~310.000, Ottoman ~165.000, Anh ~98.000, Sardinia ~18.000 + Hạm đội hơi nước bọc thép)',
        casualties: '~220.000 – 260.000 binh sĩ thiệt mạng (Pháp ~95.000, Anh ~22.000, Ottoman >100.000 — 75% chết vì dịch tả và giá rét!)',
        equipmentLosses: 'Lữ đoàn Kỵ binh Nhẹ quý tộc Anh bị pháo Nga bắn nát tại thung lũng Balaclava (25/10/1854)',
      },
      sideB: {
        name: 'Đế Quốc Nga (Sa Hoàng Nikolai I & Aleksandr II)',
        badge: 'Đế quốc Nga (Nakhimov – Todleben)',
        commanders: ['Đô đốc Pavel Nakhimov', 'Trung tướng Công binh Eduard Todleben', 'Thân vương Aleksandr Menshikov', 'Trung úy pháo binh – Đại văn hào Lev Tolstoy'],
        troopStrength: '~889.000 quân thường trực & Hạm đội Biển Đen đóng tại quân cảng Sevastopol',
        casualties: '~450.000 – 530.000 binh sĩ tử trận và chết vì bệnh dịch tả, sốt phát ban, thương hàn',
        equipmentLosses: 'Toàn bộ Hạm đội Biển Đen của Nga phải tự đánh đắm chắn cửa vịnh Sevastopol; quân cảng Sevastopol thất thủ sau 349 ngày vây hãm',
      },
    },
    stats: {
      totalTroopsMobilized: '~1.900.000 binh sĩ các cường quốc châu Âu và Ottoman',
      troopsNumeric: 1900000,
      totalDeathsEstimate: '~670.000 – 790.000 quân nhân',
      deathsNumeric: 730000,
      civilianToll: 'Các đô thị cảng quanh Crimea và vùng sông Danube chịu tàn phá nặng nề',
      materialAndEconomicCost: 'Thất bại phơi bày sự lạc hậu của chế độ nông nô Nga trước công nghiệp Anh – Pháp, buộc Sa hoàng Aleksandr II ban hành Sắc lệnh Giải phóng Nông nô năm 1861 và bán Alaska cho Mỹ năm 1867!',
      dailyDeathRateEstimate: 'Cuộc vây hãm chiến hào Sevastopol (349 ngày, 1854–1855): bình quân hơn 500 binh sĩ hai bên thiệt mạng mỗi ngày',
    },
    weaponsAndTactics: [
      '**Cách mạng vũ khí công nghiệp**: Súng trường nòng xoắn đạn **Minié** của Anh – Pháp có tầm bắn chính xác 800m nghiền nát các khối bộ binh súng hỏa mai nòng trơn tầm 150m của Nga!',
      'Tàu chiến chạy **hơi nước chân vịt**, pháo đạn nổ (Hải chiến Sinop 1853), **tuyến đường sắt chiến trường** đầu tiên, **điện báo xuyên lục địa** và phóng viên ảnh chiến trường đầu tiên trong lịch sử',
      'Chiến tranh chiến hào công sự đất hiện đại do thiên tài công binh Nga **Eduard Todleben** thiết kế tại đồi Malakoff (Sevastopol) — tiền thân trực tiếp của Thế chiến I, cùng cuộc cách mạng quân y hiện đại của **Florence Nightingale**',
    ],
    causes: '"Vấn đề Phương Đông": tham vọng của Sa hoàng Nikolai I mở rộng ảnh hưởng xuống Đế quốc Ottoman đang suy yếu ("Con bệnh của châu Âu") để kiểm soát eo biển Bosphorus – Dardanelles, vấp phải sự can thiệp của Anh và Hoàng đế Pháp Napoleon III.',
    phases: [
      {
        phaseTitle: 'Hải Chiến Đạn Nổ Sinop & Liên Quân Anh – Pháp Đổ Bộ Bán Đảo Crimea (11/1853 – 09/1854)',
        period: '11/1853 – 09/1854',
        description: 'Tháng 11/1853, Đô đốc Nga Nakhimov dùng đạn pháo nổ hủy diệt hạm đội gỗ Ottoman tại Sinop. Anh và Pháp tuyên chiến, đưa hạm đội hơi nước đổ bộ 60.000 quân lên Crimea và thắng trận Sông Alma (20/09/1854).'
      },
      {
        phaseTitle: 'Balaclava ("Lữ Đoàn Kỵ Binh Nhẹ"), Inkerman & Mùa Đông Chiến Hào (10/1854 – 03/1855)',
        period: '10/1854 – 03/1855',
        description: 'Tại Balaclava (25/10/1854), phòng tuyến mỏng áo đỏ Anh ("Thin Red Line") giữ vững cảng tiếp tế, nhưng mệnh lệnh truyền nhầm khiến 670 kỵ sĩ Lữ đoàn Kỵ binh Nhẹ Anh lao thẳng vào thung lũng đại bác Nga. Hai bên bước vào mùa đông chiến hào khủng khiếp quanh Sevastopol.'
      },
      {
        phaseTitle: 'Công Phá Pháo Đài Đồi Malakoff, Sevastopol Thất Thủ & Hòa Ước Paris (09/1855 – 03/1856)',
        period: '09/1855 – 03/1856',
        description: 'Ngày 08/09/1855, quân đoàn Zouave Pháp do Tướng MacMahon chỉ huy xung phong chiếm cứ điểm then chốt đồi Malakoff ("J’y suis, j’y reste!"), buộc quân Nga rút bỏ Nam Sevastopol. Sa hoàng mới Aleksandr II ký Hòa ước Paris (03/1856) phi quân sự hóa Biển Đen.'
      }
    ],
    outcome: 'Thắng lợi của Liên minh Anh – Pháp – Ottoman – Sardinia; Hòa ước Paris (1856) cấm Nga duy trì hạm đội chiến tranh trên Biển Đen trong 15 năm.',
    historicalImpact: 'Phá vỡ Hệ thống Hòa hợp Châu Âu sau 1815 (mở đường cho thống nhất nước Ý và nước Đức), khai sinh ngành điều dưỡng y tế thống kê hiện đại của Florence Nightingale và thúc đẩy Đại cải cách 1861 tại Nga.',
    keyBattles: [
      {
        name: 'Hải Chiến Sinop (Bờ Bắc Tiểu Á)',
        date: '30/11/1853',
        lat: 42.023,
        lng: 35.153,
        combatants: 'Hạm đội Biển Đen Nga (Đô đốc Pavel Nakhimov) vs Hải đội Ottoman',
        casualties: '11/12 tàu chiến gỗ Ottoman bị đạn pháo nổ Paixhans thiêu rụi cùng ~3.000 thủy thủ',
        summary: 'Trận hải chiến kết liễu kỷ nguyên tàu buồm vỏ gỗ không bọc thép trên thế giới.'
      },
      {
        name: 'Trận Balaclava ("Cuộc Xung Phong Của Lữ Đoàn Kỵ Binh Nhẹ")',
        date: '25/10/1854',
        lat: 44.535,
        lng: 33.623,
        combatants: 'Liên quân Anh – Pháp – Ottoman vs Quân đoàn Nga (Tướng Liprandi)',
        casualties: '278/670 kỵ sĩ Lữ đoàn Kỵ binh Nhẹ Anh thương vong chỉ trong 20 phút lao vào họng pháo 3 phía',
        summary: 'Biểu tượng nổi tiếng toàn cầu về lòng quả cảm bi tráng trước sai lầm mệnh lệnh chỉ huy.'
      },
      {
        name: 'Vây Hãm 349 Ngày & Trận Đồi Malakoff (Sevastopol)',
        date: '17/10/1854 – 09/09/1855',
        lat: 44.604,
        lng: 33.548,
        combatants: '~175.000 liên quân Anh – Pháp – Ottoman – Sardinia vs ~115.000 quân thủ thành Nga (Nakhimov, Todleben)',
        casualties: '>200.000 quân hai bên tử trận & chết bệnh quanh hệ thống chiến hào Sevastopol (Đô đốc Nakhimov tử thương)',
        summary: 'Cuộc công thủ chiến hào công nghiệp khốc liệt nhất thế kỷ 19 tại châu Âu.'
      }
    ],
    mapConfig: {
      center: [43.5, 32.5],
      zoom: 6,
      theaters: [
        {
          name: 'Bán đảo Crimea — Quân cảng Sevastopol & Balaclava',
          lat: 44.61,
          lng: 33.53,
          radiusKm: 110,
          side: 'contested',
          description: 'Chiến trường trọng điểm suốt 349 ngày vây hãm pháo đài Biển Đen.'
        },
        {
          name: 'Eo biển Bosphorus (Istanbul) & Hải cảng Varna (Căn cứ Liên minh)',
          lat: 41.01,
          lng: 28.98,
          radiusKm: 140,
          side: 'A',
          description: 'Hậu phương hậu cần và bệnh viện dã chiến Scutari của Florence Nightingale.'
        },
        {
          name: 'Hậu phương Nam Nga (Odessa – Rostov – Biển Azov)',
          lat: 46.48,
          lng: 30.72,
          radiusKm: 160,
          side: 'B',
          description: 'Tuyến tiếp viện trên bộ gian nan không có đường sắt của Đế quốc Nga.'
        }
      ],
      movements: [
        {
          label: '11/1853: Hạm đội Nga của Đô đốc Nakhimov từ Sevastopol vượt Biển Đen tập kích hủy diệt hải đội Ottoman tại Sinop',
          from: [44.61, 33.53],
          waypoints: [[43.3, 34.4]],
          to: [42.02, 35.15],
          side: 'B',
          year: '11/1853'
        },
        {
          label: '09/1854: Liên hạm đội hơi nước Anh – Pháp từ Istanbul – Varna vượt Biển Đen đổ bộ lên Eupatoria tiến vây Sevastopol',
          from: [41.01, 28.98],
          waypoints: [[43.21, 27.91], [45.19, 33.37]],
          to: [44.61, 33.53],
          side: 'A',
          year: '09/1854'
        }
      ]
    }
  },

  // =========================================================================
  // 19. CHIẾN TRANH TAM ĐỒNG MINH NAM MỸ (1864 – 1870)
  // =========================================================================
  {
    id: 'paraguayan-triple-alliance-war',
    name: 'Chiến Tranh Tam Đồng Minh Nam Mỹ (Paraguay vs. Brazil – Argentina – Uruguay, 1864 – 1870)',
    englishName: 'Paraguayan War / War of the Triple Alliance (1864–1870)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Lưu vực Sông La Plata – Paraná – Paraguay (Nam Mỹ)',
    startYear: 1864,
    endYear: 1870,
    dateDisplay: '12/10/1864 – 01/03/1870',
    durationDisplay: '5 năm 4 tháng — Cuộc chiến liên quốc gia đẫm máu nhất lịch sử Mỹ Latin',
    durationDays: 1966,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Khối Tam Đồng Minh: Đế Quốc Brazil, Cộng Hòa Argentina & Uruguay',
        badge: 'Tam Đồng Minh (Brazil – Argentina – Uruguay)',
        commanders: ['Thống chế Công tước xứ Caxias (Luís Alves de Lima e Silva)', 'Hoàng đế Brazil Pedro II', 'Tổng thống Argentina Bartolomé Mitre', 'Tổng thống Uruguay Venancio Flores'],
        troopStrength: '>200.000 quân (Đế quốc Brazil ~150.000+ lục quân & hạm đội tàu bọc sắt sông Paraná, Argentina ~30.000, Uruguay ~5.600)',
        casualties: '~100.000 – 130.000 binh sĩ thiệt mạng vì giao chiến và dịch tả đầm lầy (Brazil ~50.000–100.000, Argentina ~18.000–30.000)',
        equipmentLosses: 'Tổn thất lớn khi xung phong vào chiến hào Curupayty (09/1866)',
      },
      sideB: {
        name: 'Cộng Hòa Paraguay',
        badge: 'Cộng hòa Paraguay (Solano López)',
        commanders: ['Tổng thống – Nguyên soái Francisco Solano López', 'Chuẩn tướng José Eduvigis Díaz'],
        troopStrength: 'Khởi đầu ~70.000 – 80.000 quân thường trực; cuối cuộc chiến tổng động viên cả thiếu niên 12–15 tuổi và người già (~150.000 lượt)',
        casualties: '**~300.000+ người thiệt mạng (~60% tổng dân số Paraguay và tới ~75–85% nam giới trưởng thành!)**; Tổng thống Solano López tử trận tại Cerro Corá (01/03/1870)',
        equipmentLosses: 'Hạm đội sông bị phá hủy tại Riachuelo (1865), pháo đài Humaitá và thủ đô Asunción thất thủ (1868–1869)',
      },
    },
    stats: {
      totalTroopsMobilized: '~360.000 quân bốn nước Nam Mỹ',
      troopsNumeric: 360000,
      totalDeathsEstimate: '~400.000 – 450.000 quân nhân và dân thường',
      deathsNumeric: 425000,
      civilianToll: 'Thảm họa nhân khẩu học khủng khiếp nhất lịch sử hiện đại đối với một quốc gia có chủ quyền: dân số Paraguay sụt từ ~525.000 xuống chỉ còn ~221.000 người (trong đó chỉ còn chưa đầy 29.000 nam giới!)',
      materialAndEconomicCost: 'Paraguay mất ~140.000 km² lãnh thổ tranh chấp cho Brazil và Argentina; Đế quốc Brazil gánh nợ chiến phí khổng lồ và quân đội trở thành lực lượng chính trị sau đó lật đổ nền quân chủ Brazil (1889)',
      dailyDeathRateEstimate: 'Trận Đầm lầy Tuyutí (24/05/1866): trận đánh dã chiến lớn nhất lịch sử Nam Mỹ với ~19.000 thương vong trong vài giờ',
    },
    weaponsAndTactics: [
      '**Hạm đội tàu chiến bọc thép chạy hơi nước (Ironclad River Monitors)** của Hải quân Đế quốc Brazil đột phá xiềng xích và pháo đài sông Paraguay tại Humaitá (1868)',
      'Hệ thống công sự đất đầm lầy của Tướng José E. Díaz tại **Curupayty (22/09/1866)**: 5.000 quân Paraguay chỉ mất 54 người nhưng hạ gục hơn 4.000 quân Argentina – Brazil!',
      'Khinh khí cầu trinh sát đường không có dây neo lần đầu tiên được Công tước xứ Caxias sử dụng tại Nam Mỹ để vẽ bản đồ pháo đài Paraguay',
    ],
    causes: 'Tổng thống Francisco Solano López muốn giữ thế cân bằng địa chính trị lưu vực sông La Plata sau khi Brazil can thiệp vào Uruguay, dẫn tới việc López liều lĩnh tuyên chiến đồng thời với cả Đế quốc Brazil lẫn Argentina.',
    phases: [
      {
        phaseTitle: 'Paraguay Tiến Công Mato Grosso – Corrientes & Bước Ngoặt Thủy Chiến Riachuelo (1864 – 1865)',
        period: '1864 – 1865',
        description: 'López đánh phủ đầu Mato Grosso (Brazil) và băng qua tỉnh Corrientes (Argentina) khiến Brazil, Argentina, Uruguay ký Hiệp ước Tam Đồng Minh (05/1865). Ngày 11/06/1865, Hải quân Brazil đánh tan hạm đội Paraguay tại trận Riachuelo, khóa chặt mọi ngả sông ra biển của Paraguay.'
      },
      {
        phaseTitle: 'Đầm Lầy Tuyutí, Chiến Hào Curupayty & Vây Phá Pháo Đài Humaitá (1866 – 1868)',
        period: '1866 – 1868',
        description: 'Liên quân thắng trận lớn nhất lịch sử Nam Mỹ tại Tuyutí (24/05/1866) nhưng vấp thảm bại ở Curupayty. Thống chế Brazil Công tước xứ Caxias lên nắm quyền tổng chỉ huy, đưa tàu bọc thép vượt sông công hạ "Gibraltar của Nam Mỹ" Humaitá tháng 8/1868.'
      },
      {
        phaseTitle: 'Chiếm Thủ Đô Asunción, Bi Kịch Acosta Ñu & Cái Chết Của López (1869 – 01/03/1870)',
        period: '1869 – 01/03/1870',
        description: 'Quân Đồng minh chiếm Asunción tháng 1/1869; López rút lên vùng đồi rừng phía Đông Bắc chiến đấu tuyệt vọng với cả lính thiếu niên (trận Acosta Ñu, 16/08/1869 — nay là Ngày Trẻ em của Paraguay!) cho tới khi tử trận cầm kiếm bên suối Cerro Corá ngày 01/03/1870.'
      }
    ],
    outcome: 'Thắng lợi hoàn toàn của Khối Tam Đồng Minh (Brazil – Argentina – Uruguay); Paraguay bị chiếm đóng tới năm 1876 nhưng vẫn giữ được tư cách quốc gia độc lập làm vùng đệm giữa Brazil và Argentina.',
    historicalImpact: 'Định hình vĩnh viễn bản đồ biên giới vùng Nam Nón (Southern Cone) của Nam Mỹ và để lại vết sẹo nhân khẩu học kéo dài nhiều thế hệ tại Paraguay.',
    keyBattles: [
      {
        name: 'Hải Chiến Sông Riachuelo (Sông Paraná, Corrientes)',
        date: '11/06/1865',
        lat: -27.558,
        lng: -58.835,
        combatants: '9 pháo hạm hơi nước Đế quốc Brazil (Đô đốc Barroso) vs 8 tàu hơi nước & pháo nổi Paraguay',
        casualties: 'Hạm đội Paraguay mất 4 tàu hơi nước và quyền kiểm soát hệ thống sông ngòi',
        summary: 'Trận thủy chiến bước ngoặt chuyển Paraguay từ thế tiến công sang bị phong tỏa hoàn toàn.'
      },
      {
        name: 'Đại Chiến Đầm Lầy Tuyutí (Nam Paraguay)',
        date: '24/05/1866',
        lat: -27.204,
        lng: -58.548,
        combatants: '~32.000 quân Tam Đồng Minh (Mitre, Osório) vs ~24.000 tinh binh Paraguay',
        casualties: 'Paraguay mất ~6.000 tử trận & 7.000 bị thương; Đồng minh mất ~4.000 thương vong',
        summary: 'Trận đánh dã chiến quy mô lớn nhất và đẫm máu nhất toàn bộ lịch sử lục địa Nam Mỹ.'
      },
      {
        name: 'Trận Cuối Cùng Cerro Corá (Đông Bắc Paraguay)',
        date: '01/03/1870',
        lat: -22.652,
        lng: -56.026,
        combatants: '4.000 quân truy kích Brazil vs 409 binh sĩ cuối cùng của Nguyên soái Solano López',
        casualties: 'Tổng thống Francisco Solano López tử trận với câu nói cuối cùng "Tôi chết cùng Tổ quốc tôi!"',
        summary: 'Khép lại cuộc chiến thảm khốc nhất lịch sử Mỹ Latin.'
      }
    ],
    mapConfig: {
      center: [-25.5, -57.5],
      zoom: 6,
      theaters: [
        {
          name: 'Hợp lưu Sông Paraná – Paraguay (Riachuelo – Tuyutí – Humaitá)',
          lat: -27.2,
          lng: -58.55,
          radiusKm: 130,
          side: 'contested',
          description: 'Cửa ngõ sông nước đầm lầy nơi diễn ra các trận đại chiến lớn nhất 1865–1868.'
        },
        {
          name: 'Thủ đô Asunción & Rừng núi Cerro Corá (Paraguay)',
          lat: -25.26,
          lng: -57.58,
          radiusKm: 150,
          side: 'B',
          description: 'Trung tâm kháng chiến tới người cuối cùng của chính quyền Solano López.'
        },
        {
          name: 'Hậu phương Tam Đồng Minh: Buenos Aires – Rio Grande do Sul – Montevideo',
          lat: -31.5,
          lng: -58.0,
          radiusKm: 200,
          side: 'A',
          description: 'Tuyến tiếp vận thủy – bộ của liên quân Brazil, Argentina và Uruguay.'
        }
      ],
      movements: [
        {
          label: '1865: Quân Paraguay từ Asunción nam hạ dọc sông Paraná đánh vào Corrientes (Argentina) & Rio Grande do Sul',
          from: [-25.26, -57.58],
          waypoints: [[-27.47, -58.83]],
          to: [-29.75, -57.09],
          side: 'B',
          year: '1865'
        },
        {
          label: '1866–1870: Hạm đội bọc thép & đại quân Tam Đồng Minh ngược sông Paraguay phá Humaitá, chiếm Asunción và truy kích tới Cerro Corá',
          from: [-29.75, -57.09],
          waypoints: [[-27.2, -58.55], [-25.26, -57.58]],
          to: [-22.65, -56.03],
          side: 'A',
          year: '1866–1870'
        }
      ]
    }
  },

  // =========================================================================
  // 20. CHIẾN TRANH PHÁP – PHỔ & THỐNG NHẤT ĐẾ CHẾ ĐỨC (1870 – 1871)
  // =========================================================================
  {
    id: 'franco-prussian-war',
    name: 'Chiến Tranh Pháp – Phổ & Sự Ra Đời Đế Quốc Đức Thống Nhất (1870 – 1871)',
    englishName: 'Franco-Prussian War (1870–1871)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Đông Bắc Pháp (Alsace – Lorraine – Sedan) & Thủ đô Paris',
    startYear: 1870,
    endYear: 1871,
    dateDisplay: '19/07/1870 – 10/05/1871',
    durationDisplay: '9 tháng 3 tuần — Cú đảo lộn hoàn toàn cán cân quyền lực châu Âu cận đại',
    durationDays: 295,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Liên Bang Bắc Đức (Vương Quốc Phổ Lãnh Đạo) & Các Quốc Gia Nam Đức (Bavaria, Württemberg, Baden)',
        badge: 'Liên minh Phổ – Đức (Bismarck – Moltke)',
        commanders: ['Quốc vương – Hoàng đế Wilhelm I', 'Thủ tướng Sắt Otto von Bismarck', 'Tổng tham mưu trưởng Thống chế Helmuth von Moltke Lớn', 'Thái tử Friedrich'],
        troopStrength: 'Khởi đầu động viên thần tốc 380.000 quân bằng đường sắt trong 18 ngày; tổng huy động **1.494.000 quân Đức**',
        casualties: '44.781 quân nhân thiệt mạng & 89.732 bị thương',
        equipmentLosses: 'Tổn thất nặng bộ binh Cận vệ Phổ trước súng trường Chassepot Pháp tại trận Gravelotte – St. Privat (18/08/1870)',
      },
      sideB: {
        name: 'Đệ Nhị Đế Chế Pháp (đến 04/09/1870) → Chính Phủ Vệ Quốc Đệ Tam Cộng Hòa Pháp',
        badge: 'Đế chế / Cộng hòa Pháp',
        commanders: ['Hoàng đế Napoleon III (bị bắt sống tại Sedan!)', 'Thống chế Patrice de MacMahon', 'Thống chế François Achille Bazaine', 'Bộ trưởng Nội vụ Léon Gambetta'],
        troopStrength: '~910.000 quân chính quy Đế chế + >1.000.000 quân Vệ quốc & du kích Francs-tireurs tổng huy động',
        casualties: '~138.871 quân nhân thiệt mạng, 143.000 bị thương & **474.414 tù binh bị bắt** (cả Hoàng đế Napoleon III cùng 2 tập đoàn quân!)',
        equipmentLosses: 'Mất Alsace – Lorraine, phải bồi thường 5 tỷ Franc vàng và nhìn Vua Phổ đăng cơ Hoàng đế Đức ngay tại Phòng Gương Cung điện Versailles!',
      },
    },
    stats: {
      totalTroopsMobilized: '~3.400.000 quân Đức và Pháp',
      troopsNumeric: 3400000,
      totalDeathsEstimate: '~184.000 quân nhân + ~250.000 dân thường (dịch đậu mùa & vây hãm Paris)',
      deathsNumeric: 250000,
      civilianToll: 'Thủ đô Paris 2 triệu dân bị bao vây suốt 132 ngày mùa đông giá rét và dẫn thẳng tới sự bùng nổ của **Công xã Paris (18/03 – 28/05/1871)**',
      materialAndEconomicCost: 'Chấm dứt 200 năm bá quyền lục địa châu Âu của Pháp từ thời Louis XIV, đưa Đế quốc Đức thống nhất lên vị trí cường quốc công nghiệp – quân sự số 1 lục địa Âu',
      dailyDeathRateEstimate: 'Trận Gravelotte (18/08/1870) & Đại chiến Sedan (01–02/09/1870): hơn 30.000 thương vong và 104.000 quân Pháp bị bắt sống chỉ trong vài ngày',
    },
    weaponsAndTactics: [
      '**Bộ Tổng Tham mưu Hiện đại của Thống chế Moltke Lớn**: lập lịch trình vận chuyển 380.000 quân bằng 6 tuyến **đường sắt** ra biên giới chính xác tới từng phút ("Hành quân phân tán, hợp kích tập trung")',
      '**Đại bác thép nạp hậu nòng xoắn Krupp C64** của Phổ bắn xa, nhanh và chính xác gấp đôi pháo đồng nạp miệng của Pháp, khắc chế hoàn toàn ưu thế súng trường Chassepot và súng nhiều nòng Mitrailleuse của Pháp',
      'Bộ trưởng Pháp Léon Gambetta bay bằng **khinh khí cầu vượt qua vòng vây bầu trời Paris** xuống miền Nam tổ chức các đạo quân mới tiếp tục kháng chiến',
    ],
    causes: 'Chiến lược thống nhất nước Đức bằng "Sắt và Máu" của Thủ tướng Phổ Otto von Bismarck; bức điện tín Ems (Ems Dispatch) do Bismarck biên tập khéo léo đã kích động Hoàng đế Napoleon III vội vã tuyên chiến với Phổ ngày 19/07/1870.',
    phases: [
      {
        phaseTitle: 'Động Viên Đường Sắt Thần Tốc & Vây Khốn Tập Đoàn Quân Bazaine Tại Metz (07 – 08/1870)',
        period: '07 – 08/1870',
        description: 'Ngay khi Pháp còn đang hỗn loạn tập kết, 3 tập đoàn quân Đức đã tràn qua biên giới Alsace – Lorraine. Sau trận huyết chiến Mars-la-Tour và Gravelotte (18/08/1870), 180.000 tinh binh Pháp của Thống chế Bazaine bị giam chặt trong pháo đài Metz.'
      },
      {
        phaseTitle: 'Thảm Họa Lòng Chảo Sedan — Bắt Sống Hoàng Đế Napoleon III (01 – 02/09/1870)',
        period: '01 – 02/09/1870',
        description: 'Hoàng đế Napoleon III và Thống chế MacMahon dẫn 120.000 quân đi giải vây cho Metz thì bị Moltke khép vòng vây hợp điểm tại lòng chảo Sedan sát biên giới Bỉ. Dưới mưa đạn của 500 khẩu pháo thép Krupp từ các ngọn đồi bao quanh, ngày 02/09/1870 Hoàng đế Napoleon III cùng 104.000 quân Pháp hạ vũ khí đầu hàng — Đệ nhị Đế chế sụp đổ!'
      },
      {
        phaseTitle: 'Vây Hãm Paris, Tuyên Bố Đế Chế Đức Tại Versailles & Công Xã Paris (09/1870 – 05/1871)',
        period: '09/1870 – 05/1871',
        description: 'Chính phủ Đệ tam Cộng hòa non trẻ tiếp tục kháng cự nhưng Paris bị bao vây chặt suốt mùa đông. Ngày 18/01/1871, ngay tại Phòng Gương Cung điện Versailles, Bismarck tuyên bố thành lập Đế quốc Đức thống nhất. Hòa ước Frankfurt (10/05/1871) cắt Alsace – Lorraine cho Đức, gieo mầm hận thù trực tiếp cho Thế chiến I (1914)!'
      }
    ],
    outcome: 'Chiến thắng áp đảo của Phổ và liên minh Đức; thành lập Đế quốc Đức thống nhất dưới triều Hohenzollern; tại Pháp, Đệ nhị Đế chế sụp đổ nhường chỗ cho Đệ tam Cộng hòa Pháp và sự kiện lịch sử Công xã Paris 1871.',
    historicalImpact: 'Làm thay đổi tận gốc bản đồ chính trị châu Âu: ngoài việc thống nhất nước Đức, việc Pháp rút quân đồn trú khỏi Rome tháng 8/1870 cũng giúp Vương quốc Ý tiến vào Rome hoàn tất công cuộc Thống nhất nước Ý (09/1870)!',
    keyBattles: [
      {
        name: 'Đại Chiến Gravelotte – Saint-Privat (Tây Metz, Lorraine)',
        date: '18/08/1870',
        lat: 49.136,
        lng: 6.007,
        combatants: '188.000 quân Phổ – Đức (Moltke) vs 112.000 quân Pháp (Thống chế Bazaine)',
        casualties: 'Đức mất ~20.160 thương vong; Pháp mất ~12.270 thương vong nhưng bị dồn ép khóa chặt vào pháo đài Metz',
        summary: 'Trận đánh lớn nhất cuộc chiến cho thấy sức sát thương khủng khiếp của súng trường nạp hậu hiện đại.'
      },
      {
        name: 'Đại Chiến Bao Vây Lòng Chảo Sedan',
        date: '01 – 02/09/1870',
        lat: 49.702,
        lng: 4.942,
        combatants: '~200.000 quân Đức & 774 pháo Krupp (Moltke) vs ~120.000 quân Pháp (Hoàng đế Napoleon III, MacMahon)',
        casualties: 'Pháp mất 17.000 chết/bị thương & **104.000 bị bắt làm tù binh cùng Hoàng đế Napoleon III!**',
        summary: 'Một trong những trận bao vây tiêu diệt hoàn hảo nhất lịch sử quân sự hiện đại (tiền thân học thuyết Cannae của Đức).'
      },
      {
        name: 'Cuộc Vây Hãm Thủ Đô Paris (132 Ngày)',
        date: '19/09/1870 – 28/01/1871',
        lat: 48.856,
        lng: 2.352,
        combatants: '~240.000 quân bao vây Đức vs ~400.000 quân đồn trú & Vệ binh Quốc gia Paris',
        casualties: '>60.000 binh sĩ và cư dân Paris thiệt mạng vì giao tranh, giá rét và thiếu lương thực',
        summary: 'Kết thúc bằng lễ đăng cơ Hoàng đế Đức tại Versailles và sự bùng nổ Công xã Paris tháng 3/1871.'
      }
    ],
    mapConfig: {
      center: [49.1, 4.9],
      zoom: 6,
      theaters: [
        {
          name: 'Sông Rhine – Palatinate (Bàn đạp đường sắt Phổ – Đức)',
          lat: 49.45,
          lng: 7.75,
          radiusKm: 110,
          side: 'A',
          description: 'Đầu mối 6 tuyến đường sắt tập kết 380.000 đại quân Đức của Thống chế Moltke.'
        },
        {
          name: 'Chiến trường Biên giới: Alsace – Metz – Lòng chảo Sedan',
          lat: 49.4,
          lng: 5.5,
          radiusKm: 115,
          side: 'contested',
          description: 'Nơi hai tập đoàn quân chủ lực của Đệ nhị Đế chế Pháp bị bao vây xóa sổ tháng 8–9/1870.'
        },
        {
          name: 'Thủ đô Paris – Versailles & Thung lũng sông Loire',
          lat: 48.85,
          lng: 2.35,
          radiusKm: 120,
          side: 'B',
          description: 'Trái tim kháng chiến của Đệ tam Cộng hòa Pháp mùa đông 1870–1871.'
        }
      ],
      movements: [
        {
          label: '08–09/1870: Quân đoàn Phổ – Đức vượt biên giới phong tỏa Metz rồi ngoặt lên phía Bắc khép vòng vây bắt sống Napoleon III tại Sedan',
          from: [49.45, 7.77],
          waypoints: [[49.12, 6.18], [49.14, 5.1]],
          to: [49.7, 4.94],
          side: 'A',
          year: '08–09/1870'
        },
        {
          label: '09/1870–01/1871: Từ Sedan đại quân Đức tiến thẳng về phía Tây khép kín vòng vây thủ đô Paris & đóng đại bản doanh ở Versailles',
          from: [49.7, 4.94],
          waypoints: [[49.25, 4.03], [48.95, 2.88]],
          to: [48.86, 2.35],
          side: 'A',
          year: '09/1870'
        }
      ]
    }
  },

  // =========================================================================
  // 21. CHIẾN TRANH BOER LẦN THỨ HAI TẠI NAM PHI (1899 – 1902)
  // =========================================================================
  {
    id: 'second-boer-war',
    name: 'Chiến Tranh Boer Lần Thứ Hai Tại Nam Phi (Đế Quốc Anh vs. Biệt Kích Boer, 1899 – 1902)',
    englishName: 'Second Boer War / South African War (1899–1902)',
    eraId: 'industrial-19c',
    scale: 'major',
    region: 'Nam Phi (Transvaal, Bang Tự do Orange, Natal & Thuộc địa Cape)',
    startYear: 1899,
    endYear: 1902,
    dateDisplay: '11/10/1899 – 31/05/1902',
    durationDisplay: '2 năm 7 tháng — Cuộc chiến thuộc địa tốn kém nhất của Đế quốc Anh thời Victoria',
    durationDays: 963,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Quốc Anh & Quân Đoàn Các Xứ Tự Trị (Canada, Úc, New Zealand)',
        badge: 'Đế quốc Anh (Roberts – Kitchener)',
        commanders: ['Thống chế Huân tước Frederick Roberts', 'Thống chế Huân tước Herbert Kitchener', 'Tướng Redvers Buller', 'Phóng viên chiến trường trẻ Winston Churchill'],
        troopStrength: '**~448.000 – 500.000 binh sĩ** huy động từ khắp Đế quốc Anh để chống lại chưa đầy 88.000 dân binh Boer!',
        casualties: '22.092 binh sĩ thiệt mạng (7.894 tử trận & ~14.000 chết vì thương hàn) và 75.000 người bị thương/ốm nặng',
        equipmentLosses: 'Thất bại nhục nhã trong "Tuần lễ Đen tối" (12/1899) buộc Quân đội Anh phải từ bỏ quân phục Đỏ sặc sỡ để chuyển hẳn sang quân phục màu Khaki ngụy trang!',
      },
      sideB: {
        name: 'Liên Minh Hai Nước Cộng Hòa Boer: Cộng Hòa Nam Phi (Transvaal) & Bang Tự Do Orange',
        badge: 'Liên quân Cộng hòa Boer',
        commanders: ['Tổng thống Transvaal Paul Kruger', 'Đại tướng Louis Botha', 'Tướng biệt kích Christiaan de Wet', 'Tướng Koos de la Rey & Jan Smuts'],
        troopStrength: '~88.000 kỵ binh dân binh bắn tỉa cơ động (**Boer Commandos** — tại trận cùng lúc chỉ khoảng 35.000–45.000 người)',
        casualties: '~7.000 chiến binh Boer tử trận + **~28.000 phụ nữ, trẻ em Boer & >20.000 người Nam Phi bản địa chết trong các trại tập trung của Anh!**',
        equipmentLosses: 'Hai thủ đô Bloemfontein và Pretoria thất thủ năm 1900, toàn bộ nông trại bị đốt cháy trong chiến thuật tiêu thổ của Kitchener',
      },
    },
    stats: {
      totalTroopsMobilized: '~550.000 quân hai bên',
      troopsNumeric: 550000,
      totalDeathsEstimate: '~75.000 – 80.000 quân nhân và dân thường (phần lớn là phụ nữ và trẻ em trong trại tập trung)',
      deathsNumeric: 77000,
      civilianToll: 'Chính sách đốt trang trại và hệ thống trại tập trung giam giữ dân thường của Kitchener làm thiệt mạng ~48.000 dân thường Boer và người Phi bản địa vì dịch sởi – thương hàn, gây làn sóng phẫn nộ quốc tế',
      materialAndEconomicCost: 'Tiêu tốn của Anh hơn 211 triệu Bảng vàng (~250 tỷ USD quy đổi) nhằm kiểm soát mỏ vàng Witwatersrand (Johannesburg) lớn nhất thế giới',
      dailyDeathRateEstimate: '"Tuần lễ Đen tối" (10–15/12/1899) & Trận đồi Spion Kop (24/01/1900): hàng nghìn lính Anh gục ngã trước hỏa lực súng trường thuốc súng không khói Mauser từ chiến hào giấu kín',
    },
    weaponsAndTactics: [
      'Sự ra đời của thuật ngữ **"Biệt kích" (Commando)** hiện đại: kỵ binh dân binh Boer cưỡi ngựa cơ động cao, không mặc quân phục cứng nhắc, ẩn nấp trong chiến hào đá bắn tỉa từ cự ly 1.000m bằng **súng trường Đức Mauser 1895 dùng thuốc súng không khói**!',
      'Chấm dứt vĩnh viễn lối đánh đội hình dày quân phục sặc sỡ thế kỷ 19: Quân đội Anh buộc phải mặc **quân phục Khaki** và đào chiến hào phân tán',
      'Chiến lược chống du kích tàn khốc của Kitchener (1900–1902): giăng **8.000 lô cốt thép (Blockhouses)** nối bằng hàng vạn km dây thép gai chia nhỏ thảo nguyên Nam Phi',
    ],
    causes: 'Việc phát hiện các mỏ kim cương Kimberley và đặc biệt là mỏ vàng khổng lồ Witwatersrand tại Cộng hòa Transvaal (1886) khiến Đế quốc Anh (Cecil Rhodes, Alfred Milner) quyết tâm thôn tính hai nước cộng hòa độc lập của người Boer gốc Hà Lan.',
    phases: [
      {
        phaseTitle: 'Quân Boer Phủ Đầu Vây Ladysmith – Mafeking & "Tuần Lễ Đen Tối" Của Anh (10/1899 – 01/1900)',
        period: '10/1899 – 01/1900',
        description: 'Tháng 10/1899 người Boer tấn công phủ đầu, vây chặt 3 thị trấn chiến lược Kimberley, Mafeking và Ladysmith; trong "Tuần lễ Đen tối" tháng 12/1899 và trận đồi Spion Kop (01/1900), các xạ thủ Mauser Boer liên tiếp đánh gục 3 đạo quân giải vây của Anh.'
      },
      {
        phaseTitle: 'Đại Quân 450.000 Người Của Thống Chế Roberts Chiếm Bloemfontein & Pretoria (02 – 09/1900)',
        period: '02 – 09/1900',
        description: 'Anh huy động viện binh khổng lồ từ khắp Đế quốc dưới quyền Thống chế Roberts và Kitchener, bao vây tướng Cronjé ở Paardeberg, giải vây Mafeking và tiến chiếm thủ đô Bloemfontein cùng Pretoria tháng 6/1900.'
      },
      {
        phaseTitle: 'Chiến Tranh Du Kích Biệt Kích Commando & Hòa Ước Vereeniging (09/1900 – 31/05/1902)',
        period: '09/1900 – 05/1902',
        description: 'Từ chối đầu hàng, các tướng Louis Botha, De Wet và Jan Smuts mở cuộc chiến tranh biệt kích cơ động suốt gần 2 năm khiến Anh sa lầy, buộc Kitchener dựng mạng lưới 8.000 lô cốt dây thép gai và tiêu thổ nông trại cho tới Hòa ước Vereeniging (31/05/1902).'
      }
    ],
    outcome: 'Đế quốc Anh sáp nhập Transvaal và Bang Tự do Orange với cái giá rất đắt, phải hứa trao quyền tự trị sớm và bồi thường tái thiết; năm 1910 hợp nhất thành Liên bang Nam Phi (với chính tướng Boer Louis Botha làm Thủ tướng đầu tiên!).',
    historicalImpact: 'Báo trước toàn bộ diện mạo chiến tranh hiện đại thế kỷ 20: thuốc súng không khói, chiến hào ngụy trang, dây thép gai, lô cốt, chiến tranh biệt kích Commando và bi kịch trại tập trung dân thường.',
    keyBattles: [
      {
        name: 'Trận Sông Tugela – Colenso ("Tuần Lễ Đen Tối")',
        date: '15/12/1899',
        lat: -28.736,
        lng: 29.824,
        combatants: '21.000 quân Anh (Tướng Redvers Buller) vs 4.500 xạ thủ Boer giấu mình (Tướng Louis Botha)',
        casualties: 'Anh mất 1.139 thương vong & 10 đại bác; quân Boer chỉ mất 38 người!',
        summary: 'Bài học kinh điển về uy lực súng trường thuốc súng không khói từ công sự ngụy trang.'
      },
      {
        name: 'Trận Đồi Spion Kop (Natal)',
        date: '23 – 24/01/1900',
        lat: -28.65,
        lng: 29.516,
        combatants: '~20.000 quân Anh vs ~8.000 quân Boer (Louis Botha) — cả Gandhi (tình nguyện viên tải thương) và Churchill đều có mặt tại trận địa!',
        casualties: 'Quân Anh mất ~1.500 thương vong trên đỉnh đồi mù sương trước khi rút lui',
        summary: 'Một địa danh hiếm hoi trong lịch sử nơi Winston Churchill, Mahatma Gandhi và Louis Botha cùng hiện diện.'
      },
      {
        name: 'Trận Bao Vây Paardeberg & Giải Phóng Mafeking',
        date: '18 – 27/02/1900 & 17/05/1900',
        lat: -28.983,
        lng: 25.083,
        combatants: 'Đại quân Thống chế Roberts & Kitchener vs 4.000 quân Boer của Tướng Piet Cronjé',
        casualties: '4.000 quân Boer đầu hàng tại Paardeberg, mở đường cho quân Anh tiến vào Bloemfontein và Pretoria',
        summary: 'Bước ngoặt kết thúc giai đoạn chiến tranh quy ước chuyển sang chiến tranh du kích Commando.'
      }
    ],
    mapConfig: {
      center: [-27.8, 27.5],
      zoom: 5,
      theaters: [
        {
          name: 'Cộng hòa Transvaal (Pretoria & Mỏ vàng Johannesburg) & Bang Tự do Orange',
          lat: -26.2,
          lng: 28.04,
          radiusKm: 230,
          side: 'B',
          description: 'Hai nước Cộng hòa Boer giàu mỏ vàng – kim cương trên cao nguyên Highveld.'
        },
        {
          name: 'Thuộc địa Cape & Cảng Durban / Natal (Đầu cầu Đế quốc Anh)',
          lat: -29.86,
          lng: 31.02,
          radiusKm: 200,
          side: 'A',
          description: 'Các hải cảng tiếp nhận 450.000 quân viện binh Đế quốc Anh.'
        },
        {
          name: 'Mặt trận Sông Tugela – Ladysmith – Spion Kop & Kimberley',
          lat: -28.56,
          lng: 29.78,
          radiusKm: 160,
          side: 'contested',
          description: 'Vành đai giao tranh đẫm máu nhất giai đoạn 1899–1900.'
        }
      ],
      movements: [
        {
          label: '10/1899: Kỵ binh Boer từ Transvaal – Orange tràn qua biên giới bao vây Ladysmith, Kimberley & Mafeking',
          from: [-25.75, 28.19],
          waypoints: [[-27.5, 29.5]],
          to: [-28.56, 29.78],
          side: 'B',
          year: '10/1899'
        },
        {
          label: '02–06/1900: Đại quân Thống chế Roberts từ Thuộc địa Cape dọc đường sắt vượt Paardeberg tiến chiếm Bloemfontein & Pretoria',
          from: [-33.92, 18.42],
          waypoints: [[-28.74, 24.76], [-29.12, 26.21], [-26.2, 28.04]],
          to: [-25.75, 28.19],
          side: 'A',
          year: '1900'
        }
      ]
    }
  },

  // =========================================================================
  // 22. NỘI CHIẾN TÂY BAN NHA (1936 – 1939)
  // =========================================================================
  {
    id: 'spanish-civil-war',
    name: 'Nội Chiến Tây Ban Nha ("Cuộc Tổng Diễn Tập Trước Thế Chiến II", 1936 – 1939)',
    englishName: 'Spanish Civil War (1936–1939)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Toàn lãnh thổ Tây Ban Nha',
    startYear: 1936,
    endYear: 1939,
    dateDisplay: '17/07/1936 – 01/04/1939',
    durationDisplay: '2 năm 8 tháng 2 tuần',
    durationDays: 988,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Phe Quốc Gia (Tướng Francisco Franco) — Hậu Thuẫn Bởi Đức Quốc Xã & Phát Xít Ý',
        badge: 'Phe Quốc gia (Franco) + Đức – Ý',
        commanders: ['Đại tướng Thống chế Francisco Franco', 'Tướng Emilio Mola', 'Không đoàn Condor Đức (Wolfram von Richthofen)', 'Quân đoàn Tình nguyện Ý CTV'],
        troopStrength: '~600.000 quân Quốc gia & Đạo quân Châu Phi + ~75.000 quân Phát xít Ý + ~19.000 quân Không đoàn Condor Đức Quốc xã + 10.000 quân Bồ Đào Nha',
        casualties: '~90.000 – 110.000 binh sĩ tử trận',
        equipmentLosses: 'Tổn thất hàng trăm máy bay và xe tăng trong các chiến dịch vây Madrid, Guadalajara và Sông Ebro',
      },
      sideB: {
        name: 'Đệ Nhị Cộng Hòa Tây Ban Nha, Mặt Trận Bình Dân & Lữ Đoàn Quốc Tế (& Cố Vấn Liên Xô)',
        badge: 'Cộng hòa Tây Ban Nha & Lữ đoàn Quốc tế',
        commanders: ['Thủ tướng Juan Negrín & Tổng thống Manuel Azaña', 'Tướng Vicente Rojo Lluch', 'Tướng José Miaja (Phòng thủ Madrid)', 'Các Lữ đoàn Quốc tế (35.000 tình nguyện viên từ 53 quốc gia)'],
        troopStrength: '~450.000 – 750.000 quân Nhân dân Cộng hòa + ~35.000 chiến sĩ Lữ đoàn Quốc tế + ~3.000 cố vấn/phi công Liên Xô',
        casualties: '~110.000 – 130.000 binh sĩ tử trận + hàng trăm nghìn người bị xử tử hoặc lưu vong sang Pháp sau tháng 4/1939',
        equipmentLosses: 'Mất hoàn toàn Catalonia (01/1939) và thủ đô Madrid (28/03/1939) khi bị Anh – Pháp cấm vận vũ khí dưới chính sách "Không can thiệp"',
      },
    },
    stats: {
      totalTroopsMobilized: '~1.450.000 quân hai phe và các lực lượng quốc tế',
      troopsNumeric: 1450000,
      totalDeathsEstimate: '~500.000 người thiệt mạng (chiến trường, không kích, thanh trừng hậu phương & bệnh tật)',
      deathsNumeric: 500000,
      civilianToll: 'Vụ **Không đoàn Condor Đức ném bom hủy diệt thị trấn Guernica (26/04/1937)** mở đầu thời đại không kích khủng bố đô thị dân sự (được Picasso bất tử hóa trong bức tranh *Guernica*), cùng gần 500.000 người tị nạn vượt dãy Pyrenees',
      materialAndEconomicCost: 'Trữ lượng vàng lớn thứ 4 thế giới của Ngân hàng Tây Ban Nha cạn sạch chi trả vũ khí; thiết lập chế độ độc tài Franco kéo dài suốt 36 năm (1939–1975)',
      dailyDeathRateEstimate: 'Chiến dịch vượt sông Ebro (07–11/1938): 115 ngày huyết chiến tiêu hao với hơn 140.000 thương vong hai bên',
    },
    weaponsAndTactics: [
      '**Phòng thử nghiệm vũ khí Thế chiến II**: Đức Quốc xã lần đầu thử nghiệm thực chiến tiêm kích **Messerschmitt Bf 109**, oanh tạc cơ bổ nhào **Ju 87 Stuka**, pháo phòng không bắn tăng **88mm Flak** và cầu hàng không chiến lược đầu tiên lịch sử (chở quân Franco từ Maroc qua eo biển Gibraltar)',
      'Liên Xô thử nghiệm xe tăng **T-26, BT-5** và tiêm kích Polikarpov I-16; trong khi dân quân Cộng hòa phát minh rộng rãi chai xăng tự chế chống tăng (sau này người Phần Lan đặt tên là Cocktail Molotov)',
      'Khẩu hiệu bất hủ **"¡No pasarán!" (Chúng không thể đi qua!)** trong cuộc bảo vệ thủ đô Madrid mùa thu 1936',
    ],
    causes: 'Mâu thuẫn xã hội – ý thức hệ sâu sắc tại Tây Ban Nha thập niên 1930 giữa liên minh cải cách cánh tả Mặt trận Bình Dân đắc cử tháng 2/1936 với giới tướng lĩnh bảo thủ quân đội, địa chủ, Giáo hội và đảng Falange phát xít.',
    phases: [
      {
        phaseTitle: 'Đảo Chính Quân Sự, Cầu Hàng Không Maroc & Cuộc Bảo Vệ Madrid "¡No Pasarán!" (07/1936 – 03/1937)',
        period: '07/1936 – 03/1937',
        description: 'Cuộc đảo chính ngày 17/07/1936 thất bại ở Madrid và Barcelona nhưng máy bay vận tải Junkers Đức giúp Franco không vận Đạo quân Châu Phi vượt biển lên bán đảo. Tháng 11/1936, quân dân Madrid cùng Lữ đoàn Quốc tế và xe tăng Liên Xô chặn đứng Franco ở Khu Đại học và đánh bại quân đoàn Ý ở Guadalajara (03/1937).'
      },
      {
        phaseTitle: 'Ném Bom Guernica, Chinh Phục Miền Bắc & Cắt Đôi Lãnh Thổ Cộng Hòa (04/1937 – 04/1938)',
        period: '04/1937 – 04/1938',
        description: 'Franco chuyển hướng đánh miền Bắc công nghiệp (xứ Basque – Asturias), nơi Không đoàn Condor ném bom san phẳng thị trấn Guernica (26/04/1937). Sau trận Teruel giá buốt, tháng 4/1938 quân Franco tiến ra bờ Địa Trung Hải cắt đôi vùng Cộng hòa giữa Madrid và Barcelona.'
      },
      {
        phaseTitle: 'Đại Chiến Sông Ebro & Sự Sụp Đổ Của Đệ Nhị Cộng Hòa (07/1938 – 01/04/1939)',
        period: '07/1938 – 04/1939',
        description: 'Tướng Cộng hòa Vicente Rojo tung đòn vượt sông Ebro bất ngờ (25/07/1938) nhưng bị ưu thế không quân – pháo binh Đức–Ý đẩy lùi sau 4 tháng đẫm máu. Barcelona thất thủ tháng 1/1939 và Madrid đầu hàng cuối tháng 3/1939 — chỉ 5 tháng trước khi Thế chiến II bùng nổ!'
      }
    ],
    outcome: 'Phe Quốc gia của Tướng Francisco Franco giành toàn thắng, thiết lập nhà nước độc tài Franco tới năm 1975; Hitler và Mussolini củng cố chặt chẽ Trục phát xít Berlin – Rome.',
    historicalImpact: 'Được toàn bộ giới sử học coi là "Màn tổng diễn tập đẫm máu của Chiến tranh Thế giới thứ hai", nơi học thuyết hiệp đồng Không quân bổ nhào – Thiết giáp (Blitzkrieg) của Đức được hoàn thiện.',
    keyBattles: [
      {
        name: 'Cuộc Chiến Bảo Vệ Thủ Đô Madrid ("¡No Pasarán!")',
        date: '08 – 23/11/1936 (vây hãm kéo dài tới 03/1939)',
        lat: 40.416,
        lng: -3.703,
        combatants: 'Quân dân Cộng hòa Madrid & Lữ đoàn Quốc tế XI–XII (Tướng Miaja, Rojo) vs Đạo quân Châu Phi của Franco',
        casualties: '>10.000 thương vong hai bên ngay trong tháng 11/1936 tại Khu Đại học Madrid',
        summary: 'Chặn đứng âm mưu đánh nhanh thắng nhanh của Franco suốt gần 3 năm.'
      },
      {
        name: 'Vụ Không Kích Hủy Diệt Thị Trấn Guernica (Xứ Basque)',
        date: '26/04/1937',
        lat: 43.315,
        lng: -2.679,
        combatants: 'Không đoàn Condor Đức Quốc xã & Không quân Phát xít Ý vs Thị trấn dân sự Guernica',
        casualties: 'Hàng trăm tới hơn 1.600 dân thường thiệt mạng, 70% thị trấn bị bom cháy san phẳng',
        summary: 'Cột mốc đen tối mở đầu chiến tranh không kích hủy diệt mục tiêu dân sự thời hiện đại.'
      },
      {
        name: 'Đại Chiến Vượt Sông Ebro (Catalonia – Aragón)',
        date: '25/07 – 16/11/1938',
        lat: 41.055,
        lng: 0.435,
        combatants: '~80.000–100.000 quân Cộng hòa (Tướng Vicente Rojo) vs >120.000 quân Quốc gia & 500 máy bay Đức–Ý',
        casualties: 'Cộng hòa mất ~70.000–75.000 thương vong/tù binh; Quốc gia mất ~60.000 thương vong',
        summary: 'Trận đánh lớn nhất Nội chiến Tây Ban Nha, vắt kiệt lực lượng dự bị cuối cùng của phe Cộng hòa.'
      }
    ],
    mapConfig: {
      center: [40.2, -3.5],
      zoom: 6,
      theaters: [
        {
          name: 'Tây Tây Ban Nha: Burgos – Salamanca – Sevilla (Vùng Phe Quốc gia Franco)',
          lat: 40.97,
          lng: -5.66,
          radiusKm: 170,
          side: 'A',
          description: 'Đại bản doanh chính phủ Franco và hành lang nối từ Maroc lên Bắc Tây Ban Nha.'
        },
        {
          name: 'Thủ đô Madrid – Valencia & Catalonia / Barcelona (Vùng Cộng hòa)',
          lat: 40.42,
          lng: -3.7,
          radiusKm: 170,
          side: 'B',
          description: 'Các trung tâm công nghiệp lớn và thành lũy kháng chiến kiên cường của Đệ nhị Cộng hòa.'
        },
        {
          name: 'Mặt trận Sông Ebro & Vành đai Công nghiệp Xứ Basque (Guernica – Bilbao)',
          lat: 41.2,
          lng: 0.4,
          radiusKm: 140,
          side: 'contested',
          description: 'Hai mặt trận quyết định kết cục chiến lược của cuộc nội chiến.'
        }
      ],
      movements: [
        {
          label: '07–11/1936: Cầu hàng không Đức đưa Đạo quân Châu Phi của Franco từ Maroc vượt eo biển Gibraltar qua Sevilla tiến công Madrid',
          from: [35.57, -5.37],
          waypoints: [[37.39, -5.99], [38.88, -6.97]],
          to: [40.42, -3.7],
          side: 'A',
          year: '1936'
        },
        {
          label: '1938–01/1939: Quân Franco đẩy lùi chiến dịch Sông Ebro, tiến ra Địa Trung Hải cắt đôi Cộng hòa và đánh chiếm Barcelona',
          from: [41.65, -0.88],
          waypoints: [[41.06, 0.44]],
          to: [41.39, 2.17],
          side: 'A',
          year: '1938–1939'
        }
      ]
    }
  },

  // =========================================================================
  // 23. CHIẾN TRANH MÙA ĐÔNG LIÊN XÔ – PHẦN LAN (1939 – 1940)
  // =========================================================================
  {
    id: 'winter-war-finland-1939',
    name: 'Chiến Tranh Mùa Đông Liên Xô – Phần Lan (Phòng Tuyến Mannerheim & Chiến Thuật Motti, 1939 – 1940)',
    englishName: 'Winter War (Soviet Union vs. Finland, 1939–1940)',
    eraId: 'twentieth-century',
    scale: 'regional',
    region: 'Eo đất Karelia & Rừng tuyết Bắc Cực Phần Lan (-40°C)',
    startYear: 1939,
    endYear: 1940,
    dateDisplay: '30/11/1939 – 13/03/1940 (105 ngày đêm)',
    durationDisplay: '3 tháng 13 ngày chiến đấu dưới cái lạnh -43°C',
    durationDays: 105,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Cộng Hòa Phần Lan',
        badge: 'Cộng hòa Phần Lan (Mannerheim)',
        commanders: ['Thống chế Carl Gustaf Emil Mannerheim', 'Đại tá Hjalmar Siilasvuo (Trận Suomussalmi)', 'Xạ thủ bắn tỉa huyền thoại Simo Häyhä ("Tử thần Trắng")'],
        troopStrength: '300.000 – 346.000 binh sĩ trượt tuyết ngụy trang áo trắng, nhưng chỉ có **32 xe tăng** và **114 máy bay**!',
        casualties: '25.904 quân nhân tử trận & 43.557 bị thương',
        equipmentLosses: 'Mất ~9% lãnh thổ (Eo đất Karelia & thành phố Viipuri/Vyborg) theo Hòa ước Moskva nhưng giữ vững độc lập quốc gia',
      },
      sideB: {
        name: 'Liên Bang Cộng Hòa Xã Hội Chủ Nghĩa Xô Viết (Liên Xô)',
        badge: 'Hồng quân Liên Xô',
        commanders: ['Nguyên soái Semyon Timoshenko (từ 01/1940)', 'Nguyên soái Kliment Voroshilov', 'Đại tướng Kirill Meretskov'],
        troopStrength: '~760.000 – 1.000.000 quân Hồng quân, **6.541 xe tăng** và **3.880 máy bay**',
        casualties: '**126.875 – 167.976 quân nhân tử trận/mất tích** & ~265.000 bị thương và bỏng lạnh!',
        equipmentLosses: 'Mất **2.268 – 3.543 xe tăng** và >500 máy bay trước chai xăng "Cocktail Molotov" & súng chống tăng Phần Lan',
      },
    },
    stats: {
      totalTroopsMobilized: '~1.300.000 quân hai bên',
      troopsNumeric: 1300000,
      totalDeathsEstimate: '~153.000 – 195.000 quân nhân và ~1.000 dân thường Phần Lan',
      deathsNumeric: 175000,
      civilianToll: '422.000 người dân Phần Lan tại Karelia (12% dân số cả nước!) tự nguyện di tản toàn bộ về phía Tây để không sống dưới quyền sáp nhập',
      materialAndEconomicCost: 'Tỷ lệ tổn thất chênh lệch khiến Liên Xô bị khai trừ khỏi Hội Quốc Liên (12/1939) và buộc Hồng quân cải tổ toàn diện trước năm 1941, nhưng cũng khiến Hitler đánh giá sai lầm sức mạnh thực sự của Liên Xô!',
      dailyDeathRateEstimate: '105 ngày đêm: bình quân hơn **1.600 binh sĩ hai bên tử trận mỗi ngày** trong rừng tuyết âm 40 độ C',
    },
    weaponsAndTactics: [
      '**Chiến thuật bao vây chia cắt "Motti" (Đống củi)** của bộ binh trượt tuyết áo choàng trắng Phần Lan: lướt xuyên rừng rậm đêm Bắc Cực cắt một đoàn xe cơ giới dài nhiều km trên đường độc đạo thành từng khúc nhỏ rồi tiêu diệt từng khúc (Trận Đường Raate – Suomussalmi!)',
      'Tên gọi **"Cocktail Molotov"** chính thức ra đời tại đây: Phần Lan sản xuất công nghiệp hơn 500.000 chai bom cháy Alko ném vào khe hút gió động cơ xe tăng Liên Xô',
      'Kỷ lục xạ thủ bắn tỉa mọi thời đại của hạ sĩ nông dân **Simo Häyhä ("Tử thần Trắng" — Belaya Smert)**: tiêu diệt hơn **505 binh sĩ đối phương** trong chưa đầy 100 ngày bằng súng trường Mosin-Nagant M/28-30 **không dùng ống ngắm quang học** để tránh lóa kính!',
    ],
    causes: 'Sau Hiệp ước Xô – Đức (08/1939), Stalin yêu cầu Phần Lan lùi biên giới trên Eo đất Karelia xa thành phố Leningrad thêm 25 km và cho thuê căn cứ hải quân Hanko; khi Helsinki từ chối nhượng chủ quyền, Hồng quân mở cuộc tấn công ngày 30/11/1939.',
    phases: [
      {
        phaseTitle: 'Phòng Tuyến Mannerheim Đứng Vững & Kỳ Tích Bao Vây Motti Tại Suomussalmi (12/1939 – 01/1940)',
        period: '11/1939 – 01/1940',
        description: 'Cuộc tiến công ban đầu của Voroshilov bị chặn đứng tại Phòng tuyến Mannerheim. Ở miền Trung, chỉ với 11.000 binh sĩ trượt tuyết không xe tăng, Đại tá Siilasvuo dùng chiến thuật Motti xóa sổ hoàn toàn 2 sư đoàn cơ giới Liên Xô (Sư đoàn 163 & Sư đoàn 44 tinh nhuệ) trên con đường rừng Raate băng giá (-40°C).'
      },
      {
        phaseTitle: 'Timoshenko Tổng Công Kích Đột Phá Eo Đất Karelia & Hòa Ước Moskva (02 – 13/03/1940)',
        period: '02 – 13/03/1940',
        description: 'Tháng 1/1940 Stalin giao quyền cho Timoshenko, tập trung 600.000 quân cùng hàng nghìn pháo hạng nặng bắn nát từng boong-ke bê tông tại Summa (Eo đất Karelia). Đứng trước nguy cơ cạn đạn pháo, Phần Lan ký Hòa ước Moskva (13/03/1940): nhượng vùng biên Karelia nhưng bảo toàn trọn vẹn nền độc lập tự chủ.'
      }
    ],
    outcome: 'Liên Xô giành được vùng đệm lãnh thổ quanh Leningrad (nhiều hơn yêu sách trước chiến tranh) nhưng chịu tổn thất nhân mạng và xe tăng khổng lồ; Phần Lan giữ vững nền độc lập và thể chế dân chủ.',
    historicalImpact: 'Trở thành sách giáo khoa kinh điển của mọi học viện quân sự thế giới về tác chiến mùa đông Bắc Cực, ngụy trang tuyết, bắn tỉa và lấy chiến tranh phi đối xứng thắng cơ giới hạng nặng.',
    keyBattles: [
      {
        name: 'Trận Suomussalmi & Đường Rừng Raate (Chiến Thuật Motti Kinh Điển)',
        date: '07/12/1939 – 08/01/1940',
        lat: 64.887,
        lng: 29.054,
        combatants: '~11.000 bộ binh trượt tuyết Phần Lan (Đại tá Siilasvuo) vs ~45.000–55.000 quân cơ giới Liên Xô (Sư đoàn 163 & 44)',
        casualties: 'Phần Lan mất ~900 người; Liên Xô mất >22.000 tử trận/chết cóng, 2.100 tù binh & 86 xe tăng bị thu giữ!',
        summary: 'Một trong những chiến thắng lấy ít thắng nhiều bằng địa hình rừng tuyết ngoạn mục nhất thế kỷ 20.'
      },
      {
        name: 'Trận Sông Kollaa ("Kollaa Sẽ Đứng Vững!" — Chiến Địa Của Simo Häyhä)',
        date: '07/12/1939 – 13/03/1940',
        lat: 61.88,
        lng: 32.16,
        combatants: 'Sư đoàn 12 Phần Lan (có Xạ thủ Simo Häyhä) vs Quân đoàn 56 Liên Xô (4 sư đoàn)',
        casualties: 'Quân Phần Lan giữ vững phòng tuyến Kollaa suốt tới phút đình chiến cuối cùng',
        summary: 'Nơi xạ thủ Simo Häyhä lập kỷ lục >505 phát bắn tỉa xác nhận trong mùa đông khắc nghiệt.'
      },
      {
        name: 'Hai Trận Summa & Đột Phá Phòng Tuyến Mannerheim (Eo Đất Karelia)',
        date: '16–22/12/1939 & 01–15/02/1940',
        lat: 60.515,
        lng: 28.995,
        combatants: 'Quân đoàn II Phần Lan (Mannerheim) vs Tập đoàn quân 7 & 13 Liên Xô (Timoshenko)',
        casualties: '>50.000 thương vong hai bên quanh cụm lô cốt cửa ngõ dẫn vào thành phố Viipuri',
        summary: 'Hỏa lực pháo binh mật độ cao của Timoshenko cuối cùng chọc thủng tuyến phòng thủ chính của Phần Lan.'
      }
    ],
    mapConfig: {
      center: [62.5, 29.5],
      zoom: 5,
      theaters: [
        {
          name: 'Eo đất Karelia — Phòng tuyến Mannerheim & Thành phố Viipuri',
          lat: 60.71,
          lng: 28.75,
          radiusKm: 110,
          side: 'contested',
          description: 'Mặt trận chính chỉ cách Leningrad 32 km với mật độ hỏa lực pháo – tăng dày đặc nhất.'
        },
        {
          name: 'Rừng tuyết Trung Phần Lan (Suomussalmi – Đường Raate – Kollaa)',
          lat: 64.88,
          lng: 29.05,
          radiusKm: 160,
          side: 'A',
          description: 'Rừng thông tuyết trắng nơi bộ binh trượt tuyết Phần Lan dùng chiến thuật Motti chia cắt các sư đoàn cơ giới.'
        },
        {
          name: 'Hậu phương Leningrad & Tuyến đường sắt Murmansk (Liên Xô)',
          lat: 59.93,
          lng: 30.33,
          radiusKm: 150,
          side: 'B',
          description: 'Căn cứ chỉ huy và hậu cần chiến dịch của Hồng quân Liên Xô.'
        }
      ],
      movements: [
        {
          label: '12/1939–01/1940: Hai sư đoàn cơ giới Liên Xô tiến theo đường rừng Raate nhằm cắt đôi Phần Lan nhưng bị bao vây Motti tại Suomussalmi',
          from: [64.95, 31.1],
          waypoints: [[64.85, 29.65]],
          to: [64.89, 29.05],
          side: 'B',
          year: '12/1939'
        },
        {
          label: '02/1940: Đại quân Timoshenko từ Leningrad tập trung pháo hạng nặng đột phá Summa trên Phòng tuyến Mannerheim tiến tới Viipuri',
          from: [59.93, 30.33],
          waypoints: [[60.52, 29.0]],
          to: [60.71, 28.75],
          side: 'B',
          year: '02/1940'
        }
      ]
    }
  },

  // =========================================================================
  // 24. CHIẾN TRANH GIÀNH ĐỘC LẬP ALGERIA (1954 – 1962)
  // =========================================================================
  {
    id: 'algerian-war-independence',
    name: 'Chiến Tranh Giành Độc Lập Algeria (FLN vs. Thực Dân Pháp, 1954 – 1962)',
    englishName: 'Algerian War of Independence (1954–1962)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Bắc Phi (Thủ đô Algiers, Dãy núi Aurès – Kabylie & Biên giới Tunisia – Maroc)',
    startYear: 1954,
    endYear: 1962,
    dateDisplay: '01/11/1954 – 19/03/1962 (Độc lập chính thức: 05/07/1962)',
    durationDisplay: '7 năm 4 tháng — Cuộc chiến phi thực dân hóa dữ dội nhất thế kỷ 20 tại châu Phi',
    durationDays: 2695,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Mặt Trận Giải Phóng Dân Tộc Algeria (FLN) & Quân Đội Giải Phóng Quốc Gia (ALN)',
        badge: 'Mặt trận Giải phóng FLN (Algeria)',
        commanders: ['Ahmed Ben Bella', 'Houari Boumédiène', 'Larbi Ben M’hidi & Saadi Yacef (Trận Algiers)', 'Mustapha Ben Boulaïd & Krim Belkacem'],
        troopStrength: '~130.000 – 150.000 chiến sĩ ALN (trong nước & lực lượng biên giới tại Tunisia – Maroc)',
        casualties: '~150.000 – 250.000 chiến sĩ tử trận (cùng hàng trăm nghìn dân thường Algeria thiệt mạng)',
        equipmentLosses: 'Mạng lưới đô thị tại khu cổ phố Casbah (Algiers) bị đánh phá năm 1957 nhưng thắng lợi hoàn toàn trên mặt trận chính trị – quốc tế',
      },
      sideB: {
        name: 'Đệ Tứ & Đệ Ngũ Cộng Hòa Pháp (& Tổ Chức Đảo Chính Cực Hữu OAS 1961–1962)',
        badge: 'Quân đội Pháp (Massu – Challe)',
        commanders: ['Tổng thống Charles de Gaulle (từ 06/1958)', 'Đại tướng Maurice Challe', 'Tướng dù Jacques Massu', 'Tướng Raoul Salan (sau cầm đầu đảo chính OAS)'],
        troopStrength: '**~470.000 quân viễn chinh Pháp** (Lính dù tinh nhuệ, Lê dương Pháp) + ~180.000 lính phụ lực bản địa Harkis',
        casualties: '25.600 binh sĩ Pháp tử trận & 65.000 bị thương (ngoài ra hàng chục nghìn lính Harkis bị trả thù sau năm 1962)',
        equipmentLosses: 'Cuộc khủng hoảng chiến tranh trực tiếp đánh sập nền Đệ tứ Cộng hòa Pháp tháng 5/1958 và gây ra âm mưu đảo chính tướng lĩnh năm 1961!',
      },
    },
    stats: {
      totalTroopsMobilized: '~800.000 quân hai bên',
      troopsNumeric: 800000,
      totalDeathsEstimate: '~400.000 – 1.000.000+ người (sử gia Pháp ước tính ~400.000–500.000; nguồn Nhà nước Algeria ghi nhận 1,5 triệu liệt sĩ)',
      deathsNumeric: 550000,
      civilianToll: '>2.000.000 nông dân Algeria bị dồn vào các khu tập trung và gần 1.000.000 kiều dân gốc Âu (*Pieds-Noirs*) di tản hàng loạt về Pháp mùa hè năm 1962',
      materialAndEconomicCost: 'Làm sụp đổ Đệ tứ Cộng hòa Pháp (1958), đưa Tướng Charles de Gaulle trở lại sáng lập nền **Đệ ngũ Cộng hòa Pháp** hiện hành và trao trả độc lập cho toàn bộ thuộc địa Pháp ở châu Phi',
      dailyDeathRateEstimate: 'Trận Đô thị Algiers (01–10/1957) & Kế hoạch Challe (1959–1960): giao tranh du kích và phản gián khốc liệt hàng ngày',
    },
    weaponsAndTactics: [
      'Lưu ý lịch sử liên kết trực tiếp với Việt Nam: **Chỉ chưa đầy 6 tháng sau chiến thắng Điện Biên Phủ chấn động địa cầu của Việt Nam (07/05/1954)**, FLN Algeria đã phát động "Ngày Lễ Các Thánh Đỏ" (01/11/1954) mở màn khởi nghĩa vũ trang chống Pháp!',
      'Chiến tranh du kích đô thị đối đầu phản du kích của Sư đoàn Dù số 10 Pháp trong mê cung ngõ hẹp **khu cổ phố Casbah (Trận Algiers 1957)**',
      'Chiến tranh cơ động trực thăng vận (**Heliborne Assault** bằng trực thăng Piasecki H-21) quy mô lớn đầu tiên trên vùng núi đá khô cằn Aurès – Kabylie và hàng rào điện Morice dọc biên giới Tunisia',
    ],
    causes: '124 năm cai trị thực dân (từ 1830) biến Algeria thành "các tỉnh hải ngoại của Pháp" nơi 1 triệu kiều dân Âu nắm mọi đặc quyền chính trị – ruộng đất tốt nhất trên 9 triệu người Algeria bản địa, cùng cảm hứng mạnh mẽ từ chiến thắng Điện Biên Phủ (05/1954) của Việt Nam.',
    phases: [
      {
        phaseTitle: '"Ngày Lễ Các Thánh Đỏ" (01/11/1954) & Trận Đô Thị Khu Phố Cổ Algiers (1954 – 1957)',
        period: '11/1954 – 10/1957',
        description: 'Rạng sáng 01/11/1954, FLN tấn công 70 mục tiêu khắp Algeria. Năm 1956–1957, chiến sự bùng nổ ngay giữa thủ đô Algiers; Sư đoàn Dù số 10 của Tướng Massu dập tắt được mạng lưới FLN tại khu Casbah nhưng các biện pháp tra tấn làm dấy lên làn sóng lên án dữ dội ngay trong lòng nước Pháp và Liên Hợp Quốc.'
      },
      {
        phaseTitle: 'Sụp Đổ Đệ Tứ Cộng Hòa Pháp (05/1958) & Chiến Dịch Trực Thăng Vận Challe (1958 – 1960)',
        period: '1958 – 1960',
        description: 'Lo sợ chính phủ Paris nhượng bộ, giới tướng lĩnh tại Algiers nổi loạn tháng 5/1958 làm sụp đổ Đệ tứ Cộng hòa, đưa Tướng De Gaulle trở lại lập Đệ ngũ Cộng hòa. Dù Tướng Challe giành ưu thế quân sự chiến thuật trên chiến trường, các cuộc biểu tình quần chúng khổng lồ tháng 12/1960 tại Algiers chứng minh không sức mạnh quân sự nào giữ nổi thuộc địa.'
      },
      {
        phaseTitle: 'Đập Tan Đảo Chính Tướng Lĩnh OAS & Hiệp Định Évian — Algeria Độc Lập (1961 – 07/1962)',
        period: '1961 – 05/07/1962',
        description: 'Tháng 4/1961, De Gaulle đập tan cuộc đảo chính của 4 viên tướng cực hữu (Salan, Challe) tại Algiers và ký Hiệp định Évian với FLN (18/03/1962). Trong cuộc trưng cầu dân ý ngày 01/07/1962, 99,72% cử tri Algeria bỏ phiếu chọn độc lập hoàn toàn!'
      }
    ],
    outcome: 'Thắng lợi chính trị – ngoại giao hoàn toàn của Mặt trận Giải phóng Dân tộc FLN; Cộng hòa Dân chủ Nhân dân Algeria chính thức tuyên bố độc lập ngày 05/07/1962 (đúng kỷ niệm 132 năm ngày Pháp đổ bộ năm 1830).',
    historicalImpact: 'Hoàn tất làn sóng phi thực dân hóa Bắc Phi – châu Phi, đồng thời thay đổi vĩnh viễn cấu trúc hiến pháp nước Pháp (chuyển từ chế độ đại nghị Đệ tứ sang chế độ Tổng thống mạnh Đệ ngũ Cộng hòa).',
    keyBattles: [
      {
        name: 'Tổng Khởi Nghĩa "Ngày Lễ Các Thánh Đỏ" (Toussaint Rouge — Dãy Núi Aurès)',
        date: '01/11/1954',
        lat: 35.33,
        lng: 6.25,
        combatants: 'Các phân đội đầu tiên của FLN (Ben Boulaïd) vs Đồn bốt thực dân Pháp',
        casualties: '70 cuộc tập kích đồng loạt châm ngòi cho gần 8 năm chiến tranh độc lập',
        summary: 'Cột mốc lịch sử trở thành Ngày Quốc khánh Cách mạng của Algeria (01/11).'
      },
      {
        name: 'Trận Chiến Đô Thị Khu Phố Cổ Algiers (Battle of Algiers)',
        date: '07/01 – 08/10/1957',
        lat: 36.785,
        lng: 3.06,
        combatants: 'Mạng lưới biệt động thành FLN (Larbi Ben M’hidi, Saadi Yacef, Ali La Pointe) vs Sư đoàn Dù 10 Pháp (Jacques Massu)',
        casualties: 'Pháp thắng về chiến thuật quân sự nhưng thất bại nặng nề về uy tín chính trị – đạo lý quốc tế',
        summary: 'Trường hợp điển hình nổi tiếng nhất thế giới về "thắng trận đánh nhưng thua cả cuộc chiến".'
      },
      {
        name: 'Trận Núi Rừng Souk Ahras (Phòng Tuyến Biên Giới Đông Algeria)',
        date: '26/04 – 04/05/1958',
        lat: 36.286,
        lng: 7.951,
        combatants: 'Các tiểu đoàn ALN vượt tuyến điện Morice vs Trung đoàn Dù Lê dương Pháp',
        casualties: '~900 thương vong hai bên trong trận giao chiến bộ binh quy mô lớn nhất cuộc chiến',
        summary: 'Cuộc đụng độ dữ dội nhất dọc biên giới Algeria – Tunisia.'
      }
    ],
    mapConfig: {
      center: [35.6, 4.2],
      zoom: 6,
      theaters: [
        {
          name: 'Dãy núi đá Aurès & Kabylie (Căn cứ địa kháng chiến FLN/ALN)',
          lat: 36.5,
          lng: 4.35,
          radiusKm: 135,
          side: 'A',
          description: 'Địa bàn rừng núi hiểm trở che chở lực lượng vũ trang giải phóng trong nước.'
        },
        {
          name: 'Thủ đô Cảng Algiers & Oran (Trung tâm Quân đội Pháp & Kiều dân Âu)',
          lat: 36.75,
          lng: 3.05,
          radiusKm: 110,
          side: 'contested',
          description: 'Tâm chấn của Trận Algiers 1957, biến cố tháng 5/1958 và cuộc biểu tình độc lập 12/1960.'
        },
        {
          name: 'Tuyến Biên giới Tunisia (Hàng rào Morice & Bộ Tham mưu ALN Boumédiène)',
          lat: 36.29,
          lng: 8.15,
          radiusKm: 120,
          side: 'A',
          description: 'Hậu phương huấn luyện và cung cấp vũ khí cho Quân đội Giải phóng Quốc gia Algeria.'
        }
      ],
      movements: [
        {
          label: '1954–1957: Từ căn cứ núi Aurès – Kabylie, phong trào kháng chiến FLN lan rộng vào trái tim thủ đô Algiers',
          from: [35.33, 6.25],
          waypoints: [[36.55, 4.2]],
          to: [36.78, 3.06],
          side: 'A',
          year: '1954–1957'
        },
        {
          label: '1956–1960: Hạm đội Pháp từ Marseille – Toulon đưa 470.000 quân vượt Địa Trung Hải đổ bộ Algiers & mở Kế hoạch Challe',
          from: [43.12, 5.93],
          waypoints: [[39.8, 4.5]],
          to: [36.75, 3.05],
          side: 'B',
          year: '1956–1959'
        }
      ]
    }
  },

  // =========================================================================
  // 25. CHIẾN TRANH YOM KIPPUR / CHIẾN TRANH THÁNG MƯỜI TRUNG ĐÔNG (10/1973)
  // =========================================================================
  {
    id: 'yom-kippur-war-1973',
    name: 'Chiến Tranh Yom Kippur / Chiến Tranh Tháng Mười Trung Đông (10/1973)',
    englishName: 'Yom Kippur War / October War (1973)',
    eraId: 'twentieth-century',
    scale: 'regional',
    region: 'Kênh đào Suez – Bán đảo Sinai & Cao nguyên Golan (Trung Đông)',
    startYear: 1973,
    endYear: 1973,
    dateDisplay: '06/10 – 25/10/1973 (19 ngày đêm)',
    durationDisplay: '19 ngày đại chiến thiết giáp & tên lửa lớn nhất kể từ sau Thế chiến II',
    durationDays: 19,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Liên Minh Ả Rập: Ai Cập & Syria (& Quân Viện Trợ Iraq, Jordan, Maroc)',
        badge: 'Liên quân Ai Cập – Syria',
        commanders: ['Tổng thống Ai Cập Anwar Sadat', 'Tổng tham mưu trưởng Ai Cập Saad el-Shazly', 'Tổng thống Syria Hafez al-Assad', 'Bộ trưởng Quốc phòng Ai Cập Ahmad Ismail Ali'],
        troopStrength: '~650.000 – 800.000 quân, **~3.400 xe tăng**, 650 máy bay & ô phòng không tên lửa SAM dày đặc',
        casualties: '~8.500 – 15.000 binh sĩ tử trận & ~20.000–35.000 bị thương',
        equipmentLosses: 'Mất ~2.250 xe tăng và ~340–430 máy bay, nhưng phá sập huyền thoại bất khả xâm phạm của Phòng tuyến Bar Lev',
      },
      sideB: {
        name: 'Nhà Nước Israel (Lực Lượng Phòng Vệ Israel — IDF)',
        badge: 'Nhà nước Israel (IDF)',
        commanders: ['Thủ tướng Golda Meir', 'Bộ trưởng Quốc phòng Moshe Dayan', 'Tổng tham mưu trưởng David Elazar', 'Thiếu tướng Ariel Sharon & Avraham Adan'],
        troopStrength: 'Tổng động viên khẩn cấp **415.000 quân**, **1.700 xe tăng** (Centurion, Patton) & 440 máy bay chiến đấu',
        casualties: '2.656 binh sĩ tử trận & ~7.250–8.800 bị thương (tổn thất nặng nề nhất của Israel kể từ năm 1948)',
        equipmentLosses: 'Mất **~1.000 xe tăng** bị bắn cháy/hỏng và **102 máy bay** bị tên lửa SAM bắn hạ!',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.100.000 quân và >5.100 xe tăng giao chiến chỉ trong 19 ngày!',
      troopsNumeric: 1150000,
      totalDeathsEstimate: '~11.000 – 18.000 quân nhân tử trận hai bên',
      deathsNumeric: 150000 > 0 ? 15000 : 15000,
      civilianToll: 'Gây ra **Cuộc Khủng hoảng Dầu mỏ Toàn cầu 1973** khi các nước Ả Rập OPEC cấm vận dầu mỏ làm giá dầu thế giới tăng vọt 300%!',
      materialAndEconomicCost: 'Mỹ mở cầu hàng không khẩn cấp Nickel Grass (22.000 tấn vũ khí) và Liên Xô mở cầu hàng không cho Ả Rập, đẩy hai siêu cường tới mức báo động hạt nhân DEFCON 3 ngày 24/10/1973',
      dailyDeathRateEstimate: 'Hơn 5.000 xe tăng quần thảo ở Sinai và "Thung lũng Nước mắt" Golan — quy mô đấu tăng chỉ đứng sau trận Vòng cung Kursk 1943!',
    },
    weaponsAndTactics: [
      'Kỳ tích công binh thông minh tại **Kênh đào Suez (Chiến dịch Badr, 06/10/1973)**: kỹ sư trẻ Ai Cập Baki Zaki Yousef dùng **vòi rồng bơm nước áp lực cao** xói sập 81 cửa mở xuyên bờ cát cao 20m của Phòng tuyến Bar Lev chỉ trong vài giờ thay vì tốn hàng tấn thuốc nổ!',
      'Cú sốc công nghệ chiến trường: **Ô phòng không tên lửa SAM-2, SAM-3, SAM-6 cơ động** và **tên lửa chống tăng có dây dẫn AT-3 Sagger (Malyutka)** của bộ binh Ai Cập bắn gục hàng trăm máy bay Phantom/Skyhawk và xe tăng Israel thiếu bộ binh đi kèm trong 3 ngày đầu',
      'Đòn phản công luồn khe hở táo bạo của sư đoàn thiết giáp **Ariel Sharon** vượt ngược sang bờ Tây Kênh đào Suez tại Nông trường Trung Quốc (15–16/10) vây bọc Tập đoàn quân số 3 Ai Cập',
    ],
    causes: 'Ai Cập (dưới thời Tổng thống Anwar Sadat) và Syria quyết tâm dùng một chiến dịch quân sự bất ngờ đúng ngày lễ Yom Kippur để thu hồi Bán đảo Sinai và Cao nguyên Golan bị Israel chiếm giữ từ Chiến tranh Sáu Ngày năm 1967 và phá thế bế tắc ngoại giao.',
    phases: [
      {
        phaseTitle: 'Đòn Đánh Bất Ngờ Ngày Lễ Yom Kippur: Vòi Rồng Phá Vỡ Phòng Tuyến Bar Lev (06 – 09/10/1973)',
        period: '06 – 09/10/1973',
        description: 'Đúng 14h00 ngày 06/10/1973, 100.000 quân Ai Cập vượt Kênh đào Suez dưới ô tên lửa SAM, dùng vòi rồng xuyên thủng bờ cát Bar Lev và dùng tên lửa chống tăng AT-3 Sagger hủy diệt các lữ đoàn thiết giáp phản kích vội vã của Israel. Cùng lúc, 1.200 xe tăng Syria tràn lên Cao nguyên Golan.'
      },
      {
        phaseTitle: '"Thung Lũng Nước Mắt" Golan & Đại Chiến Thiết Giáp Sinai (09 – 14/10/1973)',
        period: '09 – 14/10/1973',
        description: 'Tại Golan, Lữ đoàn 7 Thiết giáp Israel cầm cự sinh tử ở "Thung lũng Nước mắt" chờ quân dự bị lên phản công đẩy quân Syria về cách Damascus 40 km. Ngày 14/10 tại Sinai, khi xe tăng Ai Cập tiến ra khỏi ô bảo vệ SAM để giảm áp lực cho Syria, 250 xe tăng Ai Cập bị bắn cháy trong trận đấu tăng lớn nhất kể từ 1943.'
      },
      {
        phaseTitle: 'Sharon Vượt Ngược Sang Bờ Tây Kênh Đào Suez & Ngừng Bắn Liên Hợp Quốc (15 – 25/10/1973)',
        period: '15 – 25/10/1973',
        description: 'Đêm 15/10, sư đoàn của Ariel Sharon khoét đúng khe tiếp giáp giữa Tập đoàn quân 2 và 3 Ai Cập tại Nông trường Trung Quốc, bắc cầu phao sang bờ Tây kênh đào Suez (châu Phi), phá hủy các trận địa SAM và bao vây Tập đoàn quân 3 Ai Cập cách Cairo 101 km trước khi Mỹ – Liên Xô áp đặt lệnh ngừng bắn ngày 25/10.'
      }
    ],
    outcome: 'Israel đảo ngược tình thế giành ưu thế chiến thuật quân sự ở cuối cuộc chiến trên cả hai bờ Suez và Golan, nhưng Ai Cập giành thắng lợi chính trị – tâm lý chiến lược vang dội, mở đường trực tiếp cho Hiệp định Hòa bình Trại David (1978) giúp Ai Cập lấy lại toàn bộ Bán đảo Sinai!',
    historicalImpact: 'Làm thay đổi học thuyết tác chiến thiết giáp – phòng không toàn thế giới, châm ngòi Cú sốc Dầu mỏ 1973 tái cấu trúc kinh tế toàn cầu và dẫn tới nền hòa bình lịch sử Ai Cập – Israel (1979).',
    keyBattles: [
      {
        name: 'Chiến Dịch Badr — Vượt Kênh Đào Suez & Phá Vỡ Phòng Tuyến Bar Lev',
        date: '06 – 08/10/1973',
        lat: 30.585,
        lng: 32.31,
        combatants: '5 sư đoàn bộ binh Ai Cập (Tướng Saad el-Shazly) vs Phòng tuyến Bar Lev & Lữ đoàn thiết giáp 190 Israel',
        casualties: 'Ai Cập chỉ mất 208 người khi vượt kênh (thấp hơn 50 lần dự tính!) và tiêu diệt 300 xe tăng Israel phản kích',
        summary: 'Một trong những chiến dịch vượt vật cản nước kết hợp chế áp phòng không xuất sắc nhất lịch sử hiện đại.'
      },
      {
        name: 'Trận Thiết Giáp "Thung Lũng Nước Mắt" (Cao Nguyên Golan)',
        date: '06 – 09/10/1973',
        lat: 33.155,
        lng: 35.815,
        combatants: '~100 xe tăng Centurion Lữ đoàn 7 Israel (Avigdor Kahalani) vs >500 xe tăng T-55/T-62 Sư đoàn 7 Syria',
        casualties: '~260–300 xác xe tăng Syria cháy đen nằm lại thung lũng khi Israel chỉ còn chưa đầy 10 xe tăng hoạt động',
        summary: 'Trận phòng ngự thiết giáp giữ vững cửa ngõ Bắc Israel.'
      },
      {
        name: 'Trận Nông Trường Trung Quốc & Vượt Ngược Sang Bờ Tây Kênh Đào Suez',
        date: '15 – 18/10/1973',
        lat: 30.43,
        lng: 32.35,
        combatants: 'Sư đoàn Thiết giáp 143 & 162 Israel (Sharon, Adan) vs Tập đoàn quân 2 & 3 Ai Cập',
        casualties: 'Hơn 4.000 thương vong và hàng trăm xe tăng cháy rụi hai bên trong trận cận chiến thiết giáp ban đêm',
        summary: 'Bước ngoặt giúp IDF vượt sang bờ châu Phi vây lỏng Tập đoàn quân 3 Ai Cập tại thành phố Suez.'
      }
    ],
    mapConfig: {
      center: [31.5, 34.0],
      zoom: 6,
      theaters: [
        {
          name: 'Kênh đào Suez & Tây Bán đảo Sinai (Chiến trường Ai Cập – Israel)',
          lat: 30.45,
          lng: 32.35,
          radiusKm: 95,
          side: 'contested',
          description: 'Mặt trận vượt kênh đào Suez, Phòng tuyến Bar Lev và Nông trường Trung Quốc.'
        },
        {
          name: 'Cao nguyên Golan — Đường tới Damascus (Chiến trường Syria – Israel)',
          lat: 33.15,
          lng: 35.82,
          radiusKm: 75,
          side: 'contested',
          description: 'Mặt trận phía Bắc với trận quyết đấu thiết giáp tại Thung lũng Nước mắt.'
        },
        {
          name: 'Trung tâm Hậu phương Israel (Tel Aviv – Jerusalem) & Thủ đô Cairo',
          lat: 32.08,
          lng: 34.78,
          radiusKm: 90,
          side: 'B',
          description: 'Đầu mối tổng động viên 415.000 quân dự bị và tiếp nhận cầu hàng không.'
        }
      ],
      movements: [
        {
          label: '06/10/1973: Quân đội Ai Cập vượt Kênh đào Suez chọc thủng Phòng tuyến Bar Lev; quân Syria đánh thốc vào Cao nguyên Golan',
          from: [30.04, 31.24],
          waypoints: [[30.58, 32.27]],
          to: [30.58, 32.55],
          side: 'A',
          year: '06/10/1973'
        },
        {
          label: '15–22/10/1973: Sư đoàn thiết giáp Israel vượt ngược qua khe Nông trường Trung Quốc sang bờ Tây Kênh đào bao vây thành phố Suez',
          from: [30.65, 32.8],
          waypoints: [[30.43, 32.35]],
          to: [29.97, 32.53],
          side: 'B',
          year: '15–22/10/1973'
        }
      ]
    }
  },

  // =========================================================================
  // 26. CHIẾN TRANH BIÊN GIỚI TÂY NAM & ĐÁNH ĐỔ DIỆT CHỦNG KHMER ĐỎ (1977 – 1979)
  // =========================================================================
  {
    id: 'southwest-border-khmer-rouge-1979',
    name: 'Chiến Tranh Bảo Vệ Biên Giới Tây Nam Việt Nam & Đánh Đổ Chế Độ Diệt Chủng Khmer Đỏ (1977 – 1979)',
    englishName: 'Vietnamese Southwest Border Defense War & Overthrow of the Khmer Rouge Genocide (1977–1979)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Biên giới Tây Nam Việt Nam (Tây Ninh – An Giang – Kiên Giang) & Toàn cõi Campuchia',
    startYear: 1977,
    endYear: 1979,
    dateDisplay: '30/04/1977 – 07/01/1979 (Làm nghĩa vụ quốc tế giúp bạn hồi sinh tới 09/1989)',
    durationDisplay: 'Gần 2 năm bảo vệ biên giới & chỉ **15 ngày thần tốc tổng phản công giải phóng Phnôm Pênh** (23/12/1978 – 07/01/1979)!',
    durationDays: 617,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Quân Đội Nhân Dân Việt Nam & Mặt Trận Đoàn Kết Dân Tộc Cứu Nước Campuchia',
        badge: 'Việt Nam & Mặt trận Cứu nước Campuchia',
        commanders: ['Đại tướng Văn Tiến Dũng', 'Đại tướng Lê Trọng Tấn', 'Thượng tướng Lê Đức Anh', 'Thượng tướng Nguyễn Hữu An & Hoàng Cầm', 'Chủ tịch Heng Samrin & Hun Sen'],
        troopStrength: '~150.000 – 180.000 cán bộ chiến sĩ Quân tình nguyện Việt Nam (Quân đoàn 2, 3, 4 & Quân khu 5, 7, 9, Hải quân – Không quân) + ~15.000–20.000 lực lượng cách mạng Campuchia',
        casualties: '~30.000 – 50.000 liệt sĩ Quân tình nguyện Việt Nam hy sinh trong suốt chiến dịch bảo vệ biên giới và 10 năm giúp nhân dân Campuchia ngăn Khmer Đỏ quay lại (1977–1989)',
        equipmentLosses: 'Tổn thất thấp trong chiến dịch cơ giới thần tốc 15 ngày tháng 12/1978 – 01/1979',
      },
      sideB: {
        name: 'Tập Đoàn Diệt Chủng Pol Pot – Ieng Sary ("Campuchia Dân Chủ" / Khmer Đỏ)',
        badge: 'Tập đoàn Khmer Đỏ (Pol Pot)',
        commanders: ['Pol Pot (Saloth Sar)', 'Ta Mok ("Tên Đồ Tể")', 'Son Sen & Ieng Sary'],
        troopStrength: '19 trên tổng số 23 sư đoàn chủ lực Khmer Đỏ (~120.000 – 140.000 quân) được dồn áp sát đánh sang toàn tuyến biên giới Tây Nam Việt Nam!',
        casualties: '19 sư đoàn chủ lực bị đánh tan rã hoàn toàn chỉ trong 2 tuần; chế độ diệt chủng sụp đổ tại Phnôm Pênh trưa ngày **07/01/1979**',
        equipmentLosses: 'Mất toàn bộ thủ đô Phnôm Pênh, cảng Kompong Som, kho vũ khí hạng nặng và sân bay chỉ trong 15 ngày đêm',
      },
    },
    stats: {
      totalTroopsMobilized: '~320.000 quân hai bên trong chiến dịch chính 1977–1979',
      troopsNumeric: 320000,
      totalDeathsEstimate: '~80.000 – 100.000 binh sĩ giao chiến (và chấm dứt ngay nạn diệt chủng đã sát hại **1,7 – 2 triệu người dân Campuchia** của Pol Pot!)',
      deathsNumeric: 90000,
      civilianToll: 'Quân Khmer Đỏ xâm phạm biên giới tàn sát hàng vạn đồng bào Việt Nam vô tội (đau thương nhất là **vụ thảm sát Ba Chúc, An Giang tháng 4/1978 với 3.157 người dân bị sát hại**), buộc Việt Nam thực thi quyền tự vệ chính đáng',
      materialAndEconomicCost: 'Cứu sống hàng triệu người dân Campuchia thoát khỏi "Cánh đồng Chết"; Tòa án Quốc tế ECCC (Liên Hợp Quốc – Campuchia, 2018) đã chính thức kết án tội ác diệt chủng chống nhân loại của tập đoàn Khmer Đỏ',
      dailyDeathRateEstimate: 'Chiến dịch Tổng phản công (23/12/1978 – 07/01/1979): hiệp đồng binh chủng tiến sâu hơn 300 km giải phóng Phnôm Pênh chỉ trong 15 ngày!',
    },
    weaponsAndTactics: [
      '**Nghệ thuật Chiến dịch Hiệp đồng Quân – Binh chủng Cơ động Thần tốc** do Đại tướng Lê Trọng Tấn và Thượng tướng Lê Đức Anh chỉ đạo: 5 mũi tiến công xe tăng T-54/Type-59, thiết giáp M113, Hải quân đánh bộ đổ bộ cảng Ream/Kompong Som và Không quân yểm trợ đồng loạt đâm xuyên phòng tuyến sông Mê Kông!',
      'Đập tan cuộc tiến công quy mô 19 sư đoàn của Khmer Đỏ vào Tây Ninh cuối tháng 12/1978 rồi lập tức chuyển sang tổng phản công chiến lược không cho đối phương kịp co cụm',
      'Hải chiến đêm vùng biển Phú Quốc – Koh Tang – Tà Lơn (07/01/1979) của Hải quân Nhân dân Việt Nam cắt đứt hoàn toàn đường rút trên biển của Khmer Đỏ',
    ],
    causes: 'Ngay sau ngày 30/04/1975, tập đoàn Pol Pot đánh chiếm đảo Phú Quốc, đảo Thổ Chu (bắt giết hơn 500 dân đảo Thổ Chu tháng 5/1975) và từ tháng 4/1977 liên tiếp xua 19 sư đoàn tấn công tàn sát đẫm máu dọc 8 tỉnh biên giới Tây Nam Việt Nam (Tân Lập, Tây Ninh, Ba Chúc – An Giang), khước từ mọi đề nghị đàm phán hòa bình của Việt Nam.',
    phases: [
      {
        phaseTitle: 'Khmer Đỏ Xâm Lấn Đảo Thổ Chu, Tây Ninh, Thảm Sát Ba Chúc & Việt Nam Tự Vệ Biên Giới (1975 – 11/1978)',
        period: '05/1975 – 11/1978',
        description: 'Sau các vụ tập kích đảo Thổ Chu (1975), đêm 30/04/1977 Khmer Đỏ tấn công 14 xã biên giới An Giang và tháng 9/1977 tàn sát Tân Lập (Tây Ninh), tháng 4/1978 gây vụ thảm sát 3.157 thường dân tại Ba Chúc. Các lực lượng vũ trang Việt Nam kiên cường đánh bật quân xâm lấn và hỗ trợ những người yêu nước Campuchia thành lập Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia (02/12/1978).'
      },
      {
        phaseTitle: 'Bẻ Gãy 19 Sư Đoàn Khmer Đỏ Ở Bến Sỏi – Tây Ninh & Phát Lệnh Tổng Phản Công (23 – 31/12/1978)',
        period: '23 – 31/12/1978',
        description: 'Khi Pol Pot tung chủ lực đánh vào Bến Sỏi (Tây Ninh), ngày 23/12/1978 QĐND Việt Nam mở chiến dịch tổng phản công trên toàn tuyến từ Gia Lai – Kon Tum, Tây Ninh đến An Giang – Hà Tiên, chọc thủng tuyến phòng thủ Kratie, Svay Rieng, Kampong Cham chỉ trong 7 ngày.'
      },
      {
        phaseTitle: 'Vượt Sông Mê Kông, Đổ Bộ Cảng Kompong Som & Giải Phóng Phnôm Pênh (01 – 07/01/1979)',
        period: '01 – 07/01/1979',
        description: 'Binh đoàn cơ giới Quân đoàn 4 (Hoàng Cầm) và Quân đoàn 3 vượt bến phà Neak Luong trên sông Mê Kông, Hải quân đánh bộ Lữ đoàn 126 đổ bộ chiếm cảng Kompong Som khóa hướng biển. Đúng 11h30 trưa ngày 07/01/1979, liên quân cách mạng Campuchia và Quân tình nguyện Việt Nam tiến vào giải phóng hoàn toàn thủ đô Phnôm Pênh, cứu dân tộc Campuchia khỏi họa diệt chủng!'
      }
    ],
    outcome: 'Bảo vệ toàn vẹn lãnh thổ biên giới Tây Nam Tổ quốc Việt Nam; lật đổ hoàn toàn chế độ diệt chủng Pol Pot – Ieng Sary, khai sinh Cộng hòa Nhân dân Campuchia và giúp nhân dân Campuchia hồi sinh trước khi Quân tình nguyện Việt Nam hoàn thành nghĩa vụ quốc tế rút quân về nước tháng 9/1989.',
    historicalImpact: 'Một trong những chiến dịch quân sự chính nghĩa và nhân đạo tiêu biểu nhất nửa sau thế kỷ 20, đóng lại chương đen tối của nạn diệt chủng Cánh đồng Chết ở Đông Nam Á.',
    keyBattles: [
      {
        name: 'Trận Phòng Ngự – Phản Kích Bến Sỏi – Tây Ninh & Đột Phá Đường Số 7',
        date: '23 – 28/12/1978',
        lat: 11.31,
        lng: 106.01,
        combatants: 'Quân đoàn 3, Quân đoàn 4 & Quân khu 7 QĐND Việt Nam vs Cụm sư đoàn chủ lực miền Đông Khmer Đỏ',
        casualties: 'Đánh quỵ lực lượng xung kích mạnh nhất của Pol Pot ngay tại cửa ngõ Tây Ninh – Svay Rieng',
        summary: 'Đòn bẻ gãy mưu đồ đánh chiếm Tây Ninh và mở thông đại lộ cơ giới tiến về sông Mê Kông.'
      },
      {
        name: 'Chiến Dịch Vượt Bến Phà Neak Luong & Giải Phóng Thủ Đô Phnôm Pênh',
        date: '03 – 07/01/1979',
        lat: 11.556,
        lng: 104.928,
        combatants: 'Quân đoàn 4, Quân đoàn 3 & Lực lượng vũ trang Cách mạng Campuchia vs Quân phòng thủ trung ương Khmer Đỏ',
        casualties: 'Thủ đô Phnôm Pênh được giải phóng nguyên vẹn trưa ngày 07/01/1979; đầu sỏ Pol Pot tháo chạy về biên giới Tây Bắc',
        summary: 'Ngày Chiến thắng Lịch sử 07/01 cứu sống hàng triệu người dân Campuchia.'
      },
      {
        name: 'Chiến Dịch Đổ Bộ Đường Biển Tà Lơn – Giải Phóng Quân Cảng Kompong Som',
        date: '06 – 07/01/1979',
        lat: 10.625,
        lng: 103.523,
        combatants: 'Hải quân Nhân dân Việt Nam, Lữ đoàn Hải quân Đánh bộ 126 & Quân đoàn 2 vs Hải quân & sư đoàn ven biển Khmer Đỏ',
        casualties: 'Đánh chìm nhiều tàu tuần tiễu Khmer Đỏ và khóa chặt cửa ngõ vịnh Thái Lan',
        summary: 'Trận hiệp đồng hải – lục – không quân đổ bộ đường biển lớn nhất lịch sử Hải quân Việt Nam hiện đại.'
      }
    ],
    mapConfig: {
      center: [11.6, 105.3],
      zoom: 7,
      theaters: [
        {
          name: 'Tuyến Biên giới Tây Nam Việt Nam (Tây Ninh – Đồng Tháp – An Giang – Hà Tiên)',
          lat: 11.1,
          lng: 105.8,
          radiusKm: 110,
          side: 'A',
          description: 'Tuyến phòng thủ bảo vệ đồng bào biên giới và bàn đạp tổng phản công chiến lược tháng 12/1978.'
        },
        {
          name: 'Thủ đô Phnôm Pênh & Tuyến Sông Mê Kông (Neak Luong – Kampong Cham)',
          lat: 11.56,
          lng: 104.93,
          radiusKm: 110,
          side: 'B',
          description: 'Trung tâm đầu não của chế độ Khmer Đỏ được giải phóng ngày 07/01/1979.'
        },
        {
          name: 'Vùng biển Phú Quốc – Thổ Chu & Quân cảng Kompong Som (Sihanoukville)',
          lat: 10.45,
          lng: 103.85,
          radiusKm: 95,
          side: 'contested',
          description: 'Chiến trường hải quân và đổ bộ đường biển khóa chặt đường rút lui của Khmer Đỏ.'
        }
      ],
      movements: [
        {
          label: '23/12/1978–07/01/1979: Quân đoàn 4 & Quân đoàn 3 từ Tây Ninh thần tốc vượt sông Mê Kông (Neak Luong) giải phóng Phnôm Pênh',
          from: [11.31, 106.1],
          waypoints: [[11.08, 105.8], [11.26, 105.28]],
          to: [11.56, 104.93],
          side: 'A',
          year: '01/1979'
        },
        {
          label: '01/1979: Quân đoàn 2 từ An Giang – Hà Tiên cùng Hải quân từ Phú Quốc đổ bộ giải phóng cảng Kompong Som',
          from: [10.38, 104.48],
          waypoints: [[10.48, 104.15]],
          to: [10.63, 103.52],
          side: 'A',
          year: '01/1979'
        }
      ]
    }
  },

  // =========================================================================
  // 27. CHIẾN TRANH BẢO VỆ BIÊN GIỚI PHÍA BẮC VIỆT NAM (1979 – 1989)
  // =========================================================================
  {
    id: 'northern-border-defense-war-1979',
    name: 'Chiến Tranh Bảo Vệ Biên Giới Phía Bắc Việt Nam (02–03/1979 & Mặt Trận Vị Xuyên 1984–1989)',
    englishName: 'Northern Border Defense War of Vietnam / Sino-Vietnamese Border War (1979–1989)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Toàn tuyến 1.400 km Biên giới 6 Tỉnh Phía Bắc Việt Nam (Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn, Lai Châu)',
    startYear: 1979,
    endYear: 1989,
    dateDisplay: '17/02 – 16/03/1979 (Xung đột biên giới Vị Xuyên – Hà Giang kéo dài tới 1989)',
    durationDisplay: '28 ngày đêm đại chiến toàn tuyến năm 1979 & 10 năm giữ đất biên cương Vị Xuyên (1979–1989)',
    durationDays: 28,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Cộng Hòa Xã Hội Chủ Nghĩa Việt Nam (Bộ Đội Địa Phương, Công An Vũ Trang/Biên Phòng, Dân Quân & Quân Đoàn Chủ Lực)',
        badge: 'Việt Nam (Bảo vệ Biên giới Phía Bắc)',
        commanders: ['Đại tướng Tổng Tư lệnh Võ Nguyên Giáp', 'Đại tướng Văn Tiến Dũng', 'Thượng tướng Đàm Quang Trung (Quân khu 1)', 'Thượng tướng Vũ Lập (Quân khu 2)', 'Thiếu tướng Hoàng Đan'],
        troopStrength: 'Giai đoạn tháng 2–3/1979 chủ yếu là **~70.000 – 100.000 bộ đội địa phương, biên phòng, dân quân tự vệ** 6 tỉnh biên giới và Sư đoàn 3 Sao Vàng, Sư đoàn 316, 346 (trước khi Quân đoàn 2 từ Campuchia cơ động ra và Quân đoàn 15 mới lập chặn cửa ngõ Hà Nội!)',
        casualties: '~20.000 – 30.000 cán bộ, chiến sĩ và đồng bào biên giới hy sinh anh dũng (riêng mặt trận Vị Xuyên 1984–1989 có hơn 4.000 liệt sĩ hy sinh giữ từng mỏm đá biên cương)',
        equipmentLosses: 'Các thị xã biên giới Lạng Sơn, Cao Bằng, Lào Cai, Cam Đường bị phá hủy nặng hạ tầng công nghiệp – cầu cống khi đối phương rút lui tháng 3/1979',
      },
      sideB: {
        name: 'Cộng Hòa Nhân Dân Trung Hoa (Quân Giải Phóng Nhân Dân Trung Quốc — PLA)',
        badge: 'Quân đội Trung Quốc (PLA)',
        commanders: ['Thượng tướng Hứa Thế Hữu (Hướng Đông – Quân khu Quảng Châu)', 'Thượng tướng Dương Đắc Chí (Hướng Tây – Quân khu Côn Minh)'],
        troopStrength: 'Huy động **9 quân đoàn chủ lực (~320.000 – 600.000 quân tổng tập kết)**, **550 xe tăng** Type-59/62 & >2.000 đại bác tấn công đồng loạt 26 điểm trên toàn tuyến 1.400 km',
        casualties: '~26.000 tử trận & ~37.000 bị thương (theo nhiều tài liệu quân sự quốc tế & ước tính Việt Nam là ~60.000+ thương vong chỉ trong 28 ngày)',
        equipmentLosses: 'Mất **~280 – 420 xe tăng/thiết giáp** bị B40, B41 bắn cháy trên các hẻm núi đá vôi Cao Bằng – Lạng Sơn; tuyên bố rút quân ngày 05/03 và hoàn tất rút về bên kia biên giới ngày 16/03/1979',
      },
    },
    stats: {
      totalTroopsMobilized: '~600.000 – 700.000 quân hai bên',
      troopsNumeric: 650000,
      totalDeathsEstimate: '~50.000 – 65.000 quân nhân và dân thường (1979–1989)',
      deathsNumeric: 58000,
      civilianToll: '4 thị xã tỉnh lỵ và 320 xã biên giới phía Bắc bị tàn phá nặng nề năm 1979; hàng trăm nghìn đồng bào dân tộc Tày, Nùng, Mông, Dao kiên cường vừa sơ tán vừa tiếp đạn giữ bản làng',
      materialAndEconomicCost: 'Chủ tịch nước Tôn Đức Thắng ra Lệnh Tổng động viên toàn quốc ngày **05/03/1979** — đúng ngày Bắc Kinh tuyên bố rút quân khi các quân đoàn chủ lực thiện chiến của Việt Nam đã áp sát tuyến Lạng Sơn!',
      dailyDeathRateEstimate: '28 ngày đêm tháng 2–3/1979: mật độ giao chiến cường độ cực cao (trung bình >2.000 thương vong hai bên mỗi ngày!)',
    },
    weaponsAndTactics: [
      '**Thế trận Chiến tranh Nhân dân & Làng xã Chiến đấu trên Địa hình Núi đá vôi Hang động**: các tổ chiến đấu 3 người trang bị súng chống tăng **B40, B41** mai phục ở đèo Khâu Chỉa, Hòa An, Pháo đài Đồng Đăng khóa chặt từng đoàn xe tăng trong thung lũng hẹp!',
      'Chiến đấu tới viên đạn cuối cùng của **Pháo đài Đồng Đăng (Lạng Sơn)** và cầu Khánh Khê – Sư đoàn 3 Sao Vàng kìm chân hàng vạn quân đối phương suốt hơn 2 tuần lễ',
      'Lời thề bất tử khắc trên báng súng của chiến sĩ Sư đoàn 356 tại **"Lò vôi thế kỷ" Đồi 685 – Bình Độ 1509 Mặt trận Vị Xuyên (Hà Giang, 1984–1989)**: *"Sống bám đá đánh giặc, chết hóa đá bất tử!"*',
    ],
    causes: 'Căng thẳng địa chính trị khu vực cuối thập niên 1970; nhằm gây sức ép buộc Việt Nam rút quân khỏi Campuchia sau khi chế độ Khmer Đỏ Pol Pot bị đánh đổ ngày 07/01/1979, rạng sáng 17/02/1979 quân đội Trung Quốc mở cuộc tấn công qua toàn tuyến biên giới phía Bắc Việt Nam.',
    phases: [
      {
        phaseTitle: 'Rạng Sáng 17/02/1979: Chiến Đấu Ngoan Cường Tại Pháo Đài Đồng Đăng, Cao Bằng & Lào Cai (17 – 26/02/1979)',
        period: '17 – 26/02/1979',
        description: '5 giờ sáng 17/02/1979, pháo binh và xe tăng PLA đồng loạt vượt biên giới 6 tỉnh. Dù chênh lệch lực lượng gấp 5–7 lần, bộ đội biên phòng, địa phương và Sư đoàn 3 Sao Vàng chiến đấu kiên cường tại Pháo đài Đồng Đăng, đèo Khâu Chỉa (Cao Bằng), Mường Khương (Hoàng Liên Sơn), bẻ gãy kế hoạch "đánh nhanh trong 1 tuần" của đối phương.'
      },
      {
        phaseTitle: 'Quyết Chiến Cửa Ngõ Lạng Sơn, Lệnh Tổng Động Viên 05/03 & Đối Phương Rút Quân (27/02 – 16/03/1979)',
        period: '27/02 – 16/03/1979',
        description: 'Giao tranh ác liệt diễn ra quanh thị xã Lạng Sơn – sông Kỳ Cùng. Khi Quân đoàn 1 bảo vệ vững chắc tuyến Chi Lăng, Quân đoàn 2 cơ động bằng cầu hàng không từ Campuchia ra Bắc và Chủ tịch nước ra Lệnh Tổng động viên ngày 05/03/1979, Bắc Kinh tuyên bố rút quân và rút hết về bên kia biên giới ngày 16/03/1979.'
      },
      {
        phaseTitle: '10 Năm Kiên Cường Giữ Đất Biên Cương Mặt Trận Vị Xuyên – Hà Giang (1984 – 1989)',
        period: '04/1984 – 1989',
        description: 'Giai đoạn 1984–1989, giao tranh pháo binh và lấn dũi điểm cao tập trung cực kỳ khốc liệt tại huyện Vị Xuyên (Hà Giang: cao điểm 1509, 772, Đồi Thịt Băm 685 — nơi có ngày rơi tới gần 40.000 quả đạn pháo!), quân và dân Việt Nam giữ vững biên giới cho tới khi hai nước bình thường hóa quan hệ (1991) và phân giới cắm mốc hòa bình.'
      }
    ],
    outcome: 'Việt Nam bảo vệ vững chắc chủ quyền biên giới quốc gia và giữ vững lực lượng làm nghĩa vụ quốc tế tại Campuchia ngăn Khmer Đỏ quay lại; quân Trung Quốc rút về bên kia biên giới ngày 16/03/1979. Từ năm 1991 hai nước bình thường hóa quan hệ và hoàn tất phân giới cắm mốc toàn tuyến biên giới trên đất liền năm 2008.',
    historicalImpact: 'Khẳng định sức mạnh bất khả chiến bại của thế trận Quốc phòng toàn dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa ngay cả khi đất nước vừa trải qua 30 năm chiến tranh liên miên và phải tác chiến ở hai đầu biên giới.',
    keyBattles: [
      {
        name: 'Trận Bảo Vệ Pháo Đài Đồng Đăng & Tuyến Lạng Sơn (Sư Đoàn 3 Sao Vàng)',
        date: '17/02 – 05/03/1979',
        lat: 21.946,
        lng: 106.697,
        combatants: 'Sư đoàn 3 Sao Vàng, Công an Vũ trang Đồn Hữu Nghị & Quân khu 1 vs Quân đoàn 55 & 43 PLA',
        casualties: 'Hàng trăm chiến sĩ giữ Pháo đài Đồng Đăng chiến đấu tới người cuối cùng, kìm chân chủ lực đối phương suốt 16 ngày cho tới Lệnh Tổng động viên 05/03',
        summary: 'Biểu tượng thép tại cửa ngõ biên ải xứ Lạng.'
      },
      {
        name: 'Mặt Trận Núi Đá Cao Bằng — Hòa An & Đèo Khâu Chỉa',
        date: '17/02 – 15/03/1979',
        lat: 22.666,
        lng: 106.252,
        combatants: 'Sư đoàn 346, Bộ đội địa phương & Dân quân Cao Bằng vs Quân đoàn 41 & 42 PLA',
        casualties: 'Hàng trăm xe tăng Type-59/62 bị B40, B41 bắn cháy trên các cung đèo núi đá vôi Cao Bằng',
        summary: 'Mồ chôn thiết giáp đối phương giữa địa hình hiểm trở Việt Bắc.'
      },
      {
        name: 'Chiến Dịch Bảo Vệ Điểm Cao 685 & Mặt Trận Vị Xuyên (Hà Giang)',
        date: '12/07/1984 – 1989',
        lat: 22.928,
        lng: 104.885,
        combatants: 'Sư đoàn 356, 313, 314, 316 Quân khu 2 vs Các quân đoàn luân phiên của PLA',
        casualties: '>4.000 liệt sĩ QĐND Việt Nam hy sinh giữ từng mỏm đá vôi ("Lò vôi thế kỷ" 685)',
        summary: 'Trang sử bi tráng "Sống bám đá đánh giặc, chết hóa đá bất tử" nơi địa đầu cực Bắc Tổ quốc.'
      }
    ],
    mapConfig: {
      center: [22.25, 105.5],
      zoom: 7,
      theaters: [
        {
          name: 'Hướng Đông Bắc: Lạng Sơn – Đồng Đăng – Cao Bằng – Quảng Ninh (Quân khu 1)',
          lat: 22.15,
          lng: 106.55,
          radiusKm: 95,
          side: 'A',
          description: 'Cửa ngõ chiến lược trên Quốc lộ 1A bảo vệ thủ đô Hà Nội.'
        },
        {
          name: 'Hướng Tây Bắc: Lào Cai – Hoàng Liên Sơn & Vị Xuyên / Hà Giang (Quân khu 2)',
          lat: 22.75,
          lng: 104.5,
          radiusKm: 100,
          side: 'A',
          description: 'Mặt trận thượng nguồn sông Hồng và chiến trường Vị Xuyên ác liệt suốt 1984–1989.'
        },
        {
          name: 'Khu vực tập kết bên kia biên giới Quảng Tây & Vân Nam',
          lat: 22.8,
          lng: 107.3,
          radiusKm: 110,
          side: 'B',
          description: 'Các căn cứ xuất phát của Quân khu Quảng Châu và Quân khu Côn Minh.'
        }
      ],
      movements: [
        {
          label: '17/02–05/03/1979: Cánh Đông PLA từ Quảng Tây đánh vào Đồng Đăng – Lạng Sơn & Cao Bằng trước khi buộc phải rút lui',
          from: [22.15, 106.85],
          waypoints: [[21.95, 106.7]],
          to: [21.85, 106.76],
          side: 'B',
          year: '02–03/1979'
        },
        {
          label: '03/1979: Các quân đoàn chủ lực Việt Nam triển khai phòng tuyến thép Chi Lăng – Lạng Sơn & phản kích khôi phục toàn bộ mốc biên giới',
          from: [21.03, 105.85],
          waypoints: [[21.57, 106.51]],
          to: [21.85, 106.76],
          side: 'A',
          year: '03/1979'
        }
      ]
    }
  },

  // =========================================================================
  // 28. CHIẾN TRANH IRAN – IRAQ (1980 – 1988)
  // =========================================================================
  {
    id: 'iran-iraq-war-1980',
    name: 'Chiến Tranh Iran – Iraq (Cuộc Chiến Chiến Hào 8 Năm Tại Vùng Vịnh, 1980 – 1988)',
    englishName: 'Iran–Iraq War (1980–1988)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Biên giới Lưỡng Hà – Khuzestan (Sông Shatt al-Arab) & Vịnh Ba Tư',
    startYear: 1980,
    endYear: 1988,
    dateDisplay: '22/09/1980 – 20/08/1988',
    durationDisplay: '7 năm 11 tháng — Cuộc chiến tranh quy ước dài nhất thế kỷ 20!',
    durationDays: 2889,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Cộng Hòa Iraq (Chính Quyền Đảng Ba’ath Của Saddam Hussein)',
        badge: 'Cộng hòa Iraq (Saddam Hussein)',
        commanders: ['Tổng thống Saddam Hussein', 'Bộ trưởng Quốc phòng Adnan Khairallah', 'Tướng Maher Abd al-Rashid', 'Tướng Sultan Hashim Ahmad'],
        troopStrength: 'Khởi đầu ~200.000 quân; cuối năm 1988 tăng vọt lên **~1.000.000 quân**, **5.500 xe tăng** & >700 máy bay chiến đấu',
        casualties: '~180.000 – 250.000 binh sĩ tử trận, ~400.000 bị thương & 70.000 bị bắt làm tù binh',
        equipmentLosses: 'Mất >2.500 xe tăng, 300+ máy bay và rơi vào khoản nợ nước ngoài 80 tỷ USD (nguyên nhân trực tiếp khiến Saddam xâm lược Kuwait 2 năm sau — 1990!)',
      },
      sideB: {
        name: 'Cộng Hòa Hồi Giáo Iran (Quân Đội Chính Quy Artesh & Vệ Binh Cách Mạng Hồi Giáo IRGC)',
        badge: 'Cộng hòa Hồi giáo Iran',
        commanders: ['Lãnh tụ Tối cao Ayatollah Ruhollah Khomeini', 'Chủ tịch Quốc hội Akbar Hashemi Rafsanjani', 'Đại tướng Ali Sayyad Shirazi', 'Mohsen Rezaee (Tư lệnh IRGC)'],
        troopStrength: '~600.000 – 1.000.000 quân chính quy, Vệ binh Cách mạng IRGC & lực lượng tình nguyện Basij (nhưng bị cấm vận thiếu phụ tùng máy bay F-14/F-4)',
        casualties: '~220.000 – 350.000 binh sĩ tử trận (gồm hàng vạn người bị thương vong do vũ khí hóa học khí mù tạt – chất thần kinh của Iraq!)',
        equipmentLosses: 'Thành phố cảng Khorramshahr bị tàn phá hoàn toàn ("Khuninshahr — Thành phố Máu") trước khi Iran giải phóng năm 1982',
      },
    },
    stats: {
      totalTroopsMobilized: '~2.000.000+ quân hai bên',
      troopsNumeric: 2000000,
      totalDeathsEstimate: '~500.000 – 1.000.000 quân nhân và dân thường (ước tính học thuật phổ biến: ~500.000 tử trận & >1.000.000 bị thương)',
      deathsNumeric: 600000,
      civilianToll: '"Chiến tranh Các Thành phố" (phóng tên lửa đạn đạo Scud vào Tehran và Baghdad) cùng thảm sát vũ khí hóa học tại thị trấn người Kurd **Halabja (16/03/1988 — 5.000 thường dân chết ngạt trong vài phút!)**',
      materialAndEconomicCost: 'Thiệt hại kinh tế trực tiếp & dầu mỏ lên tới **>1.100 tỷ USD** cho cả hai quốc gia mà đường biên giới kết thúc năm 1988 **không dịch chuyển dù chỉ 1 mét** so với năm 1980!',
      dailyDeathRateEstimate: 'Các chiến dịch biển người vượt đầm lầy Basra – Bán đảo Faw (1984–1987): tái hiện nguyên vẹn cảnh tượng chiến hào Thế chiến I giữa cuối thế kỷ 20',
    },
    weaponsAndTactics: [
      'Sự kết hợp kỳ dị giữa **Chiến tranh Chiến hào kiểu Thế chiến I** (dây thép gai, bãi mìn đầm lầy, xung phong bộ binh, **vũ khí hóa học Tabun/Sarin/Mù tạt**) với vũ khí công nghệ cao cuối thế kỷ 20 (**tiêm kích F-14 Tomcat của Iran bắn tên lửa Phoenix tầm xa**, trực thăng vũ trang Mi-24 đấu AH-1J Cobra, và tên lửa đạn đạo Scud)',
      '**Chiến tranh Tàu chở dầu (Tanker War)** trên Vịnh Ba Tư: hơn 450 tàu thương mại và tàu chở dầu bị tên lửa Exocet và thủy lôi tấn công, kéo Hải quân Mỹ trực tiếp vào hộ tống (Chiến dịch Earnest Will & Praying Mantis 1987–1988)',
    ],
    causes: 'Tranh chấp chủ quyền tuyến sông biên giới Shatt al-Arab (Arvand Rud) giàu dầu mỏ, nỗi lo của chính quyền thế tục Ba’ath Saddam Hussein trước làn sóng xuất khẩu Cách mạng Hồi giáo 1979 của Iran và tính toán sai lầm rằng Quân đội Iran đang tan rã sau cách mạng.',
    phases: [
      {
        phaseTitle: 'Iraq Đánh Phủ Đầu Tỉnh Khuzestan & Trận Chiến Đường Phố Khorramshahr (09/1980 – 1981)',
        period: '09/1980 – 1981',
        description: 'Ngày 22/09/1980, Saddam Hussein xé bỏ Hiệp ước Algiers 1975, cho không quân oanh tạc sân bay Iran và đưa 6 sư đoàn tràn vào tỉnh dầu mỏ Khuzestan. Quân dân Iran cầm cự dữ dội 34 ngày tại Khorramshahr và bẻ gãy cuộc bao vây Abadan, chặn đứng đà tiến của Iraq.'
      },
      {
        phaseTitle: 'Iran Phản Công Giải Phóng Khorramshahr & Thế Bế Tắc Chiến Hào Basra – Faw (1982 – 1987)',
        period: '05/1982 – 1987',
        description: 'Tháng 5/1982, Chiến dịch Bait ol-Moqaddas của Iran giải phóng Khorramshahr và bắt 19.000 tù binh Iraq. Từ chối ngừng bắn, Iran đánh sang lãnh thổ Iraq suốt 6 năm (chiếm bán đảo Faw năm 1986 và áp sát Basra trong Chiến dịch Karbala-5 đầu năm 1987) trước hệ thống công sự dày đặc và vũ khí hóa học của Iraq.'
      },
      {
        phaseTitle: 'Chiến Tranh Tàu Dầu, Phản Công Tawakalna Của Iraq & Nghị Quyết 598 LHQ (1987 – 08/1988)',
        period: '1987 – 20/08/1988',
        description: 'Với nguồn vũ khí và tài chính dồi dào từ nước ngoài, mùa xuân – hè 1988 Iraq mở chuỗi chiến dịch hiệp đồng cơ giới Tawakalna ala Allah đẩy bật quân Iran khỏi bán đảo Faw. Trước sự kiệt quệ và nguy cơ leo thang với Hải quân Mỹ ở Vịnh Ba Tư, Iran chấp nhận Nghị quyết 598 của LHQ ("như uống chén thuốc độc"), ngừng bắn ngày 20/08/1988.'
      }
    ],
    outcome: 'Hòa hoàn toàn theo nguyên trạng trước chiến tranh (*Status quo ante bellum*); năm 1990 Iraq chính thức công nhận lại đường biên giới Hiệp ước Algiers 1975 với Iran!',
    historicalImpact: 'Cuộc chiến quy ước dài và vô nghĩa bậc nhất thế kỷ 20; khoản nợ chiến phí khổng lồ 80 tỷ USD từ cuộc chiến này đã trực tiếp thúc đẩy Saddam Hussein xua quân xâm lược Kuwait tháng 8/1990, châm ngòi Chiến tranh Vùng Vịnh 1991.',
    keyBattles: [
      {
        name: 'Hai Trận Chiến Đô Thị Cảng Khorramshahr ("Stalingrad Vùng Vịnh")',
        date: '09–10/1980 (Iraq chiếm) & 24/05/1982 (Iran giải phóng)',
        lat: 30.439,
        lng: 48.166,
        combatants: 'Lục quân & Vệ binh Cách mạng Iran vs Quân đoàn III Iraq',
        casualties: '>17.000 binh sĩ hai bên tử trận; ngày 24/05/1982 Iran bắt sống 19.000 quân Iraq giải phóng thành phố',
        summary: 'Biểu tượng ý chí bảo vệ lãnh thổ của Iran đảo chiều giai đoạn đầu cuộc chiến.'
      },
      {
        name: 'Chiến Dịch Đột Kích Đêm Bán Đảo Al-Faw (Operation Dawn 8)',
        date: '09 – 25/02/1986',
        lat: 29.975,
        lng: 48.472,
        combatants: '~100.000 quân & người nhái đặc công Iran vs Quân đoàn VII & Vệ binh Cộng hòa Iraq',
        casualties: '>40.000 thương vong hai bên; Iran cắt đứt lối ra Vịnh Ba Tư của Iraq suốt 2 năm',
        summary: 'Thành công chiến dịch vượt sông lớn nhất của Iran trên đất Iraq.'
      },
      {
        name: 'Đại Chiến Bao Vây Thành Phố Basra (Chiến Dịch Karbala-5)',
        date: '09/01 – 26/02/1987',
        lat: 30.508,
        lng: 47.783,
        combatants: '~200.000 quân IRGC & Basij Iran vs 5 tuyến phòng thủ hình cung của Quân đội Iraq',
        casualties: 'Iran mất ~65.000 thương vong, Iraq mất ~45.000 thương vong trên dải đầm lầy "Hồ Cá"',
        summary: 'Trận đánh đẫm máu nhất toàn bộ cuộc chiến 8 năm, làm kiệt sức khả năng tổng tiến công của Iran.'
      }
    ],
    mapConfig: {
      center: [31.5, 48.2],
      zoom: 6,
      theaters: [
        {
          name: 'Biên giới Sông Shatt al-Arab: Basra – Khorramshahr – Bán đảo Faw',
          lat: 30.44,
          lng: 48.16,
          radiusKm: 130,
          side: 'contested',
          description: 'Chiến trường đầm lầy – chiến hào đẫm máu nhất suốt 8 năm chiến sự.'
        },
        {
          name: 'Thủ đô Baghdad & Tuyến phòng thủ Trung Lưỡng Hà (Iraq)',
          lat: 33.31,
          lng: 44.36,
          radiusKm: 150,
          side: 'A',
          description: 'Trung tâm chỉ huy Iraq và mục tiêu của "Chiến tranh Các Thành phố" tên lửa đạn đạo.'
        },
        {
          name: 'Tỉnh dầu mỏ Khuzestan, Đảo Kharg & Eo biển Hormuz (Iran)',
          lat: 29.24,
          lng: 50.31,
          radiusKm: 180,
          side: 'B',
          description: 'Huyết mạch xuất khẩu dầu mỏ của Iran và tâm điểm Chiến tranh Tàu chở dầu Vịnh Ba Tư.'
        }
      ],
      movements: [
        {
          label: '09/1980: Quân đoàn cơ giới Iraq vượt sông Shatt al-Arab tràn vào tỉnh Khuzestan chiếm Khorramshahr & vây Abadan',
          from: [30.51, 47.78],
          waypoints: [[30.44, 48.17]],
          to: [31.32, 48.67],
          side: 'A',
          year: '1980'
        },
        {
          label: '1982–1987: Quân đội Iran tổng phản công giải phóng Khorramshahr rồi vượt biên giới đánh chiếm Bán đảo Faw & áp sát Basra',
          from: [31.32, 48.67],
          waypoints: [[30.44, 48.17], [29.98, 48.47]],
          to: [30.51, 47.78],
          side: 'B',
          year: '1982–1987'
        }
      ]
    }
  },

  // =========================================================================
  // 29. CHIẾN TRANH MUGHAL – MARATHA TẠI ẤN ĐỘ (1680 – 1707)
  // =========================================================================
  {
    id: 'mughal-maratha-wars',
    name: 'Đại Chiến Đế Chế Mughal – Đế Chế Maratha (Cuộc Chiến 27 Năm Cao Nguyên Deccan, 1680 – 1707)',
    englishName: 'Mughal–Maratha Wars / Deccan Wars (1680–1707)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Cao nguyên Deccan & Tây Nam Tiểu lục địa Ấn Độ (Maharashtra – Karnataka – Tamil Nadu)',
    startYear: 1680,
    endYear: 1707,
    dateDisplay: '1680 – 03/1707 (27 năm liên tục)',
    durationDisplay: '27 năm — Cuộc viễn chinh làm kiệt quệ Đế chế Mughal cực thịnh',
    durationDays: 9855,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Chế Maratha (Kế Nghiệp Đại Vương Shivaji)',
        badge: 'Đế chế Maratha (Sambhaji – Tarabai)',
        commanders: ['Chhatrapati Sambhaji Maharaj', 'Chhatrapati Rajaram I', 'Nữ Nhiếp chính Anh hùng Maharani Tarabai', 'Tổng tư lệnh Santaji Ghorpade & Dhanaji Jadhav'],
        troopStrength: '60.000 – 150.000 khinh kỵ binh tốc chiến vùng núi Sahyadri & hệ thống hơn 300 pháo đài đỉnh núi',
        casualties: '~350.000 – 450.000 binh sĩ tử trận qua 27 năm; Vua Sambhaji bị bắt và hy sinh năm 1689 nhưng toàn dân Maratha vẫn không khuất phục',
        equipmentLosses: 'Nhiều pháo đài bị đại bác Mughal hạ rồi lập tức được kỵ binh Maratha tái chiếm ngay mùa mưa sau',
      },
      sideB: {
        name: 'Đế Chế Mughal (Hoàng Đế Aurangzeb Alamgir Thân Chinh)',
        badge: 'Đế chế Mughal (Aurangzeb)',
        commanders: ['Hoàng đế Aurangzeb (thân chinh 27 năm không về Delhi!)', 'Tướng Zulfiqar Khan Nusrat Jung', 'Ghazi ud-Din Khan Feroze Jung'],
        troopStrength: '**~500.000 đại quân Mughal** (kèm "Thành phố Lều trại Hoàng gia" di động khổng lồ, đại bác hạng nặng & tượng binh)',
        casualties: '**~1.500.000 – 2.000.000 binh sĩ và phu vận lương thiệt mạng** (ước tính bình quân ~100.000 người chết mỗi năm suốt 2 thập kỷ cuối!)',
        equipmentLosses: 'Kho bạc đế quốc chiếm 24% GDP thế giới bị vắt kiệt trên cao nguyên Deccan; Hoàng đế Aurangzeb qua đời trong doanh trại năm 1707 ở tuổi 88',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.000.000 quân hai bên qua gần 3 thập kỷ',
      troopsNumeric: 1100000,
      totalDeathsEstimate: '~2.000.000 – 2.500.000 quân nhân, dân phu và dân thường Deccan',
      deathsNumeric: 2200000,
      civilianToll: 'Nạn đói và dịch bệnh tàn phá cao nguyên Deccan năm 1702–1704 cướp đi sinh mạng hàng trăm nghìn cư dân',
      materialAndEconomicCost: 'Được sử học gọi là "Vết loét Tây Ban Nha của Aurangzeb" (tương tự Napoleon ở Tây Ban Nha): làm Đế chế Mughal sụp đổ nhanh chóng ngay sau năm 1707 và đưa Liên bang Maratha lên làm bá chủ Ấn Độ thế kỷ 18',
      dailyDeathRateEstimate: 'Trung bình hơn 200–300 binh sĩ và phu trại Mughal thiệt mạng mỗi ngày suốt 27 năm vì tập kích kỵ binh và bệnh dịch',
    },
    weaponsAndTactics: [
      '**Học thuyết Chiến tranh Du kích Kỵ binh Nhẹ "Ganimi Kava"** (do Shivaji sáng lập, Santaji Ghorpade và Nữ hoàng Tarabai phát triển đỉnh cao): cắt đứt đoàn xe lương dài hàng chục dặm của Mughal rồi biến mất lên dãy núi Tây Ghats',
      'Hệ thống **300+ sơn thành đá vách dựng đứng** (Raigad, Jinji, Sinhagad): Aurangzeb mất hàng năm trời hối lộ và công phá một thành thì Maratha đã lấy lại ba thành khác phía sau lưng!',
    ],
    causes: 'Hoàng đế Mughal Aurangzeb quyết tâm chinh phục hoàn toàn miền Nam Ấn Độ (thôn tính Bijapur, Golconda và tiêu diệt nhà nước Hindu Maratha do Shivaji lập năm 1674).',
    phases: [
      {
        phaseTitle: 'Aurangzeb Đưa 50 Vạn Quân Nam Hạ & Khí Tiết Của Vua Sambhaji (1680 – 1689)',
        period: '1680 – 1689',
        description: 'Năm 1681 Aurangzeb rời Bắc Ấn dẫn toàn bộ triều đình nam chinh. Vua trẻ Maratha Sambhaji thắng hàng chục trận phòng ngự trước khi bị bắt phục kích và chịu cực hình tử tiết năm 1689, biến cuộc chiến thành kháng chiến toàn dân.'
      },
      {
        phaseTitle: 'Vây Hãm Pháo Đài Jinji 8 Năm & Đòn Tập Kích Của Santaji Ghorpade (1689 – 1699)',
        period: '1689 – 1699',
        description: 'Vua Rajaram rút xuống pháo đài Jinji cực Nam buộc Mughal chia quân vây hãm suốt 8 năm ròng, trong khi hai danh tướng kỵ binh Santaji và Dhanaji tung hoành đánh tan các đoàn tiếp vận Mughal khắp Deccan.'
      },
      {
        phaseTitle: 'Nữ Hoàng Nhiếp Chính Tarabai Phản Công Bắc Phạt & Cái Chết Của Aurangzeb (1700 – 1707)',
        period: '1700 – 1707',
        description: 'Từ năm 1700, góa phụ 25 tuổi Maharani Tarabai trực tiếp cưỡi ngựa chỉ huy kỵ binh Maratha vượt sông Narmada đánh ngược vào lãnh thổ Bắc Mughal. Tháng 3/1707, Aurangzeb qua đời trong tuyệt vọng tại Ahmednagar, quân Mughal rút chạy khỏi miền Nam.'
      }
    ],
    outcome: 'Thắng lợi chiến lược hoàn toàn của Đế chế Maratha; quân Mughal rút lui khỏi Deccan và suy yếu không thể cứu vãn.',
    historicalImpact: 'Biến Liên bang Maratha thành cường quốc thống lĩnh phần lớn Tiểu lục địa Ấn Độ trước khi Công ty Đông Ấn Anh mở rộng thế lực vào nửa cuối thế kỷ 18.',
    keyBattles: [
      {
        name: 'Cuộc Vây Hãm Pháo Đài Jinji Kéo Dài 8 Năm (Tamil Nadu)',
        date: '09/1690 – 01/1698',
        lat: 12.255,
        lng: 79.4,
        combatants: 'Quân phòng thủ Maratha (Vua Rajaram) vs Quân đoàn Mughal (Zulfiqar Khan)',
        casualties: 'Cầm chân đại quân Mughal suốt gần một thập kỷ ở cực Nam Ấn Độ',
        summary: 'Cuộc vây thành dài nhất trong lịch sử Đế chế Mughal.'
      },
      {
        name: 'Trận Phục Kích Dodderi (Karnataka)',
        date: '11/1695',
        lat: 14.31,
        lng: 76.68,
        combatants: 'Kỵ binh cơ động Maratha (Santaji Ghorpade) vs Quân đoàn Mughal của tướng Qasim Khan',
        casualties: 'Toàn bộ quân đoàn Mughal bị vây đói phải đầu hàng, tướng Qasim Khan tự vẫn',
        summary: 'Đỉnh cao nghệ thuật tác chiến cơ động Ganimi Kava của kỵ binh Maratha.'
      },
      {
        name: 'Chiến Dịch Phản Công Vượt Sông Narmada Của Nữ Hoàng Tarabai',
        date: '1700 – 1706',
        lat: 18.52,
        lng: 73.85,
        combatants: '50.000+ kỵ binh Maratha (Maharani Tarabai, Dhanaji Jadhav) vs Doanh trại Mughal',
        casualties: 'Quân Maratha thu hồi hầu hết pháo đài Pune – Satara và càn quét tận Gujarat – Malwa',
        summary: 'Sự lãnh đạo kiệt xuất của một trong những nữ danh tướng vĩ đại nhất lịch sử châu Á.'
      }
    ],
    mapConfig: {
      center: [17.8, 76.2],
      zoom: 5,
      theaters: [
        {
          name: 'Dãy núi Tây Ghats — Pune, Raigad & Satara (Trái tim Maratha)',
          lat: 18.23,
          lng: 73.44,
          radiusKm: 180,
          side: 'A',
          description: 'Chuỗi sơn thành bất khả xâm phạm của vương triều Maratha.'
        },
        {
          name: 'Đại bản doanh Mughal tại Aurangabad – Ahmednagar',
          lat: 19.88,
          lng: 75.34,
          radiusKm: 180,
          side: 'B',
          description: 'Trại chỉ huy tiền phương nơi Hoàng đế Aurangzeb đóng quân suốt gần 3 thập kỷ.'
        },
        {
          name: 'Mặt trận Cực Nam Deccan — Pháo đài Jinji (Tamil Nadu)',
          lat: 12.25,
          lng: 79.4,
          radiusKm: 160,
          side: 'contested',
          description: 'Thành lũy kéo giãn toàn bộ tuyến hậu cần của Mughal xuống tận Nam Ấn.'
        }
      ],
      movements: [
        {
          label: '1681–1690: Đại quân 500.000 người của Aurangzeb từ Bắc Ấn nam hạ đóng tại Aurangabad và kéo dài chiến tuyến xuống tận Jinji',
          from: [27.18, 78.02],
          waypoints: [[22.72, 75.86], [19.88, 75.34]],
          to: [12.26, 79.4],
          side: 'B',
          year: '1681–1690'
        },
        {
          label: '1700–1707: Kỵ binh Maratha của Nữ hoàng Tarabai từ Pune – Satara tổng phản công vượt sông Narmada đánh ngược lên Gujarat – Malwa',
          from: [17.68, 74.01],
          waypoints: [[18.52, 73.85], [21.17, 72.83]],
          to: [22.72, 75.86],
          side: 'A',
          year: '1700–1706'
        }
      ]
    }
  },

  // =========================================================================
  // 30. CHIẾN TRANH GIÀNH ĐỘC LẬP HY LẠP (1821 – 1829)
  // =========================================================================
  {
    id: 'greek-war-independence-1821',
    name: 'Chiến Tranh Giành Độc Lập Hy Lạp & Hải Chiến Navarino (1821 – 1829)',
    englishName: 'Greek War of Independence (1821–1829)',
    eraId: 'industrial-19c',
    scale: 'regional',
    region: 'Bán đảo Peloponnesus, Trung Hy Lạp & Biển Aegean',
    startYear: 1821,
    endYear: 1829,
    dateDisplay: '21/02/1821 – 12/09/1829',
    durationDisplay: '8 năm 6 tháng khôi phục nhà nước Hy Lạp độc lập sau gần 400 năm',
    durationDays: 3125,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Cách Mạng Hy Lạp (Đệ Nhất Cộng Hòa Hy Lạp) & Hạm Đội Liên Quân Anh – Pháp – Nga (Từ 1827)',
        badge: 'Cách mạng Hy Lạp + Anh – Pháp – Nga',
        commanders: ['Đại tướng Theodoros Kolokotronis', 'Georgios Karaiskakis', 'Nữ Đô đốc Laskarina Bouboulina & Konstantinos Kanaris', 'Đô đốc Anh Edward Codrington (Hải chiến Navarino)'],
        troopStrength: '~30.000 – 50.000 chiến binh du kích Klephts, tàu cảm tử hỏa công & 27 chiến hạm Anh – Pháp – Nga tại Navarino',
        casualties: '~50.000 chiến binh tử trận (có cả nhà thơ Lãng mạn Anh Huân tước Byron qua đời tại Missolonghi năm 1824!)',
        equipmentLosses: 'Thành phố anh hùng Missolonghi thất thủ sau 1 năm bị bao vây (04/1826), gây chấn động dư luận toàn châu Âu',
      },
      sideB: {
        name: 'Đế Quốc Ottoman & Quân Đoàn Ai Cập Của Ibrahim Pasha',
        badge: 'Đế quốc Ottoman & Ai Cập',
        commanders: ['Sultan Mahmud II', 'Ibrahim Pasha của Ai Cập', 'Mahmud Dramali Pasha', 'Reşid Mehmed Pasha'],
        troopStrength: '~100.000 – 150.000 quân Ottoman + 25.000 bộ binh huấn luyện kiểu hiện đại & 89 chiến hạm của Ai Cập',
        casualties: '~60.000+ binh sĩ và thủy thủ tử trận',
        equipmentLosses: '**60 / 78 chiến hạm liên hợp Ottoman – Ai Cập bị đánh chìm chỉ trong 4 giờ tại Hải chiến Navarino (20/10/1827)!**',
      },
    },
    stats: {
      totalTroopsMobilized: '~240.000 quân và hải quân quốc tế',
      troopsNumeric: 240000,
      totalDeathsEstimate: '~170.000 – 220.000 quân nhân và dân thường',
      deathsNumeric: 195000,
      civilianToll: 'Thảm sát đảo Chios (1822, được Eugène Delacroix vẽ kiệt tác tại Louvre) và Tripolitsa làm hàng vạn dân thường thiệt mạng',
      materialAndEconomicCost: 'Cuộc nổi dậy dân tộc thành công đầu tiên phá vỡ trật tự bảo thủ Hội nghị Viên 1815 và mở đầu làn sóng độc lập Balkan khỏi Ottoman',
      dailyDeathRateEstimate: 'Hải chiến Vịnh Navarino (20/10/1827): trận hải chiến lớn cuối cùng trong lịch sử nhân loại hoàn toàn bằng tàu chiến buồm gỗ!',
    },
    weaponsAndTactics: [
      '**Chiến thuật Tàu hỏa công cảm tử (Fireships / Brulots)** của Konstantinos Kanaris và Nữ Đô đốc Laskarina Bouboulina: áp sát móc chặt tàu chứa đầy nhựa thông – thuốc súng đốt nổ tung soái hạm chỉ huy Ottoman trên biển Aegean!',
      'Phục kích địa hình hẻm núi của **"Ông già vùng Morea" Theodoros Kolokotronis** tại đèo Dervenakia (1822) tiêu diệt đạo quân 30.000 người của Dramali Pasha',
      '**Hải chiến Vịnh Navarino (20/10/1827)**: trận đại chiến cuối cùng của kỷ nguyên chiến hạm buồm gỗ (Ships of the Line) giữa liên hạm đội Anh – Pháp – Nga và Ottoman – Ai Cập',
    ],
    causes: 'Phong trào Khai sáng Hy Lạp, hội kín yêu nước *Filiki Eteria* và khát vọng khôi phục tự do cho quê hương nền văn minh cổ điển Hy Lạp sau gần 4 thế kỷ dưới ách thống trị Ottoman (từ 1453).',
    phases: [
      {
        phaseTitle: '"Tự Do Hay Là Chết!" — Giải Phóng Bán Đảo Peloponnesus & Đèo Dervenakia (1821 – 1824)',
        period: '1821 – 1824',
        description: 'Tháng 3/1821 ngọn cờ độc lập phất cao tại Peloponnesus. Kolokotronis hạ thành Tripolitsa và phục kích tiêu diệt đạo quân Dramali tại đèo Dervenakia (08/1822), trong khi Kanaris đốt cháy soái hạm Ottoman ở Chios. Làn sóng cảm tình "Yêu Hy Lạp" (Philhellenism) cuốn hút hàng nghìn trí thức châu Âu (như nhà thơ Lord Byron) tới sát cánh chiến đấu.'
      },
      {
        phaseTitle: 'Ibrahim Pasha Đổ Bộ & Cuộc Tử Thủ Anh Hùng Tại Thành Missolonghi (1825 – 1826)',
        period: '1825 – 1826',
        description: 'Sultan Ottoman cầu viện Phó vương Ai Cập Muhammad Ali; Ibrahim Pasha đưa quân đoàn tân tiến đổ bộ suýt đè bẹp cách mạng. Tuy nhiên cuộc phá vây bi tráng của toàn bộ quân dân Missolonghi đêm 10/04/1826 đã thức tỉnh công luận châu Âu buộc ba cường quốc Anh, Pháp, Nga ký Hiệp ước London (07/1827).'
      },
      {
        phaseTitle: 'Đại Hải Chiến Navarino & Công Nhận Vương Quốc Hy Lạp Độc Lập (1827 – 1830)',
        period: '20/10/1827 – 1830',
        description: 'Ngày 20/10/1827 tại vịnh Navarino, liên hạm đội Anh – Pháp – Nga của Đô đốc Codrington đánh chìm 60 chiến hạm Ottoman – Ai Cập. Tiếp nối chiến thắng của Nga năm 1829 và trận Petra của Ypsilantis, Nghị định thư London (02/1830) công nhận Hy Lạp là quốc gia độc lập hoàn toàn.'
      }
    ],
    outcome: 'Thành lập Nhà nước Hy Lạp độc lập có chủ quyền (được quốc tế công nhận chính thức theo Hiệp ước Adrianople 1829 và Nghị định thư London 1830).',
    historicalImpact: 'Mở màn quá trình giải thể Đế quốc Ottoman tại vùng Balkan kéo dài suốt thế kỷ 19 – đầu thế kỷ 20 và khép lại kỷ nguyên hải chiến tàu buồm tại vịnh Navarino.',
    keyBattles: [
      {
        name: 'Trận Hẻm Núi Dervenakia (Corinth – Argolis)',
        date: '26 – 28/07/1822',
        lat: 37.792,
        lng: 22.725,
        combatants: '~8.000 chiến binh Hy Lạp (Theodoros Kolokotronis) vs ~25.000–30.000 quân Ottoman (Dramali Pasha)',
        casualties: '~5.000 quân Ottoman tử trận khi kẹt trong đèo núi nắng nóng thiếu nước; Hy Lạp mất <100 người',
        summary: 'Chiến thắng cứu sống chính quyền Cách mạng Hy Lạp non trẻ.'
      },
      {
        name: 'Cuộc Vây Hãm Lần Thứ Ba & Phá Vây Thành Missolonghi',
        date: '15/04/1825 – 10/04/1826',
        lat: 38.369,
        lng: 21.428,
        combatants: '3.000 chiến binh & 7.000 cư dân Missolonghi vs 35.000 liên quân Ottoman – Ai Cập (Reşid Pasha & Ibrahim Pasha)',
        casualties: 'Hầu hết quân dân thành phố hy sinh trong đêm phá vây, làm rung chuyển lương tâm toàn châu Âu',
        summary: 'Biểu tượng hy sinh cao cả dẫn trực tiếp tới sự can thiệp quân sự của Anh – Pháp – Nga.'
      },
      {
        name: 'Đại Hải Chiến Vịnh Navarino (Pylos, Tây Nam Peloponnesus)',
        date: '20/10/1827',
        lat: 36.936,
        lng: 21.688,
        combatants: '27 chiến hạm Anh – Pháp – Nga (Đô đốc Codrington) vs 78 chiến hạm Ottoman – Ai Cập',
        casualties: 'Liên quân không mất tàu nào (181 tử trận); Ottoman–Ai Cập mất **60 chiến hạm** & >3.000–6.000 thủy thủ!',
        summary: 'Trận hải chiến tàu buồm lớn cuối cùng trong lịch sử thế giới, ấn định nền độc lập của Hy Lạp.'
      }
    ],
    mapConfig: {
      center: [37.9, 22.8],
      zoom: 6,
      theaters: [
        {
          name: 'Bán đảo Peloponnesus (Morea): Nafplio – Dervenakia – Vịnh Navarino',
          lat: 37.55,
          lng: 22.4,
          radiusKm: 115,
          side: 'A',
          description: 'Cái nôi của cuộc Cách mạng Độc lập 1821 và chiến trường Hải chiến Navarino 1827.'
        },
        {
          name: 'Trung Hy Lạp (Missolonghi – Athens) & Quần đảo Biển Aegean',
          lat: 38.2,
          lng: 23.2,
          radiusKm: 130,
          side: 'contested',
          description: 'Vùng chiến sự ác liệt trên bộ và chiến trường tàu hỏa công của Kanaris – Bouboulina.'
        },
        {
          name: 'Hậu phương Istanbul & Đường tiếp viện Hải quân Ai Cập',
          lat: 40.5,
          lng: 26.5,
          radiusKm: 140,
          side: 'B',
          description: 'Căn cứ hải – lục quân của Đế quốc Ottoman.'
        }
      ],
      movements: [
        {
          label: '1825: Hạm đội Ai Cập của Ibrahim Pasha từ Alexandria vượt Địa Trung Hải đổ bộ lên Methoni – Peloponnesus',
          from: [31.2, 29.91],
          waypoints: [[34.9, 25.2]],
          to: [36.82, 21.7],
          side: 'B',
          year: '1825'
        },
        {
          label: '10/1827: Liên hạm đội Anh – Pháp – Nga tiến vào Vịnh Navarino đánh chìm hạm đội Ottoman – Ai Cập',
          from: [37.8, 20.1],
          waypoints: [[37.1, 21.3]],
          to: [36.94, 21.69],
          side: 'A',
          year: '20/10/1827'
        }
      ]
    }
  },

  // =========================================================================
  // 31. CHIẾN DỊCH MÃN CHÂU — BÃO THÁNG TÁM 1945 (LIÊN XÔ ĐÁNH ĐẠO QUÂN QUAN ĐÔNG NHẬT)
  // =========================================================================
  {
    id: 'soviet-japanese-manchuria-1945',
    name: 'Chiến Dịch Chiến Lược Mãn Châu ("Bão Tháng Tám" — Hồng Quân Đập Tan Đạo Quân Quan Đông, 08/1945)',
    englishName: 'Soviet Invasion of Manchuria / Operation August Storm (August 1945)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Mãn Châu (Đông Bắc Trung Quốc), Nội Mông, Bắc Triều Tiên, Nam Sakhalin & Quần đảo Kuril',
    startYear: 1945,
    endYear: 1945,
    dateDisplay: '09/08 – 20/08/1945 (Kết thúc hoàn toàn: 02/09/1945)',
    durationDisplay: '11 ngày đêm sấm sét nghiền nát 70 vạn Đạo quân Quan Đông trên chiến trường rộng bằng cả Tây Âu!',
    durationDays: 12,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Liên Xô (Hồng Quân — 3 Phương Điện Quân Viễn Đông) & Quân Đội Nhân Dân Mông Cổ',
        badge: 'Liên Xô (Vasilevsky) & Mông Cổ',
        commanders: ['Nguyên soái Tổng chỉ huy Aleksandr Vasilevsky', 'Nguyên soái Rodion Malinovsky', 'Nguyên soái Kirill Meretskov', 'Đại tướng Maksim Purkayev', 'Nguyên soái Mông Cổ Khorloogiin Choibalsan'],
        troopStrength: '**1.577.725 quân**, **5.556 xe tăng & pháo tự hành** (T-34-85, IS-2), 27.086 khẩu pháo/Katyusha & **3.721 máy bay**',
        casualties: '12.031 quân nhân tử trận & 24.425 bị thương',
        equipmentLosses: '78 xe tăng/pháo tự hành và 62 máy bay (tổn thất cực thấp nhờ tốc độ thọc sâu thần tốc)',
      },
      sideB: {
        name: 'Đế Quốc Nhật Bản (Đạo Quân Quan Đông) & Quân Phụ Lực Mãn Châu Quốc – Mông Cương',
        badge: 'Đế quốc Nhật Bản (Đạo quân Quan Đông)',
        commanders: ['Đại tướng Tổng tư lệnh Otozō Yamada', 'Trung tướng Hikosaburō Hata', 'Hoàng đế bù nhìn Mãn Châu Quốc Phổ Nghi (bị lính dù Liên Xô bắt sống tại sân bay Thẩm Dương!)'],
        troopStrength: '~713.000 quân Đạo quân Quan Đông Nhật Bản + ~200.000 quân Mãn Châu Quốc & Mông Cương (~900.000–1.040.000 tổng cộng, 1.155 xe tăng hạng nhẹ, 1.800 máy bay)',
        casualties: '~21.000 – 83.737 binh sĩ tử trận & **594.000 – 640.000 sĩ quan, binh lính Nhật Bản bị bắt làm tù binh!**',
        equipmentLosses: 'Toàn bộ Đạo quân Quan Đông và nhà nước bù nhìn Mãn Châu Quốc bị xóa sổ chỉ trong hơn 1 tuần lễ',
      },
    },
    stats: {
      totalTroopsMobilized: '~2.500.000+ quân trên chính diện rộng tới 4.400 km',
      troopsNumeric: 2550000,
      totalDeathsEstimate: '~35.000 – 96.000 quân nhân hai bên',
      deathsNumeric: 65000,
      civilianToll: 'Chấm dứt 14 năm Nhật chiếm đóng Mãn Châu (1931–1945) và bóc trần tội ác của Đơn vị chiến tranh sinh học 731 tại Cáp Nhĩ Tân',
      materialAndEconomicCost: 'Cú đòn lục địa quyết định dập tắt hy vọng cuối cùng của giới quân phiệt Nhật về việc dựa vào lục địa Á châu để kéo dài chiến tranh, góp phần trực tiếp thúc đẩy Nhật hoàng tuyên bố đầu hàng ngày 15/08/1945 (tạo thời cơ Vàng cho Cách mạng Tháng Tám Việt Nam!)',
      dailyDeathRateEstimate: 'Tập đoàn quân Xe tăng Cận vệ số 6 vượt dãy núi Đại Hưng An Lĩnh & sa mạc Gobi tiến sâu **450–800 km chỉ trong 6 ngày!**',
    },
    weaponsAndTactics: [
      '**Đỉnh cao Học thuyết Tác chiến Chiều sâu (Deep Battle) của Liên Xô**: Nguyên soái Vasilevsky bố trí gọng kìm đôi chiến lược kiểu "Siêu trận Cannae" khổng lồ rộng 1.500 km!',
      'Đòn bất ngờ địa hình không tưởng: **Tập đoàn quân Xe tăng Cận vệ số 6** băng thẳng qua sa mạc Gobi và vượt dãy núi **Đại Hưng An Lĩnh** (nơi Bộ tham mưu Nhật tin rằng xe tăng tuyệt đối không thể đi qua!), được tiếp xăng dầu trực tiếp bằng hàng trăm máy bay vận tải Li-2!',
      'Các phân đội **đổ bộ đường không** nhảy thẳng xuống sân bay Trường Xuân, Thẩm Dương, Cáp Nhĩ Tân, Lữ Thuận tước vũ khí các sở chỉ huy Nhật và bắt sống cựu hoàng Phổ Nghi đang chuẩn bị bay trốn sang Tokyo (19/08/1945)',
    ],
    causes: 'Thực hiện đúng cam kết của Liên Xô với Đồng minh tại Hội nghị Yalta (02/1945): tham chiến chống Phát xít Nhật đúng 3 tháng sau ngày Đức Quốc xã đầu hàng ở châu Âu (09/05 → 09/08/1945).',
    phases: [
      {
        phaseTitle: '00h10 Đêm 09/08/1945: Ba Phương Điện Quân Đột Kích Trong Mưa Bão & Xe Tăng Vượt Đại Hưng An Lĩnh',
        period: '09 – 12/08/1945',
        description: 'Giữa đêm mưa bão không dùng pháo bắn chuẩn bị để giữ bí mật, Phương diện quân Забайкал (Malinovsky) từ Mông Cổ băng qua sa mạc và dãy Đại Hưng An Lĩnh, trong khi Phương diện quân Viễn Đông 1 (Meretskov) chọc thủng các cụm cứ điểm bê tông biên giới Đông Mãn Châu.'
      },
      {
        phaseTitle: 'Khép Vòng Vây Đồng Bằng Trung Tâm Mãn Châu & Nhật Hoàng Tuyên Bố Đầu Hàng (13 – 15/08/1945)',
        period: '13 – 15/08/1945',
        description: 'Khi các mũi thiết giáp Liên Xô đã cắt đứt mọi đường rút về bán đảo Liêu Đông – Triều Tiên, trưa 15/08/1945 Nhật hoàng Hirohito đọc chiếu chỉ đầu hàng Đồng minh (và ngày 16/08 Tổng tư lệnh Yamada mới ra lệnh cho Đạo quân Quan Đông ngừng kháng cự).'
      },
      {
        phaseTitle: 'Lính Dù Chiếm Thẩm Dương – Lữ Thuận, Bắt Sống Phổ Nghi & Giải Phóng Bắc Triều Tiên (16 – 25/08/1945)',
        period: '16 – 25/08/1945',
        description: 'Lính dù Hồng quân đổ bộ xuống Thẩm Dương bắt sống Phổ Nghi, tiến chiếm quân cảng Lữ Thuận – Đại Liên, giải phóng miền Bắc Triều Tiên tới vĩ tuyến 38, thu hồi Nam Sakhalin và quần đảo Kuril.'
      }
    ],
    outcome: 'Chiến thắng thần tốc vang dội của Hồng quân Liên Xô và Quân đội Mông Cổ; Đạo quân Quan Đông bị tiêu diệt và giải giáp hoàn toàn, Chiến tranh Thế giới thứ hai chính thức kết thúc ngày 02/09/1945.',
    historicalImpact: 'Sự tan rã tức thì của quân đội Nhật tại châu Á giữa tháng 8/1945 tạo điều kiện khách quan thuận lợi để nhân dân Việt Nam dưới sự lãnh đạo của Chủ tịch Hồ Chí Minh và Việt Minh làm nên thắng lợi Cách mạng Tháng Tám (19/08 – 02/09/1945), đồng thời định hình cục diện Đông Bắc Á thời hậu chiến.',
    keyBattles: [
      {
        name: 'Cuộc Vượt Dãy Đại Hưng An Lĩnh Của Tập Đoàn Quân Xe Tăng Cận Vệ 6',
        date: '09 – 14/08/1945',
        lat: 46.08,
        lng: 122.05,
        combatants: 'Tập đoàn quân Xe tăng Cận vệ 6 Liên Xô (Thượng tướng Kravchenko) vs Tuyến phòng ngự Tây Mãn Châu',
        casualties: 'Tiến sâu 450 km chỉ trong 5 ngày, làm tê liệt hoàn toàn hệ thống phòng ngự chiến lược của Đạo quân Quan Đông',
        summary: 'Một trong những cuộc hành quân cơ giới vượt địa hình hiểm trở nhanh nhất lịch sử thế giới.'
      },
      {
        name: 'Trận Đột Phá Khu Cố Thủ Mẫu Đơn Giang (Đông Mãn Châu)',
        date: '12 – 16/08/1945',
        lat: 44.586,
        lng: 129.599,
        combatants: 'Phương diện quân Viễn Đông 1 Liên Xô (Nguyên soái Meretskov) vs Tập đoàn quân số 5 Nhật Bản',
        casualties: 'Nhật mất >25.000 thương vong trong trận giao chiến ác liệt nhất chiến dịch',
        summary: 'Đập vỡ cụm công sự bê tông mạnh nhất của Nhật ở hướng Đông.'
      },
      {
        name: 'Đổ Bộ Đường Không Thẩm Dương – Trường Xuân & Đổ Bộ Hải Quân Cảng Seishin (Chongjin)',
        date: '13 – 19/08/1945',
        lat: 41.805,
        lng: 123.431,
        combatants: 'Lính dù & Hải quân Đánh bộ Hạm đội Thái Bình Dương Liên Xô vs Sở chỉ huy Đạo quân Quan Đông',
        casualties: 'Bắt sống Hoàng đế Mãn Châu Quốc Phổ Nghi và tiếp nhận sự đầu hàng của Bộ Tư lệnh Đại tướng Yamada',
        summary: 'Đòn điểm huyệt kết thúc hoàn toàn chế độ bù nhìn Mãn Châu Quốc.'
      }
    ],
    mapConfig: {
      center: [45.0, 125.0],
      zoom: 5,
      theaters: [
        {
          name: 'Mông Cổ – Забайкал & Vùng Viễn Đông Liên Xô (3 Gọng Kìm Bao Vây)',
          lat: 47.9,
          lng: 116.5,
          radiusKm: 260,
          side: 'A',
          description: 'Tuyến xuất phát hình móng ngựa bao quanh Mãn Châu từ ba phía Tây, Bắc và Đông.'
        },
        {
          name: 'Trung tâm Đồng bằng Mãn Châu: Trường Xuân – Thẩm Dương – Cáp Nhĩ Tân',
          lat: 43.88,
          lng: 125.32,
          radiusKm: 250,
          side: 'B',
          description: 'Đại bản doanh Đạo quân Quan Đông Nhật Bản và kinh đô Mãn Châu Quốc.'
        },
        {
          name: 'Dãy Đại Hưng An Lĩnh, Mẫu Đơn Giang & Bắc Bán đảo Triều Tiên',
          lat: 44.58,
          lng: 129.6,
          radiusKm: 220,
          side: 'contested',
          description: 'Các hướng đột phá chiến dịch mở toang đường ra Hoàng Hải và Biển Nhật Bản.'
        }
      ],
      movements: [
        {
          label: '09–19/08/1945: Cánh Tây (Malinovsky) từ Mông Cổ vượt sa mạc & Đại Hưng An Lĩnh lao thẳng xuống Thẩm Dương – Lữ Thuận',
          from: [47.7, 114.5],
          waypoints: [[46.08, 122.05], [41.81, 123.43]],
          to: [38.81, 121.26],
          side: 'A',
          year: '08/1945'
        },
        {
          label: '09–19/08/1945: Cánh Đông (Meretskov) từ Vladivostok phá vỡ Mẫu Đơn Giang hợp điểm tại Cáp Nhĩ Tân – Trường Xuân',
          from: [43.8, 131.95],
          waypoints: [[44.59, 129.6]],
          to: [43.88, 125.32],
          side: 'A',
          year: '08/1945'
        }
      ]
    }
  },

  // =========================================================================
  // 32. CÁC CUỘC CHIẾN TRANH NAM TƯ (BALKAN 1991 – 1999)
  // =========================================================================
  {
    id: 'yugoslav-wars-1991',
    name: 'Các Cuộc Chiến Tranh Nam Tư (Vây Hãm Sarajevo, Croatia – Bosnia & Chiến Tranh Kosovo, 1991 – 1999)',
    englishName: 'Yugoslav Wars (1991–1999)',
    eraId: 'twentieth-century',
    scale: 'major',
    region: 'Bán đảo Balkan (Slovenia, Croatia, Bosnia & Herzegovina, Serbia, Kosovo)',
    startYear: 1991,
    endYear: 1999,
    dateDisplay: '27/06/1991 – 10/06/1999 (Hòa ước Bosnia Dayton 12/1995 & Kosovo 06/1999)',
    durationDisplay: '8 năm chuỗi xung đột sắc tộc đẫm máu nhất tại châu Âu kể từ sau Thế chiến II',
    durationDays: 2905,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Các Nước Cộng Hòa Tách Ra Độc Lập (Croatia, Bosnia & Herzegovina, Slovenia), KLA & Khối NATO (1995 & 1999)',
        badge: 'Croatia • Bosnia • NATO',
        commanders: ['Tổng thống Croatia Franjo Tuđman & Tướng Ante Gotovina', 'Tổng thống Bosnia Alija Izetbegović', 'Tư lệnh Tối cao NATO Tướng Wesley Clark (1999)'],
        troopStrength: '~200.000 quân Croatia, ~150.000–200.000 quân Bosnia (ARBiH), ~20.000 KLA & >1.000 máy bay chiến đấu NATO (Chiến dịch Deliberate Force 1995 & Allied Force 1999)',
        casualties: '~50.000 – 55.000 binh sĩ Bosnia, Croatia & KLA tử trận',
        equipmentLosses: '1 máy bay tàng hình **F-117 Nighthawk của Mỹ lần đầu tiên trong lịch sử bị tên lửa phòng không S-125 Nam Tư bắn rơi** ngày 27/03/1999!',
      },
      sideB: {
        name: 'Cộng Hòa Liên Bang Nam Tư (Serbia – Montenegro) & Lực Lượng Vũ Trang Người Serb Tại Bosnia (VRS) – Krajina',
        badge: 'Liên bang Nam Tư & Lực lượng Serb',
        commanders: ['Tổng thống Slobodan Milošević', 'Tướng Ratko Mladić (Tư lệnh VRS tại Bosnia)', 'Đại tá Phòng không Zoltán Dani (bắn hạ F-117 tàng hình)'],
        troopStrength: '~140.000–200.000 Quân đội Nhân dân Nam Tư (JNA / VJ) + ~80.000 quân VRS tại Bosnia & ~40.000 quân Krajina',
        casualties: '~30.000 – 35.000 binh sĩ tử trận',
        equipmentLosses: 'Mất vùng Krajina trong Chiến dịch Storm (08/1995) và phải rút quân khỏi Kosovo sau 78 ngày đêm không kích của NATO (06/1999)',
      },
    },
    stats: {
      totalTroopsMobilized: '~700.000+ quân các phe trên bán đảo Balkan',
      troopsNumeric: 720000,
      totalDeathsEstimate: '~130.000 – 140.000 người thiệt mạng (riêng Chiến tranh Bosnia 1992–1995 chiếm ~100.000 người)',
      deathsNumeric: 138000,
      civilianToll: '**~4.000.000 người phải tị nạn ly hương**, cuộc vây hãm thủ đô Sarajevo dài nhất lịch sử chiến tranh hiện đại (**1.425 ngày!**) và thảm sát Srebrenica (07/1995 — >8.000 người Hồi giáo Bosniak bị sát hại)',
      materialAndEconomicCost: 'Làm tan rã hoàn toàn Liên bang Nam Tư thành 6–7 quốc gia/vùng lãnh thổ và dẫn tới việc Liên Hợp Quốc thành lập Tòa án Hình sự Quốc tế về Nam Tư cũ (ICTY) tại La Haye',
      dailyDeathRateEstimate: 'Cuộc vây hãm Sarajevo (04/1992 – 02/1996): thành phố đăng cai Thế vận hội Mùa đông 1984 chịu trung bình 329 quả đạn pháo mỗi ngày suốt gần 4 năm!',
    },
    weaponsAndTactics: [
      'Đối lập giữa chiến tranh bao vây pháo kích đô thị – bắn tỉa ("Đại lộ Bắn tỉa" ở Sarajevo, trận hủy diệt Vukovar 1991) với chiến tranh cơ động hợp đồng binh chủng **Chiến dịch Bão Táp (Operation Storm, 08/1995)** của Quân đội Croatia chỉ trong 84 giờ',
      '**Chiến dịch Không kích Kosovo 78 ngày của NATO (03–06/1999)**: lần đầu tiên một cuộc chiến được quyết định chủ yếu bằng không quân vũ khí dẫn đường chính xác mà không đưa bộ binh tấn công trên bộ, đồng thời ghi dấu kỳ tích Trung đoàn tên lửa 250 Nam Tư dùng radar sóng mét cải tiến bắn rơi máy bay tàng hình **F-117A Nighthawk**!',
    ],
    causes: 'Sự sụp đổ của mô hình liên bang đa sắc tộc Nam Tư sau thời hậu Tito và Chiến tranh Lạnh, kết hợp với chủ nghĩa dân tộc cực đoan tranh chấp biên giới giữa các cộng đồng người Serb, Croat, Bosniak và người Albania tại Kosovo.',
    phases: [
      {
        phaseTitle: 'Slovenia, Croatia Tuyên Bố Độc Lập & Trận Chiến Đô Thị Vukovar – Dubrovnik (1991)',
        period: '06 – 12/1991',
        description: 'Tháng 6/1991 Slovenia và Croatia tuyên bố độc lập. Sau cuộc chiến 10 ngày ở Slovenia, giao tranh bùng nổ dữ dội tại Croatia với cuộc vây hãm 87 ngày san phẳng thành phố bên sông Danube là Vukovar ("Stalingrad của Croatia").'
      },
      {
        phaseTitle: 'Chiến Tranh Bosnia: Vây Hãm Sarajevo 1.425 Ngày, Chiến Dịch Storm & Hiệp Định Dayton (1992 – 1995)',
        period: '04/1992 – 12/1995',
        description: 'Bosnia rơi vào cuộc chiến ba bên đẫm máu với cuộc vây hãm Sarajevo kéo dài gần 4 năm. Mùa hè 1995, sau thảm kịch Srebrenica, Croatia mở Chiến dịch Storm thu hồi Krajina kết hợp không kích của NATO, buộc các bên ký **Hiệp định Hòa bình Dayton (11–12/1995)** chấm dứt chiến sự tại Bosnia.'
      },
      {
        phaseTitle: 'Chiến Tranh Kosovo & 78 Ngày Không Kích Của NATO (1998 – 06/1999)',
        period: '02/1998 – 10/06/1999',
        description: 'Xung đột giữa quân đội Nam Tư và Quân giải phóng Kosovo (KLA) dẫn tới chiến dịch không kích Allied Force 78 ngày của NATO vào Belgrade và hạ tầng Nam Tư (03–06/1999), kết thúc bằng Nghị quyết 1244 LHQ đưa lực lượng gìn giữ hòa bình quốc tế KFOR vào Kosovo.'
      }
    ],
    outcome: 'Liên bang Nam Tư tan rã hoàn toàn thành các quốc gia độc lập (Slovenia, Croatia, Bosnia & Herzegovina, Bắc Macedonia, sau đó Montenegro tách năm 2006 và Kosovo tuyên bố độc lập năm 2008).',
    historicalImpact: 'Định hình lại toàn bộ bản đồ Đông Nam Âu hậu Chiến tranh Lạnh, thúc đẩy sự ra đời của luật hình sự quốc tế hiện đại (ICTY / ICC) và đánh dấu lần đầu tiên NATO tiến hành chiến dịch quân sự tấn công ngoài lãnh thổ phòng thủ thành viên.',
    keyBattles: [
      {
        name: 'Trận Vây Hãm Đô Thị Vukovar (Đông Croatia)',
        date: '25/08 – 18/11/1991 (87 ngày)',
        lat: 45.351,
        lng: 19.002,
        combatants: '1.800 vệ binh Croatia vs ~36.000 quân cơ giới & pháo binh JNA Nam Tư',
        casualties: '>3.000 quân nhân và dân thường thiệt mạng, toàn bộ thành phố bị pháo kích hủy diệt',
        summary: 'Trận chiến đô thị khốc liệt nhất châu Âu kể từ năm 1945.'
      },
      {
        name: 'Cuộc Vây Hãm Thủ Đô Sarajevo (1.425 Ngày Đêm)',
        date: '05/04/1992 – 29/02/1996',
        lat: 43.856,
        lng: 18.413,
        combatants: 'Quân đoàn 1 Bosnia & Cư dân Sarajevo (tiếp tế qua Đường hầm Hy vọng dưới sân bay) vs Quân đoàn Sarajevo-Romanija VRS',
        casualties: '13.952 người thiệt mạng (gồm 5.434 dân thường)',
        summary: 'Cuộc vây hãm một thủ đô lâu nhất trong lịch sử chiến tranh hiện đại.'
      },
      {
        name: 'Chiến Dịch Bão Táp (Operation Storm — Croatia) & Không Kích Kosovo (1999)',
        date: '04–07/08/1995 & 24/03–10/06/1999',
        lat: 44.04,
        lng: 16.2,
        combatants: '130.000 quân Croatia (1995) & Không quân NATO (1999) vs Lực lượng Krajina & Quân đội Liên bang Nam Tư',
        casualties: 'Croatia thu hồi 10.400 km² chỉ trong 84 giờ năm 1995; đêm 27/03/1999 phòng không Nam Tư bắn hạ F-117A tại Buđanovci',
        summary: 'Hai chiến dịch khép lại xung đột vũ trang ở Tây Balkan và Kosovo.'
      }
    ],
    mapConfig: {
      center: [44.0, 18.8],
      zoom: 6,
      theaters: [
        {
          name: 'Croatia & Bosnia-Herzegovina (Zagreb – Krajina – Sarajevo)',
          lat: 44.3,
          lng: 17.2,
          radiusKm: 150,
          side: 'A',
          description: 'Chiến trường chính giai đoạn 1991–1995 từ Vukovar, Sarajevo tới Chiến dịch Storm.'
        },
        {
          name: 'Serbia (Thủ đô Belgrade) & Đông Nam Tư',
          lat: 44.81,
          lng: 20.46,
          radiusKm: 135,
          side: 'B',
          description: 'Trung tâm quyền lực của Liên bang Nam Tư dưới thời Slobodan Milošević.'
        },
        {
          name: 'Mặt trận Kosovo (Pristina) — Chiến sự 1998–1999',
          lat: 42.66,
          lng: 21.16,
          radiusKm: 95,
          side: 'contested',
          description: 'Tâm điểm xung đột cuối thập niên 1990 và chiến dịch không kích 78 ngày của NATO.'
        }
      ],
      movements: [
        {
          label: '08/1995: Quân đội Croatia mở Chiến dịch Storm từ Zagreb – Split tiến công đa hướng thu hồi vùng Krajina (Knin) trong 84 giờ',
          from: [45.81, 15.98],
          waypoints: [[44.8, 15.6]],
          to: [44.04, 16.2],
          side: 'A',
          year: '08/1995'
        },
        {
          label: '03–06/1999: Không quân NATO từ các căn cứ ở Ý (Aviano) vượt biển Adriatic không kích các mục tiêu tại Belgrade & Kosovo',
          from: [46.03, 12.6],
          waypoints: [[43.5, 16.5]],
          to: [44.81, 20.46],
          side: 'A',
          year: '1999'
        }
      ]
    }
  },

  // =========================================================================
  // 33. ĐẠI HẢI CHIẾN HẠM ĐỘI BẤT KHẢ CHIẾN BẠI TÂY BAN NHA (1588)
  // =========================================================================
  {
    id: 'spanish-armada-1588',
    name: 'Đại Hải Chiến Eo Biển Manche & Sự Thất Bại Của Hạm Đội Bất Khả Chiến Bại Tây Ban Nha (1588)',
    englishName: 'Defeat of the Spanish Armada (1588)',
    eraId: 'early-modern',
    scale: 'major',
    region: 'Eo biển Manche (Anh – Pháp), Biển Bắc & Hải trình vòng quanh Scotland – Ireland',
    startYear: 1588,
    endYear: 1588,
    dateDisplay: '29/07 – 08/08/1588 (Hải trình tan vỡ kéo dài tới 09/1588)',
    durationDisplay: '2 tháng chiến dịch hải quân bước ngoặt định đoạt bá quyền đại dương',
    durationDays: 65,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Vương Quốc Anh (Thời Nữ Hoàng Elizabeth I) & Hải Quân Cộng Hòa Hà Lan',
        badge: 'Vương quốc Anh (Elizabeth I – Drake) & Hà Lan',
        commanders: ['Nữ hoàng Elizabeth I (Diễn văn Tilbury)', 'Đô đốc Huân tước Charles Howard xứ Effingham', 'Phó Đô đốc Sir Francis Drake', 'John Hawkins & Đô đốc Hà Lan Justinus van Nassau'],
        troopStrength: '**197 tàu chiến và tàu vũ trang Anh** (cơ động nhanh, đại bác tầm xa) + **~90 tàu nông đáy Flyboat Hà Lan** phong tỏa cảng Dunkirk',
        casualties: '~50–100 thủy thủ tử trận trực tiếp trong chiến đấu (& ~6.000–8.000 người chết vì bệnh sốt phát ban trên tàu sau trận đánh)',
        equipmentLosses: 'Không mất một chiến hạm nào (chỉ hy sinh 8 tàu hỏa công không người lái tại Calais!)',
      },
      sideB: {
        name: 'Đế Quốc Tây Ban Nha Habsburg ("Đại Hạm Đội Vô Địch" — Grande y Felicísima Armada)',
        badge: 'Hạm đội Tây Ban Nha (Felipe II)',
        commanders: ['Quốc vương Felipe II', 'Đô đốc Công tước xứ Medina Sidonia', 'Thống chế Alexander Farnese (Công tước xứ Parma — 30.000 quân chờ ở Flanders)'],
        troopStrength: '**130 đại chiến hạm** chở 8.000 thủy thủ, 18.000 bộ binh Tercio, 2.431 khẩu đại bác (+ 30.000 tinh binh Flanders chờ ghép bến đổ bộ lên Anh)',
        casualties: '**~15.000 – 20.000 thủy thủ và binh lính thiệt mạng** trong hải chiến Gravelines và bão tố vòng quanh ghềnh đá Scotland – Ireland!',
        equipmentLosses: '**63 trên tổng số 130 chiến hạm bị đánh chìm, đốt cháy hoặc đắm tan xác** (chỉ nửa số tàu tả tơi lết về được Tây Ban Nha)',
      },
    },
    stats: {
      totalTroopsMobilized: '~75.000 thủy binh và lục quân hai bên cùng >410 tàu chiến',
      troopsNumeric: 75000,
      totalDeathsEstimate: '~22.000 – 28.000 thủy thủ và binh lính',
      deathsNumeric: 25000,
      civilianToll: 'Bảo toàn Vương quốc Anh khỏi cuộc đổ bộ của 30.000 quân Tercio Tây Ban Nha',
      materialAndEconomicCost: 'Làm suy sụp uy thế hải quân vô địch của Tây Ban Nha và mở đường cho Hải quân Hoàng gia Anh cùng Hà Lan vươn lên thống trị các đại dương thế giới từ thế kỷ 17',
      dailyDeathRateEstimate: 'Đêm tàu lửa Calais & Hải chiến Gravelines (07–08/08/1588): phá vỡ hoàn toàn đội hình bán nguyệt khổng lồ của Armada chỉ trong 24 giờ',
    },
    weaponsAndTactics: [
      '**Bước ngoặt Hải chiến Đại bác Tầm xa**: Tây Ban Nha giữ lối đánh cổ điển áp sát móc câu cho bộ binh Tercio nhảy sang cận chiến; ngược lại Hải quân Anh dùng thiết kế thân tàu thon thấp **"Race-built Galleons"** của John Hawkins lướt nhanh đầu gió và nã đại bác Culverin tầm xa xuyên thủng vỏ tàu Tây Ban Nha mà không cho đối phương áp sát!',
      '**Đòn Tàu Hỏa Công ("Hellburners") nửa đêm 07/08/1588 tại Calais**: Francis Drake thả 8 tàu chứa đầy hắc ín, lưu huỳnh cháy rực theo thủy triều lao thẳng vào nơi Armada neo đậu, khiến các chiến hạm Tây Ban Nha hoảng loạn chặt đứt dây neo va vào nhau mất hết đội hình bán nguyệt!',
      'Hải đội tàu đáy bằng Hà Lan phong tỏa toàn bộ cửa lạch nông Dunkirk – Nieuwpoort khiến 30.000 quân của Công tước Parma không thể nào chèo xà lan ra hội quân với Armada',
    ],
    causes: 'Vua Tây Ban Nha Felipe II quyết tâm lật đổ Nữ hoàng Kháng Cách Anh Elizabeth I vì Anh hậu thuẫn cuộc khởi nghĩa độc lập Hà Lan, cho các thuyền trưởng như Francis Drake cướp tàu bạc Tây Ban Nha và xử tử Nữ vương Công giáo Mary xứ Scotland (1587).',
    phases: [
      {
        phaseTitle: 'Đội Hình Bán Nguyệt Tiến Vào Eo Biển Manche (29/07 – 06/08/1588)',
        period: '29/07 – 06/08/1588',
        description: 'Hạm đội 130 tàu Tây Ban Nha xếp đội hình trăng lưỡi liềm phòng thủ chặt chẽ tiến qua Plymouth, Portland và Đảo Wight trước các đợt bắn tỉa tầm xa của Francis Drake, tới thả neo chờ quân Công tước Parma ở ngoài khơi Calais.'
      },
      {
        phaseTitle: 'Đêm Tàu Lửa Calais, Đại Hải Chiến Gravelines & Diễn Văn Tilbury (07 – 09/08/1588)',
        period: '07 – 09/08/1588',
        description: 'Đêm 07/08, 8 tàu lửa Anh phá tan khu neo đậu Calais. Ngày 08/08 tại vùng biển Gravelines, hạm đội Anh áp sát tới cự ly 100m nã pháo dồn dập suốt 9 tiếng đánh hỏng nặng hạm đội Tây Ban Nha. Hôm sau tại doanh trại Tilbury, Nữ hoàng Elizabeth I mặc giáp bạc đọc bài diễn văn bất hủ: *"Ta có thân xác yếu mềm của một phụ nữ, nhưng mang trái tim và khí phách của một bậc Quốc vương nước Anh!"*'
      },
      {
        phaseTitle: 'Cơn Gió Phương Bắc & Hành Trình Tử Thần Vòng Quanh Scotland – Ireland (08 – 09/1588)',
        period: '10/08 – 09/1588',
        description: 'Bị gió Tây Nam đẩy ngược lên Biển Bắc không còn mỏ neo dự phòng, Medina Sidonia buộc phải dẫn hạm đội đi vòng qua cực Bắc Scotland và bờ Tây bão tố của Ireland; hàng chục đại chiến hạm không mỏ neo bị bão Đại Tây Dương quật tan xác vào vách đá Ireland.'
      }
    ],
    outcome: 'Chiến thắng vang dội của Vương quốc Anh và Cộng hòa Hà Lan; kế hoạch đổ bộ chinh phục nước Anh của Vua Felipe II thất bại hoàn toàn.',
    historicalImpact: 'Khẳng định sự chuyển dịch quyền lực hàng hải thế giới từ Nam Âu Địa Trung Hải sang Bắc Âu Đại Tây Dương (Anh & Hà Lan) và khai sinh kỷ nguyên hải chiến pháo hạm cơ động hiện đại.',
    keyBattles: [
      {
        name: 'Chuỗi Giao Chiến Dọc Eo Biển Manche (Plymouth – Portland – Đảo Wight)',
        date: '31/07 – 04/08/1588',
        lat: 50.5,
        lng: -1.3,
        combatants: 'Hạm đội Hoàng gia Anh (Howard, Drake, Hawkins) vs Đội hình bán nguyệt Hạm đội Tây Ban Nha',
        casualties: 'Anh bắt giữ 2 chiến hạm lớn Rosario và San Salvador bị hư hại',
        summary: 'Cuộc đấu trí tốc độ gió và tầm bắn đại bác dọc suốt chiều dài eo biển Manche.'
      },
      {
        name: 'Đòn Tàu Lửa Calais & Đại Hải Chiến Gravelines',
        date: '07 – 08/08/1588',
        lat: 51.018,
        lng: 2.112,
        combatants: '140+ tàu chiến Anh & tàu phong tỏa Hà Lan vs 120+ chiến hạm Armada Tây Ban Nha (Medina Sidonia)',
        casualties: '5 chiến hạm lớn Tây Ban Nha chìm/mắc cạn, >1.000 thủy thủ tử trận ngay tại trận, hầu hết tàu còn lại thủng lỗ chỗ và mất mỏ neo',
        summary: 'Trận hải chiến quyết định đập vỡ giấc mộng đổ bộ lên đảo Anh.'
      },
      {
        name: 'Thảm Họa Bão Đại Tây Dương Dọc Bờ Đá Tây Ireland',
        date: 'Tháng 9 năm 1588',
        lat: 54.43,
        lng: -8.52,
        combatants: 'Hạm đội Tây Ban Nha rút lui không mỏ neo vs Bão biển Bắc Đại Tây Dương ("Gió Thần Kháng Cách")',
        casualties: '>24 đại chiến hạm đắm tan xác dọc bờ biển Sligo – Clare – Donegal cùng hơn 6.000 người thiệt mạng',
        summary: 'Bi kịch hàng hải khép lại số phận của Đại Hạm đội Bất khả chiến bại.'
      }
    ],
    mapConfig: {
      center: [53.2, -3.5],
      zoom: 5,
      theaters: [
        {
          name: 'Eo biển Manche: Plymouth – Đảo Wight – Dover & Cảng Tilbury (Anh)',
          lat: 50.7,
          lng: -1.2,
          radiusKm: 160,
          side: 'A',
          description: 'Vùng biển phòng thủ chủ lực của Hải quân Nữ hoàng Elizabeth I và Francis Drake.'
        },
        {
          name: 'Vùng biển Calais – Gravelines – Dunkirk (Flanders)',
          lat: 51.02,
          lng: 2.11,
          radiusKm: 95,
          side: 'contested',
          description: 'Điểm hẹn đổ bộ bất thành của Tây Ban Nha và chiến địa quyết định ngày 08/08/1588.'
        },
        {
          name: 'Hải trình Bão tố Bắc Scotland & Bờ Tây Ireland',
          lat: 55.2,
          lng: -8.2,
          radiusKm: 200,
          side: 'B',
          description: 'Tuyến rút lui tử thần cướp đi hàng chục đại chiến hạm không mỏ neo của Armada.'
        }
      ],
      movements: [
        {
          label: '07–08/1588: Hạm đội Armada từ A Coruña (Tây Ban Nha) vượt vịnh Biscay tiến dọc eo biển Manche tới Calais – Gravelines',
          from: [43.36, -8.41],
          waypoints: [[48.5, -5.5], [50.2, -3.8], [50.6, -1.2]],
          to: [51.02, 2.11],
          side: 'B',
          year: '07–08/1588'
        },
        {
          label: '08–09/1588: Sau thất bại ở Gravelines, Armada bị đẩy lên Biển Bắc, đi vòng qua đỉnh Scotland và đắm hàng loạt dọc bờ Tây Ireland',
          from: [51.02, 2.11],
          waypoints: [[56.5, 1.5], [59.5, -2.5], [58.5, -7.5], [54.43, -9.5]],
          to: [43.46, -3.8],
          side: 'B',
          year: '08–09/1588'
        }
      ]
    }
  },
];


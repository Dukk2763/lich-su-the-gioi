import { WarRecord } from '../../types/history';

export const EXTRA_HISTORICAL_CAMPAIGNS: WarRecord[] = [
  {
    id: 'wu-yue-spring-autumn',
    name: 'Chiến Tranh Xuân Thu: Ngô – Sở – Việt Tranh Bá & Trận Bá Cử',
    englishName: 'Wu–Chu & Wu–Yue Wars (Spring and Autumn Period)',
    eraId: 'classical',
    scale: 'regional',
    region: 'Lưu vực Hạ lưu & Trung lưu Trường Giang (Giang Tô – Chiết Giang – Hồ Bắc)',
    startYear: -506,
    endYear: -473,
    dateDisplay: '506 – 473 TCN',
    durationDisplay: '33 năm tranh bá khốc liệt cuối thời Xuân Thu',
    durationDays: 12045,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Vương Quốc Ngô (Kinh đô Cô Tô / Tô Châu)',
        badge: 'Quân Ngô (Tôn Vũ – Hạp Lư)',
        commanders: [
          'Ngô Vương Hạp Lư',
          'Binh Thánh Tôn Vũ (Tôn Tử)',
          'Tướng quốc Ngũ Tử Tư (Ngũ Viên)',
          'Ngô Vương Phù Sai',
          'Thái tể Bá Hi',
        ],
        troopStrength: '30.000 tinh binh đánh Sở năm 506 TCN; đỉnh cao thời Phù Sai >100.000 bộ binh – thủy quân và kiếm đồng Ngô – Việt',
        casualties: '~50.000+ quân tử trận (Ngô Vương Hạp Lư tử thương ở Tuy Lý 496 TCN; Ngô Vương Phù Sai tự sát năm 473 TCN)',
        equipmentLosses: 'Kinh đô Cô Tô thất thủ năm 473 TCN, toàn bộ quốc thống nước Ngô bị sáp nhập vào nước Việt',
      },
      sideB: {
        name: 'Vương Quốc Sở (506 TCN) & Vương Quốc Việt (Kinh đô Cối Kê / Thiệu Hưng)',
        badge: 'Quân Việt (Câu Tiễn) & Sở',
        commanders: [
          'Việt Vương Câu Tiễn',
          'Thượng tướng quân Phạm Lãi (Đào Chu Công)',
          'Đại phu Văn Chủng',
          'Sở Chiêu Vương',
          'Đại phu Thân Bao Tư',
        ],
        troopStrength: '~200.000 quân Sở trận Bá Cử; nước Việt từ 5.000 tàn binh ở Cối Kê phục hồi lên ~50.000 quân tinh nhuệ ("6.000 quân tử")',
        casualties: '~80.000 – 100.000 quân Sở và Việt qua 3 thập kỷ giao tranh',
        equipmentLosses: 'Kinh đô Sính của Sở bị chiếm năm 506 TCN trước khi phục quốc; Việt từng bị vây khốn trên núi Cối Kê năm 494 TCN',
      },
    },
    stats: {
      totalTroopsMobilized: '~350.000 – 400.000 binh sĩ Ngô – Sở – Việt',
      troopsNumeric: 380000,
      totalDeathsEstimate: '~130.000 – 160.000 quân nhân và dân thường',
      deathsNumeric: 145000,
      civilianToll: 'Cư dân kinh thành Sính (506 TCN) và Cô Tô (475–473 TCN) chịu cảnh vây thành kéo dài gần 3 năm',
      materialAndEconomicCost: 'Thúc đẩy đỉnh cao kỹ thuật đúc hợp kim đồng thiếc không gỉ (Kiếm Việt Vương Câu Tiễn 2.500 năm vẫn sắc bén!) và đào kênh Hàn Câu (tiền thân Đại Vận Hà)',
      dailyDeathRateEstimate: 'Trận Bá Cử & 5 trận truy kích (506 TCN): 3 vạn quân Ngô đánh tan 20 vạn quân Sở chỉ trong 11 ngày',
    },
    weaponsAndTactics: [
      'Ra đời và kiểm nghiệm thực chiến bộ sách quân sự vĩ đại nhất nhân loại: **Tôn Tử Binh Pháp (13 thiên)** của Tôn Vũ ("Binh quý thần tốc", "Công kỳ vô bị, xuất kỳ bất ý")',
      'Thủy quân sông hồ kết hợp bộ binh kiếm đồng cao cấp (Kiếm Ngô Vương Phù Sai & Kiếm Việt Vương Câu Tiễn mạ hợp kim crôm chống oxy hóa)',
      'Chiến lược phục quốc tổng lực "Nằm gai nếm mật" (Ngọa tân thường đảm) suốt 20 năm của Việt Vương Câu Tiễn – Phạm Lãi – Văn Chủng',
    ],
    causes: 'Cạnh tranh bá quyền vùng Giang – Hoài cuối thời Xuân Thu, mối thù gia tộc của Ngũ Tử Tư với triều đình nước Sở và cuộc quyết đấu sinh tử một mất một còn giữa hai nước láng giềng Ngô – Việt.',
    phases: [
      {
        phaseTitle: 'Kỳ tích Trận Bá Cử — 3 Vạn Quân Ngô Hạ Kinh Đô Nước Sở (506 TCN)',
        period: '506 – 505 TCN',
        description: 'Tôn Vũ và Ngũ Tử Tư dẫn 3 vạn quân Ngô đi vòng đường thủy sông Hoài đổ bộ bất ngờ, 5 trận toàn thắng đánh tan 20 vạn quân Sở tại Bá Cử và tiến chiếm kinh đô Sính (trước khi Thân Bao Tư khóc 7 ngày ở sân Tần xin viện binh cứu Sở).'
      },
      {
        phaseTitle: 'Tuy Lý – Phù Tiêu: Hạp Lư Tử Thương & Câu Tiễn Bị Vây Núi Cối Kê (496 – 494 TCN)',
        period: '496 – 494 TCN',
        description: 'Câu Tiễn dùng cảm tử quân đánh lạc hướng tại Tuy Lý làm Ngô Vương Hạp Lư trúng thương qua đời (496 TCN). Phù Sai nối ngôi báo thù, đại phá quân Việt ở Phù Tiêu (494 TCN) ép Câu Tiễn rút lên núi Cối Kê xin hàng, không nghe lời Ngũ Tử Tư can gián.'
      },
      {
        phaseTitle: 'Nằm Gai Nếm Mật & Tiêu Diệt Nước Ngô (482 – 473 TCN)',
        period: '482 – 473 TCN',
        description: 'Nhân lúc Phù Sai đem đại quân lên phương Bắc hội chư hầu tại Hoàng Trì (482 TCN), Câu Tiễn và Phạm Lãi bất ngờ tập kích Cô Tô, đánh bại chủ lực Ngô ở sông Lạp Trạch (478 TCN) và vây hạ Cô Tô năm 473 TCN, đưa Việt lên ngôi Bá chủ cuối cùng thời Xuân Thu.'
      }
    ],
    outcome: 'Vương quốc Việt tiêu diệt hoàn toàn Vương quốc Ngô (473 TCN); Việt Vương Câu Tiễn hội chư hầu tại Từ Châu được Chu Nguyên Vương sách phong Bá chủ.',
    historicalImpact: 'Khép lại thời đại Xuân Thu bước sang thời Chiến Quốc; để lại di sản bất hủ là bộ Tôn Tử Binh Pháp và điển tích kiên trì phục quốc "Nằm gai nếm mật".',
    keyBattles: [
      {
        name: 'Trận Bá Cử & Chiếm Kinh Đô Sính (Hồ Bắc)',
        date: '11/506 TCN',
        lat: 31.18,
        lng: 115.02,
        combatants: '30.000 quân Ngô (Hạp Lư, Tôn Vũ, Ngũ Tử Tư) vs ~200.000 quân Sở (Nang Ngõa)',
        casualties: '>60.000 quân Sở tử trận và tan rã, kinh đô Sính thất thủ',
        summary: 'Đỉnh cao nghệ thuật cơ động vu hồi thực chiến của Tôn Tử Binh Pháp.'
      },
      {
        name: 'Trận Tuy Lý & Trận Phù Tiêu (Chiết Giang – Thái Hồ)',
        date: '496 & 494 TCN',
        lat: 30.75,
        lng: 120.75,
        combatants: 'Quân Ngô (Hạp Lư / Phù Sai) vs Quân Việt (Câu Tiễn)',
        casualties: 'Hạp Lư tử thương (496 TCN); năm 494 TCN Việt mất toàn bộ thủy quân chỉ còn 5.000 quân giữ Cối Kê',
        summary: 'Hai bước ngoặt đảo chiều liên tiếp mở ra 10 năm nằm gai nếm mật của Câu Tiễn.'
      },
      {
        name: 'Trận Sông Lạp Trạch & Hạ Thành Cô Tô (Tô Châu)',
        date: '478 – 473 TCN',
        lat: 31.3,
        lng: 120.62,
        combatants: '~50.000 quân Việt (Câu Tiễn, Phạm Lãi) vs Chủ lực quân Ngô (Phù Sai)',
        casualties: 'Quân Ngô bị xóa sổ, Ngô Vương Phù Sai tự vẫn tại núi Dương Sơn',
        summary: 'Đòn nghi binh ban đêm vượt sông Lạp Trạch quyết định sự diệt vong của nước Ngô.'
      }
    ],
    mapConfig: {
      center: [30.9, 117.8],
      zoom: 6,
      theaters: [
        {
          name: 'Vương quốc Ngô (Tô Châu – Thái Hồ)',
          lat: 31.3,
          lng: 120.62,
          radiusKm: 130,
          side: 'A',
          description: 'Trung tâm luyện kiếm đồng và thủy quân lớn của Ngô Vương Hạp Lư – Phù Sai.'
        },
        {
          name: 'Vương quốc Việt (Cối Kê / Thiệu Hưng)',
          lat: 30.0,
          lng: 120.58,
          radiusKm: 130,
          side: 'B',
          description: 'Căn cứ phục quốc mười năm sinh tụ, mười năm giáo huấn của Câu Tiễn – Phạm Lãi.'
        },
        {
          name: 'Chiến trường Giang Hán – Kinh đô Sính Nước Sở',
          lat: 30.35,
          lng: 112.2,
          radiusKm: 160,
          side: 'contested',
          description: 'Vùng trung tâm nước Sở bị 3 vạn quân Tôn Vũ – Ngũ Tử Tư chọc thủng năm 506 TCN.'
        }
      ],
      movements: [
        {
          label: '506 TCN: Quân Ngô của Tôn Vũ – Ngũ Tử Tư ngược sông Hoài đột kích Bá Cử & hạ Sính Đô',
          from: [31.3, 120.62],
          waypoints: [[32.4, 119.4], [32.1, 115.8], [31.18, 115.02]],
          to: [30.35, 112.2],
          side: 'A',
          year: '506 TCN'
        },
        {
          label: '482–473 TCN: Việt Vương Câu Tiễn & Phạm Lãi từ Cối Kê bắc tiến vượt sông Lạp Trạch vây hạ Cô Tô',
          from: [30.0, 120.58],
          waypoints: [[30.55, 120.55], [30.95, 120.63]],
          to: [31.3, 120.62],
          side: 'B',
          year: '478–473 TCN'
        }
      ]
    }
  },
  {
    id: 'han-xiongnu-war',
    name: 'Chiến Tranh Tây Hán – Hung Nô & Đại Chiến Mạc Bắc',
    englishName: 'Han–Xiongnu War',
    eraId: 'classical',
    scale: 'major',
    region: 'Đồng bằng Hà Sáo, Hành lang Hà Tây, Sa mạc Gobi (Mạc Bắc) & Thảo nguyên Mông Cổ',
    startYear: -133,
    endYear: 89,
    dateDisplay: '133 TCN – 89 SCN',
    durationDisplay: 'Hơn 2 thế kỷ đối đầu nông nghiệp – du mục lớn nhất thời Cổ đại',
    durationDays: 81030,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Đế Chế Nhà Tây Hán & Đông Hán',
        badge: 'Đại Hán (Vệ Thanh – Hoắc Khứ Bệnh)',
        commanders: [
          'Hán Vũ Đế (Lưu Triệt)',
          'Đại Tướng Quân Vệ Thanh',
          'Phiêu Kỵ Tướng Quân Hoắc Khứ Bệnh',
          'Phi Tướng Quân Lý Quảng',
          'Kỵ Đô Úy Lý Lăng',
          'Xa Kỵ Tướng Quân Đậu Hiến',
        ],
        troopStrength: 'Mỗi chiến dịch lớn huy động 100.000 – 300.000 kỵ binh – bộ binh và tới 500.000 dân phu vận lương (Đại chiến Mạc Bắc 119 TCN: 100.000 thiết kỵ chủ lực & 140.000 chiến mã)',
        casualties: '>200.000 – 300.000 binh sĩ qua các chiến dịch sa mạc; riêng trận Mạc Bắc mất ~110.000 chiến mã',
        equipmentLosses: 'Tổn thất hơn 10 vạn ngựa chiến trong cuộc viễn chinh xuyên sa mạc Gobi năm 119 TCN khiến kỵ binh Hán cần 20 năm hồi phục',
      },
      sideB: {
        name: 'Đế Chế Du Mục Hung Nô (Xiongnu Confederation)',
        badge: 'Đế chế Hung Nô',
        commanders: [
          'Thiền vu Quân Thần',
          'Thiền vu Y Trĩ Tà',
          'Hữu Hiền Vương Hung Nô',
          'Triệu Tín (Hầu tước Hàng Hung Nô)',
        ],
        troopStrength: '~300.000 – 400.000 cung kỵ binh thảo nguyên thiện chiến cơ động cao',
        casualties: '>300.000+ kỵ binh tử trận hoặc bị bắt tù binh (riêng 3 chiến dịch 127–119 TCN mất >210.000 quân tinh nhuệ)',
        equipmentLosses: 'Mất hoàn toàn vùng đồng cỏ trù phú Hà Nam, dãy Kỳ Liên Sơn (Hà Tây) và phải dời vương đình về phía Bắc sa mạc Gobi ("Mạc Nam vô vương đình")',
      },
    },
    stats: {
      totalTroopsMobilized: '>1.200.000 lượt quân nhân và kỵ binh hai đế chế qua nhiều đợt chiến dịch',
      troopsNumeric: 1200000,
      totalDeathsEstimate: '~500.000 – 700.000 binh sĩ và dân biên cảnh',
      deathsNumeric: 600000,
      civilianToll: 'Các cuộc cướp phá biên giới hàng năm trước 127 TCN và sưu thuế nặng thời Hán Vũ Đế làm hao hụt ngân khố tích lũy từ thời Văn – Cảnh',
      materialAndEconomicCost: 'Nhà Hán đặt 4 quận Hà Tây (Vũ Uy, Trương Dịch, Tửu Tuyền, Đôn Hoàng), nối dài Vạn Lý Trường Thành tới Ngọc Môn Quan mở thông Con đường Tơ lụa nối Á – Âu',
      dailyDeathRateEstimate: 'Chiến dịch Hà Tây (121 TCN) & Mạc Bắc (119 TCN): Hoắc Khứ Bệnh 21 tuổi đánh sâu 2.000 dặm diệt/bắt hơn 110.000 quân Hung Nô',
    },
    weaponsAndTactics: [
      'Cách mạng tác chiến kỵ binh đường dài của **Hoắc Khứ Bệnh**: bỏ xe vận lương nặng nề, dùng kỵ binh nhẹ tốc chiến tốc thắng lấy lương thực tại chỗ của địch ("Lấy chiến nuôi chiến") thọc sâu hàng nghìn km vào thảo nguyên',
      'Nỏ đồng cơ khóa chính xác cao của quân Hán, kiếm thép Bách luyện Hoàn thủ đao kết hợp trận xe bọc sắt Vũ Cương Xa của **Vệ Thanh** chống bão tên Hung Nô',
    ],
    causes: 'Chấm dứt chính sách "Hòa thân" nhún nhường suốt 60 năm đầu nhà Hán khi kỵ binh Hung Nô liên tục tràn xuống cướp phá biên thùy Hà Sáo – Sơn Tây và khống chế huyết mạch Tây Vực.',
    phases: [
      {
        phaseTitle: 'Từ Mưu Phục Kích Mã Ấp Đến Giải Phóng Vùng Hà Nam (133 – 127 TCN)',
        period: '133 – 127 TCN',
        description: 'Sau kế phục kích Mã Ấp bất thành (133 TCN), năm 129–127 TCN Vệ Thanh xuất kỳ bất ý đánh vòng thu phục toàn bộ vùng đồng bằng Hà Sáo (Ordos), lập quận Sóc Phương bảo vệ kinh đô Trường An.'
      },
      {
        phaseTitle: 'Hoắc Khứ Bệnh Hai Lần Quét Sạch Hành Lang Hà Tây (121 TCN)',
        period: 'Mùa xuân & Mùa hè 121 TCN',
        description: 'Ở tuổi 19, Phiêu Kỵ Tướng quân Hoắc Khứ Bệnh thống lĩnh 1 vạn tinh kỵ vượt núi Yên Chi và Kỳ Liên Sơn trong 6 ngày đánh qua 5 tiểu quốc Hung Nô, diệt và thu hàng hơn 8 vạn quân Hồn Tà Vương, mở toang hành lang Hà Tây sang Tây Vực.'
      },
      {
        phaseTitle: 'Đại Chiến Mạc Bắc & Lễ Phong Sơn Lang Cư Tư (119 TCN – 89 SCN)',
        period: '119 TCN – 89 SCN',
        description: 'Năm 119 TCN, 10 vạn thiết kỵ chia 2 cánh vượt sa mạc Gobi: Vệ Thanh dùng Vũ Cương Xa đánh bật chủ lực Thiền vu Y Trĩ Tà; Hoắc Khứ Bệnh truy kích tiêu diệt 70.400 quân Tả Hiền Vương, làm lễ Phong sơn tế trời tại núi Lang Cư Tư và tới bờ hồ Baikal! Đến năm 89 SCN Đậu Hiến thắng trận núi Yên Nhiên khiến Bắc Hung Nô thiên cư về phương Tây.'
      }
    ],
    outcome: 'Chiến thắng chiến lược vang dội của Nhà Hán: mở thông Hành lang Hà Tây và Con đường Tơ lụa; Hung Nô phân liệt thành Nam Hung Nô (quy phục Hán thời Hô Hàn Tà) và Bắc Hung Nô tây tiến.',
    historicalImpact: 'Định hình bản đồ địa chính trị Đông Á – Trung Á, kết nối trực tiếp văn minh Hán với Tây Vực – Ba Tư – La Mã và gián tiếp khởi phát làn sóng di cư du mục về hướng châu Âu.',
    keyBattles: [
      {
        name: 'Chiến dịch Thu phục Hà Sáo – Hà Nam (Ordos)',
        date: '127 TCN',
        lat: 40.75,
        lng: 107.4,
        combatants: '40.000 kỵ binh Hán (Vệ Thanh) vs Bạch Dương Vương & Lâu Phiền Vương Hung Nô',
        casualties: 'Quân Hán diệt và bắt >5.000 kỵ binh, thu hơn 1 triệu gia súc và toàn bộ vùng Hà Sáo',
        summary: 'Xóa bỏ bàn đạp uy hiếp trực tiếp kinh đô Trường An từ phía Bắc.'
      },
      {
        name: 'Chiến dịch Kỳ Liên Sơn – Hành lang Hà Tây (Cam Túc)',
        date: '121 TCN',
        lat: 38.93,
        lng: 100.45,
        combatants: '10.000 – 30.000 tinh kỵ Hán (Hoắc Khứ Bệnh) vs Hưu Đồ Vương & Hồn Tà Vương Hung Nô',
        casualties: '>40.000 quân Hung Nô tử trận/bị bắt, 40.000 quân Hồn Tà Vương quy hàng',
        summary: 'Khai thông cửa ngõ Con đường Tơ lụa; Hung Nô than khóc "Mất núi Kỳ Liên, lục súc chẳng còn sinh sôi".'
      },
      {
        name: 'Đại chiến Mạc Bắc & Phong Sơn Lang Cư Tư (Mông Cổ)',
        date: 'Mùa xuân – hè 119 TCN',
        lat: 47.6,
        lng: 108.5,
        combatants: '100.000 kỵ binh Hán (Vệ Thanh & Hoắc Khứ Bệnh) vs ~150.000 chủ lực Thiền vu Y Trĩ Tà & Tả Hiền Vương',
        casualties: 'Quân Hán diệt và bắt ~90.000 quân Hung Nô (Vệ Thanh ~19.000, Hoắc Khứ Bệnh 70.443); Hán tổn thất ~20.000 quân',
        summary: 'Đỉnh cao nhất của chiến tranh kỵ binh cổ đại phương Đông khiến "Mạc Nam không còn vương đình Hung Nô".'
      }
    ],
    mapConfig: {
      center: [41.5, 106.5],
      zoom: 4,
      theaters: [
        {
          name: 'Trung tâm Đế chế Tây Hán (Quan Trung – Trường An)',
          lat: 34.3,
          lng: 108.9,
          radiusKm: 320,
          side: 'A',
          description: 'Hậu phương phát động các chiến dịch bắc phạt thời Hán Vũ Đế.'
        },
        {
          name: 'Hành lang Hà Tây (Vũ Uy – Trương Dịch – Tửu Tuyền – Đôn Hoàng)',
          lat: 39.5,
          lng: 98.5,
          radiusKm: 360,
          side: 'contested',
          description: 'Cánh tay chiến lược vươn sang Tây Vực được Hoắc Khứ Bệnh giải phóng năm 121 TCN.'
        },
        {
          name: 'Thảo nguyên Mạc Bắc & Núi Lang Cư Tư (Vương đình Hung Nô)',
          lat: 47.5,
          lng: 106.9,
          radiusKm: 420,
          side: 'B',
          description: 'Vùng lõi sa mạc Gobi và lưu vực sông Orkhon – Kherlen của các Thiền vu Hung Nô.'
        }
      ],
      movements: [
        {
          label: '121 TCN: Hoắc Khứ Bệnh tung thiết kỵ từ Long Tây quét dọc núi Kỳ Liên giải phóng Hành lang Hà Tây',
          from: [34.3, 108.9],
          waypoints: [[36.06, 103.83], [37.93, 102.64], [38.93, 100.45]],
          to: [40.14, 94.66],
          side: 'A',
          year: '121 TCN'
        },
        {
          label: '119 TCN (Cánh Tây): Đại tướng quân Vệ Thanh từ Định Tương vượt sa mạc Gobi đánh tan Thiền vu Y Trĩ Tà',
          from: [40.2, 111.8],
          waypoints: [[43.6, 108.5]],
          to: [46.8, 104.5],
          side: 'A',
          year: '119 TCN'
        },
        {
          label: '119 TCN (Cánh Đông): Hoắc Khứ Bệnh từ Đại Quận thọc sâu 2.000 dặm phong sơn tại núi Lang Cư Tư',
          from: [40.1, 114.5],
          waypoints: [[44.2, 112.5]],
          to: [47.8, 109.2],
          side: 'A',
          year: '119 TCN'
        }
      ]
    }
  },
  {
    id: 'battle-of-fei-river-383',
    name: 'Chiến Dịch Sông Phì Thủy (Đông Tấn Đại Phá Tiền Tần Thời Thập Lục Quốc)',
    englishName: 'Battle of Fei River (383 AD)',
    eraId: 'classical',
    scale: 'major',
    region: 'Lưu vực Sông Hoài – Sông Phì Thủy (Thọ Xuân, An Huy)',
    startYear: 383,
    endYear: 383,
    dateDisplay: '08 – 11/383 SCN',
    durationDisplay: '4 tháng chiến dịch (quyết chiến vài ngày bên bờ Phì Thủy)',
    durationDays: 110,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Nhà Đông Tấn (Đội quân Tinh nhuệ Bắc Phủ Quân)',
        badge: 'Đông Tấn (Tạ An – Tạ Huyền)',
        commanders: [
          'Tể tướng Tạ An',
          'Kiến Vũ Tướng Quân Tạ Huyền',
          'Chinh Thảo Đại Đô Đốc Tạ Thạch',
          'Tiền phong Lưu Lao Chi',
        ],
        troopStrength: '80.000 chiến binh tinh nhuệ Bắc Phủ Quân (tuyển chọn từ lưu dân thiện chiến vùng Kinh Khẩu – Quảng Lăng)',
        casualties: '~5.000 – 8.000 binh sĩ thương vong',
        equipmentLosses: 'Thiệt hại rất nhẹ; thu giữ hàng vạn xe lương thảo, giáp trụ và chiến mã Tiền Tần bỏ lại',
      },
      sideB: {
        name: 'Đế Chế Tiền Tần (Thống nhất Ngũ Hồ Thập Lục Quốc Miền Bắc)',
        badge: 'Tiền Tần (Thiên Vương Phù Kiên)',
        commanders: [
          'Tiền Tần Thiên Vương Phù Kiên',
          'Dương Bình Công Phù Dung',
          'Quan Quân Tướng Quân Mộ Dung Thùy',
          'Long Tương Tướng Quân Diêu Trường',
        ],
        troopStrength: 'Tuyên bố 870.000 – 900.000 đại quân ("ném roi xuống sông đủ lấp dòng Trường Giang"); thực tế ~250.000 – 300.000 quân tiền tuyến tại Hoài Nam',
        casualties: '>150.000 – 200.000 quân tử trận, chết đuối và đói rét trên đường tháo chạy hỗn loạn (Phù Dung tử trận, Phù Kiên trúng tên)',
        equipmentLosses: 'Sụp đổ hoàn toàn đế chế Tiền Tần; miền Bắc lập tức vỡ ra thành Hậu Yên, Hậu Tần, Tây Yên, Hậu Lương...',
      },
    },
    stats: {
      totalTroopsMobilized: '~350.000 – 400.000 binh sĩ thực tế tại mặt trận Giang – Hoài',
      troopsNumeric: 380000,
      totalDeathsEstimate: '~160.000 – 210.000 người',
      deathsNumeric: 180000,
      civilianToll: 'Bảo vệ an toàn cho hàng triệu cư dân Hán tộc và văn hiến Giang Nam khỏi họa chiến tranh hủy diệt',
      materialAndEconomicCost: 'Để lại các thành ngữ quân sự kinh điển: "Thảo mộc giai binh" (Cây cỏ đều tưởng là quân địch) và "Phong thanh hạc lệ" (Nghe tiếng gió tiếng hạc cũng kinh hoàng)',
      dailyDeathRateEstimate: 'Trận bờ sông Phì Thủy (11/383): Chỉ trong một buổi sáng rút lùi giả tạo, toàn bộ 25 vạn tiền quân Tiền Tần vỡ trận dẫm đạp lên nhau',
    },
    weaponsAndTactics: [
      'Đột kích đêm Lạc Giản của 5.000 dũng sĩ Bắc Phủ Quân do **Lưu Lao Chi** chỉ huy chặt đứt tiền đội 25.000 quân Lương Thành',
      'Chiến tranh tâm lý & Nghi binh trên sông Phì Thủy: **Tạ Huyền** đề nghị quân Tần lùi lại một chút để quân Tấn qua sông quyết chiến; khi Phù Kiên ra lệnh lùi để nửa sang sông sẽ đánh, Chu Tự ở hậu quân hô to "Quân Tần thua rồi!" khiến hàng chục vạn quân đa sắc tộc tháo chạy dây chuyền không thể cản nổi',
    ],
    causes: 'Sau khi thống nhất toàn bộ miền Bắc Trung Hoa năm 376, Thiên vương Tiền Tần Phù Kiên bỏ ngoài tai lời can của cố tể tướng Vương Mãnh và em trai Phù Dung, tổng động viên toàn quốc nam chinh hòng diệt Đông Tấn.',
    phases: [
      {
        phaseTitle: 'Phù Kiên Nam Chinh Hạ Thọ Dương & Kỳ Tập Đêm Lạc Giản (08 – 10/383)',
        period: '08 – 10/383',
        description: 'Tiền phong Phù Dung đánh chiếm thành Thọ Dương, nhưng Lưu Lao Chi dẫn 5.000 tinh binh Bắc Phủ vượt sông ban đêm tiêu diệt 15.000 quân Lương Thành ở Lạc Giản, vực dậy toàn bộ sĩ khí quân Tấn.'
      },
      {
        phaseTitle: 'Thảo Mộc Giai Binh & Đại Vỡ Trận Bên Bờ Phì Thủy (11/383)',
        period: '11/383',
        description: 'Phù Kiên nhìn sang núi Bát Công thấy cỏ cây lay động ngỡ là đại quân tinh nhuệ Đông Tần ("Thảo mộc giai binh"). Khi ra lệnh nhích lùi bên bờ sông Phì Thủy, đội hình hỗn tạp của Tiền Tần sụp đổ dây chuyền, Phù Dung ngã ngựa tử trận và Bắc Phủ Quân tràn sang truy kích.'
      }
    ],
    outcome: 'Chiến thắng lấy ít địch nhiều vĩ đại bậc nhất lịch sử cổ trung đại của Đông Tấn; Đế chế Tiền Tần tan rã ngay năm 384–385.',
    historicalImpact: 'Bảo toàn nền văn minh Giang Nam mở đường cho thời kỳ Nam – Bắc Triều kéo dài thêm đúng 200 năm nữa (đến năm 589).',
    keyBattles: [
      {
        name: 'Trận Đột kích Đêm Suối Lạc Giản (Đông Thọ Xuân)',
        date: '10/383',
        lat: 32.62,
        lng: 117.02,
        combatants: '5.000 tinh binh Bắc Phủ Quân (Lưu Lao Chi) vs 50.000 tiền quân Tiền Tần (Lương Thành)',
        casualties: 'Tướng Lương Thành tử trận cùng >15.000 quân Tiền Tần',
        summary: 'Đòn phủ đầu bẻ gãy nhuệ khí bất bại của đại quân Tiền Tần.'
      },
      {
        name: 'Quyết chiến Sông Phì Thủy (Thọ Huyện, An Huy)',
        date: '11/383',
        lat: 32.58,
        lng: 116.78,
        combatants: '80.000 Bắc Phủ Quân Đông Tấn (Tạ Huyền, Tạ Thạch) vs ~250.000+ đại quân Tiền Tần (Phù Kiên, Phù Dung)',
        casualties: 'Phù Dung tử trận, >150.000 quân Tiền Tần thiệt mạng trên đường tháo chạy về phương Bắc',
        summary: 'Trận đánh lấy ít thắng nhiều lưu danh thiên cổ trong lịch sử quân sự Đông Á.'
      }
    ],
    mapConfig: {
      center: [32.7, 117.3],
      zoom: 6,
      theaters: [
        {
          name: 'Kinh đô Kiến Khang & Căn cứ Bắc Phủ Quân (Nam Kinh – Trấn Giang)',
          lat: 32.06,
          lng: 118.8,
          radiusKm: 130,
          side: 'A',
          description: 'Trung tâm chỉ huy điềm tĩnh của Tể tướng Tạ An và doanh trại Bắc Phủ Quân.'
        },
        {
          name: 'Chiến tuyến Thọ Dương – Sông Phì Thủy (An Huy)',
          lat: 32.58,
          lng: 116.78,
          radiusKm: 110,
          side: 'contested',
          description: 'Bờ sông quyết chiến nơi 8 vạn quân Đông Tấn đánh sập đại quân Tiền Tần.'
        }
      ],
      movements: [
        {
          label: '08–10/383: Đại quân Tiền Tần của Phù Kiên từ Trường An – Hạng Thành tràn xuống chiếm Thọ Dương',
          from: [34.26, 108.94],
          waypoints: [[34.4, 113.7], [33.45, 114.9]],
          to: [32.58, 116.78],
          side: 'B',
          year: '383'
        },
        {
          label: '10–11/383: Bắc Phủ Quân của Tạ Huyền – Lưu Lao Chi từ Quảng Lăng tiến lên đập tan quân Tần ở Lạc Giản – Phì Thủy',
          from: [32.39, 119.41],
          waypoints: [[32.55, 117.8], [32.62, 117.02]],
          to: [32.58, 116.78],
          side: 'A',
          year: '383'
        }
      ]
    }
  },
  {
    id: 'an-lushan-rebellion',
    name: 'Loạn An Sử — Đại Nội Chiến Rung Chuyển Vương Triều Nhà Đường',
    englishName: 'An Lushan Rebellion',
    eraId: 'medieval',
    scale: 'major',
    region: 'Hoa Bắc, Lưỡng Kinh (Lạc Dương – Trường An), Đồng Quan & Giang Hoài',
    startYear: 755,
    endYear: 763,
    dateDisplay: '16/12/755 – 17/02/763',
    durationDisplay: '7 năm 2 tháng chiến tranh khốc liệt tàn phá Hoa Bắc',
    durationDays: 2620,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Vương Triều Đại Đường (& Kỵ binh Trợ chiến Hồi Hột)',
        badge: 'Quân Đại Đường (Quách Tử Nghi)',
        commanders: [
          'Đường Huyền Tông (Lý Long Cơ)',
          'Đường Túc Tông (Lý Hanh)',
          'Quách Tử Nghi (Phần Dương Vương)',
          'Thái úy Lý Quang Bật',
          'Trương Tuần (Anh hùng Tử thủ Tuy Dương)',
        ],
        troopStrength: '~350.000 – 500.000 quân Sóc Phương, quân biên trấn Tây Vực và 4.000 thiết kỵ Hồi Hột trợ chiến',
        casualties: 'Hàng trăm nghìn quân sĩ tử trận (riêng trận Đồng Quan 756 tổn thất >100.000 quân Ca Thư Hàn)',
        equipmentLosses: 'Cả hai kinh đô Lạc Dương và Trường An bị quân phản loạn chiếm phá; kho tàng Khai Nguyên bị thiêu hủy',
      },
      sideB: {
        name: 'Chính Quyền Phản Loạn Đại Yên (Tam Trấn Phạm Dương – Bình Lư – Hà Đông)',
        badge: 'Quân Đại Yên (An Lộc Sơn – Sử Tư Minh)',
        commanders: [
          'An Lộc Sơn (Hùng Vũ Hoàng Đế Đại Yên)',
          'Sử Tư Minh',
          'An Khánh Tự',
          'Sử Triều Nghĩa',
        ],
        troopStrength: 'Khởi binh 150.000 – 200.000 kỵ bộ tinh nhuệ nhất 3 trấn biên giới Đông Bắc, đỉnh cao >300.000 quân',
        casualties: '>250.000 quân phản loạn bị tiêu diệt; cả 4 đời hoàng đế Đại Yên lần lượt bị nội sát hoặc tự vẫn',
        equipmentLosses: 'Chính quyền Đại Yên tại Lạc Dương – Phạm Dương bị xóa bỏ hoàn toàn tháng 02/763',
      },
    },
    stats: {
      totalTroopsMobilized: '~800.000 – 1.000.000 binh sĩ hai phe qua 8 năm giao tranh',
      troopsNumeric: 900000,
      totalDeathsEstimate: '~8.000.000 – 13.000.000 người chết & lưu tán (Sổ hộ tịch nhà Đường sụt giảm 36 triệu người từ 52,9 triệu xuống 16,9 triệu!)',
      deathsNumeric: 10000000,
      civilianToll: 'Đồng bằng Hoa Bắc hoang tàn đẫm máu, hàng chục triệu dân tị nạn di cư vĩnh viễn xuống lưu vực Trường Giang (Giang Nam)',
      materialAndEconomicCost: 'Chấm dứt vĩnh viễn kỷ nguyên cực thịnh "Khai Nguyên thịnh thế", mở đầu họa Phiên trấn cát cứ kéo dài 150 năm tới lúc nhà Đường diệt vong',
      dailyDeathRateEstimate: 'Cuộc vây thành Tuy Dương (757): Trương Tuần – Hứa Viễn chỉ với 7.000 quân cầm chân 130.000 quân Yên suốt 10 tháng bảo vệ vựa lúa Giang Hoài!',
    },
    weaponsAndTactics: [
      'Kỵ binh thiết giáp đột kích thần tốc từ Phạm Dương vượt Hoàng Hà của An Lộc Sơn đối đầu nghệ thuật phản công bọc hậu Sóc Phương của **Quách Tử Nghi – Lý Quang Bật**',
      'Chiến thuật công – thủ thành trì đỉnh cao của **Lý Quang Bật** tại Thái Nguyên (dùng địa đạo đánh sập tháp công thành của Sử Tư Minh) và **Trương Tuần** tử thủ Tuy Dương giữ trọn huyết mạch tài chính Giang Nam cho nhà Đường',
    ],
    causes: 'Cuối đời Đường Huyền Tông say đắm Dương Quý Phi, giao quyền cho Dương Quốc Trung và trao trọn binh quyền 3 trấn biên ải tinh nhuệ nhất (Phạm Dương, Bình Lư, Hà Đông) cho một mình Tiết độ sứ An Lộc Sơn.',
    phases: [
      {
        phaseTitle: 'Khởi Binh Phạm Dương, Thất Thủ Đồng Quan & Biến Cố Mã Ngôi Pha (12/755 – 07/756)',
        period: '12/755 – 07/756',
        description: 'Tháng 12/755 An Lộc Sơn đem 15 vạn quân nam hạ chiếm Lạc Dương xưng Hoàng đế Đại Yên (756), rồi ép vỡ ải Đồng Quan chiếm luôn Trường An. Đường Huyền Tông chạy vào Tứ Xuyên (biến cố Mã Ngôi Pha xử tử Dương Quốc Trung và Dương Quý Phi), Thái tử Lý Hanh lên ngôi Túc Tông tại Linh Vũ.'
      },
      {
        phaseTitle: 'Tử Thủ Tuy Dương & Quách Tử Nghi Thu Phục Lưỡng Kinh (757)',
        period: 'Năm 757',
        description: 'An Lộc Sơn bị con là An Khánh Tự giết (01/757). Trong khi Trương Tuần hy sinh anh dũng giữ chặt cửa ngõ Tuy Dương không cho quân Yên xuống Giang Hoài, Đại nguyên soái Quách Tử Nghi đã phản công thu phục cả Trường An và Lạc Dương mùa thu 757.'
      },
      {
        phaseTitle: 'Sử Tư Minh Tái Loạn & Bình Định Hoàn Toàn (758 – 02/763)',
        period: '758 – 02/763',
        description: 'Sử Tư Minh giết An Khánh Tự tiếm ngôi Đại Yên tái chiếm Lạc Dương (759), nhưng sau cũng bị con là Sử Triều Nghĩa sát hại (761). Quân Đường phản kích quyết định thu hồi Lạc Dương (762) buộc Sử Triều Nghĩa tự sát đầu năm 763.'
      }
    ],
    outcome: 'Triều đình Nhà Đường dẹp tan chính quyền Đại Yên bảo toàn ngôi báu, nhưng phải thỏa hiệp phong chức Tiết độ sứ cho các cựu tướng Hà Bắc.',
    historicalImpact: 'Bước ngoặt lớn nhất lịch sử trung đại Trung Hoa: chuyển trọng tâm kinh tế – nhân khẩu Trung Quốc vĩnh viễn từ lưu vực Hoàng Hà xuống lưu vực Trường Giang và làm suy tàn quyền lực nhà Đường ở Trung Á.',
    keyBattles: [
      {
        name: 'Trận Phá Ải Đồng Quan & Thất thủ Trường An',
        date: '07/756',
        lat: 34.61,
        lng: 110.29,
        combatants: '~200.000 quân Đường (Ca Thư Hàn bị ép xuất kích) vs Quân Yên phục kích (Thôi Càn Hựu)',
        casualties: 'Hơn 100.000 quân Đường tử trận hoặc rơi xuống sông Hoàng Hà, ải Đồng Quan thất thủ',
        summary: 'Sai lầm chỉ huy của Dương Quốc Trung khiến kinh đô Trường An mở toang trước quân phản loạn.'
      },
      {
        name: 'Cuộc Vây hãm Tử thủ Thành Tuy Dương (Thương Khâu, Hà Nam)',
        date: '01 – 10/757',
        lat: 34.38,
        lng: 115.62,
        combatants: '6.800 quân Đường (Trương Tuần, Hứa Viễn, Nam Tế Vân) vs 130.000 quân Yên (Doãn Tử Kỳ)',
        casualties: 'Quân Đường chiến đấu tới người cuối cùng nhưng tiêu diệt >20.000 quân Yên, cầm chân địch suốt 10 tháng',
        summary: 'Tấm lá chắn sinh tử cứu sống toàn bộ vùng Giang Nam – vựa thuế nuôi quân nhà Đường phản công.'
      },
      {
        name: 'Chiến dịch Hương Tích Tự – Thu phục Trường An & Lạc Dương',
        date: '09 – 10/757',
        lat: 34.16,
        lng: 108.88,
        combatants: '150.000 quân Đường & Kỵ binh Hồi Hột (Quách Tử Nghi, Lý Tự Nghiệp) vs 100.000 quân Yên',
        casualties: '60.000 quân Yên bị tiêu diệt tại chùa Hương Tích, kinh thành Trường An được giải phóng',
        summary: 'Trận đánh quyết định của Quách Tử Nghi giành lại chính đô Đại Đường.'
      }
    ],
    mapConfig: {
      center: [35.8, 113.2],
      zoom: 5,
      theaters: [
        {
          name: 'Trường An – Linh Vũ (Căn cứ Phản công Nhà Đường)',
          lat: 35.0,
          lng: 107.8,
          radiusKm: 240,
          side: 'A',
          description: 'Kinh đô Trường An và hành tại Linh Vũ – Sóc Phương của Đường Túc Tông & Quách Tử Nghi.'
        },
        {
          name: 'Phạm Dương (Bắc Kinh) – Hà Bắc (Sào huyệt Quân Đại Yên)',
          lat: 39.9,
          lng: 116.4,
          radiusKm: 260,
          side: 'B',
          description: 'Căn cứ xuất phát 15 vạn tinh binh của An Lộc Sơn và Sử Tư Minh.'
        },
        {
          name: 'Hành lang Lạc Dương – Đồng Quan – Tuy Dương',
          lat: 34.6,
          lng: 113.2,
          radiusKm: 230,
          side: 'contested',
          description: 'Chiến trường đẫm máu nhất suốt 8 năm nội chiến.'
        }
      ],
      movements: [
        {
          label: '755–756: An Lộc Sơn khởi binh từ Phạm Dương vượt Hoàng Hà chiếm Lạc Dương, phá Đồng Quan vào Trường An',
          from: [39.9, 116.4],
          waypoints: [[36.1, 114.35], [34.62, 112.45], [34.61, 110.29]],
          to: [34.26, 108.94],
          side: 'B',
          year: '755–756'
        },
        {
          label: '757: Quách Tử Nghi thống lĩnh quân Sóc Phương từ Linh Vũ – Phượng Tường phản công giải phóng Trường An & Lạc Dương',
          from: [38.1, 106.3],
          waypoints: [[34.52, 107.39], [34.26, 108.94]],
          to: [34.62, 112.45],
          side: 'A',
          year: '757'
        }
      ]
    }
  },
  {
    id: 'bach-dang-938',
    name: 'Chiến Dịch Sông Bạch Đằng Năm 938 (Ngô Quyền Đại Phá Quân Nam Hán)',
    englishName: 'Battle of Bạch Đằng River (938)',
    eraId: 'medieval',
    scale: 'regional',
    region: 'Cửa biển Bạch Đằng (Quảng Ninh – Hải Phòng) & Thành Đại La (Hà Nội)',
    startYear: 938,
    endYear: 938,
    dateDisplay: 'Mùa đông năm 938 (Tháng 11 – 12/938)',
    durationDisplay: 'Chiến dịch chuẩn bị 2 tháng — Trận thủy chiến quyết định trong 1 con nước thủy triều!',
    durationDays: 60,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Quân Dân Tĩnh Hải Quân (Đại Việt Tiền Khởi — Dưới Quyền Ngô Quyền)',
        badge: 'Quân Ngô Quyền',
        commanders: [
          'Tiền Ngô Vương Ngô Quyền',
          'Tướng quân Dương Tam Kha',
          'Tướng quân Ngô Xương Ngập',
          'Hào trưởng Đỗ Cảnh Thạc',
          'Dũng tướng Phạm Bạch Hổ',
        ],
        troopStrength: '~25.000 – 30.000 quân thủy – bộ tinh nhuệ từ Ái Châu (Thanh Hóa) hợp cùng hào kiệt Bắc Bộ và hàng trăm thuyền nhẹ cơ động',
        casualties: '~1.500 – 2.500 chiến sĩ thương vong',
        equipmentLosses: 'Tổn thất rất thấp nhờ thế trận mai phục cọc gỗ bịt sắt chủ động',
      },
      sideB: {
        name: 'Đế Chế Nam Hán (Một trong Thập Quốc — Đóng đô Quảng Châu)',
        badge: 'Thủy quân Nam Hán',
        commanders: [
          'Nam Hán Cao Tổ Lưu Nghiễm',
          'Vạn Vương Lưu Hoằng Tháo (Thống soái Thủy quân)',
          'Phản tướng Kiều Công Tiễn (Nội ứng bị diệt trước trận)',
        ],
        troopStrength: '~20.000 – 30.000 thủy quân trên hàng trăm thuyền chiến lớn cổ lâu + đạo quân tiếp ứng biên giới của vua Lưu Nghiễm tại Hải Môn',
        casualties: 'Quá nửa đạo quân xâm lược bị tiêu diệt và chết đuối; Thống soái Hoàng tử Lưu Hoằng Tháo bị giết tại trận!',
        equipmentLosses: 'Hầu hết hạm đội thuyền chiến lớn của Nam Hán bị cọc sắt đâm thủng nhấn chìm dưới lòng sông Bạch Đằng',
      },
    },
    stats: {
      totalTroopsMobilized: '~50.000 – 60.000 binh sĩ hai bên',
      troopsNumeric: 55000,
      totalDeathsEstimate: '~15.000 – 18.000 người',
      deathsNumeric: 165000 / 10,
      civilianToll: 'Ngô Quyền hạ thành Đại La diệt nhanh nội phản Kiều Công Tiễn trước khi giặc tới nên nhân dân Bắc Bộ tránh được thảm họa tàn phá nội địa',
      materialAndEconomicCost: 'Đập tan vĩnh viễn mộng thôn tính phương Nam của vua Nam Hán Lưu Nghiễm ("Lưu Nghiễm thương khóc thu nhặt tàn quân quay về")',
      dailyDeathRateEstimate: 'Trận quyết chiến cửa sông Bạch Đằng (12/938): Toàn bộ hạm đội Nam Hán bị hủy diệt gọn chỉ trong vài giờ thủy triều rút!',
    },
    weaponsAndTactics: [
      'Sáng tạo thiên tài **Trận địa Cọc gỗ lim – táu vạt nhọn bịt sắt** đóng ngầm dưới lòng cửa sông Bạch Đằng, kết hợp tính toán chính xác quy luật con nước thủy triều lên – xuống vịnh Bắc Bộ',
      'Chiến thuật "Diệt nội phản trước, bẻ gãy ngoại xâm sau": Ngô Quyền thần tốc từ Ái Châu ra hạ Đại La trừ Kiều Công Tiễn khiến quân Nam Hán mất hoàn toàn tai mắt tiếp ứng, rồi dùng thuyền nhẹ nhử thuyền lớn địch vượt qua bãi cọc lúc triều cường',
    ],
    causes: 'Năm 937 Kiều Công Tiễn sát hại Tiết độ sứ Dương Đình Nghệ để đoạt quyền; khi con rể Dương Đình Nghệ là Ngô Quyền từ Ái Châu kéo quân ra hỏi tội, Kiều Công Tiễn cầu cứu vua Nam Hán Lưu Nghiễm tạo cớ cho Nam Hán phát binh xâm lược.',
    phases: [
      {
        phaseTitle: 'Ngô Quyền Từ Ái Châu Tiến Quân Hạ Đại La Trừ Kiều Công Tiễn (Mùa thu – đầu đông 938)',
        period: 'Thu – Đông 938',
        description: 'Ngô Quyền tập hợp lực lượng từ Ái Châu (Thanh Hóa) vượt đèo Ba Dội tiến thẳng ra bao vây hạ thành Đại La, bắt giết Kiều Công Tiễn trước khi hạm đội Nam Hán kịp tới nơi.'
      },
      {
        phaseTitle: 'Trận Địa Cọc Ngầm & Thủy Triều Nhấn Chìm Hạm Đội Lưu Hoằng Tháo (12/938)',
        period: 'Tháng 12/938',
        description: 'Khi hạm đội Lưu Hoằng Tháo tiến vào cửa Bạch Đằng lúc triều lên, Nguyễn Tất Tố – Dương Tam Kha dùng thuyền nhỏ khiêu chiến giả thua nhử địch lọt sâu qua bãi cọc. Đợi đúng lúc nước triều rút mạnh, đại quân Ngô Quyền tổng phản công ép thuyền lớn Nam Hán va toạc vào hàng nghìn mũi cọc bịt sắt, chém chết Lưu Hoằng Tháo tại trận!'
      }
    ],
    outcome: 'Đại thắng tuyệt đối của dân tộc Việt Nam; mùa xuân năm 939 Ngô Quyền chính thức xưng Vương, bỏ chức Tiết độ sứ và đóng đô tại Cổ Loa.',
    historicalImpact: 'Mốc son vĩ đại **chấm dứt hoàn toàn hơn 1.000 năm Bắc thuộc (179 TCN – 938 SCN)**, mở ra kỷ nguyên độc lập tự chủ lâu dài của quốc gia phong kiến Việt Nam.',
    keyBattles: [
      {
        name: 'Trận Công hạ Phủ thành Đại La (Trừ Nội phản Kiều Công Tiễn)',
        date: 'Mùa đông 938',
        lat: 21.028,
        lng: 105.835,
        combatants: 'Đại quân Ái Châu của Ngô Quyền vs Quân phản loạn Kiều Công Tiễn',
        casualties: 'Kiều Công Tiễn bị bắt xử tử, thành Đại La hoàn toàn quy về một mối kháng chiến',
        summary: 'Bước chuẩn bị chiến lược cắt đứt hoàn toàn nội ứng của quân xâm lược Nam Hán.'
      },
      {
        name: 'Đại Thủy chiến Cọc ngầm Sông Bạch Đằng (Hải Phòng – Quảng Ninh)',
        date: 'Tháng 12/938',
        lat: 20.918,
        lng: 106.765,
        combatants: '~25.000 quân thủy – bộ Ngô Quyền vs Hạm đội xâm lược Nam Hán (Vạn Vương Lưu Hoằng Tháo)',
        casualties: 'Thống soái Lưu Hoằng Tháo tử trận cùng hơn nửa đạo quân Nam Hán',
        summary: 'Trận thủy chiến xoay chuyển vận mệnh ngàn năm, khai sinh lại nền độc lập dân tộc.'
      }
    ],
    mapConfig: {
      center: [20.95, 106.6],
      zoom: 7,
      theaters: [
        {
          name: 'Thành Đại La – Bãi Cọc Sông Bạch Đằng (Thế trận Ngô Quyền)',
          lat: 20.95,
          lng: 106.4,
          radiusKm: 85,
          side: 'A',
          description: 'Khu vực Ngô Quyền tập kết quân dân đóng cọc gỗ bịt sắt khóa chặt cửa biển.'
        },
        {
          name: 'Căn cứ Hải Môn – Hợp Phố (Hậu cứ Tiếp ứng Nam Hán)',
          lat: 21.55,
          lng: 108.35,
          radiusKm: 90,
          side: 'B',
          description: 'Nơi vua Nam Hán Lưu Nghiễm đóng quân tiếp ứng nhưng nghe tin con tử trận phải kinh hoàng rút chạy.'
        }
      ],
      movements: [
        {
          label: 'Thu 938: Ngô Quyền xuất quân từ Ái Châu (Thanh Hóa) ra hạ Đại La rồi tiến ra bố trận sông Bạch Đằng',
          from: [19.81, 105.78],
          waypoints: [[20.25, 105.97], [21.028, 105.835]],
          to: [20.918, 106.765],
          side: 'A',
          year: '938'
        },
        {
          label: '12/938: Hạm đội Lưu Hoằng Tháo từ Hợp Phố vượt Vịnh Bắc Bộ tiến vào cửa Bạch Đằng rơi vào bẫy cọc sắt',
          from: [21.65, 109.18],
          waypoints: [[21.1, 108.1], [20.82, 107.12]],
          to: [20.918, 106.765],
          side: 'B',
          year: '12/938'
        }
      ]
    }
  },
  {
    id: 'five-dynasties-ten-kingdoms-wars',
    name: 'Chiến Tranh Thống Nhất Ngũ Đại Thập Quốc (Hậu Chu – Bắc Tống Bình Định Quần Hùng)',
    englishName: 'Wars of Reunification of the Five Dynasties and Ten Kingdoms',
    eraId: 'medieval',
    scale: 'major',
    region: 'Toàn bộ Trung Nguyên, Lưu vực Trường Giang, Tứ Xuyên, Lĩnh Nam & Sơn Tây',
    startYear: 954,
    endYear: 979,
    dateDisplay: '954 – 979 SCN',
    durationDisplay: '25 năm liên hoàn chinh phạt chấm dứt 72 năm đại phân liệt',
    durationDays: 9125,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Triều Hậu Chu (954–959) & Vương Triều Bắc Tống (960–979)',
        badge: 'Hậu Chu – Bắc Tống',
        commanders: [
          'Hậu Chu Thế Tông Sài Vinh',
          'Tống Thái Tổ Triệu Khuông Dẫn',
          'Tống Thái Tông Triệu Quang Nghĩa',
          'Khai Quốc Nguyên Huân Tào Bân',
          'Trung Vũ Quân Phan Mỹ',
        ],
        troopStrength: '~200.000 – 250.000 Cấm quân tinh nhuệ Điện tiền ty được cải tổ từ thời Sài Vinh – Triệu Khuông Dẫn',
        casualties: '~80.000 – 110.000 binh sĩ qua 7 chiến dịch thống nhất lớn',
        equipmentLosses: 'Thiệt hại một phần thủy trại đầu kỳ trước khi đóng hạm đội lâu thuyền và cầu phao sắt bắc ngang Trường Giang',
      },
      sideB: {
        name: 'Các Nước Cát Cứ Thập Quốc (Nam Đường, Bắc Hán, Hậu Thục, Nam Hán, Kinh Hồ...)',
        badge: 'Quần hùng Thập Quốc',
        commanders: [
          'Nam Đường Hậu Chủ Lý Dục',
          'Tướng Nam Đường Hoàng Phủ Kế Huân',
          'Bắc Hán Thế Tổ Lưu Sùng',
          'Bắc Hán Anh Vũ Đế Lưu Kế Nguyên',
          'Hậu Thục Hậu Chủ Mạnh Sưởng',
          'Nam Hán Hậu Chủ Lưu Sưởng',
        ],
        troopStrength: 'Tổng quân lực các nước ~450.000+ (Hậu Thục 140.000, Nam Đường 150.000, Nam Hán 60.000, Bắc Hán + viện binh Liêu 100.000)',
        casualties: '~180.000 – 220.000 binh sĩ tử trận; toàn bộ các quốc chủ Hậu Thục, Nam Hán, Nam Đường, Bắc Hán lần lượt ra hàng',
        equipmentLosses: 'Tất cả 10 chính quyền cát cứ Thập Quốc lần lượt bị xóa tên khỏi bản đồ chính trị',
      },
    },
    stats: {
      totalTroopsMobilized: '~700.000+ binh sĩ Trung Nguyên và các nước phương Nam – Sơn Tây',
      troopsNumeric: 700000,
      totalDeathsEstimate: '~260.000 – 330.000 người (tương đối thấp so với các cuộc thống nhất khác nhờ kỷ luật cấm giết chóc của Tào Bân tại Kim Lăng)',
      deathsNumeric: 290000,
      civilianToll: 'Tống Thái Tổ nghiêm lệnh Đại tướng Tào Bân khi hạ Kim Lăng (Nam Kinh 975) tuyệt đối không được tàn sát dân thường; nước Ngô Việt tự nguyện quy thuận hòa bình (978)',
      materialAndEconomicCost: 'Tập trung toàn bộ kho tàng giàu có của Hậu Thục, Nam Đường, Ngô Việt về Đông Kinh Khai Phong mở ra cuộc cách mạng thương mại – tiền giấy thời Tống',
      dailyDeathRateEstimate: 'Chiến dịch diệt Hậu Thục (964–965): 60.000 quân Tống đánh tan 140.000 quân Thục thu phục toàn bộ Tứ Xuyên chỉ trong đúng 66 ngày!',
    },
    weaponsAndTactics: [
      'Đại chiến lược **"Tiên Nam Hậu Bắc, Tiên Dị Hậu Nan"** (Đánh phương Nam giàu yếu trước, đánh Bắc Hán – Liêu cứng rắn sau) do Tể tướng Triệu Phổ vạch ra trong "Tuyết dạ định sách"',
      'Kỹ thuật công binh bắc **Cầu phao thuyền lớn khóa xích sắt ngang sông Trường Giang** tại Thái Thạch Cơ (974) cho kỵ bộ Bắc Tống vượt thiên hiểm, kết hợp tượng binh của Nam Hán bị nỏ lửa Phan Mỹ khắc chế tại Thiều Châu (971)',
    ],
    causes: 'Sau khi nhà Đường sụp đổ năm 907, Trung Hoa rơi vào hơn nửa thế kỷ loạn lạc chia năm xẻ bảy giữa 5 triều đại ngắn ngủi miền Bắc (Ngũ Đại) và 10 vương quốc cát cứ (Thập Quốc).',
    phases: [
      {
        phaseTitle: 'Nền Móng Hậu Chu Thế Tông: Đại Thắng Cao Bình & Đoạt Giang Bắc (954 – 959)',
        period: '954 – 959',
        description: 'Vừa lên ngôi năm 954, Hậu Chu Thế Tông Sài Vinh đích thân xông pha tên đạn đánh bại liên quân Bắc Hán – Khiết Đan tại trận Cao Bình, xử trảm 72 tướng bỏ chạy để lập lại kỷ luật thép cho Cấm quân, rồi đánh chiếm 14 châu Giang Bắc của Nam Đường.'
      },
      {
        phaseTitle: 'Tống Thái Tổ "Tiên Nam Hậu Bắc": Thu Kinh Hồ, Hạ Hậu Thục, Nam Hán & Nam Đường (963 – 975)',
        period: '963 – 975',
        description: 'Triệu Khuông Dẫn lần lượt thôn tính Nam Bình – Vũ Bình (963), diệt Hậu Thục trong 66 ngày (965), sai Phan Mỹ phá đội voi chiến diệt Nam Hán (971) và năm 974–975 Tào Bân bắc cầu phao vượt Trường Giang vây hạ kinh đô Kim Lăng bắt Nam Đường Hậu Chủ Lý Dục.'
      },
      {
        phaseTitle: 'Ngô Việt Quy Thuận & Tống Thái Tông Công Hạ Thái Nguyên Diệt Bắc Hán (978 – 979)',
        period: '978 – 979',
        description: 'Năm 978 Thanh Nguyên Quân (Phúc Kiến) và Quốc vương Ngô Việt Tiền Hoằng Thục dâng đất quy Tống hòa bình; tháng 05/979 Tống Thái Tông thân chinh đánh lui viện binh Khiết Đan ở Bạch Mã Lĩnh và hạ thành Thái Nguyên thu hàng Lưu Kế Nguyên, hoàn tất thống nhất.'
      }
    ],
    outcome: 'Nhà Bắc Tống chấm dứt hoàn toàn cục diện cát cứ Ngũ Đại Thập Quốc (riêng vùng Yên Vân 16 châu vẫn thuộc Nhà Liêu).',
    historicalImpact: 'Thiết lập chế độ "Trọng văn khinh võ" chấm dứt vĩnh viễn nạn võ tướng phiên trấn làm phản từ cuối thời Đường, mở ra 300 năm phồn vinh kinh tế – khoa học công nghệ rực rỡ của thời Tống.',
    keyBattles: [
      {
        name: 'Đại chiến Cao Bình (Sơn Tây — Hậu Chu Thế Tông)',
        date: '04/954',
        lat: 35.8,
        lng: 112.92,
        combatants: 'Cấm quân Hậu Chu (Sài Vinh, Triệu Khuông Dẫn) vs Liên quân Bắc Hán (Lưu Sùng) & Kỵ binh Liêu',
        casualties: '>10.000 quân Bắc Hán bị tiêu diệt và chém tướng Trương Nguyên Huy, đảo ngược hoàn toàn thế trận',
        summary: 'Trận đánh bản lề biến Cấm quân Hậu Chu thành đạo quân bách thắng mở đường thống nhất.'
      },
      {
        name: 'Chiến dịch Cầu phao Thái Thạch & Hạ Thành Kim Lăng (Nam Kinh)',
        date: '974 – 11/975',
        lat: 32.06,
        lng: 118.79,
        combatants: '100.000 quân Bắc Tống (Tào Bân, Phan Mỹ) vs ~150.000 thủy – bộ quân Nam Đường (Lý Dục)',
        casualties: 'Thủy quân Nam Đường tan vỡ trên Trường Giang; Lý Dục mở cổng thành Kim Lăng đầu hàng để cứu dân',
        summary: 'Đánh sập vương quốc hùng mạnh và văn hiến nhất phương Nam trong Thập Quốc.'
      },
      {
        name: 'Chiến dịch Bao vây Hạ Thành Thái Nguyên (Diệt Bắc Hán)',
        date: '02 – 05/979',
        lat: 37.87,
        lng: 112.55,
        combatants: 'Đại quân Bắc Tống (Tống Thái Tông, Phan Mỹ) vs Quân Bắc Hán (Lưu Kế Nguyên) & Viện binh Nhà Liêu',
        casualties: 'Đánh tan viện binh Liêu ở Bạch Mã Lĩnh; Bắc Hán đầu hàng khép lại thời Thập Quốc',
        summary: 'Mảnh ghép cuối cùng khép lại 72 năm phân liệt Ngũ Đại Thập Quốc.'
      }
    ],
    mapConfig: {
      center: [31.5, 113.5],
      zoom: 5,
      theaters: [
        {
          name: 'Đông Kinh Biện Lương / Khai Phong (Trung tâm Hậu Chu – Bắc Tống)',
          lat: 34.8,
          lng: 114.3,
          radiusKm: 220,
          side: 'A',
          description: 'Đại bản doanh phát động các chiến dịch thống nhất Trung Hoa.'
        },
        {
          name: 'Nam Đường – Ngô Việt – Kinh Sở – Nam Hán (Phương Nam Thập Quốc)',
          lat: 29.0,
          lng: 115.5,
          radiusKm: 450,
          side: 'B',
          description: 'Các vương quốc trù phú phía Nam sông Hoài và Trường Giang.'
        },
        {
          name: 'Bắc Hán (Thái Nguyên, Sơn Tây)',
          lat: 37.87,
          lng: 112.55,
          radiusKm: 150,
          side: 'contested',
          description: 'Pháo đài kiên cố cuối cùng của Thập Quốc được Nhà Liêu hậu thuẫn.'
        }
      ],
      movements: [
        {
          label: '964–965: Quân Tống vượt Tần Lĩnh & Tam Hiệp công diệt Hậu Thục tại Thành Đô trong 66 ngày',
          from: [34.26, 108.94],
          waypoints: [[32.44, 105.84]],
          to: [30.66, 104.06],
          side: 'A',
          year: '965'
        },
        {
          label: '970–971: Phan Mỹ nam tiến vượt Ngũ Lĩnh phá tượng binh hạ Quảng Châu diệt Nam Hán',
          from: [34.8, 114.3],
          waypoints: [[28.2, 112.97], [24.8, 113.59]],
          to: [23.13, 113.26],
          side: 'A',
          year: '971'
        },
        {
          label: '974–975: Đại tướng Tào Bân bắc cầu phao vượt Trường Giang vây hạ kinh đô Kim Lăng diệt Nam Đường',
          from: [34.8, 114.3],
          waypoints: [[32.5, 117.2], [31.68, 118.45]],
          to: [32.06, 118.79],
          side: 'A',
          year: '975'
        },
        {
          label: '979: Tống Thái Tông thân chinh bắc phạt công hạ thành Thái Nguyên tiêu diệt Bắc Hán',
          from: [34.8, 114.3],
          waypoints: [[36.6, 114.48]],
          to: [37.87, 112.55],
          side: 'A',
          year: '979'
        }
      ]
    }
  },
  {
    id: 'jingnan-campaign',
    name: 'Chiến Dịch Tĩnh Nan (Yên Vương Chu Đệ Đoạt Ngôi Minh Huệ Đế)',
    englishName: 'Jingnan Campaign (Ming Dynastic Civil War)',
    eraId: 'medieval',
    scale: 'major',
    region: 'Bắc Bình (Bắc Kinh), Hà Bắc, Sơn Đông (Tế Nam – Đông Xương) & Kinh Đô Nam Kinh',
    startYear: 1399,
    endYear: 1402,
    dateDisplay: '08/1399 – 13/07/1402',
    durationDisplay: '3 năm nội chiến hoàng tộc khốc liệt đầu triều Minh',
    durationDays: 1075,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Quân Tĩnh Nan Của Yên Vương Chu Đệ (Căn cứ Bắc Bình / Bắc Kinh)',
        badge: 'Quân Yên Vương Chu Đệ',
        commanders: [
          'Yên Vương Chu Đệ (Minh Thành Tổ)',
          'Quân sư Đạo Diễn (Diêu Quảng Hiếu)',
          'Hà Gian Vương Trương Ngọc',
          'Đông Bình Vương Chu Năng',
          'Cao Dương Quận Vương Chu Cao Hú',
        ],
        troopStrength: 'Khởi binh chỉ 800 phủ vệ tại Bắc Bình, mở rộng lên ~100.000 – 150.000 tinh binh biên phòng phương Bắc & thiết kỵ Đóa Nhan Tam Vệ',
        casualties: '~60.000 – 80.000 quân Yên tử trận (Đại tướng số 1 Trương Ngọc tử trận khi cứu Chu Đệ ở Đông Xương năm 1400)',
        equipmentLosses: 'Nhiều lần đứng bên bờ diệt vong ở Hà Bắc – Sơn Đông trước khi mạo hiểm đánh thọc thẳng xuống Nam Kinh',
      },
      sideB: {
        name: 'Triều Đình Trung Ương Kiến Văn (Kinh sư Nam Kinh)',
        badge: 'Triều đình Minh Huệ Đế',
        commanders: [
          'Minh Huệ Đế Chu Doãn Văn (Kiến Văn Đế)',
          'Trường Hưng Hầu Cảnh Bính Văn',
          'Tào Quốc Công Lý Cảnh Long',
          'Binh bộ Thượng thư Thiết Huyền (Tử thủ Tế Nam)',
          'Lịch Thành Hầu Thịnh Dung',
          'Hàn lâm Học sĩ Phương Hiếu Nhụ',
        ],
        troopStrength: 'Tổng quân số cả nước >1.000.000 quân Vệ sở (riêng các đạo quân Bắc tiến của Cảnh Bính Văn 130.000, Lý Cảnh Long 500.000 – 600.000 quân)',
        casualties: '>300.000+ quân triều đình tử trận và bị bắt; hàng nghìn đại thần trung kiên tuẫn tiết sau khi Nam Kinh thất thủ',
        equipmentLosses: 'Cung điện Hoàng thành Nam Kinh bốc cháy ngày 13/07/1402, Minh Huệ Đế mất tích bí ẩn',
      },
    },
    stats: {
      totalTroopsMobilized: '~800.000 – 1.000.000 binh sĩ hai bên',
      troopsNumeric: 900000,
      totalDeathsEstimate: '~350.000 – 450.000 quân nhân và dân thường vùng Hà Bắc – Sơn Đông – Hoài Bắc',
      deathsNumeric: 400000,
      civilianToll: 'Đồng bằng Hà Bắc – Sơn Đông bị tàn phá nặng nề sau 3 năm giằng co khiến Minh Thành Tổ sau khi lên ngôi phải tổ chức đại di dân từ Sơn Tây tới khai khẩn lại',
      materialAndEconomicCost: 'Làm thay đổi toàn bộ trục không gian lịch sử Trung Quốc: dẫn tới việc dời thủ đô từ Nam Kinh lên Bắc Kinh (Tử Cấm Thành 1421)',
      dailyDeathRateEstimate: 'Trận Bạch Câu Hà (05/1400): 60 vạn quân Lý Cảnh Long đối đầu 10 vạn quân Yên để lại hơn 10 vạn xác binh sĩ trên cánh đồng',
    },
    weaponsAndTactics: [
      'Kỵ binh đột kích trực diện tinh nhuệ (Chu Đệ và con thứ Chu Cao Hú luôn đi đầu mũi xung phong cùng kỵ binh Mông Cổ Đóa Nhan) kết hợp sử dụng sớm các đơn vị **Hỏa thương – Súng thần cơ** (tiền thân Thần Cơ Doanh đầu tiên thế giới!)',
      'Đòn đánh chiến lược táo bạo bậc nhất lịch sử năm 1402: bỏ qua các thành trì kiên cố ở Sơn Đông (như Tế Nam của Thiết Huyền), phóng thẳng mũi nhọn kỵ binh xuyên Hoài Bắc vượt Trường Giang đánh úp trực tiếp kinh đô Nam Kinh!',
    ],
    causes: 'Sau khi Minh Thái Tổ mất (1398), cháu đích tôn Chu Doãn Văn (Kiến Văn Đế) nghe lời Tề Thái – Hoàng Tử Trừng gấp rút "Triệt phiên" phế bỏ 5 thân vương chú ruột, ép Yên Vương Chu Đệ tại Bắc Bình phải viện dẫn Tổ huấn dựng cờ "Thanh quân trắc, Tĩnh quốc nan" (Dẹp gian thần bên cạnh vua, yên nạn nước) tháng 08/1399.',
    phases: [
      {
        phaseTitle: 'Khởi Binh Bắc Bình, Đánh Bại Cảnh Bính Văn & Đại Phá 50 Vạn Quân Lý Cảnh Long (1399 – 05/1400)',
        period: '08/1399 – 05/1400',
        description: 'Trong khi Vương phi Từ thị huy động vợ lính bảo vệ thành Bắc Bình trước 50 vạn quân Lý Cảnh Long, Chu Đệ thần tốc thu phục kỵ binh Ninh Vương ở Đại Ninh rồi quay về đại phá Lý Cảnh Long tại Trịnh Thôn Bá và Bạch Câu Hà.'
      },
      {
        phaseTitle: 'Bế Tắc Tại Thành Tế Nam Của Thiết Huyền & Thất Bại Đông Xương (05/1400 – 1401)',
        period: '05/1400 – 1401',
        description: 'Quan văn Thiết Huyền cùng tướng Thịnh Dung bảo vệ ngoan cường thành Tế Nam (treo bài vị Minh Thái Tổ trên mặt thành ngăn pháo quân Yên!). Cuối năm 1400 Thịnh Dung đại thắng trận Đông Xương suýt bắt được Chu Đệ (Trương Ngọc tử trận để cứu chúa).'
      },
      {
        phaseTitle: 'Mũi Thọc Sâu Trực Chỉ Nam Kinh & Chuyển Đổi Sang Kỷ Nguyên Vĩnh Lạc (12/1401 – 07/1402)',
        period: '12/1401 – 13/07/1402',
        description: 'Nghe mưu kế thần cơ của hòa thượng Đạo Diễn ("Đừng đánh thành trì lẻ, hãy đánh thẳng vào Kinh sư chỗ rỗng!"), đầu năm 1402 Chu Đệ phóng kỵ binh vòng qua Sơn Đông thắng trận Linh Bích, vượt Trường Giang ở Trấn Giang. Ngày 13/07/1402 Lý Cảnh Long mở Kim Xuyên Môn đầu hàng, Chu Đệ lên ngôi Minh Thành Tổ (niên hiệu Vĩnh Lạc).'
      }
    ],
    outcome: 'Thắng lợi hoàn toàn nhưng đầy mạo hiểm của Yên Vương Chu Đệ — trường hợp phiên vương khởi binh địa phương lật đổ hoàng đế trung ương thành công hiếm hoi nhất lịch sử Trung Quốc.',
    historicalImpact: 'Mở ra "Vĩnh Lạc thịnh thế": xây dựng Tử Cấm Thành dời đô lên Bắc Kinh (1421), biên soạn Vĩnh Lạc Đại Điển, 7 chuyến hạ Tây Dương của Trịnh Hòa (và cả cuộc xâm lược nước Đại Ngu nhà Hồ năm 1406–1407).',
    keyBattles: [
      {
        name: 'Đại chiến Sông Bạch Câu Hà (Bảo Định, Hà Bắc)',
        date: '05/1400',
        lat: 39.13,
        lng: 116.05,
        combatants: '~100.000 quân Yên (Chu Đệ, Chu Cao Hú) vs ~600.000 đại quân triều đình (Lý Cảnh Long)',
        casualties: '>100.000 quân triều đình tử trận và đầu hàng, Lý Cảnh Long tháo chạy về Sơn Đông',
        summary: 'Đập tan đợt tổng tấn công quy mô lớn nhất của triều đình Nam Kinh.'
      },
      {
        name: 'Cuộc Bảo vệ Thành Tế Nam & Trận Đông Xương (Sơn Đông)',
        date: '05 – 12/1400',
        lat: 36.65,
        lng: 117.0,
        combatants: 'Quân giữ thành (Thiết Huyền & Thịnh Dung) vs Chủ lực Quân Yên (Chu Đệ, Trương Ngọc)',
        casualties: 'Đại tướng Trương Ngọc và hàng vạn quân Yên tử trận ở Đông Xương (Liêu Thành)',
        summary: 'Thất bại nặng nề nhất của Chu Đệ buộc ông phải đổi sang chiến lược bỏ qua Sơn Đông đánh thẳng Nam Kinh.'
      },
      {
        name: 'Trận Linh Bích & Vượt Trường Giang Hạ Nam Kinh',
        date: '04 – 13/07/1402',
        lat: 32.06,
        lng: 118.79,
        combatants: 'Chủ lực Quân Yên (Chu Đệ, Chu Năng) vs Quân Nam Kinh (Bình Bảo Nhi, Hà Phúc, Lý Cảnh Long)',
        casualties: '100.000 quân triều đình bị bắt ở Linh Bích; cổng Kim Xuyên Môn Nam Kinh mở toang ngày 13/07/1402',
        summary: 'Đòn thọc sâu chớp nhoáng định đoạt ngôi Hoàng đế Đại Minh.'
      }
    ],
    mapConfig: {
      center: [35.8, 117.2],
      zoom: 5,
      theaters: [
        {
          name: 'Căn cứ Yên Vương Bắc Bình (Bắc Kinh) & Đại Ninh',
          lat: 39.9,
          lng: 116.4,
          radiusKm: 200,
          side: 'A',
          description: 'Pháo đài phương Bắc nơi Chu Đệ và Quân sư Đạo Diễn phát động Chiến dịch Tĩnh Nan.'
        },
        {
          name: 'Chiến trường Sơn Đông (Tế Nam – Đông Xương – Đức Châu)',
          lat: 36.65,
          lng: 116.5,
          radiusKm: 180,
          side: 'contested',
          description: 'Nút chặn kiên cố của Thiết Huyền và Thịnh Dung suốt năm 1400–1401.'
        },
        {
          name: 'Kinh sư Nam Kinh (Trung tâm Triều đình Kiến Văn)',
          lat: 32.06,
          lng: 118.79,
          radiusKm: 190,
          side: 'B',
          description: 'Kinh đô nhà Minh bị bỏ trống phòng ngự khi quân Yên vượt Trường Giang năm 1402.'
        }
      ],
      movements: [
        {
          label: '1399–1400: Quân triều đình Lý Cảnh Long từ Nam Kinh bắc tiến vây Bắc Bình rồi thảm bại ở Bạch Câu Hà',
          from: [32.06, 118.79],
          waypoints: [[34.26, 117.2], [36.65, 117.0]],
          to: [39.13, 116.05],
          side: 'B',
          year: '1399–1400'
        },
        {
          label: '1402: Chu Đệ bỏ vòng qua pháo đài Tế Nam, phóng kỵ binh thắng Linh Bích, vượt Trường Giang đánh thẳng Nam Kinh',
          from: [39.9, 116.4],
          waypoints: [[37.74, 115.7], [34.5, 116.2], [33.55, 117.55], [32.2, 119.45]],
          to: [32.06, 118.79],
          side: 'A',
          year: '1402'
        }
      ]
    }
  },
  {
    id: 'pearl-harbor-pacific-opening',
    name: 'Trận Tập Kích Trân Châu Cảng & Khai Màn Chiến Trường Thái Bình Dương',
    englishName: 'Attack on Pearl Harbor & Opening Pacific Carrier Campaigns (1941–1942)',
    eraId: 'twentieth-century',
    scale: 'world',
    region: 'Quần đảo Hawaii (Trân Châu Cảng), Bắc – Trung Thái Bình Dương, Tokyo, Biển San Hô & Đảo Midway',
    startYear: 1941,
    endYear: 1942,
    dateDisplay: '07/12/1941 – 07/06/1942',
    durationDisplay: '6 tháng xoay chuyển lịch sử hải chiến tàu sân bay hiện đại (Trân Châu Cảng: 110 phút sáng 07/12/1941)',
    durationDays: 183,
    status: 'concluded',
    belligerents: {
      sideA: {
        name: 'Hạm Đội Thái Bình Dương Hoa Kỳ & Đồng Minh',
        badge: 'Hải – Không quân Hoa Kỳ',
        commanders: [
          'Thủy sư Đô đốc Chester W. Nimitz',
          'Đô đốc Raymond A. Spruance',
          'Đô đốc Frank Jack Fletcher',
          'Đô đốc Husband E. Kimmel',
          'Trung tướng Walter Short',
          'Trung tá Không quân Jimmy Doolittle',
        ],
        troopStrength: 'Tại Trân Châu Cảng (07/12/1941): 8 thiết giáp hạm, ~90 tàu chiến, 390 máy bay; tại Midway (06/1942): 3 tàu sân bay (Enterprise, Hornet, Yorktown) & 360 máy bay',
        casualties: 'Trân Châu Cảng: 2.403 quân nhân & dân thường Mỹ thiệt mạng (riêng thiết giáp hạm USS Arizona 1.177 thủy thủ), 1.178 bị thương; Midway: 307 tử trận',
        equipmentLosses: 'Trân Châu Cảng: 4 thiết giáp hạm chìm, 4 hư hại nặng, 188 máy bay bị phá hủy (nhưng cả 3 tàu sân bay Mỹ đều không có mặt ở cảng!); Midway: mất 1 tàu sân bay USS Yorktown',
      },
      sideB: {
        name: 'Hải Quân Liên Hợp Đế Quốc Nhật Bản (Lực lượng Cơ động Tàu sân bay Kidō Butai)',
        badge: 'Hạm đội Liên hợp Nhật Bản',
        commanders: [
          'Thủy sư Đô đốc Yamamoto Isoroku',
          'Phó Đô đốc Nagumo Chūichi',
          'Trung tá Không quân Hải quân Fuchida Mitsuo',
          'Chuẩn Đô đốc Yamaguchi Tamon',
          'Thiếu tướng Tham mưu Không quân Genda Minoru',
        ],
        troopStrength: 'Tập kích Trân Châu Cảng: 6 tàu sân bay hạng nặng (Akagi, Kaga, Sōryū, Hiryū, Shōkaku, Zuikaku), 414 máy bay (353 chiếc xuất kích 2 đợt) & 5 tàu ngầm bỏ túi',
        casualties: 'Trân Châu Cảng: chỉ 64 phi công & thủy thủ tử trận; nhưng 6 tháng sau tại Midway mất 3.057 phi công và thủy thủ thiện chiến nhất (Chuẩn Đô đốc Yamaguchi Tamon tuẫn tiết theo tàu Hiryū)',
        equipmentLosses: 'Trân Châu Cảng: mất 29 máy bay & 5 tàu ngầm bỏ túi; tại Midway (04/06/1942): mất trọn 4 tàu sân bay chủ lực Akagi, Kaga, Sōryū, Hiryū và 248 máy bay!',
      },
    },
    stats: {
      totalTroopsMobilized: '~250.000 thủy thủ, phi công hải quân và lực lượng đồn trú Thái Bình Dương',
      troopsNumeric: 250000,
      totalDeathsEstimate: '~7.500 – 8.500 quân nhân & dân thường trong các chiến dịch tàu sân bay mở màn (mở đầu Mặt trận Thái Bình Dương 3,5 năm >6 triệu người chết)',
      deathsNumeric: 8000,
      civilianToll: '68 dân thường tại Honolulu thiệt mạng sáng Chủ nhật 07/12/1941 — "Ngày ô nhục sẽ còn bị ghi nhớ mãi" (Tổng thống FDR)',
      materialAndEconomicCost: 'Đánh thức "Người khổng lồ đang ngủ" Hoa Kỳ: nền công nghiệp Mỹ lập tức chuyển sang tổng động viên sản xuất 150+ tàu sân bay và gần 300.000 máy bay trong 4 năm!',
      dailyDeathRateEstimate: 'Sáng 07/12/1941 (07:48 – 09:45 giờ Hawaii): Chỉ trong 110 phút không kích, 2.403 người Mỹ thiệt mạng; ngày 04/06/1942 tại Midway: chỉ trong 5 phút bổ nhào ("Five Fateful Minutes"), phi đội SBD Dauntless Mỹ đốt cháy 3 tàu sân bay Nhật!',
    },
    weaponsAndTactics: [
      'Cách mạng **Chiến tranh Tàu sân bay (Carrier Warfare)** chấm dứt kỷ nguyên Thiết giáp hạm pháo lớn: Nhật cải tiến ngư lôi gắn vây gỗ ổn định để phóng được ở vùng nước nông chỉ sâu 12 mét của Trân Châu Cảng, kết hợp tiêm kích linh hoạt Mitsubishi A6M Zero ("Tora! Tora! Tora!")',
      'Trận Hải chiến đầu tiên trong lịch sử mà hai hạm đội không hề nhìn thấy nhau bằng mắt thường (**Biển San Hô 05/1942**) và đòn giải mã tình báo mật mã **JN-25 (Trạm HYPO)** giúp Đô đốc Nimitz – Spruance phục kích chí mạng Kidō Butai tại **Midway (06/1942)**',
    ],
    causes: 'Nhằm bảo đảm nguồn dầu mỏ Đông Nam Á sau lệnh cấm vận dầu mỏ của Mỹ (07/1941), Đô đốc Yamamoto Isoroku vạch kế hoạch đánh phủ đầu tê liệt Hạm đội Thái Bình Dương Mỹ tại Hawaii để giành 6 tháng tự do hành động.',
    phases: [
      {
        phaseTitle: 'Hành Quân Bí Mật Bắc Thái Bình Dương & Sáng Chủ Nhật Đẫm Máu Trân Châu Cảng (26/11 – 07/12/1941)',
        period: '26/11 – 07/12/1941',
        description: 'Từ vịnh Hitokappu (quần đảo Kuril), 6 tàu sân bay của Nagumo giữ im lặng vô tuyến tuyệt đối vượt 6.500 km Bắc Thái Bình Dương đầy sương mù. Lúc 07:48 sáng 07/12/1941, Trung tá Fuchida Mitsuo phát tín hiệu "Tora! Tora! Tora!" dẫn 353 máy bay đánh chìm hàng thiết giáp hạm Battleship Row. Tuy nhiên, Nagumo hủy đợt không kích thứ 3 nên kho nhiên liệu 4,5 triệu thùng dầu, xưởng sửa chữa tàu và 3 tàu sân bay Mỹ vẫn nguyên vẹn!'
      },
      {
        phaseTitle: 'Không Kích Báo Thù Doolittle Vào Tokyo & Hải Chiến Biển San Hô (04 – 05/1942)',
        period: '04 – 05/1942',
        description: 'Ngày 18/04/1942, 16 máy bay ném bom hạng trung B-25 của Trung tá Jimmy Doolittle cất cánh táo bạo từ tàu sân bay USS Hornet ném bom ngay thủ đô Tokyo gây chấn động tâm lý giới lãnh đạo Nhật. Tháng 05/1942 Hải chiến Biển San Hô chặn đứng mũi đổ bộ Port Moresby và loại vòng chiến 2 tàu sân bay Shōkaku – Zuikaku.'
      },
      {
        phaseTitle: 'Bước Ngoặt Lịch Sử Tại Đảo Midway — Phục Kích Hủy Diệt Kidō Butai (04 – 07/06/1942)',
        period: '04 – 07/06/1942',
        description: 'Nhờ giải mã JN-25 xác định mục tiêu "AF" chính là đảo Midway, Đô đốc Nimitz cử Spruance và Fletcher mai phục ở Đông Bắc đảo. Lúc 10:22 sáng 04/06/1942, các phi đội bổ nhào SBD Dauntless từ Enterprise và Yorktown lao xuống đúng lúc sàn tàu Nhật đầy bom và xăng, đánh chìm cả 4 tàu sân bay Akagi, Kaga, Sōryū, Hiryū — tước vĩnh viễn quyền chủ động chiến lược của Nhật ở Thái Bình Dương.'
      }
    ],
    outcome: 'Trân Châu Cảng là thắng lợi chiến thuật chớp nhoáng nhưng sai lầm chiến lược chí mạng của Nhật Bản: đưa Hoa Kỳ chính thức tham chiến Thế chiến II và chỉ 6 tháng sau Hải quân Nhật mất lực lượng tàu sân bay nòng cốt tại Midway.',
    historicalImpact: 'Biến Thế chiến II thành cuộc xung đột toàn cầu thực sự trên cả hai đại dương, xác lập tàu sân bay là vũ khí thống trị đại dương thế kỷ 20–21 và mở đường cho chiến thắng của khối Đồng Minh năm 1945.',
    keyBattles: [
      {
        name: 'Cuộc Tập kích Bất ngờ Trân Châu Cảng (Oahu, Hawaii)',
        date: '07/12/1941',
        lat: 21.365,
        lng: 202.05,
        combatants: '353 máy bay từ 6 tàu sân bay Nhật (Nagumo, Fuchida) vs Hạm đội Thái Bình Dương Mỹ tại cảng (Kimmel, Short)',
        casualties: 'Mỹ: 2.403 người chết, 4 thiết giáp hạm chìm, 188 máy bay bị phá hủy • Nhật: mất 29 máy bay, 64 người chết',
        summary: 'Đòn đánh bất ngờ nổi tiếng nhất lịch sử hải quân hiện đại kéo Hoa Kỳ bước vào Thế chiến II.'
      },
      {
        name: 'Phi vụ Không kích Doolittle Vào Thủ đô Tokyo',
        date: '18/04/1942',
        lat: 35.68,
        lng: 139.76,
        combatants: '16 máy bay ném bom lục quân B-25 Mitchell cất cánh từ tàu sân bay USS Hornet (Jimmy Doolittle) vs Phòng không Tokyo',
        casualties: 'Vực dậy tinh thần toàn nước Mỹ và thúc đẩy Yamamoto nóng vội mở chiến dịch Midway',
        summary: 'Đòn phản kích tâm lý táo bạo đầu tiên của Mỹ ngay trên bầu trời thủ đô Nhật Bản.'
      },
      {
        name: 'Hải chiến Biển San Hô (Đông Bắc Australia)',
        date: '04 – 08/05/1942',
        lat: -15.2,
        lng: 155.0,
        combatants: '2 tàu sân bay Mỹ Lexington & Yorktown (Fletcher) vs 3 tàu sân bay Nhật Shōkaku, Zuikaku, Shōhō',
        casualties: 'Mỹ mất tàu sân bay Lexington • Nhật mất tàu Shōhō, 2 tàu lớn Shōkaku – Zuikaku hỏng/mất phi đội không kịp dự trận Midway!',
        summary: 'Trận hải chiến đầu tiên trong lịch sử nhân loại đấu hoàn toàn bằng máy bay ngoài tầm nhìn của tàu chiến.'
      },
      {
        name: 'Đại Hải chiến Bước ngoặt Đảo Midway (Trung Thái Bình Dương)',
        date: '04 – 07/06/1942',
        lat: 28.207,
        lng: 182.627,
        combatants: '3 tàu sân bay Mỹ Enterprise, Hornet, Yorktown (Nimitz, Spruance, Fletcher) vs 4 tàu sân bay chủ lực Nhật (Yamamoto, Nagumo, Yamaguchi)',
        casualties: 'Nhật mất toàn bộ 4 tàu sân bay hạng nặng (Akagi, Kaga, Sōryū, Hiryū) & 3.057 người • Mỹ mất tàu Yorktown & 307 người',
        summary: 'Bước ngoặt vĩ đại nhất Mặt trận Thái Bình Dương đúng 6 tháng sau Trân Châu Cảng.'
      }
    ],
    mapConfig: {
      center: [21.0, 172.0],
      zoom: 3,
      theaters: [
        {
          name: 'Căn cứ Trân Châu Cảng (Oahu, Hawaii) & Đảo Midway',
          lat: 24.5,
          lng: 193.0,
          radiusKm: 1150,
          side: 'A',
          description: 'Đại bản doanh Hạm đội Thái Bình Dương Hoa Kỳ tại Hawaii và tiền đồn phòng thủ Midway.'
        },
        {
          name: 'Quần đảo Chính quốc Nhật Bản & Vịnh Hitokappu',
          lat: 37.5,
          lng: 141.0,
          radiusKm: 950,
          side: 'B',
          description: 'Căn cứ xuất phát của Hạm đội Liên hợp Nhật Bản và mục tiêu phi vụ Doolittle Raid.'
        },
        {
          name: 'Vùng Chiến sự Biển San Hô – Nam Thái Bình Dương',
          lat: -15.2,
          lng: 155.0,
          radiusKm: 850,
          side: 'contested',
          description: 'Mặt trận tàu sân bay ngăn chặn bước tiến phương Nam của Nhật tháng 05/1942.'
        }
      ],
      movements: [
        {
          label: '11–12/1941: Lực lượng Tàu sân bay Kidō Butai của Nagumo từ vịnh Hitokappu bí mật băng qua Bắc Thái Bình Dương tập kích Trân Châu Cảng',
          from: [44.95, 147.62],
          waypoints: [[43.2, 165.0], [40.0, 182.0], [31.0, 200.5]],
          to: [21.365, 202.05],
          side: 'B',
          year: '12/1941'
        },
        {
          label: '04/1942: Tàu sân bay USS Hornet vượt Trung Thái Bình Dương phóng 16 máy bay B-25 Doolittle không kích Tokyo',
          from: [21.365, 202.05],
          waypoints: [[31.0, 184.0], [36.0, 162.0], [36.2, 151.0]],
          to: [35.68, 139.76],
          side: 'A',
          year: '04/1942'
        },
        {
          label: '06/1942: Hạm đội Mỹ từ Trân Châu Cảng cơ động mai phục tiêu diệt 4 tàu sân bay Nhật tại vùng biển Midway',
          from: [21.365, 202.05],
          waypoints: [[26.5, 192.0]],
          to: [28.207, 182.627],
          side: 'A',
          year: '06/1942'
        }
      ]
    }
  }
];

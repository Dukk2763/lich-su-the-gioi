import { EXTRA_TACTICAL_SCENARIOS_PART1 } from './extraTacticalScenariosPart1';
import { EXTRA_TACTICAL_SCENARIOS_PART2 } from './extraTacticalScenariosPart2';

export type TacticalUnitType =
  | 'infantry'
  | 'cavalry'
  | 'navy'
  | 'artillery'
  | 'ambush-trap'
  | 'fortress'
  | 'armor-air';

export interface TacticalPhaseVector {
  side: 'A' | 'B';
  unitLabel: string;
  unitType: TacticalUnitType;
  from: [number, number];
  waypoints?: [number, number][];
  to: [number, number];
}

export interface TacticalPhaseZone {
  label: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  side: 'A' | 'B' | 'trap' | 'clash';
}

export interface TacticalBattlePhase {
  phaseNumber: number;
  timeStamp: string;
  title: string;
  tacticalSummary: string;
  keyManeuver: string;
  sideAStrengthLabel: string;
  sideBStrengthLabel: string;
  sideAMomentumPct: number; // 0..100 tactical initiative / morale meter
  focusCenter?: [number, number];
  focusZoom?: number;
  vectors: TacticalPhaseVector[];
  zones: TacticalPhaseZone[];
}

export interface TacticalBattleScenario {
  id: string;
  title: string;
  shortTitle: string;
  dateDisplay: string;
  yearNumeric: number;
  theaterRegion: 'vietnam' | 'east-asia' | 'europe-mediterranean';
  relatedWarId: string;
  countryIsos: string[];
  defaultCenter: [number, number];
  defaultZoom: number;
  sideAName: string;
  sideACommander: string;
  sideBName: string;
  sideBCommander: string;
  decisiveFactor: string;
  phases: TacticalBattlePhase[];
}

const CORE_TACTICAL_BATTLE_SCENARIOS: TacticalBattleScenario[] = [
  {
    id: 'bach-dang-938-replay',
    title: 'Sa Bàn Đại Chiến Sông Bạch Đằng (11/938) — Trận Địa Cọc Ngầm Của Ngô Quyền',
    shortTitle: 'Bạch Đằng 938 (Ngô Quyền)',
    dateDisplay: 'Tháng 11/938',
    yearNumeric: 938,
    theaterRegion: 'vietnam',
    relatedWarId: 'bach-dang-938',
    countryIsos: ['VNM', 'CHN'],
    defaultCenter: [20.9, 106.76],
    defaultZoom: 12,
    sideAName: 'Quân dân Tĩnh Hải Quân (Đại Việt tiền khởi)',
    sideACommander: 'Tiết độ sứ Ngô Quyền, Dương Tam Kha, Nguyễn Tất Tố',
    sideBName: 'Đạo quân xâm lược Nam Hán',
    sideBCommander: 'Hoằng Tháo (Lưu Hồng Tháo) — Thái tử Nam Hán',
    decisiveFactor:
      'Kết hợp hoàn hảo quy luật thủy triều lên xuống mạnh vùng cửa biển Đông Bắc với bãi cọc gỗ lim bịt sắt nhọn cắm ngầm và chiến thuật thuyền nhẹ nhử địch.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Trước giờ giao chiến • Khi triều cạn',
        title: 'Bố trí bãi cọc gỗ bịt sắt & hai cánh quân mai phục hai bờ cửa sông',
        tacticalSummary:
          'Ngô Quyền huy động quân dân đẵn hàng nghìn cây gỗ lớn vạt nhọn đầu bịt sắt, đóng ngầm dày đặc ngang cửa sông Bạch Đằng nơi thủy triều dâng sẽ che khuất hoàn toàn; cánh bộ-thủy tinh nhuệ của Dương Tam Kha và Đỗ Cảnh Thạc phục sẵn sau các dãy núi đá vôi hai bờ.',
        keyManeuver: 'Thiết lập bẫy địa hình thủy văn bất đối xứng khóa chặt cửa biển.',
        sideAStrengthLabel: '~25.000 quân tinh nhuệ & hơn 200 thuyền nhẹ',
        sideBStrengthLabel: '~20.000 thủy quân & hàng trăm thuyền chiến đáy sâu',
        sideAMomentumPct: 58,
        focusCenter: [20.89, 106.75],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Cánh mai phục tả ngạn Dương Tam Kha',
            unitType: 'infantry',
            from: [20.95, 106.72],
            to: [20.91, 106.74],
          },
          {
            side: 'A',
            unitLabel: 'Cánh mai phục hữu ngạn Ngô Xương Ngập',
            unitType: 'infantry',
            from: [20.85, 106.7],
            to: [20.87, 106.73],
          },
        ],
        zones: [
          {
            label: 'Trận địa cọc gỗ bịt sắt ngầm ngang cửa sông Bạch Đằng',
            lat: 20.89,
            lng: 106.755,
            radiusMeters: 2200,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Đỉnh triều cường buổi sáng',
        title: 'Thuyền nhẹ Nguyễn Tất Tố khiêu chiến, giả thua nhử hạm đội Hoằng Tháo vượt bãi cọc',
        tacticalSummary:
          'Khi nước triều dâng cao mênh mông che lấp toàn bộ đầu cọc sắt, hạm đội thuyền chiến lớn ("lâu thuyền") của Thái tử Nam Hán Hoằng Tháo tiến vào từ vịnh Hạ Long. Tướng Nguyễn Tất Tố chỉ huy đội thuyền nhẹ bơi chèo cực nhanh ra đánh nhử rồi vờ rút chạy về thượng lưu khiến Hoằng Tháo kiêu ngạo dốc toàn lực đuổi theo qua khỏi bãi cọc.',
        keyManeuver: 'Dụ hạm đội thuyền nặng đối phương vượt qua tuyến cọc ngầm đúng đỉnh triều.',
        sideAStrengthLabel: ' ~24.800 quân (bảo toàn chủ lực)',
        sideBStrengthLabel: '~20.000 quân lọt trọn vào túi phục kích',
        sideAMomentumPct: 68,
        focusCenter: [20.89, 106.77],
        focusZoom: 12,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Hạm đội lâu thuyền Hoằng Tháo tràn vào cửa sông',
            unitType: 'navy',
            from: [20.84, 106.84],
            waypoints: [[20.87, 106.79]],
            to: [20.905, 106.735],
          },
          {
            side: 'A',
            unitLabel: 'Đội thuyền nhẹ Nguyễn Tất Tố vừa đánh vừa lùi nhử địch',
            unitType: 'navy',
            from: [20.88, 106.78],
            to: [20.92, 106.71],
          },
        ],
        zones: [
          {
            label: 'Bãi cọc ngầm nằm khuất dưới mặt nước triều cường',
            lat: 20.89,
            lng: 106.755,
            radiusMeters: 2200,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Nước ròng rút gấp • Giờ quyết định',
        title: 'Ngô Quyền phát lệnh tổng phản công — Thuyền lớn Nam Hán vỡ nát trên hàng nghìn cọc sắt!',
        tacticalSummary:
          'Ngay khoảnh khắc thủy triều bắt đầu rút mạnh, Ngô Quyền phất cờ tổng tiến công từ thượng lưu ép thẳng xuống, đồng thời hai cánh quân phục hai bờ đổ ra bắn tên rợp trời. Quân Nam Hán hoảng loạn quay đầu tháo chạy ra biển đúng lúc nước rút lộ hàng cọc nhọn: lâu thuyền nặng va trực diện vào cọc bị đâm thủng đáy, lật úp hàng loạt!',
        keyManeuver: 'Phản kích nghịch hướng dòng nước rút đẩy toàn bộ chiến thuyền địch dồn vào cọc nhọn.',
        sideAStrengthLabel: '~24.000 quân chia 3 mũi hợp vây',
        sideBStrengthLabel: '>50% chiến thuyền đắm tại chỗ, đội hình tan rã',
        sideAMomentumPct: 92,
        focusCenter: [20.895, 106.75],
        focusZoom: 13,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Chủ lực thủy quân Ngô Quyền đánh ép từ thượng lưu',
            unitType: 'navy',
            from: [20.93, 106.7],
            to: [20.895, 106.75],
          },
          {
            side: 'A',
            unitLabel: 'Cánh tả ngạn & hữu ngạn khóa hai sườn sông',
            unitType: 'infantry',
            from: [20.915, 106.74],
            to: [20.892, 106.755],
          },
          {
            side: 'B',
            unitLabel: 'Thuyền Nam Hán tháo chạy đâm thẳng vào bãi cọc sắt',
            unitType: 'navy',
            from: [20.905, 106.735],
            to: [20.888, 106.758],
          },
        ],
        zones: [
          {
            label: 'Tâm điểm hủy diệt hạm đội Nam Hán trên bãi cọc lộ thiên',
            lat: 20.89,
            lng: 106.755,
            radiusMeters: 2000,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Chiều muộn • Toàn thắng chỉ trong 1 con nước triều',
        title: 'Chém chết chủ tướng Hoằng Tháo — Mở ra kỷ nguyên Độc lập Tự chủ lâu dài của dân tộc',
        tacticalSummary:
          'Quá nửa đạo quân Nam Hán chết đuối và tử trận trên sông, Thái tử Hoằng Tháo bị bắt giết ngay tại trận. Vua Nam Hán Lưu Cung đang đóng quân tiếp ứng ở biên giới Hải Môn nghe tin con trai tử trận kinh hoàng thu quân rút về Quảng Châu. Mùa xuân năm 939, Ngô Quyền xưng Vương đóng đô ở Cổ Loa, chấm dứt vĩnh viễn hơn 1.000 năm Bắc thuộc!',
        keyManeuver: 'Tiêu diệt hoàn toàn bộ chỉ huy viễn chinh khiến cánh hậu viện tự tan rã.',
        sideAStrengthLabel: 'Toàn thắng vang dội, tổn thất rất thấp',
        sideBStrengthLabel: 'Hoằng Tháo tử trận, >10.000 quân thiệt mạng',
        sideAMomentumPct: 100,
        focusCenter: [20.89, 106.76],
        focusZoom: 12,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Tàn quân Nam Hán tháo chạy ra vịnh Bắc Bộ',
            unitType: 'navy',
            from: [20.885, 106.765],
            to: [20.83, 106.85],
          },
        ],
        zones: [
          {
            label: 'Cửa sông Bạch Đằng sạch bóng quân xâm lược',
            lat: 20.89,
            lng: 106.755,
            radiusMeters: 2400,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'nhu-nguyet-1077-replay',
    title: 'Sa Bàn Phòng Tuyến Sông Như Nguyệt (1077) — Lý Thường Kiệt Đại Phá Quân Tống',
    shortTitle: 'Sông Như Nguyệt 1077 (Lý Thường Kiệt)',
    dateDisplay: 'Tháng 01 – 03/1077',
    yearNumeric: 1077,
    theaterRegion: 'vietnam',
    relatedWarId: 'song-dai-viet-war-1075',
    countryIsos: ['VNM', 'CHN'],
    defaultCenter: [21.22, 106.02],
    defaultZoom: 11,
    sideAName: 'Đại Việt (Triều Lý Nhân Tông)',
    sideACommander: 'Thái úy Lý Thường Kiệt, Hoàng Chân, Chiêu Văn, Lý Kế Nguyên',
    sideBName: 'Đạo quân viễn chinh Bắc Tống',
    sideBCommander: 'Chiêu thảo sứ Quách Quỳ & Phó tướng Triệu Tiết',
    decisiveFactor:
      'Chặt đứt thủy quân tiếp vận ngoài biển khiến 10 vạn lục quân Tống thiếu cầu phao vượt sông, dựng chiến lũy sông Cầu kiên cố, khích lệ sĩ khí bằng bài thơ thần "Nam quốc sơn hà" rồi bất ngờ vượt sông phản kích ban đêm.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Tháng 01/1077 • Chặn đứng cánh thủy quân & dựng lũy sông Cầu',
        title: 'Lý Kế Nguyên đánh bại thủy quân Tống ngoài biển — Lục quân Quách Quỳ bị chặn trước sông Như Nguyệt',
        tacticalSummary:
          'Lý Thường Kiệt bố trí Lý Kế Nguyên chặn đánh thủy quân Dương Tùng Tiên ngoài vùng biển Vĩnh An – Đông Kênh khiến thủy bộ quân Tống mất liên lạc. Dọc bờ Nam sông Như Nguyệt (sông Cầu), quân dân Đại Việt đắp lũy đất cao cắm cọc tre dày nhiều tầng dài hơn 30 km bảo vệ cửa ngõ Thăng Long.',
        keyManeuver: 'Chia cắt hoàn toàn thủy – bộ của địch, biến sông Cầu thành hào thiên nhiên bất khả xâm phạm.',
        sideAStrengthLabel: '~60.000 chủ lực + hàng trăm chiến thuyền dọc sông Cầu',
        sideBStrengthLabel: '~100.000 quân chính quy + 200.000 dân phu vận lương',
        sideAMomentumPct: 55,
        focusCenter: [21.22, 106.01],
        focusZoom: 11,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Đại quân Quách Quỳ – Triệu Tiết tiến xuống bờ Bắc sông Cầu',
            unitType: 'infantry',
            from: [21.34, 106.08],
            to: [21.245, 106.02],
          },
          {
            side: 'A',
            unitLabel: 'Chủ lực Lý Thường Kiệt trấn giữ chiến lũy bờ Nam',
            unitType: 'fortress',
            from: [21.14, 105.97],
            to: [21.21, 106.01],
          },
        ],
        zones: [
          {
            label: 'Chiến lũy tre & hào chông bờ Nam sông Như Nguyệt',
            lat: 21.215,
            lng: 106.015,
            radiusMeters: 4500,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Tháng 02/1077 • Bẻ gãy mũi đột kích cầu phao Miêu Lý',
        title: 'Bao vây tiêu diệt cánh tiên phong Miêu Lý vượt bến Như Nguyệt',
        tacticalSummary:
          'Nóng lòng vượt sông đánh Thăng Long, tướng tiên phong Tống là Miêu Lý bắc cầu phao liều lĩnh đưa 2.000 quân tinh nhuệ chọc thủng một đoạn lũy tiến về phía Gia Lâm. Lý Thường Kiệt lập tức tung kỵ bộ phục binh cắt đứt đường lui ở bờ sông, ép quân Miêu Lý phải mở đường máu tháo chạy về bờ Bắc tổn thất nặng.',
        keyManeuver: 'Nhử mũi đột kích cô lập vào sâu rồi khóa chặt đầu cầu vượt sông.',
        sideAStrengthLabel: '~58.000 quân giữ vững toàn tuyến phòng ngự',
        sideBStrengthLabel: 'Mũi đột kích Miêu Lý & Vương Tiến đại bại',
        sideAMomentumPct: 68,
        focusCenter: [21.22, 106.03],
        focusZoom: 12,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Mũi đột kích Miêu Lý vượt bến Như Nguyệt',
            unitType: 'cavalry',
            from: [21.245, 106.03],
            to: [21.19, 106.02],
          },
          {
            side: 'A',
            unitLabel: 'Quân Đại Việt phản kích khóa hậu bến đò',
            unitType: 'infantry',
            from: [21.2, 105.98],
            to: [21.215, 106.028],
          },
        ],
        zones: [
          {
            label: 'Trận diệt cánh đột kích Miêu Lý bờ Nam sông Cầu',
            lat: 21.205,
            lng: 106.025,
            radiusMeters: 2500,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Cuối xuân 1077 • Đêm vang bài thơ thần & Đại phản công tập kích trại Tống',
        title: '"Nam quốc sơn hà Nam đế cư" — Lý Thường Kiệt xua đại quân vượt sông đánh úp doanh trại Triệu Tiết!',
        tacticalSummary:
          'Sau hơn một tháng giằng co, quân Tống cạn lương thực và mắc dịch bệnh chết quá nửa. Đêm tối tại đền Trương Hống – Trương Hát vang lên lời thơ thần "Nam quốc sơn hà" làm sĩ khí quân Nam tăng vọt. Nắm đúng thời cơ, Lý Thường Kiệt tung hai mũi thủy quân vượt sông trong đêm đánh thẳng vào doanh trại Phó tướng Triệu Tiết ở bờ Bắc, tiêu diệt trên một nửa quân số địch!',
        keyManeuver: 'Tâm lý chiến nâng cao sĩ khí kết hợp tập kích ban đêm vào điểm yếu sườn Đông quân Tống.',
        sideAStrengthLabel: 'Hai cánh quân Hoàng Chân – Chiêu Văn & đại quân vượt sông',
        sideBStrengthLabel: 'Quá nửa số quân Tống tử trận & chết bệnh, lương thảo cạn kiệt',
        sideAMomentumPct: 90,
        focusCenter: [21.24, 106.02],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Mũi phản công đêm đánh thẳng doanh trại Triệu Tiết',
            unitType: 'navy',
            from: [21.21, 106.04],
            to: [21.255, 106.055],
          },
          {
            side: 'A',
            unitLabel: 'Mũi tiến công kiềm chế đại bản doanh Quách Quỳ',
            unitType: 'navy',
            from: [21.215, 105.98],
            to: [21.25, 105.99],
          },
        ],
        zones: [
          {
            label: 'Doanh trại Triệu Tiết bị đánh sập trong đêm',
            lat: 21.255,
            lng: 106.055,
            radiusMeters: 3000,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Tháng 03/1077 • Chủ động "Dùng biện sĩ bàn hòa, không nhọc tướng tá"',
        title: 'Quách Quỳ vội vã chấp nhận giảng hòa rút quân — Đại Việt thu phục các châu Quảng Nguyên',
        tacticalSummary:
          'Dù đang thắng lớn, Lý Thường Kiệt sáng suốt cử Kiều Văn Ứng sang trại Tống mở lối thoát danh dự bàn hòa để "khỏi nhọc tướng tá, đỡ tốn xương máu mà bảo toàn tôn miếu". Quách Quỳ đang cùng đường lập tức đồng ý rút tàn quân (chỉ còn chưa đầy 3 vạn lính sống sót trở về) và sau đó trả lại châu Quảng Nguyên (Cao Bằng) cho Đại Việt.',
        keyManeuver: 'Kết hợp nghệ thuật quân sự quyết chiến với ngoại giao mềm dẻo khép lại chiến tranh lâu dài.',
        sideAStrengthLabel: 'Giữ vững Thăng Long, thu hồi biên cương phía Bắc',
        sideBStrengthLabel: 'Quách Quỳ rút lui, tổn thất ~70% đạo quân viễn chinh',
        sideAMomentumPct: 98,
        focusCenter: [21.25, 106.03],
        focusZoom: 11,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Tàn quân Quách Quỳ rút chạy về Ung Châu',
            unitType: 'infantry',
            from: [21.26, 106.03],
            to: [21.37, 106.12],
          },
        ],
        zones: [
          {
            label: 'Phòng tuyến Như Nguyệt toàn thắng bảo vệ kinh thành Thăng Long',
            lat: 21.215,
            lng: 106.015,
            radiusMeters: 4500,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'bach-dang-1288-replay',
    title: 'Sa Bàn Đại Chiến Bạch Đằng Giang (09/04/1288) — Trần Hưng Đạo Tiêu Diệt Toàn Bộ Thủy Quân Nguyên',
    shortTitle: 'Bạch Đằng 1288 (Trần Hưng Đạo)',
    dateDisplay: '09/04/1288',
    yearNumeric: 1288,
    theaterRegion: 'vietnam',
    relatedWarId: 'dai-viet-mongol-wars',
    countryIsos: ['VNM', 'CHN', 'MNG'],
    defaultCenter: [20.92, 106.75],
    defaultZoom: 12,
    sideAName: 'Quân dân Đại Việt (Vương triều Trần)',
    sideACommander: 'Quốc công Tiết chế Trần Quốc Tuấn, Thượng hoàng Trần Thánh Tông, Vua Trần Nhân Tông, Nguyễn Khoái, Phạm Ngũ Lão',
    sideBName: 'Hạm đội Thủy quân Đế quốc Đại Nguyên',
    sideBCommander: 'Đô nguyên soái Ô Mã Nhi (Omar), Tham chính Phàn Tiếp, Tích Lệ Cơ Ngọc',
    decisiveFactor:
      'Đánh đắm đoàn thuyền lương Trương Văn Hổ ở Vân Đồn trước để ép thủy quân địch phải rút qua sông Bạch Đằng, kết hợp hệ thống nhiều bãi cọc ngầm (Yên Giang, Đồng Vạn Muối, Đồng Má Ngựa) khóa mọi lạch thoát.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Tháng 02 – 03/1288 • Cắt đứt lương thảo Vân Đồn & giăng bãi cọc liên hoàn',
        title: 'Trần Khánh Dư đốt sạch 70 vạn hộc lương ở Vân Đồn — Quân Trần đóng 3 cụm bãi cọc khóa lạch sông Chanh',
        tacticalSummary:
          'Sau khi Nhân Huệ Vương Trần Khánh Dư phục kích tiêu diệt đoàn thuyền lương Trương Văn Hổ tại Vân Đồn, đại quân Thoát Hoan ở Vạn Kiếp lâm vào cảnh đói lương buộc phải tách 2 đường rút lui. Hưng Đạo Vương chỉ huy quân dân Quảng Yên đóng hàng vạn cọc gỗ lim, gỗ táu ở các luồng nhánh sông Chanh, Kênh Nam và cửa Bạch Đằng (hiện còn di tích bãi cọc Yên Giang – Đồng Vạn Muối).',
        keyManeuver: 'Tuyệt lương chiến dịch buộc hạm đội địch đi đúng vào lộ trình mai phục đã chọn sẵn.',
        sideAStrengthLabel: 'Đại quân Thánh Dực, thủy quân hai Vua Trần & dân binh vùng biển',
        sideBStrengthLabel: '~600 chiến thuyền & >40.000 thủy binh Ô Mã Nhi – Phàn Tiếp',
        sideAMomentumPct: 65,
        focusCenter: [20.92, 106.76],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Quân Thánh Dực Nguyễn Khoái khóa thượng nguồn sông Đá Bạc',
            unitType: 'navy',
            from: [20.99, 106.68],
            to: [20.96, 106.71],
          },
        ],
        zones: [
          {
            label: 'Cụm bãi cọc ngầm sông Chanh – Yên Giang – Đồng Vạn Muối',
            lat: 20.91,
            lng: 106.77,
            radiusMeters: 2800,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Đêm 08 rạng sáng 09/04/1288 • Đỉnh triều cường',
        title: 'Chặn đánh núi Trúc Động – Đá Bạc cầm chân địch chờ con nước triều rồi nhử qua bãi cọc',
        tacticalSummary:
          'Hạm đội 600 chiến thuyền của Ô Mã Nhi – Phàn Tiếp từ sông Đá Bạc tiến xuống. Trần Hưng Đạo cho các toán quân chặn đánh cầm chân từ phà Rừng khiến quân Nguyên tới cửa sông Bạch Đằng đúng lúc nước triều lên cao nhất. Thuyền chiến nhỏ Đại Việt ra giao chiến ngắn rồi giả thua quay đầu rút chạy.',
        keyManeuver: 'Điều tiết tốc độ hành quân của địch để hạm đội Nguyên chạm bãi cọc đúng giờ chuyển triều.',
        sideAStrengthLabel: 'Thủy bộ mai phục kín dãy núi Tràng Kênh & sông Chanh',
        sideBStrengthLabel: '600 chiến thuyền nối đuôi tràn vào lòng sông Bạch Đằng',
        sideAMomentumPct: 74,
        focusCenter: [20.93, 106.74],
        focusZoom: 12,
        vectors: [
          {
            side: 'B',
            unitLabel: '600 chiến thuyền Ô Mã Nhi – Phàn Tiếp tiến từ sông Đá Bạc xuống',
            unitType: 'navy',
            from: [20.98, 106.68],
            waypoints: [[20.95, 106.72]],
            to: [20.92, 106.76],
          },
          {
            side: 'A',
            unitLabel: 'Đội thuyền nhẹ khiêu chiến nhử địch vào luồng cọc sông Chanh',
            unitType: 'navy',
            from: [20.93, 106.74],
            to: [20.9, 106.78],
          },
        ],
        zones: [
          {
            label: 'Bãi cọc ngầm ẩn dưới làn nước triều dâng',
            lat: 20.91,
            lng: 106.77,
            radiusMeters: 2800,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Giữa buổi sáng 09/04/1288 • Triều rút + Bè lửa hỏa công',
        title: 'Nước ròng chảy xiết — Hàng trăm thuyền Nguyên mắc kẹt trên bãi cọc, bè lửa Đại Việt lao thẳng vào đội hình!',
        tacticalSummary:
          'Khi nước triều rút nhanh làm hàng đầu chiến thuyền Nguyên vướng cọc vỡ toác, kẹt cứng chắn ngang luồng sông, từ các nhánh Tràng Kênh – Điền Công hàng trăm bè nứa chất nhựa thông rực lửa của quân dân nhà Trần xuôi dòng lao thẳng vào hạm đội Nguyên đang ùn tắc; hai Vua Trần thống lĩnh đại quân từ sau đánh dồn tới!',
        keyManeuver: 'Hiệp đồng Cọc ngầm khóa chân + Bè lửa thiêu rụi + Đại quân hai Vua Trần hợp kích.',
        sideAStrengthLabel: 'Toàn quân thủy – bộ Đại Việt tổng công kích 4 hướng',
        sideBStrengthLabel: 'Hạm đội 600 chiếc kẹt cứng bốc cháy ngùn ngụt trên mặt sông',
        sideAMomentumPct: 95,
        focusCenter: [20.915, 106.765],
        focusZoom: 13,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại quân Thượng hoàng Thánh Tông & Vua Nhân Tông đánh ép từ thượng lưu',
            unitType: 'navy',
            from: [20.96, 106.71],
            to: [20.92, 106.76],
          },
          {
            side: 'A',
            unitLabel: 'Bè lửa hỏa công từ cửa sông Điền Công – Tràng Kênh phóng ra',
            unitType: 'artillery',
            from: [20.94, 106.77],
            to: [20.915, 106.768],
          },
          {
            side: 'A',
            unitLabel: 'Bộ binh Phạm Ngũ Lão chặn diệt quân Phàn Tiếp nhảy lên bờ núi',
            unitType: 'infantry',
            from: [20.935, 106.74],
            to: [20.922, 106.755],
          },
        ],
        zones: [
          {
            label: 'Biển lửa Bạch Đằng Giang ("Sông Đằng một dải dài ghê / Sóng hồng cuồn cuộn trôi về bể Đông")',
            lat: 20.915,
            lng: 106.768,
            radiusMeters: 2600,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Chiều 09/04/1288 • Toàn thắng vẻ vang bậc nhất thế kỷ 13',
        title: 'Bắt sống Ô Mã Nhi, Phàn Tiếp, Tích Lệ Cơ Ngọc & thu 400 chiến thuyền — Đập tan mộng xâm lăng Đại Nguyên',
        tacticalSummary:
          'Toàn bộ đạo thủy quân viễn chinh Đại Nguyên bị xóa sổ hoàn toàn (không một chiến thuyền nào thoát ra biển): quân Trần thu giữ hơn 400 chiến thuyền, bắt sống toàn bộ các tướng chỉ huy cao cấp nhất gồm Đô nguyên soái Ô Mã Nhi, Tham chính Phàn Tiếp và quý tộc Tích Lệ Cơ Ngọc, buộc Hốt Tất Liệt tới lúc băng hà không thể phát binh xâm phạm Đại Việt thêm lần nào nữa!',
        keyManeuver: 'Tiêu diệt nguyên vẹn 100% một binh đoàn thủy chiến cấp chiến lược của siêu cường Nguyên – Mông.',
        sideAStrengthLabel: 'Toàn thắng tuyệt đối • Thu >400 chiến thuyền nguyên vẹn',
        sideBStrengthLabel: '100% hạm đội bị diệt hoặc bắt sống, Ô Mã Nhi – Phàn Tiếp đầu hàng',
        sideAMomentumPct: 100,
        focusCenter: [20.915, 106.765],
        focusZoom: 12,
        vectors: [],
        zones: [
          {
            label: 'Chiến địa đại thắng Bạch Đằng 1288',
            lat: 20.915,
            lng: 106.768,
            radiusMeters: 3000,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'chi-lang-xuong-giang-1427-replay',
    title: 'Sa Bàn Chiến Dịch Chi Lăng – Xương Giang (10 – 11/1427) — Vây Thành Diệt Viện Đỉnh Cao Của Nghĩa Quân Lam Sơn',
    shortTitle: 'Chi Lăng – Xương Giang 1427',
    dateDisplay: '08/10 – 03/11/1427',
    yearNumeric: 1427,
    theaterRegion: 'vietnam',
    relatedWarId: 'lam-son-uprising',
    countryIsos: ['VNM', 'CHN'],
    defaultCenter: [21.52, 106.44],
    defaultZoom: 10,
    sideAName: 'Nghĩa quân Lam Sơn — Quốc gia Đại Việt Khôi phục',
    sideACommander: 'Bình Định Vương Lê Lợi, Nguyễn Trãi, Trần Nguyên Hãn, Lê Sát, Lưu Nhân Chú, Trần Lựu',
    sideBName: 'Đạo viện binh Bắc đạo Đế quốc Đại Minh',
    sideBCommander: 'Chinh lỗ Phó tướng quân An Viễn hầu Liễu Thăng, Lương Minh, Lý Khánh, Thôi Tụ, Hoàng Phúc',
    decisiveFactor:
      'Hạ trước thành Xương Giang để nhổ điểm tựa cuối cùng trước cửa ngõ Đông Quan, chém đầu chủ soái Liễu Thăng ngay ngày đầu ở ải Chi Lăng, rồi bóc từng tầng chỉ huy trên suốt 50 km đường tiến quân.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '28/09 – 08/10/1427 • Hạ gấp thành Xương Giang trước giờ viện binh Minh qua biên giới',
        title: 'Trần Nguyên Hãn đào đường ngầm dùng hỏa pháo hạ thành Xương Giang 10 ngày trước khi Liễu Thăng vượt ải!',
        tacticalSummary:
          'Biết 10 vạn viện binh Liễu Thăng và 5 vạn viện binh Mộc Thạnh sắp tiến sang giải vây cho Vương Thông ở Đông Quan, Lê Lợi – Nguyễn Trãi quyết định "vây thành diệt viện", lệnh cho Trần Nguyên Hãn – Lê Sát hạ bằng được pháo đài Xương Giang (Bắc Giang) đêm 28/09/1427 — biến nơi Liễu Thăng định dùng làm bàn đạp nghỉ quân thành cái bẫy tử địa!',
        keyManeuver: 'Triệt hạ pháo đài bàn đạp chiến dịch của đối phương trước khi viện binh đặt chân qua biên ải.',
        sideAStrengthLabel: '~50.000 quân tinh nhuệ bố trí dọc hành lang Chi Lăng – Xương Giang',
        sideBStrengthLabel: '~100.000 viện binh Liễu Thăng từ Quảng Tây tràn qua ải Pha Lũy',
        sideAMomentumPct: 62,
        focusCenter: [21.48, 106.42],
        focusZoom: 10,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Trần Nguyên Hãn công phá và làm chủ hoàn toàn thành Xương Giang',
            unitType: 'artillery',
            from: [21.22, 106.15],
            to: [21.29, 106.21],
          },
          {
            side: 'B',
            unitLabel: '10 vạn đại quân Liễu Thăng vượt ải Pha Lũy (Nam Quan)',
            unitType: 'cavalry',
            from: [21.97, 106.71],
            to: [21.84, 106.63],
          },
        ],
        zones: [
          {
            label: 'Thành Xương Giang đã bị quân Lam Sơn bí mật chiếm giữ',
            lat: 21.29,
            lng: 106.21,
            radiusMeters: 4500,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Ngày 10/10/1427 • Đại phục kích ải Chi Lăng – Núi Mã Yên',
        title: 'Trần Lựu giả thua liên tiếp 3 chặng — Nhử chém đầu Tổng binh Liễu Thăng dưới chân núi Mã Yên!',
        tacticalSummary:
          'Tướng giữ ải Trần Lựu đánh vừa đủ rồi giả thua rút từ Pha Lũy về ải Lưu, rồi từ ải Lưu rút vào thung lũng đá tai mèo hiểm trở Chi Lăng. Liễu Thăng kiêu ngạo dẫn 100 kỵ binh hộ vệ phóng ngựa vượt lên trước đại quân truy kích; vừa lọt vào bãi lầy chân núi Mã Yên, phục binh Lê Sát – Lưu Nhân Chú – Trần Lựu nhất tề phóng lao đâm chết Liễu Thăng tại trận!',
        keyManeuver: 'Kích động tâm lý khinh địch của chủ tướng, tách đội tiên phong khỏi đại quân để "trảm tướng đoạt kỳ".',
        sideAStrengthLabel: 'Phục binh Lê Sát – Lưu Nhân Chú – Trần Lựu khóa thung lũng Chi Lăng',
        sideBStrengthLabel: 'Tổng binh Liễu Thăng tử trận ngay ngày đầu, 10.000 quân tiên phong bị diệt',
        sideAMomentumPct: 82,
        focusCenter: [21.66, 106.55],
        focusZoom: 11,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Trần Lựu nghi binh vừa đánh vừa rút dẫn địch vào Chi Lăng',
            unitType: 'cavalry',
            from: [21.84, 106.63],
            to: [21.66, 106.56],
          },
          {
            side: 'B',
            unitLabel: 'Đội kỵ binh Liễu Thăng lao sâu vào thung lũng núi Mã Yên',
            unitType: 'cavalry',
            from: [21.82, 106.62],
            to: [21.655, 106.555],
          },
          {
            side: 'A',
            unitLabel: 'Phục binh Lê Sát – Lưu Nhân Chú từ hai sườn núi lao xuống tiêu diệt Liễu Thăng',
            unitType: 'ambush-trap',
            from: [21.68, 106.52],
            to: [21.655, 106.555],
          },
        ],
        zones: [
          {
            label: 'Ải Chi Lăng & Núi Mã Yên — Nơi chém chết An Viễn hầu Liễu Thăng',
            lat: 21.655,
            lng: 106.555,
            radiusMeters: 4200,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: '15/10 – 18/10/1427 • Phục kích liên hoàn Cần Trạm & Phố Cát',
        title: 'Chặt đứt tiếp tầng chỉ huy thứ hai & thứ ba: Phó tổng binh Lương Minh tử trận, Thượng thư Lý Khánh tự sát!',
        tacticalSummary:
          'Phó tổng binh Lương Minh cùng Tham tán quân vụ Binh bộ Thượng thư Lý Khánh cố chấn chỉnh 9 vạn quân tiến xuống. Ngày 15/10 tại Cần Trạm, quân Lam Sơn tập kích đêm chém chết Lương Minh. Ngày 18/10 tại Phố Cát, thêm 1 vạn quân Minh bị diệt khiến Lý Khánh tuyệt vọng uống thuốc độc tự vẫn!',
        keyManeuver: 'Phục kích nối tiếp theo chiều sâu khiến đối phương mất sạch 3 đời tư lệnh chỉ trong 8 ngày.',
        sideAStrengthLabel: 'Các đạo Lê Lý – Lê Văn An – Lê Sát vây đánh hai bên sườn',
        sideBStrengthLabel: 'Lương Minh tử trận, Lý Khánh tự vẫn, mất thêm >20.000 quân & quân lương',
        sideAMomentumPct: 91,
        focusCenter: [21.48, 106.38],
        focusZoom: 11,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Quân Minh lết xuống qua Cần Trạm – Phố Cát',
            unitType: 'infantry',
            from: [21.64, 106.54],
            to: [21.45, 106.36],
          },
          {
            side: 'A',
            unitLabel: 'Lê Văn An – Lê Lý đánh sườn Cần Trạm & Phố Cát',
            unitType: 'infantry',
            from: [21.5, 106.3],
            to: [21.45, 106.36],
          },
        ],
        zones: [
          {
            label: 'Cần Trạm – Phố Cát (Lương Minh tử trận, Lý Khánh tự vẫn)',
            lat: 21.45,
            lng: 106.36,
            radiusMeters: 4500,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: '03/11/1427 • Trận tổng quyết chiến cánh đồng Xương Giang & Hội thề Đông Quan',
        title: 'Hủy diệt toàn bộ 7 vạn quân Thôi Tụ – Hoàng Phúc giữa cánh đồng trống Xương Giang!',
        tacticalSummary:
          'Đô đốc Thôi Tụ và Thượng thư Hoàng Phúc dẫn 7 vạn quân kiệt sức tới chân thành Xương Giang mới bàng hoàng thấy cờ hiệu Lam Sơn tung bay trên thành! Phải đóng trại giữa đồng không mông quạnh, ngày 03/11 đại quân Lê Sát – Trần Nguyên Hãn – Phạm Vấn dùng voi chiến và pháo hỏa công tổng tấn công 4 mặt: chém hơn 5 vạn quân, bắt sống Thôi Tụ, Hoàng Phúc cùng 3 vạn tù binh, buộc Vương Thông mở Hội thề Đông Quan (10/12/1427) rút sạch quân về nước!',
        keyManeuver: 'Khép vòng vây chiến dịch giữa cánh đồng không công sự, kết thúc 20 năm đô hộ nhà Minh.',
        sideAStrengthLabel: 'Toàn thắng chiến lược • Mở ra kỷ nguyên thịnh trị Hậu Lê',
        sideBStrengthLabel: 'Cánh Liễu Thăng bị xóa sổ hoàn toàn; Mộc Thạnh tháo chạy ở Lê Hoa; Vương Thông xin hàng',
        sideAMomentumPct: 100,
        focusCenter: [21.29, 106.21],
        focusZoom: 11,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại quân & tượng binh Lam Sơn hợp vây 4 hướng cánh đồng Xương Giang',
            unitType: 'cavalry',
            from: [21.35, 106.15],
            to: [21.29, 106.21],
          },
        ],
        zones: [
          {
            label: 'Cánh đồng Xương Giang — Tiêu diệt & bắt sống toàn bộ đạo quân Thôi Tụ – Hoàng Phúc',
            lat: 21.29,
            lng: 106.21,
            radiusMeters: 5000,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'ngoc-hoi-dong-da-1789-replay',
    title: 'Sa Bàn Chiến Dịch Ngọc Hồi – Đống Đa (Tết Kỷ Dậu 1789) — Hành Quân Thần Tốc Của Hoàng Đế Quang Trung',
    shortTitle: 'Ngọc Hồi – Đống Đa 1789 (Quang Trung)',
    dateDisplay: 'Đêm 30 Tết đến Trưa Mùng 5 Tết Kỷ Dậu (25 – 30/01/1789)',
    yearNumeric: 1789,
    theaterRegion: 'vietnam',
    relatedWarId: 'tay-son-qing-war',
    countryIsos: ['VNM', 'CHN'],
    defaultCenter: [20.95, 105.85],
    defaultZoom: 11,
    sideAName: 'Đại quân Tây Sơn (Đại Việt)',
    sideACommander: 'Hoàng đế Quang Trung Nguyễn Huệ, Đô đốc Bảo, Đô đốc Đặng Tiến Đông / Long, Đô đốc Tuyết, Đô đốc Lộc',
    sideBName: '29 vạn Đại quân Mãn Thanh & Tàn quân Lê Chiêu Thống',
    sideBCommander: 'Tổng đốc Lưỡng Quảng Tôn Sĩ Nghị, Đề đốc Hứa Thế Hanh, Tri phủ Sầm Nghi Đống',
    decisiveFactor:
      'Hành quân thần tốc "võng cáng luân phiên ngày đêm" vượt 500 km bất ngờ tấn công đúng dịp Tết Nguyên Đán, dùng voi chiến & ván chắn rơm ướt phá tiền đồn Ngọc Hồi đồng thời vu hồi thọc sâu đốt đồn Khương Thượng – Đống Đa.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Đêm 30 Tết đến Đêm Mùng 3 Tết (25 – 28/01/1789)',
        title: 'Vượt sông Gián Khẩu & vây bức hàng đồn Hà Hồi không lộ một kỵ mã báo tin về Thăng Long!',
        tacticalSummary:
          'Từ Tam Điệp – Biện Sơn, đại quân Tây Sơn chia 5 đạo bất ngờ xuất kích đêm 30 Tết. Quân tiên phong vượt sông Gián Khẩu bắt gọn toàn bộ quân do thám Thanh. Nửa đêm Mùng 3 Tết, Quang Trung vây kín đồn Hà Hồi (Thường Tín), cho hàng vạn quân sĩ bắc loa đồng thanh hô vang khiến 100% quân Thanh trong đồn rụng rời buông vũ khí đầu hàng mà Tôn Sĩ Nghị cách đó 20 km vẫn đang yến tiệc mừng xuân!',
        keyManeuver: 'Bí mật tuyệt đối — Nhổ sạch các tiền đồn ngoại vi mà không để một tin cấp báo lọt về tổng hành dinh địch.',
        sideAStrengthLabel: '~100.000 tinh binh & >100 voi chiến chia 5 mũi hiệp đồng',
        sideBStrengthLabel: '~290.000 quân Thanh & phu vận chủ quan ăn Tết trong hệ thống đồn lũy Nam Thăng Long',
        sideAMomentumPct: 70,
        focusCenter: [20.85, 105.87],
        focusZoom: 11,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại đạo chủ lực Quang Trung tiến thẳng trục Quốc lộ 1 qua Hà Hồi',
            unitType: 'infantry',
            from: [20.72, 105.91],
            to: [20.84, 105.87],
          },
          {
            side: 'A',
            unitLabel: 'Đạo vu hồi Tây Bắc của Đô đốc Đặng Tiến Đông (Đô đốc Long) bí mật luồn qua Chương Mỹ',
            unitType: 'cavalry',
            from: [20.75, 105.75],
            to: [20.93, 105.77],
          },
        ],
        zones: [
          {
            label: 'Đồn Hà Hồi đầu hàng trọn vẹn đêm Mùng 3 Tết',
            lat: 20.84,
            lng: 105.87,
            radiusMeters: 2800,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Rạng sáng Mùng 5 Tết (30/01/1789) • Mũi đột kích Khương Thượng – Đống Đa',
        title: 'Đô đốc Đặng Tiến Đông bất ngờ phóng "hỏa hổ" thiêu rụi đồn Khương Thượng — Sầm Nghi Đống thắt cổ tự tử!',
        tacticalSummary:
          'Trong khi quân Thanh dồn mắt về mặt Nam Ngọc Hồi, cánh quân vu hồi Tây Nam bất ngờ đánh ập vào đồn Khương Thượng (Đống Đa) ngay sát nách Tây Nam kinh thành Thăng Long! Quân Tây Sơn cùng nhân dân vùng ven bện rơm rồng lửa phóng hỏa công thiêu cháy doanh trại; Tri phủ Điền Châu Sầm Nghi Đống bị vây chặt trên gò Loa Sơn phải thắt cổ tự vẫn, mở toang cánh cửa tiến thẳng vào đại bản doanh Tôn Sĩ Nghị!',
        keyManeuver: 'Đòn vu hồi chiến dịch thọc thẳng vào hậu phương sát sở chỉ huy tối cao của Tôn Sĩ Nghị.',
        sideAStrengthLabel: 'Cánh vu hồi Đống Đa chọc thủng sườn Tây Thăng Long',
        sideBStrengthLabel: 'Đồn Khương Thượng bị xóa sổ, Sầm Nghi Đống tự vẫn, Tôn Sĩ Nghị hoảng loạn',
        sideAMomentumPct: 86,
        focusCenter: [21.01, 105.825],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Mũi đột kích vu hồi tấn công đồn Khương Thượng (Đống Đa)',
            unitType: 'cavalry',
            from: [20.95, 105.77],
            to: [21.007, 105.824],
          },
        ],
        zones: [
          {
            label: 'Gò Đống Đa — Đồn Khương Thượng bốc cháy, Sầm Nghi Đống tự vẫn',
            lat: 21.007,
            lng: 105.824,
            radiusMeters: 2200,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Bình minh Mùng 5 Tết • Công phá siêu cứ điểm Ngọc Hồi',
        title: '100 voi chiến & Đội khiên ván quấn rơm ướt nghiền nát trận địa đại bác – địa lôi Ngọc Hồi!',
        tacticalSummary:
          'Tại pháo đài then chốt Ngọc Hồi (do Đề đốc Hứa Thế Hanh giữ với 3 vạn quân tinh nhuệ, đại bác, hỏa mai và bãi chông sắt địa lôi), Hoàng đế Quang Trung cưỡi voi trực tiếp đốc chiến: đi đầu là hơn 100 thớt voi chiến bọc da trâu, theo sau là 600 cảm tử quân ghép 20 tấm ván gỗ quấn rơm tẩm nước ướt dàn thành bức tường di động cản đạn hỏa mai! Khi áp sát lũy, quân Tây Sơn quăng ván dùng đoản đao và hỏa hổ đánh giáp lá cà đạp bằng toàn bộ đồn Ngọc Hồi!',
        keyManeuver: 'Sáng tạo "giáp che di động rơm ướt" kết hợp đột kích tượng binh vô hiệu hóa ưu thế hỏa lực tầm xa của địch.',
        sideAStrengthLabel: 'Chủ lực Quang Trung + Đô đốc Bảo khóa đầm Mực (Quỳnh Đô)',
        sideBStrengthLabel: 'Đồn Ngọc Hồi thất thủ, Đề đốc Hứa Thế Hanh & Thượng Duy Thăng tử trận ở đầm Mực',
        sideAMomentumPct: 96,
        focusCenter: [20.925, 105.855],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại quân tượng binh & đội ván rơm ướt của Quang Trung công phá trực diện Ngọc Hồi',
            unitType: 'armor-air',
            from: [20.88, 105.865],
            to: [20.925, 105.855],
          },
          {
            side: 'A',
            unitLabel: 'Đạo quân Đô đốc Bảo đón lõng tiêu diệt tàn quân Thanh ở Đầm Mực (Đại Áng)',
            unitType: 'ambush-trap',
            from: [20.91, 105.81],
            to: [20.935, 105.835],
          },
        ],
        zones: [
          {
            label: 'Đồn Ngọc Hồi & Bãi vây tiêu diệt Đầm Mực',
            lat: 20.928,
            lng: 105.848,
            radiusMeters: 2800,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Trưa Mùng 5 Tết Kỷ Dậu (30/01/1789) • Giải phóng Thăng Long',
        title: 'Quang Trung áo bào sạm khói thuốc súng tiến vào Thăng Long — Tôn Sĩ Nghị bỏ ấn tín cắt cầu phao chạy trốn!',
        tacticalSummary:
          'Nghe tin Khương Thượng và Ngọc Hồi cùng sụp đổ, Tôn Sĩ Nghị không kịp đóng yên ngựa mặc giáp, vứt cả ấn tín Tổng đốc chạy qua cầu phao sông Hồng sang Gia Lâm rồi ra lệnh chặt đứt cầu phao khiến hàng vạn tàn quân Thanh rơi xuống sông Nhị Hà chết đuối. Đúng trưa Mùng 5 Tết (sớm hơn 2 ngày so với lời hẹn mùng 7 Tết!), Hoàng đế Quang Trung hiên ngang tiến vào giải phóng Thăng Long!',
        keyManeuver: 'Hoàn tất chiến dịch tiêu diệt 29 vạn quân xâm lược chỉ trong 5 ngày đêm xuân lịch sử.',
        sideAStrengthLabel: 'Giải phóng hoàn toàn Thăng Long đúng trưa Mùng 5 Tết!',
        sideBStrengthLabel: 'Tôn Sĩ Nghị tháo chạy về ải Nam Quan, Càn Long buộc phải công nhận Quang Trung',
        sideAMomentumPct: 100,
        focusCenter: [21.03, 105.85],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Hai cánh đại quân Tây Sơn hợp điểm giải phóng Hoàng thành Thăng Long',
            unitType: 'cavalry',
            from: [20.94, 105.85],
            to: [21.033, 105.84],
          },
          {
            side: 'B',
            unitLabel: 'Tôn Sĩ Nghị vượt cầu phao sông Hồng tháo chạy lên hướng Bắc Giang – Lạng Sơn',
            unitType: 'cavalry',
            from: [21.035, 105.855],
            to: [21.08, 105.92],
          },
        ],
        zones: [
          {
            label: 'Kinh thành Thăng Long mừng khúc khải hoàn Mùng 5 Tết Kỷ Dậu',
            lat: 21.033,
            lng: 105.84,
            radiusMeters: 3200,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'dien-bien-phu-1954-replay',
    title: 'Sa Bàn Chiến Dịch Điện Biên Phủ (13/03 – 07/05/1954) — 56 Ngày Đêm Chấn Động Địa Cầu',
    shortTitle: 'Điện Biên Phủ 1954 (Võ Nguyên Giáp)',
    dateDisplay: '13/03 – 07/05/1954',
    yearNumeric: 1954,
    theaterRegion: 'vietnam',
    relatedWarId: 'first-indochina-dien-bien-phu',
    countryIsos: ['VNM', 'FRA'],
    defaultCenter: [21.39, 103.015],
    defaultZoom: 12,
    sideAName: 'Quân đội Nhân dân Việt Nam (5 Đại đoàn chủ lực)',
    sideACommander: 'Đại tướng Võ Nguyên Giáp, Hoàng Văn Thái, Lê Trọng Tấn, Vương Thừa Vũ, Lê Quảng Ba',
    sideBName: 'Tập đoàn cứ điểm Pháp tại Điện Biên Phủ (49 cứ điểm)',
    sideBCommander: 'Thiếu tướng Christian de Castries, Trung tá Piroth, Trung tá Langlais, Bigeard',
    decisiveFactor:
      'Quyết định lịch sử chuyển sang "Đánh chắc, tiến chắc", bố trí pháo mặt đất 105mm và cao xạ 37mm trong hầm pháo sườn núi kết hợp mạng lưới hơn 200 km chiến hào siết nghẹt cầu hàng không Mường Thanh.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '26/01 – 12/03/1954 • Quyết định lịch sử "Đánh chắc, tiến chắc"',
        title: 'Kéo pháo ra lập trận địa hầm pháo kiên cố quanh lòng chảo & đào hệ thống giao thông hào bao vây',
        tacticalSummary:
          'Ngày 26/01/1954, Đại tướng Võ Nguyên Giáp đưa ra quyết định khó khăn nhất cuộc đời chỉ huy: hoãn giờ nổ súng "Đánh nhanh thắng nhanh", lệnh kéo pháo ra, chuyển sang "Đánh chắc, tiến chắc". Suốt hơn một tháng, bộ đội và 260.000 dân công mở đường đưa pháo lựu 105mm, pháo cao xạ 37mm vào hầm chữ A trên sườn núi bao quanh lòng chảo Mường Thanh!',
        keyManeuver: 'Chiếm lĩnh toàn bộ điểm cao chế áp lòng chảo và vô hiệu hóa pháo phản kích của Piroth.',
        sideAStrengthLabel: '~55.000 bộ đội chủ lực (Đại đoàn 308, 312, 316, 304, 351)',
        sideBStrengthLabel: '~16.200 quân tinh nhuệ Lê dương & Dù trong 49 cứ điểm chia 3 phân khu',
        sideAMomentumPct: 60,
        focusCenter: [21.4, 103.02],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại đoàn công pháo 351 bố trí vòng cung hầm pháo Đông – Bắc lòng chảo',
            unitType: 'artillery',
            from: [21.45, 103.06],
            to: [21.42, 103.04],
          },
        ],
        zones: [
          {
            label: 'Phân khu Trung tâm Mường Thanh & Sân bay Điện Biên Phủ',
            lat: 21.388,
            lng: 103.016,
            radiusMeters: 2500,
            side: 'B',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Đợt 1 (13/03 – 17/03/1954) • Đập tan cánh cửa thép phía Bắc',
        title: 'Bão lửa pháo binh xóa sổ cụm cứ điểm Him Lam & Độc Lập, bức hàng Bản Kéo!',
        tacticalSummary:
          '17h05 chiều 13/03/1954, 40 khẩu pháo 105mm từ sườn núi giội bão lửa chính xác xuống Him Lam (Béatrice), Đại đoàn 312 tiêu diệt hoàn toàn Him Lam ngay trong đêm đầu! Đêm 14–15/03, Đại đoàn 308 và 312 diệt tiếp đồi Độc Lập (Gabrielle); trung tá pháo binh Pháp Piroth bất lực trước hỏa điểm Việt Nam tự sát bằng lựu đạn, ngày 17/03 đồn Bản Kéo (Anne-Marie) ra hàng.',
        keyManeuver: 'Bóc sạch toàn bộ Phân khu Bắc mở toang hành lang tiếp cận sân bay Mường Thanh.',
        sideAStrengthLabel: 'Đại đoàn 312 & 308 làm chủ toàn bộ cửa ngõ Bắc – Đông Bắc',
        sideBStrengthLabel: 'Mất hoàn toàn 3 cụm cứ điểm ngoại vi Bắc, chỉ huy pháo binh Piroth tự sát',
        sideAMomentumPct: 78,
        focusCenter: [21.415, 103.025],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại đoàn 312 tiêu diệt cụm cứ điểm Him Lam (13/03)',
            unitType: 'infantry',
            from: [21.43, 103.055],
            to: [21.408, 103.038],
          },
          {
            side: 'A',
            unitLabel: 'Đại đoàn 308 & 312 công phá đồi Độc Lập (15/03)',
            unitType: 'infantry',
            from: [21.445, 103.015],
            to: [21.425, 103.013],
          },
        ],
        zones: [
          {
            label: 'Him Lam – Độc Lập – Bản Kéo hoàn toàn giải phóng',
            lat: 21.418,
            lng: 103.022,
            radiusMeters: 2600,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Đợt 2 (30/03 – 26/04/1954) • Cuộc chiến dãy đồi phía Đông & Cắt đứt đường băng',
        title: 'Chiếm các cao điểm E1, D1, C1, giằng co từng mét chiến hào đồi A1 & khóa chết sân bay Mường Thanh!',
        tacticalSummary:
          'Bộ đội Việt Nam mở đợt tiến công đồng loạt vào "lá chắn sống" dãy đồi phía Đông (C1, D1, E1, A1) đồng thời đào hàng trăm km chiến hào cắt ngang đường băng sân bay Mường Thanh (22/04), phối hợp lưới lửa cao xạ 37mm bắn rơi hơn 60 máy bay Pháp – Mỹ khiến quân Pháp chỉ còn nhặt dù tiếp tế tuyệt vọng!',
        keyManeuver: 'Chiến thuật "vây, lấn, tấn, triệt, diệt" bóp nghẹt tiếp tế đường không của tập đoàn cứ điểm.',
        sideAStrengthLabel: 'Giao thông hào cắt đôi sân bay Mường Thanh, vây sát hầm De Castries',
        sideBStrengthLabel: 'Sân bay tê liệt hoàn toàn, thương binh chất đầy hầm ngầm thiếu nước & đạn',
        sideAMomentumPct: 90,
        focusCenter: [21.39, 103.02],
        focusZoom: 13,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại đoàn 316 & 312 đánh chiếm dãy cao điểm D1, E1, C1 và vây đồi A1',
            unitType: 'infantry',
            from: [21.398, 103.04],
            to: [21.387, 103.023],
          },
          {
            side: 'A',
            unitLabel: 'Đại đoàn 308 đào hào từ phía Tây cắt đứt đường băng sân bay Mường Thanh',
            unitType: 'ambush-trap',
            from: [21.395, 102.995],
            to: [21.394, 103.013],
          },
        ],
        zones: [
          {
            label: 'Đồi A1 (Eliane 2) & Sân bay Mường Thanh bị cắt đứt',
            lat: 21.387,
            lng: 103.02,
            radiusMeters: 1600,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Đợt 3 (01/05 – 17h30 ngày 07/05/1954) • Bộc phá ngàn cân Đồi A1 & Cờ Quyết chiến Quyết thắng',
        title: 'Nổ khối bộc phá 960 kg hạ đồi A1 đêm 06/05 — Chiều 07/05 bắt sống Tướng De Castries & toàn bộ Bộ chỉ huy!',
        tacticalSummary:
          '20h30 đêm 06/05/1954, khối bộc phá gần 1.000 kg đặt trong đường hầm đào xuyên lòng đồi A1 phát nổ làm sập lô cốt ngầm kiên cố nhất, sáng 07/05 Trung đoàn 174 làm chủ hoàn toàn đồi A1! Chiều 07/05, Đại tướng Võ Nguyên Giáp phát lệnh tổng công kích vượt cầu Mường Thanh; đúng 17h30 Tướng De Castries cùng toàn bộ Bộ tham mưu giơ cờ trắng đầu hàng, lá cờ "Quyết chiến Quyết thắng" tung bay trên nóc hầm chỉ huy Pháp!',
        keyManeuver: 'Đào đường hầm bộc phá công kiên điểm cao then chốt cuối cùng rồi tổng công kích ban ngày.',
        sideAStrengthLabel: 'Toàn thắng "Lừng lẫy năm châu, chấn động địa cầu" — Mở đường Hiệp định Genève',
        sideBStrengthLabel: '16.200 quân Pháp bị loại khỏi vòng chiến (gần 11.000 tù binh từ Tướng De Castries trở xuống)',
        sideAMomentumPct: 100,
        focusCenter: [21.386, 103.016],
        focusZoom: 13,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại đoàn 312 (Đại đội Tạ Quốc Luật) vượt cầu Mường Thanh bắt sống Bộ chỉ huy De Castries',
            unitType: 'infantry',
            from: [21.386, 103.023],
            to: [21.386, 103.015],
          },
          {
            side: 'A',
            unitLabel: 'Đại đoàn 304 khóa chặt Phân khu Nam Hồng Cúm chặn đường rút sang Lào',
            unitType: 'infantry',
            from: [21.34, 103.03],
            to: [21.345, 103.01],
          },
        ],
        zones: [
          {
            label: 'Hầm chỉ huy Tướng De Castries — Cờ Quyết chiến Quyết thắng tung bay 17h30 07/05/1954',
            lat: 21.386,
            lng: 103.015,
            radiusMeters: 1800,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'red-cliffs-208-replay',
    title: 'Sa Bàn Đại Chiến Xích Bích (Mùa Đông 208) — Hỏa Công Chu Du – Gia Cát Lượng Phá Tào Tháo',
    shortTitle: 'Xích Bích 208 (Tam Quốc)',
    dateDisplay: 'Mùa đông năm 208 SCN',
    yearNumeric: 208,
    theaterRegion: 'east-asia',
    relatedWarId: 'three-kingdoms-war',
    countryIsos: ['CHN'],
    defaultCenter: [29.88, 113.62],
    defaultZoom: 11,
    sideAName: 'Liên minh Tôn Quyền – Lưu Bị (Giang Đông & Kinh Châu)',
    sideACommander: 'Đại đô đốc Chu Du, Trình Phổ, Hoàng Cái, Gia Cát Lượng, Lưu Bị, Quan Vũ',
    sideBName: 'Đại quân Nam chinh của Thừa tướng Tào Tháo',
    sideBCommander: 'Tào Tháo, Thái Mạo, Trương Doãn, Hạ Hầu Đôn, Trương Liêu',
    decisiveFactor:
      'Quân phương Bắc của Tào Tháo không quen sóng nước nên dùng xích sắt nối liền chiến thuyền tại bến Ô Lâm; Hoàng Cái trá hàng lợi dụng ngọn gió Đông Nam mùa đông phóng thuyền hỏa công thiêu rụi toàn bộ liên thuyền.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Tháng 10 – 11/208 • Chạm trán đầu tiên & Liên thuyền thiết tỏa tại Ô Lâm',
        title: 'Quân Tào say sóng mắc dịch bệnh ở bờ Bắc Ô Lâm — Tào Tháo sai dùng xích sắt đóng ván nối các chiến thuyền',
        tacticalSummary:
          'Sau khi chiếm Giang Lăng, hơn 20 vạn đại quân Tào Tháo xuôi dòng Dương Tử chạm trán 5 vạn quân liên minh Tôn – Lưu ở Xích Bích. Bị đẩy lùi trong trận giao chiến đầu và lính kỵ bộ phương Bắc say sóng dữ dội, Tào Tháo rút về bờ Bắc Ô Lâm sai đóng xích sắt nối các chiến thuyền thành sàn gỗ vững chắc ("Liên hoàn thuyền").',
        keyManeuver: 'Phát hiện tử huyệt chiến thuyền địch bị khóa chặt khả năng cơ động tách giãn.',
        sideAStrengthLabel: '~50.000 thủy quân tinh nhuệ Giang Đông (Chu Du) & Lưu Bị đóng bờ Nam Xích Bích',
        sideBStrengthLabel: '~220.000 quân Tào (tự xưng 80 vạn) đóng trại thủy lục bờ Bắc Ô Lâm',
        sideAMomentumPct: 48,
        focusCenter: [29.89, 113.62],
        focusZoom: 11,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Đại thủy trại Tào Tháo tập kết & xích thuyền tại bờ Bắc Ô Lâm',
            unitType: 'navy',
            from: [29.96, 113.55],
            to: [29.92, 113.6],
          },
          {
            side: 'A',
            unitLabel: 'Thủy quân Chu Du – Trình Phổ dàn trận đối diện tại bờ Nam Xích Bích',
            unitType: 'navy',
            from: [29.83, 113.68],
            to: [29.86, 113.63],
          },
        ],
        zones: [
          {
            label: 'Thủy trại Liên hoàn thuyền Ô Lâm của Tào Tháo',
            lat: 29.92,
            lng: 113.6,
            radiusMeters: 3500,
            side: 'B',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Đêm gió Đông Nam nổi lên • Mông xung hỏa thuyền của Hoàng Cái xuất kích',
        title: 'Lão tướng Hoàng Cái gửi thư trá hàng — 10 chiến thuyền Mông Xung chất đầy cỏ khô tẩm dầu căng buồm lao tới Ô Lâm!',
        tacticalSummary:
          'Lão tướng Hoàng Cái hiến kế hỏa công và viết thư trá hàng hẹn đêm mang thuyền lương sang đầu thú. Đúng đêm luồng gió Đông Nam thổi ngược về hướng Tây Bắc (bờ Ô Lâm), Hoàng Cái dẫn 10 thuyền Mông Xung chất đầy lau sậy khô tẩm dầu cá, phủ vải màn che kín tiến ra giữa dòng sông Trường Giang trong khi quân Tào đứng trên mạn thuyền hớn hở ngóng xem!',
        keyManeuver: 'Trá hàng nghi binh áp sát cự ly 2 dặm trước khi địch kịp nhận ra hỏa thuyền.',
        sideAStrengthLabel: 'Đội tiên phong hỏa thuyền Hoàng Cái + Đại quân Chu Du dàn sẵn phía sau',
        sideBStrengthLabel: 'Thủy trại Tào Tháo hoàn toàn mất cảnh giác chờ đón thuyền hàng',
        sideAMomentumPct: 72,
        focusCenter: [29.895, 113.615],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: '10 hỏa thuyền Mông Xung của Hoàng Cái theo gió Đông Nam lao thẳng sang Ô Lâm',
            unitType: 'navy',
            from: [29.86, 113.63],
            to: [29.912, 113.605],
          },
        ],
        zones: [
          {
            label: 'Điểm châm lửa cách thủy trại Tào 2 dặm',
            lat: 29.9,
            lng: 113.61,
            radiusMeters: 1800,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Nửa đêm • Biển lửa Ô Lâm thiêu cháy cả thủy trại lẫn doanh trại trên bờ',
        title: 'Liên hoàn thuyền không thể tháo xích — Gió Đông Nam cuốn lửa thiêu rụi chiến thuyền & đại doanh Tào Tháo!',
        tacticalSummary:
          'Cách trại Tào 2 dặm, quân Hoàng Cái đồng loạt châm lửa, nhảy xuống xuồng nhỏ phía sau để 10 chiếc thuyền lửa nhờ sức gió lao như tên bắn găm chặt vào hàng thuyền xích sắt của Tào Tháo! Do bị xích liền nhau không thể tách ra, lửa bùng lên dữ dội cháy lan từ thủy trại lên tận doanh trại bộ binh trên bờ Bắc Ô Lâm; đại quân Chu Du – Lưu Bị vượt sông đánh tràn lên bờ!',
        keyManeuver: 'Hỏa công thuận gió biến thế mạnh liên kết chiến thuyền của địch thành mồi lửa tự hủy.',
        sideAStrengthLabel: 'Quân Ngô – Thục đồng loạt vượt Trường Giang tổng công kích',
        sideBStrengthLabel: 'Toàn bộ hạm đội cháy rụi, hàng vạn quân Tào chết cháy và chết đuối',
        sideAMomentumPct: 94,
        focusCenter: [29.92, 113.6],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Đại quân Chu Du & Lưu Bị vượt sông đánh thốc vào doanh trại bờ Bắc Ô Lâm',
            unitType: 'navy',
            from: [29.865, 113.63],
            to: [29.925, 113.598],
          },
        ],
        zones: [
          {
            label: 'Biển lửa Ô Lâm thiêu rụi hạm đội & đại doanh Tào Tháo',
            lat: 29.922,
            lng: 113.6,
            radiusMeters: 3600,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Rút chạy qua đầm lầy Hoa Dung • Định hình thế chân vạc Tam Quốc',
        title: 'Tào Tháo tự đốt thuyền còn sót tháo chạy qua đường lầy Hoa Dung — Xác lập cục diện Tam Quốc鼎立!',
        tacticalSummary:
          'Tào Tháo phải tự đốt nốt số thuyền còn lại, dẫn tàn quân lội bùn lầy tháo chạy qua đường Hoa Dung về Giang Lăng rồi rút về phương Bắc, để Tào Nhân tử thủ Nam Quận. Đại thắng Xích Bích đập tan tham vọng thống nhất sớm phương Nam của Tào Tháo, đặt nền móng chính thức cho thế chân vạc Ngụy – Thục – Ngô kéo dài hơn nửa thế kỷ!',
        keyManeuver: 'Truy kích đường bộ đẩy chiến tuyến Tào Ngụy lùi hẳn về lưu vực Hoài – Hán.',
        sideAStrengthLabel: 'Liên minh Tôn – Lưu thu phục Nam Quận & phần lớn Kinh Châu',
        sideBStrengthLabel: 'Tào Tháo mất quá nửa đại quân Nam chinh, chấm dứt khả năng vượt Trường Giang',
        sideAMomentumPct: 100,
        focusCenter: [29.94, 113.45],
        focusZoom: 10,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Tào Tháo dẫn tàn quân rút chạy qua đường lầy Hoa Dung về Giang Lăng',
            unitType: 'cavalry',
            from: [29.925, 113.595],
            to: [29.98, 113.15],
          },
          {
            side: 'A',
            unitLabel: 'Quân Lưu Bị – Chu Du truy kích hướng Giang Lăng',
            unitType: 'cavalry',
            from: [29.91, 113.58],
            to: [29.96, 113.25],
          },
        ],
        zones: [
          {
            label: 'Trường Giang vững chắc dưới quyền kiểm soát Đông Ngô & Lưu Bị',
            lat: 29.88,
            lng: 113.62,
            radiusMeters: 4500,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'cannae-216bc-replay',
    title: 'Sa Bàn Trận Cannae (02/08/216 TCN) — Tuyệt Đỉnh Bao Vây Kép Của Hannibal Barca',
    shortTitle: 'Cannae 216 TCN (Hannibal)',
    dateDisplay: '02/08/216 TCN',
    yearNumeric: -216,
    theaterRegion: 'europe-mediterranean',
    relatedWarId: 'second-punic-war',
    countryIsos: ['ITA', 'TUN'],
    defaultCenter: [41.306, 16.132],
    defaultZoom: 13,
    sideAName: 'Đạo quân Viễn chinh Carthage',
    sideACommander: 'Hannibal Barca, Hasdrubal (kỵ binh cánh trái), Maharbal (kỵ binh Numidia)',
    sideBName: 'Đại quân 8 Quân đoàn Cộng hòa La Mã',
    sideBCommander: 'Chấp chính quan Gaius Terentius Varro & Lucius Aemilius Paullus',
    decisiveFactor:
      'Lần đầu tiên trong lịch sử quân sự một đạo quân chỉ bằng nửa quân số địch (50.000 vs 86.000) hoàn thành thế "Bao vây kép hai cánh" (Double Envelopment) nhờ đội hình trăng khuyết lồi chuyển thành túi lõm.',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: 'Buổi sáng 02/08/216 TCN • Đội hình trăng khuyết lồi bên sông Aufidus',
        title: 'Hannibal dàn trung tâm Gaul – Iberia nhô về phía trước hình trăng khuyết, giấu bộ binh nặng châu Phi ở hai sườn',
        tacticalSummary:
          'Chấp chính quan Varro xếp 86.000 quân La Mã thành khối dày đặc chưa từng có nhằm đè bẹp trung tâm Carthage. Hannibal chọn hướng quay lưng về gió Sirocco (thổi bụi vào mặt quân La Mã), cố ý bố trí trung tâm bộ binh Gaul & Iberia mỏng nhô lồi ra phía trước như vành trăng khuyết, còn bộ binh nặng tinh nhuệ Libya – Châu Phi giấu lùi sâu ở hai đầu cánh!',
        keyManeuver: 'Bố trí trung tâm mỏng lồi ra để hấp thụ và dẫn hướng khối xung lực khổng lồ của bộ binh nặng La Mã.',
        sideAStrengthLabel: '50.000 quân (40.000 bộ binh + 10.000 kỵ binh tinh nhuệ)',
        sideBStrengthLabel: '86.400 quân (80.000 bộ binh Legion + 6.400 kỵ binh)',
        sideAMomentumPct: 52,
        focusCenter: [41.306, 16.132],
        focusZoom: 13,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Khối 8 Quân đoàn La Mã tiến ép thẳng vào trung tâm Carthage',
            unitType: 'infantry',
            from: [41.318, 16.148],
            to: [41.309, 16.135],
          },
        ],
        zones: [
          {
            label: 'Đội hình vòng cung lồi của Hannibal bên bờ sông Aufidus',
            lat: 41.305,
            lng: 16.13,
            radiusMeters: 1400,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: 'Giữa trưa • Trung tâm lùi có kiểm soát & Kỵ binh Hasdrubal quét sạch cánh sông',
        title: 'Vành trăng khuyết lồi chuyển thành túi lõm chữ U — Kỵ binh Hasdrubal đánh tan kỵ binh La Mã bên bờ sông!',
        tacticalSummary:
          'Dưới sức ép 80.000 bộ binh La Mã, trung tâm Gaul – Iberia dưới sự chỉ huy trực tiếp của Hannibal vừa đánh vừa lùi chậm có trật tự, biến vòng cung lồi thành chiếc túi lõm sâu hút chặt quân La Mã vào giữa. Cùng lúc bên sườn sát bờ sông Aufidus, 6.500 kỵ binh nặng của Hasdrubal đè bẹp hoàn toàn 2.400 kỵ binh quý tộc La Mã!',
        keyManeuver: 'Biến sức mạnh đột phá trung tâm của đối phương thành cái bẫy tự chui sâu vào túi vây.',
        sideAStrengthLabel: 'Kỵ binh Carthage làm chủ hoàn toàn hai bên sườn chiến trường',
        sideBStrengthLabel: 'Bộ binh La Mã dồn cục quá chặt vào trung tâm, mất kỵ binh bảo vệ sườn phải',
        sideAMomentumPct: 75,
        focusCenter: [41.305, 16.13],
        focusZoom: 13,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Bộ binh La Mã càng lúc càng dồn sâu vào túi lõm trung tâm',
            unitType: 'infantry',
            from: [41.309, 16.135],
            to: [41.301, 16.125],
          },
          {
            side: 'A',
            unitLabel: 'Kỵ binh nặng Hasdrubal quét sạch kỵ binh cánh phải La Mã rồi vòng qua sau lưng',
            unitType: 'cavalry',
            from: [41.312, 16.118],
            waypoints: [[41.32, 16.132]],
            to: [41.314, 16.148],
          },
        ],
        zones: [
          {
            label: 'Túi lõm chữ U hút chặt 80.000 quân La Mã',
            lat: 41.302,
            lng: 16.127,
            radiusMeters: 1200,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: 'Đầu giờ chiều • Hai gọng kìm Libya ép sườn & Kỵ binh khóa chặt sau lưng',
        title: 'Khép kín vòng vây 360 độ — Quân đoàn La Mã bị ép chặt đến mức không vung nổi kiếm!',
        tacticalSummary:
          'Hai cánh bộ binh nặng châu Phi còn sung sức của Hannibal đồng loạt xoay 90 độ đánh ép vào hai bên hông khối quân La Mã, trong khi kỵ binh Hasdrubal sau khi đánh đuổi nốt kỵ binh đồng minh Ý liền ập thẳng vào sau lưng đội hình La Mã! Vòng vây 360 độ khép kín hoàn toàn: 70.000 lính La Mã bị nén chặt vào nhau tới mức không có khoảng trống để rút kiếm!',
        keyManeuver: 'Kinh điển sách giáo khoa quân sự mọi thời đại: Bao vây tiêu diệt kép 4 mặt (Cannae Model).',
        sideAStrengthLabel: '48.000 quân Carthage khép vòng tròn siết chặt từ mọi hướng',
        sideBStrengthLabel: '>70.000 quân La Mã kẹt cứng trong nồi hầm không lối thoát',
        sideAMomentumPct: 96,
        focusCenter: [41.303, 16.128],
        focusZoom: 14,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Bộ binh nặng Libya cánh Bắc xoay trục khóa sườn phải La Mã',
            unitType: 'infantry',
            from: [41.31, 16.12],
            to: [41.304, 16.127],
          },
          {
            side: 'A',
            unitLabel: 'Bộ binh nặng Libya cánh Nam xoay trục khóa sườn trái La Mã',
            unitType: 'infantry',
            from: [41.295, 16.134],
            to: [41.301, 16.129],
          },
          {
            side: 'A',
            unitLabel: 'Kỵ binh Hasdrubal & Maharbal đóng sập cánh cửa sau lưng La Mã',
            unitType: 'cavalry',
            from: [41.313, 16.142],
            to: [41.305, 16.131],
          },
        ],
        zones: [
          {
            label: 'Vòng vây hủy diệt 360° Cannae',
            lat: 41.303,
            lng: 16.128,
            radiusMeters: 1100,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Hoàng hôn 02/08/216 TCN • Ngày đẫm máu nhất lịch sử quân sự La Mã',
        title: 'Hơn 50.000 – 70.000 quân La Mã cùng Chấp chính quan Paullus & 80 Nghị sĩ Viện Nguyên lão tử trận trong 1 buổi chiều!',
        tacticalSummary:
          'Đến khi mặt trời lặn, trên cánh đồng Cannae có tới hơn 50.000–70.000 binh sĩ La Mã tử trận (bao gồm Chấp chính quan Paullus, 2 nguyên Chấp chính quan và 80 Nghị sĩ Viện Nguyên lão) và 10.000 người bị bắt, trong khi Hannibal chỉ mất khoảng 5.700 quân. Trận Cannae trở thành hình mẫu tối thượng về bao vây tiêu diệt được mọi học viện quân sự thế giới nghiên cứu suốt hơn 2.200 năm!',
        keyManeuver: 'Hủy diệt hoàn toàn lực lượng dã chiến chủ lực của đối phương chỉ trong một ngày giao chiến.',
        sideAStrengthLabel: 'Chiến thắng chiến thuật hoàn mỹ nhất cổ đại (tổn thất ~5.700)',
        sideBStrengthLabel: '~55.000–70.000 tử trận, ~10.000 bị bắt sống (mất >85% đại quân)',
        sideAMomentumPct: 100,
        focusCenter: [41.304, 16.128],
        focusZoom: 13,
        vectors: [],
        zones: [
          {
            label: 'Cánh đồng Cannae — Đỉnh cao nghệ thuật bao vây cổ đại',
            lat: 41.303,
            lng: 16.128,
            radiusMeters: 1500,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'austerlitz-1805-replay',
    title: 'Sa Bàn Trận Austerlitz (02/12/1805) — "Mặt Trời Austerlitz" & Tuyệt Kỹ Đánh Xuyên Trung Tâm Của Napoleon',
    shortTitle: 'Austerlitz 1805 (Napoleon I)',
    dateDisplay: '02/12/1805',
    yearNumeric: 1805,
    theaterRegion: 'europe-mediterranean',
    relatedWarId: 'napoleonic-wars',
    countryIsos: ['FRA', 'RUS', 'AUT'],
    defaultCenter: [49.128, 16.762],
    defaultZoom: 12,
    sideAName: 'Đại Quân Pháp (La Grande Armée)',
    sideACommander: 'Hoàng đế Napoleon I, Thống chế Soult, Davout, Lannes, Bernadotte, Murat',
    sideBName: 'Liên quân Đế quốc Nga – Đế quốc Áo',
    sideBCommander: 'Sa hoàng Alexander I, Hoàng đế Franz II, Tướng Mikhail Kutuzov, Buxhoeveden',
    decisiveFactor:
      'Cố ý làm yếu cánh phải để nhử Liên quân rời bỏ cao điểm chiến lược Pratzen lao xuống đầm lầy phương Nam, rồi bất ngờ tung Quân đoàn IV của Soult xuyên thẳng từ màn sương mù lên chiếm Pratzen cắt đôi đại quân Nga – Áo!',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '07:00 sáng 02/12/1805 • Cái bẫy cánh phải Telnitz – Sokolnitz',
        title: 'Napoleon cố ý rút bỏ cao điểm Pratzen và phơi cánh phải mỏng để nhử Liên quân lao xuống!',
        tacticalSummary:
          'Muốn dụ Liên quân Nga – Áo (85.000 quân) tấn công đúng ý mình, Napoleon cố tình rút quân khỏi cao điểm trung tâm Pratzen và chỉ để hơn 1 vạn quân ở cánh phải phía Nam (làng Telnitz – Sokolnitz). Đúng như dự tính của Napoleon, sáng sớm 02/12 hơn 40.000 quân Liên quân rời khỏi cao điểm Pratzen tràn xuống đánh cánh phải Pháp nhằm cắt đường về Viên!',
        keyManeuver: 'Nghi binh thế yếu nhử chủ lực đối phương tự rút rỗng trung tâm cao điểm then chốt.',
        sideAStrengthLabel: '72.000 quân Pháp (giấu kín Quân đoàn Soult dưới làn sương mù thung lũng)',
        sideBStrengthLabel: '85.000 quân Nga – Áo cùng 278 đại bác chiếm lĩnh cao điểm Pratzen',
        sideAMomentumPct: 56,
        focusCenter: [49.11, 16.76],
        focusZoom: 12,
        vectors: [
          {
            side: 'B',
            unitLabel: '4 cột đại quân Nga – Áo rời cao điểm Pratzen đánh ập xuống cánh phải Pháp tại Telnitz',
            unitType: 'infantry',
            from: [49.13, 16.79],
            to: [49.095, 16.74],
          },
          {
            side: 'A',
            unitLabel: 'Quân đoàn III của Thống chế Davout hành quân cấp tốc 110 km/48h tới ghìm chân Liên quân ở Sokolnitz',
            unitType: 'infantry',
            from: [49.08, 16.68],
            to: [49.1, 16.735],
          },
        ],
        zones: [
          {
            label: 'Cánh phải Telnitz – Sokolnitz: Davout kiên cường kìm chân 4 vạn quân địch',
            lat: 49.098,
            lng: 16.738,
            radiusMeters: 2200,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: '09:00 sáng • "Một cú đấm sắc bén và chiến cuộc kết thúc!"',
        title: 'Mặt trời Austerlitz xé tan sương mù — Quân đoàn Soult bất ngờ xông thẳng lên chiếm đỉnh Pratzen!',
        tacticalSummary:
          'Khi trung tâm Liên quân trên đỉnh Pratzen đã vơi rỗng vì mải dồn xuống phía Nam, đúng 9h sáng ánh nắng "Mặt trời Austerlitz" bừng lên xé toạc màn sương thung lũng Goldbach: hai sư đoàn tinh nhuệ Vandamme & Saint-Hilaire của Thống chế Soult (16.000 quân) bất ngờ lao vọt lên sườn dốc, đánh chiếm trọn cao điểm Pratzen và chặt đứt đôi đại quân Nga – Áo!',
        keyManeuver: 'Đột kích trung tâm đúng thời điểm trọng lực đội hình địch bị lệch hoàn toàn về một cánh.',
        sideAStrengthLabel: 'Soult chiếm giữ đỉnh cao Pratzen khống chế toàn chiến trường',
        sideBStrengthLabel: 'Thế trận Nga – Áo bị xẻ làm hai mảnh Bắc – Nam mất liên lạc',
        sideAMomentumPct: 84,
        focusCenter: [49.128, 16.768],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Sư đoàn Saint-Hilaire & Vandamme (Soult) xông lên chiếm lĩnh cao điểm Pratzen',
            unitType: 'infantry',
            from: [49.132, 16.72],
            to: [49.128, 16.775],
          },
          {
            side: 'A',
            unitLabel: 'Cánh Bắc Lannes & Kỵ binh Murat giữ chặt quân Bagration bên đường Olomouc',
            unitType: 'cavalry',
            from: [49.17, 16.73],
            to: [49.172, 16.78],
          },
        ],
        zones: [
          {
            label: 'Cao điểm chiến lược Pratzen rơi vào tay Napoleon',
            lat: 49.128,
            lng: 16.775,
            radiusMeters: 2400,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: '11:00 – 13:30 • Đánh lùi Kỵ binh Cận vệ Nga & Xoay trục vây cánh Nam',
        title: 'Kỵ binh Cận vệ Pháp đánh bật phản kích của Đại công tước Konstantin — Soult xoay 90° ép sau lưng cánh Nam địch!',
        tacticalSummary:
          'Đại công tước Konstantin tung Kỵ binh Cận vệ Hoàng gia Nga lên phản kích hòng đoạt lại Pratzen nhưng bị Kỵ binh Cận vệ và Quân đoàn I Bernadotte của Napoleon đánh bật. Ngay lập tức, Napoleon cho toàn bộ khối quân trên đỉnh Pratzen xoay mặt về hướng Nam đánh thốc vào sau lưng 4 vạn quân Liên quân đang mắc kẹt trước mặt Davout!',
        keyManeuver: 'Chiếm trung tâm rồi xoay trục khép gọng kìm hủy diệt cánh chủ lực đối phương từ phía sau.',
        sideAStrengthLabel: 'Gọng kìm Soult (từ trên cao xuống) + Davout (từ phía Tây sang)',
        sideBStrengthLabel: 'Cánh Nam Buxhoeveden bị vây 3 mặt sát bờ hồ đóng băng Satschan',
        sideAMomentumPct: 95,
        focusCenter: [49.105, 16.755],
        focusZoom: 12,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Quân đoàn Soult từ đỉnh Pratzen xoay trục đánh ập xuống sau lưng cánh Nam Liên quân',
            unitType: 'infantry',
            from: [49.126, 16.775],
            to: [49.095, 16.755],
          },
        ],
        zones: [
          {
            label: 'Nồi vây Telnitz – Hồ băng Satschan',
            lat: 49.09,
            lng: 16.755,
            radiusMeters: 2500,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: '14:00 – 16:30 chiều 02/12/1805 • Đại bác bắn vỡ mặt băng hồ Satschan',
        title: 'Liên quân tan vỡ trên mặt hồ băng Satschan — Đế quốc Áo xin cầu hòa, Liên minh thứ Ba sụp đổ!',
        tacticalSummary:
          'Hàng nghìn tàn quân và pháo đội Liên quân tháo chạy qua mặt hồ đóng băng Satschan dưới làn đạn đại bác Pháp bắn làm vỡ băng khiến hàng chục khẩu pháo chìm xuống đáy hồ. Liên quân mất 36.000 quân (16.000 tử trận/bị thương, 20.000 bị bắt) và 180 khẩu đại bác, trong khi Pháp chỉ thương vong ~8.800 người; hai ngày sau Hoàng đế Áo phải đích thân tới lều Napoleon xin đình chiến, dẫn tới sự giải thể Đế quốc La Mã Thần thánh năm 1806!',
        keyManeuver: 'Kiệt tác chiến trường đỉnh cao nhất sự nghiệp quân sự của Hoàng đế Napoleon I.',
        sideAStrengthLabel: 'Đại thắng vang dội đúng dịp kỷ niệm 1 năm đăng quang Hoàng đế',
        sideBStrengthLabel: '36.000 thương vong & tù binh, 180 đại bác bị thu, Liên minh thứ 3 tan rã',
        sideAMomentumPct: 100,
        focusCenter: [49.11, 16.76],
        focusZoom: 12,
        vectors: [],
        zones: [
          {
            label: 'Chiến trường Austerlitz — Tuyệt đỉnh nghệ thuật điều binh thời Cận đại',
            lat: 49.12,
            lng: 16.765,
            radiusMeters: 3500,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'waterloo-1815-replay',
    title: 'Sa Bàn Trận Waterloo (18/06/1815) — Phòng Tuyến Wellington, Quân Phổ Blücher & Trận Đánh Cuối Cùng Của Napoleon',
    shortTitle: 'Waterloo 1815 (Wellington – Napoleon)',
    dateDisplay: '18/06/1815',
    yearNumeric: 1815,
    theaterRegion: 'europe-mediterranean',
    relatedWarId: 'napoleonic-wars',
    countryIsos: ['GBR', 'DEU', 'FRA', 'BEL'],
    defaultCenter: [50.678, 4.412],
    defaultZoom: 13,
    sideAName: 'Liên quân Anh – Đồng minh (Wellington) & Quân đội Phổ (Blücher)',
    sideACommander: 'Công tước xứ Wellington & Thống chế Gebhard Leberecht von Blücher',
    sideBName: 'Quân đoàn Bắc Đế chế Pháp (Vương triều Trăm Ngày)',
    sideBCommander: 'Hoàng đế Napoleon I, Thống chế Michel Ney, d\'Erlon',
    decisiveFactor:
      'Chiến thuật giấu bộ binh sau sườn khuất cao điểm Mont-Saint-Jean kết hợp đội hình ô vuông chống kỵ binh của Wellington cầm cự vững chắc cho đến khi đại quân Phổ của Blücher hành quân xuyên bùn lầy đánh thốc vào sườn phải Pháp tại Plancenoit!',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '11:30 – 14:00 • Trận nghi binh Hougoumont & Cú đột kích Quân đoàn d\'Erlon',
        title: 'Mưa lầy trì hoãn pháo binh Pháp — Trang trại Hougoumont hút chặt cánh trái & Kỵ binh hạng nặng Anh phản xung phong!',
        tacticalSummary:
          'Cơn mưa lớn đêm trước buộc Napoleon chờ đến 11h30 trưa mới nổ súng để nền đất khô cho pháo lăn bánh (cho quân Phổ thêm 4 giờ quý giá để hành quân tới!). Đòn đánh nghi binh vào trang trại Hougoumont leo thang thành trận giằng co đẫm máu hút cả một quân đoàn Pháp, còn đợt tiến công trung tâm của Quân đoàn I d\'Erlon bị Kỵ binh Hạng nặng Hoàng gia Anh (Scots Greys) đánh dội ngược!',
        keyManeuver: 'Tận dụng điểm tựa công sự tiền duyên và sườn dốc khuất giảm thiểu hỏa lực đại bác Pháp.',
        sideAStrengthLabel: '68.000 quân Liên quân Anh – Hà Lan – Đức giữ sườn dốc Mont-Saint-Jean',
        sideBStrengthLabel: '73.000 quân Pháp & 252 đại bác áp đảo hỏa lực',
        sideAMomentumPct: 52,
        focusCenter: [50.677, 4.405],
        focusZoom: 13,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Quân Pháp vây công dữ dội trang trại pháo đài Hougoumont',
            unitType: 'infantry',
            from: [50.665, 4.395],
            to: [50.671, 4.394],
          },
          {
            side: 'B',
            unitLabel: 'Quân đoàn d\'Erlon tấn công sườn trung tâm La Haye Sainte',
            unitType: 'infantry',
            from: [50.668, 4.418],
            to: [50.679, 4.416],
          },
        ],
        zones: [
          {
            label: 'Pháo đài trang trại Hougoumont đứng vững suốt ngày',
            lat: 50.671,
            lng: 4.394,
            radiusMeters: 700,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: '16:00 – 17:30 • Đại xung phong kỵ binh của Thống chế Ney & Mũi nhọn quân Phổ xuất hiện',
        title: '9.000 thiết kỵ Pháp xung phong vào 20 đội hình Ô vuông Bộ binh Anh — Quân Phổ Blücher chạm sườn phải Plancenoit!',
        tacticalSummary:
          'Tưởng nhầm Wellington đang rút lui, Thống chế Michel Ney tung 9.000 thiết kỵ binh Pháp mở nhiều đợt xung phong rung chuyển mặt đất nhưng không có bộ binh và pháo đi kèm, bất lực vấp phải hơn 20 "Đội hình Ô vuông lưỡi lê" vững như bàn thạch của bộ binh Anh! Đúng lúc đó từ rừng phía Đông, Quân đoàn IV Phổ của Thống chế Blücher xuất hiện đánh thốc vào sườn phải Pháp tại làng Plancenoit!',
        keyManeuver: 'Đội hình ô vuông bộ binh hóa giải kỵ binh nặng trong khi gọng kìm chiến dịch của quân Phổ khép vào sườn địch.',
        sideAStrengthLabel: 'Wellington giữ vững cao điểm + 50.000 quân Phổ của Blücher đổ tới từ hướng Đông',
        sideBStrengthLabel: 'Thiết kỵ Pháp kiệt sức; Napoleon phải rút lực lượng dự bị giữ sườn phải Plancenoit',
        sideAMomentumPct: 72,
        focusCenter: [50.675, 4.42],
        focusZoom: 13,
        vectors: [
          {
            side: 'B',
            unitLabel: '9.000 thiết kỵ Thống chế Ney xung phong liên tiếp vào sườn cao điểm Mont-Saint-Jean',
            unitType: 'cavalry',
            from: [50.668, 4.405],
            to: [50.68, 4.405],
          },
          {
            side: 'A',
            unitLabel: 'Đại quân Phổ của Thống chế Blücher đánh thốc sườn phải Pháp ở làng Plancenoit',
            unitType: 'infantry',
            from: [50.668, 4.465],
            to: [50.662, 4.432],
          },
        ],
        zones: [
          {
            label: 'Đội hình Ô vuông Bộ binh Anh bẻ gãy thiết kỵ Pháp',
            lat: 50.681,
            lng: 4.405,
            radiusMeters: 900,
            side: 'A',
          },
          {
            label: 'Giao chiến ác liệt ở làng Plancenoit sườn phải Pháp',
            lat: 50.662,
            lng: 4.432,
            radiusMeters: 950,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: '19:30 tối 18/06/1815 • Đòn đặt cược cuối cùng: Đội Cận Vệ Hoàng Gia (Imperial Guard)',
        title: '"La Garde recule!" (Đội Cận vệ rút lui!) — Lữ đoàn Cận vệ Anh phục sẵn đứng dậy xả súng cự ly gần!',
        tacticalSummary:
          'Sau khi Ney hạ được trại La Haye Sainte lúc 18h30, lúc 19h30 Napoleon tung át chủ bài bất bại suốt 15 năm — Đội Cận vệ Đế chế (Imperial Guard) — tiến lên chọc thủng trung tâm Wellington trước khi quân Phổ tràn ngập. Khi Cận vệ Pháp lên tới đỉnh dốc, Wellington hô lớn: "Đứng dậy và nhắm bắn!" — 1.500 lính Cận vệ Anh nằm phục trong ruộng lúa đứng phắt dậy bắn loạt đạn cự ly 30 bước đánh bật Đội Cận vệ Hoàng gia Pháp lần đầu tiên trong lịch sử!',
        keyManeuver: 'Phục kích hỏa lực hàng ngang tốc độ cao ngay đỉnh sườn khuất bẻ gãy lực lượng dự bị tinh thần cuối cùng của địch.',
        sideAStrengthLabel: 'Liên quân Anh – Phổ nối liền hai cánh thành hình chữ L khổng lồ',
        sideBStrengthLabel: 'Đội Cận vệ Đế chế bị đánh bật, tâm lý toàn quân Pháp sụp đổ',
        sideAMomentumPct: 94,
        focusCenter: [50.678, 4.41],
        focusZoom: 13,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Đội Cận vệ Đế chế Pháp xung phong lên trung tâm Mont-Saint-Jean rồi bị đánh dội lại',
            unitType: 'infantry',
            from: [50.665, 4.41],
            to: [50.681, 4.407],
          },
          {
            side: 'A',
            unitLabel: 'Quân đoàn I Phổ (Zieten) nối vào cánh trái Wellington cùng tổng phản công',
            unitType: 'cavalry',
            from: [50.682, 4.45],
            to: [50.677, 4.422],
          },
        ],
        zones: [
          {
            label: 'Sườn Mont-Saint-Jean — Đội Cận vệ Đế chế Pháp tan vỡ',
            lat: 50.681,
            lng: 4.407,
            radiusMeters: 950,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: '20:30 – Đêm 18/06/1815 • Wellington & Blücher bắt tay tại La Belle Alliance',
        title: 'Liên quân Anh – Phổ tổng truy kích — Khép lại vĩnh viễn Kỷ nguyên Chiến tranh Napoleon!',
        tacticalSummary:
          'Wellington phất mũ ra lệnh cho toàn phòng tuyến tổng tiến công xuống đồi cùng lúc quân Phổ chọc thủng Plancenoit. Tàn quân Pháp vỡ trận rút chạy trong đêm; lúc 21h15 Wellington và Blücher gặp nhau bắt tay ngay trước quán trọ La Belle Alliance (từng là sở chỉ huy của Napoleon buổi sáng). Bốn ngày sau Napoleon thoái vị lần thứ hai và bị đày ra đảo Saint Helena.',
        keyManeuver: 'Hiệp đồng Liên minh đa quốc gia khép lại 23 năm chiến tranh châu Âu.',
        sideAStrengthLabel: 'Liên quân thứ Bảy toàn thắng (~24.000 thương vong Anh – Đồng minh & Phổ)',
        sideBStrengthLabel: 'Pháp mất ~41.000 quân (tử thương, bị bắt, mất tích), kết thúc Đệ Nhất Đế chế',
        sideAMomentumPct: 100,
        focusCenter: [50.67, 4.413],
        focusZoom: 13,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Liên quân Anh – Phổ hợp điểm tại La Belle Alliance truy kích dọc đường về Pháp',
            unitType: 'cavalry',
            from: [50.68, 4.412],
            to: [50.658, 4.413],
          },
        ],
        zones: [
          {
            label: 'Quán trọ La Belle Alliance — Điểm hội quân chiến thắng Anh – Phổ',
            lat: 50.668,
            lng: 4.413,
            radiusMeters: 1200,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'stalingrad-1942-replay',
    title: 'Sa Bàn Chiến Dịch Stalingrad & Sao Thiên Vương (11/1942 – 02/1943) — Bước Ngoặt Chiến Tranh Thế Giới Thứ Hai',
    shortTitle: 'Stalingrad 1942–1943 (Uranus)',
    dateDisplay: '19/11/1942 – 02/02/1943',
    yearNumeric: 1942,
    theaterRegion: 'europe-mediterranean',
    relatedWarId: 'world-war-ii',
    countryIsos: ['RUS', 'DEU'],
    defaultCenter: [48.72, 44.15],
    defaultZoom: 8,
    sideAName: 'Hồng quân Liên Xô (3 Phương diện quân Tây Nam, Sông Đông, Stalingrad)',
    sideACommander: 'Nguyên soái Georgy Zhukov, Aleksandr Vasilevsky, Vasily Chuikov, Vatutin, Rokossovsky',
    sideBName: 'Tập đoàn quân số 6 Đức Quốc xã & Quân đoàn Thiết giáp số 4 + Đồng minh Trục',
    sideBCommander: 'Thống chế Friedrich Paulus, Erich von Manstein',
    decisiveFactor:
      'Tập đoàn quân 62 của Chuikov ghìm chặt chủ lực tinh nhuệ Đức trong đống đổ nát nội đô bờ Tây sông Volga, tạo điều kiện cho Zhukov – Vasilevsky bí mật tập kết hơn 1 triệu quân và 900 xe tăng T-34 đột phá hai sườn yếu do quân Romania bảo vệ, khóa chặt 300.000 quân Trục tại Kalach!',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '09 – 18/11/1942 • Tử thủ "Ôm sát thắt lưng địch" bên bờ sông Volga',
        title: 'Tập đoàn quân 62 của Chuikov giữ dải đất hẹp vài trăm mét bên sông Volga — Hút kiệt Tập đoàn quân số 6 Đức vào nội đô!',
        tacticalSummary:
          'Suốt mùa thu 1942, Tập đoàn quân 6 của Paulus chiếm 90% thành phố Stalingrad nhưng bị lực lượng của Tướng Vasily Chuikov dùng chiến thuật cận chiến từng căn nhà, đồi Mamayev và nhà máy Máy kéo kéo sát cự ly 30–50m khiến không quân Luftwaffe không dám ném bom. Trong khi Paulus dồn hết thiết giáp vào nội đô, hai sườn dài 200 km trên thảo nguyên giao cho các đơn vị Romania thiếu súng chống tăng!',
        keyManeuver: 'Chiến đấu đô thị tiêu hao hút chặt chủ lực địch vào tâm điểm để làm hở hai cánh sườn chiến dịch.',
        sideAStrengthLabel: 'Chuikov tử thủ nội đô + >1.000.000 quân & 900 xe tăng Liên Xô bí mật ém ở hai đầu cầu Serafimovich & phía Nam',
        sideBStrengthLabel: '~330.000 quân Đức tinh nhuệ dồn vào thành phố, hai sườn Romania phòng ngự mỏng',
        sideAMomentumPct: 48,
        focusCenter: [48.75, 44.51],
        focusZoom: 9,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Tập đoàn quân số 6 Paulus dồn lực công kích dải bờ sông Volga',
            unitType: 'infantry',
            from: [48.75, 44.3],
            to: [48.75, 44.52],
          },
        ],
        zones: [
          {
            label: 'Nội đô Stalingrad & Đồi Mamayev Kurgan rực lửa',
            lat: 48.742,
            lng: 44.537,
            radiusMeters: 14000,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: '19 – 23/11/1942 • Chiến dịch Sao Thiên Vương (Operation Uranus) — Hai gọng kìm T-34 khép tại Kalach!',
        title: 'Bão pháo Katyusha nổ súng trong bão tuyết — Hai mũi thiết giáp Liên Xô nghiền nát hai sườn và hợp điểm tại cầu Kalach sau 4 ngày!',
        tacticalSummary:
          '07h30 sáng 19/11/1942, 3.500 khẩu pháo và giàn Katyusha khai hỏa: Phương diện quân Tây Nam (Vatutin) từ phía Bắc sông Đông và ngày 20/11 Phương diện quân Stalingrad (Yeremenko) từ phía Nam đồng loạt tung hàng trăm xe tăng T-34 đè bẹp Tập đoàn quân 3 & 4 Romania! Chỉ sau 96 giờ tiến công thần tốc trong tuyết trắng, chiều 23/11 hai gọng kìm xe tăng Liên Xô ôm nhau tại thị trấn cầu Kalach-na-Donu, khóa chặt gần 300.000 quân của Paulus trong "Cái chảo Stalingrad"!',
        keyManeuver: 'Đại hợp vây cơ giới hóa hai tầng (vòng vây trong khóa Paulus, vòng vây ngoài ngăn quân tiếp viện Đức).',
        sideAStrengthLabel: '1.100.000 Hồng quân khép chặt vòng vây chiến lược đường kính 50 km',
        sideBStrengthLabel: '~290.000 quân Tập đoàn quân số 6 Đức bị cắt đứt hoàn toàn trong túi vây',
        sideAMomentumPct: 84,
        focusCenter: [48.7, 43.95],
        focusZoom: 8,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Gọng kìm thiết giáp Bắc (Phương diện quân Tây Nam - Vatutin) từ Serafimovich lao xuống Kalach',
            unitType: 'armor-air',
            from: [49.55, 42.75],
            waypoints: [[49.1, 43.2]],
            to: [48.69, 43.53],
          },
          {
            side: 'A',
            unitLabel: 'Gọng kìm thiết giáp Nam (Phương diện quân Stalingrad - Yeremenko) quặt ngược lên Kalach',
            unitType: 'armor-air',
            from: [48.25, 44.55],
            waypoints: [[48.35, 43.9]],
            to: [48.68, 43.54],
          },
        ],
        zones: [
          {
            label: 'Điểm hợp vây lịch sử tại cầu Kalach-na-Donu (23/11/1942)',
            lat: 48.69,
            lng: 43.53,
            radiusMeters: 18000,
            side: 'A',
          },
          {
            label: 'Túi vây Kessel giam chặt Tập đoàn quân số 6 Đức',
            lat: 48.74,
            lng: 44.32,
            radiusMeters: 28000,
            side: 'trap',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: '12 – 24/12/1942 • Đập tan cuộc giải vây "Bão Mùa Đông" của Manstein & Cắt cầu hàng không',
        title: 'Tập đoàn quân Cận vệ số 2 chặn đứng mũi thiết giáp Manstein cách túi vây 48 km — Đánh chiếm sân bay Tatsinskaya!',
        tacticalSummary:
          'Hitler cấm Paulus phá vây và giao Thống chế Manstein mở Chiến dịch Bão Mùa Đông (Wintergewitter) đánh từ Kotelnikovo lên giải cứu, trong khi Göring hứa hẹn cầu hàng không 500 tấn/ngày. Hồng quân tung Tập đoàn quân Cận vệ 2 chặn đứng xe tăng Manstein trên sông Myshkova (cách vòng vây 48 km) đồng thời Quân đoàn tăng 24 đột kích sâu 240 km nghiền nát sân bay vận tải Đức tại Tatsinskaya!',
        keyManeuver: 'Bẻ gãy mũi cứu viện bên ngoài kết hợp triệt hạ căn cứ không vận tiếp tế.',
        sideAStrengthLabel: 'Đẩy lùi Manstein hơn 150 km về hướng Rostov',
        sideBStrengthLabel: 'Cầu hàng không Đức chỉ đạt <90 tấn/ngày giữa cái lạnh -30°C, quân Paulus đói cóng',
        sideAMomentumPct: 94,
        focusCenter: [48.3, 43.8],
        focusZoom: 8,
        vectors: [
          {
            side: 'B',
            unitLabel: 'Mũi thiết giáp giải vây Manstein (Wintergewitter) bị chặn đứng tại sông Myshkova',
            unitType: 'armor-air',
            from: [47.63, 43.14],
            to: [48.22, 43.75],
          },
          {
            side: 'A',
            unitLabel: 'Tập đoàn quân Cận vệ số 2 Liên Xô phản kích đánh bật Manstein',
            unitType: 'armor-air',
            from: [48.45, 44.0],
            to: [47.9, 43.35],
          },
        ],
        zones: [
          {
            label: 'Sông Myshkova — Điểm dừng cuối cùng của quân giải vây Đức',
            lat: 48.22,
            lng: 43.75,
            radiusMeters: 16000,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: '10/01 – 02/02/1943 • Chiến dịch Chiếc Vòng (Operation Koltso) & Thống chế Paulus đầu hàng',
        title: 'Chiếm nốt hai sân bay Pitomnik & Gumrak — Thống chế đầu tiên trong lịch sử nước Đức hạ vũ khí đầu hàng!',
        tacticalSummary:
          'Ngày 10/01/1943, Phương diện quân Sông Đông của Tướng Rokossovsky mở Chiến dịch Chiếc Vòng (Koltso) xẻ đôi túi vây Stalingrad, đánh chiếm hai sân bay dã chiến cuối cùng Pitomnik và Gumrak. Vừa được Hitler thăng hàm Thống chế (ngầm ép tự sát vì chưa từng có Thống chế Đức nào bị bắt sống), ngày 31/01/1943 Friedrich Paulus cùng 22 tướng lĩnh và 91.000 quân sống sót đầu hàng, xoay chuyển vĩnh viễn cục diện Thế chiến II!',
        keyManeuver: 'Chia cắt và thanh toán trọn vẹn tập đoàn quân lớn nhất của Wehrmacht trên Mặt trận phía Đông.',
        sideAStrengthLabel: 'Hồng quân Liên Xô giành thế chủ động chiến lược suốt quãng đường tới Berlin 1945!',
        sideBStrengthLabel: '~800.000 thương vong phe Trục toàn chiến dịch; 91.000 tù binh cùng Thống chế Paulus đầu hàng',
        sideAMomentumPct: 100,
        focusCenter: [48.74, 44.45],
        focusZoom: 9,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Phương diện quân Sông Đông (Rokossovsky) ép từ Tây sang Đông xóa sổ hoàn toàn túi vây',
            unitType: 'armor-air',
            from: [48.75, 43.9],
            to: [48.74, 44.51],
          },
        ],
        zones: [
          {
            label: 'Stalingrad Anh hùng — Bước ngoặt vĩ đại của Thế chiến II (02/02/1943)',
            lat: 48.74,
            lng: 44.51,
            radiusMeters: 20000,
            side: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'normandy-dday-1944-replay',
    title: 'Sa Bàn Chiến Dịch Overlord — Cuộc Đổ Bộ Normandy D-Day (06/06/1944)',
    shortTitle: 'Đổ bộ Normandy D-Day 1944',
    dateDisplay: '06/06/1944',
    yearNumeric: 1944,
    theaterRegion: 'europe-mediterranean',
    relatedWarId: 'world-war-ii',
    countryIsos: ['USA', 'GBR', 'CAN', 'FRA', 'DEU'],
    defaultCenter: [49.38, -0.75],
    defaultZoom: 9,
    sideAName: 'Lực lượng Viễn chinh Đồng Minh (Mỹ, Anh, Canada, Pháp Tự do...)',
    sideACommander: 'Đại tướng Dwight D. Eisenhower, Thống chế Bernard Montgomery, Omar Bradley',
    sideBName: 'Cụm Tập đoàn quân B Đức Quốc xã ("Bức tường Đại Tây Dương")',
    sideBCommander: 'Thống chế Gerd von Rundstedt & Thống chế Erwin Rommel',
    decisiveFactor:
      'Chiến dịch nghi binh Operation Fortitude lừa Hitler giữ Tập đoàn quân 15 và các sư đoàn Panzer ở Pas-de-Calais, kết hợp 23.000 lính dù khóa hai đầu sườn trong đêm trước khi 6.939 tàu chiến – tàu đổ bộ tràn lên 5 bãi biển lúc bình minh!',
    phases: [
      {
        phaseNumber: 1,
        timeStamp: '00:15 – 05:00 rạng sáng 06/06/1944 • Lính dù & Tàu lượn khóa hai bên sườn bán đảo',
        title: '23.400 lính dù Mỹ (Sư đoàn 82 & 101) và Anh (Sư đoàn 6) nhảy xuống sau lưng Bức tường Đại Tây Dương!',
        tacticalSummary:
          'Ngay sau nửa đêm 06/06/1944, hơn 1.200 máy bay vận tải C-47 và tàu lượn thả Sư đoàn Không vận 82 & 101 Mỹ xuống gốc bán đảo Cotentin (phía Tây bãi Utah) và Sư đoàn Không vận số 6 Anh chiếm cầu Pegasus bên bờ sông Orne (phía Đông bãi Sword), khóa chặt các cây cầu huyết mạch ngăn thiết giáp Đức phản kích vào hai sườn bãi đổ bộ!',
        keyManeuver: 'Đổ bộ đường không thẳng đứng khóa hai sườn chiến dịch trước giờ tàu há mồm cập bờ.',
        sideAStrengthLabel: '23.400 lính dù + 11.590 máy bay Đồng minh làm chủ hoàn toàn bầu trời',
        sideBStrengthLabel: '~50.000 quân Đức rải dọc 80 km bờ biển Normandy (thiết giáp Panzer bị kìm chưa được lệnh Hitler điều động!)',
        sideAMomentumPct: 64,
        focusCenter: [49.35, -0.75],
        focusZoom: 9,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Sư đoàn Dù 82 & 101 Mỹ nhảy dù xuống Sainte-Mère-Église khóa sườn Tây Utah',
            unitType: 'armor-air',
            from: [49.75, -1.35],
            to: [49.41, -1.31],
          },
          {
            side: 'A',
            unitLabel: 'Sư đoàn Dù số 6 Anh đổ bộ tàu lượn chiếm Cầu Pegasus khóa sườn Đông sông Orne',
            unitType: 'armor-air',
            from: [49.65, -0.25],
            to: [49.242, -0.274],
          },
        ],
        zones: [
          {
            label: 'Đầu cầu Không vận Sainte-Mère-Église (Mỹ)',
            lat: 49.41,
            lng: -1.31,
            radiusMeters: 9000,
            side: 'A',
          },
          {
            label: 'Đầu cầu Cầu Pegasus sông Orne (Anh)',
            lat: 49.242,
            lng: -0.274,
            radiusMeters: 7000,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 2,
        timeStamp: '05:30 – 07:30 sáng 06/06/1944 • Hạm đội 6.939 tàu pháo kích & Đổ bộ đồng loạt 5 bãi biển',
        title: 'Cuộc đổ bộ đường biển lớn nhất lịch sử nhân loại trên 5 bãi biển: Utah, Omaha, Gold, Juno, Sword!',
        tacticalSummary:
          'Sau đợt pháo hạm dữ dội từ hàng trăm thiết giáp hạm và tuần dương hạm, lúc 06h30 quân Mỹ đổ bộ lên bãi Utah & Omaha (cùng Biệt kích Rangers leo vách đá dựng đứng Pointe du Hoc), đến 07h25 quân Anh và Canada đổ bộ lên các bãi Gold, Juno và Sword! Tại Utah, Gold, Juno, Sword quân Đồng minh nhanh chóng chọc thủng công sự ven biển, riêng tại bãi Omaha vách cao hỏa lực Sư đoàn 352 Đức bắn quét dữ dội!',
        keyManeuver: 'Hiệp đồng Hải – Lục – Không quân quy mô 156.000 quân vượt eo biển Manche chỉ trong 24 giờ đầu.',
        sideAStrengthLabel: '132.000 quân đổ bộ đường biển trên 5 mũi dài 80 km',
        sideBStrengthLabel: 'Lô cốt Bức tường Đại Tây Dương kháng cự quyết liệt nhất tại bãi Omaha',
        sideAMomentumPct: 76,
        focusCenter: [49.36, -0.78],
        focusZoom: 9,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Quân đoàn VII Mỹ đổ bộ bãi biển Utah',
            unitType: 'navy',
            from: [49.62, -1.08],
            to: [49.415, -1.175],
          },
          {
            side: 'A',
            unitLabel: 'Quân đoàn V Mỹ (Sư đoàn 1 & 29) đổ bộ bãi biển Omaha & Pointe du Hoc',
            unitType: 'navy',
            from: [49.58, -0.86],
            to: [49.369, -0.871],
          },
          {
            side: 'A',
            unitLabel: 'Quân Anh & Canada đổ bộ 3 bãi Gold – Juno – Sword',
            unitType: 'navy',
            from: [49.56, -0.46],
            to: [49.335, -0.46],
          },
        ],
        zones: [
          {
            label: 'Bãi biển "Omaha Đẫm máu" (Bloody Omaha)',
            lat: 49.369,
            lng: -0.871,
            radiusMeters: 7500,
            side: 'clash',
          },
        ],
      },
      {
        phaseNumber: 3,
        timeStamp: '09:30 – 14:00 • Khu trục hạm Mỹ áp sát bờ 800m yểm trợ chọc thủng vách cao điểm Omaha',
        title: 'Các khu trục hạm Mỹ liều chạm đáy cát nã pháo trực xạ vào lô cốt Đức — Bộ binh Mỹ vượt đỉnh vách đá Omaha!',
        tacticalSummary:
          'Trước nguy cơ bãi Omaha bị ghìm chặt trên bãi cát, hàng loạt khu trục hạm Hải quân Mỹ bất chấp mắc cạn và thủy lôi lao sát vào cách bờ chỉ 800m bắn pháo trực xạ 127mm đập nát các lô cốt bê tông Đức trên vách đồi! Các toán công binh dùng ống nổ Bangalore phá hàng rào thép gai, bộ binh Sư đoàn 1 & 29 Mỹ tràn lên chiếm các lối thoát Vierville – Saint-Laurent lúc đầu giờ chiều!',
        keyManeuver: 'Hỏa lực hải pháo áp sát cự ly gần mở nút thắt nguy hiểm nhất toàn chiến dịch.',
        sideAStrengthLabel: 'Cả 5 bãi đổ bộ đều mở sâu được 3–10 km vào đất liền Pháp',
        sideBStrengthLabel: 'Sư đoàn Panzer 21 Đức phản kích đơn lẻ chiều muộn giữa Juno – Sword nhưng bị đánh lui',
        sideAMomentumPct: 90,
        focusCenter: [49.34, -0.72],
        focusZoom: 9,
        vectors: [
          {
            side: 'A',
            unitLabel: 'Sư đoàn 1 & 29 Mỹ chọc thủng vách cao điểm Omaha tiến sâu vào Vierville – Colleville',
            unitType: 'infantry',
            from: [49.369, -0.871],
            to: [49.33, -0.88],
          },
          {
            side: 'B',
            unitLabel: 'Đợt phản kích lẻ tẻ của Sư đoàn Thiết giáp 21 Đức về hướng biển bị chặn đứng',
            unitType: 'armor-air',
            from: [49.18, -0.36],
            to: [49.28, -0.37],
          },
        ],
        zones: [
          {
            label: 'Đầu cầu Omaha – Gold – Juno – Sword đứng vững',
            lat: 49.34,
            lng: -0.62,
            radiusMeters: 16000,
            side: 'A',
          },
        ],
      },
      {
        phaseNumber: 4,
        timeStamp: 'Đêm 06/06 – 12/06/1944 • Hợp nhất 5 bãi đổ bộ mở Mặt trận thứ Hai giải phóng Tây Âu',
        title: '156.000 quân Đồng minh trụ vững trong Ngày D — Nối liền toàn tuyến đầu cầu dài 80 km giải phóng nước Pháp!',
        tacticalSummary:
          'Tính đến nửa đêm 06/06/1944, 156.000 binh sĩ Đồng minh cùng hàng nghìn phương tiện cơ giới đã đổ bộ thành công lên đất Pháp (thương vong ~10.000 người, thấp hơn nhiều dự báo). Vài ngày tiếp theo cả 5 đầu cầu Utah – Omaha – Gold – Juno – Sword nối liền thành mặt trận thống nhất vững chắc, mở toang Mặt trận thứ Hai ở Tây Âu giải phóng Paris (08/1944) và tiến thẳng vào nước Đức cùng Hồng quân Liên Xô!',
        keyManeuver: 'Thiết lập cảng nhân tạo Mulberry nuôi sống hàng triệu quân cơ giới giải phóng Tây Âu.',
        sideAStrengthLabel: 'Mặt trận thứ Hai hình thành vững chắc (hơn 2 triệu quân đổ bộ tới cuối tháng 8/1944)',
        sideBStrengthLabel: 'Đức Quốc xã bị kẹp cứng giữa hai gọng kìm Đông – Tây không thể cứu vãn',
        sideAMomentumPct: 100,
        focusCenter: [49.34, -0.75],
        focusZoom: 9,
        vectors: [],
        zones: [
          {
            label: 'Đầu cầu Chiến lược Normandy thống nhất dài 80 km',
            lat: 49.34,
            lng: -0.75,
            radiusMeters: 28000,
            side: 'A',
          },
        ],
      },
    ],
  },
];

const THEATER_SORT_PRIORITY: Record<TacticalBattleScenario['theaterRegion'], number> = {
  vietnam: 0,
  'east-asia': 1,
  'europe-mediterranean': 2,
};

export const TACTICAL_BATTLE_SCENARIOS: TacticalBattleScenario[] = [
  ...CORE_TACTICAL_BATTLE_SCENARIOS,
  ...EXTRA_TACTICAL_SCENARIOS_PART1,
  ...EXTRA_TACTICAL_SCENARIOS_PART2,
].sort((a, b) => {
  const regionDiff =
    THEATER_SORT_PRIORITY[a.theaterRegion] - THEATER_SORT_PRIORITY[b.theaterRegion];
  if (regionDiff !== 0) return regionDiff;
  return a.yearNumeric - b.yearNumeric;
});

export function findScenarioForWarId(warId: string): TacticalBattleScenario | undefined {
  return TACTICAL_BATTLE_SCENARIOS.find((s) => s.relatedWarId === warId);
}

export function findScenariosForWarId(warId: string): TacticalBattleScenario[] {
  return TACTICAL_BATTLE_SCENARIOS.filter((s) => s.relatedWarId === warId);
}

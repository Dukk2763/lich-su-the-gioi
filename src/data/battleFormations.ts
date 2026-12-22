import { EraId } from '../types/history';
import { EXTRA_BATTLE_FORMATIONS } from './extraBattleFormations';

export type FormationCategory =
  | 'vietnam-art'
  | 'eastern-arrays'
  | 'western-classical'
  | 'modern-multidomain';

export type FormationTerrainPreset =
  | 'plain'
  | 'river-tidal'
  | 'mountain-pass'
  | 'fortress-trench'
  | 'open-sea'
  | 'digital-multidomain';

export type TacticalUnitKind =
  | 'infantry'
  | 'pikemen'
  | 'cavalry'
  | 'ranged'
  | 'command'
  | 'naval'
  | 'armor'
  | 'elephant'
  | 'drone';

export interface DiagramUnitBlock {
  id: string;
  side: 'ally' | 'enemy';
  kind: TacticalUnitKind;
  label: string;
  x: number; // 0..640
  y: number; // 0..340
  w?: number;
  h?: number;
  shape?: 'rect' | 'circle' | 'wedge' | 'arc';
}

export interface DiagramVectorArrow {
  from: [number, number];
  to: [number, number];
  curve?: [number, number];
  side: 'ally' | 'enemy';
  dashed?: boolean;
  label?: string;
}

export interface FormationDiagramPhase {
  phaseTitle: string;
  tacticalNote: string;
  units: DiagramUnitBlock[];
  arrows: DiagramVectorArrow[];
}

export interface BattleFormationRecord {
  id: string;
  shortName: string;
  name: string;
  originalOrAltName: string;
  category: FormationCategory;
  eraId: EraId;
  flagCode: string;
  originAndStrategists: string;
  activePeriod: string;
  startYear: number;
  terrainPreset: FormationTerrainPreset;
  idealTerrain: string;
  corePrinciple: string;
  formationStructure: string;
  strengths: string[];
  weaknessesAndCounters: string;
  famousBattlesApplied: string[];
  relatedWarIds: string[];
  relatedCommanderIds: string[];
  phases: [FormationDiagramPhase, FormationDiagramPhase, FormationDiagramPhase];
}

export interface FormationCounterPair {
  id: string;
  dominantFormationName: string;
  dominantId?: string;
  counterFormationName: string;
  counterId?: string;
  historicalShowdown: string;
  mechanismOfCounter: string;
  warId?: string;
}

export const FORMATION_CATEGORY_META: Record<
  FormationCategory,
  { label: string; shortLabel: string; badgeClass: string }
> = {
  'vietnam-art': {
    label: 'Thế Trận & Nghệ Thuật Bày Trận Việt Nam',
    shortLabel: 'Thế Trận Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/40',
  },
  'eastern-arrays': {
    label: 'Bát Trận & Trận Pháp Cổ Điển Phương Đông',
    shortLabel: 'Trận Đồ Phương Đông',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
  },
  'western-classical': {
    label: 'Phương Trận, Đội Hình & Hải Chiến Phương Tây',
    shortLabel: 'Phương Trận Phương Tây',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/40',
  },
  'modern-multidomain': {
    label: 'Hiệp Đồng Cơ Giới, Chiều Sâu & Đa Miền – UAV',
    shortLabel: 'Hiện Đại & UAV 2026',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  },
};

const BASE_BATTLE_FORMATIONS: BattleFormationRecord[] = [
  // ======================== 1. THẾ TRẬN & NGHỆ THUẬT BÀY TRẬN VIỆT NAM (5 TRẬN ĐỒ) ========================
  {
    id: 'bach-dang-tidal-stakes-trap',
    shortName: 'Trận Đồ Cọc Ngầm Thủy Triều Sông Bạch Đằng',
    name: 'Trận Đồ Cọc Ngầm Lợi Dụng Thủy Triều & Túi Mai Phục Thủy – Bộ Sông Bạch Đằng',
    originalOrAltName: 'Bạch Đằng Tidal Stake-Trap & Riverine Ambush Array (938 • 981 • 1288)',
    category: 'vietnam-art',
    eraId: 'medieval',
    flagCode: 'dai-viet-tran',
    originAndStrategists:
      'Tiền Ngô Vương Ngô Quyền (938), Hoàng đế Lê Đại Hành (981) & Hưng Đạo Đại Vương Trần Quốc Tuấn (09/04/1288)',
    activePeriod: '938 – 1288',
    startYear: 938,
    terrainPreset: 'river-tidal',
    idealTerrain: 'Cửa sông – vịnh biển có biên độ thủy triều lên xuống mạnh 3–4 mét/ngày và núi đá, rừng sú vẹt che hai bờ',
    corePrinciple:
      'Biến sức mạnh tàu to – buồm lớn của hạm đội xâm lược thành tử huyệt không thể cứu vãn: đóng hàng nghìn cọc gỗ lim vạt nhọn bịt sắt ngầm dưới các lạch sông sao cho **lúc triều cường mặt nước che kín đầu cọc**, dùng thuyền nhẹ nhử địch đuổi sâu qua bãi cọc, cầm chân đúng tới **giờ nước ròng chảy xiết** rồi tung cả hai bờ lẫn bè lửa ép toàn bộ hạm đội địch trôi ngược đâm thủng đáy vào rừng cọc sắt!',
    formationStructure:
      '1. Đội Thuyền Nhẹ Khiêu Chiến (Nguyễn Khoái / Thánh Dực Quân): Vượt qua bãi cọc lúc nước lớn để đánh nhử rồi giả thua rút chạy. 2. Hệ thống Bãi Cọc Ngầm (Yên Giang – Đồng Vạn Muối – sông Chanh – Kênh Nam): Khóa kín mọi lối ra biển. 3. Hai Cánh Đại Quân Bộ – Thủy Mai Phục Hai Bờ (Tràng Kênh – Núi Đèo). 4. Đội Thuyền Chặn Thượng Lưu & Bè Lửa Khô tẩm nhựa thông thả xuôi dòng.',
    strengths: [
      'Không cần đóng tàu lớn ngang ngửa đối phương vẫn có thể tiêu diệt sạch 100% hạm đội 400–600 chiến thuyền trong một buổi sáng.',
      'Khi đáy thuyền địch đã mắc cứng trên cọc giữa dòng nước rút, thủy binh địch mất toàn bộ khả năng cơ động và trở thành bia bắn cho hỏa tiễn hai bờ.',
    ],
    weaknessesAndCounters:
      'Đòi hỏi tính toán lịch thủy văn chính xác tuyệt đối đến từng khắc đồng hồ và giữ bí mật tuyệt đối bãi cọc trước tai mắt trinh sát địch; nếu địch rút lui sớm trước khi triều rút thì bẫy chưa kịp phát huy tối đa.',
    famousBattlesApplied: [
      'Đại thắng Bạch Đằng năm 938 (Ngô Quyền giết Lưu Hoằng Tháo, kết thúc 1.000 năm Bắc thuộc) và Đại thắng Bạch Đằng ngày 09/04/1288 (Trần Hưng Đạo – Vua Trần bắt sống Ô Mã Nhi, Phàn Tiếp, thu 400 chiến thuyền Nguyên Mông).',
    ],
    relatedWarIds: ['bach-dang-938', 'dai-viet-mongol-wars'],
    relatedCommanderIds: ['ngo-quyen-bach-dang', 'tran-hung-dao'],
    phases: [
      {
        phaseTitle: '1. Triều Cường Che Kín Cọc — Thuyền Nhẹ Nhử Địch',
        tacticalNote:
          'Lúc bình minh nước thủy triều dâng cao che khuất hoàn toàn bãi cọc lim bịt sắt ở hạ lưu; đội thuyền nhẹ Đại Việt ra khiêu chiến rồi giả thua chèo ngược lên thượng lưu nhử đại hạm đội địch đuổi theo.',
        units: [
          { id: 'bd-amb-N', side: 'ally', kind: 'infantry', label: 'Phục binh Bờ Bắc (Tràng Kênh)', x: 260, y: 55, w: 190, h: 32 },
          { id: 'bd-bait', side: 'ally', kind: 'naval', label: 'Thuyền nhẹ Đại Việt giả thua!', x: 165, y: 170, w: 155, h: 34 },
          { id: 'bd-en-fleet', side: 'enemy', kind: 'naval', label: 'Đại Hạm Đội Địch vượt qua trên đầu cọc!', x: 445, y: 170, w: 205, h: 42 },
          { id: 'bd-amb-S', side: 'ally', kind: 'infantry', label: 'Phục binh Bờ Nam & Cung nỏ Hỏa tiễn', x: 260, y: 292, w: 210, h: 32 },
        ],
        arrows: [
          { from: [230, 170], to: [105, 170], side: 'ally', dashed: true, label: 'Giả thua nhử địch' },
          { from: [520, 170], to: [330, 170], side: 'enemy', label: 'Đuổi sâu vào bẫy' },
        ],
      },
      {
        phaseTitle: '2. Chặn Đánh Thượng Lưu Cầm Chân Chờ Nước Rút',
        tacticalNote:
          'Khi toàn bộ hạm đội địch đã lọt qua phía trong bãi cọc, đại quân chủ lực của Vua Trần – Trần Hưng Đạo từ thượng lưu bất ngờ đổ ra chặn đầu quyết liệt để giữ chân địch cho tới đúng thời khắc thủy triều rút mạnh!',
        units: [
          { id: 'bd-amb-N', side: 'ally', kind: 'ranged', label: 'Quân Bờ Bắc xuất kích bắn hỏa tiễn', x: 295, y: 68, w: 195, h: 32 },
          { id: 'bd-block', side: 'ally', kind: 'naval', label: 'Chủ lực Thủy quân chặn đầu + Bè lửa!', x: 120, y: 170, w: 145, h: 42 },
          { id: 'bd-en-fleet', side: 'enemy', kind: 'naval', label: 'Hạm đội Địch quay đầu tháo chạy xuôi dòng!', x: 325, y: 170, w: 185, h: 42 },
          { id: 'bd-amb-S', side: 'ally', kind: 'ranged', label: 'Quân Bờ Nam đổ ra khóa luồng lạch', x: 295, y: 278, w: 195, h: 32 },
        ],
        arrows: [
          { from: [185, 170], to: [245, 170], side: 'ally', label: 'Thả bè lửa xuôi dòng' },
          { from: [365, 170], to: [485, 170], side: 'enemy', label: 'Trôi theo triều rút!' },
        ],
      },
      {
        phaseTitle: '3. Triều Rút Lộ Rừng Cọc Sắt — Toàn Diệt Hạm Đội',
        tacticalNote:
          'Nước ròng chảy xiết đẩy hàng trăm chiến thuyền lớn của địch va vỡ nát đáy vào bãi cọc sắt nhô lên; bốn mặt quân Đại Việt cùng bè lửa ập vào tiêu diệt và bắt sống toàn bộ thống lĩnh địch!',
        units: [
          { id: 'bd-amb-N', side: 'ally', kind: 'ranged', label: 'Bờ Bắc bắn cháy tàu mắc cạn', x: 445, y: 72, w: 185, h: 32 },
          { id: 'bd-chase', side: 'ally', kind: 'naval', label: 'Thủy quân Đại Việt truy kích + Bè lửa', x: 235, y: 170, w: 175, h: 40 },
          { id: 'bd-en-fleet', side: 'enemy', kind: 'naval', label: '400 Tàu Địch thủng đáy kẹt cứng trên Bãi Cọc!', x: 475, y: 170, w: 195, h: 46 },
          { id: 'bd-amb-S', side: 'ally', kind: 'ranged', label: 'Bờ Nam đổ bộ bắt sống tướng địch', x: 445, y: 275, w: 185, h: 32 },
        ],
        arrows: [
          { from: [320, 170], to: [380, 170], side: 'ally', label: 'Thiêu rụi & Bắt sống' },
          { from: [455, 92], to: [465, 145], side: 'ally' },
          { from: [455, 255], to: [465, 196], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'nhu-nguyet-layered-river-defense',
    shortName: 'Phòng Tuyến Sông Như Nguyệt & Tập Kích Đêm',
    name: 'Thế Trận Phòng Tuyến Lũy Sông Nhiều Tầng Kết Hợp Thủy Quân Phản Kích Đêm (Sông Như Nguyệt)',
    originalOrAltName: 'Như Nguyệt Multi-Layered River Rampart & Night Counter-Offensive (1077)',
    category: 'vietnam-art',
    eraId: 'medieval',
    flagCode: 'dai-viet-ly',
    originAndStrategists: 'Thái úy Quốc công Lý Thường Kiệt (Đại Việt — Triều Lý, 1076 – 1077)',
    activePeriod: '1076 – 1077 (Kế thừa ở Lũy Thầy thế kỷ 17)',
    startYear: 1077,
    terrainPreset: 'river-tidal',
    idealTerrain: 'Con sông tự nhiên chắn ngang trục đường bộ tiến về kinh đô Thăng Long (sông Cầu / Như Nguyệt)',
    corePrinciple:
      'Dùng địa hình sông rộng phối hợp chiến lũy nhân tạo dài 30 km để **triệt tiêu hoàn toàn tốc độ kỵ binh phương Bắc**, giam chân 10 vạn đại quân viễn chinh đối phương giữa sương lam chướng khí đến lúc mỏi mệt lương cạn; ngay khi địch chểnh mảng và sĩ khí ta bùng nổ nhờ bài thơ thần *"Nam Quốc Sơn Hà"*, lập tức tung thủy bộ vượt sông đánh úp ban đêm!',
    formationStructure:
      '1. Lòng sông Như Nguyệt làm hào nước tự nhiên. 2. Bờ Nam: Đắp lũy đất cao cắm hàng vạn thân tre đực dày nhiều lớp và hầm chông rộng hàng trượng. 3. Các Đội Binh Bộ & Tượng Binh Cơ Động đóng ngay sau lũy (hễ tốp địch nào bắc cầu phao sang sông là dồn voi chiến tiêu diệt gọn ngay trên bãi sông). 4. Đại bản doanh Thủy quân ém kín ở ngã ba sông Lục Đầu – Vạn Xuân làm quả đấm chiến lược.',
    strengths: [
      'Biến đội quân viễn chinh đông đảo, tốn hàng nghìn phu gánh lương mỗi ngày của địch thành gánh nặng tự suy sụp theo thời gian.',
      'Chuyển hóa chớp nhoáng từ phòng ngự tích cực sang tổng phản công chiến lược ban đêm khiến địch không kịp trở tay.',
    ],
    weaknessesAndCounters:
      'Nếu không có hạm đội thủy quân đủ mạnh làm chủ mặt sông thì kẻ địch ở thượng lưu có thể đóng bè gỗ vượt sông ở khúc vắng (như mũi Miêu Lý dùng bè vượt bến Như Nguyệt đợt đầu nhưng bị Lý Thường Kiệt phản kích đẩy xuống sông).',
    famousBattlesApplied: [
      'Đại thắng Phòng tuyến sông Như Nguyệt (Mùa xuân 1077): Đánh bại hai đợt vượt sông của Quách Quỳ – Miêu Lý, rồi vượt sông tập kích đêm doanh trại Phó tướng Triệu Tiết tiêu diệt quá nửa quân Tống.',
    ],
    relatedWarIds: ['song-dai-viet-war-1075'],
    relatedCommanderIds: ['ly-thuong-kiet'],
    phases: [
      {
        phaseTitle: '1. Lập Lũy Tre Đất 30 Km Chặn Đứng Đại Quân Viễn Chinh',
        tacticalNote:
          'Đại quân Bắc Tống của Quách Quỳ – Triệu Tiết kéo tới bờ Bắc sông Như Nguyệt nhưng bị chặn đứng trước dòng sông và bức tường lũy đất – rào tre nhiều lớp suốt gần hai tháng, lương thảo hao hụt nặng.',
        units: [
          { id: 'nn-en-W', side: 'enemy', kind: 'infantry', label: 'Doanh trại Quách Quỳ (Chủ lực Tống)', x: 205, y: 65, w: 185, h: 38 },
          { id: 'nn-en-E', side: 'enemy', kind: 'cavalry', label: 'Doanh trại Phó tướng Triệu Tiết', x: 455, y: 68, w: 175, h: 36 },
          { id: 'nn-wall', side: 'ally', kind: 'pikemen', label: 'Lũy Đất + Rào Tre Nhiều Tầng & Hầm Chông Bờ Nam', x: 300, y: 235, w: 360, h: 34 },
          { id: 'nn-el', side: 'ally', kind: 'elephant', label: 'Chủ lực & Tượng binh Lý Thường Kiệt', x: 245, y: 292, w: 195, h: 34 },
          { id: 'nn-nav', side: 'ally', kind: 'naval', label: 'Thủy quân ém tại Vạn Xuân', x: 525, y: 175, w: 145, h: 34 },
        ],
        arrows: [
          { from: [205, 88], to: [205, 138], side: 'enemy', dashed: true, label: 'Bế tắc trước sông & lũy' },
        ],
      },
      {
        phaseTitle: '2. Bẻ Gãy Mũi Bắc Cầu Phao Vượt Sông Của Địch',
        tacticalNote:
          'Địch liều lĩnh bắc cầu phao đưa đội xung kích vượt sang bờ Nam; Lý Thường Kiệt đợi địch vừa qua nửa chừng liền tung Tượng binh và Kỵ bộ cơ động cắt đứt cầu phao, dồn tiêu diệt gọn cánh quân vượt sông!',
        units: [
          { id: 'nn-en-W', side: 'enemy', kind: 'infantry', label: 'Quách Quỳ bên bờ Bắc bất lực cứu', x: 195, y: 65, w: 180, h: 36 },
          { id: 'nn-en-E', side: 'enemy', kind: 'cavalry', label: 'Trại Triệu Tiết mỏi mệt chểnh mảng', x: 465, y: 68, w: 175, h: 36 },
          { id: 'nn-en-cross', side: 'enemy', kind: 'infantry', label: 'Mũi vượt sông bị cắt cầu phao!', x: 215, y: 205, w: 145, h: 32 },
          { id: 'nn-el', side: 'ally', kind: 'elephant', label: 'Tượng binh & Bộ binh phản kích bãi sông', x: 225, y: 268, w: 205, h: 36 },
          { id: 'nn-nav', side: 'ally', kind: 'naval', label: 'Thủy quân bí mật cơ động trong đêm', x: 485, y: 170, w: 165, h: 34 },
        ],
        arrows: [
          { from: [225, 248], to: [215, 222], side: 'ally', label: 'Đẩy địch xuống sông' },
          { from: [420, 170], to: [330, 170], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '3. Vang Vọng "Nam Quốc Sơn Hà" & Vượt Sông Tập Kích Đêm',
        tacticalNote:
          'Sau đêm bài thơ Thần vang lên từ đền Trương Hống – Trương Hát khích lệ ba quân, Lý Thường Kiệt bất ngờ tung đại quân vượt sông đánh thẳng vào trại yếu hơn của Triệu Tiết trong đêm tối, tiêu diệt quá nửa quân Tống!',
        units: [
          { id: 'nn-en-W', side: 'enemy', kind: 'infantry', label: 'Quách Quỳ hoảng hốt xin giảng hòa rút quân!', x: 175, y: 65, w: 185, h: 36 },
          { id: 'nn-en-E', side: 'enemy', kind: 'cavalry', label: 'Doanh trại Triệu Tiết vỡ nát trong đêm!', x: 465, y: 72, w: 175, h: 40 },
          { id: 'nn-atk1', side: 'ally', kind: 'naval', label: 'Thủy quân Đại Việt đổ bộ đánh úp!', x: 455, y: 148, w: 180, h: 36 },
          { id: 'nn-atk2', side: 'ally', kind: 'elephant', label: 'Đại quân vượt sông khóa kiềm chế Quách Quỳ', x: 215, y: 155, w: 175, h: 36 },
        ],
        arrows: [
          { from: [460, 128], to: [465, 96], side: 'ally', label: 'Tập kích đêm dứt điểm!' },
          { from: [215, 135], to: [195, 88], side: 'ally', dashed: true, label: 'Kiềm chế' },
        ],
      },
    ],
  },
  {
    id: 'chi-lang-xuong-giang-ambush-siege',
    shortName: 'Thế Trận Vây Thành Diệt Viện (Chi Lăng – Xương Giang)',
    name: 'Thế Trận "Vây Thành Diệt Viện" & Túi Phục Kích Liên Hoàn Thung Lũng Đá Vôi (Chi Lăng – Xương Giang)',
    originalOrAltName: 'Siege-to-Destroy-Relief Strategy & Chi Lăng Mountain Valley Trap (1427)',
    category: 'vietnam-art',
    eraId: 'early-modern',
    flagCode: 'dai-viet-le',
    originAndStrategists: 'Bình Định Vương Lê Lợi, Đại Quân sư Nguyễn Trãi, Trần Nguyên Hãn, Lê Sát & Lưu Nhân Chú (10 – 11/1427)',
    activePeriod: '1426 – 1427 (Kế thừa ở Chiến dịch Biên giới 1950)',
    startYear: 1427,
    terrainPreset: 'mountain-pass',
    idealTerrain: 'Thung lũng hẹp dài hai bên vách núi đá dựng đứng (Ải Chi Lăng — Quỷ Môn Quan) nối ra đồng bằng thành Xương Giang',
    corePrinciple:
      'Khi 10 vạn quân địch cố thủ trong thành lớn (Đông Quan) và 15 vạn viện binh địch đang kéo sang cứu: nếu mải công thành thì bị viện binh đánh sau lưng "lưỡng đầu thọ địch"! Lê Lợi – Nguyễn Trãi quyết định **chỉ dùng lực lượng nhỏ vây chặt Đông Quan làm "mồi câu"**, hạ sạch các thành nhỏ trên đường viện binh phải đi qua (thành Xương Giang), rồi dồn toàn bộ tinh binh lập **túi phục kích nhiều tầng ở ải Chi Lăng** chém đầu chủ tướng viện binh ngay trận đầu!',
    formationStructure:
      '1. Khối Vây Thành (Đông Quan): Giữ vòng vây + Tâm công không cho Vương Thông nống ra. 2. Đội Kỵ Binh Nhử Mồi (Trần Lựu): Đánh từ ải Pha Lũy rồi giả thua rút chạy qua 4 chặng để kích lòng kiêu ngạo của Tổng binh Liễu Thăng. 3. Túi Phục Kích Hẻm Núi Chi Lăng – Núi Mã Yên (Lê Sát, Lưu Nhân Chú): Giấu tượng binh, nỏ cứng, lao đá hai sườn núi đá vôi. 4. Lưới Vây Kết Liễu Cánh Đồng Xương Giang khóa chặt tàn quân.',
    strengths: [
      'Một mũi tên trúng hai đích: diệt sạch 10 vạn viện binh ngoài biên ải khiến 10 vạn quân giữ thành Đông Quan tự động sụp đổ tinh thần mở cửa xin hàng không tốn máu!',
      'Tách rời bộ phận kỵ binh tiên phong nóng vội của chủ tướng địch khỏi đại quân bộ binh chậm chạp phía sau để "Cầm tặc cầm vương".',
    ],
    weaknessesAndCounters:
      'Yêu cầu tiên quyết là phải hạ cho bằng được cứ điểm trung chuyển của địch (như Trần Nguyên Hãn hạ thành Xương Giang trước 10 ngày Liễu Thăng tới!) để viện binh địch không còn một điểm tựa trú chân nào khi thoát khỏi ải núi.',
    famousBattlesApplied: [
      'Chiến dịch Chi Lăng – Xương Giang (08/10 – 03/11/1427): Chém Tổng binh Liễu Thăng tại núi Mã Yên, lần lượt diệt Lương Minh, Lý Khánh, bắt sống Hoàng Phúc – Thôi Tụ cùng hàng vạn quân Minh; đồng thời đánh tan cánh Mộc Thạnh ở ải Lê Hoa.',
    ],
    relatedWarIds: ['lam-son-uprising'],
    relatedCommanderIds: ['le-loi', 'nguyen-trai'],
    phases: [
      {
        phaseTitle: '1. Giả Thua 4 Chặng — Tách Chủ Tướng Địch Vào Hẻm Núi',
        tacticalNote:
          'Tướng Trần Lựu từ biên ải vừa đánh vừa giả thua rút qua ải Chi Lăng: Tổng binh Liễu Thăng kiêu ngạo dẫn 100 kỵ binh thân tín phóng vọt lên trước bỏ xa đại quân 10 vạn phía sau, lao thẳng vào miệng hẻm núi Mã Yên!',
        units: [
          { id: 'cl-en-main', side: 'enemy', kind: 'infantry', label: 'Đại quân Viện binh 10 vạn tụt phía sau', x: 320, y: 58, w: 205, h: 34 },
          { id: 'cl-en-van', side: 'enemy', kind: 'cavalry', label: 'Tiên phong Liễu Thăng lao vào ải!', x: 320, y: 145, w: 155, h: 36 },
          { id: 'cl-amb-L', side: 'ally', kind: 'ranged', label: 'Phục binh Vách Núi Đá Tây', x: 112, y: 175, w: 135, h: 42 },
          { id: 'cl-amb-R', side: 'ally', kind: 'ranged', label: 'Phục binh Vách Núi Đá Đông', x: 528, y: 175, w: 135, h: 42 },
          { id: 'cl-bait', side: 'ally', kind: 'cavalry', label: 'Đội Trần Lựu giả thua nhử mồi', x: 320, y: 245, w: 165, h: 34 },
        ],
        arrows: [
          { from: [320, 215], to: [320, 285], side: 'ally', dashed: true, label: 'Giả thua rút sâu' },
          { from: [320, 92], to: [320, 195], side: 'enemy', label: 'Khinh địch đuổi gấp' },
        ],
      },
      {
        phaseTitle: '2. Sập Cửa Ải Chi Lăng — "Cầm Tặc Cầm Vương" Tại Núi Mã Yên',
        tacticalNote:
          'Đúng lúc Liễu Thăng lọt xuống đầm lầy chân núi Mã Yên, quân Lam Sơn từ hai vách đá đổ ra cắt đứt cổ hẻm núi, phóng lao – bắn nỏ chém chết tại chỗ Tổng binh Liễu Thăng khiến cả đạo viện binh rắn mất đầu!',
        units: [
          { id: 'cl-en-main', side: 'enemy', kind: 'infantry', label: 'Đại quân Phó tướng Lương Minh hoảng loạn', x: 320, y: 78, w: 205, h: 36 },
          { id: 'cl-cut', side: 'ally', kind: 'pikemen', label: 'Khóa chặt cổ hẻm núi Chi Lăng', x: 320, y: 132, w: 165, h: 30 },
          { id: 'cl-en-van', side: 'enemy', kind: 'cavalry', label: 'Liễu Thăng bị chém tại Núi Mã Yên!', x: 320, y: 192, w: 160, h: 38 },
          { id: 'cl-amb-L', side: 'ally', kind: 'elephant', label: 'Lê Sát xung kích từ sườn Tây', x: 135, y: 192, w: 135, h: 38 },
          { id: 'cl-amb-R', side: 'ally', kind: 'infantry', label: 'Lưu Nhân Chú đánh ập sườn Đông', x: 505, y: 192, w: 135, h: 38 },
        ],
        arrows: [
          { from: [205, 192], to: [238, 192], side: 'ally', label: 'Chém đầu chủ tướng' },
          { from: [435, 192], to: [402, 192], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Khép Chặt Vòng Vây Đồng Xương Giang — Bức Hàng Đông Quan',
        tacticalNote:
          'Phó tướng Thôi Tụ – Hoàng Phúc cố lết xuống thành Xương Giang mới kinh hoàng thấy thành đã bị quân Lam Sơn hạ từ trước! Bốn mặt voi chiến – hỏa khí hợp vây tiêu diệt sạch trên cánh đồng trống, buộc Vương Thông ở Đông Quan đầu hàng!',
        units: [
          { id: 'cl-rear', side: 'ally', kind: 'infantry', label: 'Quân Lam Sơn chặn đứt đường rút về Bắc', x: 320, y: 68, w: 235, h: 32 },
          { id: 'cl-en-rem', side: 'enemy', kind: 'infantry', label: '7 Vạn Tàn Quân Thôi Tụ giữa đồng không!', x: 320, y: 175, w: 190, h: 46 },
          { id: 'cl-L', side: 'ally', kind: 'elephant', label: 'Tượng binh & Hỏa đồng Tây', x: 125, y: 175, w: 130, h: 40 },
          { id: 'cl-R', side: 'ally', kind: 'cavalry', label: 'Thiết Đột Quân Đông', x: 515, y: 175, w: 130, h: 40 },
          { id: 'cl-fort', side: 'ally', kind: 'command', label: 'Thành Xương Giang (Đã thuộc về Đại Việt!)', x: 320, y: 282, w: 245, h: 36 },
        ],
        arrows: [
          { from: [320, 88], to: [320, 148], side: 'ally' },
          { from: [192, 175], to: [222, 175], side: 'ally' },
          { from: [448, 175], to: [418, 175], side: 'ally' },
          { from: [320, 260], to: [320, 202], side: 'ally', label: 'Tổng công kích 4 mặt' },
        ],
      },
    ],
  },
  {
    id: 'ngoc-hoi-dong-da-wet-shield-elephants',
    shortName: 'Đột Kích Tượng Binh – Ván Rơm Ướt & Vu Hồi (Ngọc Hồi – Đống Đa)',
    name: 'Trận Đồ Tượng Binh Bọc Ván Ghép Rơm Ướt Chống Hỏa Khí & Đại Vu Hồi Thần Tốc (Ngọc Hồi – Đống Đa)',
    originalOrAltName: 'Quang Trung’s Wet-Straw Shield Wall, Elephant Spearhead & Night Deep Flank (Tết Kỷ Dậu 1789)',
    category: 'vietnam-art',
    eraId: 'early-modern',
    flagCode: 'tay-son',
    originAndStrategists: 'Hoàng đế Quang Trung Nguyễn Huệ, Đô đốc Long (Đặng Tiến Đông) & Đô đốc Bảo (Mùng 5 Tết Kỷ Dậu 1789)',
    activePeriod: '1771 – 1789',
    startYear: 1789,
    terrainPreset: 'fortress-trench',
    idealTerrain: 'Đột phá đồn lũy cố định dày đặc đại bác, súng hỏa mai, chông sắt và địa lôi ở ngoại vi kinh thành',
    corePrinciple:
      'Làm thế nào để công phá trực diện pháo đài Ngọc Hồi có hàng trăm họng đại bác, súng hỏa mai và bãi địa lôi của Hứa Thế Hanh mà không tổn thất nặng, đồng thời đánh sập tổng hành dinh Tôn Sĩ Nghị ngay trong cùng một buổi sáng? Hoàng đế Quang Trung kết hợp **Tuyến Tượng binh + Khiên ván gỗ quấn rơm ướt di động chắn đạn phía Nam** để hút toàn bộ sự chú ý của địch, trong khi **Đạo quân Vu hồi bí mật vòng qua đầm Nhân Mục đánh thọc thẳng vào Đống Đa – Thăng Long**!',
    formationStructure:
      'Mũi Chính Diện (Ngọc Hồi — Quang Trung thân chinh): Tuyến 1 gồm 100 Voi chiến đại bác chia hai cánh → Tuyến 2 gồm 600 cảm tử quân chia 20 toán ghép 3 tấm ván gỗ lớn quấn rơm thấm đẫm nước bùn thành "Bức tường chống đạn – chống lửa di động" (mỗi toán 10 người khiêng ván, 20 người giắt đoản đao & ống phun lửa Hỏa Hổ theo sau) → Tuyến 3 Đại quân chủ lực. Mũi Vu Hồi & Phục Kích: Đô đốc Bảo khóa Đầm Mực (Đại Áng) bên sườn Đông; Đô đốc Long xuyên đêm đánh úp đồn Khương Thượng – Đống Đa.',
    strengths: [
      'Bức tường ván gỗ quấn rơm ướt vừa cản đạn chì súng kíp và mảnh pháo, vừa dập tắt hỏa cầu khói lửa của quân Thanh ngay khi tiến qua bãi mìn.',
      'Đòn vu hồi chiến dịch ở Đống Đa nổ ra trước bình minh làm Tôn Sĩ Nghị ở Thăng Long kinh hoàng bỏ chạy trước cả khi biết tin đồn Ngọc Hồi thất thủ!',
    ],
    weaknessesAndCounters:
      'Đòi hỏi tốc độ hành quân thần tốc giữ yếu tố bất ngờ chiến dịch tuyệt đối và sự hiệp đồng thời gian chính xác từng canh giờ đêm giữa 5 đạo quân cách nhau hàng chục dặm.',
    famousBattlesApplied: [
      'Đại thắng Ngọc Hồi – Đống Đa (Rạng sáng Mùng 5 Tết Kỷ Dậu — 30/01/1789): Chỉ trong nửa ngày quét sạch 29 vạn đại quân Mãn Thanh, giải phóng hoàn toàn kinh thành Thăng Long.',
    ],
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: ['quang-trung'],
    phases: [
      {
        phaseTitle: '1. Triển Khai 5 Đạo Quân — Khóa Đường Rút & Vu Hồi Đêm',
        tacticalNote:
          'Đêm Mùng 4 rạng Mùng 5 Tết: Đô đốc Bảo bí mật chốt sẵn cánh đồng Đầm Mực khóa sườn; Đô đốc Long luồn sâu vòng qua Nhân Mục áp sát đồn Khương Thượng (Đống Đa) ngay sát nách Thăng Long!',
        units: [
          { id: 'nh-tl', side: 'enemy', kind: 'command', label: 'Đại Bản Doanh Tôn Sĩ Nghị (Thăng Long)', x: 320, y: 55, w: 200, h: 32 },
          { id: 'nh-dd', side: 'enemy', kind: 'infantry', label: 'Đồn Đống Đa (Sầm Nghi Đống)', x: 165, y: 125, w: 155, h: 34 },
          { id: 'nh-fort', side: 'enemy', kind: 'ranged', label: 'Lũy Pháo & Địa Lôi Ngọc Hồi (Hứa Thế Hanh)', x: 345, y: 195, w: 215, h: 42 },
          { id: 'nh-long', side: 'ally', kind: 'cavalry', label: 'Mũi Vu Hồi Đô đốc Long (Đánh đêm!)', x: 115, y: 205, w: 160, h: 36 },
          { id: 'nh-bao', side: 'ally', kind: 'elephant', label: 'Phục kích Đầm Mực (Đô đốc Bảo)', x: 535, y: 145, w: 145, h: 36 },
          { id: 'nh-qt', side: 'ally', kind: 'elephant', label: 'Chủ lực Quang Trung + 100 Voi Chiến', x: 345, y: 295, w: 230, h: 38 },
        ],
        arrows: [
          { from: [115, 185], to: [150, 145], side: 'ally', label: 'Đột kích bất ngờ!' },
          { from: [345, 274], to: [345, 225], side: 'ally', label: 'Áp sát Ngọc Hồi' },
        ],
      },
      {
        phaseTitle: '2. Đốt Cháy Đống Đa & Tường Ván Rơm Ướt Vượt Lưới Lửa Ngọc Hồi',
        tacticalNote:
          'Đống Đa bốc cháy ngùn ngụt bằng bùi nhùi rơm lửa rồng khiến Sầm Nghi Đống thắt cổ tự vẫn! Cùng lúc tại Ngọc Hồi, 100 Voi chiến tách hai sườn, còn 20 toán ván ghép quấn rơm ướt che kín cho quân Hỏa Hổ tiến sát chân lũy bất chấp mưa đạn pháo!',
        units: [
          { id: 'nh-tl', side: 'enemy', kind: 'command', label: 'Tôn Sĩ Nghị hoảng loạn vượt cầu phao chạy!', x: 345, y: 55, w: 215, h: 32 },
          { id: 'nh-long', side: 'ally', kind: 'cavalry', label: 'Đô đốc Long hạ Đống Đa – tiến thẳng Thăng Long!', x: 175, y: 105, w: 185, h: 36 },
          { id: 'nh-fort', side: 'enemy', kind: 'ranged', label: 'Đồn Ngọc Hồi bắn đạn vô hiệu vào ván ướt!', x: 345, y: 185, w: 205, h: 40 },
          { id: 'nh-shield', side: 'ally', kind: 'pikemen', label: '20 Toán Ván Rơm Ướt + Ống Phóng Lửa Hỏa Hổ!', x: 345, y: 245, w: 215, h: 34 },
          { id: 'nh-elL', side: 'ally', kind: 'elephant', label: '50 Voi Chiến Cánh Tây', x: 185, y: 235, w: 120, h: 34 },
          { id: 'nh-bao', side: 'ally', kind: 'elephant', label: 'Đô đốc Bảo khóa Đầm Mực', x: 535, y: 165, w: 140, h: 36 },
        ],
        arrows: [
          { from: [215, 90], to: [295, 65], side: 'ally', label: 'Thọc vào Thăng Long!' },
          { from: [345, 228], to: [345, 206], side: 'ally', label: 'Phun lửa Hỏa Hổ!' },
        ],
      },
      {
        phaseTitle: '3. Lùa Tàn Quân Vào Bẫy Đầm Mực — Toàn Thắng Giữa Trưa Mùng 5',
        tacticalNote:
          'Ván ghép quật xuống thành ván cầu vượt chiến hào, Hỏa Hổ thiêu rụi đồn Ngọc Hồi; hàng vạn tàn quân Hứa Thế Hanh chạy trốn về phía Đông bị lùa trọn xuống vũng lầy Đầm Mực cho đàn voi Đô đốc Bảo tiêu diệt sạch!',
        units: [
          { id: 'nh-long', side: 'ally', kind: 'command', label: 'Đại quân Tây Sơn hội sư giữa Thăng Long!', x: 280, y: 72, w: 235, h: 36 },
          { id: 'nh-qt', side: 'ally', kind: 'elephant', label: 'Hoàng đế Quang Trung san phẳng Ngọc Hồi', x: 295, y: 185, w: 195, h: 38 },
          { id: 'nh-rem', side: 'enemy', kind: 'infantry', label: 'Tàn quân Thanh dồn xuống lầy Đầm Mực!', x: 505, y: 185, w: 155, h: 42 },
          { id: 'nh-bao', side: 'ally', kind: 'elephant', label: 'Tượng binh Đô đốc Bảo khóa tiêu diệt', x: 505, y: 268, w: 165, h: 36 },
        ],
        arrows: [
          { from: [395, 185], to: [425, 185], side: 'ally', label: 'Lùa vào Đầm Mực' },
          { from: [505, 248], to: [505, 210], side: 'ally' },
          { from: [295, 162], to: [285, 95], side: 'ally', label: 'Tiến vào kinh thành' },
        ],
      },
    ],
  },
  {
    id: 'dien-bien-phu-encircling-trenches',
    shortName: 'Trận Đồ Chiến Hào Vây Lấn Siết Cứ Điểm (Điện Biên Phủ)',
    name: 'Thế Trận Hỏa Lực Sườn Núi & Mạng Lưới Giao Thông Hào Vây Lấn "Bạch Tuộc Siết Cổ" Tập Đoàn Cứ Điểm',
    originalOrAltName: 'Điện Biên Phủ Mountain Artillery Ring & Strangling Approach-Trench Web (1954)',
    category: 'vietnam-art',
    eraId: 'twentieth-century',
    flagCode: 'vietnam',
    originAndStrategists: 'Đại tướng Tổng Tư lệnh Võ Nguyên Giáp & Bộ Chỉ huy Chiến dịch Điện Biên Phủ (13/03 – 07/05/1954)',
    activePeriod: '1954 (Kinh điển Chiến tranh Công kiên Hiện đại Thế kỷ 20)',
    startYear: 1954,
    terrainPreset: 'fortress-trench',
    idealTerrain: 'Thung lũng lòng chảo có các dãy điểm cao bao quanh nhìn xuống tập đoàn cứ điểm phòng ngự "Con Nhím" của địch',
    corePrinciple:
      'Cách hóa giải hoàn hảo nhất lịch sử quân sự hiện đại trước mô hình **"Tập đoàn Cứ điểm Con Nhím" (Hérisson — 49 cứ điểm bọc xe tăng, pháo binh và cầu hàng không)** của phương Tây: thay vì cho bộ binh chạy trên mặt đất trống hứng pháo và bom Napalm ("Đánh nhanh thắng nhanh"), Đại tướng Võ Nguyên Giáp đưa pháo 105 mm giấu sâu trong hầm đá sườn núi bắn từ trên cao xuống, đồng thời cho toàn quân **đào hơn 200 km giao thông hào ngầm vươn như vòi bạch tuộc** cắt ngang đường băng sân bay Mường Thanh, bóc từng cứ điểm ngoại vi rồi đào đường ngầm thuốc nổ 1.000 kg ngay dưới hầm cố thủ địch!',
    formationStructure:
      '1. Vành Đai Hỏa Lực Trên Núi Cao: Hàng chục hầm pháo chữ A khoét xuyên lòng núi bắn ngắm trực tiếp xuống lòng chảo + Lưới pháo cao xạ 37 mm khống chế bầu trời cắt cầu hàng không thả dù. 2. Hào Trục Vận Cơ Giới (rộng 1,2 m sâu 1,7 m bọc kín lòng chảo). 3. Hào Nhánh Tiếp Cận Hình Chữ Z: Đào ban đêm tiến sát tới cách hàng rào kẽm gai địch chỉ 10–15 m để bộ đội xuất kích không phơi mình trên mặt đất!',
    strengths: [
      'Triệt tiêu 80% uy lực máy bay ném bom, xe tăng và đại bác phản pháo của tập đoàn cứ điểm hiện đại.',
      'Cắt đứt dạ dày tiếp tế đường không (sân bay Mường Thanh) khiến 16.200 quân tinh nhuệ địch tự nghẹt thở trong lồng sắt của chính mình.',
    ],
    weaknessesAndCounters:
      'Đòi hỏi sức chịu đựng lao động phi thường dưới mưa bom bão đạn suốt 56 ngày đêm và một tuyến hậu cần nhân dân 260.000 dân công xe đạp thồ vượt đèo Pha Đin tiếp đạn – gạo liên tục.',
    famousBattlesApplied: [
      'Chiến dịch Điện Biên Phủ (13/03 – 07/05/1954): Bóc vỏ Him Lam – Độc Lập – Bản Kéo, đào hào cắt đôi sân bay Mường Thanh, nổ bộc phá 1 tấn đồi A1 và cắm cờ Quyết chiến Quyết thắng trên hầm Tướng De Castries.',
    ],
    relatedWarIds: ['first-indochina-dien-bien-phu'],
    relatedCommanderIds: ['vo-nguyen-giap', 'christian-de-castries'],
    phases: [
      {
        phaseTitle: '1. Đưa Pháo Vào Hầm Núi & Bóc Vỏ Phân Khu Bắc',
        tacticalNote:
          'Pháo 105 mm và cao xạ 37 mm được giấu kín trong hầm sườn núi xung quanh lòng chảo bất ngờ trút bão lửa từ trên cao; các đại đoàn mở giao thông hào bóc sạch 3 cứ điểm cửa ngõ Him Lam, Độc Lập, Bản Kéo.',
        units: [
          { id: 'dbp-artN', side: 'ally', kind: 'ranged', label: 'Hầm Pháo 105mm & Cao xạ Đồi Bắc – Đông', x: 320, y: 48, w: 265, h: 30 },
          { id: 'dbp-outN', side: 'enemy', kind: 'pikemen', label: 'Cứ điểm Ngoại vi Him Lam – Độc Lập', x: 320, y: 110, w: 200, h: 32 },
          { id: 'dbp-core', side: 'enemy', kind: 'command', label: 'Trung tâm Mường Thanh, Đồi A1 & Sân bay (De Castries)', x: 320, y: 192, w: 235, h: 46 },
          { id: 'dbp-trW', side: 'ally', kind: 'infantry', label: 'Hào Trục Cánh Tây (ĐĐ 308)', x: 105, y: 185, w: 118, h: 36 },
          { id: 'dbp-trE', side: 'ally', kind: 'infantry', label: 'Hào Trục Cánh Đông (ĐĐ 312/316)', x: 535, y: 185, w: 125, h: 36 },
          { id: 'dbp-artS', side: 'ally', kind: 'ranged', label: 'Vây ép Hồng Cúm & Khóa đường không', x: 320, y: 298, w: 245, h: 32 },
        ],
        arrows: [
          { from: [320, 68], to: [320, 95], side: 'ally', label: 'Bóc vỏ ngoại vi' },
          { from: [420, 68], to: [365, 168], side: 'ally', dashed: true, label: 'Chế áp pháo & sân bay' },
        ],
      },
      {
        phaseTitle: '2. 200 Km Giao Thông Hào Cắt Đứt Sân Bay Mường Thanh',
        tacticalNote:
          'Mỗi đêm các vòi giao thông hào chữ Z bò thêm hàng trăm mét xuyên thẳng cắt đứt đường băng sân bay Mường Thanh! Máy bay địch không thể hạ cánh, dù tiếp tế rơi sang chiến hào quân ta!',
        units: [
          { id: 'dbp-artN', side: 'ally', kind: 'ranged', label: 'Lưới lửa Cao xạ bắn rụng cầu hàng không', x: 320, y: 48, w: 265, h: 30 },
          { id: 'dbp-cut', side: 'ally', kind: 'pikemen', label: 'Giao thông hào cắt ngang Sân bay Mường Thanh!', x: 320, y: 132, w: 245, h: 32 },
          { id: 'dbp-core', side: 'enemy', kind: 'command', label: 'Sở Chỉ huy De Castries & Đồi A1 bị bóp nghẹt!', x: 320, y: 196, w: 195, h: 44 },
          { id: 'dbp-trW', side: 'ally', kind: 'infantry', label: 'Hào vây lấn Tây áp sát 15m', x: 145, y: 196, w: 118, h: 38 },
          { id: 'dbp-trE', side: 'ally', kind: 'infantry', label: 'Đào hầm bộc phá 1 tấn dưới Đồi A1!', x: 495, y: 196, w: 135, h: 38 },
          { id: 'dbp-artS', side: 'ally', kind: 'infantry', label: 'Chia cắt cô lập phân khu Nam Hồng Cúm', x: 320, y: 282, w: 240, h: 32 },
        ],
        arrows: [
          { from: [205, 196], to: [222, 196], side: 'ally', label: 'Siết vòng hào' },
          { from: [430, 196], to: [418, 196], side: 'ally' },
          { from: [320, 150], to: [320, 172], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Nổ Khối Bộc Phá 1.000 Kg Đồi A1 & Tổng Công Kích (07/05/1954)',
        tacticalNote:
          'Đêm 06/05 khối thuốc nổ 1.000 kg làm sập hầm ngầm Đồi A1; chiều 07/05/1954 toàn tuyến chiến hào đồng loạt xung phong vượt cầu Mường Thanh bắt sống Tướng De Castries và toàn bộ Bộ Tham mưu Tập đoàn cứ điểm!',
        units: [
          { id: 'dbp-vicN', side: 'ally', kind: 'infantry', label: 'Các Đại đoàn tràn qua cầu Mường Thanh', x: 320, y: 112, w: 235, h: 34 },
          { id: 'dbp-core', side: 'enemy', kind: 'command', label: '16.200 Quân Địch giơ cờ trắng đầu hàng!', x: 320, y: 185, w: 185, h: 42 },
          { id: 'dbp-vicE', side: 'ally', kind: 'pikemen', label: 'Hạ hoàn toàn Đồi A1 mở toang cửa Đông', x: 495, y: 185, w: 135, h: 38 },
          { id: 'dbp-vicW', side: 'ally', kind: 'pikemen', label: 'Cánh Tây hợp kích hầm De Castries', x: 145, y: 185, w: 135, h: 38 },
          { id: 'dbp-vicS', side: 'ally', kind: 'infantry', label: 'Khóa chặn tàn quân Hồng Cúm rút chạy', x: 320, y: 262, w: 235, h: 34 },
        ],
        arrows: [
          { from: [320, 132], to: [320, 162], side: 'ally', label: 'Cắm cờ Quyết thắng!' },
          { from: [215, 185], to: [226, 185], side: 'ally' },
          { from: [425, 185], to: [414, 185], side: 'ally' },
          { from: [320, 242], to: [320, 208], side: 'ally' },
        ],
      },
    ],
  },

  // ======================== 2. BÁT TRẬN & TRẬN PHÁP CỔ ĐIỂN PHƯƠNG ĐÔNG (7 TRẬN ĐỒ) ========================
  {
    id: 'bat-tran-do-gia-cat-luong',
    shortName: 'Bát Trận Đồ (Thiên – Địa – Phong – Vân – Long – Hổ – Điểu – Xà)',
    name: 'Bát Trận Đồ — Tám Cửa Sinh Tử & Trận Pháp Kỳ Chính Của Gia Cát Khổng Minh',
    originalOrAltName: 'Eight Trigrams Array / Ba Zhen Tu (八陣圖 — 天地風雲龍虎鳥蛇)',
    category: 'eastern-arrays',
    eraId: 'classical',
    flagCode: 'shu-han',
    originAndStrategists: 'Truyền thuyết Phong Hậu – Khương Tử Nha → Thừa tướng Gia Cát Lượng (Thục Hán, Tam Quốc) hoàn thiện',
    activePeriod: 'Thế kỷ 3 SCN – Thế kỷ 18 (Truyền sang Đường, Tống, Nhật Bản & Đại Việt)',
    startYear: 225,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng hoặc thung lũng cửa sông (như bãi Ngư Phúc –夔 Châu, Kỳ Sơn – Ngũ Trượng Nguyên) chống thiết kỵ đột kích',
    corePrinciple:
      'Ứng dụng cấu trúc Bát Quái Kinh Dịch vào tổ chức hiệp đồng 64 đội quân nhỏ quay quanh **Trung quân Thái Cực**: bốn phương chính (Thiên – Địa – Phong – Vân) là **4 Chính binh** giữ khung bất động, bốn góc chéo (Long – Hổ – Điểu – Xà) là **4 Kỳ binh** cơ động xuất kích. Địch đánh vào bất kỳ hướng nào, hướng ấy lập tức hóa thành Tiền quân chịu lực, hai góc bên tự động xoay thành Tả – Hữu dực khép vây địch vào "Tử Môn"!',
    formationStructure:
      'Tâm trận: Đài cờ Trung quân của Đại tướng + Kỵ binh du dịch (24 đội dự bị ứng cứu). Vòng Bát Quái 8 khối bên ngoài mở 8 Cửa (Hưu, Sinh, Thương, Đỗ, Cảnh, Tử, Kinh, Khai): kết hợp xe chắn mộc, lính giáo dài, đao khiên và đặc biệt là hàng nghìn tay **Nỏ liên châu Nguyên Nhung** bắn chéo góc từ trong các khe cửa trận.',
    strengths: [
      'Không có mặt trước, không có mặt sau, không có sườn hở: xoay chuyển 360 độ chỉ bằng một hồi trống và phất cờ Ngũ sắc trên đài cao.',
      'Biến bộ binh Thục Hán ít ngựa thành một mê cung hỏa lực nỏ khiến thiết kỵ Tào Ngụy của Tư Mã Ý lao vào là bị chia cắt tiêu diệt từng mảnh.',
    ],
    weaknessesAndCounters:
      'Đòi hỏi binh sĩ phải thuộc nằm lòng ám hiệu cờ chiêng trống qua nhiều năm khổ luyện; nếu người cầm cờ tổng chỉ huy ở Đài Trung quân bị tê liệt bất ngờ mà các tiểu tướng chưa nắm nguyên lý tự xoay thì 64 đội dễ rối nhịp.',
    famousBattlesApplied: [
      'Năm cuộc Bắc phạt Kỳ Sơn của Gia Cát Lượng (228–234 SCN): Tại trận Lỗ Thành (231), Gia Cát Lượng bày Bát Trận đánh bại đại quân chủ lực của Tư Mã Ý và Trương Hợp, thu 3.000 bộ giáp trụ tinh luyện của quân Ngụy.',
    ],
    relatedWarIds: ['three-kingdoms-war'],
    relatedCommanderIds: ['zhuge-liang'],
    phases: [
      {
        phaseTitle: '1. An Bày Bát Quái 8 Phương Quanh Trung Quân Thái Cực',
        tacticalNote:
          'Tám khối Thiên, Địa, Phong, Vân (4 Chính) và Long, Hổ, Điểu, Xà (4 Kỳ) trấn giữ 8 hướng quanh Đài cờ Trung quân Khổng Minh, mở các khe cửa nhử kỵ binh địch lao vào.',
        units: [
          { id: 'bt-en', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Địch chuẩn bị xung phong', x: 320, y: 52, w: 205, h: 34 },
          { id: 'bt-N', side: 'ally', kind: 'pikemen', label: 'Thiên Trận (Bắc)', x: 320, y: 122, w: 112, h: 30 },
          { id: 'bt-NW', side: 'ally', kind: 'ranged', label: 'Long (Kỳ)', x: 180, y: 142, w: 92, h: 30 },
          { id: 'bt-NE', side: 'ally', kind: 'ranged', label: 'Hổ (Kỳ)', x: 460, y: 142, w: 92, h: 30 },
          { id: 'bt-W', side: 'ally', kind: 'pikemen', label: 'Phong (Tây)', x: 148, y: 210, w: 96, h: 30 },
          { id: 'bt-C', side: 'ally', kind: 'command', shape: 'circle', label: 'Trung Quân Thái Cực', x: 320, y: 210, w: 126, h: 42 },
          { id: 'bt-E', side: 'ally', kind: 'pikemen', label: 'Vân (Đông)', x: 492, y: 210, w: 96, h: 30 },
          { id: 'bt-SW', side: 'ally', kind: 'cavalry', label: 'Điểu (Kỳ)', x: 185, y: 278, w: 92, h: 30 },
          { id: 'bt-S', side: 'ally', kind: 'pikemen', label: 'Địa Trận (Nam)', x: 320, y: 295, w: 112, h: 30 },
          { id: 'bt-SE', side: 'ally', kind: 'cavalry', label: 'Xà (Kỳ)', x: 455, y: 278, w: 92, h: 30 },
        ],
        arrows: [
          { from: [320, 72], to: [320, 104], side: 'enemy', label: 'Đột kích hướng Bắc' },
        ],
      },
      {
        phaseTitle: '2. Mở Cửa Dẫn Địch Vào Mê Cung — Kỳ Chính Chuyển Hóa',
        tacticalNote:
          'Thiên Trận chủ động tách đôi như cánh cửa mở hút Thiết kỵ địch lọt sâu vào lòng trận; lập tức Long Trận và Hổ Trận xoay vào đóng sập cửa sau lưng địch và bắn vạn mũi tên Nỏ liên châu Nguyên Nhung!',
        units: [
          { id: 'bt-NW', side: 'ally', kind: 'pikemen', label: 'Long Trận đóng sập Cửa Sinh!', x: 235, y: 92, w: 125, h: 30 },
          { id: 'bt-NE', side: 'ally', kind: 'pikemen', label: 'Hổ Trận khóa chặt Tử Môn!', x: 405, y: 92, w: 125, h: 30 },
          { id: 'bt-en', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch lạc giữa Mê cung Nỏ!', x: 320, y: 158, w: 170, h: 38 },
          { id: 'bt-W', side: 'ally', kind: 'ranged', label: 'Phong + Nỏ Nguyên Nhung', x: 140, y: 195, w: 120, h: 32 },
          { id: 'bt-E', side: 'ally', kind: 'ranged', label: 'Vân + Nỏ Nguyên Nhung', x: 500, y: 195, w: 120, h: 32 },
          { id: 'bt-C', side: 'ally', kind: 'command', shape: 'circle', label: 'Đài Cờ Khổng Minh điều phối', x: 320, y: 242, w: 145, h: 40 },
          { id: 'bt-S', side: 'ally', kind: 'cavalry', label: 'Điểu – Địa – Xà vận động bọc sườn', x: 320, y: 302, w: 225, h: 30 },
        ],
        arrows: [
          { from: [200, 185], to: [255, 165], side: 'ally', dashed: true, label: 'Nỏ liên châu' },
          { from: [440, 185], to: [385, 165], side: 'ally', dashed: true },
          { from: [265, 92], to: [320, 92], side: 'ally', label: 'Khóa cổng' },
        ],
      },
      {
        phaseTitle: '3. Tám Hướng Xoay Vòng Chia Cắt Tiêu Diệt ("Tử Môn")',
        tacticalNote:
          'Cả 8 phương đồng loạt xoay ngược chiều kim đồng hồ như cối xay đá, chia cắt kỵ binh địch thành từng toán nhỏ hỗn loạn mất phương hướng và tiêu diệt gọn mà Trung quân vẫn vững như bàn thạch!',
        units: [
          { id: 'bt-top', side: 'ally', kind: 'pikemen', label: 'Long – Thiên – Hổ ép chặt từ Bắc', x: 320, y: 88, w: 245, h: 32 },
          { id: 'bt-en', side: 'enemy', kind: 'cavalry', label: 'Địch mất phương hướng vỡ vụn trong Tử Môn', x: 320, y: 162, w: 165, h: 38 },
          { id: 'bt-W', side: 'ally', kind: 'cavalry', label: 'Phong – Điểu siết Tây', x: 145, y: 162, w: 118, h: 36 },
          { id: 'bt-E', side: 'ally', kind: 'cavalry', label: 'Vân – Xà siết Đông', x: 495, y: 162, w: 118, h: 36 },
          { id: 'bt-C', side: 'ally', kind: 'command', label: 'Trung Quân + Địa Trận phản kích Nam', x: 320, y: 245, w: 220, h: 38 },
        ],
        arrows: [
          { from: [320, 108], to: [320, 140], side: 'ally' },
          { from: [206, 162], to: [234, 162], side: 'ally' },
          { from: [434, 162], to: [406, 162], side: 'ally' },
          { from: [320, 224], to: [320, 184], side: 'ally', label: 'Bát phương hợp kích' },
        ],
      },
    ],
  },
  {
    id: 'nhat-tu-truong-xa-tran',
    shortName: 'Trận Nhất Tự Trường Xà ("Thường Sơn Chi Xà")',
    name: 'Trận Đồ Nhất Tự Trường Xà — Thế Rắn Núi Thường Sơn Đầu Đuôi Ứng Cứu Tức Thì',
    originalOrAltName: 'Single-Line Long Serpent Array / Shuaijan Snake of Mount Chang (一字長蛇陣)',
    category: 'eastern-arrays',
    eraId: 'classical',
    flagCode: 'wu-kingdom',
    originAndStrategists: 'Binh Thánh Tôn Vũ (Tôn Tử Binh Pháp — Thiên thứ 11: Cửu Địa)',
    activePeriod: 'Thế kỷ 6 TCN – Cận đại',
    startYear: -506,
    terrainPreset: 'plain',
    idealTerrain: 'Mặt trận trải rộng cần bao quát hai cánh sườn dài và linh hoạt quấn chặt mọi hướng công kích của địch',
    corePrinciple:
      'Lấy cảm hứng từ hình ảnh con rắn Suất Nhiên trên núi Thường Sơn trong Tôn Tử Binh Pháp: **"Đánh vào đầu nó thì đuôi nó quật tới cứu; đánh vào đuôi nó thì đầu nó mổ lại cứu; đánh vào khúc bụng giữa thì cả đầu lẫn đuôi đều đồng loạt quặp lại kẹp chết đối phương!"**',
    formationStructure:
      'Ba phân khu đàn hồi nối liền một dải chữ Nhất (一): 1. Xà Đầu (Đầu Rắn — Tinh binh xung kích do dũng tướng dẫn đầu). 2. Xà Phúc (Bụng Rắn — Trung quân thu hút và chịu lực). 3. Xà Vĩ (Đuôi Rắn — Khinh kỵ tốc độ cao chuyên quật vòng ra sau lưng địch).',
    strengths: [
      'Biến nhược điểm "dàn ngang mỏng" thành chiếc bẫy phản xạ tự động dù kẻ địch chọn đánh vào cánh trái, cánh phải hay trung lộ.',
      'Chuyển từ hàng ngang sang vòng tròn bao vây nhanh gấp đôi các khối vuông nặng nề.',
    ],
    weaknessesAndCounters:
      'Theo truyền thống phá trận Đông Á: nếu đối phương không đánh vào một điểm đơn lẻ mà dùng **Hai Mũi Nêm Song Song ("Nhị Long Xuất Thủy" hoặc "Hổ Đầu Trận")** cùng lúc đóng đinh ghim chặt cả Khúc Cổ (giữa Đầu và Bụng) lẫn Khúc Eo (giữa Bụng và Đuôi) cắt con rắn làm 3 đoạn rời rạc, đầu đuôi sẽ không thể cứu nhau!',
    famousBattlesApplied: [
      'Các chiến dịch cơ động của quân Ngô thời Tôn Vũ – Ngũ Tử Tư (506 TCN), thế trận sông Vị Thủy và các biến thể phòng tuyến cơ động Đông Á.',
    ],
    relatedWarIds: ['wu-yue-spring-autumn'],
    relatedCommanderIds: ['sun-tzu-sun-wu'],
    phases: [
      {
        phaseTitle: '1. Trải Dài Chữ Nhất (一) Gồm Đầu – Bụng – Đuôi Rắn',
        tacticalNote:
          'Toàn quân dàn thành một dải trường xà mềm dẻo gồm Đầu Rắn (Tả dực tinh kỵ), Bụng Rắn (Trung quân khiên nỏ) và Đuôi Rắn (Hữu dực xung kích) sẵn sàng uốn theo điểm va chạm.',
        units: [
          { id: 'xa-en', side: 'enemy', kind: 'cavalry', label: 'Đại quân Địch lao thẳng vào khúc giữa!', x: 320, y: 78, w: 195, h: 40 },
          { id: 'xa-head', side: 'ally', kind: 'cavalry', label: 'Đầu Rắn (Xà Đầu Tinh Kỵ)', x: 125, y: 215, w: 140, h: 38 },
          { id: 'xa-belly', side: 'ally', kind: 'pikemen', label: 'Bụng Rắn (Xà Phúc Trung Quân)', x: 320, y: 215, w: 175, h: 38 },
          { id: 'xa-tail', side: 'ally', kind: 'cavalry', label: 'Đuôi Rắn (Xà Vĩ Cơ Động)', x: 515, y: 215, w: 140, h: 38 },
        ],
        arrows: [
          { from: [320, 102], to: [320, 190], side: 'enemy', label: 'Đánh vào Bụng Rắn' },
        ],
      },
      {
        phaseTitle: '2. Bụng Rắn Chịu Lực Uốn Lõm — Đầu & Đuôi Tự Động Quật Lên',
        tacticalNote:
          'Đúng nguyên lý "Đánh khúc giữa thì cả đầu lẫn đuôi cùng tới": Bụng Rắn lùi đàn hồi hút địch, trong khi Đầu Rắn và Đuôi Rắn phóng vọt lên hai bên sườn như thân trăn uốn vòng!',
        units: [
          { id: 'xa-en', side: 'enemy', kind: 'cavalry', label: 'Quân Địch mắc vào bụng Trường Xà', x: 320, y: 175, w: 175, h: 42 },
          { id: 'xa-head', side: 'ally', kind: 'cavalry', label: 'Đầu Rắn mổ vòng sườn trái!', x: 140, y: 135, w: 135, h: 36 },
          { id: 'xa-belly', side: 'ally', kind: 'pikemen', label: 'Bụng Rắn uốn cong ghim chặt', x: 320, y: 255, w: 195, h: 38 },
          { id: 'xa-tail', side: 'ally', kind: 'cavalry', label: 'Đuôi Rắn quật vòng sườn phải!', x: 500, y: 135, w: 135, h: 36 },
        ],
        arrows: [
          { from: [145, 115], to: [255, 85], curve: [175, 85], side: 'ally', label: 'Đầu mổ lại' },
          { from: [495, 115], to: [385, 85], curve: [465, 85], side: 'ally', label: 'Đuôi quật tới' },
        ],
      },
      {
        phaseTitle: '3. Mãng Xà Quấn Vòng Siết Chặt Toàn Diện',
        tacticalNote:
          'Đầu Rắn và Đuôi Rắn đan chéo khóa chặt sau lưng quân địch, biến hàng ngang chữ Nhất ban đầu thành vòng cuộn mãng xà siết nghẹt đối phương từ cả 4 phía!',
        units: [
          { id: 'xa-top', side: 'ally', kind: 'cavalry', label: 'Đầu Rắn & Đuôi Rắn đan chéo khóa lưng!', x: 320, y: 92, w: 245, h: 34 },
          { id: 'xa-en', side: 'enemy', kind: 'cavalry', label: 'Quân Địch bị Trường Xà cuộn chặt!', x: 320, y: 172, w: 165, h: 42 },
          { id: 'xa-belly', side: 'ally', kind: 'pikemen', label: 'Bụng Rắn đẩy ngược tiêu diệt', x: 320, y: 248, w: 225, h: 38 },
        ],
        arrows: [
          { from: [320, 112], to: [320, 148], side: 'ally' },
          { from: [320, 226], to: [320, 196], side: 'ally', label: 'Siết vòng Trường Xà' },
        ],
      },
    ],
  },
  {
    id: 'nhi-long-xuat-thuy-tran',
    shortName: 'Trận Nhị Long Xuất Thủy (Hai Rồng Vượt Sóng)',
    name: 'Trận Đồ Nhị Long Xuất Thủy — Hai Cột Rồng Song Song Xé Toạc Đội Hình Dàn Ngang',
    originalOrAltName: 'Two Dragons Emerging from Water Array (二龍出水陣)',
    category: 'eastern-arrays',
    eraId: 'medieval',
    flagCode: 'tang-dynasty',
    originAndStrategists: 'Binh pháp Đường – Tống & Phép phá Nhất Tự Trường Xà Trận cổ truyền Đông Á',
    activePeriod: 'Thế kỷ 7 – 17',
    startYear: 620,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng hoặc hai bờ triền sông cho phép hai đạo quân chủ lực tiến song song hỗ trợ hỏa lực chéo cho nhau',
    corePrinciple:
      'Khắc tinh số 1 của Trận Nhất Tự Trường Xà và mọi tuyến phòng ngự dàn ngang mỏng: chia đại quân thành **Hai Đạo Quân Rồng (Tả Thanh Long – Hữu Bạch Long)** tiến công song song như hai mũi đinh ba đâm thẳng vào hai điểm khớp nối "Cổ" và "Eo" của hàng quân địch, cắt đối phương thành 3 khúc cô lập không thể ứng cứu nhau!',
    formationStructure:
      'Tả Long & Hữu Long: Hai cột dọc sâu gồm Thiết kỵ mở đường ở Đầu Rồng, Bộ binh giáo đao ở Thân Rồng và Cung nỏ ở Vảy Rồng bắn chéo bảo vệ sườn cột bên kia. Giữa hai con rồng ở phía sau là khối **Châu Ngọc Trung Quân** đóng vai mồi nhử và tung đòn kết liễu khúc giữa của địch.',
    strengths: [
      'Mỗi cột rồng tự bảo vệ sườn trong cho cột kia bằng tầm cung nỏ đan chéo ("Khoảng không tử thần" ở giữa hai con rồng).',
      'Khi đã xuyên qua hàng địch, hai đầu rồng lập tức uốn ngược vào trong nuốt gọn khối trung tâm của địch.',
    ],
    weaknessesAndCounters:
      'Nếu hai cột rồng tiến không đều tốc độ hoặc ham đuổi quá xa khối Châu Ngọc Trung quân phía sau, kẻ địch có thể dùng trọng binh đâm chéo cắt đứt một con rồng lẻ loi.',
    famousBattlesApplied: [
      'Các chiến dịch chia hai cánh tinh kỵ song song thời Tùy – Đường, Tống – Liêu và hai cột dọc đột phá chiến tuyến trong cả lục chiến lẫn thủy chiến Á Đông.',
    ],
    relatedWarIds: ['five-dynasties-ten-kingdoms-wars', 'goguryeo-sui-tang-wars'],
    relatedCommanderIds: ['cmd-w2-duong-thai-tong-ly-the-dan'],
    phases: [
      {
        phaseTitle: '1. Hai Cột Rồng Song Song Nhắm Đúng Hai Khớp Nối Địch',
        tacticalNote:
          'Trước tuyến địch dàn ngang dài (Trường Xà), quân ta không rải đều mà gom thành Tả Long và Hữu Long nhắm thẳng vào hai khớp nối giữa Trung tâm và hai Cánh của địch; khối Trung quân giữ ở đáy.',
        units: [
          { id: 'nl-en-L', side: 'enemy', kind: 'infantry', label: 'Đầu Rắn Địch', x: 125, y: 92, w: 125, h: 36 },
          { id: 'nl-en-C', side: 'enemy', kind: 'infantry', label: 'Trung Quân Địch', x: 320, y: 92, w: 170, h: 36 },
          { id: 'nl-en-R', side: 'enemy', kind: 'infantry', label: 'Đuôi Rắn Địch', x: 515, y: 92, w: 125, h: 36 },
          { id: 'nl-dL', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Tả Long (Cột Rồng Trái)', x: 215, y: 222, w: 130, h: 52 },
          { id: 'nl-dR', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Hữu Long (Cột Rồng Phải)', x: 425, y: 222, w: 130, h: 52 },
          { id: 'nl-pearl', side: 'ally', kind: 'command', shape: 'circle', label: 'Châu Ngọc Trung Quân', x: 320, y: 295, w: 160, h: 36 },
        ],
        arrows: [
          { from: [215, 192], to: [215, 108], side: 'ally', label: 'Chặt khớp Cổ' },
          { from: [425, 192], to: [425, 108], side: 'ally', label: 'Chặt khớp Eo' },
        ],
      },
      {
        phaseTitle: '2. Đâm Xuyên Cắt Hàng Quân Địch Làm Ba Đoạn Rời Rạc',
        tacticalNote:
          'Hai Đầu Rồng xuyên thủng hoàn toàn hàng quân địch ra phía sau: hai cánh ngoài của địch bị đẩy văng ra rìa không thể cứu trung tâm, còn khúc giữa của địch kẹt cứng giữa hai thân rồng!',
        units: [
          { id: 'nl-dL-head', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Đầu Tả Long xuyên qua!', x: 215, y: 72, w: 125, h: 42 },
          { id: 'nl-dR-head', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Đầu Hữu Long xuyên qua!', x: 425, y: 72, w: 125, h: 42 },
          { id: 'nl-en-L', side: 'enemy', kind: 'infantry', label: 'Cánh Trái bị đẩy rời', x: 95, y: 145, w: 110, h: 34 },
          { id: 'nl-en-C', side: 'enemy', kind: 'infantry', label: 'Trung Quân Địch bị cắt cô lập!', x: 320, y: 145, w: 145, h: 40 },
          { id: 'nl-en-R', side: 'enemy', kind: 'infantry', label: 'Cánh Phải bị đẩy rời', x: 545, y: 145, w: 110, h: 34 },
          { id: 'nl-pearl', side: 'ally', kind: 'pikemen', label: 'Trung Quân tiến lên khóa mặt trước', x: 320, y: 245, w: 175, h: 38 },
        ],
        arrows: [
          { from: [235, 65], to: [305, 85], curve: [275, 55], side: 'ally', label: 'Nhị Long quặp đầu' },
          { from: [405, 65], to: [335, 85], curve: [365, 55], side: 'ally' },
          { from: [320, 222], to: [320, 172], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Nhị Long Hí Châu — Quặp Đầu Nuốt Gọn Trung Quân Địch',
        tacticalNote:
          'Hai Đầu Rồng ngoặt vào trong hợp cùng khối Châu Ngọc Trung quân từ dưới ép lên ("Song Long Hí Châu"), nghiền nát hoàn toàn đầu não chỉ huy trung tâm của địch khiến hai cánh ngoài tự vỡ chạy!',
        units: [
          { id: 'nl-top', side: 'ally', kind: 'cavalry', label: 'Tả Long + Hữu Long khóa lưng Trung tâm', x: 320, y: 82, w: 235, h: 36 },
          { id: 'nl-en-C', side: 'enemy', kind: 'infantry', label: 'Đầu não Trung quân Địch bị tiêu diệt', x: 320, y: 152, w: 155, h: 40 },
          { id: 'nl-pearl', side: 'ally', kind: 'pikemen', label: 'Châu Ngọc Trung Quân ép chính diện', x: 320, y: 225, w: 205, h: 38 },
          { id: 'nl-en-L', side: 'enemy', kind: 'infantry', label: 'Tự tan rã', x: 85, y: 115, w: 95, h: 30 },
          { id: 'nl-en-R', side: 'enemy', kind: 'infantry', label: 'Tự tan rã', x: 555, y: 115, w: 95, h: 30 },
        ],
        arrows: [
          { from: [320, 102], to: [320, 128], side: 'ally' },
          { from: [320, 204], to: [320, 176], side: 'ally', label: 'Song Long đoạt châu' },
        ],
      },
    ],
  },
  {
    id: 'luc-hoa-phuong-vien-tran',
    shortName: 'Lục Hoa Trận (Hoa 6 Cánh Lý Tĩnh) & Phương Viên Trận',
    name: 'Lục Hoa Trận (Trận Hoa Sáu Cánh Của Lý Tĩnh) & Phép Biến Hóa Phương – Viên (Vuông Hóa Tròn)',
    originalOrAltName: 'Li Jing’s Six-Petal Flower Array (六花陣) & Square-to-Circle Transformation (方圓陣)',
    category: 'eastern-arrays',
    eraId: 'medieval',
    flagCode: 'tang-dynasty',
    originAndStrategists: 'Đại tướng Vệ Quốc Công Lý Tĩnh & Đường Thái Tông Lý Thế Dân (Nhà Đường — Thế kỷ 7)',
    activePeriod: '629 – Thế kỷ 17 (Đào Duy Từ biên soạn lại trong Hổ Trướng Khu Cơ)',
    startYear: 630,
    terrainPreset: 'plain',
    idealTerrain: 'Thảo nguyên mênh mông phương Bắc nơi hàng vạn kỵ cung du mục Đột Quyết có thể ập tới bao vây từ cả 6 hướng',
    corePrinciple:
      'Được Lý Tĩnh tiết lộ trực tiếp với Đường Thái Tông trong *Lý Vệ Công Vấn Đối*: Bát Trận Đồ 8 góc vuông truyền thống khi đem lên thảo nguyên chống kỵ binh Đột Quyết chạy vòng tròn thì các góc vuông dễ bị cô lập. Lý Tĩnh rút gọn thành **7 Quân xếp hình bông hoa 6 cánh tròn xoay quanh nhụy Trung quân**: hành quân thì xếp Phương trận (Vuông), gặp vây hãm vạn kỵ binh thì chỉ cần 1 tiếng chiêng lập tức khép 6 cánh hoa thành **Viên trận (Hình tròn không góc cạnh)** bắn nỏ ra mọi hướng!',
    formationStructure:
      'Nhụy hoa ở tâm: Trung Quân của Đại nguyên soái. Sáu cánh hoa bao quanh cách đều 60 độ: Tiền quân – Hậu quân – Tả Ngu Hầu – Hữu Ngu Hầu – Tả Sương – Hữu Sương. Mỗi cánh hoa gồm lớp ngoài xe lương kết xích + trường thương Mạch Đao chống ngựa, lớp trong nỏ cứng Thần Tý, khe giữa các cánh hoa giấu Thiết kỵ chờ phản kích!',
    strengths: [
      'Xóa bỏ hoàn toàn khái niệm "sườn yếu" hay "lưng hở" trước chiến thuật kỵ cung chạy vòng tròn bắn tên trên thảo nguyên.',
      'Giữa 6 cánh hoa tạo thành 6 phễu góc nhọn bắn chéo tên nỏ vào bất kỳ toán kỵ binh nào dám xông sâu vào khe cánh hoa.',
    ],
    weaknessesAndCounters:
      'Trong thời kỳ sau khi xuất hiện trọng pháo nòng rãnh tầm xa (thế kỷ 19), đội hình cụm tròn đa tầng dễ chịu sát thương mảnh pháo nếu không phân tán công sự.',
    famousBattlesApplied: [
      'Các chiến dịch viễn chinh thảo nguyên Âm Sơn – Mạc Bắc đánh sập Đông Đột Quyết (630), Thổ Cốc Hồn (635) và Tây Đột Quyết (657) của quân đội Đại Đường.',
    ],
    relatedWarIds: ['goguryeo-sui-tang-wars', 'battle-of-talas'],
    relatedCommanderIds: ['cmd-w2-duong-thai-tong-ly-the-dan'],
    phases: [
      {
        phaseTitle: '1. Hành Quân Phương Trận — Gặp Kỵ Binh Thảo Nguyên Bao Vây',
        tacticalNote:
          'Đại quân hành quân trên thảo nguyên thì bất ngờ hàng vạn kỵ cung du mục từ 4 phương 8 hướng tràn tới toan dùng tốc độ chạy vòng tròn bắn rỉa máu!',
        units: [
          { id: 'lh-en-N', side: 'enemy', kind: 'cavalry', label: 'Kỵ cung Địch hướng Bắc', x: 320, y: 50, w: 175, h: 30 },
          { id: 'lh-en-W', side: 'enemy', kind: 'cavalry', label: 'Kỵ Địch Tây', x: 85, y: 175, w: 115, h: 32 },
          { id: 'lh-en-E', side: 'enemy', kind: 'cavalry', label: 'Kỵ Địch Đông', x: 555, y: 175, w: 115, h: 32 },
          { id: 'lh-p1', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Tiền Quân', x: 320, y: 118, w: 105, h: 32 },
          { id: 'lh-p2', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Tả Ngu Hầu', x: 205, y: 155, w: 105, h: 32 },
          { id: 'lh-p3', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Hữu Ngu Hầu', x: 435, y: 155, w: 105, h: 32 },
          { id: 'lh-C', side: 'ally', kind: 'command', shape: 'circle', label: 'Nhụy Trung Quân Lý Tĩnh', x: 320, y: 202, w: 140, h: 38 },
          { id: 'lh-p4', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Tả Sương', x: 205, y: 252, w: 105, h: 32 },
          { id: 'lh-p5', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Hữu Sương', x: 435, y: 252, w: 105, h: 32 },
          { id: 'lh-p6', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Hậu Quân', x: 320, y: 292, w: 105, h: 32 },
        ],
        arrows: [
          { from: [320, 68], to: [320, 98], side: 'enemy' },
          { from: [145, 175], to: [195, 175], side: 'enemy' },
          { from: [495, 175], to: [445, 175], side: 'enemy' },
        ],
      },
      {
        phaseTitle: '2. Khép Vòng Tròn Hoa 6 Cánh (Viên Trận 360°) & Nỏ Bắn Chéo Khe',
        tacticalNote:
          'Theo hiệu chiêng, 6 cánh hoa khép thành vòng tròn không một góc hở với rừng Mạch Đao và xe chắn bên ngoài; kỵ binh địch lao vào khe giữa hai cánh hoa đều bị nỏ hai cánh bắn chéo tiêu diệt!',
        units: [
          { id: 'lh-en-N', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch lao vào khe cánh hoa bị bắn gục!', x: 320, y: 55, w: 225, h: 32 },
          { id: 'lh-ring', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Vòng Tròn 6 Cánh Hoa Mạch Đao & Nỏ Cứng 360°', x: 320, y: 145, w: 245, h: 40 },
          { id: 'lh-C', side: 'ally', kind: 'command', shape: 'circle', label: 'Nhụy Trung Quân + Thiết Kỵ Huyền Giáp Chờ!', x: 320, y: 205, w: 235, h: 42 },
          { id: 'lh-ringB', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Vành Nỏ Hậu – Tả – Hữu Sương Khép Kín', x: 320, y: 268, w: 245, h: 36 },
        ],
        arrows: [
          { from: [260, 125], to: [295, 78], side: 'ally', dashed: true, label: 'Hỏa lực nỏ đan chéo' },
          { from: [380, 125], to: [345, 78], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '3. Hoa Nở Phóng Thiết Kỵ Từ 6 Khe Cánh Phản Kích',
        tacticalNote:
          'Ngay khi kỵ cung địch cạn tên và ngựa mỏi mệt trước bức tường tròn bất khả xâm phạm, 6 cánh hoa đồng loạt mở khe phóng Thiết kỵ Huyền Giáp từ tâm nhụy lao thẳng ra truy kích quét sạch thảo nguyên!',
        units: [
          { id: 'lh-en-W', side: 'enemy', kind: 'cavalry', label: 'Địch vỡ chạy Tây Bắc', x: 135, y: 68, w: 135, h: 32 },
          { id: 'lh-en-E', side: 'enemy', kind: 'cavalry', label: 'Địch vỡ chạy Đông Bắc', x: 505, y: 68, w: 135, h: 32 },
          { id: 'lh-cavL', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Thiết kỵ bung khỏi khe Trái!', x: 205, y: 135, w: 145, h: 38 },
          { id: 'lh-cavR', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Thiết kỵ bung khỏi khe Phải!', x: 435, y: 135, w: 145, h: 38 },
          { id: 'lh-C', side: 'ally', kind: 'command', shape: 'circle', label: '6 Cánh Hoa Bộ Binh Mở Rộng Tiến Chiếm', x: 320, y: 235, w: 255, h: 42 },
        ],
        arrows: [
          { from: [195, 115], to: [145, 86], side: 'ally', label: 'Hoa nở xuất kích!' },
          { from: [445, 115], to: [495, 86], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'khuoc-nguyet-tran-luu-du',
    shortName: 'Khước Nguyệt Trận (Bán Nguyệt Dựa Sông Phá Thiết Kỵ)',
    name: 'Khước Nguyệt Trận — Trận Đồ Trăng Khuyết Dựa Lưng Vào Sông Dùng Bộ – Thủy Nghiền Nát 3 Vạn Thiết Kỵ',
    originalOrAltName: 'Liu Yu’s Crescent-Moon Riverbank Array (卻月陣 — 417 SCN)',
    category: 'eastern-arrays',
    eraId: 'medieval',
    flagCode: 'song-dynasty',
    originAndStrategists: 'Hoàng đế Khai quốc Lưu Tống Vũ Đế Lưu Dụ & Tướng Chu Siêu Thạch (Đông Tấn Bắc Phạt, năm 417 SCN)',
    activePeriod: '417 SCN (Kinh điển Bộ – Thủy Hiệp Đồng Phá Kỵ Binh Đông Á)',
    startYear: 417,
    terrainPreset: 'river-tidal',
    idealTerrain: 'Bãi bồi bờ sông lớn nơi thủy quân cần mở đầu cầu đổ bộ trước hàng vạn thiết kỵ đang khống chế bờ sông',
    corePrinciple:
      'Một trong những kỳ tích bày trận kinh ngạc nhất lịch sử Trung Hoa: khi đoàn thuyền Bắc phạt của Lưu Dụ đi dọc sông Hoàng Hà bị **30.000 Thiết kỵ Tiên Ti Bắc Ngụy** chặn đánh không cho lên bờ, Lưu Dụ chỉ phái **2.700 bộ binh mang 100 cỗ chiến xa** lên bờ bày thành **vòng cung Trăng Khuyết hai đầu bám chặt vào mép sông Hoàng Hà**, biến đoàn chiến thuyền lắp máy bắn nỏ khổng lồ trên mặt sông thành "hỏa lực yểm trợ sườn không thể bị bao vây"!',
    formationStructure:
      'Vòng cung bán nguyệt trên bờ Bắc: 100 chiến xa Bạch Đinh kết thành tường chắn, mỗi xe có 20 tráng sĩ cầm khiên và **trường sóc dài kết hợp búa tạ sắt** (chuyên đóng đinh cây thương khổng lồ xuyên qua 3–4 thiết kỵ địch!). Hai đầu sừng bán nguyệt chạm thẳng xuống mép nước sông Hoàng Hà — nơi hàng trăm chiến hạm Đông Tấn đặt máy bắn lao siêu trọng **Sàng Tử Nỗ** bắn quét ngang hai bên sườn vòng cung!',
    strengths: [
      'Chỉ với 2.700 bộ binh trên bờ đã đánh tan tác 30.000 thiết kỵ tinh nhuệ nhất phương Bắc mà không sợ bị bọc hậu vì sau lưng là hạm đội sông Hoàng Hà!',
      'Giải bài toán khó nhất của thủy quân khi đổ bộ lên đồng bằng bị kỵ binh thống trị.',
    ],
    weaknessesAndCounters:
      'Phạm vi cơ động gắn chặt với tầm bắn yểm trợ của chiến thuyền trên mặt sông; không thể rời xa bờ sông quá 1–2 dặm khi chưa đánh gãy hoàn toàn sinh lực kỵ binh địch.',
    famousBattlesApplied: [
      'Trận Bờ Bắc Sông Hoàng Hà (417 SCN): 2.700 quân Khước Nguyệt Trận của Lưu Dụ – Chu Siêu Thạch dùng búa đập trường mâu xuyên người ngựa và nỏ lớn trên thuyền bắn gục tướng Bắc Ngụy A Bạc Cân, chém hàng nghìn thiết kỵ mở đường thu phục Trường An!',
    ],
    relatedWarIds: ['battle-of-fei-river-383'],
    relatedCommanderIds: [],
    phases: [
      {
        phaseTitle: '1. Đổ Bộ 100 Chiến Xa Lập Cung Bán Nguyệt Bám Mép Sông',
        tacticalNote:
          '2.700 tráng sĩ và 100 chiến xa từ đoàn thuyền Đông Tấn lập tức tiến lên bờ Bắc kết thành vòng cung Trăng Khuyết hai đầu chạm sát mép nước Hoàng Hà trước mặt 3 vạn Thiết kỵ Bắc Ngụy!',
        units: [
          { id: 'kn-en', side: 'enemy', kind: 'cavalry', label: '30.000 Thiết Kỵ Tiên Ti Bắc Ngụy', x: 320, y: 52, w: 260, h: 38 },
          { id: 'kn-arc', side: 'ally', kind: 'pikemen', shape: 'arc', label: 'Cung Khước Nguyệt (100 Chiến Xa + 2.700 Quân)', x: 320, y: 120, w: 250, h: 36 },
          { id: 'kn-shipL', side: 'ally', kind: 'naval', label: 'Chiến hạm Nỏ Lớn Trái', x: 145, y: 185, w: 145, h: 34 },
          { id: 'kn-shipC', side: 'ally', kind: 'command', label: 'Soái hạm Lưu Dụ (Sông Hoàng Hà)', x: 320, y: 205, w: 175, h: 36 },
          { id: 'kn-shipR', side: 'ally', kind: 'naval', label: 'Chiến hạm Nỏ Lớn Phải', x: 495, y: 185, w: 145, h: 34 },
        ],
        arrows: [
          { from: [320, 72], to: [320, 100], side: 'enemy', label: '3 vạn kỵ binh ập xuống' },
        ],
      },
      {
        phaseTitle: '2. Nỏ Sàng Tử Nỗ Trên Sông Quét Sườn & Búa Tạ Đóng Trường Sóc',
        tacticalNote:
          'Thiết kỵ Bắc Ngụy dồn đặc quanh vòng cung không sao bọc hậu được vì vướng sông: từ dưới sông máy bắn lao Sàng Tử Nỗ bắn xuyên sườn, còn trên xe các võ sĩ dùng búa sắt đóng trường sóc dài 4 m đâm xuyên liền 3–4 kỵ sĩ!',
        units: [
          { id: 'kn-en', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ ùn đặc hứng lao nỏ & thương đóng búa!', x: 320, y: 68, w: 270, h: 42 },
          { id: 'kn-arc', side: 'ally', kind: 'pikemen', shape: 'arc', label: 'Tường Chiến Xa + Búa Đóng Trường Thương Xuyên Giáp!', x: 320, y: 122, w: 255, h: 38 },
          { id: 'kn-shipL', side: 'ally', kind: 'ranged', label: 'Sàng Tử Nỗ bắn chéo Tây', x: 135, y: 182, w: 150, h: 34 },
          { id: 'kn-shipR', side: 'ally', kind: 'ranged', label: 'Sàng Tử Nỗ bắn chéo Đông', x: 505, y: 182, w: 150, h: 34 },
        ],
        arrows: [
          { from: [145, 162], to: [225, 88], side: 'ally', dashed: true, label: 'Lao nỏ khổng lồ' },
          { from: [495, 162], to: [415, 88], side: 'ally', dashed: true },
          { from: [320, 102], to: [320, 86], side: 'ally', label: 'Đóng thương sắt!' },
        ],
      },
      {
        phaseTitle: '3. Mở Vòng Cung Phản Kích — 3 Vạn Thiết Kỵ Tan Vỡ',
        tacticalNote:
          'Sau khi chủ tướng Bắc Ngụy A Bạc Cân trúng lao tử trận và hàng nghìn xác ngựa chất đống trước vòng cung, đại quân từ các chiến thuyền đồng loạt đổ bộ mở tung cung Trăng Khuyết truy sát thắng lớn!',
        units: [
          { id: 'kn-en-L', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Ngụy tháo chạy Tây', x: 145, y: 48, w: 145, h: 32 },
          { id: 'kn-en-R', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Ngụy tháo chạy Đông', x: 495, y: 48, w: 145, h: 32 },
          { id: 'kn-atk', side: 'ally', kind: 'cavalry', label: 'Đại quân Lưu Dụ bung khỏi cung Trăng Khuyết chiếm bờ Bắc!', x: 320, y: 105, w: 285, h: 40 },
          { id: 'kn-shipC', side: 'ally', kind: 'naval', label: 'Toàn hạm đội thông đường tiến vào Trường An', x: 320, y: 192, w: 240, h: 34 },
        ],
        arrows: [
          { from: [265, 86], to: [175, 62], side: 'ally', label: 'Truy kích' },
          { from: [375, 86], to: [465, 62], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'thap-dien-mai-phuc-cai-ha',
    shortName: 'Trận Đồ Thập Diện Mai Phục (Hàn Tín — Cai Hạ)',
    name: 'Trận Đồ Thập Diện Mai Phục & Năm Thê Đội Nhử Địch Liên Hoàn (Đại Chiến Cai Hạ)',
    originalOrAltName: 'Han Xin’s Ten-Sided Ambush & Five-Echelon Elastic Trap at Gaixia (十面埋伏 — 202 TCN)',
    category: 'eastern-arrays',
    eraId: 'classical',
    flagCode: 'western-han',
    originAndStrategists: 'Binh Tiên Đại tướng quân Hàn Tín (Nhà Tây Hán — Trận quyết chiến Cai Hạ 202 TCN)',
    activePeriod: '202 TCN – Kinh điển Chiến dịch Hợp vây Phương Đông',
    startYear: -202,
    terrainPreset: 'mountain-pass',
    idealTerrain: 'Thung lũng gò đồi nhiều hướng đường giao nhau cho phép bố trí 5–10 lớp quân ẩn nấp chiều sâu',
    corePrinciple:
      'Làm sao để bắt con hổ dữ vô địch thiên hạ Tây Sở Bá Vương Hạng Vũ (người chưa từng thua một trận đấu sức trực diện nào)? Hàn Tín thiết kế **"Chiếc lò xo 5 tầng sâu kết hợp 10 cánh vây"**: Hàn Tín tự dẫn Tiền quân lên đánh rồi giả vờ thua lùi về sau Trung quân của Khổng Tướng quân và Phí Tướng quân, hút Hạng Vũ húc càng sâu vào hẻm đất thì hai cánh Tả – Hữu và các đạo quân Bành Việt – Anh Bố càng khép kín 10 hướng, đêm đến đồng loạt hát **"Tứ diện Sở ca"** đánh sập hoàn toàn tâm lý chiến đấu của 10 vạn quân Sở!',
    formationStructure:
      '5 Thê đội Chiều sâu ở trục giữa: 1) Tiền phong Hàn Tín (nhử mồi) → 2) Tả dực Khổng Tướng quân & Hữu dực Phí Tướng quân (ghim hai nách) → 3) Trung quân Hán Vương Lưu Bang → 4) Hậu quân Dự bị Chu Bột – Sài Vũ. Kết hợp 6 cánh quân ngoại vi (Bành Việt, Anh Bố, Lưu Giả, Quán Anh...) khóa chặt tất cả 10 ngả đường thoát quanh Cai Hạ.',
    strengths: [
      'Hấp thụ và triệt tiêu hoàn toàn cú đấm sấm sét ban đầu của một mãnh tướng dũng mãnh hơn mình mà không bị vỡ trận.',
      'Kết hợp hoàn hảo vòng vây vật lý 10 hướng với đòn tâm lý chiến "Bốn bề vang tiếng hát quê hương nước Sở" làm tan rã 8 vạn quân địch ngay trong đêm không cần chém giết.',
    ],
    weaknessesAndCounters:
      'Đòi hỏi ưu thế quân số áp đảo (30–50 vạn quân Hán vây 10 vạn quân Sở) và hệ thống thông tin hiệp đồng cực kỳ ăn khớp giữa các đạo chư hầu.',
    famousBattlesApplied: [
      'Đại chiến quyết định Cai Hạ (Tháng 12/202 TCN): Tiêu diệt 10 vạn đại quân Tây Sở, dồn Hạng Vũ tới bờ Ô Giang tự vẫn, khai sinh triều đại Tây Hán kéo dài 400 năm.',
    ],
    relatedWarIds: ['chu-han-contention'],
    relatedCommanderIds: ['han-xin'],
    phases: [
      {
        phaseTitle: '1. Hàn Tín Thân Chinh Tiền Quân Khiêu Chiến & Giả Lùi',
        tacticalNote:
          'Hàn Tín dẫn Tiền quân ra nghênh chiến với thiết kỵ Hạng Vũ rồi chủ động giả thua lùi dần vào giữa khe hai cánh Tả – Hữu của Khổng Tướng quân và Phí Tướng quân.',
        units: [
          { id: 'td-xiang', side: 'enemy', kind: 'cavalry', shape: 'wedge', label: 'Thiết kỵ Tây Sở Bá Vương Hạng Vũ', x: 320, y: 72, w: 185, h: 42 },
          { id: 'td-hx', side: 'ally', kind: 'infantry', label: 'Tiền quân Hàn Tín giả lùi nhử mồi!', x: 320, y: 155, w: 165, h: 34 },
          { id: 'td-L1', side: 'ally', kind: 'pikemen', label: 'Tả quân Khổng Tướng quân', x: 130, y: 195, w: 135, h: 36 },
          { id: 'td-R1', side: 'ally', kind: 'pikemen', label: 'Hữu quân Phí Tướng quân', x: 510, y: 195, w: 135, h: 36 },
          { id: 'td-lb', side: 'ally', kind: 'command', label: 'Trung quân Lưu Bang + Dự bị Chu Bột', x: 320, y: 288, w: 225, h: 36 },
        ],
        arrows: [
          { from: [320, 175], to: [320, 238], side: 'ally', dashed: true, label: 'Lùi đàn hồi vào túi' },
          { from: [320, 96], to: [320, 138], side: 'enemy', label: 'Hạng Vũ truy kích' },
        ],
      },
      {
        phaseTitle: '2. Hai Cánh Ghim Chặt — Hàn Tín Vòng Ngược Khóa Sau Lưng',
        tacticalNote:
          'Khi Hạng Vũ lao sâu đụng phải bức tường Trung quân Lưu Bang – Chu Bột, hai cánh Khổng – Phí ép chặt hai bên hông, còn chính đội quân Hàn Tín vừa lùi lúc nãy lập tức tách đôi vòng ngược lại khóa kín cổng Bắc!',
        units: [
          { id: 'td-hx-back', side: 'ally', kind: 'cavalry', label: 'Hàn Tín + Quán Anh vòng ngược khóa lưng!', x: 320, y: 72, w: 225, h: 34 },
          { id: 'td-xiang', side: 'enemy', kind: 'cavalry', label: '10 Vạn Quân Sở lọt sâu giữa 5 tầng quân Hán', x: 320, y: 178, w: 185, h: 44 },
          { id: 'td-L1', side: 'ally', kind: 'pikemen', label: 'Tả quân + Bành Việt ép Tây', x: 122, y: 178, w: 135, h: 38 },
          { id: 'td-R1', side: 'ally', kind: 'pikemen', label: 'Hữu quân + Anh Bố ép Đông', x: 518, y: 178, w: 135, h: 38 },
          { id: 'td-lb', side: 'ally', kind: 'command', label: 'Trung quân Lưu Bang + Hậu quân chặn Nam', x: 320, y: 278, w: 235, h: 36 },
        ],
        arrows: [
          { from: [192, 178], to: [224, 178], side: 'ally' },
          { from: [448, 178], to: [416, 178], side: 'ally' },
          { from: [320, 92], to: [320, 152], side: 'ally', label: 'Khóa cổng Bắc' },
        ],
      },
      {
        phaseTitle: '3. Thập Diện Mai Phục & Đêm "Tứ Diện Sở Ca" Tan Rã Toàn Quân',
        tacticalNote:
          'Mười cánh vây siết kín không một kẽ hở quanh trại Cai Hạ và đồng loạt cất tiếng hát dân ca nước Sở trong đêm đông: quân Sở tưởng quê hương đã mất hết nên rã ngũ hàng vạn người, chỉ còn 800 kỵ chạy tới Ô Giang!',
        units: [
          { id: 'td-n', side: 'ally', kind: 'cavalry', label: 'Bắc – Đông Bắc – Tây Bắc: Kỵ binh Quán Anh', x: 320, y: 68, w: 255, h: 32 },
          { id: 'td-w', side: 'ally', kind: 'infantry', label: 'Tây – Tây Nam (Tứ diện Sở ca)', x: 118, y: 175, w: 135, h: 42 },
          { id: 'td-xiang', side: 'enemy', kind: 'cavalry', label: 'Trại Cai Hạ của Hạng Vũ tan rã trong đêm!', x: 320, y: 175, w: 165, h: 44 },
          { id: 'td-e', side: 'ally', kind: 'infantry', label: 'Đông – Đông Nam (Tứ diện Sở ca)', x: 522, y: 175, w: 135, h: 42 },
          { id: 'td-s', side: 'ally', kind: 'command', label: 'Nam: Đại quân Hàn Tín – Lưu Bang tổng công kích', x: 320, y: 278, w: 265, h: 34 },
        ],
        arrows: [
          { from: [320, 88], to: [320, 150], side: 'ally' },
          { from: [188, 175], to: [234, 175], side: 'ally' },
          { from: [452, 175], to: [406, 175], side: 'ally' },
          { from: [320, 258], to: [320, 200], side: 'ally', label: '10 hướng hợp vây' },
        ],
      },
    ],
  },
  {
    id: 'uyen-uong-tran-thich-ke-quang',
    shortName: 'Trận Uyên Ương Hiệp Đồng Đa Binh Khí (Thích Kế Quang)',
    name: 'Trận Đồ Uyên Ương 12 Người Hiệp Đồng 5 Loại Binh Khí Khắc Chế Kiếm Thuật Samurai',
    originalOrAltName: 'Qi Jiguang’s Mandarin Duck Micro-Tactical Squad Array (鴛鴦陣 — 1560)',
    category: 'eastern-arrays',
    eraId: 'early-modern',
    flagCode: 'song-dynasty',
    originAndStrategists: 'Danh tướng Thích Kế Quang (Kỷ Hiệu Tân Thư — Thích Gia Quân, Nhà Minh, 1560)',
    activePeriod: '1560 – Thế kỷ 18 (Truyền sang Triều Tiên & Đông Á)',
    startYear: 1560,
    terrainPreset: 'plain',
    idealTerrain: 'Đường đê ruộng lúa hẹp, bờ kênh rạch, ngõ phố ven biển miền Nam Trung Hoa & bán đảo Triều Tiên',
    corePrinciple:
      'Một phát minh vi chiến thuật thiên tài: một người nông dân Chiết Giang mới cầm giáo vài tháng không bao giờ thắng nổi 1 đấu 1 trước một lãng nhân Samurai Nhật Bản luyện kiếm Katana 20 năm! Vì vậy Thích Kế Quang cấm lính đấu đơn mà đúc 12 người thành **"Một Cơ Thể Uyên Ương 5 Tầng Binh Khí"**: Khiên mây chắn nhát chém đầu → Cây tre gai nhọn **Lang Tiễn** lùa khóa cứng lưỡi kiếm Katana không rút ra được → 4 cây Trường thương 4 mét từ phía sau chọc xuyên ngực đối phương ngay tích tắc ấy!',
    formationStructure:
      'Tiểu đội 12 người xếp 2 cột dọc đối xứng như đôi chim uyên ương không bao giờ rời nhau: Đứng đầu là Đội trưởng cầm cờ lệnh → Hàng 2: 2 Khiên thủ (1 Khiên tròn nhỏ Trường bài bên phải, 1 Khiên mây chữ nhật Đằng bài bên trái kèm tiêu phóng) → Hàng 3: 2 Chiến sĩ vác **Lang Tiễn** (cây tre to giữ nguyên 9–11 tầng cành tỉa nhọn bịt sắt như chổi gai khổng lồ!) → Hàng 4 & 5: 4 Trường thương thủ giáo dài 4 m → Hàng 6: 2 Đinh ba sắt Đang Ba bắn tên hỏa tiễn hộ vệ hậu sườn + 1 Hỏa binh nấu cơm phía sau.',
    strengths: [
      'Biến những người nông dân bình thường chỉ sau 3 tháng rèn kỷ luật phối hợp thành cỗ máy bất bại trước các kiếm khách Samurai thiện nghệ nhất (tỷ lệ thương vong nhiều trận là diệt 1.000 Oa khấu mà chỉ mất 1–3 binh sĩ!).',
      'Khi gặp ngõ quá hẹp tự tách làm 2 "Trận Tam Tài" nhỏ 5 người; gặp đồng rộng tự mở ngang thành "Trận Tam Tài Đại" cực kỳ linh hoạt.',
    ],
    weaknessesAndCounters:
      'Được thiết kế chuyên biệt chống bộ binh kiếm/giáo trên địa hình chia cắt; khi lên thảo nguyên rộng chống thiết kỵ Mông Cổ, Thích Kế Quang phải bổ sung thêm vòng Chiến xa gắn đại bác Phật Lang Cơ bao bọc bên ngoài.',
    famousBattlesApplied: [
      'Đại thắng Thai Châu (1561 — 9 trận toàn thắng diệt sạch cướp biển Oa khấu), Bình Hải Vệ (1563) và Trận Bình Nhưỡng trong Chiến tranh Nhâm Thìn tại Triều Tiên (1593).',
    ],
    relatedWarIds: ['imjin-war'],
    relatedCommanderIds: [],
    phases: [
      {
        phaseTitle: '1. Cặp Cột Uyên Ương 5 Tầng Binh Khí Khác Nhau Tiến Bước',
        tacticalNote:
          'Tiểu đội 12 người xếp hai hàng dọc khít nhau: Khiên mây đi đầu che tên đạn, ngay sau lưng là hai cây tre nhiều nhánh gai sắt Lang Tiễn, phía sau nữa là 4 Trường thương và 2 Đinh ba hỏa tiễn.',
        units: [
          { id: 'uu-en', side: 'enemy', kind: 'infantry', label: 'Đoàn Kiếm khách Samurai (Đại kiếm Katana / Nodachi)', x: 320, y: 72, w: 235, h: 40 },
          { id: 'uu-shL', side: 'ally', kind: 'infantry', label: 'Đằng Bài (Khiên Mây)', x: 240, y: 162, w: 125, h: 32 },
          { id: 'uu-shR', side: 'ally', kind: 'infantry', label: 'Trường Bài (Khiên Dài)', x: 400, y: 162, w: 125, h: 32 },
          { id: 'uu-ltL', side: 'ally', kind: 'pikemen', label: 'Tre Gai Lang Tiễn Trái', x: 240, y: 206, w: 130, h: 32 },
          { id: 'uu-ltR', side: 'ally', kind: 'pikemen', label: 'Tre Gai Lang Tiễn Phải', x: 400, y: 206, w: 130, h: 32 },
          { id: 'uu-sp', side: 'ally', kind: 'pikemen', label: '4 Trường Thương Thủ Giáo Dài 4m', x: 320, y: 252, w: 250, h: 34 },
          { id: 'uu-tr', side: 'ally', kind: 'ranged', label: '2 Đinh Ba Đang Ba & Tên Hỏa Tiễn Hộ Vệ', x: 320, y: 298, w: 235, h: 30 },
        ],
        arrows: [
          { from: [320, 96], to: [320, 142], side: 'enemy', label: 'Vung kiếm bổ xuống' },
        ],
      },
      {
        phaseTitle: '2. Khiên Mây Đỡ Đòn & Tre Gai "Lang Tiễn" Khóa Cứng Kiếm Địch',
        tacticalNote:
          'Khi kiếm khách địch bổ đại đao xuống bị Khiên mây đỡ trượt đi, lập tức 2 cây tre rậm nhánh sắt Lang Tiễn đẩy thốc tới quấn khóa cứng thanh kiếm và thân người địch vào đám cành tre gai không sao vung kiếm hay rút lùi được!',
        units: [
          { id: 'uu-en', side: 'enemy', kind: 'infantry', label: 'Kiếm Katana bị mắc kẹt cứng trong cành tre gai sắt!', x: 320, y: 118, w: 235, h: 40 },
          { id: 'uu-lt', side: 'ally', kind: 'pikemen', label: 'Hai Cây Lang Tiễn Đẩy Đè Khóa Chặt Vũ Khí Địch!', x: 320, y: 170, w: 265, h: 34 },
          { id: 'uu-shL', side: 'ally', kind: 'infantry', label: 'Khiên che chân trái', x: 185, y: 170, w: 100, h: 30 },
          { id: 'uu-shR', side: 'ally', kind: 'infantry', label: 'Khiên che chân phải', x: 455, y: 170, w: 100, h: 30 },
          { id: 'uu-sp', side: 'ally', kind: 'pikemen', label: '4 Trường Thương 4m Luồn Qua Cành Tre Chuẩn Bị Đâm!', x: 320, y: 228, w: 270, h: 36 },
          { id: 'uu-tr', side: 'ally', kind: 'ranged', label: 'Đinh ba bắn tên lửa yểm trợ hai sườn', x: 320, y: 285, w: 235, h: 30 },
        ],
        arrows: [
          { from: [320, 152], to: [320, 138], side: 'ally', label: 'Cành gai khóa kiếm!' },
          { from: [320, 210], to: [320, 142], side: 'ally', label: '4 mũi thương phóng lên!' },
        ],
      },
      {
        phaseTitle: '3. Bốn Mũi Trường Thương & Đinh Ba Kết Liễu Không Tổn Thất',
        tacticalNote:
          'Từ sau tấm chắn an toàn của Khiên và Tre gai Lang Tiễn, 4 mũi trường thương dài 4 mét đồng loạt đâm xuyên qua tán tre hạ gục đối phương từ cự ly 3 mét mà kẻ địch chưa hề chạm nổi vào vạt áo người lính!',
        units: [
          { id: 'uu-en', side: 'enemy', kind: 'infantry', label: 'Đội hình kiếm khách địch bị đâm gục từ ngoài tầm kiếm!', x: 320, y: 95, w: 235, h: 38 },
          { id: 'uu-sp', side: 'ally', kind: 'pikemen', label: 'Khiên + Lang Tiễn + 4 Trường Thương Đồng Loạt Đẩy Tới!', x: 320, y: 158, w: 280, h: 42 },
          { id: 'uu-trL', side: 'ally', kind: 'ranged', label: 'Đinh ba quét sườn trái', x: 195, y: 222, w: 125, h: 32 },
          { id: 'uu-trR', side: 'ally', kind: 'ranged', label: 'Đinh ba quét sườn phải', x: 445, y: 222, w: 125, h: 32 },
        ],
        arrows: [
          { from: [320, 136], to: [320, 114], side: 'ally', label: 'Đâm xuyên an toàn 100%' },
          { from: [195, 202], to: [230, 118], side: 'ally', dashed: true },
          { from: [445, 202], to: [410, 118], side: 'ally', dashed: true },
        ],
      },
    ],
  },
];

export const BATTLE_FORMATIONS: BattleFormationRecord[] = [
  ...BASE_BATTLE_FORMATIONS,
  ...EXTRA_BATTLE_FORMATIONS,
];

export const FORMATION_COUNTER_PAIRS: FormationCounterPair[] = [
  {
    id: 'cnt-oblique-vs-spartan-phalanx',
    dominantFormationName: 'Phalanx Tuyến Ngang Cánh Phải Mạnh (Sparta)',
    counterFormationName: 'Đội Hình Tiến Công Chéo Sâu 50 Hàng Cánh Trái (Thebes)',
    counterId: 'oblique-order-echelon',
    historicalShowdown: 'Trận Leuctra (371 TCN) — Epaminondas vs Vua Sparta Cleombrotus I',
    mechanismOfCounter:
      'Sparta luôn đặt Vua và tinh binh ở cánh phải sâu 12 hàng; Epaminondas đảo ngược quy ước, chất khối sâu 50 hàng cùng Đội Thánh Quân ngay đối diện Vua Sparta và lùi hẳn cánh yếu ra xa, dùng trọng lượng gấp 4 lần đè bẹp đầu não Sparta trước khi cánh kia kịp chạm giáo.',
    warId: 'peloponnesian-war',
  },
  {
    id: 'cnt-roman-cohort-vs-macedonian-sarissa',
    dominantFormationName: 'Phương Trận Rừng Giáo Sarissa 6m (Macedonia)',
    dominantId: 'phalanx-hammer-and-anvil',
    counterFormationName: 'Đội Hình Bàn Cờ Tam Tuyến Linh Hoạt (Cohort La Mã)',
    counterId: 'roman-triplex-acies-testudo',
    historicalShowdown: 'Trận Pydna (168 TCN) — Lãnh sự Aemilius Paullus vs Vua Perseus',
    mechanismOfCounter:
      'Không ai thắng nổi Phalanx Macedonia từ mặt trước trên đất phẳng; tướng La Mã chủ động lùi nhử Phalanx leo lên triền đồi gồ ghề khiến khối giáo dài 6 m bị nứt ra hàng chục khe hở, rồi ra lệnh cho các tiểu đội cầm khiên Scutum và đoản kiếm Gladius chui lọt vào khe chém gục lính giáo đang vướng hai tay cầm thương dài!',
    warId: 'second-punic-war',
  },
  {
    id: 'cnt-cannae-crescent-vs-roman-deep-column',
    dominantFormationName: 'Khối Bộ Binh Dày Đột Phá Trung Lộ (La Mã Thời Cộng Hòa)',
    dominantId: 'roman-triplex-acies-testudo',
    counterFormationName: 'Cung Trăng Khuyết Lồi Hóa Túi Lõm Hợp Vây (Hannibal)',
    counterId: 'cannae-double-envelopment',
    historicalShowdown: 'Đại chiến Cannae (02/08/216 TCN) — Hannibal Barca vs Varro & Paullus',
    mechanismOfCounter:
      'La Mã gom 86.000 quân thành khối siêu dày định đâm thủng trung tâm Carthage; Hannibal biến trung tâm thành chiếc võng đàn hồi lùi dần hút cả khối đặc La Mã vào túi rồi dùng trọng binh Libya và kỵ binh khóa chặt 4 mặt không cho lính La Mã kịp vung kiếm.',
    warId: 'second-punic-war',
  },
  {
    id: 'cnt-nhi-long-vs-truong-xa',
    dominantFormationName: 'Trận Nhất Tự Trường Xà Đầu Đuôi Ứng Cứu',
    dominantId: 'nhat-tu-truong-xa-tran',
    counterFormationName: 'Trận Nhị Long Xuất Thủy (Hai Mũi Song Song Cắt Khớp)',
    counterId: 'nhi-long-xuat-thuy-tran',
    historicalShowdown: 'Phép Phá Trận Cổ Điển Trong Võ Kinh Thất Thư & Lý Vệ Công Vấn Đối',
    mechanismOfCounter:
      'Trường Xà chỉ phát huy phản xạ quấn vây khi kẻ địch đánh vào 1 điểm (đầu, đuôi hoặc bụng); khi dùng Hai Cột Rồng song song đóng đinh cắt đứt cùng lúc cả Khúc Cổ lẫn Khúc Eo làm con rắn đứt thành 3 đoạn rời nhau, phản xạ ứng cứu đầu – đuôi bị tê liệt hoàn toàn.',
    warId: 'wu-yue-spring-autumn',
  },
  {
    id: 'cnt-khuoc-nguyet-vs-northern-cavalry',
    dominantFormationName: 'Biển Thiết Kỵ Thảo Nguyên Bao Vây Trên Bờ Sông',
    counterFormationName: 'Khước Nguyệt Trận (Cung Chiến Xa Dựa Sông + Nỏ Chiến Hạm)',
    counterId: 'khuoc-nguyet-tran-luu-du',
    historicalShowdown: 'Trận Bờ Bắc Hoàng Hà (417 SCN) — 2.700 quân Lưu Dụ vs 30.000 Thiết kỵ Bắc Ngụy',
    mechanismOfCounter:
      'Kỵ binh mạnh nhờ bọc hậu và tạt sườn; Khước Nguyệt Trận cắm hai đầu sừng xuống mép sông lớn khiến kỵ binh mất đường bọc hậu, hễ xông vào hai sườn thì hứng lao nỏ khổng lồ bắn từ chiến thuyền trên mặt sông, hễ húc chính diện thì đụng xe chiến và búa đóng trường thương 4 mét.',
    warId: 'battle-of-fei-river-383',
  },
  {
    id: 'cnt-bach-dang-vs-imperial-armada',
    dominantFormationName: 'Đại Hạm Đội Chiến Thuyền Lớn Viễn Chinh (Nam Hán / Nguyên Mông)',
    counterFormationName: 'Trận Đồ Cọc Ngầm Thủy Triều + Thuyền Nhẹ Nhử Mồi + Bè Lửa',
    counterId: 'bach-dang-tidal-stakes-trap',
    historicalShowdown: 'Đại chiến Sông Bạch Đằng (938 & 09/04/1288) — Ngô Quyền & Trần Hưng Đạo',
    mechanismOfCounter:
      'Tàu chiến lớn có mớn nước sâu và xoay trở nặng nề khi nước rút; lợi dụng chênh lệch thủy triều 3,5 mét che bãi cọc lúc nước dâng rồi phản kích đúng giờ nước ròng biến chính trọng lượng khổng lồ của chiến hạm địch thành lực tự đâm thủng đáy trên cọc lim bịt sắt.',
    warId: 'dai-viet-mongol-wars',
  },
  {
    id: 'cnt-chi-lang-vs-fortress-relief',
    dominantFormationName: 'Thế Kẹp "Thành Lớn Cố Thủ Trong – Đại Viện Binh Đánh Ngoài"',
    counterFormationName: 'Thế Trận "Vây Thành Diệt Viện" & Túi Phục Kích Hẻm Núi + Tâm Công',
    counterId: 'chi-lang-xuong-giang-ambush-siege',
    historicalShowdown: 'Chiến dịch Chi Lăng – Xương Giang (10–11/1427) — Lê Lợi & Nguyễn Trãi',
    mechanismOfCounter:
      'Tuyệt đối không mắc sai lầm đem chủ lực húc vào bức tường Đông Quan kiên cố; dùng vòng vây nhẹ giữ chân thành Đông Quan làm mồi nhử, hạ trước các thành trạm trung chuyển rồi tập trung 100% tinh binh phục kích chém tướng diệt viện tại hẻm núi Chi Lăng, khiến quân giữ thành tự khắc đầu hàng.',
    warId: 'lam-son-uprising',
  },
  {
    id: 'cnt-uyen-uong-vs-samurai-katana',
    dominantFormationName: 'Đội Đột Kích Kiếm Khách Samurai / Oa Khấu Cận Chiến Cá Nhân',
    counterFormationName: 'Trận Uyên Ương 12 Người Hiệp Đồng Khiên – Tre Gai Lang Tiễn – Trường Thương',
    counterId: 'uyen-uong-tran-thich-ke-quang',
    historicalShowdown: 'Chiến dịch Thai Châu (1561) — Thích Gia Quân của Thích Kế Quang',
    mechanismOfCounter:
      'Vô hiệu hóa hoàn toàn kỹ nghệ đấu kiếm cá nhân siêu đẳng bằng tán tre nhiều cành gai sắt Lang Tiễn khóa cứng lưỡi kiếm Katana ở cự ly 3,5 m để 4 cây trường thương phía sau đâm xuyên an toàn mà đối phương không thể tiếp cận thân người lính.',
    warId: 'imjin-war',
  },
  {
    id: 'cnt-linear-artillery-vs-tercio-square',
    dominantFormationName: 'Khối Pháo Đài Vuông Dày Giáo – Súng Tercio / Ô Vuông Đặc',
    dominantId: 'pike-and-shot-tercio-square',
    counterFormationName: 'Lữ Đoàn Tuyến Mỏng Bắn Đồng Loạt + Pháo Dã Chiến Cơ Động Đi Cùng',
    historicalShowdown: 'Trận Breitenfeld (1631) & Rocroi (1643) — Gustavus Adolphus & Hoàng thân Condé',
    mechanismOfCounter:
      'Khối vuông Tercio sâu 30–50 hàng bất bại trước kỵ binh nhưng lại là bia thịt khổng lồ cho đại bác: khi Gustavus Adolphus kéo pháo trung đoàn nhẹ áp sát bắn đạn chùm xuyên táo cả chục hàng người cùng tuyến súng kíp mỏng trải rộng bao vây hỏa lực, Tercio buộc phải tản mỏng và mất ưu thế khối đặc.',
    warId: 'thirty-years-war',
  },
  {
    id: 'cnt-wet-shield-elephants-vs-firearm-redoubt',
    dominantFormationName: 'Hệ Thống Đồn Lũy Đại Bác – Hỏa Mai – Địa Lôi Cố Định (Ngọc Hồi)',
    counterFormationName: 'Tường Ván Ghép Rơm Ướt Di Động + Tượng Binh Hỏa Hổ + Vu Hồi Đêm Đống Đa',
    counterId: 'ngoc-hoi-dong-da-wet-shield-elephants',
    historicalShowdown: 'Chiến thắng Ngọc Hồi – Đống Đa (Mùng 5 Tết Kỷ Dậu 1789) — Hoàng đế Quang Trung',
    mechanismOfCounter:
      'Dùng 20 bức tường ván gỗ lớn quấn rơm thấm nước bùn tiến sau hai cánh 100 voi chiến để hấp thụ đạn chì súng kíp và dập khói lửa cho quân Hỏa Hổ áp sát đốt đồn, kết hợp mũi vu hồi sâu đánh sập sở chỉ huy hậu phương ngay trước bình minh.',
    warId: 'tay-son-qing-war',
  },
  {
    id: 'cnt-encircling-trenches-vs-hedgehog-airhead',
    dominantFormationName: 'Tập Đoàn Cứ Điểm "Con Nhím" Thiết Giáp – Pháo Binh – Cầu Hàng Không',
    counterFormationName: 'Pháo Giấu Hầm Sườn Núi + 200 Km Giao Thông Hào Vây Lấn Cắt Sân Bay',
    counterId: 'dien-bien-phu-encircling-trenches',
    historicalShowdown: 'Chiến dịch Điện Biên Phủ (13/03 – 07/05/1954) — Đại tướng Võ Nguyên Giáp',
    mechanismOfCounter:
      'Chuyển từ đánh nhanh trên mặt đất trống sang đào mạng lưới hào ngầm tiến sát hàng rào kẽm gai 15 m làm vô hiệu hóa xe tăng – pháo binh – máy bay địch, đồng thời dùng lưới cao xạ và hào cắt ngang đường băng làm nghẹt thở hoàn toàn nguồn tiếp tế đường không của cứ điểm.',
    warId: 'first-indochina-dien-bien-phu',
  },
  {
    id: 'cnt-drone-swarm-vs-massed-mechanized-columns',
    dominantFormationName: 'Đoàn Quân Thiết Giáp – Cơ Giới Tập Trung Đội Hình Dày Truyền Thống',
    dominantId: 'blitzkrieg-keil-und-kessel',
    counterFormationName: 'Thế Trận Phân Tán Bầy Đàn UAV FPV/Cáp Quang + Cảm Biến Vệ Tinh & Lưới Sát Thương AI',
    counterId: 'drone-swarm-multidomain-killweb-2026',
    historicalShowdown: 'Thực tiễn Chiến trường Hiện đại Giai đoạn 2022 – 12/2026',
    mechanismOfCounter:
      'Dưới bầu trời cảm biến nhiệt vệ tinh – UAV trinh sát 24/24, mọi mũi nêm tập trung hàng chục xe tăng theo kiểu Blitzkrieg thế kỷ 20 đều bị phát hiện từ cách chiến tuyến 20 km và bị bầy đàn UAV FPV cáp quang giá rẻ cùng pháo dẫn đường tiêu diệt trước khi kịp chạm tuyến đầu — buộc lục quân hiện đại phải phân tán nhỏ và trang bị EW/Laser phòng không tầm gần.',
    warId: 'russia-ukraine-war',
  },
];

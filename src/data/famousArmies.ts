import { EraId } from '../types/history';
import { EXTRA_FAMOUS_ARMIES } from './extraFamousArmies';

export type ArmyBranchCategory =
  | 'heavy-infantry'
  | 'cavalry-chariot'
  | 'ranged-firepower'
  | 'naval-amphibious'
  | 'combined-modern'
  | 'special-elite';

export interface ArmyCombatRatings {
  mobility: number; // Cơ động & Tốc độ (0-100)
  firepower: number; // Hỏa lực & Đột kích (0-100)
  defense: number; // Phòng ngự & Giáp trụ (0-100)
  discipline: number; // Kỷ luật & Huấn luyện (0-100)
  logistics: number; // Tổ chức & Hậu cần (0-100)
}

export interface FamousArmyRecord {
  id: string;
  shortName?: string;
  name: string;
  originalName: string;
  mottoOrNickname: string;
  polityName: string;
  flagCode: string;
  eraId: EraId;
  category: ArmyBranchCategory;
  activePeriod: string;
  startYear: number;
  endYear: number;
  peakStrength: string;
  unitStructure: string;
  recruitmentAndTraining: string;
  signatureWeapons: string[];
  tacticalDoctrine: string;
  combatRatings: ArmyCombatRatings;
  greatestVictories: string[];
  achillesHeelOrDecline: string;
  historicalLegacy: string;
  imageUrl: string;
  imageCaption: string;
  imageSource: string;
  relatedWarIds: string[];
  relatedCommanderIds: string[];
}

export const ARMY_CATEGORY_META: Record<
  ArmyBranchCategory,
  { label: string; shortLabel: string; badgeClass: string; hex: string }
> = {
  'heavy-infantry': {
    label: 'Bộ binh Nặng & Đội hình',
    shortLabel: 'Bộ binh Nặng',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
    hex: '#f59e0b',
  },
  'cavalry-chariot': {
    label: 'Kỵ binh & Chiến xa Đột kích',
    shortLabel: 'Kỵ binh & Chiến xa',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/40',
    hex: '#f43f5e',
  },
  'ranged-firepower': {
    label: 'Cung nỏ, Súng hỏa mai & Pháo binh',
    shortLabel: 'Cung nỏ & Hỏa lực',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-400/40',
    hex: '#a855f7',
  },
  'naval-amphibious': {
    label: 'Hải quân & Đổ bộ Thủy chiến',
    shortLabel: 'Hải quân & Thủy chiến',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/40',
    hex: '#38bdf8',
  },
  'combined-modern': {
    label: 'Quân đội Hiệp đồng Binh chủng',
    shortLabel: 'Hiệp đồng Binh chủng',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
    hex: '#10b981',
  },
  'special-elite': {
    label: 'Cấm vệ Tinh nhuệ & Đặc nhiệm / Không người lái',
    shortLabel: 'Cấm vệ, Đặc nhiệm & UAV',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40',
    hex: '#06b6d4',
  },
};

const BASE_FAMOUS_ARMIES: FamousArmyRecord[] = [
  {
    id: 'egyptian-chariot-corps',
    shortName: 'Quân Đoàn Chiến Xa Tân Ai Cập',
    name: 'Quân Đoàn Chiến Xa Maryannu Tân Vương Quốc Ai Cập',
    originalName: 'New Kingdom Egyptian Maryannu Chariot Corps',
    mottoOrNickname: '"Đôi Cánh Của Thần Chiến Tranh Montu"',
    polityName: 'Tân Vương quốc Ai Cập (Vương triều 18 – 20)',
    flagCode: 'ancient-egypt',
    eraId: 'bronze-river',
    category: 'cavalry-chariot',
    activePeriod: '~1550 – 1077 TCN',
    startYear: -1550,
    endYear: -1077,
    peakStrength: '2.500 – 4.000 chiến xa hai ngựa nhẹ & ~80.000 bộ binh hộ tống',
    unitStructure:
      'Tổ 2 người/chiến xa (1 xa thủ điều ngựa Seneny + 1 cung thủ quý tộc Maryannu) → Đội 10 xe → Đại đội 50 xe → Sư đoàn mang tên 4 vị thần lớn (Amun, Ra, Ptah, Set – mỗi sư đoàn 5.000 quân & ~500 xe).',
    recruitmentAndTraining:
      'Tuyển chọn từ tầng lớp quý tộc trẻ Maryannu, huấn luyện bắn cung kép trong lúc cỗ xe gỗ tần bì chỉ nặng 34 kg lao ở tốc độ 38 km/h trên địa hình sa mạc sỏi đá.',
    signatureWeapons: [
      'Chiến xa gỗ uốn nhẹ bánh 6 nan bọc da (chỉ nặng ~34 kg, cơ động vượt trội xe 3 người nặng nề của Hittite)',
      'Cung kép sừng – gân tầm bắn hiệu quả 180–220 m kèm bao 60 mũi tên đồng',
      'Kiếm cong đồng Khopesh chém móc khiên & giáp vảy đồng bảo hộ ngực',
    ],
    tacticalDoctrine:
      'Khác với chiến xa đâm húc trực diện của Hittite, chiến xa Ai Cập đóng vai trò "bệ phóng tên di động tốc độ cao": quần đảo hình vòng cung rỉa máu làm tan rã đội hình đối phương từ xa rồi đồng loạt truy kích.',
    combatRatings: {
      mobility: 92,
      firepower: 85,
      defense: 66,
      discipline: 84,
      logistics: 86,
    },
    greatestVictories: [
      'Trận Megiddo (1457 TCN): Thutmose III dẫn đầu đoàn chiến xa xuyên hẻm núi Aruna thu 924 chiến xa Canaan.',
      'Đại chiến Kadesh (1274 TCN): Ramesses II chỉ huy 6 đợt phản kích chiến xa phá vòng vây 2.500 chiến xa Hittite.',
    ],
    achillesHeelOrDecline:
      'Phụ thuộc địa hình bằng phẳng và nguồn gỗ – ngựa nhập khẩu; suy yếu khi Sụp đổ Cuối Thời Đồ Đồng cắt đứt chuỗi cung ứng thiếc và xuất hiện bộ binh cầm lao sắt cơ động.',
    historicalLegacy:
      'Binh chủng cơ giới hóa sơ khai đầu tiên của nhân loại, đặt nền móng cho học thuyết tác chiến cơ động kết hợp hỏa lực tầm xa.',
    imageUrl: '/images/armies/egyptian-chariot-corps.jpg',
    imageCaption:
      'Minh họa khảo cổ quân đoàn chiến xa nhẹ hai ngựa và bộ binh Tân Vương quốc Ai Cập thời các Pharaoh chinh phạt Levant.',
    imageSource: 'British Museum / Historical Egyptology Archive (Wikimedia Commons)',
    relatedWarIds: ['battle-of-megiddo', 'egyptian-hittite-kadesh'],
    relatedCommanderIds: ['thutmose-iii', 'ramesses-ii'],
  },
  {
    id: 'neo-assyrian-iron-army',
    shortName: 'Đại Quân Thiết Khí & Công Thành Tân Assyria',
    name: 'Đại Quân Thiết Khí & Công Thành Đế Quốc Tân Assyria',
    originalName: 'Neo-Assyrian Standing Iron Army (Kiṣir Šarrūti)',
    mottoOrNickname: '"Cỗ Máy Chiến Tranh Sắt Đầu Tiên Của Thế Giới Cổ Đại"',
    polityName: 'Đế quốc Tân Assyria (Lưỡng Hà)',
    flagCode: 'canaan',
    eraId: 'bronze-river',
    category: 'combined-modern',
    activePeriod: '911 – 609 TCN',
    startYear: -911,
    endYear: -609,
    peakStrength: '150.000 – 300.000 quân thường trực & quân chư hầu huy động',
    unitStructure:
      'Quân đoàn Hoàng gia thường trực (Kiṣir Šarrūti) cải tổ dưới thời Tiglath-Pileser III: Ngũ (5) → Thập (10) → Đại đội Kiṣru (50–100) → Trung đoàn (1.000), phối hợp 5 binh chủng: trọng bộ binh, cung thủ có người đỡ khiên cao, kỵ binh sơ khai, chiến xa 4 ngựa và công binh phá thành.',
    recruitmentAndTraining:
      'Quân đội thường trực chuyên nghiệp đầu tiên trong lịch sử (không giải ngũ mùa gặt), được cấp phát vũ khí sắt đồng bộ từ kho vũ khí hoàng gia Ekallu tại Nineveh.',
    signatureWeapons: [
      'Tháp công thành 6 bánh bọc da ướt chống lửa gắn đầu đục thành sắt khổng lồ',
      'Vũ khí sắt rèn hàng loạt (kiếm thẳng, mũ chóp nhọn sắt, giáp vảy sắt)',
      'Đội công binh đào hầm sập móng tường thành & bắc cầu phao da dê bơm hơi vượt sông Tigris – Euphrates',
    ],
    tacticalDoctrine:
      'Kết hợp hoàn hảo công thành chiến khoa học, mạng lưới trạm ngựa tình báo hoàng gia (Kalliu), kho lương tiền phương và đòn tâm lý chiến làm tê liệt ý chí kháng cự của các thành bang Cận Đông.',
    combatRatings: {
      mobility: 78,
      firepower: 88,
      defense: 85,
      discipline: 89,
      logistics: 93,
    },
    greatestVictories: [
      'Chinh phục trọn vẹn Lưỡng Hà, Syria, Vương quốc Israel phương Bắc, Phênixia và tiến vào cả kinh đô Thebes của Ai Cập (671–663 TCN).',
      'Công phá thành lũy kiên cố Lachish (701 TCN) bằng đê đất nhân tạo khổng lồ còn tồn tại tới ngày nay.',
    ],
    achillesHeelOrDecline:
      'Chính sách cai trị hà khắc và cưỡng bức di dân quy mô lớn tạo ra thù hận khắp đế chế, dẫn tới liên minh Babylon – Media tổng nổi dậy san phẳng Nineveh năm 612 TCN.',
    historicalLegacy:
      'Khai sinh mô hình quân đội chính quy thường trực, binh chủng công binh chuyên trách và nghệ thuật công thành chuẩn mực cho Ba Tư, Macedonia và La Mã kế thừa.',
    imageUrl: '/images/armies/neo-assyrian-iron-army.jpg',
    imageCaption:
      'Phù điêu đá cung điện Nineveh trưng bày tại Bảo tàng Anh khắc họa binh sĩ và cỗ máy chiến tranh sắt của Đế quốc Tân Assyria.',
    imageSource: 'British Museum Ashurbanipal Relief Collection (Wikimedia Commons)',
    relatedWarIds: ['battle-of-megiddo'],
    relatedCommanderIds: [],
  },
  {
    id: 'spartan-hoplites',
    shortName: 'Chiến Binh Trọng Bộ Binh Hoplite Sparta',
    name: 'Chiến Binh Trọng Bộ Binh Hoplite Thành Bang Sparta',
    originalName: 'Spartan Spartiates (Homoioi & Agoge Phalanx)',
    mottoOrNickname: '"Hãy trở về cùng chiếc khiên, hoặc nằm trên chiếc khiên!" (Ἢ τὰν ἢ ἐπὶ τᾶς)',
    polityName: 'Thành bang Sparta (Lacedaemon – Hy Lạp)',
    flagCode: 'sparta',
    eraId: 'classical',
    category: 'heavy-infantry',
    activePeriod: '~650 – 371 TCN',
    startYear: -650,
    endYear: -371,
    peakStrength: '8.000–9.000 công dân chiến binh Spartiate toàn thời gian (cùng ~25.000 quân Perioikoi & đồng minh Peloponnesus)',
    unitStructure:
      'Enomotia (36 chiến binh xếp 3 cột × 12 hàng) → Pentekostys (144) → Lochos (576) → Mora (1.152 quân do một Polemarch chỉ huy).',
    recruitmentAndTraining:
      'Hệ thống giáo dục quân sự khắc nghiệt nhất cổ đại (Agoge): tách bé trai khỏi gia đình từ năm 7 tuổi, rèn luyện chịu đói rét, võ thuật Pankration, kỷ luật tuyệt đối đến năm 20 tuổi và sống tại doanh trại chung (Syssitia) tới năm 60 tuổi.',
    signatureWeapons: [
      'Khiên tròn lớn Aspis (Hoplon) đường kính 90 cm bọc đồng khắc chữ Lambda (Λ – Lacedaemon) che từ cằm tới gối',
      'Giáo đâm gỗ tần bì Dory dài 2,5 m có chóp đồng hai đầu (đầu sau Sauroter cắm đất chống kỵ binh)',
      'Đoản kiếm Xiphos cận chiến, mũ đồng Corinthian và áo choàng đỏ thẫm (che giấu vết máu trên chiến trường)',
    ],
    tacticalDoctrine:
      'Đội hình Phalanx khóa khiên kín kẽ tiến bước đều tăm tắp theo tiếng sáo Aulos (không chạy loạn hàng), có khả năng xoay đội hình, giả vờ rút lui rồi quay phắt 180 độ phản kích mà không một thành bang Hy Lạp nào khác làm được.',
    combatRatings: {
      mobility: 62,
      firepower: 76,
      defense: 96,
      discipline: 99,
      logistics: 68,
    },
    greatestVictories: [
      'Tử chiến hẻm núi Thermopylae (480 TCN): Vua Leonidas cùng 300 chiến binh Sparta cầm chân đại quân Ba Tư suốt 3 ngày đêm.',
      'Đại thắng Plataea (479 TCN) đánh tan lục quân Mardonius của Ba Tư & chiến thắng Chiến tranh Peloponnesus (404 TCN).',
    ],
    achillesHeelOrDecline:
      'Cơ chế công dân khép kín khiến số lượng Spartiate tụt từ 8.000 xuống dưới 1.000 người; bị đội hình chéo sâu 50 hàng của tướng Epaminondas (Thebes) đánh gãy tại trận Leuctra (371 TCN).',
    historicalLegacy:
      'Biểu tượng vĩnh cửu của tinh thần kỷ luật thép, lòng quả cảm hy sinh vì đồng đội và chuẩn mực bộ binh nặng phương Tây cổ đại.',
    imageUrl: '/images/armies/spartan-hoplites.jpg',
    imageCaption:
      'Kiệt tác của danh họa Jacques-Louis David tại Bảo tàng Louvre khắc họa Vua Leonidas và các chiến binh Sparta chuẩn bị tử chiến tại Thermopylae (480 TCN).',
    imageSource: 'Jacques-Louis David (Musée du Louvre, Paris) / Wikimedia Commons',
    relatedWarIds: ['greco-persian-wars', 'peloponnesian-war'],
    relatedCommanderIds: ['leonidas-i', 'lysander'],
  },
  {
    id: 'persian-immortals',
    shortName: 'Quân Đoàn Mười Nghìn Quân Bất Tử Ba Tư',
    name: 'Quân Đoàn Mười Vạn Tinh Binh & Một Vạn Quân Bất Tử Ba Tư',
    originalName: 'Achaemenid Ten Thousand Immortals (Anûšiya)',
    mottoOrNickname: '"Không bao giờ nhiều hơn 10.000, không bao giờ ít hơn 10.000"',
    polityName: 'Đế quốc Ba Tư Achaemenid',
    flagCode: 'achaemenid',
    eraId: 'classical',
    category: 'special-elite',
    activePeriod: '550 – 330 TCN',
    startYear: -550,
    endYear: -330,
    peakStrength: 'Đúng 10.000 cấm vệ quân thường trực (làm hạt nhân cho đại quân đế chế 150.000 – 300.000 quân)',
    unitStructure:
      'Tổ chức thập phân chuẩn mực: Dathabam (10) → Satabam (100) → Hazarabam (1.000, trong đó 1.000 người đầu tiên là Cấm vệ Táo Vàng Melophoroi bảo vệ trực tiếp Đại Vương) → Baivarabam (10.000 Quân Bất Tử).',
    recruitmentAndTraining:
      'Chỉ tuyển chọn từ giới quý tộc thuần chủng Ba Tư, Media và Elam; rèn luyện từ năm 5 tuổi ba nguyên tắc theo Herodotus ghi chép: "Cưỡi ngựa, bắn cung và luôn nói sự thật". Hễ một người ngã xuống hay ốm bệnh, lập tức có người dự bị thế chỗ ngay lập tức.',
    signatureWeapons: [
      'Áo giáp vảy cá kim loại mặc ẩn bên trong chiến bào thêu rực rỡ cùng khiên đan liễu gai Sparabara',
      'Giáo ngắn cán gắn đối trọng quả lựu bạc hoặc vàng (Melophoroi)',
      'Cung kép Ba Tư, đoản kiếm Acinaces & rìu mỏ chim Sagaris',
    ],
    tacticalDoctrine:
      'Kết hợp bức tường khiên – mưa tên áp chế tầm xa (Sparabara) trước khi tung kỵ binh nặng Ba Tư – Bactria bọc sườn, được hậu thuẫn bởi mạng lưới Con đường Hoàng gia (Royal Road) dài 2.700 km tiếp vận thần tốc.',
    combatRatings: {
      mobility: 82,
      firepower: 83,
      defense: 75,
      discipline: 90,
      logistics: 95,
    },
    greatestVictories: [
      'Chinh phục Babylon, Lydia, Ai Cập và mở rộng biên cương Đế quốc Achaemenid từ sông Ấn tới Hy Lạp dưới thời Cyrus Đại đế, Cambyses II & Darius I.',
      'Đột kích đường mòn núi Anopaea vòng ra sau lưng liên quân Hy Lạp tại Thermopylae (480 TCN).',
    ],
    achillesHeelOrDecline:
      'Khiên đan liễu và giáo ngắn bất lợi khi đối đầu cận chiến trực diện với khiên đồng Hoplite Hy Lạp và giáo dài 6 m Sarissa của Macedonia tại Issus & Gaugamela.',
    historicalLegacy:
      'Hình mẫu lực lượng Cấm vệ quân Hoàng gia tinh nhuệ đầu tiên trên thế giới, được Đế chế Sasanian và Đông La Mã tái lập nhiều thế kỷ sau.',
    imageUrl: '/images/armies/persian-immortals.jpg',
    imageCaption:
      'Phù điêu gạch tráng men nổi màu từ Cung điện Darius I tại Susa khắc họa các chiến binh Quân đoàn Bất Tử cầm giáo đối trọng quả lựu.',
    imageSource: 'Pergamon Museum Berlin / Susa Palace Frieze (Wikimedia Commons)',
    relatedWarIds: ['greco-persian-wars', 'alexander-conquests'],
    relatedCommanderIds: ['xerxes-i', 'darius-iii'],
  },
  {
    id: 'macedonian-phalanx-companions',
    shortName: 'Phương Trận Sarissa & Thiết Kỵ Macedonia',
    name: 'Phương Trận Giáo Dài Sarissa & Thiết Kỵ Chiến Hữu Macedonia',
    originalName: 'Macedonian Pezhetairoi Phalanx & Hetairoi Companion Cavalry',
    mottoOrNickname: '"Đe Thép Cầm Chân – Búa Tạ Nghiền Nát" (Học thuyết Búa & Đe)',
    polityName: 'Vương quốc Macedonia (Philip II & Alexander Đại đế)',
    flagCode: 'macedon',
    eraId: 'classical',
    category: 'heavy-infantry',
    activePeriod: '359 – 168 TCN',
    startYear: -359,
    endYear: -168,
    peakStrength: '40.000 – 50.000 quân viễn chinh tinh nhuệ (32.000 bộ binh Phalanx/Hypaspists + 7.000 kỵ binh Chiến hữu & Thessaly)',
    unitStructure:
      'Syntagma vuông 256 người (16 × 16 hàng) → Taxis (1.536 quân); sườn phải được khóa bởi Khiên binh Tinh nhuệ Hypaspists (3.000 quân) nối liền với Thiết kỵ Chiến hữu Hetairoi (1.800–2.500 kỵ sĩ xếp đội hình mũi nêm tam giác).',
    recruitmentAndTraining:
      'Do Vua Philip II cải cách toàn diện: huấn luyện hành quân 50 km/ngày mang đủ 30 ngày lương khô trên lưng (loại bỏ đoàn xe thồ chậm chạp), diễn tập hiệp đồng bộ – kỵ – công thành quanh năm.',
    signatureWeapons: [
      'Trường thương Sarissa bằng gỗ thù du dài 5,5 – 6,5 m (5 hàng đầu hạ ngang tạo bức tường chông nhọn không bộ binh nào chạm tới được)',
      'Trường mâu kỵ binh Xyston không cần bàn đạp yên ngựa của kỵ binh Hetairoi',
      'Máy bắn đá xoắn dây gân Torsion Catapult công phá mọi pháo đài đảo như Týros',
    ],
    tacticalDoctrine:
      'Đỉnh cao học thuyết "Búa và Đe" (Hammer and Anvil) cổ đại: Phương trận Sarissa đóng vai chiếc Đe khổng lồ ghim chặt toàn bộ tiền tuyến địch, trong khi Alexander trực tiếp dẫn mũi nêm Kỵ binh Chiến hữu lao như Búa tạ xuyên thủng điểm khớp nối đội hình đối phương.',
    combatRatings: {
      mobility: 89,
      firepower: 93,
      defense: 90,
      discipline: 95,
      logistics: 92,
    },
    greatestVictories: [
      'Trận Chaeronea (338 TCN): Đánh bại hoàn toàn liên quân Athens – Đội Thánh Quân Thebes.',
      'Chuỗi chiến dịch bất bại Granicus (334 TCN), Issus (333 TCN), Vây hãm Týros (332 TCN), Gaugamela (331 TCN) và Sông Hydaspes (326 TCN) trải dài 22.000 km từ Hy Lạp sang Ấn Độ.',
    ],
    achillesHeelOrDecline:
      'Phương trận Sarissa cực kỳ cứng nhắc trên địa hình đồi gồ ghề: tại trận Pydna (168 TCN), Quân đoàn La Mã nhử Phalanx Macedonia lên sườn đồi làm vỡ khe hở rồi dùng đoản kiếm luồn vào trong chém tan đội hình.',
    historicalLegacy:
      'Mẫu mực kinh điển nhất trong giáo trình mọi học viện quân sự thế giới về nghệ thuật hiệp đồng binh chủng (Combined Arms) giữa bộ binh nặng, bộ binh cơ động và kỵ binh đột kích.',
    imageUrl: '/images/armies/macedonian-phalanx-companions.png',
    imageCaption:
      'Sơ đồ phục dựng khối Phương trận Syntagma 16 × 16 hàng của Macedonia với 5 hàng giáo dài Sarissa 6 mét vươn ra phía trước.',
    imageSource: 'Ancient Warfare & Macedonian Military Archive (Wikimedia Commons)',
    relatedWarIds: ['alexander-conquests'],
    relatedCommanderIds: ['alexander-the-great', 'parmenion'],
  },
  {
    id: 'qin-tiger-wolf-army',
    shortName: 'Đại Quân "Hổ Lang Chi Sư" Nhà Tần',
    name: 'Đại Quân Nước Tần — "Hổ Lang Chi Sư" & Binh Đoàn Nỏ Chuẩn Hóa',
    originalName: 'Qin Dynasty Army (虎狼之師 — Terracotta Legions)',
    mottoOrNickname: '"Quân Tần nghe tiếng trống trận là mừng rỡ lao lên như hổ đói vồ mồi"',
    polityName: 'Nước Tần / Đế quốc Nhà Tần (Trung Hoa)',
    flagCode: 'qin-dynasty',
    eraId: 'classical',
    category: 'ranged-firepower',
    activePeriod: '356 – 207 TCN',
    startYear: -356,
    endYear: -207,
    peakStrength: '600.000 – 1.000.000 quân tổng động viên toàn quốc',
    unitStructure:
      'Chế độ Ngũ – Thập nghiêm ngặt (5 người 1 Ngũ, 10 người 1 Thập liên đới trách nhiệm sinh tử); tác chiến 3 thê đội: tiền phong cung nỏ thủ "Nhuệ Sĩ" không đội mũ giáp nhẹ bén → chủ lực trường mâu kích đồng dài 3–6 m → hai cánh chiến xa & kỵ binh bọc hậu.',
    recruitmentAndTraining:
      'Biến pháp Thương Ưởng bãi bỏ thế tập quý tộc, lập 20 bậc Tước Quân Công hoàn toàn dựa trên chiến tích thực tế trên chiến trường — biến mọi nông dân Tần thành cỗ máy khát khao lập công.',
    signatureWeapons: [
      'Nỏ đồng Tần có lẫy cò đúc chuẩn hóa lắp lẫn hàng loạt (sai số dưới 0,2 mm cách đây 2.200 năm!), tầm bắn xuyên giáp hơn 300 m',
      'Kiếm đồng mạ hợp chất oxit crom chống gỉ sét dài tới 94 cm & thương kích cán dài 6,3 m',
      'Giáp phiến đá – da sơn mài kết dây linh hoạt theo từng binh chủng (được khắc họa sống động qua 8.000 tượng Binh Mã Dũng)',
    ],
    tacticalDoctrine:
      'Áp đảo bằng mưa tên nỏ ba hàng bắn luân phiên dập tắt xung phong của địch, tiếp nối bởi rừng giáo dài và chiến tranh tiêu hao hậu cần quy mô hàng chục vạn quân nhờ kênh đào Trịnh Quốc Cừ & Linh Cừ.',
    combatRatings: {
      mobility: 80,
      firepower: 94,
      defense: 86,
      discipline: 97,
      logistics: 96,
    },
    greatestVictories: [
      'Đại chiến Trường Bình (260 TCN): Bạch Khởi hợp vây đánh sập 45 vạn quân chủ lực nước Triệu.',
      'Thống nhất Lục Quốc Sơn Đông chỉ trong 10 năm (230–221 TCN) dưới quyền Tần Thủy Hoàng, Vương Tiễn và Vương Bí; Bắc kích Hung Nô 30 vạn quân của Mông Điềm.',
    ],
    achillesHeelOrDecline:
      'Pháp luật quân dịch quá hà khắc sau khi thống nhất ("trễ hẹn hành quân do mưa lũ cũng xử trảm") kích nổ khởi nghĩa Trần Thắng – Ngô Quảng và bị kỵ binh quyết tử của Tây Sở Bá Vương Hạng Vũ đánh gãy tại Cự Lộc (207 TCN).',
    historicalLegacy:
      'Đi trước nhân loại gần hai thiên niên kỷ về công nghiệp sản xuất vũ khí tiêu chuẩn hóa lắp lẫn (Interchangeable Parts) và quản trị chất lượng khắc tên thợ đúc lên từng thanh kiếm.',
    imageUrl: '/images/armies/qin-tiger-wolf-army.jpg',
    imageCaption:
      'Đội hình 8.000 chiến binh đất nung Binh Mã Dũng kích thước thật tại Tây An tái hiện nguyên vẹn cơ cấu binh chủng của "Hổ Lang Chi Sư" nhà Tần.',
    imageSource: 'Bảo tàng Lăng Tần Thủy Hoàng, Thiểm Tây (UNESCO / Wikimedia Commons)',
    relatedWarIds: ['qin-unification-wars', 'chu-han-contention'],
    relatedCommanderIds: ['qin-shi-huang', 'bai-qi', 'wang-jian'],
  },
  {
    id: 'roman-legions',
    shortName: 'Quân Đoàn Lê Dương La Mã (SPQR)',
    name: 'Quân Đoàn Lê Dương La Mã (Legiones Romanae)',
    originalName: 'Roman Imperial & Marian Legions (SPQR)',
    mottoOrNickname: '"Senatus Populusque Romanus — Kỷ Luật, Xẻng Đào Hào Và Đoản Kiếm Gladius"',
    polityName: 'Cộng hòa & Đế quốc La Mã',
    flagCode: 'rome-spqr',
    eraId: 'classical',
    category: 'heavy-infantry',
    activePeriod: '~509 TCN – 476 SCN (Đỉnh cao Cải cách Marius 107 TCN – thế kỷ 3)',
    startYear: -509,
    endYear: 476,
    peakStrength: '28 – 33 Quân đoàn thường trực (~165.000 công dân Lê dương + ~220.000 quân Auxilia trợ chiến = ~385.000 quân bảo vệ đế chế)',
    unitStructure:
      'Contubernium (8 lính chung 1 lều) → Centuria (80 lính do Bách phu trưởng Centurion chỉ huy) → Cohort (480 lính; Cohort I tinh nhuệ gấp đôi 800 lính giữ Đại bàng vàng Aquila) → Quân đoàn Legio (10 Cohort = ~5.200–5.500 quân kèm đội kỵ binh & máy bắn đá Scorpio/Onager riêng).',
    recruitmentAndTraining:
      'Sau Cải cách Gaius Marius (107 TCN): quân đội nhà nghề phục vụ 25 năm, mỗi lính "Con la của Marius" tự vác 35–40 kg trang bị cùng cuốc xẻng, cọc gỗ, hành quân 32 km trong 5 giờ và dựng xong một doanh trại pháo đài có hào rào gỗ (Castra) mỗi chiều tối trước khi ngủ.',
    signatureWeapons: [
      'Lao phóng nặng Pilum mũi sắt mềm dài (khi cắm vào khiên địch sẽ cong gập khiến địch không rút ra được và buộc phải vứt bỏ khiên)',
      'Khiên cong chữ nhật Scutum (tạo đội hình Mai Rùa Testudo che kín từ mọi hướng tên bắn) & đoản kiếm hai lưỡi Gladius Hispaniensis đâm cận chiến',
      'Áo giáp dải thép xếp chồng Lorica Segmentata & nỏ bắn tên chuẩn xác Scorpio',
    ],
    tacticalDoctrine:
      'Ném hai loạt lao Pilum ở cự ly 15–25 m phá vỡ hàng khiên địch, rút đoản kiếm Gladius áp sát đâm nhanh sau vành khiên Scutum, kết hợp luân chuyển tuyến chiến đấu tươi sức liên tục giữa các Cohort bàn cờ.',
    combatRatings: {
      mobility: 78,
      firepower: 84,
      defense: 95,
      discipline: 98,
      logistics: 99,
    },
    greatestVictories: [
      'Đánh bại Hannibal tại Zama (202 TCN), phá vỡ Phalanx Macedonia tại Cynoscephalae & Pydna (168 TCN).',
      'Chiến thắng kỳ tích bao vây kép Alesia (52 TCN) và Pharsalus (48 TCN) của Quân đoàn X Equestris dưới quyền Julius Caesar; mở rộng 80.000 km đường đá quân sự khắp 3 châu lục.',
    ],
    achillesHeelOrDecline:
      'Dễ tổn thương trước kỵ cung thảo nguyên trên bình nguyên trống (trận Carrhae 53 TCN) hoặc phục kích rừng rậm đầm lầy (Rừng Teutoburg năm 9 SCN); suy thoái thế kỷ 4–5 khi phụ thuộc quá mức vào lính đánh thuê Foederati.',
    historicalLegacy:
      'Tổ chức quân sự có sức sống bền bỉ và hệ thống kỹ thuật – công binh – hậu cần hoàn thiện bậc nhất toàn bộ lịch sử cổ đại nhân loại.',
    imageUrl: '/images/armies/roman-legions.jpg',
    imageCaption:
      'Phù điêu chạm khắc trên Cột Chiến thắng Hoàng đế Trajan tại Rome tái hiện binh sĩ Lê dương La Mã khóa khiên Scutum thành đội hình Mai Rùa (Testudo).',
    imageSource: "Trajan's Column Relief, Rome / Wikimedia Commons",
    relatedWarIds: ['second-punic-war', 'gallic-wars', 'caesar-civil-war', 'teutoburg-forest'],
    relatedCommanderIds: ['julius-caesar', 'scipio-africanus'],
  },
  {
    id: 'han-expeditionary-cavalry',
    shortName: 'Thiết Kỵ Viễn Chinh Vũ Lâm Nhà Tây Hán',
    name: 'Thiết Kỵ Viễn Chinh Vũ Lâm & Kỳ Binh Nhà Tây Hán',
    originalName: 'Western Han Expeditionary & Feathered Forest Cavalry (羽林騎)',
    mottoOrNickname: '"Hung Nô vị diệt, hà dĩ gia vi!" (Hung Nô chưa diệt, lấy gì làm nhà!)',
    polityName: 'Đế quốc Nhà Tây Hán & Đông Hán',
    flagCode: 'western-han',
    eraId: 'classical',
    category: 'cavalry-chariot',
    activePeriod: '133 TCN – 89 SCN',
    startYear: -133,
    endYear: 89,
    peakStrength: '140.000 – 300.000 chiến mã hoàng gia (trong tổng lực lượng 600.000 bộ – kỵ – vận lương)',
    unitStructure:
      'Cấm quân Bắc Quân tinh nhuệ (Vũ Lâm Kỵ – Kỳ Môn Kỵ) làm hạt nhân xung kích, tổ chức thành các đạo Kỵ binh Độc lập 10.000 – 50.000 kỵ sĩ không cần xe lương nặng nề đi kèm ("lấy lương tại đất địch").',
    recruitmentAndTraining:
      'Hán Vũ Đế lập 36 trại giống ngựa khổng lồ ở Tây Bắc (nuôi hơn 40 vạn tuấn mã, nhập giống Thiên Mã Fergana Trung Á), tuyển con em lương gia lục quận Lũng Tây – Bắc Địa giỏi cưỡi ngựa bắn cung từ nhỏ.',
    signatureWeapons: [
      'Đao thép thẳng một lưỡi Hoàn Thủ Đao (Ring-pommel Dao) rèn bằng công nghệ thép Bách Luyện bền bỉ vượt trội kiếm đồng giòn',
      'Nỏ kỵ binh lên dây bằng lực đạp chân & kích chữ bộc đâm hất kỵ sĩ',
      'Yên ngựa gờ cao gỗ bọc da giúp kỵ sĩ giữ thăng bằng chém mạnh khi phi nước đại',
    ],
    tacticalDoctrine:
      'Chuyển hóa hoàn toàn từ phòng ngự Vạn Lý Trường Thành sang "chiến tranh chớp nhoáng tầm chiến lược trên sa mạc": Hoắc Khứ Bệnh dẫn 1–5 vạn tinh kỵ mang lương khô nhẹ thọc sâu 1.000 km xuyên sa mạc Gobi đánh úp thẳng vương đình Thiền Vu.',
    combatRatings: {
      mobility: 95,
      firepower: 88,
      defense: 78,
      discipline: 91,
      logistics: 89,
    },
    greatestVictories: [
      'Chiến dịch Hà Tây (121 TCN) & Đại chiến Mạc Bắc (119 TCN): Vệ Thanh và Hoắc Khứ Bệnh vượt sa mạc Gobi quét sạch vương đình Hung Nô, phong lễ núi Lang Cư Tư.',
      'Đại thắng núi Yên Nhiên (89 SCN): Đậu Hiến đánh tan Bắc Hung Nô, mở thông toàn tuyến Con đường Tơ lụa.',
    ],
    achillesHeelOrDecline:
      'Chi phí nuôi hàng chục vạn chiến mã và vận chuyển lương thảo vạn dặm tiêu hao cạn kiệt ngân khố quốc gia cuối thời Hán Vũ Đế.',
    historicalLegacy:
      'Lần đầu tiên chứng minh một đế chế nông nghiệp định cư có thể xây dựng lực lượng kỵ binh cơ động đánh bại các đế chế du mục ngay trên sân nhà thảo nguyên.',
    imageUrl: '/images/armies/han-expeditionary-cavalry.jpg',
    imageCaption:
      'Đội hình tượng kỵ binh và bộ binh thời Tây Hán khai quật tại Thiểm Tây phản ánh quy mô quân đoàn thiết kỵ thời Hán Vũ Đế.',
    imageSource: 'Bảo tàng Lịch sử Thiểm Tây / Dương Gia Loan Han Tomb (Wikimedia Commons)',
    relatedWarIds: ['han-xiongnu-war', 'chu-han-contention'],
    relatedCommanderIds: ['huo-qubing-han', 'wei-qing-han', 'han-xin'],
  },
  {
    id: 'byzantine-cataphracts-varangians',
    shortName: 'Thiết Kỵ Cataphract & Cấm Vệ Varangian',
    name: 'Thiết Kỵ Bọc Giáp Cataphract & Cấm Vệ Rìu Chiến Varangian Đông La Mã',
    originalName: 'Byzantine Kataphraktoi & Varangian Guard (Τάγμα τῶν Βαράγγων)',
    mottoOrNickname: '"Khiên Chắn Thép Suốt Nghìn Năm Của Thành Constantinople"',
    polityName: 'Đế quốc Đông La Mã (Byzantine)',
    flagCode: 'byzantine',
    eraId: 'medieval',
    category: 'cavalry-chariot',
    activePeriod: 'Thế kỷ 6 – 1453',
    startYear: 527,
    endYear: 1453,
    peakStrength: '120.000 – 250.000 quân các Quân khu Themata & ~6.000 Cấm vệ Varangian',
    unitStructure:
      'Hệ thống Quân khu phòng thủ địa phương (Themata) kết hợp Quân đoàn cơ động trung ương (Tagmata: Scholae, Excubitores) và Trung đoàn Cấm vệ Bắc Âu – Anglo-Saxon Varangian bảo vệ Hoàng đế.',
    recruitmentAndTraining:
      'Tác chiến dựa trên các bộ binh thư khoa học như Strategikon của Hoàng đế Maurice và Taktika của Leo VI: nghiên cứu tâm lý từng đối thủ (Ba Tư, Ả Rập, du mục, Frank) để áp dụng chiến thuật khắc chế riêng.',
    signatureWeapons: [
      'Thiết kỵ Cataphract (Klibanophoroi): cả người lẫn ngựa bọc giáp vảy thép kín mít, vừa bắn cung kép trên lưng ngựa vừa cầm trường thương Kontos & chùy sắt đâm xuyên tiền tuyến',
      'Vũ khí bí mật quốc gia "Lửa Hy Lạp" (Greek Fire) phun từ ống đồng Siphon trên chiến hạm Dromon, cháy bùng ngay cả trên mặt nước biển',
      'Đại rìu chiến hai tay Dane Axe dài 1,5 m của Cấm vệ quân Bắc Âu Varangian có thể bổ đôi giáp sắt hiệp sĩ',
    ],
    tacticalDoctrine:
      'Tránh tiêu hao vô ích, tận dụng tình báo, pháo đài ba lớp Theodosius và chiến tranh cơ động chiều sâu; khi xung trận, đội hình mũi nêm thiết kỵ Klibanophoroi có cung kỵ đi giữa làm nát đội hình địch trước khi Varangian kết liễu.',
    combatRatings: {
      mobility: 83,
      firepower: 89,
      defense: 94,
      discipline: 91,
      logistics: 90,
    },
    greatestVictories: [
      'Các chiến dịch tái chinh phục Ý & Bắc Phi của danh tướng Belisarius (thế kỷ 6) và đại thắng Nineveh (627) của Hoàng đế Heraclius.',
      'Đốt cháy hai đại hạm đội vây hãm Constantinople (674–678 & 717–718) bằng Lửa Hy Lạp và thời kỳ phục hưng quân sự của Hoàng đế Basil II.',
    ],
    achillesHeelOrDecline:
      'Suy kiệt sau thảm bại Manzikert (1071) và đặc biệt là vụ Thập tự chinh lần thứ 4 cướp phá Constantinople (1204), khiến đế chế không còn đủ tài lực chống lại đại bác khổng lồ Ottoman năm 1453.',
    historicalLegacy:
      'Bảo vệ sườn phía Đông châu Âu suốt hơn 1.000 năm sau khi Tây La Mã sụp đổ và lưu giữ kho tàng khoa học quân sự cổ đại cho thời Phục Hưng.',
    imageUrl: '/images/armies/byzantine-cataphracts-varangians.jpg',
    imageCaption:
      'Tranh màu Biên niên sử Madrid Skylitzes khắc họa các quân đoàn Thiết kỵ bọc giáp Đông La Mã dàn trận xung phong bằng trường thương trên chiến trường.',
    imageSource: 'Madrid Skylitzes Manuscript (Biblioteca Nacional de España / Wikimedia Commons)',
    relatedWarIds: ['byzantine-sasanian-war-602', 'early-muslim-conquests', 'fall-of-constantinople'],
    relatedCommanderIds: ['heraclius', 'constantine-xi'],
  },
  {
    id: 'viking-great-heathen-army',
    shortName: 'Chiến Binh Viking & Đại Quân Bắc Âu',
    name: 'Chiến Binh Viking, Berserker & Đại Quân Ngoại Giáo Bắc Âu',
    originalName: 'Norse Viking Raiders, Jomsvikings & Great Heathen Army',
    mottoOrNickname: '"Từ cơn thịnh nộ của người phương Bắc, xin Chúa cứu rỗi chúng con!"',
    polityName: 'Các Vương quốc & Liên minh Chiến binh Bắc Âu (Đan Mạch – Na Uy – Thụy Điển)',
    flagCode: 'norway-viking',
    eraId: 'medieval',
    category: 'naval-amphibious',
    activePeriod: '793 – 1066',
    startYear: 793,
    endYear: 1066,
    peakStrength: 'Đội thuyền 100 – 300 chiến thuyền rồng Longship (~5.000 – 18.000 chiến binh đổ bộ thần tốc)',
    unitStructure:
      'Đội thân binh Hird quanh các Jarl/Vua biển, tổ chức theo đơn vị thuyền Leidang (30–60 tay chèo kiêm chiến binh tinh nhuệ mỗi thuyền) và hội huynh đệ lính đánh thuê kỷ luật thép như Jomsvikings.',
    recruitmentAndTraining:
      'Văn hóa danh dự chiến binh Bắc Âu coi cái chết trên chiến trường với vũ khí trên tay là tấm vé bước vào cung điện Valhalla; mọi thủy thủ đồng thời là chiến binh cận chiến thiện nghệ.',
    signatureWeapons: [
      'Thuyền rồng Longship đóng ván chồng Clinker mớn nước cực nông chỉ ~1 mét: vừa vượt bão Bắc Đại Tây Dương tới tận Bắc Mỹ, vừa chèo ngược sâu hàng trăm km vào lòng sông Seine, Thames, Volga và khiêng qua đường bộ!',
      'Bức tường khiên tròn gỗ bọc sắt (Skjaldborg / Shieldwall) kết hợp rìu chiến cán dài Dane Axe móc kéo khiên đối phương',
      'Kiếm thép cacbon cao Ulfberht rèn vượt thời đại & mũ sắt bảo vệ sống mũi Gjermundbu',
    ],
    tacticalDoctrine:
      'Bậc thầy của chiến tranh đổ bộ bất ngờ (Amphibious Blitzkrieg): xuất hiện từ sương mù biển và cửa sông nhanh hơn mọi hệ thống báo động phong kiến, chiếm ngựa địa phương để cơ động trên bộ và lập tường khiên vững chắc khi quyết chiến.',
    combatRatings: {
      mobility: 95,
      firepower: 84,
      defense: 82,
      discipline: 81,
      logistics: 85,
    },
    greatestVictories: [
      'Đại Quân Ngoại Giáo (865–878) chinh phục các vương quốc Anglo-Saxon lập vùng Danelaw; Vây hãm Paris (885) và lập Công quốc Normandy (911 – tiền thân cuộc chinh phục Anh 1066).',
      'Thiết lập các tuyến thương mại – quân sự từ Kievan Rus tới Constantinople và vượt Đại Tây Dương đặt chân tới Vinland (Bắc Mỹ) khoảng năm 1000.',
    ],
    achillesHeelOrDecline:
      'Khi các vương quốc châu Âu xây dựng mạng lưới lâu đài đá, cầu chắn sông kiên cố, kỵ binh hiệp sĩ bọc giáp và đồng hóa người Bắc Âu vào Cơ đốc giáo, thời đại Viking khép lại sau trận Stamford Bridge (1066).',
    historicalLegacy:
      'Cách mạng hóa kỹ thuật đóng tàu hàng hải đại dương và khai sinh các nhà nước Normandy, Vương quốc Anh thời Norman, Sicily và Kievan Rus.',
    imageUrl: '/images/armies/viking-great-heathen-army.jpg',
    imageCaption:
      'Bản thảo cổ thế kỷ 11 khắc họa đoàn thuyền rồng chiến binh Viking đổ bộ công kích thành trấn ven biển Tây Âu.',
    imageSource: 'Bibliothèque Nationale de France (Saint-Aubin Manuscript / Wikimedia Commons)',
    relatedWarIds: ['norman-conquest'],
    relatedCommanderIds: ['william-the-conqueror', 'harald-hardrada-tostig'],
  },
  {
    id: 'yue-fei-beifu-elite-armies',
    shortName: 'Nhạc Gia Quân (Nam Tống) & Bắc Phủ Quân',
    name: 'Nhạc Gia Quân (Nam Tống) & Bắc Phủ Quân (Đông Tấn)',
    originalName: "Yue Fei's Yuejiajun (岳家軍) & Eastern Jin Beifu Army (北府軍)",
    mottoOrNickname: '"Đông có chết rét không dỡ nhà dân, đói có chết lả không cướp lương dân — Rung núi thì dễ, rung Nhạc Gia Quân thì khó!"',
    polityName: 'Nhà Đông Tấn & Vương triều Nam Tống (Trung Hoa)',
    flagCode: 'song-dynasty',
    eraId: 'medieval',
    category: 'heavy-infantry',
    activePeriod: '377 – 420 (Bắc Phủ Quân) & 1130 – 1141 (Nhạc Gia Quân)',
    startYear: 377,
    endYear: 1141,
    peakStrength: '~80.000 tinh binh Bắc Phủ Quân • ~100.000 chiến binh Nhạc Gia Quân (12 thống chế quân đoàn)',
    unitStructure:
      'Nhạc Gia Quân biên chế thành 12 Quân chuyên biệt (Bối Ngôi Quân kỵ – bộ xung kích tinh nhuệ nhất chỉ 8.000 người do Nhạc Vân thống lĩnh, cùng Tiền – Hậu – Tả – Hữu – Trung – Du Dịch – Đạp Bạch – Tuyển Phong – Thắng Tiệp – Phá Địch – Thủy Quân).',
    recruitmentAndTraining:
      'Tuyển mộ nghĩa dũng lưu dân phương Bắc dày dạn chinh chiến, áp dụng quân lệnh liêm chính tuyệt đối bảo vệ bách tính, đồng cam cộng khổ giữa chủ tướng và binh sĩ.',
    signatureWeapons: [
      'Đội trọng bộ binh Bối Ngôi Quân cầm Mã Trát Đao dài & Phủ lớn chuyên cúi thấp chém gãy chân ngựa liên hoàn Thiết Phù Đồ của Nữ Chân',
      'Nỏ siêu trọng Thần Tý Cung & Sàng Tử Nỗ bắn xa 400–500 bước xuyên giáp sắt kỵ binh Kim',
      'Hỏa khí thuốc súng sơ khai (Hỏa thương, Chấn Thiên Lôi) & chiến thuyền bánh xe đạp nước trên Trường Giang',
    ],
    tacticalDoctrine:
      'Phá giải huyền thoại bất khả chiến bại của trọng kỵ binh du mục trên đồng bằng bằng kỷ luật đội hình bộ binh chống kỵ kết hợp tinh kỵ Bối Ngôi Quân phản kích sườn đồi.',
    combatRatings: {
      mobility: 84,
      firepower: 88,
      defense: 92,
      discipline: 98,
      logistics: 86,
    },
    greatestVictories: [
      'Bắc Phủ Quân (Tạ Huyền – Lưu Lao Chi): 8 vạn quân đánh tan đại quân nam chinh của Tiền Tần Phù Kiên bên bờ sông Phì Thủy (383).',
      'Nhạc Gia Quân (Nhạc Phi): Đại thắng Yển Thành & Dĩnh Xương (1140), chém tan kỵ binh Thiết Phù Đồ – Quải Tử Mã của Hoàn Nuyên Ngột Thuật, tiến sát cố đô Khai Phong chỉ còn 45 dặm.',
    ],
    achillesHeelOrDecline:
      'Không thua trên chiến trường nhưng bị hủy hoại bởi sự nghi kỵ chính trị chốn triều đình ("Trọng văn khinh võ"): Tống Cao Tông và Tần Cối ban 12 đạo kim bài triệu hồi rồi sát hại Nhạc Phi tại Phong Ba Đình (1142).',
    historicalLegacy:
      'Đỉnh cao của đạo đức quân nhân Á Đông ("Tận trung báo quốc") và nghệ thuật dùng bộ binh kỷ luật đánh bại thiết kỵ bọc giáp.',
    imageUrl: '/images/armies/yue-fei-beifu-elite-armies.jpg',
    imageCaption:
      'Tranh cuộn lịch sử khắc họa đội hình trọng bộ binh, cung nỏ và tinh kỵ Bối Ngôi Quân của Nhạc Gia Quân dàn trận kháng Kim thời Nam Tống.',
    imageSource: 'Bảo tàng Quốc gia Trung Quốc / Song-Jin War Scroll Painting (Wikimedia Commons)',
    relatedWarIds: ['battle-of-fei-river-383', 'jin-song-wars-jingkang'],
    relatedCommanderIds: ['xie-xuan-jin', 'cmd-w2-nhac-phi'],
  },
  {
    id: 'crusader-knightly-orders',
    shortName: 'Hiệp Sĩ Quân Sự Templar – Hospitaller – Teutonic',
    name: 'Các Dòng Hiệp Sĩ Quân Sự Thập Tự Chinh (Templar – Hospitaller – Teutonic)',
    originalName: 'Military Monastic Orders: Knights Templar, Knights Hospitaller & Teutonic Knights',
    mottoOrNickname: '"Non Nobis, Domine — Những Tu Sĩ Khoác Giáp Thép Trên Lưng Chiến Mã"',
    polityName: 'Vương quốc Thập tự quân Jerusalem & Nhà nước Dòng Hiệp sĩ Teutonic',
    flagCode: 'jerusalem-crusader',
    eraId: 'medieval',
    category: 'cavalry-chariot',
    activePeriod: '1119 – 1525 (Hospitaller tồn tại tại Rhodes & Malta tới 1798)',
    startYear: 1119,
    endYear: 1525,
    peakStrength: '15.000 – 25.000 hiệp sĩ & quân thường trực, quản lý mạng lưới hơn 800 pháo đài – trang trại từ Anh, Pháp tới Syria & Baltic',
    unitStructure:
      'Thống lĩnh Tối cao (Grand Master) → Thống chế Chiến trường (Marshal) → Các Huynh đệ Hiệp sĩ quý tộc (Knight-Brothers áo trắng thập tự đỏ Templar / áo đen thập tự trắng Hospitaller) → Trung sĩ Kỵ binh & Cung nỏ thủ Turcopole bản địa.',
    recruitmentAndTraining:
      'Kết hợp lời thề khổ hạnh tu viện (nghèo khó, khiết tịnh, vâng phục tuyệt đối) với rèn luyện kỵ thuật suốt đời; theo Quân luật Templar, hiệp sĩ bị cấm rút lui trên chiến trường chừng nào lá cờ đen trắng Beauceant còn tung bay (trừ khi quân địch đông gấp 3 trở lên).',
    signatureWeapons: [
      'Chiến mã to khỏe Destrier bọc giáp cùng trường thương kỵ binh kẹp nách Couched Lance tạo xung lực đâm khủng khiếp',
      'Giáp lưới sắt Hauberk gia cố giáp tấm, kiếm trường kiếm chữ thập Longsword & chùy phá giáp',
      'Hệ thống pháo đài đá đồng tâm bất khả xâm phạm như Krak des Chevaliers (Syria), Marienburg (Ba Lan) & Pháo đài đảo Malta',
    ],
    tacticalDoctrine:
      'Đội quân thường trực chuyên nghiệp duy nhất của phe Thập tự quân tại Cận Đông: luôn đi tiền phong mở đường và bọc hậu cuối cùng, tung cú xung phong kỵ binh hạng nặng khép chặt hàng như một khối búa sắt đập nát tiền tuyến đối phương.',
    combatRatings: {
      mobility: 79,
      firepower: 91,
      defense: 94,
      discipline: 95,
      logistics: 91,
    },
    greatestVictories: [
      'Trận Montgisard (1177): Chỉ 500 hiệp sĩ Templar cùng Vua Baldwin IV đánh tan hơn 26.000 quân của Saladin.',
      'Trận Arsuf (1191) cùng Richard Tim Sư Tử và cuộc phòng thủ đảo Malta huyền thoại của Hiệp sĩ Hospitaller chặn đứng đại quân Ottoman (1565).',
    ],
    achillesHeelOrDecline:
      'Quân số tinh nhuệ ít ỏi, dễ bị kỵ cung Hồi giáo nhử tách khỏi bộ binh dưới nắng nóng sa mạc (thảm bại Hattin 1187); Dòng Templar bị Vua Pháp Philippe IV giải tán năm 1307 vì khối tài sản ngân hàng khổng lồ, còn Dòng Teutonic gục ngã tại Grunwald (1410).',
    historicalLegacy:
      'Sáng tạo hệ thống tín phiếu ngân hàng quốc tế đầu tiên của châu Âu, bệnh viện quân y dã chiến (Hospitaller) và kiến trúc thành lũy đồng tâm thời Trung đại.',
    imageUrl: '/images/armies/crusader-knightly-orders.jpg',
    imageCaption:
      'Hội họa lịch sử tại Cung điện Versailles khắc họa cú xung phong thiết kỵ của các Hiệp sĩ Thập tự quân trong đại thắng Montgisard (1177).',
    imageSource: 'Charles-Philippe Larivière (Château de Versailles / Wikimedia Commons)',
    relatedWarIds: ['the-crusades'],
    relatedCommanderIds: ['richard-the-lionheart', 'saladin'],
  },
  {
    id: 'mongol-keshig-tumens',
    shortName: 'Kỵ Cung Vạn Hộ Tumen & Khiếp Tiết Mông Cổ',
    name: 'Kỵ Cung Vạn Hộ Tumen & Khiếp Tiết Quân Đế Quốc Mông Cổ',
    originalName: 'Mongol Imperial Tumens & Keshig Guard (Хишигтэн)',
    mottoOrNickname: '"Cơn Bão Thảo Nguyên Dưới Bầu Trời Vĩnh Hằng Tengri"',
    polityName: 'Đế quốc Mông Cổ & Tứ Đại Hãn Quốc',
    flagCode: 'mongol-empire',
    eraId: 'medieval',
    category: 'cavalry-chariot',
    activePeriod: '1206 – 1368',
    startYear: 1206,
    endYear: 1368,
    peakStrength: '150.000 – 240.000 kỵ cung thảo nguyên & ~500.000 quân công binh – pháo binh đa sắc tộc',
    unitStructure:
      'Hệ thống thập phân phá bỏ ranh giới bộ lạc của Thành Cát Tư Hãn: Arban (10) → Jagun (100) → Mingghan (1.000) → Tumen (Vạn hộ 10.000 kỵ sĩ), đặt dưới Bộ Tổng tham mưu kiêm Cấm vệ 10.000 Khiếp Tiết Quân (Keshig – lò đào tạo các đại tướng như Tốc Bất Đài, Triết Biệt).',
    recruitmentAndTraining:
      'Thao trường săn bắn bao vây vĩ đại hằng năm (Nerge) kéo dài hàng tháng trên vòng vây hàng trăm km rèn luyện điều phối các vạn hộ cách xa nhau mà không để sổng một con thú nào.',
    signatureWeapons: [
      'Cung kép Mông Cổ (gỗ bạch dương – sừng trâu – gân thú) lực kéo tới 130–160 pound, tầm bắn xa hơn 350 m kèm mũi tên huýt sáo truyền lệnh trong khói bụi',
      'Mỗi kỵ sĩ mang theo 3–5 ngựa thảo nguyên dẻo dai thay phiên liên tục, hành quân 100–130 km/ngày ngay giữa mùa đông tuyết giá',
      'Áo lót lụa tơ tằm dai (giúp rút mũi tên cắm vào thịt mà không rách vết thương) cùng máy bắn đá đối trọng Hồi Hồi Pháo & thuốc súng công thành',
    ],
    tacticalDoctrine:
      'Tiền thân trực tiếp của học thuyết chiến tranh cơ giới hóa hiện đại: trinh sát chiến lược từ trước hàng năm, chia nhiều đạo kỵ binh tiến theo các trục cách nhau hàng trăm km rồi hội quân chính xác từng ngày, giả vờ thua bỏ chạy suốt nhiều ngày đêm (Mangudai) kéo giãn quân địch rồi khép gọng kìm tiêu diệt toàn bộ.',
    combatRatings: {
      mobility: 100,
      firepower: 95,
      defense: 80,
      discipline: 96,
      logistics: 97,
    },
    greatestVictories: [
      'Chinh phục Tây Hạ, Đại Kim, Đế chế Khwarazm, Baghdad Abbasid, Nam Tống, các Công quốc Rus và đánh bại hiệp sĩ Ba Lan – Hungary tại Legnica & Mohi (1241), dựng đế chế liền dải 24 triệu km² lớn nhất lịch sử.',
    ],
    achillesHeelOrDecline:
      'Khí hậu nhiệt đới ẩm làm bong keo sừng cung kép, rừng rậm sông ngòi chằng chịt và chiến lược "vườn không nhà trống" – thủy chiến cọc ngầm của quân dân Đại Việt nhà Trần (3 lần thất bại năm 1258, 1285, 1288) cùng trận Ain Jalut (1260).',
    historicalLegacy:
      'Được các nhà lý luận quân sự thế kỷ 20 (Liddell Hart, Tukhachevsky, Patton) nghiên cứu trực tiếp để xây dựng học thuyết Tác chiến Chiều sâu và Blitzkrieg xe tăng.',
    imageUrl: '/images/armies/mongol-keshig-tumens.jpg',
    imageCaption:
      'Tranh bản thảo Ba Tư thế kỷ 14 (Diez Albums) mô tả kỵ cung Mông Cổ xoay người bắn cung kép chuẩn xác ở tốc độ phi nước đại (Parthian Shot).',
    imageSource: 'Staatsbibliothek zu Berlin (Diez Albums / Wikimedia Commons)',
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
    relatedCommanderIds: ['genghis-khan', 'subutai', 'kublai-khan'],
  },
  {
    id: 'tran-dynasty-sat-that-army',
    shortName: 'Quân Đội Nhà Trần & Cấm Quân "Sát Thát"',
    name: 'Quân Đội Nhà Trần & Cấm Quân "Sát Thát" Đại Việt',
    originalName: 'Đại Việt Trần Dynasty Royal Army (Thánh Dực – Thiết Đột – Thủy Quân)',
    mottoOrNickname: '"Sát Thát! — Binh Quý Hồ Tinh, Bất Quý Hồ Đa"',
    polityName: 'Quốc gia Đại Việt (Vương triều Nhà Trần)',
    flagCode: 'dai-viet-tran',
    eraId: 'medieval',
    category: 'naval-amphibious',
    activePeriod: '1225 – 1400',
    startYear: 1225,
    endYear: 1400,
    peakStrength: '~200.000 quân thường trực, quân các lộ & hương binh vương hầu tổng động viên (Hội nghị Bình Than – Diên Hồng)',
    unitStructure:
      'Cấm quân tinh nhuệ bảo vệ kinh thành Thăng Long & Hành cung Thiên Trường (Thánh Dực Quân, Thần Sách Quân, Cung Vũ Thủy, Thiết Đột Quân...) + Lộ quân các địa phương + Gia đồng hương binh thiện chiến của các Vương hầu (như Yết Kiêu, Dã Tượng, đội quân đánh hổ của Trần Quốc Toản) + Thủy quân chiến thuyền Mông Đồng.',
    recruitmentAndTraining:
      'Quốc sách kiệt xuất "Ngụ binh ư nông" (gửi lính ở nhà nông: thời bình chia phiên cày ruộng không tốn lương kho, thời chiến toàn dân hóa trăm vạn tinh binh); học tập "Binh thư yếu lược" và khích lệ bởi "Hịch tướng sĩ" của Quốc công Tiết chế Trần Hưng Đạo, trăm vạn quân sĩ tự thích hai chữ "SÁT THÁT" lên cánh tay.',
    signatureWeapons: [
      'Hệ thống Thủy quân chiến thuyền nhẹ cơ động cao trên mạng lưới sông Hồng – Thái Bình – Bạch Đằng kết hợp trận địa cọc gỗ lim bịt sắt lợi dụng thủy triều',
      'Đội đặc nhiệm bơi lặn ngầm đục thuyền giặc (Yết Kiêu), cung nỏ tẩm độc, câu liêm móc ngựa & trường thương',
      'Thế trận chiến tranh nhân dân "Thanh dã" (Vườn không nhà trống) triệt hạ hoàn toàn dạ dày đoàn thuyền lương Trương Văn Hổ tại Vân Đồn',
    ],
    tacticalDoctrine:
      '"Lấy đoản binh chế trường trận, lấy nhàn đợi mệt, lấy yếu chống mạnh": chủ động rút lui chiến lược bảo toàn chủ lực khi kỵ binh Nguyên Mông đang hăng, đánh đứt hoàn toàn hậu cần thủy – bộ, chờ địch đói bệnh rệu rã giữa mùa hè nhiệt đới mới tổng phản công sấm sét tại Chương Dương – Hàm Tử – Tây Kết – Bạch Đằng.',
    combatRatings: {
      mobility: 93,
      firepower: 85,
      defense: 92,
      discipline: 97,
      logistics: 96,
    },
    greatestVictories: [
      'Ba lần đánh bại hoàn toàn Đế quốc Mông Cổ – Đại Nguyên hùng mạnh nhất thế giới (Đông Bộ Đầu 1258; Chương Dương – Hàm Tử – Vạn Kiếp 1285; Vân Đồn – Đại thắng Bạch Đằng ngày 09/04/1288 bắt sống Ô Mã Nhi, Phàn Tiếp).',
    ],
    achillesHeelOrDecline:
      'Cuối thế kỷ 14, kỷ cương triều chính thời Trần Dụ Tông suy vi, ruộng đất tập trung vào điền trang quý tộc làm suy giảm nền tảng "Ngụ binh ư nông", dẫn tới sự chuyển giao sang nhà Hồ năm 1400.',
    historicalLegacy:
      'Kỳ tích quân sự chấn động thế giới trung đại: chặn đứng hoàn toàn làn sóng bành trướng xuống Đông Nam Á của Đế chế Nguyên Mông và kết tinh học thuyết Chiến tranh Nhân dân giữ nước Việt Nam.',
    imageUrl: '/images/armies/tran-dynasty-sat-that-army.jpg',
    imageCaption:
      'Hình khắc khảo cổ cổ vật thời Trần tái hiện các võ sĩ và binh sĩ Đại Việt cầm khiên mộc, trường đao luyện tập võ nghệ thời Hào khí Đông A.',
    imageSource: 'Di vật Khảo cổ Mỹ thuật Quân sự Thời Trần / Bảo tàng Lịch sử Quốc gia (Wikimedia Commons)',
    relatedWarIds: ['dai-viet-mongol-wars', 'mongol-conquests'],
    relatedCommanderIds: ['tran-hung-dao', 'tran-quang-khai', 'tran-khanh-du'],
  },
  {
    id: 'english-longbowmen',
    shortName: 'Đội Trường Cung Thủ Gỗ Thủy Tùng Anh',
    name: 'Đội Cung Thủ Trường Cung Gỗ Thủy Tùng Vương Quốc Anh',
    originalName: 'English & Welsh Yeoman Longbowmen',
    mottoOrNickname: '"Cơn Mưa Tuyết Chết Chóc Làm Sụp Đổ Thời Đại Hiệp Sĩ Châu Âu"',
    polityName: 'Vương quốc Anh (Nhà Plantagenet & Lancaster)',
    flagCode: 'england-st-george',
    eraId: 'medieval',
    category: 'ranged-firepower',
    activePeriod: '1298 – 1453',
    startYear: 1298,
    endYear: 1453,
    peakStrength: '6.000 – 12.000 cung thủ tinh nhuệ trong mỗi đạo quân viễn chinh sang Pháp (chiếm 75–80% tổng quân số Anh)',
    unitStructure:
      'Đội cung thủ tự do (Yeomen Archers, phần nhiều cưỡi ngựa hành quân để cơ động nhanh rồi xuống đất chiến đấu) xếp thành các nêm chữ V (Herse) ở hai cánh và xen giữa các hiệp sĩ Anh xuống ngựa giữ trung quân.',
    recruitmentAndTraining:
      'Đạo luật Hoàng gia Anh năm 1363 của Vua Edward III bắt buộc toàn bộ nam giới Anh từ 7 đến 60 tuổi phải tập bắn trường cung vào mỗi Chủ nhật và cấm mọi môn bóng giải trí khác! Bộ xương các cung thủ khai quật trên tàu Mary Rose đều có xương vai và cánh tay trái to dày biến dạng vì kéo cung lực căng 120–160 pound suốt hàng chục năm.',
    signatureWeapons: [
      'Trường cung gỗ thủy tùng (Yew Longbow) cao 1,8 – 2,0 m, lực kéo 55–75 kg, bắn xa tới 300 m với tốc độ 10–12 mũi tên/phút (nhanh gấp 4 lần nỏ Genova!)',
      'Mũi tên xuyên giáp chóp nhọn thép tôi Bodkin Point chuyên đâm thủng giáp lưới và khe giáp sắt chiến mã',
      'Hàng cọc gỗ vót nhọn hai đầu mỗi cung thủ vác theo đóng chéo 45 độ xuống bùn chặn đứng kỵ binh xung phong',
    ],
    tacticalDoctrine:
      'Chọn sườn đồi hẹp hai bên có rừng hoặc đầm lầy, cắm bãi cọc nhọn phía trước rồi đồng loạt trút 60.000–100.000 mũi tên mỗi phút làm điên loạn chiến mã và dồn kỵ binh hiệp sĩ Pháp ngã đè lên nhau trong bùn lầy trước khi rút vồ chì và dao găm xông ra cận chiến.',
    combatRatings: {
      mobility: 76,
      firepower: 96,
      defense: 80,
      discipline: 89,
      logistics: 82,
    },
    greatestVictories: [
      'Bộ ba đại thắng lẫy lừng trong Chiến tranh Trăm Năm dù quân số ít hơn 3–5 lần: Crécy (1346), Poitiers (1356 – bắt sống Vua Pháp Jean II) và Agincourt (1415 – 6.000 quân Anh của Vua Henry V đánh gục ~25.000 quý tộc Pháp).',
    ],
    achillesHeelOrDecline:
      'Cần trọn một đời người (15–20 năm) mới đào tạo được 1 trường cung thủ, trong khi súng hỏa mai chỉ cần vài tuần huấn luyện; bị pháo binh dã chiến tầm xa của anh em nhà Bureau (Pháp) bắn nát từ ngoài tầm tên tại Formigny (1450) & Castillon (1453).',
    historicalLegacy:
      'Chứng minh tầng lớp nông dân tự do được huấn luyện vũ khí tầm xa có thể quật ngã tầng lớp quý tộc hiệp sĩ phong kiến bọc thép đắt đỏ.',
    imageUrl: '/images/armies/english-longbowmen.jpg',
    imageCaption:
      'Tranh Biên niên sử Froissart thế kỷ 14 mô tả đội Trường cung thủ Anh (bên phải) bắn gục hàng ngũ nỏ thủ Genova và hiệp sĩ Pháp tại trận Crécy (1346).',
    imageSource: 'Jean Froissart Chronicles (BnF Paris / Wikimedia Commons)',
    relatedWarIds: ['hundred-years-war', 'wars-of-scottish-independence', 'wars-of-the-roses'],
    relatedCommanderIds: ['henry-v', 'edward-iii'],
  },
  {
    id: 'mamluk-cavalry-corps',
    shortName: 'Thiết Kỵ Mamluk Hồi Quốc Ai Cập – Levant',
    name: 'Thiết Kỵ Mamluk Hồi Quốc Ai Cập – Levant',
    originalName: 'Royal Mamluk Furūsiyya Cavalry (المماليك)',
    mottoOrNickname: '"Đạo Quân Duy Nhất Ở Phương Tây Đánh Bại Trực Diện Thiết Kỵ Mông Cổ"',
    polityName: 'Hồi quốc Mamluk (Ai Cập & Syria)',
    flagCode: 'mamluk',
    eraId: 'medieval',
    category: 'cavalry-chariot',
    activePeriod: '1250 – 1517',
    startYear: 1250,
    endYear: 1517,
    peakStrength: '24.000 – 40.000 kỵ sĩ Mamluk Hoàng gia tinh nhuệ (cùng ~100.000 kỵ binh Halqa & bộ binh đồng minh)',
    unitStructure:
      'Cấm quân Hoàng gia (Royal Mamluks / Mua\'yyadi) đóng tại thành lũy Cairo là hạt nhân ưu tú nhất, kết hợp các đơn vị kỵ sĩ của các Emir và lực lượng chính quy Halqa.',
    recruitmentAndTraining:
      'Tuyển chọn thiếu niên từ thảo nguyên Kipchak (Hắc Hải) và vùng Kavkaz đưa về trường quân sự tại Thành cổ Cairo, đào tạo khắt khe theo khoa học kỵ chiến Furūsiyya (bắn cung 3 mũi liên tiếp khi phi ngựa, đấu thương, kiếm cong, đấu vật và chiến thuật sa mạc) trước khi trao chứng nhận tự do thành chiến binh quý tộc.',
    signatureWeapons: [
      'Cung kép Thổ-Mông tầm gần tốc độ bắn cực cao (bắn 3 phát trong 1,5 giây) kết hợp ngựa Ả Rập nhanh nhẹn',
      'Kiếm cong thép Damascus sắc bén, trường thương dài & chùy sắt phá giáp Dabbūs',
      'Pháo cầm tay thuốc súng sơ khai (Midfa) dùng dọa hoảng loạn ngựa địch ngay tại trận Ain Jalut (1260)',
    ],
    tacticalDoctrine:
      'Sở hữu cùng kỹ năng cưỡi ngựa bắn cung thảo nguyên của người Mông Cổ nhưng lại mặc giáp nặng hơn và cưỡi chiến mã Ả Rập to khỏe hơn để đè bẹp địch khi chuyển sang giáp lá cà.',
    combatRatings: {
      mobility: 92,
      firepower: 90,
      defense: 88,
      discipline: 91,
      logistics: 86,
    },
    greatestVictories: [
      'Trận bước ngoặt Ain Jalut (03/09/1260): Sultan Qutuz và tướng Baibars dùng chính chiến thuật giả thua nhử đạo quân Mông Cổ của Kitbuqa vào ổ phục kích Galilee rồi tiêu diệt sạch, cứu vãn Ai Cập và thánh địa Mecca.',
      'Đánh bật các cuộc xâm lăng tiếp theo của Hãn quốc Y Nhi tại Homs (1281), Marj al-Saffar (1303) và hạ pháo đài Thập tự quân cuối cùng tại Acre (1291).',
    ],
    achillesHeelOrDecline:
      'Tâm lý kiêu hãnh khinh thị súng hỏa mai và đại bác bánh xe ("vũ khí của kẻ hèn nhát không dám đấu kiếm trên ngựa") khiến kỵ binh Mamluk bị pháo binh và súng hỏa mai Janissary của Sultan Ottoman Selim I bắn gục tại Marj Dabiq (1516) & Ridaniya (1517).',
    historicalLegacy:
      'Đỉnh cao nghệ thuật kỵ chiến Furūsiyya của thế giới Hồi giáo trung đại, bảo toàn trung tâm văn minh học thuật Cairo sau khi Baghdad thất thủ.',
    imageUrl: '/images/armies/mamluk-cavalry-corps.jpg',
    imageCaption:
      'Tranh khắc cổ châu Âu thế kỷ 16 mô tả các kỵ sĩ Mamluk Ai Cập trong trang phục giáp nhẹ cầm trường thương và kiếm cong trên lưng chiến mã Ả Rập.',
    imageSource: 'Hopfer Historical Engraving / Metropolitan Museum of Art (Wikimedia Commons)',
    relatedWarIds: ['the-crusades', 'mongol-conquests'],
    relatedCommanderIds: ['baibars'],
  },
  {
    id: 'ottoman-janissaries',
    shortName: 'Cấm Vệ Súng Hỏa Mai Janissary Ottoman',
    name: 'Quân Đoàn Cấm Vệ Súng Hỏa Mai Janissary Đế Quốc Ottoman',
    originalName: 'Ottoman Yeniçeri Ocağı ("Tân Quân" Của Quốc Vương)',
    mottoOrNickname: '"Gia Đình Nồi Súp Thiêng Kazan — Lực Lượng Bộ Binh Súng Đạn Thường Trực Đầu Tiên Châu Âu"',
    polityName: 'Đế quốc Ottoman',
    flagCode: 'ottoman',
    eraId: 'early-modern',
    category: 'ranged-firepower',
    activePeriod: '1363 – 1826',
    startYear: 1363,
    endYear: 1826,
    peakStrength: '12.000 – 20.000 tinh binh thời kỳ đỉnh cao Suleiman Đại đế (tăng lên hơn 100.000 cuối thế kỷ 17)',
    unitStructure:
      'Thuộc quân thường trực Kapıkulu của Sultan, chia thành 196 đại đội Orta (mỗi Orta coi chiếc vạc đồng nấu súp Kazan là biểu tượng thiêng liêng như quân kỳ – mất vạc là ô nhục tối đa), kèm dàn Quân nhạc Chiến trường Mehter đánh trống kèn làm rung chuyển tinh thần đối phương.',
    recruitmentAndTraining:
      'Chế độ tuyển quân Devshirme: tuyển thiếu niên khỏe mạnh vùng Balkan đưa về học viện Enderun & trường trại Acemi Oğlan, cấm kết hôn hay kinh doanh khi tại ngũ, chỉ nhận lương trực tiếp từ Sultan và coi doanh trại là gia đình duy nhất.',
    signatureWeapons: [
      'Súng hỏa mai nòng dài nặng sức công phá lớn Tüfek (ứng dụng chiến thuật xếp hàng bắn luân phiên từ đầu thế kỷ 16, sớm hơn cả Tây Âu)',
      'Đao cong hơi chúi về trước Yatagan không có chắn tay chuyên bổ xuyên khe giáp cận chiến & lựu đạn gốm thuốc súng',
      'Phối hợp sau dãy xe xích sắt phòng ngự Tabur Cengi cùng đại bác công thành khổng lồ Basilic',
    ],
    tacticalDoctrine:
      'Đóng giữ trung tâm chiến lũy cố định bảo vệ Sultan: để kỵ binh nhẹ Akıncı và kỵ binh Sipahi ở hai cánh nhử quân châu Âu lao thẳng vào trung lộ, nơi hàng nghìn họng đại bác và súng hỏa mai Janissary khai hỏa đồng loạt ở cự ly gần rồi xung phong bằng đao Yatagan.',
    combatRatings: {
      mobility: 76,
      firepower: 94,
      defense: 88,
      discipline: 95,
      logistics: 92,
    },
    greatestVictories: [
      'Đánh bại liên quân Thập tự chinh châu Âu tại Nicopolis (1396) & Varna (1444).',
      'Mũi nhọn xung kích cuối cùng của Sultan Mehmed II trèo lên bức tường thành Constantinople ngày 29/05/1453 và nghiền nát Vương quốc Hungary tại trận Mohács (1526) chỉ trong 2 giờ.',
    ],
    achillesHeelOrDecline:
      'Từ thế kỷ 17–18, Janissary bãi bỏ lệnh cấm kết hôn, biến thành tập đoàn chính trị bảo thủ chống lại mọi cải cách quân sự hiện đại và liên tục phế lập Sultan, buộc Sultan Mahmud II phải dùng pháo binh giải tán năm 1826.',
    historicalLegacy:
      'Quân đội bộ binh hỏa khí thường trực, mặc quân phục đồng nhất, có hậu cần y tế và dàn quân nhạc hành khúc đầu tiên của thế giới cận đại.',
    imageUrl: '/images/armies/ottoman-janissaries.jpg',
    imageCaption:
      'Tranh màu năm 1574 của Lambert Wyts vẽ tại Constantinople khắc họa Tư lệnh Agha và đội lính Cấm vệ Janissary vác súng hỏa mai Tüfek trong mũ trắng Bork đặc trưng.',
    imageSource: 'Österreichische Nationalbibliothek, Vienna (Wikimedia Commons)',
    relatedWarIds: ['fall-of-constantinople', 'ottoman-habsburg-lepanto-vienna'],
    relatedCommanderIds: ['mehmed-ii', 'cmd-w2-sultan-suleiman-dai-de'],
  },
  {
    id: 'japanese-samurai',
    shortName: 'Vũ Sĩ Samurai & Lính Hỏa Mai Chiến Quốc',
    name: 'Tầng Lớp Vũ Sĩ Samurai & Đội Quân Súng Hỏa Mai Thời Chiến Quốc Nhật Bản',
    originalName: 'Japanese Samurai Bushidan & Sengoku Teppō-Ashigaru Armies (武士 / 侍)',
    mottoOrNickname: '"Võ Sĩ Đạo (Bushidō) — Thanh Kiếm Là Linh Hồn Của Người Samurai"',
    polityName: 'Nhật Bản (Mạc phủ Kamakura – Chiến Quốc Sengoku – Mạc phủ Tokugawa)',
    flagCode: 'tokugawa-shogunate',
    eraId: 'early-modern',
    category: 'heavy-infantry',
    activePeriod: '1185 – 1877',
    startYear: 1185,
    endYear: 1877,
    peakStrength: '250.000 – 500.000 Samurai & lính bộ binh Ashigaru được huy động trong thời kỳ Sekigahara (1600) và chiến dịch Imjin',
    unitStructure:
      'Đoàn quân lãnh chúa Daimyō (Sonae hiệp đồng): Tầng lớp chỉ huy & kỵ sĩ/vũ sĩ chuyên nghiệp Samurai đeo cờ lưng Sashimono + Khối bộ binh giáo dài Yari-Ashigaru (giáo dài 5 m) + Khối súng hỏa mai Teppō-Ashigaru + Đội trinh sát Shinobi.',
    recruitmentAndTraining:
      'Đẳng cấp chiến binh cha truyền con nối rèn luyện từ thơ ấu cả cung mã (Kyūba no Michi), kiếm thuật Kenjutsu, thương thuật Sojutsu lẫn thiền định Zen và đạo lý trung nghĩa Bushido không sợ cái chết.',
    signatureWeapons: [
      'Song kiếm Daishō (kiếm cong thép gấp nhiều lớp Katana sắc như dao cạo & đoản kiếm Wakizashi), trường cung bất đối xứng Yumi & đại đao Naginata',
      'Giáp tấm sơn mài kết dây lụa Tōsei-gusoku (thời Chiến Quốc được thiết kế vát chống đạn chì hỏa mai!)',
      'Súng hỏa mai Tanegashima sản xuất hàng loạt: cuối thế kỷ 16 Nhật Bản sở hữu số lượng súng hỏa mai nhiều hơn bất kỳ quốc gia châu Âu nào!',
    ],
    tacticalDoctrine:
      'Trái với định kiến chỉ đấu kiếm đơn độc, thời Chiến Quốc các danh tướng như Oda Nobunaga đã tiên phong kết hợp hàng rào cọc gỗ chống kỵ với 3.000 tay súng hỏa mai xếp hàng bắn luân phiên tại trận Nagashino (1575), trước khi Samurai và lính giáo Yari xung phong quét sạch chiến trường.',
    combatRatings: {
      mobility: 83,
      firepower: 89,
      defense: 86,
      discipline: 96,
      logistics: 84,
    },
    greatestVictories: [
      'Hai lần đánh lui các hạm đội đổ bộ khổng lồ của Hốt Tất Liệt tại vịnh Hakata (1274 & 1281).',
      'Trận Nagashino (1575) cách mạng hóa chiến thuật hỏa mai và Đại chiến Sekigahara (1600) thống nhất Nhật Bản mở ra 260 năm thái bình Edo.',
    ],
    achillesHeelOrDecline:
      'Hơn 250 năm bế quan tỏa cảng thời Edo khiến trang bị Samurai tụt hậu trước pháo rãnh xoắn và súng trường hiện đại; tầng lớp Samurai chính thức khép lại sau cuộc Minh Trị Duy Tân và trận Shiroyama (1877).',
    historicalLegacy:
      'Để lại di sản văn hóa tinh thần kỷ luật, danh dự, kỹ nghệ rèn thép bậc thầy và tạo nền tảng cán bộ sĩ quan cho sự trỗi dậy thần tốc của quân đội Nhật thời Minh Trị.',
    imageUrl: '/images/armies/japanese-samurai.jpg',
    imageCaption:
      'Tranh bình phong cổ Sekigahara Kassen Byōbu-zu khắc họa hàng vạn Samurai đeo cờ Sashimono, lính giáo dài Yari và lính súng hỏa mai Teppō giao chiến đại quy mô năm 1600.',
    imageSource: 'Gifu City History Museum Folding Screen Collection (Wikimedia Commons)',
    relatedWarIds: ['sengoku-jidai-sekigahara', 'imjin-war'],
    relatedCommanderIds: ['oda-nobunaga', 'tokugawa-ieyasu', 'takeda-shingen'],
  },
  {
    id: 'spanish-tercios',
    shortName: 'Đội Hình Vuông Giáo – Súng Tercio Tây Ban Nha',
    name: 'Đội Hình Vuông Giáo – Súng Tercio Đế Quốc Tây Ban Nha',
    originalName: 'Spanish Tercios Viejos (Pike and Shot Formations)',
    mottoOrNickname: '"Những Bức Tường Thành Thép Di Động Thống Trị Chiến Trường Châu Âu Suốt 110 Năm"',
    polityName: 'Đế quốc Tây Ban Nha Habsburg',
    flagCode: 'spanish-empire',
    eraId: 'early-modern',
    category: 'heavy-infantry',
    activePeriod: '1534 – 1704',
    startYear: 1534,
    endYear: 1704,
    peakStrength: '3.000 chiến binh nhà nghề/Tercio (tổng lực lượng Đế quốc Tây Ban Nha đạt ~150.000–200.000 quân trên toàn châu Âu & thuộc địa)',
    unitStructure:
      'Một Tercio chuẩn gồm 12 đại đội Compañías (~3.000 quân): lõi trung tâm là khối vuông rừng giáo dài Piqueros (~1.500 người) bọc bốn góc bởi 4 khối "tay áo" xạ thủ súng hỏa mai Arcabuceros & súng kíp nặng Mosqueteros, cùng lính kiếm khiên Rodeleros thời kỳ đầu.',
    recruitmentAndTraining:
      'Quân tình nguyện nhà nghề kỳ cựu (Soldados Viejos) tuyển từ Castilla, Aragon, Ý và Walloon, hành quân xuyên Con đường Tây Ban Nha từ Milan lên Hà Lan với niềm kiêu hãnh trung đoàn tuyệt đối – thà tử chiến đến người cuối cùng chứ không hạ cờ Thập tự Burgundy.',
    signatureWeapons: [
      'Trường mâu Pica dài 5,2 – 5,8 m tạo bức tường gai nhọn đẩy lùi mọi kỵ binh hạng nặng châu Âu',
      'Súng hỏa mai nặng Mosquete đặt trên chạc chống gỗ bắn đạn chì xuyên thủng mọi loại áo giáp tấm hiệp sĩ ở cự ly 150 m',
      'Kiếm trường kiếm Toledo lừng danh & mũ sắt cong Morion',
    ],
    tacticalDoctrine:
      'Giải bài toán nan giải nhất thời kỳ đầu thuốc súng: khi kỵ binh địch lao tới, xạ thủ rút ẩn dưới gầm rừng giáo dài 5,5 m; khi bộ binh địch tiến lại, bốn góc xạ thủ luân phiên tiến lên bắn theo vòng tròn Caracole không dứt, biến Tercio thành một pháo đài di động vừa có gai chống kỵ vừa có hỏa lực toàn hướng.',
    combatRatings: {
      mobility: 68,
      firepower: 91,
      defense: 96,
      discipline: 95,
      logistics: 88,
    },
    greatestVictories: [
      'Trận Pavia (1525 – bắt sống Vua Pháp François I), Mühlberg (1547), Saint-Quentin (1557), hải chiến đổ bộ trên boong tàu Lepanto (1571) và đại thắng Nördlingen (1634).',
    ],
    achillesHeelOrDecline:
      'Đội hình khối sâu quá dày chịu thương vong nặng trước pháo binh dã chiến cơ động của Vua Thụy Điển Gustavus Adolphus và đội hình tuyến mỏng bắn đồng loạt; huyền thoại bất bại khép lại tại trận Rocroi (1643) trước quân Pháp của Hoàng thân Condé.',
    historicalLegacy:
      'Định hình chuẩn mực chiến thuật "Giáo và Súng" (Pike and Shot) của toàn bộ thế giới phương Tây suốt thế kỷ 16–17 trước khi lưỡi lê gắn đầu súng ra đời.',
    imageUrl: '/images/armies/spanish-tercios.jpg',
    imageCaption:
      'Tranh sơn dầu lịch sử khắc họa khối vuông cuối cùng của Tercio Tây Ban Nha đứng hiên ngang giữa vòng vây đạn pháo tại trận Rocroi (1643).',
    imageSource: 'Augusto Ferrer-Dalmau / Historical Battle Painting Archive (Wikimedia Commons)',
    relatedWarIds: ['thirty-years-war', 'dutch-eighty-years-war', 'ottoman-habsburg-lepanto-vienna', 'spanish-conquest-aztec'],
    relatedCommanderIds: ['hernan-cortes', 'cmd-w2-fernando-alvarez-de-toledo'],
  },
  {
    id: 'polish-winged-hussars',
    shortName: 'Thiết Kỵ Có Cánh Husaria Ba Lan – Litva',
    name: 'Thiết Kỵ Có Cánh Husaria Thịnh Vượng Chung Ba Lan – Litva',
    originalName: 'Polish Winged Hussars (Husaria Rzeczypospolitej)',
    mottoOrNickname: '"Đôi Cánh Đại Bàng Gào Thét Và Cú Xung Phong Kỵ Binh Vĩ Đại Nhất Lịch Sử"',
    polityName: 'Thịnh vượng chung Ba Lan – Litva',
    flagCode: 'poland-lithuania',
    eraId: 'early-modern',
    category: 'cavalry-chariot',
    activePeriod: '1503 – 1776 (Đỉnh cao hoàng kim 1576 – 1696)',
    startYear: 1503,
    endYear: 1776,
    peakStrength: '8.000 – 15.000 kỵ sĩ có cánh tinh nhuệ (mũi xung kích quyết định của quân đội Liên bang)',
    unitStructure:
      'Biên chế theo Đại đội Chorągiew (100–200 kỵ sĩ): các quý tộc thượng lưu Towarzysz tự trang bị vũ khí, giáp trụ và 3–5 chiến mã lai máu Ả Rập – Ba Lan trị giá ngang cả một ngôi làng, đi kèm đội tùy tùng Pocztowi.',
    recruitmentAndTraining:
      'Tầng lớp quý tộc Szlachta rèn luyện cưỡi ngựa phóng thương tốc độ cao từ thuở thiếu thời; thành thạo kỹ năng tản thưa đội hình để tránh đạn súng hỏa mai rồi bất ngờ khép chặt "đầu gối chạm đầu gối" ngay ở 50 mét cuối cùng trước mặt hàng giáo địch!',
    signatureWeapons: [
      'Đôi khung cánh gỗ cao gắn lông đại bàng/đà điểu sau lưng yên hoặc giáp lưng kèm da báo phủ vai gây uy hiếp thị giác và tiếng gió rít làm hoảng loạn ngựa địch',
      'Trường thương Kopia rỗng ruột bằng gỗ thông dán gân lụa dài tới 5,5 – 6,2 mét — dài hơn cả giáo Pica của bộ binh Tây Âu nhưng nhẹ chỉ 2,5 kg!',
      'Kiếm thẳng đâm xuyên giáp Koncerz dài 1,6 m, kiếm chém Szabla, đôi súng ngắn kíp đá và giáp thép tấm Anima',
    ],
    tacticalDoctrine:
      'Nhờ thương Kopia dài hơn giáo chống kỵ của bộ binh địch, Husaria đâm gục hàng giáo thủ đối phương trước khi mũi giáo bộ binh kịp chạm tới ngực ngựa, tạo lỗ thủng cho kiếm Szabla và súng ngắn càn quét toàn mặt trận.',
    combatRatings: {
      mobility: 91,
      firepower: 97,
      defense: 89,
      discipline: 90,
      logistics: 78,
    },
    greatestVictories: [
      'Trận Kircholm (1605): 2.600 kỵ sĩ Husaria của Chodkiewicz nghiền nát 11.000 quân Thụy Điển chỉ trong 20 phút; Trận Klushino (1610): 6.500 quân đánh bại 35.000 quân Nga – Thụy Điển.',
      'Giải vây Thành Viên (12/09/1683): Vua Ba Lan Jan III Sobieski dẫn đầu 18.000 kỵ binh (với 3.000 Husaria làm mũi nhọn) lao xuống đồi Kahlenberg — cú xung phong kỵ binh lớn nhất mọi thời đại đánh tan đại quân Ottoman.',
    ],
    achillesHeelOrDecline:
      'Chi phí trang bị quá đắt đỏ đối với nền tài chính quý tộc phân quyền của Ba Lan thế kỷ 18, đồng thời sự phổ biến của hỏa lực súng kíp gắn lưỡi lê và pháo nòng rãnh dần khép lại kỷ nguyên trọng kỵ binh.',
    historicalLegacy:
      'Đỉnh cao rực rỡ cuối cùng của kỵ binh thiết giáp cầm thương trong lịch sử quân sự thế giới thời kỳ thuốc súng.',
    imageUrl: '/images/armies/polish-winged-hussars.jpg',
    imageCaption:
      'Tranh sơn dầu lịch sử tái hiện đội Thiết kỵ Có cánh Husaria Ba Lan với đôi cánh lông đại bàng, da báo và trường thương Kopia dài 6 mét.',
    imageSource: 'Wacław Pawliszak / Polish Military Museum Archive (Wikimedia Commons)',
    relatedWarIds: ['ottoman-habsburg-lepanto-vienna', 'great-northern-war'],
    relatedCommanderIds: ['cmd-w2-ba-lan-jan-iii-sobieski'],
  },
  {
    id: 'new-model-prussian-army',
    shortName: 'Bộ Binh Tuyến Phổ & Quân Kiểu Mới Anh',
    name: 'Quân Đội Tuyến Hỏa Lực Vương Quốc Phổ & Quân Kiểu Mới Anh',
    originalName: 'Frederick the Great’s Prussian Army & Cromwell’s New Model Army',
    mottoOrNickname: '"Quốc Gia Không Có Một Quân Đội — Mà Quân Đội Phổ Sở Hữu Một Quốc Gia!"',
    polityName: 'Vương quốc Phổ (Nhà Hohenzollern) & Thịnh vượng chung Anh',
    flagCode: 'prussia',
    eraId: 'early-modern',
    category: 'ranged-firepower',
    activePeriod: '1645 – 1786',
    startYear: 1645,
    endYear: 1786,
    peakStrength: '195.000 – 220.000 quân chính quy thường trực Phổ (dù dân số Phổ chỉ bằng 1/10 liên minh Áo – Pháp – Nga)',
    unitStructure:
      'Biên chế Trung đoàn Bộ binh Tuyến (Infanterie-Regiment 2 tiểu đoàn xếp 3 hàng ngang mỏng bắn luân phiên như máy đồng hồ), Trung đoàn Thiết kỵ Seydlitz và Pháo binh Kỵ mã (Horse Artillery) đi kèm từng lữ đoàn.',
    recruitmentAndTraining:
      'New Model Army (1645) của Cromwell mở đầu việc thăng chức theo tài năng thực chiến và quân phục đỏ đồng nhất; sau đó Vua Phổ Friedrich Wilhelm I và Frederick Đại đế đẩy kỷ luật thao trường lên mức cơ khí tuyệt đối: lính Phổ nạp đạn và bắn súng kíp đá được 4–5 phát/phút (nhanh gấp 2,5–3 lần quân Áo – Pháp) ngay giữa mưa đạn.',
    signatureWeapons: [
      'Súng trường kíp đá nòng trơn Potzdam Musket cải tiến với que thông nòng bằng sắt (Iron Ramrod – không bao giờ gãy khi nhồi đạn gấp, nhân đôi tốc độ bắn!)',
      'Lưỡi lê ống (Socket Bayonet) cho phép súng kíp vừa bắn vừa làm giáo chống kỵ, loại bỏ hoàn toàn lính giáo cổ điển',
      'Pháo binh Kỵ mã cơ động cao do chính Frederick Đại đế sáng lập năm 1759',
    ],
    tacticalDoctrine:
      'Đội hình Tiến công Chéo (Oblique Order / Schiefe Schlachtordnung): dùng một cánh mỏng nghi binh cầm chân địch, trong khi các tiểu đoàn tinh nhuệ hành quân đổi hướng nhanh gấp đôi đối phương để tập trung hỏa lực áp đảo gấp 3 lần đánh gãy một bên sườn địch.',
    combatRatings: {
      mobility: 86,
      firepower: 95,
      defense: 85,
      discipline: 100,
      logistics: 91,
    },
    greatestVictories: [
      'New Model Army đại thắng Naseby (1645); Quân đội Phổ thắng các trận kinh điển Hoàng kim Thời đại Súng kíp: Hohenfriedberg (1745), Rossbach (1757 – đánh tan quân Pháp đông gấp đôi chỉ trong 90 phút) và Leuthen (1757 – 35.000 quân Phổ đánh gục 66.000 quân Áo).',
    ],
    achillesHeelOrDecline:
      'Sự cứng nhắc giáo điều của thế hệ tướng già hậu Frederick khiến mô hình tuyến cứng Phổ bị hệ thống Quân đoàn cơ động linh hoạt của Napoléon đánh bại tại Jena-Auerstedt (1806), thúc đẩy Phổ cải cách sinh ra Bộ Tổng tham mưu hiện đại.',
    historicalLegacy:
      'Đặt nền móng cho điều lệnh đội ngũ, hệ thống sĩ quan tham mưu, quân phục quốc gia và chiến thuật bộ binh tuyến thế kỷ 18.',
    imageUrl: '/images/armies/new-model-prussian-army.jpg',
    imageCaption:
      'Tranh lịch sử của Carl Röchling khắc họa hàng ngũ bộ binh tuyến Vương quốc Phổ hiên ngang tiến bước dưới hỏa lực pháo binh tại trận Hohenfriedberg (1745).',
    imageSource: 'Carl Röchling Historical Military Art (Deutsches Historisches Museum / Wikimedia Commons)',
    relatedWarIds: ['seven-years-war', 'english-civil-war', 'franco-prussian-war'],
    relatedCommanderIds: ['frederick-the-great', 'cmd-w2-oliver-cromwell'],
  },
  {
    id: 'tay-son-rapid-elephant-army',
    shortName: 'Thần Tốc Quân & Tượng Binh Đại Bác Tây Sơn',
    name: 'Thần Tốc Quân Tây Sơn, Đội Tượng Binh Đại Bác & Hỏa Hổ Đại Việt',
    originalName: 'Tây Sơn Rapid-March Army, Artillery War Elephants & Naval Fleet',
    mottoOrNickname: '"Đánh cho để dài tóc, đánh cho để đen răng... Đánh cho sử tri Nam quốc anh hùng chi hữu chủ!"',
    polityName: 'Đại Việt (Vương triều Tây Sơn — Hoàng đế Quang Trung Nguyễn Huệ)',
    flagCode: 'tay-son',
    eraId: 'early-modern',
    category: 'combined-modern',
    activePeriod: '1771 – 1802',
    startYear: 1771,
    endYear: 1802,
    peakStrength: '100.000 – 150.000 quân thủy – bộ tinh nhuệ & hơn 300–400 voi chiến bọc giáp gắn đại bác',
    unitStructure:
      'Ngũ quân Đô đốc phủ (Trung – Tiền – Hậu – Tả – Hữu quân) kết hợp Thủy sư hùng hậu hàng trăm chiến hạm lớn gắn hàng chục đại bác và Binh chủng Tượng binh Đột kích chiến lược (hơn 100–200 thớt voi xung phong cùng một mũi).',
    recruitmentAndTraining:
      'Khởi nguồn từ nghĩa quân nông dân áo vải Bình Định – Tây Nguyên giỏi võ cổ truyền Tây Sơn, kỷ luật thép nhưng gắn bó máu thịt với tướng sĩ; sáng tạo phương pháp hành quân võng cáng 3 người luân phiên (2 người khiêng 1 người ngủ trên võng suốt ngày đêm không nghỉ!).',
    signatureWeapons: [
      'Tượng binh chiến thuật: voi chiến cao lớn từ đại ngàn Tây Nguyên phủ da trâu, trên lưng đặt đại bác sơn pháo và xạ thủ súng hỏa mai',
      'Ống phóng lửa "Hỏa Hổ" (súng phun lửa thuốc súng nhựa thông cầm tay làm tan chảy hàng khiên và thiêu rụi doanh trại quân Thanh trong tích tắc) & Hỏa cầu lưu huỳnh',
      'Chiến hạm Đại Hiệu chở được cả voi chiến và 50–60 khẩu đại bác hạng nặng trên biển và sông Tiền',
    ],
    tacticalDoctrine:
      'Đỉnh cao nghệ thuật "Thần tốc – Táo bạo – Bất ngờ – Quyết chiến dứt điểm": hành quân vượt 500 km từ Phú Xuân – Nghệ An ra Tam Điệp – Thăng Long nhanh gấp đôi dự tính của tình báo địch, kết hợp nghi binh, trận địa pháo – thủy chiến mai phục trên sông và mũi đột kích Tượng binh – Hỏa hổ bọc ván ghép ướt nước chống đạn đánh sập tổng hành dinh địch chỉ trong vài ngày Tết.',
    combatRatings: {
      mobility: 99,
      firepower: 92,
      defense: 85,
      discipline: 94,
      logistics: 93,
    },
    greatestVictories: [
      'Đại thắng thủy chiến Rạch Gầm – Xoài Mút (19/01/1785): Chỉ trong một buổi sáng tiêu diệt gần trọn 5 vạn quân thủy bộ Xiêm La xâm lược.',
      'Chiến dịch Kỷ Dậu (Tết 1789): Trong 5 ngày đêm từ Đêm 30 đến Trưa Mùng 5 Tết đại phá 29 vạn quân Mãn Thanh tại Hà Hồi – Ngọc Hồi – Đống Đa, khiến Tôn Sĩ Nghị bỏ cả ấn tín vượt phao sang sông Hồng.',
    ],
    achillesHeelOrDecline:
      'Sự ra đi đột ngột của Hoàng đế Quang Trung Nguyễn Huệ năm 1792 ở tuổi 39 làm đứt gãy trục lãnh đạo thống nhất, dẫn tới mâu thuẫn nội bộ giữa các tướng lĩnh trước lực lượng được trang bị pháo đài Vauban và tàu chiến kiểu Âu của Nguyễn Ánh.',
    historicalLegacy:
      'Một trong những đội quân có tốc độ cơ động chiến lược và hiệu suất hợp vây tiêu diệt cao nhất lịch sử quân sự thế giới thế kỷ 18.',
    imageUrl: '/images/armies/tay-son-rapid-elephant-army.jpg',
    imageCaption:
      'Tranh khắc cổ thế kỷ 18 ghi lại khí thế xung trận của đại quân và chiến thuyền Đại Việt trong chiến dịch đại phá quân Thanh mùa xuân Kỷ Dậu (1789).',
    imageSource: 'Tư liệu Tranh khắc Lịch sử Chiến dịch Kỷ Dậu 1789 / Wikimedia Commons',
    relatedWarIds: ['tay-son-qing-war'],
    relatedCommanderIds: ['quang-trung', 'ngo-van-so'],
  },
  {
    id: 'napoleon-grande-armee',
    shortName: 'Đại Quân La Grande Armée & Cận Vệ Napoléon',
    name: 'Đại Quân La Grande Armée & Đội Cựu Cận Vệ Hoàng Đế Napoléon',
    originalName: 'La Grande Armée & La Vieille Garde Impériale',
    mottoOrNickname: '"Đội Cận Vệ Chết Chứ Không Bao Giờ Đầu Hàng!" (La Garde meurt mais ne se rend pas!)',
    polityName: 'Đệ nhất Đế chế Pháp (Hoàng đế Napoléon Bonaparte)',
    flagCode: 'france',
    eraId: 'industrial-19c',
    category: 'combined-modern',
    activePeriod: '1805 – 1815',
    startYear: 1805,
    endYear: 1815,
    peakStrength: '685.000 quân đa quốc gia trong chiến dịch năm 1812 (hạt nhân tinh nhuệ ~200.000 quân trại Boulogne 1805 & ~25.000–50.000 Cận vệ Hoàng gia)',
    unitStructure:
      'Phát minh vĩ đại nhất của Napoléon — Hệ thống Quân đoàn Độc lập (Corps d\'Armée 20.000–35.000 quân do một Thống chế chỉ huy, tự có đủ bộ binh, kỵ binh, pháo binh, công binh riêng để độc lập cầm chân cả đạo quân địch suốt 24 giờ chờ các Quân đoàn bạn khép gọng kìm), cùng Lực lượng Dự bị Kỵ binh Murat và Cựu Cận vệ (Vieille Garde).',
    recruitmentAndTraining:
      'Chế độ Tổng động viên Công dân quốc gia (Levée en masse) nơi "trong ba lô của mỗi người lính Pháp đều có cây gậy Thống chế"; Cựu Cận vệ (Grognards) đòi hỏi tối thiểu 10 năm quân ngũ, trải qua ít nhất 3 chiến dịch lớn, cao trên 1m78 và gan dạ tuyệt đối.',
    signatureWeapons: [
      'Hệ thống Đại bác chuẩn hóa Gribeauval & Năm XI nhẹ hơn 30%, tập trung thành "Đại Khẩu đội" (Grande Batterie) hơn 100 khẩu bắn xé toạc trung tâm địch',
      'Súng kíp đá Charleville Model 1777 bền bỉ nhất châu Âu gắn lưỡi lê ba cạnh',
      'Thiết kỵ Cuirassiers mặc giáp ngực thép bóng loáng & mũ lông gấu cao uy nghi của Lính ném lựu Cựu Cận vệ',
    ],
    tacticalDoctrine:
      'Hành quân phân tán theo mạng lưới "Bataillon Carré" (hình vuông chiến lược các Quân đoàn cách nhau 1 ngày đường để ăn lương tại chỗ và che giấu mục tiêu thật), rồi tụ hợp thần tốc với tốc độ hành quân 35–40 km/ngày đập tan từng mảng liên quân trước khi chúng kịp hội binh.',
    combatRatings: {
      mobility: 95,
      firepower: 96,
      defense: 88,
      discipline: 94,
      logistics: 89,
    },
    greatestVictories: [
      'Chiến dịch bao vây Ulm & tuyệt tác chiến thuật Austerlitz (02/12/1805 – đánh sập liên quân Nga – Áo), Jena-Auerstedt (1806 – nghiền nát Phổ trong 19 ngày), Friedland (1807) và Wagram (1809).',
    ],
    achillesHeelOrDecline:
      'Chiến lược "ăn lương tại chỗ" sụp đổ trên thảo nguyên mênh mông bị thiêu hủy và mùa đông -35°C của nước Nga năm 1812 cùng cuộc chiến du kích tiêu hao tại Tây Ban Nha, khép lại tại Waterloo (18/06/1815).',
    historicalLegacy:
      'Khai sinh toàn bộ cấu trúc tổ chức Quân đoàn – Sư đoàn – Bộ Tham mưu của mọi quân đội hiện đại trên thế giới từ thế kỷ 19 đến nay.',
    imageUrl: '/images/armies/napoleon-grande-armee.jpg',
    imageCaption:
      'Kiệt tác toàn cảnh "1807, Friedland" của danh họa Ernest Meissonier (Bảo tàng Metropolitan) khắc họa các trung đoàn Thiết kỵ Cuirassier và Cựu Cận vệ Đại quân La Grande Armée tung hô Hoàng đế Napoléon.',
    imageSource: 'Ernest Meissonier (1875), Metropolitan Museum of Art New York (Wikimedia Commons)',
    relatedWarIds: ['napoleonic-wars'],
    relatedCommanderIds: ['napoleon-bonaparte', 'louis-nicolas-davout'],
  },
  {
    id: 'british-royal-navy',
    shortName: 'Hải Quân Hoàng Gia Anh (The Royal Navy)',
    name: 'Hải Quân Hoàng Gia Anh (The Royal Navy — "Bức Tường Gỗ & Thiết Giáp Hạm")',
    originalName: 'His/Her Majesty’s Royal Navy (Senior Service)',
    mottoOrNickname: '"Britannia Rules the Waves — Bá Chủ Đại Dương Suốt Ba Thế Kỷ"',
    polityName: 'Vương quốc Đại Anh / Vương quốc Liên hiệp Anh',
    flagCode: 'royal-navy',
    eraId: 'industrial-19c',
    category: 'naval-amphibious',
    activePeriod: '1660 – 1945 (Đỉnh cao bá quyền toàn cầu 1805 – 1918)',
    startYear: 1660,
    endYear: 1945,
    peakStrength: '~1.000 chiến hạm thời Napoléon • Hơn 1.400 tàu chiến & 500.000 thủy thủ trong hai cuộc Đại Thế chiến',
    unitStructure:
      'Hệ thống Hạm đội Đại dương Toàn cầu (Home Fleet, Mediterranean Fleet, Pacific/Eastern Fleet) dựa trên mạng lưới căn cứ yết hầu Gibraltar – Malta – Suez – Aden – Singapore – Hong Kong – Falklands.',
    recruitmentAndTraining:
      'Truyền thống sĩ quan tập sự Midshipman lên tàu từ năm 12–13 tuổi sống cùng sóng gió; pháo thủ Hải quân Hoàng gia luyện bắn đạn thật thường xuyên nên bắn được 1 loạt đại bác mạn tàu mỗi 90 giây (nhanh gấp đôi hải quân Pháp – Tây Ban Nha).',
    signatureWeapons: [
      'Chiến hạm Tuyến hạng Nhất 100–104 đại bác (như soái hạm HMS Victory của Đô đốc Nelson) gắn ngòi nổ đá lửa Flintlock trên đại bác hải quân',
      'Cuộc cách mạng Thiết giáp hạm toàn pháo lớn HMS Dreadnought (1906) với 10 pháo 305 mm và động cơ tua-bin hơi nước làm lỗi thời mọi tàu chiến cũ chỉ sau 1 đêm',
      'Tàu sân bay bọc thép boong bay, hệ thống định vị ngầm Sonar ASDIC & radar hàng hải săn tàu ngầm U-Boat trong Thế chiến II',
    ],
    tacticalDoctrine:
      'Học thuyết "Tiêu chuẩn Hai Cường quốc" (Two-Power Standard: hạm đội Anh luôn phải mạnh hơn hai hải quân đứng thứ 2 và thứ 3 thế giới cộng lại!) và tinh thần công kích quyết liệt kiểu Nelson ("Không hạm trưởng nào mắc sai lầm nếu đưa tàu của mình áp sát ngang mạn tàu địch").',
    combatRatings: {
      mobility: 93,
      firepower: 97,
      defense: 92,
      discipline: 96,
      logistics: 99,
    },
    greatestVictories: [
      'Đại hải chiến Mũi Trafalgar (21/10/1805): 27 tàu Anh của Đô đốc Horatio Nelson chọc thủng đội hình tiêu diệt liên hạm đội 33 tàu Pháp – Tây Ban Nha mà không mất một tàu nào, xác lập 100 năm Pax Britannica.',
      'Phong tỏa nghẹt thở Đức trong Thế chiến I (Hải chiến Jutland 1916), đánh chìm thiết giáp hạm Bismarck (1941), thắng Trận Đại Tây Dương và chiến dịch vượt 12.800 km thu hồi Falklands (1982).',
    ],
    achillesHeelOrDecline:
      'Sau Thế chiến II, gánh nặng tài chính hậu chiến và sự trỗi dậy của siêu hạm đội tàu sân bay Hải quân Hoa Kỳ chuyển giao ngôi vị hải quân số 1 thế giới sang Washington.',
    historicalLegacy:
      'Định hình luật hàng hải quốc tế, kinh tuyến gốc Greenwich, triệt xóa nạn buôn nô lệ xuyên Đại Tây Dương thế kỷ 19 và khai sinh công nghệ tàu chiến thép hiện đại.',
    imageUrl: '/images/armies/british-royal-navy.jpg',
    imageCaption:
      'Kiệt tác hội họa hàng hải của Clarkson Stanfield khắc họa các chiến hạm tuyến 3 tầng pháo của Hải quân Hoàng gia Anh trong Đại hải chiến Trafalgar (1805).',
    imageSource: 'William Clarkson Stanfield / National Maritime Museum Greenwich (Wikimedia Commons)',
    relatedWarIds: ['napoleonic-wars', 'world-war-i', 'world-war-ii', 'falklands-war'],
    relatedCommanderIds: ['horatio-nelson'],
  },
  {
    id: 'soviet-red-army',
    shortName: 'Hồng Quân Công Nông Liên Xô (RKKA)',
    name: 'Hồng Quân Công Nông Liên Xô (RKKA / Quân Đội Xô Viết)',
    originalName: "Workers' and Peasants' Red Army (Рабоче-крестьянская Красная армия)",
    mottoOrNickname: '"Tổ Quốc Mẹ Gọi — Lực Lượng Lục Quân Thiết Giáp – Pháo Binh Khổng Lồ Đập Tan Chủ Nghĩa Phát Xít"',
    polityName: 'Liên bang Cộng hòa Xã hội Chủ nghĩa Xô viết (Liên Xô)',
    flagCode: 'ussr',
    eraId: 'twentieth-century',
    category: 'combined-modern',
    activePeriod: '1918 – 1991',
    startYear: 1918,
    endYear: 1991,
    peakStrength: '11.365.000 quân tại ngũ tháng 5/1945 (tổng cộng ~34,5 triệu lượt người phục vụ trong Thế chiến II)',
    unitStructure:
      'Đại bản doanh Tối cao Stavka điều phối các Cụm Phương diện quân (Fronts — tương đương Cụm Tập đoàn quân 500.000–1.000.000 quân), Tập đoàn quân Xe tăng Cận vệ (Guards Tank Armies), Sư đoàn Pháo binh Đột phá và Tập đoàn quân Không quân chiến thuật đi kèm.',
    recruitmentAndTraining:
      'Trải qua thử thách sinh tử mùa hè – đông 1941, sơ tán hơn 1.500 nhà máy quốc phòng về dãy Ural trong giá tuyết để sản xuất 84.000 xe tăng T-34, đào tạo nên thế hệ các Nguyên soái bậc thầy chiến dịch như Zhukov, Vasilevsky, Rokossovsky, Konev và 800.000 nữ quân nhân Hồng quân chiến đấu trực tiếp (bắn tỉa, phi công, quân y, phòng không).',
    signatureWeapons: [
      'Xe tăng hạng trung huyền thoại T-34/76 & T-34/85 (giáp nghiêng chống đạn, xích rộng đi tuyết bùn, hỏa lực mạnh và dễ sản xuất hàng loạt nhất Thế chiến II) cùng tăng hạng nặng IS-2',
      'Pháo phản lực phóng loạt BM-13 Katyusha ("Đàn Organ của Stalin") dội bão lửa hủy diệt hàng km² công sự chỉ trong 10 giây',
      'Cường kích bọc thép Il-2 Sturmovik ("Xe tăng bay"), tiểu liên PPSh-41 & hậu duệ AK-47 sau chiến tranh',
    ],
    tacticalDoctrine:
      'Đỉnh cao Học thuyết Tác chiến Chiều sâu (Deep Battle / Glubokaya Operatsiya) kết hợp Nghi binh Chiến lược (Maskirovka): dùng mật độ pháo binh siêu cao (250–300 khẩu pháo/km chính diện!) đập vỡ tuyến đầu, rồi tung các Tập đoàn quân Xe tăng thọc sâu 200–400 km đánh sập hậu phương, đường sắt và sở chỉ huy địch.',
    combatRatings: {
      mobility: 93,
      firepower: 99,
      defense: 94,
      discipline: 92,
      logistics: 94,
    },
    greatestVictories: [
      'Bảo vệ Moscow (12/1941), đại thắng bước ngoặt Stalingrad (1942–1943), đại chiến xe tăng lớn nhất lịch sử tại vòng cung Kursk (07/1943).',
      'Chiến dịch siêu quy mô Bagration (06/1944 – xóa sổ Cụm Tập đoàn quân Trung tâm Đức), Công phá Berlin cắm cờ Chiến thắng trên nóc Reichstag (05/1945) và Chiến dịch Mãn Châu đánh tan 1 triệu quân Quan Đông Nhật trong 11 ngày (08/1945).',
    ],
    achillesHeelOrDecline:
      'Thiệt hại nhân mạng khổng lồ giai đoạn đầu chiến tranh (1939–1941) sau các đợt thanh trừng sĩ quan cuối thập niên 1930; cuối Chiến tranh Lạnh gặp khó khăn trong chiến tranh du kích núi cao Afghanistan (1979–1989) trước khi Liên Xô giải thể năm 1991.',
    historicalLegacy:
      'Tiêu diệt tới ~75–80% tổng sinh lực quân sự của Đức Quốc xã trên Mặt trận Phía Đông, giữ vai trò trụ cột quyết định cứu nhân loại khỏi ách thống trị Phát xít.',
    imageUrl: '/images/armies/soviet-red-army.jpg',
    imageCaption:
      'Bức ảnh biểu tượng lịch sử thế kỷ 20: Chiến sĩ Hồng quân Liên Xô cắm Quốc kỳ Chiến thắng trên nóc Tòa nhà Quốc hội Đức Reichstag tại Berlin (05/1945).',
    imageSource: 'Yevgeny Khaldei Historical War Photography / Wikimedia Commons',
    relatedWarIds: ['world-war-ii', 'winter-war-finland-1939', 'soviet-japanese-manchuria-1945'],
    relatedCommanderIds: ['georgy-zhukov', 'aleksandr-vasilevsky'],
  },
  {
    id: 'vietnam-peoples-army',
    shortName: 'Quân Đội Nhân Dân Việt Nam ("Bộ Đội Cụ Hồ")',
    name: 'Quân Đội Nhân Dân Việt Nam ("Bộ Đội Cụ Hồ")',
    originalName: "Vietnam People's Army (Quân Đội Nhân Dân Việt Nam)",
    mottoOrNickname: '"Trung với Đảng, hiếu với dân, sẵn sàng chiến đấu hy sinh vì độc lập, tự do của Tổ quốc... Nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng!"',
    polityName: 'Việt Nam Dân chủ Cộng hòa / Cộng hòa Xã hội Chủ nghĩa Việt Nam',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    category: 'combined-modern',
    activePeriod: '22/12/1944 – Hiện tại (12/2026)',
    startYear: 1944,
    endYear: 2026,
    peakStrength: 'Từ 34 chiến sĩ buổi đầu thành lập (1944) phát triển thành trên 1,2 triệu quân chủ lực hiệp đồng & hàng triệu dân quân tự vệ trong kháng chiến; hiện đại hóa tinh – gọn – mạnh năm 2026',
    unitStructure:
      'Ba thứ quân gắn kết hữu cơ trong Thế trận Quốc phòng Toàn dân: Bộ đội Chủ lực (các Quân đoàn cơ động chiến lược, Quân chủng Phòng không – Không quân, Hải quân, Biên phòng, Cảnh sát biển, Tác chiến Không gian mạng, Binh chủng Đặc công, Tăng Thiết giáp, Pháo binh – Tên lửa...) + Bộ đội Địa phương + Dân quân Tự vệ.',
    recruitmentAndTraining:
      'Được Chủ tịch Hồ Chí Minh sáng lập, giáo dục và rèn luyện (tiền thân là Đội Việt Nam Tuyên truyền Giải phóng quân thành lập ngày 22/12/1944 tại rừng Trần Hưng Đạo, Cao Bằng do đồng chí Võ Nguyên Giáp chỉ huy): từ nhân dân mà ra, vì nhân dân mà chiến đấu, kỷ luật tự giác nghiêm minh gắn bó cá – nước với đồng bào.',
    signatureWeapons: [
      'Từ súng kíp, mã tấu, xe đạp thồ 300 kg và giao thông hào siết cổ tập đoàn cứ điểm tại Điện Biên Phủ (1954) đến tuyến đường vận tải chiến lược huyền thoại Trường Sơn – Hồ Chí Minh (20.000 km đường bộ & đường ống xăng dầu xuyên đại ngàn)',
      'Lưới lửa Phòng không Nhân dân nhiều tầng độc nhất thế giới (tên lửa SAM-2 cải tiến chống nhiễu bắn hạ Pháo đài bay B-52, tiêm kích MiG-21, pháo cao xạ) & nghệ thuật Đặc công hóa trang – luồn sâu',
      'Giai đoạn hiện đại hóa đến 12/2026: Tàu ngầm Kilo, hộ vệ hạm tên lửa Gepard, tiêm kích đa năng Su-30MK2, tổ hợp tên lửa bờ – phòng không, radar – UAV và xe chiến đấu bộ binh XCB-01 do công nghiệp quốc phòng Việt Nam tự chủ chế tạo',
    ],
    tacticalDoctrine:
      'Đỉnh cao học thuyết Chiến tranh Nhân dân Việt Nam thời đại mới: kết hợp chiến tranh du kích rộng khắp với tác chiến chính quy hiệp đồng binh chủng quy mô lớn ("Đánh chắc, tiến chắc"; "Nắm thắt lưng địch mà đánh"; "Thần tốc, táo bạo, bất ngờ, chắc thắng").',
    combatRatings: {
      mobility: 95,
      firepower: 91,
      defense: 97,
      discipline: 99,
      logistics: 98,
    },
    greatestVictories: [
      'Đại thắng Điện Biên Phủ (07/05/1954) "lừng lẫy năm châu, chấn động địa cầu", đặt dấu chấm hết cho chủ nghĩa thực dân cũ trên toàn thế giới.',
      'Chiến thắng "Hà Nội – Điện Biên Phủ trên không" (12/1972 – bắn rơi 34 pháo đài bay B-52) và Chiến dịch Hồ Chí Minh lịch sử (30/04/1975) thu non sông về một mối.',
      'Bảo vệ vững chắc biên giới Tây Nam, cứu nhân dân Campuchia thoát họa diệt chủng Khmer Đỏ (01/1979) và bảo vệ biên giới phía Bắc Tổ quốc (1979–1989).',
    ],
    achillesHeelOrDecline:
      'Đang hoạt động vững mạnh — bước vào giai đoạn xây dựng Quân đội Nhân dân Việt Nam cách mạng, chính quy, tinh nhuệ, hiện đại, tham gia tích cực Lực lượng Gìn giữ Hòa bình Liên Hợp Quốc và bảo vệ chủ quyền biển đảo, biên cương Tổ quốc năm 2026.',
    historicalLegacy:
      'Trở thành hình mẫu kinh điển toàn cầu của thế kỷ 20 về một dân tộc yêu chuộng hòa bình dùng trí tuệ, ý chí quật cường và nghệ thuật chiến tranh nhân dân đánh bại những đế quốc quân sự hùng mạnh bậc nhất thế giới.',
    imageUrl: '/images/armies/vietnam-peoples-army.jpg',
    imageCaption:
      'Khoảnh khắc lịch sử chiều ngày 07/05/1954: Các chiến sĩ Quân đội Nhân dân Việt Nam phất cao lá cờ "Quyết chiến – Quyết thắng" trên nóc hầm tướng De Castries tại Điện Biên Phủ.',
    imageSource: 'Tư liệu Bảo tàng Lịch sử Quân sự Việt Nam / Wikimedia Commons',
    relatedWarIds: [
      'first-indochina-dien-bien-phu',
      'vietnam-war',
      'southwest-border-khmer-rouge-1979',
      'northern-border-defense-war-1979',
    ],
    relatedCommanderIds: ['vo-nguyen-giap', 'van-tien-dung', 'le-trong-tan'],
  },
  {
    id: 'modern-tier1-special-forces',
    shortName: 'Đặc Nhiệm Đương Đại (SAS • SEALs • Đặc Công)',
    name: 'Các Lực Lượng Đặc Nhiệm Tinh Nhuệ Đương Đại (SAS • Navy SEALs • Spetsnaz • Đặc Công)',
    originalName: 'Modern Tier-1 Special Operations Forces (SAS, U.S. Navy SEALs/Delta, Spetsnaz, Đặc Công Việt Nam)',
    mottoOrNickname: '"Ai Dám Thì Thắng" (Who Dares Wins — SAS) • "Xuất Quỷ Nhập Thần" (Đặc Công)',
    polityName: 'Các Cường quốc Quân sự & Quốc gia Hiện đại (Anh, Mỹ, Nga, Việt Nam, Israel...)',
    flagCode: 'uk',
    eraId: 'twenty-first-century',
    category: 'special-elite',
    activePeriod: '1941 – Hiện tại (12/2026)',
    startYear: 1941,
    endYear: 2026,
    peakStrength: 'Các phân đội tác chiến nhỏ 4 – 16 chiến sĩ tinh nhuệ bậc nhất được tuyển lọc với tỷ lệ chọi < 5% từ toàn quân',
    unitStructure:
      'Tổ/Phân đội nhỏ đa năng tự chủ hoàn toàn (Trưởng nhóm, Chuyên gia Vũ khí, Phá hoại – Mìn, Thông tin vệ tinh – Trinh sát JTAC gọi hỏa lực không quân và Quân y phẫu thuật chiến trường), hoạt động sâu hàng trăm km sau chiến tuyến.',
    recruitmentAndTraining:
      'Khởi nguồn từ Lữ đoàn SAS Anh của David Stirling tại sa mạc Bắc Phi (1941), Người nhái UDT/SEALs Mỹ và Binh chủng Đặc công Việt Nam ("đặc biệt tinh nhuệ, lấy ít đánh nhiều"): vượt qua Tuần lễ Địa ngục (Hell Week), nhảy dù HALO/HAHO từ độ cao 10.000 m, lặn kín tuần hoàn không bọt khí và ngụy trang tiềm nhập tuyệt đối.',
    signatureWeapons: [
      'Kính nhìn đêm 4 ống toàn cảnh GPNVG-18 & cảm biến ảnh nhiệt kết hợp thông tin liên lạc vệ tinh mã hóa thời gian thực',
      'Súng carbine giảm thanh mô-đun, mìn định hướng thông minh, tàu ngầm mini chở người nhái SDV & trực thăng tàng hình đêm',
      'Nghệ thuật ngụy trang hòa mình vào đất cát, cỏ cây vượt qua mọi hàng rào kẽm gai – cảm biến mà không để lại dấu vết của Đặc công Việt Nam',
    ],
    tacticalDoctrine:
      'Thay vì dàn hàng vạn quân công kích tốn kém, dùng một mũi kim phẫu thuật chính xác cao trong đêm tối đánh tê liệt trực tiếp đầu não chỉ huy, sân bay, kho đạn, radar phòng không hoặc giải cứu con tin chỉ trong vài phút.',
    combatRatings: {
      mobility: 98,
      firepower: 92,
      defense: 84,
      discipline: 100,
      logistics: 94,
    },
    greatestVictories: [
      'SAS đột kích phá hủy hơn 300 máy bay Đức – Ý ngay trên sân bay Bắc Phi (1941–1943) & Chiến dịch giải cứu con tin Đại sứ quán Iran tại London (Operation Nimrod 1980).',
      'Binh chủng Đặc công Việt Nam đánh sân bay Biên Hòa, Tân Sơn Nhất, kho xăng Nhà Bè và đánh chìm tàu sân bay chở máy bay USNS Card ngay tại cảng Sài Gòn (1964).',
      'Các chiến dịch chống khủng bố xuyên biên giới thế kỷ 21 của JSOC / SEAL Team Six & Delta Force.',
    ],
    achillesHeelOrDecline:
      'Không được thiết kế để giữ đất dài ngày hay đối đầu trực diện hỏa lực pháo binh – xe tăng hạng nặng nếu bị lộ vị trí và mất ưu thế yểm trợ đường không.',
    historicalLegacy:
      'Làm thay đổi vĩnh viễn diện mạo chiến tranh hiện đại sang các chiến dịch phản ứng nhanh, tình báo thời gian thực và tác chiến phi đối xứng chính xác cao.',
    imageUrl: '/images/armies/modern-tier1-special-forces.jpg',
    imageCaption:
      'Biệt đội Đặc nhiệm Chiến thuật Không quân – Liên quân trang bị kính nhìn đêm, thông tin vệ tinh và thiết bị chỉ thị mục tiêu chính xác thế kỷ 21.',
    imageSource: 'U.S. Air Force Special Operations Command Official Archive (Wikimedia Commons)',
    relatedWarIds: ['world-war-ii', 'vietnam-war', 'afghanistan-war-2001'],
    relatedCommanderIds: [],
  },
  {
    id: 'autonomous-drone-multidomain-forces',
    shortName: 'Binh Chủng Không Người Lái UAV/USV & AI',
    name: 'Binh Chủng Hệ Thống Không Người Lái (UAV/USV) & Lực Lượng Tác Chiến Đa Miền – AI',
    originalName: '21st-Century Unmanned Systems Forces (USF), Cyber & AI-ISR Multi-Domain Units',
    mottoOrNickname: '"Bầu Trời Trong Suốt — Cuộc Cách Mạng Quân Sự Lớn Nhất Từ Sau Thuốc Súng & Hạt Nhân"',
    polityName: 'Các Quân đội Tiên phong Thế kỷ 21 (Mỹ, Trung Quốc, Nga, Ukraine, Israel, Thổ Nhĩ Kỳ...)',
    flagCode: 'nato',
    eraId: 'twenty-first-century',
    category: 'special-elite',
    activePeriod: '2020 – Hiện tại (12/2026)',
    startYear: 2020,
    endYear: 2026,
    peakStrength: 'Sản lượng 4–6 triệu UAV FPV/năm trên các chiến trường điểm nóng 2024–2026 & các Quân chủng Hệ thống Không người lái độc lập đầu tiên trong lịch sử (thành lập 2024–2025)',
    unitStructure:
      'Mô hình Binh chủng Hệ thống Không người lái độc lập (như Unmanned Systems Forces – USF thành lập 2024 và các Lữ đoàn UAV/Robot chiến thuật): Tổ trinh sát UAV cánh bằng tầm cao + Tổ điều khiển FPV/Cáp quang chống nhiễu + Phi đội Xuồng tự sát hàng hải USV + Trung tâm chỉ huy tổng hợp dữ liệu vệ tinh – AI thời gian thực.',
    recruitmentAndTraining:
      'Tuyển chọn thế hệ kỹ sư phần mềm, chuyên gia tác chiến điện tử (EW), người điều khiển FPV phản xạ siêu tốc và sĩ quan tham mưu dữ liệu số; chu kỳ cải tiến phần cứng – thuật toán trên chiến trường diễn ra chỉ theo từng 2–3 tuần!',
    signatureWeapons: [
      'Drone góc nhìn thứ nhất FPV mang đầu đạn lõm chống tăng & Drone điều khiển qua cuộn cáp quang siêu mảnh dài 15–25 km miễn nhiễm hoàn toàn với mọi hệ thống gây nhiễu điện từ!',
      'Đạn tuần kích tầm xa (Lancet, Shahed, Switchblade), UAV trinh sát – tấn công MALE (MQ-9 Reaper, TB2, Wing Loong) & Xuồng không người lái mặt nước/ngầm (Sea Baby, Magura V5)',
      'Hệ thống tác chiến điện tử phổ rộng, vũ khí vi ba – laser phòng không tầm cực gần (Iron Beam) & phần mềm chỉ huy chiến trường hỗ trợ AI',
    ],
    tacticalDoctrine:
      'Biến vùng 15–30 km hai bên tiền tuyến thành "vùng xám trong suốt 24/24" nơi mọi xe tăng hay tốp bộ binh di chuyển đều bị phát hiện trong vài chục giây: dùng bầy đàn thiết bị giá chỉ 500–2.000 USD vô hiệu hóa khí tài bọc thép hoặc chiến hạm trị giá hàng chục đến hàng trăm triệu USD.',
    combatRatings: {
      mobility: 99,
      firepower: 96,
      defense: 78,
      discipline: 90,
      logistics: 95,
    },
    greatestVictories: [
      'Cuộc chiến Nagorno-Karabakh (2020) mở màn kỷ nguyên UAV chế áp hệ thống phòng không truyền thống.',
      'Chiến trường Nga – Ukraine (2022–2026): Hàng triệu UAV FPV/Cáp quang gây ra hơn 65–70% tổng thiệt hại phương tiện cơ giới hai bên, trong khi xuồng không người lái USV buộc cả Hạm đội Biển Đen phải tái bố trí căn cứ.',
      'Các chiến dịch phòng không đa tầng đánh chặn hàng trăm UAV – tên lửa đồng loạt tại Trung Đông giai đoạn 2024–2026.',
    ],
    achillesHeelOrDecline:
      'Cuộc chạy đua mèo vờn chuột khốc liệt với tác chiến điện tử (EW), lưới thép lồng bảo vệ, pháo phòng không đạn nổ mảnh lập trình và vũ khí năng lượng định hướng laser/vi ba công suất cao.',
    historicalLegacy:
      'Đang viết lại toàn bộ học thuyết biên chế lục quân, hải quân, phòng không và đạo đức chiến tranh tự hành của thế giới tính đến tháng 12/2026.',
    imageUrl: '/images/armies/autonomous-drone-multidomain-forces.jpg',
    imageCaption:
      'Máy bay chiến đấu không người lái trinh sát – tấn công dẫn đường vệ tinh cất cánh làm nhiệm vụ tác chiến đa miền thế kỷ 21.',
    imageSource: 'UK Ministry of Defence / Modern Unmanned Warfare Archive (Wikimedia Commons)',
    relatedWarIds: [
      'nagorno-karabakh-2020',
      'russia-ukraine-war',
      'iran-israel-us-wars-2025-2026',
    ],
    relatedCommanderIds: [],
  },
];

export const FAMOUS_ARMIES: FamousArmyRecord[] = [
  ...BASE_FAMOUS_ARMIES,
  ...EXTRA_FAMOUS_ARMIES,
].sort((a, b) => a.startYear - b.startYear);

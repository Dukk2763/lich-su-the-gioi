import type { BattleFormationRecord } from './battleFormations';

export const EXTRA_BATTLE_FORMATIONS: BattleFormationRecord[] = [
  // ======================== 3. PHƯƠNG TRẬN & ĐỘI HÌNH PHƯƠNG TÂY CỔ – CẬN ĐẠI (8 TRẬN ĐỒ) ========================
  {
    id: 'phalanx-hammer-and-anvil',
    shortName: 'Phương Trận Sarissa "Chiếc Đe Và Cây Búa"',
    name: 'Phương Trận Giáo Dài Sarissa & Mũi Nêm Thiết Kỵ ("Học Thuyết Chiếc Đe Và Cây Búa")',
    originalOrAltName: 'Macedonian Sarissa Phalanx — Hammer and Anvil (Pezhetairoi & Hetairoi)',
    category: 'western-classical',
    eraId: 'classical',
    flagCode: 'macedon',
    originAndStrategists: 'Vua Philip II & Alexander Đại đế (Vương quốc Macedonia, 359 – 323 TCN)',
    activePeriod: 'Thế kỷ 4 – 2 TCN',
    startYear: -359,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng rộng phẳng (như bình nguyên Gaugamela, Chaeronea) giúp khối giáo 16×16 giữ hàng thẳng tắp',
    corePrinciple:
      'Phân công hai vai trò hoàn toàn tách biệt: Khối bộ binh giáo dài 6 mét không cần chạy nhanh đuổi giặc mà chỉ đóng vai "Chiếc Đe Thép" ghim cứng toàn bộ mặt trước địch; còn Thiết kỵ Chiến hữu cơ động tốc độ cao ở cánh phải đóng vai "Cây Búa Tạ" vòng ra đập nát điểm khớp nối hoặc sau lưng địch.',
    formationStructure:
      'Trung tâm: Các Syntagma vuông 16×16 hàng cầm trường thương Sarissa 6 m (5 hàng đầu hạ ngang nhô ra trước mặt hàng 1). Khớp nối sườn phải: 3.000 Khiên binh cơ động Hypaspists bảo vệ hông Phalanx. Đầu nhọn cánh phải: Thiết kỵ Hetairoi xếp đội hình tam giác. Cánh trái: Kỵ binh Thessaly phòng ngự giữ sườn.',
    strengths: [
      'Không một bộ binh hay kỵ binh nào trên thế giới cổ đại có thể đâm xuyên trực diện bức tường 5 lớp mũi giáo dài 6 mét từ phía trước.',
      'Giải phóng hoàn toàn kỵ binh khỏi nhiệm vụ giữ tuyến để dồn 100% xung lực vào một điểm đột phá duy nhất.',
    ],
    weaknessesAndCounters:
      'Sườn và lưng của khối Phalanx cực kỳ dễ tổn thương vì xoay trở giáo 6 m rất chậm; trên đồi đá gồ ghề (như trận Pydna 168 TCN), khối giáo bị tách khe hở tạo cơ hội cho lính Lê dương La Mã cầm khiên Scutum và kiếm ngắn Gladius luồn sát người chém gục.',
    famousBattlesApplied: [
      'Trận Chaeronea (338 TCN) & Đại chiến Gaugamela (01/10/331 TCN): Alexander nhử kỵ binh Ba Tư dạt sang phải mở toang khoảng trống, rồi dẫn mũi nêm Hetairoi lao thẳng vào sa giá Đại Vương Darius III.',
    ],
    relatedWarIds: ['alexander-conquests'],
    relatedCommanderIds: ['alexander-the-great'],
    phases: [
      {
        phaseTitle: '1. Dàn trận Bậc thang Lệch phải',
        tacticalNote:
          'Khối Phương trận Sarissa dàn ngang làm Chiếc Đe ở trung tâm; Alexander dẫn Thiết kỵ Chiến hữu Hetairoi ở cánh phải hơi nhích sang ngang kéo giãn cánh trái Ba Tư.',
        units: [
          { id: 'p-enemy-L', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Ba Tư', x: 150, y: 80, w: 110, h: 34 },
          { id: 'p-enemy-C', side: 'enemy', kind: 'infantry', label: 'Đại quân Darius III', x: 320, y: 78, w: 180, h: 38 },
          { id: 'p-enemy-R', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Bactria', x: 505, y: 82, w: 110, h: 34 },
          { id: 'p-ally-L', side: 'ally', kind: 'cavalry', label: 'Kỵ Thessaly (Giữ sườn)', x: 125, y: 255, w: 115, h: 34 },
          { id: 'p-ally-C', side: 'ally', kind: 'pikemen', label: 'Chiếc Đe Phalanx Sarissa', x: 305, y: 242, w: 195, h: 42 },
          { id: 'p-ally-H', side: 'ally', kind: 'infantry', label: 'Hypaspists', x: 445, y: 230, w: 72, h: 32 },
          { id: 'p-ally-R', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Búa Thiết kỵ Alexander', x: 540, y: 215, w: 96, h: 46 },
        ],
        arrows: [
          { from: [305, 218], to: [315, 130], side: 'ally', label: 'Tiến ghim địch' },
          { from: [540, 190], to: [585, 145], side: 'ally', label: 'Kéo giãn cánh địch' },
        ],
      },
      {
        phaseTitle: '2. Chiếc Đe Ghim Chặt – Mở Khe Hở Địch',
        tacticalNote:
          'Rừng giáo 6 m của Phalanx khóa cứng toàn bộ trung quân Ba Tư; kỵ binh cánh trái Ba Tư đuổi theo Alexander sang bên phải làm rách một khe hở chí tử bên sườn trung quân Darius.',
        units: [
          { id: 'p-enemy-L', side: 'enemy', kind: 'cavalry', label: 'Kỵ Ba Tư giữ cánh', x: 135, y: 150, w: 110, h: 34 },
          { id: 'p-enemy-C', side: 'enemy', kind: 'infantry', label: 'Trung quân bị ghim cứng', x: 305, y: 132, w: 180, h: 38 },
          { id: 'p-enemy-R', side: 'enemy', kind: 'cavalry', label: 'Bị kéo tách sang phải!', x: 548, y: 118, w: 108, h: 34 },
          { id: 'p-ally-L', side: 'ally', kind: 'cavalry', label: 'Parmenion cầm chân', x: 135, y: 205, w: 115, h: 34 },
          { id: 'p-ally-C', side: 'ally', kind: 'pikemen', label: 'Chiếc Đe Sarissa khóa chặt', x: 305, y: 178, w: 195, h: 42 },
          { id: 'p-ally-H', side: 'ally', kind: 'infantry', label: 'Hypaspists bịt khe', x: 440, y: 172, w: 80, h: 32 },
          { id: 'p-ally-R', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Mũi nêm bẻ ngoặt 90°', x: 520, y: 175, w: 96, h: 46 },
        ],
        arrows: [
          { from: [505, 95], to: [565, 108], side: 'enemy', dashed: true },
          { from: [520, 155], to: [435, 118], curve: [490, 120], side: 'ally', label: 'Đâm xuyên khe hở!' },
        ],
      },
      {
        phaseTitle: '3. Cây Búa Đập Vỡ Trung Tâm Chỉ Huy',
        tacticalNote:
          'Mũi nêm Thiết kỵ Hetairoi lao thẳng qua khe hở vào sau lưng trung quân Ba Tư và chiến xa của Darius III, nghiền nát quân địch giữa Cây Búa kỵ binh và Chiếc Đe rừng giáo!',
        units: [
          { id: 'p-enemy-L', side: 'enemy', kind: 'cavalry', label: 'Cánh địch rút chạy', x: 120, y: 115, w: 105, h: 32 },
          { id: 'p-enemy-C', side: 'enemy', kind: 'infantry', label: 'Trung quân vỡ nát trên Đe', x: 305, y: 136, w: 170, h: 38 },
          { id: 'p-enemy-R', side: 'enemy', kind: 'cavalry', label: 'Cô lập ngoài rìa', x: 560, y: 125, w: 100, h: 32 },
          { id: 'p-ally-L', side: 'ally', kind: 'cavalry', label: 'Kỵ Thessaly phản công', x: 135, y: 175, w: 115, h: 34 },
          { id: 'p-ally-C', side: 'ally', kind: 'pikemen', label: 'Chiếc Đe đẩy tới', x: 305, y: 178, w: 195, h: 42 },
          { id: 'p-ally-R', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Búa tạ đánh sau lưng!', x: 380, y: 92, w: 110, h: 44 },
        ],
        arrows: [
          { from: [380, 108], to: [315, 128], side: 'ally', label: 'Búa đập xuống Đe' },
          { from: [305, 160], to: [305, 145], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'oblique-order-echelon',
    shortName: 'Đội Hình Tiến Công Chéo Lệch Cánh (Oblique Order)',
    name: 'Đội Hình Tiến Công Chéo Lệch Cánh — Từ Chối Cánh Yếu, Dồn Lực Đập Gãy Cánh Chủ Lực',
    originalOrAltName: 'Oblique Order / Schiefe Schlachtordnung (Leuctra 371 TCN & Leuthen 1757)',
    category: 'western-classical',
    eraId: 'early-modern',
    flagCode: 'prussia',
    originAndStrategists: 'Đại tướng Epaminondas (Thebes, 371 TCN) & Vua Phổ Frederick II Đại đế (Leuthen, 1757)',
    activePeriod: '371 TCN – Thế kỷ 19',
    startYear: -371,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng có gò đồi che khuất tầm nhìn giúp giấu cuộc điều quân dồn sang một cánh',
    corePrinciple:
      'Làm thế nào để đạo quân 35.000 người thắng đạo quân 66.000 người? Đừng bao giờ rải đều quân song song 1 đối 2 trên toàn mặt trận! Hãy lùi hẳn một cánh ra xa ("Refused Flank" — Từ chối giao chiến) để cầm chân nửa quân địch đứng nhìn, đồng thời dồn 70% tinh binh thành bậc thang nghiêng tạo ưu thế **4 đánh 1** nghiền nát một đầu mút sườn đối phương!',
    formationStructure:
      'Cánh xung kích (Cánh trái sâu 50 hàng của Epaminondas tại Leuctra, hoặc Cánh phải bậc thang Echelon của Frederick tại Leuthen): dày đặc tinh binh và pháo kỵ mã đi đầu. Trung quân & Cánh từ chối: xếp chéo lùi dần từng bậc 50–100 bước như bậc cầu thang để bảo vệ hông cánh xung kích mà không vướng vào giao chiến sớm.',
    strengths: [
      'Đảo ngược hoàn toàn tương quan quân số: bên ít quân hơn trên tổng thể lại trở thành bên đông gấp 3–4 lần ngay tại điểm va chạm quyết định.',
      'Khi một đầu cánh địch vỡ, toàn tuyến địch bị cuốn chiếu sụp đổ ngang như quân cờ domino (Rolling up the flank).',
    ],
    weaknessesAndCounters:
      'Đòi hỏi trình độ huấn luyện hành quân đổi hướng cực kỳ chuẩn xác (như lính Phổ) hoặc địa hình che khuất; nếu đối phương phát hiện sớm và kịp tung kỵ binh chém vào khoảng giữa lúc đang chuyển quân ngang (như Napoléon trừng phạt liên quân Nga – Áo tại Austerlitz 1805!) thì đội hình chéo sẽ gãy đôi.',
    famousBattlesApplied: [
      'Trận Leuctra (371 TCN): Đội Thánh Quân & khối sâu 50 hàng cánh trái Thebes đánh gục Vua Sparta.',
      'Tuyệt tác Leuthen (05/12/1757): Frederick Đại đế dùng đồi tuyết che mắt, chuyển 35.000 quân Phổ vòng ngang đánh sập sườn trái 66.000 quân Áo chỉ trong một buổi chiều.',
    ],
    relatedWarIds: ['peloponnesian-war', 'seven-years-war'],
    relatedCommanderIds: ['frederick-the-great'],
    phases: [
      {
        phaseTitle: '1. Nghi Binh Cánh Phải – Cơ Động Ngầm Sang Cánh Khác',
        tacticalNote:
          'Quân địch đông gấp đôi dàn hàng ngang dài chờ đợi; quân ta cho một đội kỵ binh nhỏ dương đông kích tây ở cánh phải địch trong khi toàn bộ chủ lực hành quân khuất sau dãy gò thấp sang sườn trái địch.',
        units: [
          { id: 'ob-en-R', side: 'enemy', kind: 'infantry', label: 'Cánh phải Địch (25.000)', x: 165, y: 88, w: 145, h: 36 },
          { id: 'ob-en-C', side: 'enemy', kind: 'infantry', label: 'Trung quân Địch (25.000)', x: 330, y: 88, w: 150, h: 36 },
          { id: 'ob-en-L', side: 'enemy', kind: 'infantry', label: 'Sườn trái Địch (16.000)', x: 495, y: 88, w: 130, h: 36 },
          { id: 'ob-al-feint', side: 'ally', kind: 'cavalry', label: 'Nghi binh cầm chân', x: 145, y: 215, w: 110, h: 32 },
          { id: 'ob-al-1', side: 'ally', kind: 'infantry', label: 'Thê đội 3 (Lùi xa)', x: 265, y: 278, w: 105, h: 32 },
          { id: 'ob-al-2', side: 'ally', kind: 'infantry', label: 'Thê đội 2 (Bậc thang)', x: 390, y: 252, w: 115, h: 34 },
          { id: 'ob-al-3', side: 'ally', kind: 'pikemen', label: 'Mũi Xung kích Chủ lực (70% lực)', x: 520, y: 222, w: 155, h: 44 },
        ],
        arrows: [
          { from: [145, 198], to: [155, 140], side: 'ally', dashed: true, label: 'Dương đông' },
          { from: [280, 260], to: [510, 210], side: 'ally', label: 'Hành quân dồn sang sườn' },
        ],
      },
      {
        phaseTitle: '2. Xếp Bậc Thang Chéo – 4 Đánh 1 Tại Đầu Mút Sườn',
        tacticalNote:
          'Các tiểu đoàn xếp thành bậc thang lệch (Echelon) tiến lên: cánh trái ta đứng rất xa ngoài tầm đạn ("từ chối giao chiến"), còn cánh phải dày đặc áp đảo 4 chọi 1 đập nát đầu sườn trái địch!',
        units: [
          { id: 'ob-en-R', side: 'enemy', kind: 'infantry', label: 'Đứng bất động nhìn!', x: 160, y: 88, w: 145, h: 36 },
          { id: 'ob-en-C', side: 'enemy', kind: 'infantry', label: 'Xoay hướng không kịp', x: 330, y: 92, w: 150, h: 36 },
          { id: 'ob-en-L', side: 'enemy', kind: 'infantry', label: 'Sườn trái vỡ vụn!', x: 495, y: 96, w: 125, h: 36 },
          { id: 'ob-al-1', side: 'ally', kind: 'infantry', label: 'Cánh từ chối (Ngoài tầm bắn)', x: 205, y: 255, w: 130, h: 32 },
          { id: 'ob-al-2', side: 'ally', kind: 'infantry', label: 'Bậc thang yểm hộ hông', x: 365, y: 198, w: 125, h: 34 },
          { id: 'ob-al-3', side: 'ally', kind: 'pikemen', label: 'Chủ lực + Pháo đập 4 chọi 1', x: 505, y: 145, w: 155, h: 44 },
        ],
        arrows: [
          { from: [515, 130], to: [495, 108], side: 'ally', label: 'Áp đảo cục bộ!' },
          { from: [375, 180], to: [430, 125], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Cuốn Chiếu Toàn Bộ Chiến Tuyến (Rolling Up the Line)',
        tacticalNote:
          'Sau khi đè bẹp sườn trái địch, chủ lực ta xoay vuông góc quét dọc theo chiều ngang hàng quân địch như cuốn chiếu, đánh sập lần lượt từng trung đoàn địch đang chen chúc rối loạn!',
        units: [
          { id: 'ob-en-R', side: 'enemy', kind: 'infantry', label: 'Tháo chạy dây chuyền', x: 175, y: 105, w: 135, h: 36 },
          { id: 'ob-en-C', side: 'enemy', kind: 'infantry', label: 'Bị bắn dọc sườn!', x: 315, y: 105, w: 140, h: 36 },
          { id: 'ob-al-1', side: 'ally', kind: 'cavalry', label: 'Kỵ binh Seydlitz truy kích', x: 235, y: 185, w: 135, h: 34 },
          { id: 'ob-al-2', side: 'ally', kind: 'infantry', label: 'Bậc thang khóa mặt trước', x: 350, y: 162, w: 135, h: 34 },
          { id: 'ob-al-3', side: 'ally', kind: 'pikemen', label: 'Xoay ngang cuốn chiếu!', x: 465, y: 105, w: 145, h: 44 },
        ],
        arrows: [
          { from: [440, 105], to: [250, 105], side: 'ally', label: 'Cuốn chiếu dọc sườn!' },
          { from: [245, 168], to: [215, 125], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'cannae-double-envelopment',
    shortName: 'Trận Trăng Khuyết Lõm Hợp Vây Hai Sườn (Cannae)',
    name: 'Đội Hình Trăng Khuyết Lồi Hóa Lõm — Hợp Vây Tiêu Diệt Toàn Diện Hai Sườn (Thế Trận Cannae)',
    originalOrAltName: 'Cannae Crescent & Double Envelopment (Pincer Movement — 216 TCN)',
    category: 'western-classical',
    eraId: 'classical',
    flagCode: 'carthage',
    originAndStrategists: 'Danh tướng Hannibal Barca (Thành Carthage — Đại chiến Cannae ngày 02/08/216 TCN)',
    activePeriod: '216 TCN – Mọi học viện quân sự hiện đại',
    startYear: -216,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng ven sông Aufidus hẹp một bên giúp khóa không gian cơ động của đại quân đối phương',
    corePrinciple:
      'Kiệt tác hoàn mỹ nhất lịch sử chiến thuật nhân loại khi lấy 50.000 quân bao vây tiêu diệt trọn vẹn 86.000 quân La Mã: thay vì đặt quân mạnh nhất ở trung tâm như thông lệ, Hannibal đặt quân mỏng hơn nhô lồi ra phía trước như cái cung giương ngược để **chủ động lùi dần tạo thành chiếc túi lõm khổng lồ**, hút toàn bộ khối đặc La Mã lao vào rồi dùng hai gọng kìm bộ binh nặng Libya + kỵ binh khép chặt nắp túi từ phía sau!',
    formationStructure:
      'Trung tâm lồi về phía địch: Bộ binh Gaul và Iberia xếp mỏng. Hai đầu trụ bản lề cực mạnh lùi lại phía sau: Trọng bộ binh tinh nhuệ Libya khoác giáp chiến lợi phẩm La Mã. Hai cánh ngoài cùng: Trọng kỵ binh Hispania–Gaul (trái) và Khinh kỵ binh Numidia (phải).',
    strengths: [
      'Biến chính sức mạnh đâm húc trung lộ đông đảo của kẻ địch thành động lực tự chui sâu vào chiếc rọ tử thần.',
      'Khi vòng vây khép kín 360 độ, 70.000 quân La Mã bị ép chặt đến mức những người đứng bên trong không còn khoảng trống để rút kiếm vung tay!',
    ],
    weaknessesAndCounters:
      'Cực kỳ nguy hiểm nếu trung tâm lùi quá nhanh bị đứt gãy hoàn toàn trước khi hai cánh kỵ binh kịp đánh thắng kỵ binh địch để quay lại khóa nắp túi (như thất bại khi bắt chước không trọn vẹn của một số tướng hậu thế).',
    famousBattlesApplied: [
      'Đại chiến Cannae (02/08/216 TCN — diệt 70.000 quân La Mã trong 1 chiều); Trận Cowpens (1781, Cách mạng Mỹ); Trận Tannenberg (1914) và Vòng vây Stalingrad – Chiến dịch Sao Thiên Vương (11/1942).',
    ],
    relatedWarIds: ['second-punic-war'],
    relatedCommanderIds: ['hannibal-barca', 'scipio-africanus'],
    phases: [
      {
        phaseTitle: '1. Bày Trận Cung Lồi Nhô Về Phía Địch',
        tacticalNote:
          'La Mã chất khối bộ binh siêu dày 86.000 quân định đâm xuyên trung tâm; Hannibal bày bộ binh Gaul–Iberia nhô lồi ở giữa, giấu hai cột trụ Libya tinh nhuệ ở hai bên và tung kỵ binh áp đảo hai cánh.',
        units: [
          { id: 'ca-en-L', side: 'enemy', kind: 'cavalry', label: 'Kỵ Đồng minh Ý', x: 115, y: 88, w: 95, h: 32 },
          { id: 'ca-en-C', side: 'enemy', kind: 'infantry', label: 'Khối Đặc 86.000 Quân La Mã', x: 320, y: 88, w: 250, h: 48 },
          { id: 'ca-en-R', side: 'enemy', kind: 'cavalry', label: 'Kỵ La Mã', x: 525, y: 88, w: 95, h: 32 },
          { id: 'ca-al-kL', side: 'ally', kind: 'cavalry', label: 'Trọng kỵ Hasdrubal', x: 105, y: 225, w: 105, h: 36 },
          { id: 'ca-al-libL', side: 'ally', kind: 'pikemen', label: 'Trụ Libya Trái', x: 198, y: 248, w: 86, h: 36 },
          { id: 'ca-al-C', side: 'ally', kind: 'infantry', shape: 'arc', label: 'Cung Lồi Gaul – Iberia', x: 320, y: 192, w: 175, h: 38 },
          { id: 'ca-al-libR', side: 'ally', kind: 'pikemen', label: 'Trụ Libya Phải', x: 442, y: 248, w: 86, h: 36 },
          { id: 'ca-al-kR', side: 'ally', kind: 'cavalry', label: 'Kỵ Numidia', x: 535, y: 225, w: 105, h: 36 },
        ],
        arrows: [
          { from: [320, 114], to: [320, 170], side: 'enemy', label: 'Đâm thẳng trung tâm' },
          { from: [105, 205], to: [110, 110], side: 'ally', label: 'Quét kỵ địch' },
        ],
      },
      {
        phaseTitle: '2. Cung Lồi Biến Thành Túi Lõm Hút Địch',
        tacticalNote:
          'Hannibal trực tiếp đứng ở trung tâm điều khiển quân Gaul–Iberia vừa đánh vừa lùi chậm từng bước không vỡ hàng, biến vòm lồi thành chiếc túi lõm hút toàn bộ khối La Mã dồn cục vào giữa hai trụ Libya!',
        units: [
          { id: 'ca-en-C', side: 'enemy', kind: 'infantry', label: 'La Mã chen chúc lao sâu vào túi!', x: 320, y: 195, w: 210, h: 62 },
          { id: 'ca-al-libL', side: 'ally', kind: 'pikemen', label: 'Libya kẹp sườn trái', x: 172, y: 195, w: 80, h: 52 },
          { id: 'ca-al-C', side: 'ally', kind: 'infantry', shape: 'arc', label: 'Đáy túi lùi có kiểm soát', x: 320, y: 278, w: 210, h: 36 },
          { id: 'ca-al-libR', side: 'ally', kind: 'pikemen', label: 'Libya kẹp sườn phải', x: 468, y: 195, w: 80, h: 52 },
          { id: 'ca-al-kL', side: 'ally', kind: 'cavalry', label: 'Kỵ Hasdrubal vòng sau lưng', x: 255, y: 92, w: 135, h: 34 },
          { id: 'ca-al-kR', side: 'ally', kind: 'cavalry', label: 'Kỵ Numidia đuổi kỵ địch', x: 535, y: 112, w: 115, h: 32 },
        ],
        arrows: [
          { from: [320, 215], to: [320, 258], side: 'ally', dashed: true, label: 'Lùi nhử địch' },
          { from: [175, 195], to: [220, 195], side: 'ally' },
          { from: [465, 195], to: [420, 195], side: 'ally' },
          { from: [120, 120], to: [340, 92], curve: [210, 70], side: 'ally', label: 'Vòng khóa lưng' },
        ],
      },
      {
        phaseTitle: '3. Khép Kín Vòng Vây Kép 360° (Hủy Diệt Hoàn Toàn)',
        tacticalNote:
          'Kỵ binh Hasdrubal sau khi đánh đuổi kỵ binh hai cánh La Mã lập tức ập thẳng vào sau lưng khối bộ binh La Mã: chiếc túi khép kín bốn bề tiêu diệt 70.000 quân và 80 Nghị sĩ Viện Nguyên lão!',
        units: [
          { id: 'ca-en-C', side: 'enemy', kind: 'infantry', label: '70.000 quân La Mã kẹt cứng 360°', x: 320, y: 195, w: 170, h: 58 },
          { id: 'ca-al-top', side: 'ally', kind: 'cavalry', label: 'Kỵ binh Carthage khóa lưng!', x: 320, y: 112, w: 210, h: 34 },
          { id: 'ca-al-libL', side: 'ally', kind: 'pikemen', label: 'Trọng binh Libya ép trái', x: 182, y: 195, w: 82, h: 58 },
          { id: 'ca-al-libR', side: 'ally', kind: 'pikemen', label: 'Trọng binh Libya ép phải', x: 458, y: 195, w: 82, h: 58 },
          { id: 'ca-al-C', side: 'ally', kind: 'infantry', label: 'Đáy túi Gaul – Iberia bật ngược', x: 320, y: 276, w: 215, h: 36 },
        ],
        arrows: [
          { from: [320, 132], to: [320, 162], side: 'ally' },
          { from: [320, 256], to: [320, 228], side: 'ally' },
          { from: [225, 195], to: [252, 195], side: 'ally' },
          { from: [415, 195], to: [388, 195], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'roman-triplex-acies-testudo',
    shortName: 'Trận Bàn Cờ Tam Tuyến & Mai Rùa Testudo La Mã',
    name: 'Đội Hình Bàn Cờ Tam Tuyến (Triplex Acies) & Khóa Khiên Mai Rùa (Testudo) La Mã',
    originalOrAltName: 'Roman Quincunx Triplex Acies & Testudo Shield Tortoise',
    category: 'western-classical',
    eraId: 'classical',
    flagCode: 'rome-spqr',
    originAndStrategists: 'Camillus, Scipio Africanus, Gaius Marius & Julius Caesar (Cộng hòa – Đế quốc La Mã)',
    activePeriod: 'Thế kỷ 4 TCN – Thế kỷ 4 SCN',
    startYear: -340,
    terrainPreset: 'plain',
    idealTerrain: 'Phát huy uy lực vượt trội cả trên đồi gồ ghề (nơi Phalanx bị vỡ hàng) lẫn khi tiến sát chân tường thành dưới mưa tên',
    corePrinciple:
      'Thay vì một khối đặc cứng nhắc duy nhất như Phalanx Hy Lạp, Quân đoàn La Mã chia thành hàng chục ô vuông nhỏ xếp so le như **bàn cờ (Quincunx)** thành 3 tuyến chiều sâu: cho phép luân chuyển lính mệt lùi về nghỉ, lính khỏe tuyến 2 tiến lên thay thế ngay giữa trận đánh mà không làm đứt mặt trận!',
    formationStructure:
      'Tuyến 1 (Hastati / 4 Cohort đầu): Thanh niên sung sức phóng lao Pilum và giáp lá cà đầu tiên. Tuyến 2 (Principes / 3 Cohort giữa đứng so le che khe hở tuyến 1): Chiến binh dày dạn tuổi 30 tiếp ứng. Tuyến 3 (Triarii / 3 Cohort cựu binh dự bị quỳ một gối sau khiên): Chỉ xuất kích khi nguy cấp nhất ("Việc đã đến tay Triarii!"). Khi hứng mưa tên hoặc công thành: khóa khiên Scutum vuông kín đỉnh đầu và bốn cạnh thành Mai Rùa Testudo.',
    strengths: [
      'Độ đàn hồi chiến thuật phi thường: có thể co giãn vượt khe suối, đồi đá, tách Cohort xoay ngược 180 độ chống địch bọc hậu (như Caesar tại Pharsalus & Alesia) mà không cần mệnh lệnh phức tạp.',
      'Mai Rùa Testudo vững đến mức trong các buổi tập, xe ngựa nhẹ có thể chạy trên nóc khiên mà không sập!',
    ],
    weaknessesAndCounters:
      'Trên sa mạc mênh mông không vật che chắn (trận Carrhae 53 TCN), nếu khóa Mai Rùa chống kỵ cung thì đi quá chậm và lính ngạt nóng, lập tức bị Thiết kỵ Cataphract cầm thương dài đâm vỡ; nếu mở khiên đuổi theo thì lại hứng mưa tên.',
    famousBattlesApplied: [
      'Trận Zama (202 TCN — mở hành lang bàn cờ cho voi chiến Hannibal chạy lọt qua vô hại!), Trận Pydna (168 TCN — đánh gãy Phalanx Macedonia) và Trận Pharsalus (48 TCN — Caesar bố trí Tuyến thứ 4 bí mật đánh gục kỵ binh Pompey).',
    ],
    relatedWarIds: ['second-punic-war', 'gallic-wars', 'caesar-civil-war'],
    relatedCommanderIds: ['scipio-africanus', 'julius-caesar'],
    phases: [
      {
        phaseTitle: '1. Dàn Thế Bàn Cờ Tam Tuyến (Quincunx)',
        tacticalNote:
          'Mười Cohort / Maniple xếp thành 3 tuyến so le như bàn cờ đen trắng: Tuyến 1 tiến lên phóng hai loạt lao nặng Pilum làm cong gập và vô hiệu hóa hàng khiên địch.',
        units: [
          { id: 'ro-en', side: 'enemy', kind: 'pikemen', label: 'Tuyến Quân Địch / Pháo đài', x: 320, y: 78, w: 320, h: 40 },
          { id: 'ro-1a', side: 'ally', kind: 'infantry', label: 'Cohort I.1', x: 145, y: 175, w: 85, h: 32 },
          { id: 'ro-1b', side: 'ally', kind: 'infantry', label: 'Cohort I.2', x: 262, y: 175, w: 85, h: 32 },
          { id: 'ro-1c', side: 'ally', kind: 'infantry', label: 'Cohort I.3', x: 378, y: 175, w: 85, h: 32 },
          { id: 'ro-1d', side: 'ally', kind: 'infantry', label: 'Cohort I.4', x: 495, y: 175, w: 85, h: 32 },
          { id: 'ro-2a', side: 'ally', kind: 'infantry', label: 'Tuyến 2.1', x: 204, y: 230, w: 85, h: 32 },
          { id: 'ro-2b', side: 'ally', kind: 'infantry', label: 'Tuyến 2.2', x: 320, y: 230, w: 85, h: 32 },
          { id: 'ro-2c', side: 'ally', kind: 'infantry', label: 'Tuyến 2.3', x: 436, y: 230, w: 85, h: 32 },
          { id: 'ro-3a', side: 'ally', kind: 'command', label: 'Dự bị Cựu binh Triarii', x: 320, y: 285, w: 220, h: 32 },
        ],
        arrows: [
          { from: [145, 155], to: [145, 108], side: 'ally', dashed: true, label: 'Phóng lao Pilum' },
          { from: [378, 155], to: [378, 108], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '2. Luân Chuyển Tuyến Tươi Sức Qua Khe Bàn Cờ',
        tacticalNote:
          'Sau 15 phút cận chiến mỏi tay, theo tiếng kèn Cornu, Tuyến 2 (Principes) sung sức bước thẳng qua các khe bàn cờ lên thay thế Tuyến 1 lùi về sau uống nước chỉnh đốn khiên!',
        units: [
          { id: 'ro-en', side: 'enemy', kind: 'pikemen', label: 'Địch kiệt sức vì phải đánh liên tục', x: 320, y: 88, w: 320, h: 40 },
          { id: 'ro-2a', side: 'ally', kind: 'infantry', label: 'Tuyến 2 tràn lên!', x: 204, y: 145, w: 100, h: 34 },
          { id: 'ro-2b', side: 'ally', kind: 'infantry', label: 'Tuyến 2 tươi sức!', x: 320, y: 145, w: 100, h: 34 },
          { id: 'ro-2c', side: 'ally', kind: 'infantry', label: 'Tuyến 2 áp sát!', x: 436, y: 145, w: 100, h: 34 },
          { id: 'ro-1a', side: 'ally', kind: 'infantry', label: 'Tuyến 1 lùi nghỉ', x: 145, y: 222, w: 82, h: 30 },
          { id: 'ro-1d', side: 'ally', kind: 'infantry', label: 'Tuyến 1 lùi nghỉ', x: 495, y: 222, w: 82, h: 30 },
          { id: 'ro-3a', side: 'ally', kind: 'command', label: 'Dự bị Triarii khóa sườn', x: 320, y: 278, w: 220, h: 32 },
        ],
        arrows: [
          { from: [320, 210], to: [320, 128], side: 'ally', label: 'Thay tuyến tươi sức' },
          { from: [145, 165], to: [145, 205], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '3. Khép Giáp Mai Rùa Testudo Công Phá & Đột Phá Khe Địch',
        tacticalNote:
          'Các Cohort khép chặt khiên Scutum che kín đỉnh đầu thành Mai Rùa Testudo miễn nhiễm cung tên, áp sát đâm đoản kiếm Gladius từ các khe hở làm sụp đổ hoàn toàn hàng ngũ địch.',
        units: [
          { id: 'ro-en-L', side: 'enemy', kind: 'pikemen', label: 'Đội hình địch bị xẻ mảnh', x: 185, y: 92, w: 135, h: 38 },
          { id: 'ro-en-R', side: 'enemy', kind: 'pikemen', label: 'Vỡ hàng rút chạy', x: 455, y: 92, w: 135, h: 38 },
          { id: 'ro-t1', side: 'ally', kind: 'pikemen', label: 'Mai Rùa Testudo 1', x: 220, y: 145, w: 105, h: 42 },
          { id: 'ro-t2', side: 'ally', kind: 'pikemen', label: 'Mai Rùa Đột phá Trung lộ', x: 320, y: 92, w: 110, h: 44 },
          { id: 'ro-t3', side: 'ally', kind: 'pikemen', label: 'Mai Rùa Testudo 3', x: 420, y: 145, w: 105, h: 42 },
          { id: 'ro-3a', side: 'ally', kind: 'cavalry', label: 'Kỵ binh Auxilia bọc hai cánh', x: 320, y: 235, w: 240, h: 34 },
        ],
        arrows: [
          { from: [320, 140], to: [320, 72], side: 'ally', label: 'Chọc thủng Gladius' },
          { from: [220, 125], to: [185, 108], side: 'ally' },
          { from: [420, 125], to: [455, 108], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'flying-wedge-svinfylking',
    shortName: 'Đội Hình Mũi Nêm Đầu Lợn Rừng (Flying Wedge)',
    name: 'Đội Hình Mũi Nêm Tam Giác / Trận Đầu Lợn Rừng Xuyên Giáp (Svinfylking & Cuneus)',
    originalOrAltName: 'Flying Wedge / Boar’s Snout (Svinfylking • Roman Cuneus • Byzantine Kataphraktoi Wedge)',
    category: 'western-classical',
    eraId: 'medieval',
    flagCode: 'byzantine',
    originAndStrategists: 'Kỵ binh Scythia – Macedonia, Quân La Mã (Cuneus), Chiến binh Bắc Âu Viking & Thiết kỵ Đông La Mã (Nikephoros Phokas)',
    activePeriod: 'Thế kỷ 4 TCN – Thế kỷ 15 SCN',
    startYear: 550,
    terrainPreset: 'plain',
    idealTerrain: 'Đột phá trực diện vào trung tâm bức tường khiên (Shieldwall) hoặc hàng bộ binh mỏng chưa kịp đóng cọc',
    corePrinciple:
      'Ứng dụng nguyên lý vật lý của lưỡi rìu chẻ củi: thay vì dàn hàng ngang va chạm đều khiến động năng bị phân tán trên diện rộng, xếp đội hình thành **khối tam giác nhọn** (hàng đầu 2–4 chiến binh bọc giáp dày nhất, mỗi hàng sau mở rộng thêm 2–4 người) để dồn toàn bộ khối lượng hàng nghìn chiến mã/chiến binh chọc thủng một điểm duy nhất trên tường khiên địch!',
    formationStructure:
      'Trong quân chế Thiết kỵ Đông La Mã của Hoàng đế Nikephoros II Phokas: Hàng 1 gồm 20 thiết kỵ Klibanophoroi bọc giáp kín cả ngựa cầm thương sắt và chùy, mỗi hàng sau cộng thêm 4 kỵ sĩ tới hàng 12 là 64 người (tổng 504 thiết kỵ), đặc biệt phần lõi rỗng ở giữa chứa 150 Kỵ cung bắn vọt qua đầu hàng trước ngay khi đang lao tới!',
    strengths: [
      'Cực kỳ dễ chỉ huy đổi hướng trong khói bụi vì toàn quân chỉ cần nhìn theo duy nhất một lá cờ của dũng tướng dẫn đầu ở đỉnh mũi nhọn.',
      'Ngay khi đỉnh nhọn tách được 2 chiếc khiên của địch ra, hai cạnh nghiêng của hình tam giác tự động nông rộng vết rách sang hai bên khiến tuyến địch đứt làm đôi.',
    ],
    weaknessesAndCounters:
      'Nếu đối phương không đứng cứng chịu đòn mà chủ động mở cửa túi lõm lùi lại (như Trận đồ Trăng Khuyết hoặc cọc nhọn kèm trường cung Anh tại Agincourt), mũi nêm sẽ bị kẹt cứng giữa ba mặt hỏa lực bắn chéo vào hai cạnh sườn tam giác.',
    famousBattlesApplied: [
      'Các cuộc đột kích tường khiên của Viking Bắc Âu (truyền thuyết do thần Odin truyền dạy), các chiến dịch tái chinh phục Syria – Cilicia của Đông La Mã thế kỷ 10 và đòn xung phong của Hiệp sĩ Thập tự tại Arsuf (1191).',
    ],
    relatedWarIds: ['byzantine-sasanian-war-602', 'norman-conquest', 'the-crusades'],
    relatedCommanderIds: ['richard-the-lionheart', 'heraclius'],
    phases: [
      {
        phaseTitle: '1. Kết Khối Tam Giác Mũi Nhọn Thép',
        tacticalNote:
          'Các chiến sĩ/thiết kỵ bọc giáp nặng nhất xếp ở đỉnh nhọn và hai cạnh vát ngoài; cung thủ đi lọt ở giữa khối tam giác bắn chế áp điểm sắp va chạm trên tường khiên địch.',
        units: [
          { id: 'fw-en-L', side: 'enemy', kind: 'infantry', label: 'Tường Khiên Trái', x: 190, y: 95, w: 140, h: 38 },
          { id: 'fw-en-C', side: 'enemy', kind: 'infantry', label: 'Điểm Khóa Trung Tâm Địch', x: 320, y: 95, w: 130, h: 38 },
          { id: 'fw-en-R', side: 'enemy', kind: 'infantry', label: 'Tường Khiên Phải', x: 450, y: 95, w: 140, h: 38 },
          { id: 'fw-al-tip', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Đỉnh Mũi Nêm Trọng Giáp', x: 320, y: 215, w: 135, h: 68 },
          { id: 'fw-al-arch', side: 'ally', kind: 'ranged', label: 'Cung/Nỏ lõi giữa', x: 320, y: 268, w: 130, h: 30 },
          { id: 'fw-al-baseL', side: 'ally', kind: 'infantry', label: 'Cánh nêm trái', x: 205, y: 272, w: 95, h: 32 },
          { id: 'fw-al-baseR', side: 'ally', kind: 'infantry', label: 'Cánh nêm phải', x: 435, y: 272, w: 95, h: 32 },
        ],
        arrows: [
          { from: [320, 180], to: [320, 118], side: 'ally', label: 'Hội tụ 100% xung lực' },
        ],
      },
      {
        phaseTitle: '2. Đỉnh Nhọn Đục Thủng Một Điểm Duy Nhất',
        tacticalNote:
          'Đỉnh tam giác đâm xuyên điểm tiếp giáp tường khiên địch như lưỡi rìu bổ gỗ; hai cạnh nghiêng gạt văng hàng ngũ địch sang hai phía không cho địch khép lại.',
        units: [
          { id: 'fw-en-L', side: 'enemy', kind: 'infantry', label: 'Bị đẩy toạc sang trái', x: 168, y: 108, w: 135, h: 38 },
          { id: 'fw-en-R', side: 'enemy', kind: 'infantry', label: 'Bị đẩy toạc sang phải', x: 472, y: 108, w: 135, h: 38 },
          { id: 'fw-al-tip', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Mũi Nêm Xuyên Thủng!', x: 320, y: 112, w: 140, h: 68 },
          { id: 'fw-al-baseL', side: 'ally', kind: 'infantry', label: 'Mở rộng cửa đột phá', x: 245, y: 175, w: 95, h: 32 },
          { id: 'fw-al-baseR', side: 'ally', kind: 'infantry', label: 'Mở rộng cửa đột phá', x: 395, y: 175, w: 95, h: 32 },
        ],
        arrows: [
          { from: [280, 115], to: [195, 110], side: 'ally', label: 'Nông rộng vết rách' },
          { from: [360, 115], to: [445, 110], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Cắt Đôi Chiến Tuyến & Tỏa Quạt Sau Lưng Địch',
        tacticalNote:
          'Toàn bộ đại quân tràn qua lỗ thủng ra phía sau lưng địch rồi tỏa sang hai bên đánh úp hai nửa tường khiên đã mất liên lạc với nhau.',
        units: [
          { id: 'fw-en-L', side: 'enemy', kind: 'infantry', label: 'Nửa trái bị vây', x: 145, y: 135, w: 125, h: 38 },
          { id: 'fw-en-R', side: 'enemy', kind: 'infantry', label: 'Nửa phải bị vây', x: 495, y: 135, w: 125, h: 38 },
          { id: 'fw-al-tip', side: 'ally', kind: 'cavalry', label: 'Đánh thẳng sở chỉ huy hậu tuyến', x: 320, y: 65, w: 175, h: 34 },
          { id: 'fw-al-baseL', side: 'ally', kind: 'infantry', label: 'Quặt trái bọc lưng', x: 225, y: 115, w: 105, h: 34 },
          { id: 'fw-al-baseR', side: 'ally', kind: 'infantry', label: 'Quặt phải bọc lưng', x: 415, y: 115, w: 105, h: 34 },
        ],
        arrows: [
          { from: [255, 95], to: [160, 115], side: 'ally' },
          { from: [385, 95], to: [480, 115], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'steppe-feigned-retreat-tulughma',
    shortName: 'Trận Giả Thua Rút Lui & Lưới Săn Thảo Nguyên (Tulughma)',
    name: 'Trận Đồ Giả Thua Rút Lui (Mangudai) & Vòng Vây Lưới Săn Thảo Nguyên (Nerge / Tulughma)',
    originalOrAltName: 'Mongol Feigned Retreat, Nerge Encircling Hunt & Tulughma Flank Sweep',
    category: 'western-classical',
    eraId: 'medieval',
    flagCode: 'mongol-empire',
    originAndStrategists: 'Thành Cát Tư Hãn, Đại tướng Tốc Bất Đài, Triết Biệt (Mông Cổ) & Hoàng đế Babur (Mughal)',
    activePeriod: 'Thế kỷ 13 – 16',
    startYear: 1206,
    terrainPreset: 'plain',
    idealTerrain: 'Thảo nguyên rộng, lưu vực sông hoặc bình nguyên có đồi khuất để giấu hai cánh đại quân kỵ cung',
    corePrinciple:
      'Lợi dụng tâm lý háo thắng và sĩ diện của các hiệp sĩ/tướng lĩnh định cư: tung một đội tiên phong cảm tử (Mangudai) lao lên bắn tên khiêu khích rồi **quay ngựa bỏ chạy tán loạn như thật suốt hàng chục km (thậm chí suốt 7–9 ngày đêm như trận sông Kalka 1223!)**, khiến quân địch hăng máu rượt đuổi bị kéo đứt thành một sợi dây dài mệt lả, rồi bất ngờ dẫn thẳng vào miệng phễu kỵ cung Tulughma chờ sẵn!',
    formationStructure:
      '5 Hàng quân thưa cờ đen – trắng điều lệnh bằng cờ hiệu và tên huýt sáo (không cần hò hét): Mũi nhử mồi Mangudai đi đầu → Hai cánh kỵ cung cực rộng Tulughma ẩn sau sườn đồi → Lõi Trọng kỵ binh bọc giáp da sơn mài/thép của Khiếp Tiết Quân chờ tung cú đấm dứt điểm (luôn cố ý chừa 1 khe thoát giả để địch bỏ khiên chạy rồi mới tàn sát!).',
    strengths: [
      'Phá nát mọi đội hình hàng ngũ chặt chẽ nhất mà không cần va chạm trực diện lúc địch còn sung sức.',
      'Chuyển đổi trạng thái từ rút lui sang hợp vây 360 độ chỉ sau một phát tên huýt sáo.',
    ],
    weaknessesAndCounters:
      'Vô tác dụng trước đối phương giữ kỷ luật thép tuyệt đối không rời trận địa đuổi theo (như Mamluk tại Ain Jalut 1260 dùng chính chiêu giả thua ngược lại Mông Cổ, hoặc thế trận sông rạch – vườn không nhà trống của Nhà Trần Đại Việt).',
    famousBattlesApplied: [
      'Đại chiến Sông Kalka (1223 – Tốc Bất Đài & Triết Biệt nhử liên quân Rus – Kipchak đuổi theo 9 ngày rồi tiêu diệt sạch), Trận Legnica & Mohi (1241), và Trận Panipat (1526 – Babur dùng cánh Tulughma kết hợp pháo xe bò lập Đế quốc Mughal).',
    ],
    relatedWarIds: ['mongol-conquests', 'dai-viet-mongol-wars'],
    relatedCommanderIds: ['genghis-khan', 'subutai'],
    phases: [
      {
        phaseTitle: '1. Đội Mangudai Khiêu Chiến & Giả Thua Tháo Chạy',
        tacticalNote:
          'Đội kỵ cung nhẹ Mangudai xông sát bắn mưa tên vào mặt đại quân địch rồi giả vờ hoảng loạn quay ngựa bỏ chạy; hai cánh chủ lực Tulughma và Thiết kỵ vẫn nằm bất động sau bình độ khuất phía xa.',
        units: [
          { id: 'mg-en', side: 'enemy', kind: 'cavalry', label: 'Hiệp sĩ / Chủ lực Địch sung sức', x: 320, y: 78, w: 230, h: 42 },
          { id: 'mg-bait', side: 'ally', kind: 'ranged', label: 'Đội mồi Mangudai giả thua!', x: 320, y: 158, w: 145, h: 34 },
          { id: 'mg-L', side: 'ally', kind: 'cavalry', label: 'Cánh Kỵ cung Tulughma Trái (Ẩn)', x: 105, y: 255, w: 135, h: 36 },
          { id: 'mg-R', side: 'ally', kind: 'cavalry', label: 'Cánh Kỵ cung Tulughma Phải (Ẩn)', x: 535, y: 255, w: 135, h: 36 },
          { id: 'mg-C', side: 'ally', kind: 'command', label: 'Trọng kỵ Tốc Bất Đài chờ sẵn', x: 320, y: 295, w: 180, h: 36 },
        ],
        arrows: [
          { from: [320, 175], to: [320, 250], side: 'ally', dashed: true, label: 'Giả chạy + Bắn ngược' },
          { from: [320, 102], to: [320, 145], side: 'enemy', label: 'Hăng máu đuổi theo' },
        ],
      },
      {
        phaseTitle: '2. Kéo Đứt Đội Hình Địch Thành Dây Dài Mệt Lả',
        tacticalNote:
          'Ngựa nặng của địch rượt đuổi nhiều dặm bị hụt hơi, kỵ binh địch bỏ xa bộ binh phía sau hàng cây số và lọt trọn vào giữa lòng chảo hai cánh Tulughma!',
        units: [
          { id: 'mg-en-inf', side: 'enemy', kind: 'infantry', label: 'Bộ binh Địch tụt tít phía sau', x: 320, y: 68, w: 165, h: 32 },
          { id: 'mg-en-cav', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch dốc sức lọt bẫy!', x: 320, y: 195, w: 155, h: 42 },
          { id: 'mg-bait', side: 'ally', kind: 'ranged', label: 'Mangudai dừng lại quay đầu!', x: 320, y: 268, w: 145, h: 32 },
          { id: 'mg-L', side: 'ally', kind: 'cavalry', label: 'Tulughma Trái vòng khóa đuôi', x: 135, y: 165, w: 130, h: 36 },
          { id: 'mg-R', side: 'ally', kind: 'cavalry', label: 'Tulughma Phải vòng khóa đuôi', x: 505, y: 165, w: 130, h: 36 },
          { id: 'mg-C', side: 'ally', kind: 'command', label: 'Trọng kỵ chuẩn bị xung phong', x: 320, y: 308, w: 180, h: 34 },
        ],
        arrows: [
          { from: [135, 145], to: [275, 125], curve: [180, 115], side: 'ally', label: 'Cắt rời bộ – kỵ địch' },
          { from: [505, 145], to: [365, 125], curve: [460, 115], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Khép Lưới Săn Nerge & Cú Đấm Trọng Kỵ Dứt Điểm',
        tacticalNote:
          'Hai cánh Tulughma cắt đứt đường rút của kỵ binh địch và trút bão tên xoay tròn; đúng lúc ngựa địch gục ngã, Trọng kỵ bọc giáp Mông Cổ từ đáy phễu lao thẳng lên nghiền nát toàn bộ!',
        units: [
          { id: 'mg-en-inf', side: 'enemy', kind: 'infantry', label: 'Bộ binh Địch cô lập chờ bị diệt', x: 320, y: 58, w: 160, h: 30 },
          { id: 'mg-cut', side: 'ally', kind: 'cavalry', label: 'Hai cánh Tulughma khóa chặt đường lui', x: 320, y: 122, w: 235, h: 34 },
          { id: 'mg-en-cav', side: 'enemy', kind: 'cavalry', label: 'Chủ lực Địch bị bắn rụng giữa vòng vây', x: 320, y: 192, w: 150, h: 42 },
          { id: 'mg-L', side: 'ally', kind: 'ranged', label: 'Mưa tên sườn trái', x: 145, y: 192, w: 115, h: 36 },
          { id: 'mg-R', side: 'ally', kind: 'ranged', label: 'Mưa tên sườn phải', x: 495, y: 192, w: 115, h: 36 },
          { id: 'mg-C', side: 'ally', kind: 'cavalry', shape: 'wedge', label: 'Trọng kỵ Khiếp Tiết đâm kết liễu!', x: 320, y: 268, w: 175, h: 44 },
        ],
        arrows: [
          { from: [320, 244], to: [320, 216], side: 'ally', label: 'Xung phong kết liễu' },
          { from: [205, 192], to: [240, 192], side: 'ally' },
          { from: [435, 192], to: [400, 192], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'pike-and-shot-tercio-square',
    shortName: 'Pháo Đài Vuông Giáo – Súng Tercio & Ô Vuông Chống Kỵ',
    name: 'Trận Đồ Pháo Đài Vuông Giáo – Súng Tercio & Ô Vuông Bộ Binh Lưỡi Lê (Infantry Square)',
    originalOrAltName: 'Spanish Pike-and-Shot Bastioned Tercio & Napoleonic Hollow Infantry Square',
    category: 'western-classical',
    eraId: 'early-modern',
    flagCode: 'spanish-empire',
    originAndStrategists: 'Đại tướng Gonzalo Fernández de Córdoba ("El Gran Capitán", Tây Ban Nha) → Công tước Wellington (Waterloo 1815)',
    activePeriod: '1503 – 1879',
    startYear: 1534,
    terrainPreset: 'plain',
    idealTerrain: 'Đồng bằng châu Âu nơi trọng kỵ binh địch luôn rình rập quét sạch xạ thủ súng hỏa mai đang nạp đạn chậm',
    corePrinciple:
      'Giải quyết bài toán sống còn của 350 năm thời kỳ thuốc súng nạp miệng: súng hỏa mai bắn xuyên giáp hiệp sĩ nhưng mất tới 45–60 giây để nạp lại viên đạn tiếp theo — nếu đứng một mình sẽ bị kỵ binh chém sạch! Trận đồ Tercio ghép **rừng giáo dài 5,5 m làm tường thành sống ở lõi** với **4 khối pháo đài xạ thủ ở 4 góc** giống hệt một tòa thành góc sao di động trên đồng cỏ!',
    formationStructure:
      'Lõi giữa: Khối vuông đặc 1.500 lính trường mâu Piqueros chĩa giáo ra 4 hướng. Bốn góc nhô ra như tai thành lũy: 4 khối "Tay áo" (Mangas) xạ thủ súng hỏa mai bắn xoay vòng Caracole liên tục. Sang thế kỷ 18–19 khi có lưỡi lê gắn đầu súng, tiến hóa thành **Ô Vuông Rỗng Bộ Binh (Hollow Square)**: hàng ngoài quỳ cắm lưỡi lê nghiêng 45°, hai hàng trong đứng bắn hạ ngựa, chỉ huy và quân y đứng an toàn ở lòng giếng giữa.',
    strengths: [
      'Phòng ngự toàn hướng 360 độ hoàn hảo: tại Waterloo (1815), hàng vạn Thiết kỵ Pháp của Thống chế Ney xung phong 12 đợt liên tiếp suốt buổi chiều vẫn không phá nổi một Ô vuông bộ binh Anh nào!',
      'Tự thân mỗi khối Tercio vừa có hỏa lực bắn xa vừa có chông thép cận chiến.',
    ],
    weaknessesAndCounters:
      'Mục tiêu quá dày và di chuyển chậm trước **Pháo binh Dã chiến Cơ động**: nếu địch đưa đại bác bắn đạn chùm cự ly gần vào ô vuông (như Gustavus Adolphus tại Breitenfeld 1631 hoặc Đại khẩu đội của Napoléon), bộ binh buộc phải giãn thành hàng ngang mỏng — và nếu giãn hàng ngang thì lập tức bị kỵ binh chém!',
    famousBattlesApplied: [
      'Trận Pavia (1525), Nördlingen (1634), Trận Kim Tự Tháp (1798 — Napoléon xếp 5 Ô vuông Sư đoàn đánh tan 20.000 thiết kỵ Mamluk Ai Cập với thương vong chỉ 29 người!) và Trận Waterloo (1815).',
    ],
    relatedWarIds: ['thirty-years-war', 'napoleonic-wars'],
    relatedCommanderIds: ['cmd-w2-fernando-alvarez-de-toledo', 'napoleon-bonaparte'],
    phases: [
      {
        phaseTitle: '1. Triển Khai Khối Vuông Lõi Giáo & 4 Góc Hỏa Mai',
        tacticalNote:
          'Lõi rừng giáo dài đứng vững ở trung tâm; 4 cụm xạ thủ hỏa mai (Mangas) tỏa ra 4 góc giống 4 pháo đài góc sao khai hỏa tầm xa vào kỵ binh và bộ binh địch đang tiến tới.',
        units: [
          { id: 'tc-en-L', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Địch Cánh Trái', x: 135, y: 82, w: 145, h: 36 },
          { id: 'tc-en-R', side: 'enemy', kind: 'cavalry', label: 'Thiết kỵ Địch Cánh Phải', x: 505, y: 82, w: 145, h: 36 },
          { id: 'tc-core', side: 'ally', kind: 'pikemen', label: 'Lõi Vuông Trường Mâu 5,5m', x: 320, y: 215, w: 155, h: 86 },
          { id: 'tc-tl', side: 'ally', kind: 'ranged', label: 'Hỏa mai TB', x: 205, y: 152, w: 86, h: 32 },
          { id: 'tc-tr', side: 'ally', kind: 'ranged', label: 'Hỏa mai ĐB', x: 435, y: 152, w: 86, h: 32 },
          { id: 'tc-bl', side: 'ally', kind: 'ranged', label: 'Hỏa mai TN', x: 205, y: 278, w: 86, h: 32 },
          { id: 'tc-br', side: 'ally', kind: 'ranged', label: 'Hỏa mai ĐN', x: 435, y: 278, w: 86, h: 32 },
        ],
        arrows: [
          { from: [205, 134], to: [155, 102], side: 'ally', dashed: true, label: 'Hỏa lực chéo' },
          { from: [435, 134], to: [485, 102], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '2. Xạ Thủ Rút Dưới Gầm Giáo Khi Kỵ Binh Xung Phong',
        tacticalNote:
          'Khi thiết kỵ địch lao sát ở cự ly 40 m, các xạ thủ lập tức thu gọn nép ngay dưới gầm rừng giáo dài 5,5 m: ngựa chiến theo bản năng sinh tồn không bao giờ dám lao ngực vào bức tường mũi thép ken dày đặc!',
        units: [
          { id: 'tc-en-L', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch lao vào trái!', x: 135, y: 215, w: 125, h: 40 },
          { id: 'tc-en-R', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch lao vào phải!', x: 505, y: 215, w: 125, h: 40 },
          { id: 'tc-en-T', side: 'enemy', kind: 'cavalry', label: 'Kỵ binh Địch vây mặt trước!', x: 320, y: 105, w: 165, h: 36 },
          { id: 'tc-core', side: 'ally', kind: 'pikemen', label: 'Nhím Thép 360° (Giáo + Lưỡi lê + Súng)', x: 320, y: 215, w: 190, h: 105 },
        ],
        arrows: [
          { from: [200, 215], to: [222, 215], side: 'enemy' },
          { from: [440, 215], to: [418, 215], side: 'enemy' },
          { from: [320, 125], to: [320, 158], side: 'enemy', label: 'Ngựa chùn bước trước rừng giáo!' },
        ],
      },
      {
        phaseTitle: '3. Loạt Súng Cự Ly Gần & Tiến Khối Phản Kích',
        tacticalNote:
          'Đội hình kỵ binh địch bị ùn ứ rối loạn ngay trước mũi giáo lập tức hứng trọn loạt đạn chì bắn thẳng từ trong hàng giáo ra; khối Tercio đồng loạt giậm bước tiến lên đè bẹp đối phương!',
        units: [
          { id: 'tc-en-L', side: 'enemy', kind: 'cavalry', label: 'Ngựa ngã tan vỡ rút chạy', x: 105, y: 135, w: 130, h: 34 },
          { id: 'tc-en-R', side: 'enemy', kind: 'cavalry', label: 'Tháo chạy tán loạn', x: 535, y: 135, w: 130, h: 34 },
          { id: 'tc-core', side: 'ally', kind: 'pikemen', label: 'Khối Tercio tiến công áp đảo', x: 320, y: 165, w: 175, h: 88 },
          { id: 'tc-tl', side: 'ally', kind: 'ranged', label: 'Tay áo Hỏa mai bắn truy kích', x: 190, y: 145, w: 105, h: 34 },
          { id: 'tc-tr', side: 'ally', kind: 'ranged', label: 'Tay áo Hỏa mai bắn truy kích', x: 450, y: 145, w: 105, h: 34 },
        ],
        arrows: [
          { from: [320, 120], to: [320, 72], side: 'ally', label: 'Tiến khối nghiền nát' },
          { from: [175, 130], to: [125, 110], side: 'ally', dashed: true },
          { from: [465, 130], to: [515, 110], side: 'ally', dashed: true },
        ],
      },
    ],
  },
  {
    id: 'naval-crossing-the-t-trafalgar',
    shortName: 'Hải Chiến Cắt Chữ T ("Crossing the T") & Xuyên Tuyến',
    name: 'Chiến Thuật Hải Chiến Cắt Ngang Đầu Tuyến ("Crossing the T") & Đột Phá Đôi Cột Trafalgar',
    originalOrAltName: 'Naval Line-Breaking (Nelson’s Touch 1805) & Crossing the T (Tsushima 1905 / Surigao 1944)',
    category: 'western-classical',
    eraId: 'industrial-19c',
    flagCode: 'royal-navy',
    originAndStrategists: 'Đô đốc Horatio Nelson (Hải quân Anh, 1805) & Nguyên soái Đô đốc Tōgō Heihachirō (Hải quân Nhật, 1905)',
    activePeriod: '1782 – 1945',
    startYear: 1805,
    terrainPreset: 'open-sea',
    idealTerrain: 'Đại dương và eo biển chiến lược (Mũi Trafalgar, Eo biển Tsushima, Jutland, Eo biển Surigao)',
    corePrinciple:
      'Trong suốt kỷ nguyên đại bác mạn tàu và thiết giáp hạm tháp pháo, sức mạnh hỏa lực tối đa của tàu chiến luôn nằm ở **mạn bên hông (Broadside)**: nếu hạm đội ta cơ động chạy cắt vuông góc thành **nét gạch ngang của chữ T** ngay trước mũi hàng dọc của hạm đội địch (nét thẳng đứng của chữ T), toàn bộ 100% pháo trên tất cả các tàu của ta đều bắn hội đồng được vào chiếc tàu đi đầu của địch, trong khi các tàu phía sau của địch bị chính tàu đồng đội che khuất không bắn trả được!',
    formationStructure:
      'Hai biến thể đỉnh cao: 1) **"Nelson’s Touch" (Trafalgar 1805)**: Chia hạm đội buồm thành 2 cột dọc thuận gió đâm thẳng góc 90 độ cắt hàng 33 tàu Pháp–Tây Ban Nha làm 3 khúc cô lập, vừa chui qua khe đuôi tàu địch là nhả 100 đại bác mạn quét dọc chiều dài thân tàu địch (Raking fire). 2) **"Crossing the T" Thiết giáp hạm (Tsushima 1905 & Surigao 1944)**: Dàn hàng ngang tốc độ cao khóa đầu cột dọc thiết giáp hạm đối phương.',
    strengths: [
      'Tạo sự chênh lệch hỏa lực hủy diệt 10 chọi 1 lên từng soái hạm đi đầu của đối phương chỉ trong 15–30 phút đầu.',
      'Chia cắt thông tin cờ hiệu khiến nửa đầu hạm đội địch không thể quay ngược gió về cứu nửa sau.',
    ],
    weaknessesAndCounters:
      'Trong giai đoạn tiếp cận vuông góc (như Trafalgar), chiếc tàu đi đầu cột phải chịu hỏa lực địch suốt 20–30 phút mà chưa bắn trả được; sang thời đại Tàu sân bay (Midway 1942) và Tên lửa chống hạm vượt đường chân trời (1967–2026), không lực hạm đội và USV đã thay thế trận tuyến pháo hạm.',
    famousBattlesApplied: [
      'Đại hải chiến Trafalgar (21/10/1805 — Nelson thắng tuyệt đối 27 đấu 33 tàu); Đại hải chiến Tsushima (27/05/1905 — Đô đốc Tōgō bẻ cua chữ U khóa chữ T xóa sổ Hạm đội Baltic Nga) và Hải chiến đêm Eo biển Surigao (10/1944 — lần khóa chữ T thiết giáp hạm cuối cùng trong lịch sử nhân loại).',
    ],
    relatedWarIds: ['napoleonic-wars', 'russo-japanese-war', 'world-war-ii'],
    relatedCommanderIds: ['horatio-nelson', 'togo-heihachiro'],
    phases: [
      {
        phaseTitle: '1. Hai Hạm Đội Tiếp Cận Trên Đại Dương',
        tacticalNote:
          'Hạm đội địch nối đuôi nhau thành một cột dọc dài cồng kềnh; Hạm đội ta (Tōgō / Hàng thiết giáp hạm nhanh hơn) cơ động chéo lên phía trước mũi hướng tiến của địch.',
        units: [
          { id: 'nv-en-1', side: 'enemy', kind: 'naval', label: 'Soái hạm Địch đi đầu', x: 320, y: 175, w: 120, h: 30 },
          { id: 'nv-en-2', side: 'enemy', kind: 'naval', label: 'Hàng tàu Địch giữa', x: 320, y: 230, w: 120, h: 30 },
          { id: 'nv-en-3', side: 'enemy', kind: 'naval', label: 'Hàng tàu Địch cuối (Bị khuất tầm)', x: 320, y: 285, w: 135, h: 30 },
          { id: 'nv-al-1', side: 'ally', kind: 'naval', label: 'Chiến hạm Ta 1', x: 145, y: 112, w: 105, h: 30 },
          { id: 'nv-al-2', side: 'ally', kind: 'naval', label: 'Soái hạm Ta 2', x: 265, y: 92, w: 105, h: 30 },
          { id: 'nv-al-3', side: 'ally', kind: 'naval', label: 'Chiến hạm Ta 3', x: 385, y: 92, w: 105, h: 30 },
        ],
        arrows: [
          { from: [320, 155], to: [320, 118], side: 'enemy', label: 'Cột dọc tiến lên' },
          { from: [175, 95], to: [485, 88], side: 'ally', label: 'Tăng tốc cắt ngang mũi!' },
        ],
      },
      {
        phaseTitle: '2. Khóa Đỉnh Chữ "T" — Toàn Hạm Đội Hội Đồng Hỏa Lực',
        tacticalNote:
          'Hạm đội ta tạo thành nét ngang chữ T hoàn chỉnh chắn trước đầu cột địch: toàn bộ tháp pháo mạn của cả 4 chiến hạm ta đồng loạt trút đạn hội đồng đốt cháy Soái hạm đi đầu của địch!',
        units: [
          { id: 'nv-al-1', side: 'ally', kind: 'naval', label: 'Chiến hạm 1', x: 145, y: 78, w: 100, h: 30 },
          { id: 'nv-al-2', side: 'ally', kind: 'naval', label: 'Soái hạm Ta', x: 262, y: 78, w: 100, h: 30 },
          { id: 'nv-al-3', side: 'ally', kind: 'naval', label: 'Chiến hạm 3', x: 378, y: 78, w: 100, h: 30 },
          { id: 'nv-al-4', side: 'ally', kind: 'naval', label: 'Chiến hạm 4', x: 495, y: 78, w: 100, h: 30 },
          { id: 'nv-en-1', side: 'enemy', kind: 'naval', label: 'Tàu đầu hứng 100% pháo!', x: 320, y: 175, w: 135, h: 32 },
          { id: 'nv-en-2', side: 'enemy', kind: 'naval', label: 'Tàu giữa nghẽn pháo', x: 320, y: 232, w: 120, h: 30 },
          { id: 'nv-en-3', side: 'enemy', kind: 'naval', label: 'Tàu sau bất lực', x: 320, y: 288, w: 120, h: 30 },
        ],
        arrows: [
          { from: [155, 98], to: [300, 158], side: 'ally', dashed: true },
          { from: [262, 98], to: [315, 158], side: 'ally', dashed: true, label: 'Hội đồng hỏa lực mạn' },
          { from: [378, 98], to: [325, 158], side: 'ally', dashed: true },
          { from: [485, 98], to: [340, 158], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '3. Đánh Chìm Lần Lượt & Khóa Chặn Đường Thoát',
        tacticalNote:
          'Soái hạm đầu của địch bốc cháy làm cả cột tàu phía sau va đụng hỗn loạn phải bẻ lái quay đầu; hạm đội ta ép vòng cung tiếp tục khóa chữ T lần 2 kết liễu từng chiếc một!',
        units: [
          { id: 'nv-al-1', side: 'ally', kind: 'naval', label: 'Cánh trái khóa sườn', x: 185, y: 120, w: 110, h: 30 },
          { id: 'nv-al-2', side: 'ally', kind: 'naval', label: 'Trung tâm dội pháo', x: 320, y: 88, w: 120, h: 30 },
          { id: 'nv-al-3', side: 'ally', kind: 'naval', label: 'Khu trục phóng ngư lôi', x: 465, y: 125, w: 120, h: 30 },
          { id: 'nv-en-1', side: 'enemy', kind: 'naval', label: 'Soái hạm chìm / loại vòng chiến', x: 280, y: 185, w: 145, h: 30 },
          { id: 'nv-en-2', side: 'enemy', kind: 'naval', label: 'Cột tàu vỡ hàng tháo chạy', x: 355, y: 248, w: 145, h: 32 },
        ],
        arrows: [
          { from: [200, 140], to: [270, 175], side: 'ally', dashed: true },
          { from: [455, 145], to: [380, 232], side: 'ally', label: 'Ngư lôi kết liễu' },
        ],
      },
    ],
  },

  // ======================== 4. HIỆP ĐỒNG HIỆN ĐẠI & ĐƯƠNG ĐẠI 20–21 (4 TRẬN ĐỒ) ========================
  {
    id: 'blitzkrieg-keil-und-kessel',
    shortName: 'Mũi Dùi Thiết Giáp & Vòng Vây Kessel (Blitzkrieg)',
    name: 'Trận Đồ Mũi Dùi Thiết Giáp Thọc Sâu & Túi Hợp Vây Cơ Giới ("Keil und Kessel" — Blitzkrieg)',
    originalOrAltName: 'Armored Spearhead Breakthrough & Pincer Pocket (Schwerpunkt — Keil und Kessel)',
    category: 'modern-multidomain',
    eraId: 'twentieth-century',
    flagCode: 'wehrmacht-germany',
    originAndStrategists: 'Heinz Guderian, Erich von Manstein (1939–1941) → Đòn Móc Trái Thiết Giáp Mỹ (1991)',
    activePeriod: '1939 – Thế kỷ 20',
    startYear: 1939,
    terrainPreset: 'plain',
    idealTerrain: 'Mạng lưới đường giao thông đồng bằng hoặc hành lang thảo nguyên/sa mạc cho phép xe tăng phóng 60–80 km/ngày',
    corePrinciple:
      'Tuyệt đối không rải xe tăng đánh vỗ mặt dọc toàn chiến tuyến: chọn **2 điểm hẹp yếu nhất** hai bên khu phòng ngự mạnh của địch, dùng không quân bổ nhào mở cửa rồi phóng **2 Mũi Nêm Thiết Giáp (Panzerkeil)** lao sâu hàng trăm km ra sau lưng địch mà không thèm dừng lại đánh các cứ điểm bên đường, gặp nhau ở hậu phương khép chặt **"Chiếc Chảo Vây" (Kessel)** cắt đứt hoàn toàn xăng đạn và liên lạc của cả cụm tập đoàn quân địch!',
    formationStructure:
      'Đầu nhọn Panzerkeil: Tiểu đoàn Xe tăng hạng trung/nặng xếp hình chữ V ngược + Công binh cơ giới bắc cầu phao + Không quân cường kích bay ngay phía trước dọn pháo chống tăng. Thân mũi thọc sâu: Bộ binh cơ giới xe bọc thép bảo vệ hai bên sườn hành lang. Tuyến ngoài: Bộ binh thường đi sau khép chặt vòng vây trong (Inner Ring), trong khi Xe tăng lập vòng vây ngoài (Outer Ring) chặn viện binh.',
    strengths: [
      'Khiến những phòng tuyến bê tông đắt đỏ nhất (như Phòng tuyến Maginot 1940) trở nên hoàn toàn vô nghĩa mà không cần tốn máu công phá.',
      'Bắt sống hàng trăm nghìn tù binh chỉ trong vài tuần do đối phương mất sở chỉ huy và hết sạch đạn dược.',
    ],
    weaknessesAndCounters:
      'Tử huyệt nằm ở **hai sườn hành lang thọc sâu quá dài và chuỗi xe tải chở xăng phía sau**: nếu đối phương bình tĩnh không hoảng loạn, giữ vững hai "vai cửa mở" (Shoulders) rồi tung quân dự bị thiết giáp cắt ngang cổ mũi thọc sâu (Phòng ngự Chiều sâu Cơ động như Kursk 1943 hoặc Trận Bulge 1944), chính mũi xe tăng thọc sâu sẽ hết xăng và bị tiêu diệt!',
    famousBattlesApplied: [
      'Hành lang Ardennes – Dunkirk (05/1940), các túi vây Minsk – Smolensk – Kiev (1941), Chiến dịch Sao Thiên Vương Hồng quân vây Tập đoàn quân 6 Đức tại Stalingrad (11/1942) và Chiến dịch Bão táp Sa mạc (1991).',
    ],
    relatedWarIds: ['world-war-ii', 'gulf-war-1991'],
    relatedCommanderIds: ['heinz-guderian', 'erwin-rommel'],
    phases: [
      {
        phaseTitle: '1. Chế Áp Đường Không & Đục Thủng 2 Điểm Khớp Nối Hẹp',
        tacticalNote:
          'Bộ binh ta chỉ kiềm chế mặt trước khu phòng ngự chính của địch; hai Quân đoàn Thiết giáp tập trung bí mật ở hai sườn mềm, được cường kích dọn đường đục thủng 2 cửa mở hẹp chỉ rộng 5–10 km.',
        units: [
          { id: 'bz-en-hq', side: 'enemy', kind: 'command', label: 'Sở Chỉ huy & Kho Hậu phương Địch', x: 320, y: 65, w: 190, h: 32 },
          { id: 'bz-en-L', side: 'enemy', kind: 'infantry', label: 'Sườn mỏng', x: 135, y: 175, w: 90, h: 34 },
          { id: 'bz-en-C', side: 'enemy', kind: 'pikemen', label: 'Chủ lực & Cứ điểm Mạnh Địch', x: 320, y: 175, w: 205, h: 42 },
          { id: 'bz-en-R', side: 'enemy', kind: 'infantry', label: 'Sườn mỏng', x: 505, y: 175, w: 90, h: 34 },
          { id: 'bz-al-pzL', side: 'ally', kind: 'armor', shape: 'wedge', label: 'Quân đoàn Thiết giáp A', x: 135, y: 272, w: 130, h: 42 },
          { id: 'bz-al-inf', side: 'ally', kind: 'infantry', label: 'Bộ binh ghim chính diện', x: 320, y: 275, w: 175, h: 34 },
          { id: 'bz-al-pzR', side: 'ally', kind: 'armor', shape: 'wedge', label: 'Quân đoàn Thiết giáp B', x: 505, y: 272, w: 130, h: 42 },
        ],
        arrows: [
          { from: [135, 248], to: [135, 140], side: 'ally', label: 'Đột phá điểm hẹp' },
          { from: [505, 248], to: [505, 140], side: 'ally', label: 'Đột phá điểm hẹp' },
        ],
      },
      {
        phaseTitle: '2. Bỏ Qua Cứ Điểm — Hai Gọng Kìm Thiết Giáp Thọc Sâu',
        tacticalNote:
          'Hai mũi xe tăng tuyệt đối không quay ngang đánh chủ lực địch mà phóng hết tốc lực 70 km/ngày sâu vào hậu phương cắt đứt đường sắt, kho xăng và cầu vượt sông phía sau địch!',
        units: [
          { id: 'bz-en-hq', side: 'enemy', kind: 'command', label: 'Sở chỉ huy Địch tê liệt!', x: 320, y: 65, w: 180, h: 32 },
          { id: 'bz-al-pzL', side: 'ally', kind: 'armor', shape: 'wedge', label: 'Mũi Tăng A thọc sâu', x: 175, y: 98, w: 125, h: 40 },
          { id: 'bz-al-pzR', side: 'ally', kind: 'armor', shape: 'wedge', label: 'Mũi Tăng B thọc sâu', x: 465, y: 98, w: 125, h: 40 },
          { id: 'bz-en-C', side: 'enemy', kind: 'pikemen', label: 'Chủ lực Địch chưa kịp rút lui!', x: 320, y: 185, w: 205, h: 42 },
          { id: 'bz-al-mechL', side: 'ally', kind: 'infantry', label: 'Cơ giới giữ hành lang', x: 140, y: 195, w: 95, h: 32 },
          { id: 'bz-al-mechR', side: 'ally', kind: 'infantry', label: 'Cơ giới giữ hành lang', x: 500, y: 195, w: 95, h: 32 },
          { id: 'bz-al-inf', side: 'ally', kind: 'infantry', label: 'Bộ binh ép mặt trước', x: 320, y: 262, w: 185, h: 34 },
        ],
        arrows: [
          { from: [195, 92], to: [295, 72], curve: [240, 75], side: 'ally', label: 'Khép gọng kìm' },
          { from: [445, 92], to: [345, 72], curve: [400, 75], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Khóa Chặt "Chảo Vây Kessel" Hai Vòng Trong – Ngoài',
        tacticalNote:
          'Hai Quân đoàn Thiết giáp bắt tay nhau tại hậu phương địch lập Vòng vây Ngoài chặn viện binh, trong khi Bộ binh theo sau siết chặt Vòng vây Trong bức hàng toàn bộ cụm tập đoàn quân địch đã hết đạn!',
        units: [
          { id: 'bz-al-outer', side: 'ally', kind: 'armor', label: 'Vòng Ngoài Thiết Giáp (Chặn viện binh & Tiếp tiến)', x: 320, y: 62, w: 290, h: 34 },
          { id: 'bz-al-inTop', side: 'ally', kind: 'infantry', label: 'Khóa Bắc Kessel', x: 320, y: 120, w: 180, h: 30 },
          { id: 'bz-en-C', side: 'enemy', kind: 'pikemen', label: 'Cụm Quân Địch Kẹt Trong Túi Kessel', x: 320, y: 185, w: 185, h: 46 },
          { id: 'bz-al-inL', side: 'ally', kind: 'infantry', label: 'Khóa Tây', x: 165, y: 185, w: 85, h: 42 },
          { id: 'bz-al-inR', side: 'ally', kind: 'infantry', label: 'Khóa Đông', x: 475, y: 185, w: 85, h: 42 },
          { id: 'bz-al-inf', side: 'ally', kind: 'infantry', label: 'Khóa Nam Kessel', x: 320, y: 252, w: 195, h: 34 },
        ],
        arrows: [
          { from: [320, 138], to: [320, 158], side: 'ally' },
          { from: [320, 234], to: [320, 212], side: 'ally' },
          { from: [210, 185], to: [226, 185], side: 'ally' },
          { from: [430, 185], to: [414, 185], side: 'ally' },
        ],
      },
    ],
  },
  {
    id: 'soviet-deep-battle-echelons',
    shortName: 'Tác Chiến Chiều Sâu Đa Thê Đội (Deep Battle)',
    name: 'Trận Đồ Tác Chiến Chiều Sâu Đa Thê Đội & Nhiều Mũi Đột Phá Song Song (Deep Battle)',
    originalOrAltName: 'Soviet Deep Operation (Glubokaya Operatsiya — Multiple Front Breakthroughs)',
    category: 'modern-multidomain',
    eraId: 'twentieth-century',
    flagCode: 'ussr',
    originAndStrategists: 'Mikhail Tukhachevsky, Georgy Zhukov, Aleksandr Vasilevsky & Konstantin Rokossovsky',
    activePeriod: '1936 – 1991',
    startYear: 1943,
    terrainPreset: 'plain',
    idealTerrain: 'Chính diện chiến dịch siêu rộng từ 300 đến 1.000 km của các Cụm Phương diện quân Đông Âu – Mãn Châu',
    corePrinciple:
      'Khắc tinh trực tiếp của phòng ngự cơ động Đức: nếu chỉ chọc thủng 1 điểm duy nhất, địch sẽ kéo các Sư đoàn Panzer dự bị về bịt lỗ thủng. Vì vậy Tác chiến Chiều sâu dùng bão pháo Katyusha mở **3–4 cửa đột phá song song cùng lúc trên mặt trận rộng hàng trăm km** kết hợp Nghi binh Maskirovka, khiến dự bị địch bị xé nát không biết cứu hướng nào, rồi tung **Thê đội 2 (Các Tập đoàn quân Xe tăng nguyên vẹn)** tràn qua đánh liệt cả chiều sâu 300 km!',
    formationStructure:
      'Tuyền đầu: Đợt bão pháo 250–300 nòng pháo/km + Cường kích Il-2 + Lính dù/Du kích đánh phá đường sắt sâu 200 km phía sau. Thê đội 1: Các Tập đoàn quân Binh chủng hợp thành mở cửa qua bãi mìn. Thê đội 2 ("Nhóm Cơ động Chiến dịch" OMG): Các Tập đoàn quân Xe tăng Cận vệ xuất kích sạch sẽ qua cửa mở lao thẳng tới sông lớn và nút giao thông chiến lược.',
    strengths: [
      'Đánh sập đồng thời toàn bộ hệ thống phòng ngự nhiều tầng từ tiền duyên đến tận hậu phương chiến lược chỉ trong một chiến dịch liên hoàn.',
      'Bảo toàn 100% sức đột kích của Tập đoàn quân Xe tăng cho pha khai thác chiến quả thay vì làm hao mòn xe tăng lúc gỡ mìn cửa mở.',
    ],
    weaknessesAndCounters:
      'Đòi hỏi năng lực chuẩn bị hậu cần khổng lồ (hàng triệu viên đạn pháo, hàng trăm nghìn tấn nhiên liệu tích trữ bí mật hàng tháng trước giờ G).',
    famousBattlesApplied: [
      'Phản công Kursk – Belgorod (08/1943), Chiến dịch siêu quy mô Bagration tại Belarus (06–07/1944 — xóa sổ 28 sư đoàn Cụm Tập đoàn quân Trung tâm Đức), Chiến dịch Vistula–Oder và Chiến dịch Mãn Châu (08/1945).',
    ],
    relatedWarIds: ['world-war-ii', 'soviet-japanese-manchuria-1945'],
    relatedCommanderIds: ['georgy-zhukov', 'aleksandr-vasilevsky'],
    phases: [
      {
        phaseTitle: '1. Bão Pháo Siêu Mật Độ & Đánh Phá Hậu Phương Đồng Thời',
        tacticalNote:
          'Ngay từ phút đầu tiên, hàng nghìn giàn Katyusha – trọng pháo giáng bão lửa mở 3 cửa mở song song ở Tuyến 1, đồng thời Không quân và Du kích đánh sập cầu đường sắt ở độ sâu 200 km khóa chân lực lượng dự bị địch!',
        units: [
          { id: 'db-en-res', side: 'enemy', kind: 'armor', label: 'Dự bị Thiết giáp Địch (Bị khóa cầu!)', x: 320, y: 65, w: 205, h: 32 },
          { id: 'db-en-1', side: 'enemy', kind: 'pikemen', label: 'Tuyến Phòng ngự 1', x: 145, y: 148, w: 120, h: 34 },
          { id: 'db-en-2', side: 'enemy', kind: 'pikemen', label: 'Tuyến Phòng ngự 2', x: 320, y: 148, w: 120, h: 34 },
          { id: 'db-en-3', side: 'enemy', kind: 'pikemen', label: 'Tuyến Phòng ngự 3', x: 495, y: 148, w: 120, h: 34 },
          { id: 'db-al-e1', side: 'ally', kind: 'infantry', label: 'Thê đội 1 Đột phá (3 Tập đoàn quân)', x: 320, y: 222, w: 380, h: 34 },
          { id: 'db-al-art', side: 'ally', kind: 'ranged', label: 'Pháo binh 300 khẩu/km & Katyusha', x: 320, y: 268, w: 340, h: 30 },
          { id: 'db-al-e2', side: 'ally', kind: 'armor', label: 'Thê đội 2: Tập đoàn quân Xe tăng Cận vệ (Chờ)', x: 320, y: 312, w: 300, h: 32 },
        ],
        arrows: [
          { from: [215, 205], to: [215, 130], side: 'ally', label: 'Cửa mở 1' },
          { from: [425, 205], to: [425, 130], side: 'ally', label: 'Cửa mở 2' },
          { from: [490, 255], to: [410, 75], curve: [550, 140], side: 'ally', dashed: true, label: 'Chế áp sâu 200km' },
        ],
      },
      {
        phaseTitle: '2. Tung Thê Đội 2 Tập Đoàn Quân Xe Tăng Qua Các Cửa Mở',
        tacticalNote:
          'Ngay khi Thê đội 1 bóc xong bãi mìn tiền duyên, các Tập đoàn quân Xe tăng Cận vệ ở Thê đội 2 rồ ga tràn qua hai hành lang sạch với 100% nhiên liệu, bỏ lại địch ở tiền tuyến bị chia cắt!',
        units: [
          { id: 'db-en-res', side: 'enemy', kind: 'armor', label: 'Dự bị Địch không biết cứu hướng nào!', x: 320, y: 68, w: 215, h: 32 },
          { id: 'db-al-tkL', side: 'ally', kind: 'armor', shape: 'wedge', label: 'TĐQ Xe tăng 1 thọc sâu!', x: 215, y: 122, w: 130, h: 40 },
          { id: 'db-al-tkR', side: 'ally', kind: 'armor', shape: 'wedge', label: 'TĐQ Xe tăng 2 thọc sâu!', x: 425, y: 122, w: 130, h: 40 },
          { id: 'db-en-1', side: 'enemy', kind: 'pikemen', label: 'Cụm địch bị xé lẻ', x: 105, y: 175, w: 95, h: 34 },
          { id: 'db-en-2', side: 'enemy', kind: 'pikemen', label: 'Cụm giữa bị cô lập', x: 320, y: 175, w: 100, h: 34 },
          { id: 'db-en-3', side: 'enemy', kind: 'pikemen', label: 'Cụm địch bị xé lẻ', x: 535, y: 175, w: 95, h: 34 },
          { id: 'db-al-e1', side: 'ally', kind: 'infantry', label: 'Thê đội 1 thanh toán các cụm tiền tuyến', x: 320, y: 238, w: 380, h: 34 },
        ],
        arrows: [
          { from: [215, 102], to: [255, 68], side: 'ally', label: 'Thọc sâu 300km' },
          { from: [425, 102], to: [385, 68], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Sụp Đổ Toàn Chiều Sâu Chiến Dịch (Operational Collapse)',
        tacticalNote:
          'Các Tập đoàn quân Xe tăng đánh chiếm luôn cầu vượt sông và căn cứ hậu cần sâu 300 km phía sau, biến toàn bộ Cụm Tập đoàn quân địch thành nhiều túi nhỏ bị tiêu diệt hoàn toàn!',
        units: [
          { id: 'db-al-deep', side: 'ally', kind: 'armor', label: 'Xe tăng Cận vệ chiếm đầu mối chiến lược sâu 300 km!', x: 320, y: 65, w: 320, h: 36 },
          { id: 'db-en-2', side: 'enemy', kind: 'pikemen', label: 'Toàn mặt trận địch sụp đổ chiều sâu', x: 320, y: 155, w: 220, h: 40 },
          { id: 'db-al-e1', side: 'ally', kind: 'infantry', label: 'Các Tập đoàn quân Bộ binh hợp vây tiêu diệt', x: 320, y: 228, w: 340, h: 36 },
        ],
        arrows: [
          { from: [320, 88], to: [320, 130], side: 'ally' },
          { from: [320, 210], to: [320, 180], side: 'ally', label: 'Tiêu diệt toàn diện' },
        ],
      },
    ],
  },
  {
    id: 'zulu-buffalo-horns-impondo',
    shortName: 'Trận Đồ Đầu & Sừng Trâu Rừng (Impondo Zankomo)',
    name: 'Trận Đồ Bốn Bộ Phận "Đầu, Ngực, Sừng Và Lưng Trâu Rừng" (Impondo Zankomo)',
    originalOrAltName: 'Shaka Zulu’s "Horns of the Buffalo" Encircling Formation (Isandlwana 1879)',
    category: 'western-classical',
    eraId: 'industrial-19c',
    flagCode: 'zulu',
    originAndStrategists: 'Quốc vương Quân sự Shaka Zulu (1818) & Vua Cetshwayo / Tướng Ntshingwayo (1879)',
    activePeriod: '1818 – 1879',
    startYear: 1818,
    terrainPreset: 'plain',
    idealTerrain: 'Thảo nguyên xavan có các khe cạn và triền đồi giúp hai "Cặp Sừng" vận động khuất tầm mắt trước khi khép vây',
    corePrinciple:
      'Mô phỏng hình dáng con trâu rừng châu Phi húc kẻ săn mồi bằng 4 khối quân phân hóa theo độ tuổi và thể lực: **"Bộ Ngực"** cựu binh giữ chính diện, hai **"Cặp Sừng"** thanh niên chạy chân trần 80 km/ngày bọc cực rộng hai bên cánh để khóa lưng địch, và **"Phần Lưng"** dự bị ngồi quay lưng lại chiến trường chờ tung đòn quyết định!',
    formationStructure:
      '1. Isifuba (Bộ Ngực): Các trung đoàn cựu binh dày dạn mang khiên trắng tấn công trực diện ghim địch. 2. Izimpondo (Cặp Sừng Trái & Phải): Các trung đoàn chiến binh trẻ chạy nhanh nhất bí mật vòng rộng theo khe đồi khép chập hai đầu sừng sau lưng địch. 3. Umuva (Phần Lưng): Lực lượng dự bị tinh nhuệ ngồi quay mặt đi hướng khác để giữ cái đầu lạnh, chỉ đứng dậy bịt lỗ hổng hoặc kết liễu khi vòng vây đã khép.',
    strengths: [
      'Cơ chế chỉ huy tự động giản dị đến thiên tài: không cần cờ hiệu hay bộ đàm, mọi trung đoàn theo lứa tuổi vừa nhìn thấy địch là tự động tách thành Ngực – Sừng – Lưng trong vài phút.',
      'Cho phép bộ binh giáo khiên áp sát tiêu diệt cả quân đội châu Âu trang bị súng trường nạp hậu Martini-Henry nếu tận dụng được khe địa hình!',
    ],
    weaknessesAndCounters:
      'Nếu đối phương lập chiến lũy xe ngựa khép kín (Boer Laager tại Sông Máu 1838) hoặc Ô vuông bộ binh dày đặc súng máy Gatling trên đất bằng phẳng không chỗ ẩn nấp (Ulundi 1879), Bộ Ngực và Hai Sừng chịu thương vong quá lớn trước khi kịp áp sát đâm giáo Iklwa.',
    famousBattlesApplied: [
      'Trận Gqokli Hill (1818) của Vua Shaka và Đại chiến Isandlwana (22/01/1879 — 20.000 chiến binh Zulu khép Cặp Sừng Trâu tiêu diệt trọn đạo quân chủ lực Anh hơn 1.300 người).',
    ],
    relatedWarIds: ['anglo-zulu-war'],
    relatedCommanderIds: ['cetshwayo'],
    phases: [
      {
        phaseTitle: '1. Tách Bốn Khối: Ngực – Hai Sừng – Lưng Dự Bị',
        tacticalNote:
          'Ngay khi phát hiện tuyến súng trường địch, đại quân Impi tự động mở thế Trâu Rừng: Bộ Ngực cựu binh tiến thẳng chính diện, hai Cặp Sừng thanh niên tách rộng chạy ẩn theo khe đồi, Phần Lưng dự bị ngồi quay lưng chờ lệnh.',
        units: [
          { id: 'zu-en', side: 'enemy', kind: 'ranged', label: 'Tuyến Súng Trường & Pháo Địch', x: 320, y: 112, w: 200, h: 42 },
          { id: 'zu-hL', side: 'ally', kind: 'infantry', label: 'Sừng Trái (Thanh niên tốc độ)', x: 115, y: 195, w: 135, h: 34 },
          { id: 'zu-chest', side: 'ally', kind: 'pikemen', label: 'Bộ Ngực Isifuba (Cựu binh)', x: 320, y: 222, w: 175, h: 40 },
          { id: 'zu-hR', side: 'ally', kind: 'infantry', label: 'Sừng Phải (Thanh niên tốc độ)', x: 525, y: 195, w: 135, h: 34 },
          { id: 'zu-loins', side: 'ally', kind: 'command', label: 'Phần Lưng Umuva (Dự bị giữ nhịp)', x: 320, y: 292, w: 175, h: 34 },
        ],
        arrows: [
          { from: [320, 198], to: [320, 142], side: 'ally', label: 'Ghim hỏa lực địch' },
          { from: [115, 175], to: [155, 72], curve: [95, 105], side: 'ally', label: 'Sừng trái vươn xa' },
          { from: [525, 175], to: [485, 72], curve: [545, 105], side: 'ally', label: 'Sừng phải vươn xa' },
        ],
      },
      {
        phaseTitle: '2. Bộ Ngực Nằm Rạp Tránh Đạn – Hai Sừng Chập Đỉnh Sau Lưng',
        tacticalNote:
          'Bộ Ngực lợi dụng cỏ cao tiến theo đợt xung phong ngắn buộc địch phải bắn vội làm nóng nòng súng và cạn hộp đạn; đúng lúc ấy hai Cặp Sừng chạy chân trần vòng tít ra sau lưng doanh trại địch!',
        units: [
          { id: 'zu-hL', side: 'ally', kind: 'infantry', label: 'Đầu Sừng Trái khép lưng', x: 230, y: 65, w: 130, h: 34 },
          { id: 'zu-hR', side: 'ally', kind: 'infantry', label: 'Đầu Sừng Phải khép lưng', x: 410, y: 65, w: 130, h: 34 },
          { id: 'zu-en', side: 'enemy', kind: 'ranged', label: 'Tuyến địch cạn đạn & lộ cả hai sườn!', x: 320, y: 135, w: 190, h: 42 },
          { id: 'zu-chest', side: 'ally', kind: 'pikemen', label: 'Bộ Ngực áp sát 50m!', x: 320, y: 198, w: 185, h: 40 },
          { id: 'zu-loins', side: 'ally', kind: 'command', label: 'Phần Lưng đứng dậy tiến lên', x: 320, y: 268, w: 175, h: 34 },
        ],
        arrows: [
          { from: [265, 65], to: [320, 65], side: 'ally', label: 'Hai đầu sừng chạm nhau!' },
          { from: [375, 65], to: [320, 65], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Toàn Tuyến Gầm Vang "Usuthu!" Giáp Lá Cà Đoản Thương Iklwa',
        tacticalNote:
          'Hai Sừng đánh ập vào hậu trại kho đạn, Bộ Ngực và Phần Lưng đồng loạt bật dậy gạt khiên địch bằng khiên da bò Isihlangu và đâm đoản thương Iklwa tiêu diệt toàn bộ quân địch giữa vòng vây!',
        units: [
          { id: 'zu-horns', side: 'ally', kind: 'infantry', label: 'Hai Sừng khóa chặt hậu trại Địch', x: 320, y: 78, w: 245, h: 34 },
          { id: 'zu-en', side: 'enemy', kind: 'ranged', label: 'Quân địch vỡ trận trong vòng vây kín', x: 320, y: 142, w: 160, h: 40 },
          { id: 'zu-chest', side: 'ally', kind: 'pikemen', label: 'Bộ Ngực + Phần Lưng cận chiến Iklwa!', x: 320, y: 205, w: 235, h: 44 },
        ],
        arrows: [
          { from: [320, 98], to: [320, 120], side: 'ally' },
          { from: [320, 182], to: [320, 164], side: 'ally', label: 'Hợp kích dứt điểm' },
        ],
      },
    ],
  },
  {
    id: 'drone-swarm-multidomain-killweb-2026',
    shortName: 'Thế Trận Bầy Đàn UAV, EW & Lưới Sát Thương AI (2026)',
    name: 'Thế Trận Phân Tán Bầy Đàn Không Người Lái (UAV/USV), Chế Áp Điện Từ & Mạng Lưới Sát Thương Đa Miền AI',
    originalOrAltName: 'Distributed Unmanned Swarm, EW Spectrum Dominance & AI Sensor-to-Shooter Kill Web (2020–2026)',
    category: 'modern-multidomain',
    eraId: 'twenty-first-century',
    flagCode: 'nato',
    originAndStrategists: 'Các Binh chủng Hệ thống Không người lái & Tác chiến Đa miền Thế kỷ 21 (Mỹ, Nga, Ukraine, Trung Quốc, Israel — 2020 đến 12/2026)',
    activePeriod: '2020 – Hiện tại (12/2026)',
    startYear: 2020,
    terrainPreset: 'digital-multidomain',
    idealTerrain: 'Mọi địa hình đất liền, đô thị, biển kín và vùng trời tiền tuyến "Trong suốt 15–30 km" dưới mắt vệ tinh – cảm biến nhiệt',
    corePrinciple:
      'Cuộc lật đổ hoàn toàn cách bày trận tập trung truyền thống: trên chiến trường năm 2026, hễ gom từ 5–10 xe tăng thành một đoàn là lập tức bị UAV trinh sát ảnh nhiệt phát hiện và hứng mưa pháo dẫn đường + bầy đàn FPV chỉ sau 2 phút! Thế trận mới chuyển sang **"Phân tán cực nhỏ về hình thể – Nhưng hội tụ tức thời về hỏa lực qua mạng AI"**: dùng UAV mồi nhử + Tác chiến Điện tử (EW) chọc mù radar địch, rồi phóng bầy đàn FPV/Cáp quang + Tên lửa chính xác từ hàng chục vị trí ẩn nấp cách xa nhau tấn công cùng một giây!',
    formationStructure:
      'Tầng Cao (Vũ trụ & Độ cao lớn): Vệ tinh SAR/Quang học + UAV trinh sát cánh bằng MALE soi sáng chiến trường 24/7. Tầng Giữa (Phổ Điện từ & Không trung): Trạm gây nhiễu EW + Mồi bẫy điện tử (Decoys) làm lộ vị trí tên lửa phòng không địch + Bầy đàn Đạn tuần kích & Drone FPV/Cáp quang 20 km. Tầng Mặt đất/Biển: Các phân đội nhỏ 3–4 người giấu dưới hầm ngầm, pháo tự hành "Bắn – Chạy trong 60 giây" (Shoot-and-Scoot) và xuồng không người lái USV săn hạm đội.',
    strengths: [
      'Không có một khối trung tâm lớn nào để đối phương dùng bom lượn hay tên lửa đạn đạo tiêu diệt gọn.',
      'Chi phí phi đối xứng cực đại: một bầy 20 chiếc UAV/USV trị giá 20.000 USD có thể đánh hỏng tổ hợp phòng không hoặc hộ vệ hạm trị giá 100–300 triệu USD.',
    ],
    weaknessesAndCounters:
      'Phụ thuộc lớn vào liên kết dữ liệu vệ tinh, pin năng lượng trong thời tiết bão tuyết/sương mù dày và đang đối mặt thế hệ khắc chế mới năm 2025–2026: Pháo phòng không bắn đạn nổ mảnh lập trình (Ahead), Vũ khí vi ba chùm rộng nướng mạch điện cả bầy drone (HPM), Laser phòng không chi phí 2 USD/phát bắn và UAV đánh chặn săn UAV trên không!',
    famousBattlesApplied: [
      'Chiến trường Nagorno-Karabakh (2020), Chiến dịch mặt đất & Hạm đội Biển Đen trong xung đột Nga – Ukraine (2022–2026) và các trận đấu trí Bầy đàn UAV – Tên lửa vs Hệ thống phòng thủ đa tầng tại Trung Đông (2024–2026).',
    ],
    relatedWarIds: [
      'nagorno-karabakh-2020',
      'russia-ukraine-war',
      'iran-israel-us-wars-2025-2026',
    ],
    relatedCommanderIds: [],
    phases: [
      {
        phaseTitle: '1. Vệ Tinh & UAV Trinh Sát Làm "Trong Suốt" Chiến Trường',
        tacticalNote:
          'Thay vì dàn hàng bộ binh ở tiền tuyến, lực lượng ta tản nhỏ ẩn dưới công sự phân tán; trên cao UAV trinh sát cánh bằng + Vệ tinh quét ảnh nhiệt phát hiện đoàn xe thiết giáp và đài radar phòng không địch.',
        units: [
          { id: 'dr-en-sam', side: 'enemy', kind: 'ranged', label: 'Tổ hợp Phòng không & EW Địch', x: 210, y: 82, w: 145, h: 34 },
          { id: 'dr-en-arm', side: 'enemy', kind: 'armor', label: 'Đoàn Thiết giáp & Hậu cần Địch', x: 435, y: 92, w: 155, h: 36 },
          { id: 'dr-isr', side: 'ally', kind: 'drone', label: 'UAV Trinh sát ISR + Vệ tinh AI Chỉ thị', x: 320, y: 175, w: 200, h: 34 },
          { id: 'dr-ew', side: 'ally', kind: 'command', label: 'Tổ EW & Trung tâm AI', x: 130, y: 285, w: 125, h: 32 },
          { id: 'dr-fpv', side: 'ally', kind: 'drone', label: 'Tổ Phóng FPV / Cáp quang (Phân tán)', x: 320, y: 285, w: 165, h: 32 },
          { id: 'dr-art', side: 'ally', kind: 'ranged', label: 'Pháo / HIMARS Bắn-Chạy', x: 515, y: 285, w: 130, h: 32 },
        ],
        arrows: [
          { from: [320, 155], to: [225, 102], side: 'ally', dashed: true, label: 'Quét tọa độ thời gian thực' },
          { from: [320, 155], to: [435, 112], side: 'ally', dashed: true },
        ],
      },
      {
        phaseTitle: '2. Phóng Mồi Bẫy & Chế Áp Phổ Điện Từ (SEAD / EW)',
        tacticalNote:
          'Trạm EW phóng chùm nhiễu làm mù thông tin địch, đồng thời thả tốp UAV mồi bẫy giá rẻ bay trước: ngay khoảnh khắc radar phòng không địch bật sóng bắn mồi bẫy, đạn tuần kích lập tức khóa sóng đánh sập đài radar!',
        units: [
          { id: 'dr-en-sam', side: 'enemy', kind: 'ranged', label: 'Radar bật sóng lộ vị trí!', x: 210, y: 82, w: 145, h: 34 },
          { id: 'dr-en-arm', side: 'enemy', kind: 'armor', label: 'Đoàn xe mất ô phòng không & mất liên lạc', x: 435, y: 105, w: 165, h: 36 },
          { id: 'dr-decoy', side: 'ally', kind: 'drone', label: 'UAV Mồi bẫy + Đạn tuần kích diệt Radar', x: 210, y: 165, w: 175, h: 34 },
          { id: 'dr-swarm', side: 'ally', kind: 'drone', label: 'Bầy đàn Drone FPV Cáp quang xuất kích!', x: 425, y: 195, w: 180, h: 36 },
          { id: 'dr-ew', side: 'ally', kind: 'command', label: 'EW Gây nhiễu vô tuyến địch', x: 130, y: 285, w: 135, h: 32 },
          { id: 'dr-art', side: 'ally', kind: 'ranged', label: 'Tên lửa/Pháo dẫn đường khai hỏa', x: 505, y: 285, w: 145, h: 32 },
        ],
        arrows: [
          { from: [210, 145], to: [210, 102], side: 'ally', label: 'Đánh mù Phòng không' },
          { from: [130, 265], to: [385, 125], side: 'ally', dashed: true, label: 'Chế áp sóng EW' },
        ],
      },
      {
        phaseTitle: '3. Bầy Đàn Không Người Lái & Hỏa Lực Hội Tụ ("Kill Web")',
        tacticalNote:
          'Dù lực lượng mặt đất của ta không hề tập trung lộ diện, bầy đàn FPV cáp quang (miễn nhiễm gây nhiễu) từ nhiều hướng cùng đạn pháo chính xác hội tụ tiêu diệt đoàn thiết giáp địch rồi rút cơ động trong 60 giây!',
        units: [
          { id: 'dr-en-sam', side: 'enemy', kind: 'ranged', label: 'Phòng không bị loại khỏi vòng chiến', x: 180, y: 78, w: 140, h: 32 },
          { id: 'dr-en-arm', side: 'enemy', kind: 'armor', label: 'Đoàn cơ giới tê liệt trong Vùng Xám', x: 425, y: 112, w: 160, h: 38 },
          { id: 'dr-sw1', side: 'ally', kind: 'drone', label: 'Bầy FPV Cánh Trái', x: 265, y: 135, w: 115, h: 32 },
          { id: 'dr-sw2', side: 'ally', kind: 'drone', label: 'Bầy FPV Cáp quang Bổ nhào', x: 425, y: 192, w: 155, h: 34 },
          { id: 'dr-ugv', side: 'ally', kind: 'armor', label: 'Robot mặt đất UGV & Phân đội nhỏ giữ chốt', x: 245, y: 282, w: 195, h: 32 },
          { id: 'dr-art', side: 'ally', kind: 'ranged', label: 'Pháo tự hành đã rời vị trí cũ (Shoot & Scoot)', x: 525, y: 265, w: 135, h: 32 },
        ],
        arrows: [
          { from: [325, 130], to: [365, 118], side: 'ally' },
          { from: [425, 174], to: [425, 134], side: 'ally', label: 'Hội tụ bầy đàn' },
          { from: [525, 245], to: [455, 134], side: 'ally', dashed: true },
        ],
      },
    ],
  },
  {
    id: 'chakra-vyuha-padma-indian-spiral',
    shortName: 'Mê Cung Xoáy Ốc Bánh Xe Chakra Vyūha (Ấn Độ)',
    name: 'Trận Đồ Mê Cung Xoáy Ốc Bảy Vòng Bánh Xe (Chakra Vyūha / Padmavyūha Ấn Độ Cổ Đại)',
    originalOrAltName: 'Chakravyūha / Padmavyūha Seven-Ring Rotating Labyrinth (चक्रव्यूह)',
    category: 'eastern-arrays',
    eraId: 'classical',
    flagCode: 'maurya-empire',
    originAndStrategists: 'Kinh điển Quân sự Ấn Độ Cổ đại (Sử thi Mahabharata & Binh pháp Arthashastra của Kautilya)',
    activePeriod: 'Thiên niên kỷ 1 TCN – Thế kỷ 6 SCN',
    startYear: -400,
    terrainPreset: 'plain',
    idealTerrain: 'Đại bình nguyên lưu vực sông Hằng – sông Ấn cho phép triển khai hàng vạn chiến xa, tượng binh và bộ binh thành 7 vòng xoáy ốc',
    corePrinciple:
      'Một trong những trận đồ tâm lý – hình học hiểm hóc nhất phương Đông cổ đại: toàn quân không xếp vòng tròn đóng kín mà xếp thành **đường xoáy ốc 7 tầng giống bông sen nở hoặc bánh xe đang quay liên tục** có một cửa dẫn sâu vào tâm trận! Mời gọi dũng tướng địch đâm sâu vào để bắt chủ soái — nhưng càng tiến vào vòng trong, các vòng ngoài đang quay liên tục lập tức **khép liền vết hở sau lưng** như cối xay nuốt gọn kẻ đột nhập không có đường ra!',
    formationStructure:
      'Tứ chủng quân Ấn Độ cổ đại (Chaturanga — tổ tiên trực tiếp của môn Cờ Vua!): Vòng ngoài cùng là Bộ binh khiên giáo & Cung thủ tre dài; các vòng xoáy giữa xen kẽ Kỵ binh và Chiến xa; lõi trung tâm dày đặc **Tượng binh Voi chiến bọc thép** bảo vệ Đại Vương.',
    strengths: [
      'Càng đi sâu vào bên trong, mật độ binh lực và voi chiến càng đặc gấp bội trong khi không gian xoay trở của kẻ đột nhập thu hẹp dần tới không.',
      'Các vòng xoáy luân chuyển liên tục khiến lính mới được thay thế ngay tại chỗ có người ngã xuống.',
    ],
    weaknessesAndCounters:
      'Theo binh pháp Arthashastra: muốn phá Chakra Vyūha tuyệt đối không được chỉ cử một mũi nhọn lẻ loi chui vào rọ (như bi kịch anh hùng Abhimanyu biết cách vào mà không thoát ra được), mà phải dùng **Trận Chùy Kim Cương (Vajra Vyūha)** hoặc hai cánh voi chiến giữ banh rộng miệng lối vào không cho vòng xoáy ngoài khép lại!',
    famousBattlesApplied: [
      'Trận đại chiến Kurukshetra trong truyền thống quân sự Ấn Độ cổ đại, các chiến dịch Tứ binh chủng của Đế quốc Maurya và Trận Sông Hydaspes (326 TCN — Vua Porus dàn 200 voi chiến khóa chặt thiết kỵ Macedonia).',
    ],
    relatedWarIds: ['kalinga-war-ashoka', 'alexander-conquests'],
    relatedCommanderIds: ['cmd-w2-ashoka-dai-de', 'alexander-the-great'],
    phases: [
      {
        phaseTitle: '1. Mở Cửa Xoáy Ốc Bánh Xe 7 Tầng Mời Gọi Địch',
        tacticalNote:
          'Các vòng Bộ – Xa – Kỵ – Tượng quay chậm theo hình xoáy ốc để lộ một hành lang hẹp dẫn thẳng về phía Trung tâm, kích thích mũi xung kích của địch lao vào.',
        units: [
          { id: 'ck-en', side: 'enemy', kind: 'cavalry', shape: 'wedge', label: 'Mũi Đột Kích Địch nhắm vào cửa mở!', x: 320, y: 55, w: 185, h: 40 },
          { id: 'ck-r1L', side: 'ally', kind: 'infantry', shape: 'circle', label: 'Vòng Ngoài Tây (Xoay)', x: 155, y: 128, w: 145, h: 32 },
          { id: 'ck-r1R', side: 'ally', kind: 'infantry', shape: 'circle', label: 'Vòng Ngoài Đông (Xoay)', x: 485, y: 128, w: 145, h: 32 },
          { id: 'ck-r2L', side: 'ally', kind: 'cavalry', shape: 'circle', label: 'Vòng Giữa Chiến Xa', x: 175, y: 205, w: 140, h: 32 },
          { id: 'ck-core', side: 'ally', kind: 'elephant', shape: 'circle', label: 'Tâm Trận Tượng Binh & Đại Vương', x: 320, y: 225, w: 185, h: 42 },
          { id: 'ck-r2R', side: 'ally', kind: 'cavalry', shape: 'circle', label: 'Vòng Giữa Kỵ Cung', x: 465, y: 205, w: 140, h: 32 },
          { id: 'ck-bot', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Đáy Vòng Xoáy Khóa Kín', x: 320, y: 298, w: 235, h: 32 },
        ],
        arrows: [
          { from: [320, 78], to: [320, 158], side: 'enemy', label: 'Lao sâu vào hành lang' },
        ],
      },
      {
        phaseTitle: '2. Bánh Xe Xoay Tròn Đóng Sập Lối Thoát Phía Sau',
        tacticalNote:
          'Ngay khi mũi tiên phong của địch vừa lọt vào tầng trong, Vòng Ngoài xoay khép kín miệng cửa ngăn chặn hoàn toàn đại quân tiếp viện của địch ở bên ngoài!',
        units: [
          { id: 'ck-en-out', side: 'enemy', kind: 'infantry', label: 'Viện binh Địch bị chặn cứng ở ngoài!', x: 320, y: 48, w: 205, h: 32 },
          { id: 'ck-seal', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Vòng Ngoài Xoay Khép Kín Cửa Vào!', x: 320, y: 105, w: 255, h: 34 },
          { id: 'ck-en-in', side: 'enemy', kind: 'cavalry', label: 'Mũi Đột Kích Địch bị cắt đứt cô lập!', x: 320, y: 172, w: 175, h: 36 },
          { id: 'ck-r2L', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Xoáy Trái ép vào', x: 140, y: 185, w: 120, h: 34 },
          { id: 'ck-r2R', side: 'ally', kind: 'ranged', shape: 'circle', label: 'Xoáy Phải ép vào', x: 500, y: 185, w: 120, h: 34 },
          { id: 'ck-core', side: 'ally', kind: 'elephant', shape: 'circle', label: 'Đàn Voi Chiến Tâm Trận Nghênh Đánh', x: 320, y: 252, w: 215, h: 42 },
        ],
        arrows: [
          { from: [200, 105], to: [315, 105], side: 'ally', label: 'Bánh xe khép cổng' },
          { from: [202, 185], to: [232, 178], side: 'ally' },
          { from: [438, 185], to: [408, 178], side: 'ally' },
        ],
      },
      {
        phaseTitle: '3. Bảy Vòng Sen Khép Cánh & Tượng Binh Nghiền Nát Lõi',
        tacticalNote:
          'Mũi quân địch kẹt trong tâm xoáy ốc bị đàn voi chiến bọc sắt và mưa cung từ 7 vòng đồng tâm ép chặt tiêu diệt gọn trong khi viện binh bên ngoài bất lực rút lui!',
        units: [
          { id: 'ck-seal', side: 'ally', kind: 'pikemen', shape: 'circle', label: 'Vành Ngoài Đẩy Lui Viện Binh Địch', x: 320, y: 88, w: 265, h: 34 },
          { id: 'ck-en-in', side: 'enemy', kind: 'cavalry', label: 'Địch bị tiêu diệt trong lõi Xoáy Ốc', x: 320, y: 168, w: 165, h: 38 },
          { id: 'ck-core', side: 'ally', kind: 'elephant', shape: 'circle', label: 'Tượng Binh + 7 Vòng Chakra Siết Nghẹt 360°!', x: 320, y: 248, w: 255, h: 42 },
        ],
        arrows: [
          { from: [320, 108], to: [320, 146], side: 'ally' },
          { from: [320, 224], to: [320, 190], side: 'ally', label: 'Tượng binh nghiền nát' },
        ],
      },
    ],
  },
  {
    id: 'amphibious-combined-overlord',
    shortName: 'Trận Đồ Đổ Bộ Hiệp Đồng Hải – Lục – Không (D-Day)',
    name: 'Trận Đồ Đổ Bộ Đường Biển Hiệp Đồng Hải – Lục – Không – Nhảy Dù Đa Thê Đội (Chiến Dịch Overlord)',
    originalOrAltName: 'Joint Amphibious & Vertical Envelopment Landing Doctrine (Normandy D-Day 1944)',
    category: 'modern-multidomain',
    eraId: 'twentieth-century',
    flagCode: 'usa',
    originAndStrategists: 'Đại tướng Dwight D. Eisenhower, Thống chế Bernard Montgomery & Thủy quân Lục chiến Mỹ – Anh (1943 – 1945)',
    activePeriod: '1942 – Hiện tại (12/2026)',
    startYear: 1944,
    terrainPreset: 'open-sea',
    idealTerrain: 'Bờ biển phòng thủ kiên cố (như Bức tường Đại Tây Dương Normandy hoặc các đảo san hô Thái Bình Dương)',
    corePrinciple:
      'Đổ bộ từ biển lên bờ biển có lô cốt bê tông là bài toán khó bậc nhất chiến tranh vì lính trên xuồng hoàn toàn phơi mình trên mặt nước! Lời giải hiện đại là **kẹp bờ biển địch từ cả hai phía Biển và Đất liền cùng lúc**: nửa đêm thả **Sư đoàn Nhảy dù từ trên trời xuống khóa sau lưng bờ biển** không cho xe tăng dự bị địch ra bãi biển, bình minh dùng Thiết giáp hạm + Không quân dội bão lửa làm câm lô cốt, rồi đưa hàng nghìn tàu há mồm LST – xe tăng lội nước đổ bộ lập đầu cầu!',
    formationStructure:
      '1. Mũi Nghi Binh Chiến Lược (Fortitude): Đánh lừa địch giữ chủ lực ở Calais. 2. Thê Đội Bao Vây Thẳng Đứng (Lính dù thả đêm sâu 10–15 km sau bờ biển). 3. Tuyến Pháo Hạm Thiết Giáp & Không Quân Chế Áp Bờ Biển. 4. Sóng Đổ Bộ Thủy – Thiết Giáp (Xuồng Higgins LCVP, Xe tăng lội nước DD, Công binh phá vật cản thủy triều) mở rộng và nối liền 5 bãi đổ bộ thành một mặt trận liên hoàn.',
    strengths: [
      'Biến đại dương từ rào cản tự nhiên thành "đại lộ cơ động bất ngờ" có thể đánh vào bất kỳ điểm nào dọc hàng nghìn km bờ biển địch.',
      'Lính dù khóa chặt các cây cầu phía sau khiến các sư đoàn xe tăng dự bị địch bị tê liệt trong 24 giờ vàng đầu tiên.',
    ],
    weaknessesAndCounters:
      'Phụ thuộc cực kỳ nhạy cảm vào dự báo khí tượng, sóng biển, thủy triều và ưu thế làm chủ bầu trời – mặt biển tuyệt đối; nếu mất quyền làm chủ trên không thì hạm đội đổ bộ không thể neo đậu trước tên lửa bờ và không kích.',
    famousBattlesApplied: [
      'Cuộc Đổ bộ Normandy Ngày D-Day (06/06/1944 — chiến dịch đổ bộ đường biển lớn nhất lịch sử nhân loại với 6.939 tàu chiến và 156.000 quân trong ngày đầu tiên), Chiến dịch Đổ bộ Okinawa (1945) và Đổ bộ Incheon (09/1950).',
    ],
    relatedWarIds: ['world-war-ii', 'korean-war'],
    relatedCommanderIds: ['dwight-eisenhower', 'bernard-montgomery'],
    phases: [
      {
        phaseTitle: '1. Đêm Trước Giờ G — Lính Dù Nhảy Khóa Sau Lưng Bờ Biển',
        tacticalNote:
          'Lúc 01:00 sáng trong bóng đêm, các Sư đoàn Nhảy dù nhảy xuống phía sau Bức tường Phòng thủ Bờ biển của địch, chiếm cầu đường cắt đứt đường ra biển của Sư đoàn Thiết giáp dự bị địch!',
        units: [
          { id: 'am-en-pz', side: 'enemy', kind: 'armor', label: 'Dự bị Thiết giáp Địch trong đất liền', x: 320, y: 48, w: 205, h: 32 },
          { id: 'am-paraL', side: 'ally', kind: 'infantry', label: 'Sư đoàn Dù 82/101 khóa Tây', x: 175, y: 102, w: 165, h: 32 },
          { id: 'am-paraR', side: 'ally', kind: 'infantry', label: 'Sư đoàn Dù 6 Anh khóa Đông', x: 465, y: 102, w: 165, h: 32 },
          { id: 'am-wall', side: 'enemy', kind: 'pikemen', label: 'Lô cốt Bức Tường Bờ Biển Địch (Bị kẹp giữa!)', x: 320, y: 162, w: 320, h: 36 },
          { id: 'am-fleet', side: 'ally', kind: 'naval', label: '7.000 Chiến Hạm & Tàu Đổ Bộ Tiến Vào Trong Đêm', x: 320, y: 282, w: 310, h: 38 },
        ],
        arrows: [
          { from: [320, 68], to: [320, 96], side: 'enemy', dashed: true, label: 'Bị quân Dù chặn cầu!' },
          { from: [320, 258], to: [320, 192], side: 'ally', label: 'Áp sát bãi biển' },
        ],
      },
      {
        phaseTitle: '2. Bình Minh Giờ G — Pháo Hạm Dội Bão Lửa & Sóng Xuồng Đổ Bộ',
        tacticalNote:
          'Thiết giáp hạm và hàng nghìn máy bay ném bom trút bão đạn chế áp tuyến lô cốt bờ biển; hàng trăm xuồng đổ bộ LCVP và xe tăng lội nước đồng loạt ủi bãi trên 5 khu vực!',
        units: [
          { id: 'am-para', side: 'ally', kind: 'infantry', label: 'Quân Dù giữ vững hành lang phía sau bờ biển', x: 320, y: 72, w: 265, h: 32 },
          { id: 'am-wall', side: 'enemy', kind: 'pikemen', label: 'Tuyến Lô cốt Bờ Biển hứng pháo hạm & bom!', x: 320, y: 142, w: 295, h: 36 },
          { id: 'am-wave1', side: 'ally', kind: 'armor', label: 'Sóng Đổ bộ 1: Xuồng LCVP + Tăng DD + Công binh', x: 205, y: 215, w: 195, h: 36 },
          { id: 'am-wave2', side: 'ally', kind: 'armor', label: 'Sóng Đổ bộ 2: Mở đầu cầu Utah – Omaha – Gold', x: 435, y: 215, w: 195, h: 36 },
          { id: 'am-bb', side: 'ally', kind: 'naval', label: 'Thiết Giáp Hạm Pháo 356–406mm Bắn Yểm Trợ', x: 320, y: 295, w: 285, h: 34 },
        ],
        arrows: [
          { from: [205, 195], to: [235, 162], side: 'ally', label: 'Ủi bãi đột phá' },
          { from: [435, 195], to: [405, 162], side: 'ally' },
          { from: [320, 275], to: [320, 162], side: 'ally', dashed: true, label: 'Hỏa lực pháo hạm' },
        ],
      },
      {
        phaseTitle: '3. Nối Liền Đầu Cầu Chiến Lược & Đổ Hàng Vạn Xe Tăng Lên Bờ',
        tacticalNote:
          'Năm bãi đổ bộ nối liền với các Sư đoàn Nhảy dù thành một đầu cầu vững chắc; cảng nhân tạo Mulberry lắp ghép xong đổ hàng trăm nghìn quân và sư đoàn thiết giáp tràn sâu giải phóng lục địa!',
        units: [
          { id: 'am-en-ret', side: 'enemy', kind: 'armor', label: 'Tuyến phòng thủ bờ biển Địch vỡ toang rút sâu', x: 320, y: 55, w: 245, h: 32 },
          { id: 'am-head', side: 'ally', kind: 'armor', shape: 'wedge', label: 'Các Quân Đoàn Thiết Giáp Tràn Khỏi Đầu Cầu!', x: 320, y: 138, w: 285, h: 44 },
          { id: 'am-port', side: 'ally', kind: 'command', label: 'Đầu Cầu Liên Hoàn & Cảng Nhân Tạo Mulberry', x: 320, y: 222, w: 275, h: 36 },
          { id: 'am-sup', side: 'ally', kind: 'naval', label: 'Cầu Tàu Vận Tải Tiếp Vận Liên Tục Từ Biển', x: 320, y: 292, w: 265, h: 32 },
        ],
        arrows: [
          { from: [320, 200], to: [320, 162], side: 'ally' },
          { from: [320, 114], to: [320, 76], side: 'ally', label: 'Thọc sâu giải phóng' },
        ],
      },
    ],
  },
];

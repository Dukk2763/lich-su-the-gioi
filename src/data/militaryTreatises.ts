import { EraId } from '../types/history';

export type TreatiseTradition =
  | 'vietnam'
  | 'east-asia'
  | 'south-west-asia'
  | 'western-modern';

export interface MilitaryTreatiseRecord {
  id: string;
  shortName: string;
  title: string;
  originalTitle: string;
  author: string;
  polityOrCivilization: string;
  flagCode: string;
  eraId: EraId;
  tradition: TreatiseTradition;
  composedPeriod: string;
  yearNumeric: number;
  structureAndChapters: string;
  immortalMaxim: string;
  corePhilosophy: string;
  strategicPillars: string[];
  battlefieldApplications: string[];
  historicalInfluence: string;
  relatedWarIds: string[];
  relatedCommanderIds: string[];
}

export const TREATISE_TRADITION_META: Record<
  TreatiseTradition,
  { label: string; shortLabel: string; badgeClass: string }
> = {
  vietnam: {
    label: 'Binh Thư & Học Thuyết Quân Sự Việt Nam',
    shortLabel: 'Binh Thư Việt Nam',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/40',
  },
  'east-asia': {
    label: 'Võ Kinh Thất Thư & Binh Pháp Đông Á',
    shortLabel: 'Binh Pháp Đông Á',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
  },
  'south-west-asia': {
    label: 'Binh Thư Ấn Độ, Ba Tư & Đông Địa Trung Hải',
    shortLabel: 'Ấn Độ & Đông La Mã',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-400/40',
  },
  'western-modern': {
    label: 'Lý Luận Quân Sự Phương Tây & Hiện Đại – Đa Miền',
    shortLabel: 'Phương Tây & Hiện Đại',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/40',
  },
};

export const MILITARY_TREATISES: MilitaryTreatiseRecord[] = [
  // ======================== 1. VIỆT NAM (4 BỘ) ========================
  {
    id: 'binh-thu-yeu-luoc-van-kiep',
    shortName: 'Binh Thư Yếu Lược & Vạn Kiếp Tông Bí Truyền Thư',
    title: 'Binh Thư Yếu Lược & Vạn Kiếp Tông Bí Truyền Thư',
    originalTitle: '兵書要略 • 萬劫宗秘傳書 (Đại Việt — Triều Trần)',
    author: 'Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn',
    polityOrCivilization: 'Quốc gia Đại Việt (Vương triều Nhà Trần)',
    flagCode: 'dai-viet-tran',
    eraId: 'medieval',
    tradition: 'vietnam',
    composedPeriod: '~1284 – 1300',
    yearNumeric: 1284,
    structureAndChapters:
      'Gồm 4 quyển chính tổng hợp tinh hoa thiên văn – địa hình sông nước Đại Việt, phép chọn tướng, luyện quân, bày trận hư thực, hỏa công – thủy chiến và nghệ thuật giữ nước lấy ít địch nhiều; đi kèm áng hùng văn khích lệ tướng sĩ "Hịch Tướng Sĩ".',
    immortalMaxim:
      '"Quân quý ở tinh nhuệ, không quý ở số đông... Khoan thư sức dân để làm kế sâu rễ bền gốc, đó là thượng sách giữ nước muôn đời!"',
    corePhilosophy:
      'Việt hóa sáng tạo quy luật chiến tranh trên địa hình sông ngòi nhiệt đới: xây dựng khối đại đoàn kết "vua tôi đồng tâm, anh em hòa mục, cả nước góp sức" và nghệ thuật "Lấy đoản binh chế trường trận" để hóa giải sức mạnh kỵ binh thảo nguyên số 1 thế giới.',
    strategicPillars: [
      '"Phụ tử chi binh": Tướng và quân một lòng như cha con thì mới có thể dùng vào việc sinh tử đại nghĩa.',
      '"Dĩ đoản chế trường, tránh mũi nhọn ban đầu": Khi giặc mới tới khí thế như lửa cháy gió táp thì chủ động rút lui chiến lược, thực hiện "Thanh dã" (vườn không nhà trống) cắt đứt lương thảo.',
      'Nắm vững con nước thủy triều và hệ thống sông ngòi chằng chịt của Đại Việt để biến ưu thế thuyền lớn – ngựa nhanh của giặc thành nấm mồ tập thể.',
    ],
    battlefieldApplications: [
      'Kháng chiến chống Nguyên Mông lần 2 (1285): Rút khỏi Thăng Long bảo toàn chủ lực, rồi phản công thần tốc tại Tây Kết – Hàm Tử – Chương Dương.',
      'Đại thắng Bạch Đằng (09/04/1288): Kết hợp đánh đứt đoàn thuyền lương Trương Văn Hổ tại Vân Đồn với trận địa cọc ngầm lợi dụng triều rút bắt sống toàn bộ Ô Mã Nhi, Phàn Tiếp.',
    ],
    historicalInfluence:
      'Đặt nền móng lý luận đầu tiên và rực rỡ nhất cho trường phái Quân sự Giữ nước Việt Nam, được giảng dạy xuyên suốt từ Võ học sở thời Trần – Lê tới các học viện quân sự Việt Nam hiện đại.',
    relatedWarIds: ['dai-viet-mongol-wars', 'bach-dang-938'],
    relatedCommanderIds: ['tran-hung-dao'],
  },
  {
    id: 'tam-cong-quan-trung-tu-menh',
    shortName: 'Học Thuyết Tâm Công & Quân Trung Từ Mệnh Tập',
    title: 'Học Thuyết "Mưu Phạt Tâm Công" & Quân Trung Từ Mệnh Tập',
    originalTitle: '軍中詞命集 • 攻心之術 (Khởi nghĩa Lam Sơn)',
    author: 'Đại Quân sư Nguyễn Trãi & Bình Định Vương Lê Lợi',
    polityOrCivilization: 'Quốc gia Đại Việt (Khởi nghĩa Lam Sơn – Nhà Hậu Lê)',
    flagCode: 'dai-viet-le',
    eraId: 'early-modern',
    tradition: 'vietnam',
    composedPeriod: '1423 – 1428',
    yearNumeric: 1426,
    structureAndChapters:
      'Tập hợp hơn 70 bức thư dụ hàng, văn chiến luận sắc bén gửi thẳng cho các tổng binh, đô đốc và tướng sĩ nhà Minh đang đóng trong thành (Phương Chính, Vương Thông, Sơn Thọ) kết tinh trong tổng kết chiến lược "Bình Ngô Sách" và "Bình Ngô Đại Cáo".',
    immortalMaxim:
      '"Mưu phạt tâm công, bất chiến tự khuất — Đánh vào lòng người làm rệu rã ý chí xâm lược từ bên trong còn sắc bén hơn mười vạn mũi giáo công thành!"',
    corePhilosophy:
      'Nâng tư tưởng chính trị – tâm lý chiến lên ngang tầm một binh chủng quyết định thắng lợi: phân tích rõ thiên thời – địa lợi – nhân hòa và sự phi nghĩa tất bại của quân xâm lược khiến hàng vạn quân Minh trong các thành Nghệ An, Tân Bình, Thuận Hóa, Đông Quan tự mở cửa xin hàng không tốn một mũi tên.',
    strategicPillars: [
      '"Tâm công" đi đôi với "Vây thành diệt viện": Dùng thư từ sắc bén làm lung lay tinh thần tướng giữ thành, đồng thời dồn tinh binh tiêu diệt sạch viện binh ngoài biên ải để đập tan hy vọng cuối cùng của địch.',
      '"Lấy yếu chống mạnh, hay đánh bất ngờ; lấy ít địch nhiều, thường dùng mai phục" (Phú núi Chí Linh).',
      'Nghệ thuật kết thúc chiến tranh nhân đạo: Mở Hội thề Đông Quan, cấp 500 thuyền và hàng nghìn ngựa cho 10 vạn hàng binh Vương Thông về nước nhằm "dập tắt muôn đời chiến tranh".',
    ],
    battlefieldApplications: [
      'Bức hàng không cần đánh thành tại Tân Bình, Thuận Hóa, Diễn Châu, Nghệ An (1425–1427), giải phóng hàng vạn dân binh bổ sung vào nghĩa quân Lam Sơn.',
      'Sau khi chém Liễu Thăng tại Chi Lăng – Xương Giang (10–11/1427), dùng di vật Liễu Thăng và thư Tâm công buộc Tổng binh Vương Thông ở Đông Quan xin giảng hòa rút quân.',
    ],
    historicalInfluence:
      'Đỉnh cao độc nhất vô nhị trong lịch sử quân sự thế giới về nghệ thuật kết hợp đấu tranh quân sự, đấu tranh chính trị – tâm lý và ngoại giao nhân văn.',
    relatedWarIds: ['lam-son-uprising'],
    relatedCommanderIds: ['nguyen-trai', 'le-loi'],
  },
  {
    id: 'ho-truong-khu-co',
    shortName: 'Hổ Trướng Khu Cơ (Đào Duy Từ)',
    title: 'Hổ Trướng Khu Cơ — Bộ Binh Thư Hoàn Chỉnh Cổ Nhất Của Việt Nam Hiện Còn',
    originalTitle: '虎帳樞機 ("Máy Then Chốt Nơi Màn Trướng Hổ")',
    author: 'Quân sư Lộc Khê Hầu Đào Duy Từ (1572 – 1634)',
    polityOrCivilization: 'Đại Việt (Chúa Nguyễn Đàng Trong)',
    flagCode: 'nguyen-lords-dang-trong',
    eraId: 'early-modern',
    tradition: 'vietnam',
    composedPeriod: '1627 – 1634',
    yearNumeric: 1630,
    structureAndChapters:
      'Chia làm 3 Tập (Tập Thiên – Tập Địa – Tập Nhân) bao quát toàn diện: thiên văn khí tượng chiến trường, phép chọn – thưởng – phạt tướng, kỹ thuật đúc súng hỏa mai & đại bác thuốc súng, phép dạy kỵ xạ và sơ đồ biến hóa Khổng Minh Bát Trận – Lục Hoa Trận phù hợp địa hình đèo sông miền Trung.',
    immortalMaxim:
      '"Làm tướng trước phải xét địa thế núi sông như khóa sắt, sau mới điều binh hỏa khí ứng biến khôn lường như máy cơ quan trong trướng hổ."',
    corePhilosophy:
      'Kết hợp uyên bác binh pháp phương Đông cổ điển với kỹ thuật hỏa khí cận đại và công trình phòng thủ địa hình đèo – biển – đầm phá miền Trung để lấy lực lượng Đàng Trong nhỏ hơn 4 lần giữ vững trước đại quân Chúa Trịnh Đàng Ngoài.',
    strategicPillars: [
      'Công trình phòng thủ liên hoàn dựa vào địa hình yết hầu giữa dãy Trường Sơn và biển Đông (hệ thống Lũy Trường Dục và Lũy Thầy – Đồng Hới dài 18 km).',
      'Tiêu chuẩn hóa kỹ thuật pha chế thuốc súng, tập bắn súng hỏa mai theo hiệu lệnh cờ trống và phối hợp pháo đài đất với thủy đội cửa sông Nhật Lệ.',
      'Đề cao công tác tình báo phản gián (tiêu biểu là kế "chiếc mâm hai đáy" trả sắc phong cho Chúa Trịnh Tráng).',
    ],
    battlefieldApplications: [
      'Hệ thống Lũy Thầy do Đào Duy Từ thiết kế đã đứng vững bất khả xâm phạm suốt 7 cuộc đại chiến Trịnh – Nguyễn (1627–1672), đẩy lùi những đạo quân Trịnh đông tới 10–18 vạn người.',
    ],
    historicalInfluence:
      'Được sử dụng làm sách giáo khoa chính thức cho các kỳ thi Võ cử suốt thời các Chúa Nguyễn và Vương triều Nhà Nguyễn thế kỷ 17–19.',
    relatedWarIds: ['trinh-nguyen-war'],
    relatedCommanderIds: ['cmd-w2-dao-duy-tu'],
  },
  {
    id: 'chien-tranh-nhan-dan-viet-nam',
    shortName: 'Học Thuyết Chiến Tranh Nhân Dân Việt Nam Hiện Đại',
    title: 'Học Thuyết Chiến Tranh Nhân Dân & Nghệ Thuật Quân Sự Việt Nam Thời Đại Hồ Chí Minh',
    originalTitle: 'Chiến Tranh Nhân Dân, Quân Đội Nhân Dân (Thế Kỷ 20 – 21)',
    author: 'Chủ tịch Hồ Chí Minh & Đại tướng Tổng Tư lệnh Võ Nguyên Giáp',
    polityOrCivilization: 'Việt Nam Dân chủ Cộng hòa / Cộng hòa Xã hội Chủ nghĩa Việt Nam',
    flagCode: 'vietnam',
    eraId: 'twentieth-century',
    tradition: 'vietnam',
    composedPeriod: '1944 – 1975 (Phát triển Thế trận Quốc phòng Toàn dân đến 12/2026)',
    yearNumeric: 1954,
    structureAndChapters:
      'Hệ thống tác phẩm kinh điển ("Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân", "Kháng chiến nhất định thắng lợi" của Trường Chinh, "Chiến tranh nhân dân, Quân đội nhân dân", "Điện Biên Phủ – Điểm hẹn lịch sử" của Đại tướng Võ Nguyên Giáp).',
    immortalMaxim:
      '"Toàn dân, toàn diện, trường kỳ, dựa vào sức mình là chính... Đánh chắc, tiến chắc; không chắc thắng không đánh!"',
    corePhilosophy:
      'Biến cả đất nước thành một trận đồ thiên la địa võng không tiền tuyến – không hậu phương cố định đối với kẻ xâm lược: mỗi người dân là một chiến sĩ, mỗi làng xã là một pháo đài, kết hợp nhuần nhuyễn chiến tranh du kích với chiến tranh chính quy hiệp đồng binh chủng hiện đại.',
    strategicPillars: [
      'Tổ chức Ba thứ quân (Bộ đội Chủ lực – Bộ đội Địa phương – Dân quân Tự vệ) tác chiến nhịp nhàng trên Ba vùng chiến lược (Rừng núi – Nông thôn đồng bằng – Đô thị).',
      'Phương châm "Nắm thắt lưng địch mà đánh" (bám sát cự ly cực gần làm vô hiệu hóa ưu thế hỏa lực B-52 và pháo binh hạng nặng của đối phương) kết hợp Binh chủng Đặc công "lấy ít đánh nhiều".',
      'Khi thời cơ chiến lược chín muồi, lập tức chuyển sang phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng" hợp đồng các quân đoàn chủ lực đập tan đầu não đối phương.',
    ],
    battlefieldApplications: [
      'Quyết định lịch sử chuyển từ "Đánh nhanh, thắng nhanh" sang "Đánh chắc, tiến chắc" bằng hệ thống hào vây lấn siết nghẹt Tập đoàn cứ điểm Điện Biên Phủ (07/05/1954).',
      'Thế trận Phòng không Nhân dân đánh bại B-52 tại Hà Nội (12/1972) và Chiến dịch Hồ Chí Minh thần tốc thống nhất đất nước (30/04/1975).',
    ],
    historicalInfluence:
      'Được các học viện quân sự hàng đầu từ Mỹ, Pháp, Anh, Nga tới châu Á – Phi – Mỹ Latinh nghiên cứu như học thuyết chiến tranh giải phóng dân tộc thành công nhất thế kỷ 20.',
    relatedWarIds: ['first-indochina-dien-bien-phu', 'vietnam-war'],
    relatedCommanderIds: ['vo-nguyen-giap'],
  },

  // ======================== 2. ĐÔNG Á (8 BỘ) ========================
  {
    id: 'ton-tu-binh-phap',
    shortName: 'Tôn Tử Binh Pháp (13 Thiên — Tôn Vũ)',
    title: 'Tôn Tử Binh Pháp — 13 Thiên Kinh Điển Của Mọi Thời Đại',
    originalTitle: '孫子兵法 (Sunzi Bingfa — The Art of War)',
    author: 'Binh Thánh Tôn Vũ (Tôn Tử, ~544 – 496 TCN)',
    polityOrCivilization: 'Nước Ngô — Thời Xuân Thu (Trung Hoa Cổ đại)',
    flagCode: 'wu-kingdom',
    eraId: 'classical',
    tradition: 'east-asia',
    composedPeriod: '~512 TCN',
    yearNumeric: -512,
    structureAndChapters:
      '13 Thiên chặt chẽ như một chỉnh thể toán học: 1. Kế (Đánh giá 5 yếu tố Đạo – Thiên – Địa – Tướng – Pháp), 2. Tác chiến, 3. Mưu công, 4. Quân hình, 5. Binh thế, 6. Hư thực, 7. Quân tranh, 8. Cửu biến, 9. Hành quân, 10. Địa hình, 11. Cửu địa, 12. Hỏa công, 13. Dụng gián.',
    immortalMaxim:
      '"Tri bỉ tri kỷ, bách chiến bất đãi (Biết người biết ta, trăm trận không nguy) • Bất chiến nhi khuất nhân chi binh, thiện chi thiện giả dã (Không cần giao chiến mà khuất phục được quân địch mới là đỉnh cao nhất)!"',
    corePhilosophy:
      'Chiến tranh là đại sự sống còn của quốc gia nên tuyệt đối không được đánh vì giận dữ và cấm kỵ chiến tranh kéo dài làm kiệt quệ đất nước ("Binh quý tốc, bất quý cửu"). Bản chất của binh pháp là "Ngụy đạo" (đạo của nghi binh đánh lừa nhận thức đối phương), tránh chỗ thực để đánh vào chỗ hư.',
    strategicPillars: [
      'Thượng sách là đánh tan mưu kế của địch từ trong trứng nước (Phạt mưu) → kế đến là cắt đứt liên minh ngoại giao của địch (Phạt giao) → rồi mới đánh quân đội ngoài dã chiến → hạ sách tệ nhất mới là vây công thành kiên cố.',
      '"Kỳ – Chính tương sinh": Dùng Chính binh (đội hình chính diện) để hợp chiến ghim địch, dùng Kỳ binh (mũi bất ngờ) để quyết định thắng lợi, biến hóa vô cùng như nước chảy theo địa hình.',
      'Đặt tình báo gián điệp (Ngũ gián: Nhân gián, Nội gián, Phản gián, Tử gián, Sinh gián) làm chương kết tinh tối hậu của toàn bộ 13 thiên.',
    ],
    battlefieldApplications: [
      'Trận Bá Cử (506 TCN): Tôn Vũ và Ngũ Tử Tư chỉ huy 3 vạn quân Ngô cơ động đường thủy đánh bại 20 vạn đại quân Sở, tiến thẳng vào kinh đô Dĩnh Đô.',
      'Trở thành sách gối đầu giường của Tào Tháo (người chú giải Tôn Tử đầu tiên), Takeda Shingen ("Phong Lâm Hỏa Sơn"), Napoléon, Võ Nguyên Giáp và Tướng Mỹ Norman Schwarzkopf (Bão táp Sa mạc 1991).',
    ],
    historicalInfluence:
      'Bộ binh thư có tầm ảnh hưởng sâu rộng nhất lịch sử nhân loại, vượt ra ngoài quân sự để định hình ngoại giao, quản trị kinh doanh, tình báo và lý thuyết trò chơi hiện đại.',
    relatedWarIds: ['wu-yue-spring-autumn', 'three-kingdoms-war', 'gulf-war-1991'],
    relatedCommanderIds: ['sun-tzu-sun-wu', 'takeda-shingen'],
  },
  {
    id: 'ngo-tu-binh-phap',
    shortName: 'Ngô Tử Binh Pháp (6 Thiên — Ngô Khởi)',
    title: 'Ngô Tử Binh Pháp — Tinh Binh Trị Quốc & Huyền Thoại Bất Bại Ngụy Vũ Tốt',
    originalTitle: '吳子兵法 (Wuzi — Võ Kinh Thất Thư)',
    author: 'Danh tướng Ngô Khởi (440 – 381 TCN)',
    polityOrCivilization: 'Nước Ngụy & Nước Sở — Thời Chiến Quốc',
    flagCode: 'qin-dynasty',
    eraId: 'classical',
    tradition: 'east-asia',
    composedPeriod: '~400 – 385 TCN',
    yearNumeric: -395,
    structureAndChapters:
      'Gồm 6 Thiên còn lưu truyền nguyên vẹn: 1. Đồ Quốc (Trị nước mới dùng được binh), 2. Liệu Địch (Phân tích mạnh yếu của 6 nước chư hầu), 3. Trị Binh (Phép tuyển và rèn quân), 4. Luận Tướng, 5. Ứng Biến, 6. Khích Sĩ.',
    immortalMaxim:
      '"Nội tu văn đức, ngoại trị vũ bị — Một người liều chết xông pha nơi hiểm trở đủ làm khiếp vía một nghìn kẻ địch!"',
    corePhilosophy:
      'Nếu Tôn Tử thiên về đại chiến lược và mưu lược biến hóa, thì Ngô Khởi là bậc thầy thực chứng của chế độ huấn luyện tinh binh chuyên nghiệp, kỷ luật đội hình và sự đồng cam cộng khổ tuyệt đối của người làm tướng (ăn cùng nồi, mặc cùng áo, tự miệng hút mủ nhọt cho lính).',
    strategicPillars: [
      'Tiêu chuẩn tuyển lọc "Ngụy Vũ Tốt" huyền thoại: phải mặc giáp 3 lớp, vác kích dài 12 thước, đeo nỏ cứng 12 thạch cùng 50 mũi tên, kiếm sắt và 3 ngày lương khô chạy 100 dặm trong nửa ngày mà vẫn giữ nguyên hàng ngũ chiến đấu ngay!',
      'Bốn yếu tố làm tướng (Tổng văn võ,剛 nhu kiêm tế): vừa uy nghiêm pháp lệnh vừa thương lính như con.',
      'Phân tích tâm lý – địa lý từng đối thủ cụ thể (quân Tần hung hãn cần chia nhỏ dụ lợi; quân Tề đông nhưng dễ loạn cần chia ba mũi uy hiếp...).',
    ],
    battlefieldApplications: [
      'Suốt đời cầm quân đánh 76 trận lớn với chư hầu (thắng toàn diện 64 trận, hòa 12 trận, chưa từng thua một trận nào!); trận Âm Tấn (389 TCN) chỉ dùng 5 vạn Ngụy Vũ Tốt đánh tan 50 vạn đại quân nước Tần!',
    ],
    historicalInfluence:
      'Được xếp ngang hàng với Tôn Tử thành danh xưng "Tôn – Ngô Binh Pháp" trong suốt 2.400 năm lịch sử Đông Á.',
    relatedWarIds: ['qin-unification-wars'],
    relatedCommanderIds: [],
  },
  {
    id: 'tuong-uyen-binh-phap-gia-cat-luong',
    shortName: 'Tướng Uyển / Binh Pháp Khổng Minh Gia Cát Lượng',
    title: 'Tướng Uyển (Tâm Thư) & Pháp Độ Bát Trận Đồ Của Gia Cát Khổng Minh',
    originalTitle: '將苑 • 便宜十六策 • 八陣圖法 (Thục Hán — Tam Quốc)',
    author: 'Thừa tướng Vũ Hương Hầu Gia Cát Lượng (Khổng Minh, 181 – 234 SCN)',
    polityOrCivilization: 'Nước Thục Hán — Thời Tam Quốc (Trung Hoa)',
    flagCode: 'shu-han',
    eraId: 'classical',
    tradition: 'east-asia',
    composedPeriod: '~214 – 234 SCN',
    yearNumeric: 228,
    structureAndChapters:
      'Gồm bộ "Tướng Uyển" (50 thiên bàn về đạo chọn tướng, biết người qua 7 phép thử, trị quân, địa thế Nam – Bắc, Đông – Tây) và "Tiện Nghi Thập Lục Sách" cùng đồ hình cải tiến "Bát Trận Đồ" bằng đá trên bãi Ngư Phúc (Phụng Tiết, Tứ Xuyên).',
    immortalMaxim:
      '"Binh không cốt đông mà cốt ở nghiêm trị; tướng không được cậy dũng mà phải lấy trí mưu và phép tắc công minh làm gốc!"',
    corePhilosophy:
      'Làm thế nào để một nước Thục Hán nhỏ hẹp, dân số chỉ bằng 1/4 Tào Ngụy và núi non hiểm trở có thể chủ động Bắc phạt chống lại kỵ binh Trung Nguyên hùng hậu: chìa khóa nằm ở **kỷ luật pháp trị minh bạch, cải tiến khí giới (Nỏ liên châu Nguyên Nhung, Trâu gỗ Ngựa máy vận lương) và biến hóa Bát Trận Đồ khóa cứng kỵ binh địch**.',
    strategicPillars: [
      '7 Phép Thử Tướng (Thất Tri): Hỏi điều phải trái để xem chí hướng; dồn bằng lý lẽ để xem tài ứng biến; hỏi mưu kế để xem trí thức; báo tin nguy biến để xem dũng khí; chuốc rượu để xem tiết độ; thử bằng tiền tài để xem liêm khiết; hẹn việc để xem chữ tín.',
      'Hoàn thiện "Bát Trận Đồ" (Thiên – Địa – Phong – Vân – Long – Hổ – Điểu – Xà) gồm 64 đội nhỏ hiệp đồng với Nỏ liên châu bắn 10 mũi tên sắt cùng lúc.',
      'Giải bài toán hậu cần đường đèo Tần Lĩnh bằng Mộc Ngưu Lưu Mã (xe vận tải cơ khí leo dốc) và đồn điền Kỳ Sơn – Ngũ Trượng Nguyên.',
    ],
    battlefieldApplications: [
      'Liên minh Tôn – Lưu đại thắng Xích Bích (208), chiến dịch bình định Nam Trung bằng "Thất cầm Mạnh Hoạch" (7 lần bắt 7 lần thả để thu phục lòng người Tây Nam) và 5 cuộc Bắc phạt khiến Tư Mã Ý phải đóng chặt cửa trại chịu nhận yếm phụ nữ chứ không dám ra đánh Bát Trận Đồ!',
    ],
    historicalInfluence:
      'Trở thành biểu tượng trí tuệ quân sự bậc nhất văn hóa Á Đông; được Lý Tĩnh đời Đường và Đào Duy Từ của Đại Việt trực tiếp kế thừa trong Lý Vệ Công Vấn Đối và Hổ Trướng Khu Cơ.',
    relatedWarIds: ['three-kingdoms-war'],
    relatedCommanderIds: ['zhuge-liang'],
  },
  {
    id: 'ton-tan-binh-phap',
    shortName: 'Tôn Tẫn Binh Pháp (Vây Ngụy Cứu Triệu)',
    title: 'Tôn Tẫn Binh Pháp — Tuyệt Nghệ Vận Động Chiến & Phục Kích Điểm Tất Cứu',
    originalTitle: '孫臏兵法 (Khai quật Trúc giản Ngân Tước Sơn năm 1972)',
    author: 'Quân sư Tôn Tẫn (Hậu duệ Tôn Vũ, Thế kỷ 4 TCN)',
    polityOrCivilization: 'Nước Tề — Thời Chiến Quốc (Trung Hoa)',
    flagCode: 'qin-dynasty',
    eraId: 'classical',
    tradition: 'east-asia',
    composedPeriod: '~353 – 341 TCN',
    yearNumeric: -342,
    structureAndChapters:
      'Từng thất truyền hơn 1.500 năm cho tới năm 1972 mới được khai quật kỳ diệu trên 440 thẻ tre mộ Hán Ngân Tước Sơn (Sơn Đông) gồm 30 thiên: Cầm Bàng Quyên, Bát Trận, Thập Trận, Khách Chủ Nhân, Uy Vương Vấn, Thiện Giả...',
    immortalMaxim:
      '"Gỡ rối không dùng nắm đấm đập bừa; công chỗ địch không phòng, đánh thẳng vào huyệt hiểm mà kẻ địch bắt buộc phải quay về ứng cứu!"',
    corePhilosophy:
      'Bước tiến lớn từ thời Xuân Thu sang quy mô hàng chục vạn quân thời Chiến Quốc: đề cao nghệ thuật điều động quân địch chạy theo ý đồ của ta để làm địch mỏi mệt, tự phơi sườn vào trận địa nỏ – kỵ binh mai phục sẵn.',
    strategicPillars: [
      'Kế kinh điển "Vây Ngụy cứu Triệu": Thay vì kéo quân đến Hàm Đan đụng đầu đại quân Bàng Quyên đang hăng, đánh thẳng vào kinh đô Đại Lương bỏ trống của Ngụy để buộc địch hốt hoảng rút về bị chặn đánh giữa đường.',
      'Phân tích chi tiết "Thập Trận" (10 loại trận pháp chuyên biệt: Phương trận, Viên trận, Sơ trận, Số trận, Chùy hành trận, Nhạn hành trận, Câu hành trận, Huyền tương trận, Hỏa trận, Thủy trận).',
      'Tiên phong khẳng định vai trò đột kích cơ động chiến dịch của Kỵ binh và hỏa lực Nỏ bắn tập trung từ hai sườn núi hẹp.',
    ],
    battlefieldApplications: [
      'Trận Quế Lăng (353 TCN — Vây Ngụy cứu Triệu) và Đại chiến Mã Lăng (342 TCN — Kế "Giảm bếp" từ 10 vạn xuống 3 vạn bếp lửa lừa Bàng Quyên khinh địch lao vào hẻm núi dưới mưa vạn mũi tên nỏ trong đêm).',
    ],
    historicalInfluence:
      'Chứng minh tính xác thực lịch sử của hai bộ Tôn Vũ và Tôn Tẫn tách biệt, hoàn thiện lý luận vận động chiến và phục kích hỏa lực phương Đông.',
    relatedWarIds: ['qin-unification-wars'],
    relatedCommanderIds: [],
  },
  {
    id: 'luc-thao-tam-luoc',
    shortName: 'Lục Thao (Khương Tử Nha) & Tam Lược',
    title: 'Thái Công Lục Thao & Hoàng Thạch Công Tam Lược',
    originalTitle: '六韜 • 三略 (Võ Kinh Thất Thư — Chiến lược Chính trị & Quân sự)',
    author: 'Thái Công Vọng Khương Tử Nha (truyền bản Chiến Quốc) & Hoàng Thạch Công – Trương Lương',
    polityOrCivilization: 'Nhà Tây Chu & Nhà Tây Hán (Trung Hoa)',
    flagCode: 'western-han',
    eraId: 'classical',
    tradition: 'east-asia',
    composedPeriod: 'Thế kỷ 4 – 3 TCN',
    yearNumeric: -210,
    structureAndChapters:
      'Lục Thao gồm 60 thiên chia 6 quyển: Văn Thao (trị quốc thu lòng thiên hạ), Võ Thao (mưu phạt không đánh), Long Thao (tổ chức Bộ tham mưu "Cổ Phúc" & thông tin mật mã âm phù), Hổ Thao (vũ khí, vượt sông, công thành), Báo Thao (tác chiến rừng núi – đầm lầy – đêm tối), Khuyển Thao (hiệp đồng Chiến xa – Kỵ binh – Bộ binh). Tam Lược gồm Thượng – Trung – Hạ Lược.',
    immortalMaxim:
      '"Thiên hạ không phải của riêng một người, mà là thiên hạ của toàn thiên hạ... Nhu năng chế cương, nhược năng chế cường (Mềm thắng được cứng, yếu chế ngự được mạnh)."',
    corePhilosophy:
      'Đặt chiến lược chính trị, kinh tế và thu phục nhân tâm lên làm gốc của thắng lợi quân sự lâu dài, đồng thời xây dựng bài bản nguyên tắc hiệp đồng ba binh chủng Bộ – Kỵ – Xa trên mọi loại địa hình hiểm trở.',
    strategicPillars: [
      'Cơ chế "Âm Phù" & "Âm Thư" trong Long Thao — hệ thống mật mã thẻ tre độ dài khác nhau đầu tiên trên thế giới để truyền tin mật giữa vua và đại tướng mà quân địch bắt được cũng không hiểu.',
      'So sánh chính xác tỷ lệ sức chiến đấu tương đương: trên đồng bằng 1 chiến xa địch nổi 80 bộ binh, 1 kỵ binh địch nổi 8 bộ binh; nhưng nơi hiểm trở núi rừng thì tỷ lệ đảo ngược lại.',
      'Tam Lược đề cao tư tưởng Đạo gia trong dùng người: lễ nghĩa với hiền tài, ân tín với ba quân, dùng nhu hòa hóa giải kiêu binh.',
    ],
    battlefieldApplications: [
      'Trương Lương (Tử Phòng) vận dụng Tam Lược giúp Hán Cao Tổ Lưu Bang từ thế yếu hơn hẳn Hạng Vũ từng bước thu phục nhân tài, liên kết Hàn Tín – Bành Việt đánh bại Tây Sở tại Cai Hạ (202 TCN).',
    ],
    historicalInfluence:
      'Trở thành sách giáo khoa chiến lược bắt buộc cho cả đế vương trị nước lẫn võ tướng cầm quân tại Trung Hoa, Triều Tiên, Nhật Bản và Việt Nam (Trần Hưng Đạo trích dẫn sâu trong Binh Thư Yếu Lược).',
    relatedWarIds: ['chu-han-contention'],
    relatedCommanderIds: ['han-xin'],
  },
  {
    id: 'ly-ve-cong-van-doi-vo-kinh',
    shortName: 'Đường Thái Tông Lý Vệ Công Vấn Đối',
    title: 'Đường Thái Tông Lý Vệ Công Vấn Đối, Tư Mã Pháp & Úy Liễu Tử',
    originalTitle: '唐太宗李衛公問對 • 司馬法 • 尉繚子 (Hoàn chỉnh Võ Kinh Thất Thư)',
    author: 'Hoàng đế Đường Thái Tông Lý Thế Dân & Đại tướng Vệ Quốc Công Lý Tĩnh',
    polityOrCivilization: 'Đế quốc Nhà Đường (Trung Hoa)',
    flagCode: 'tang-dynasty',
    eraId: 'medieval',
    tradition: 'east-asia',
    composedPeriod: '~630 – 645 SCN (Định chuẩn Võ Kinh Thất Thư thời Bắc Tống năm 1080)',
    yearNumeric: 640,
    structureAndChapters:
      'Gồm 98 cuộc đối thoại trực tiếp Thượng – Trung – Hạ quyển giữa vị hoàng đế chinh chiến bậc nhất lịch sử Trung Hoa (Lý Thế Dân) và vị danh tướng bất bại của ông (Lý Tĩnh) mổ xẻ sâu sắc về Kỳ – Chính, Hư – Thực, công thủ và sự tiến hóa từ Bát Trận Đồ Gia Cát Lượng sang Lục Hoa Trận.',
    immortalMaxim:
      '"Thiện dụng binh giả, vô bất chính, vô bất kỳ (Bậc đại tướng dùng binh khiến địch nhìn Chính tưởng là Kỳ, nhìn Kỳ tưởng là Chính, hư thực chuyển hóa không cùng)!"',
    corePhilosophy:
      'Giải mã bí mật vận hành các trận đồ cổ đại trên chiến trường thực tế: khẳng định mọi trận pháp hoa mỹ đều sẽ vô dụng nếu không bắt đầu từ nền tảng huấn luyện phân đội nhỏ (Ngũ 5 người → Đội 50 người) phối hợp tự nhiên như cánh tay sai khiến ngón tay.',
    strategicPillars: [
      'Phá bỏ nhận thức máy móc về Kỳ binh và Chính binh: chính diện có thể biến thành mũi nghi binh, mũi đánh tạt sườn có thể trở thành đòn chính diện tùy khoảnh khắc sai lầm của đối phương.',
      'Giải phẫu cách Lý Tĩnh cải biên Bát Trận Đồ vuông 8 hướng của Khổng Minh thành Lục Hoa Trận tròn 6 cánh hoa bao quanh Trung quân để cơ động xoay hướng tức thì trước kỵ binh thảo nguyên Đột Quyết.',
      'Kết hợp truyền thống "Dĩ chiến chỉ chiến" (Dùng chiến tranh chính nghĩa để chấm dứt chiến tranh, không giết người đã hàng) của Tư Mã Pháp với kỷ luật hậu cần nghiêm mật của Úy Liễu Tử.',
    ],
    battlefieldApplications: [
      'Chiến dịch đại phá Đông Đột Quyết (630): Lý Tĩnh chỉ dẫn 3.000 tinh kỵ hành quân bão tuyết ban đêm đánh úp Định Tương, rồi vượt Âm Sơn bắt sống Hiệt Lợi Khả Hãn, xóa sổ mối đe dọa phương Bắc.',
    ],
    historicalInfluence:
      'Năm 1080, Hoàng đế Tống Thần Tông chính thức gộp bộ sách này cùng Tôn Tử, Ngô Tử, Tư Mã Pháp, Úy Liễu Tử, Lục Thao, Tam Lược thành bộ chuẩn quốc gia "Võ Kinh Thất Thư".',
    relatedWarIds: ['goguryeo-sui-tang-wars'],
    relatedCommanderIds: ['cmd-w2-duong-thai-tong-ly-the-dan'],
  },
  {
    id: 'tam-thap-luc-ke',
    shortName: 'Tam Thập Lục Kế (36 Kế Sách Quân Sự)',
    title: 'Tam Thập Lục Kế — Bách Khoa 36 Tuyệt Chiêu Mưu Lược Chiến Trường',
    originalTitle: '三十六計 ("Tam Thập Lục Kế, Tẩu Vi Thượng Sách")',
    author: 'Khuyết danh tổng hợp từ Nam Bắc Triều (Đàn Đạo Tế) đến thời Minh – Thanh',
    polityOrCivilization: 'Di sản Quân sự Cổ – Trung đại Đông Á',
    flagCode: 'song-dynasty',
    eraId: 'medieval',
    tradition: 'east-asia',
    composedPeriod: 'Khởi nguồn thế kỷ 5 (Nam Tề Thư) – Hệ thống hóa thế kỷ 16–17',
    yearNumeric: 1550,
    structureAndChapters:
      '36 kế chia đều thành 6 Bộ theo thế cục mạnh – yếu dựa trên nguyên lý Kinh Dịch (Âm Dương biến dịch): 1. Thắng chiến kế (1–6), 2. Địch chiến kế (7–12), 3. Công chiến kế (13–18), 4. Hỗn chiến kế (19–24), 5. Tinh chiến kế (25–30), 6. Bại chiến kế (31–36).',
    immortalMaxim:
      '"Số ở trong Thuật, Thuật hợp với Đạo — Giấu cơ mưu trong những điều bình thường hiển nhiên nhất để đối phương tự bước vào bẫy!"',
    corePhilosophy:
      'Đúc kết hàng nghìn trận đánh từ Xuân Thu, Hán – Sở, Tam Quốc đến Đường – Tống – Minh thành 36 mô hình thao túng nhận thức chiến thuật ngắn gọn 4 chữ, giúp người chỉ huy có sẵn kịch bản xoay chuyển cục diện kể cả khi đang áp đảo hay khi lâm vào tuyệt cảnh.',
    strategicPillars: [
      'Thắng chiến & Địch chiến: Mạn thiên quá hải (Qua biển lừa trời), Vây Ngụy cứu Triệu, Dĩ dật đãi lao (Lấy nhàn đợi mệt), Vô trung sinh hữu, Ám độ Trần Thương, Thanh đông kích tây.',
      'Công chiến & Hỗn chiến: Đả thảo kinh xà, Điệu hổ ly sơn, Cầm tặc cầm vương (Bắt giặc bắt vua trước), Phủ để trừu tân (Rút củi đáy nồi), Hỗn thủy mô ngư, Kim thiền thoát xác, Viễn giao cận công.',
      'Bại chiến kế (khi thế yếu nguy ngập): Khổ nhục kế, Không thành kế, Phản gián kế, Liên hoàn kế và Kế thứ 36 Tẩu vi thượng sách (Rút lui bảo toàn lực lượng để chờ ngày phản kích).',
    ],
    battlefieldApplications: [
      'Hàn Tín "Ám độ Trần Thương" (206 TCN): Công khai sửa đường sạn đạo cháy để Hạng Vũ yên tâm, trong khi dẫn đại quân vòng đường tắt Trần Thương bình định Tam Tần.',
      'Chu Du – Hoàng Cái – Bàng Thống phối hợp Khổ nhục kế + Liên hoàn kế + Hỏa công thiêu rụi 20 vạn đại quân Tào Tháo tại Xích Bích (208 SCN).',
    ],
    historicalInfluence:
      'Hệ thống thuật ngữ mưu lược phổ biến bậc nhất trong ngôn ngữ, văn hóa, quân sự và ngoại giao toàn vùng Đông Á – Đông Nam Á.',
    relatedWarIds: ['three-kingdoms-war', 'chu-han-contention'],
    relatedCommanderIds: ['zhuge-liang', 'han-xin'],
  },
  {
    id: 'ngu-luan-thu-koshu-ryu',
    shortName: 'Ngũ Luân Thư (Musashi) & Binh Pháp Kōshū-ryū',
    title: 'Ngũ Luân Thư (Go Rin no Sho) & Binh Pháp Phong Lâm Hỏa Sơn Nhật Bản',
    originalTitle: '五輪書 • 甲州流軍学 (Miyamoto Musashi & Takeda Shingen)',
    author: 'Kiếm thánh Miyamoto Musashi (1645) & Lãnh chúa Takeda Shingen / Yamamoto Kansuke',
    polityOrCivilization: 'Nhật Bản (Thời Chiến Quốc Sengoku – Sơ kỳ Edo)',
    flagCode: 'tokugawa-shogunate',
    eraId: 'early-modern',
    tradition: 'east-asia',
    composedPeriod: '1550 – 1645',
    yearNumeric: 1645,
    structureAndChapters:
      'Ngũ Luân Thư gồm 5 quyển tượng trưng ngũ đại: Địa chi quyển (Nền tảng binh pháp đại cục), Thủy chi quyển (Tâm tịnh và thế biến linh hoạt như nước), Hỏa chi quyển (Chiến đấu quyết liệt: đánh trước, đè bẹp nhịp độ địch dù là 1 đấu 1 hay 1 vạn đấu 1 vạn!), Phong chi quyển (Phá giải sở đoản các trường phái khác), Không chi quyển (Trực giác vô ngã). Đi cùng bộ Kōyō Gunkan của phái Kōshū-ryū.',
    immortalMaxim:
      '"Nhanh như Gió, tĩnh lặng như Rừng, công kích dữ dội như Lửa, bất động vững chãi như Núi (Phong – Lâm – Hỏa – Sơn)!"',
    corePhilosophy:
      'Thống nhất nguyên lý giao đấu sinh tử của một kiếm khách với nghệ thuật điều khiển hàng vạn đại quân trên chiến trường: người chỉ huy phải làm chủ nhịp điệu thời gian (Hyōshi / Timing), phá vỡ nhịp thở của địch và đập tan "đầu nhọn" tinh thần của đối phương.',
    strategicPillars: [
      'Quyển Hỏa (Ngũ Luân Thư): Kỹ thuật "Đạp đổ bóng địch", "Chuyển biến thế núi biển" và "Làm lây lan sự hoảng loạn" từ một góc nhỏ sang toàn bộ hàng ngũ vạn quân đối phương.',
      'Trận pháp Kōshū-ryū của Yamamoto Kansuke – Takeda Shingen: Ứng dụng trận "Trác Mộc Điểu" (Chim gõ kiến gõ một bên thân cây để lùa sâu chạy ra phía bên kia vào ổ phục kích) tại Kawanakajima (1561).',
      'Không bao giờ lệ thuộc vào một thứ vũ khí hay một đội hình cứng nhắc duy nhất.',
    ],
    battlefieldApplications: [
      'Các đại chiến Kawanakajima (1553–1564) giữa "Con Hổ xứ Kai" Takeda Shingen và "Con Rồng xứ Echigo" Uesugi Kenshin cùng chiến dịch Mikatagahara (1573).',
    ],
    historicalInfluence:
      'Biểu tượng triết học hành động và chiến lược của Nhật Bản, được dịch ra hơn 40 thứ tiếng và giảng dạy sâu rộng từ võ đạo tới chiến lược hiện đại.',
    relatedWarIds: ['sengoku-jidai-sekigahara'],
    relatedCommanderIds: ['takeda-shingen', 'oda-nobunaga'],
  },
  {
    id: 'ky-hieu-tan-thu-thich-ke-quang',
    shortName: 'Kỷ Hiệu Tân Thư (Thích Kế Quang — Trận Uyên Ương)',
    title: 'Kỷ Hiệu Tân Thư & Luyện Binh Thực Kỷ — Cẩm Nang Chống Oa Khấu & Cải Cách Hỏa Khí',
    originalTitle: '紀效新書 • 練兵實紀 (Minh Đại — Thích Gia Quân)',
    author: 'Kháng Oa Danh tướng Thích Kế Quang (1528 – 1588)',
    polityOrCivilization: 'Đế quốc Nhà Minh (Trung Hoa)',
    flagCode: 'song-dynasty',
    eraId: 'early-modern',
    tradition: 'east-asia',
    composedPeriod: '1560 – 1571',
    yearNumeric: 1560,
    structureAndChapters:
      'Kỷ Hiệu Tân Thư (18 quyển cho chiến trường sông nước miền Nam chống cướp biển Samurai Oa khấu) và Luyện Binh Thực Kỷ (9 quyển chính + 6 quyển tạp tập cho chiến trường thảo nguyên phương Bắc chống kỵ binh Mông Cổ bằng Chiến xa gắn pháo Phật Lang Cơ).',
    immortalMaxim:
      '"Luyện binh không gắn với thực chiến trên địa hình thật thì một vạn quân thao trường cũng hóa hư không trước lưỡi kiếm kẻ thù!"',
    corePhilosophy:
      'Một trong những bộ binh thư thực dụng và chi tiết bậc nhất thời cận đại Á Đông: trực tiếp đo đạc từng tấc vũ khí, chế tạo "Trận Uyên Ương" 12 người hiệp đồng đa vũ khí để khắc chế tuyệt đối kiếm thuật Katana cá nhân siêu đẳng của Samurai Nhật Bản!',
    strategicPillars: [
      'Phát minh "Trận Uyên Ương" (Mandarin Duck Formation 12 chiến binh): 2 người cầm khiên mây chống tên đạn đi đầu → 2 người vác "Lang Tiễn" (cây tre nguyên cành nhiều gai nhọn dài 4 m khóa cứng thanh kiếm Katana của Samurai không cho áp sát!) → 4 người cầm trường thương 4 m đâm xuyên từ sau cành tre → 2 người cầm đinh ba sắt hộ vệ và 1 hỏa binh hậu cần.',
      'Tại biên giới phía Bắc (Vạn Lý Trường Thành), sáng lập Sa doanh (Binh đoàn Chiến xa bọc ván gắn đại bác Phật Lang Cơ và súng hỏa mai Điểu thương) khóa chặt thiết kỵ thảo nguyên.',
      'Quy định thao tác nạp thuốc súng – nhồi đạn theo từng nhịp câu hát để lính nông dân không bắn nhầm trong lúc hoảng loạn.',
    ],
    battlefieldApplications: [
      'Thích Gia Quân đánh hơn 80 trận quét sạch họa cướp biển Oa khấu dọc bờ biển Chiết Giang – Phúc Kiến với tỷ lệ thương vong kỳ tích (nhiều trận diệt hàng nghìn địch mà Thích Gia Quân chỉ hy sinh vài người!), đồng thời chi viện kinh nghiệm cho chiến tranh Nhâm Thìn chống Nhật tại Triều Tiên (1592–1598).',
    ],
    historicalInfluence:
      'Trực tiếp được Triều Tiên biên soạn lại thành quốc bảo võ học "Muye Dobo Tongji" (Võ Nghệ Đồ Phổ Thông Chí) và ảnh hưởng sâu tới quân chế Đông Á thế kỷ 17–18.',
    relatedWarIds: ['imjin-war'],
    relatedCommanderIds: [],
  },

  // ======================== 3. ẤN ĐỘ & ĐÔNG ĐỊA TRUNG HẢI (2 BỘ) ========================
  {
    id: 'arthashastra-kautilya',
    shortName: 'Arthashastra (Kautilya — Binh Pháp Đế Quốc Maurya)',
    title: 'Arthashastra — Đại Điển Địa Chính Trị, Tình Báo & Quân Sự Ấn Độ Cổ Đại',
    originalTitle: 'अर्थशास्त्रम् (Kautilya / Chanakya’s Arthashastra)',
    author: 'Đại Thừa tướng Kautilya (Chanakya / Vishnugupta, ~375 – 283 TCN)',
    polityOrCivilization: 'Đế quốc Maurya (Ấn Độ Cổ đại — Hoàng đế Chandragupta & Ashoka)',
    flagCode: 'maurya-empire',
    eraId: 'classical',
    tradition: 'south-west-asia',
    composedPeriod: 'Thế kỷ 4 – 3 TCN',
    yearNumeric: -320,
    structureAndChapters:
      '15 Quyển đồ sộ (150 chương, 6.000 câu thơ – văn xuôi tiếng Phạn): Quyển 6–7 thiết lập Lý thuyết Vòng tròn Địa chính trị Mandala & 6 chính sách đối ngoại; Quyển 9–13 chuyên sâu về tổ chức hành quân, 4 binh chủng Tượng – Xa – Mã – Bộ, bày trận Vyūha, chiến tranh ngầm (Kūṭayuddha) và công phá pháo đài.',
    immortalMaxim:
      '"Kẻ láng giềng sát vách tự nhiên là đối thủ tiềm tàng; kẻ láng giềng nằm sau lưng đối thủ ấy chính là đồng minh tự nhiên của ta!" (Quy luật Rajamandala)',
    corePhilosophy:
      'Chủ nghĩa hiện thực chính trị – quân sự sắc lạnh bậc nhất thế giới cổ đại (đi trước Machiavelli gần 1.800 năm): phân chia chiến tranh làm 3 cấp độ — Chiến tranh công khai chính quy (Prakāśayuddha khi ta mạnh hơn), Chiến tranh ngầm phục kích – tâm lý (Kūṭayuddha khi ngang sức) và Chiến tranh bí mật tình báo – ám sát (Tūṣṇīmyuddha).',
    strategicPillars: [
      'Lý thuyết Vòng tròn 12 Quốc gia (Mandala Theory) và 6 phương sách: Hòa ước, Chiến tranh, Án binh chờ thời, Chuẩn bị tiến công, Tìm ô bảo hộ và Chính sách hai mặt (vừa hòa nước này vừa đánh nước kia).',
      'Khoa học tổ chức Binh chủng Voi chiến (Gajadhyaksha): bảo vệ rừng voi quốc gia và dùng 9.000 voi chiến bọc giáp làm "xe tăng sống" húc đổ tường thành, cầu gỗ và đội hình kỵ binh địch.',
      'Hệ thống hàng chục loại trận đồ Vyūha (Trận Chùy Kim Cương Vajra, Trận Chim Đại Bàng Garuda, Trận Hoa Sen Padma, Trận Mê Cung Bánh Xe Chakra Vyūha).',
    ],
    battlefieldApplications: [
      'Giúp Chandragupta Maurya lật đổ triều Nanda, đánh chặn Đế chế Seleucid của tướng Seleucus I Nicator (305 TCN – đổi 500 voi chiến lấy toàn vùng Afghanistan – Indus) và thống nhất gần trọn tiểu lục địa Ấn Độ.',
    ],
    historicalInfluence:
      'Nền tảng tư tưởng chiến lược truyền thống suốt hơn hai thiên niên kỷ của Nam Á và truyền sang các vương quốc cổ Đông Nam Á (Phù Nam, Chămpa, Srivijaya, Angkor).',
    relatedWarIds: ['kalinga-war-ashoka', 'alexander-conquests'],
    relatedCommanderIds: ['cmd-w2-ashoka-dai-de'],
  },
  {
    id: 'maurice-strategikon',
    shortName: 'Strategikon (Hoàng Đế Maurice — Đông La Mã)',
    title: 'Strategikon Của Hoàng Đế Maurice — Khởi Nguồn Khoa Học Hiệp Đồng Quân Sự Châu Âu',
    originalTitle: 'Στρατηγικόν τοῦ Μαυρικίου (Byzantine Imperial Military Manual)',
    author: 'Hoàng đế Đông La Mã Maurice (539 – 602 SCN)',
    polityOrCivilization: 'Đế quốc Đông La Mã (Byzantine)',
    flagCode: 'byzantine',
    eraId: 'medieval',
    tradition: 'south-west-asia',
    composedPeriod: '~590 – 602 SCN',
    yearNumeric: 595,
    structureAndChapters:
      '12 Quyển thực chiến: Huấn luyện kỵ binh kết hợp vừa cung kép vừa thương dài, sơ đồ bố trí hai tuyến chiến đấu + lực lượng dự bị bảo vệ sườn, hậu cần y tế thương binh (Depotatoi), phục kích đêm và đặc biệt Quyển XI — "Dân tộc học Quân sự" phân tích điểm mạnh/yếu của từng kẻ thù xung quanh Đế chế.',
    immortalMaxim:
      '"Chiến tranh giống như săn thú: kẻ khôn ngoan thắng bằng mưu chước, lưới bẫy và hiểu rõ tập tính con mồi chứ không phải cứ nhắm mắt lao đầu vào húc bằng sức cơ bắp!"',
    corePhilosophy:
      'Vì Đông La Mã phải phòng thủ cùng lúc 3 mặt trận với quân số ít hơn kẻ thù, Strategikon bác bỏ lối đánh danh dự liều mạng kiểu hiệp sĩ Tây Âu để xây dựng một nền khoa học quân sự linh hoạt: luôn giữ 2 tuyến chiến đấu rõ ràng (Tuyến 1 giao chiến Kursōres + Tuyến 2 hỗ trợ ổn định Defensōres + Đội nghi binh bọc sườn) để không bao giờ vỡ trận toàn cục.',
    strategicPillars: [
      'Tiên phong thiết lập Đội cứu thương chiến trường chuyên trách (Despotatoi đi ngựa ngay sau tuyến 1, được thưởng tiền vàng cho mỗi chiến sĩ bị thương cứu sống!).',
      'Cẩm nang khắc chế từng dân tộc (Quyển XI): Đánh người Frank/Lombard nóng vội thì kéo dài thời gian cắt lương và giả thua; đánh kỵ cung du mục Avar/Đột Quyết thì bảo vệ lưng dựa sông và đánh cận chiến quyết định; đánh Ba Tư kỷ luật thì tránh đồng trống mùa hè.',
      'Tiêu chuẩn hóa diễn tập đối kháng giả định giữa hai cánh quân để rèn phản xạ chỉ huy.',
    ],
    battlefieldApplications: [
      'Nền tảng giúp Hoàng đế Heraclius huấn luyện lại quân đội đánh sập Đế quốc Sasanian tại trận Nineveh (627) và giúp Constantinople trụ vững thêm 850 năm trước sóng gió Á – Âu.',
    ],
    historicalInfluence:
      'Bộ cẩm nang quân sự tinh vi và hiện đại nhất toàn bộ thời Trung cổ phương Tây, được Hoàng đế Leo VI kế thừa biên soạn tiếp thành bộ Taktika (900 SCN).',
    relatedWarIds: ['byzantine-sasanian-war-602', 'early-muslim-conquests'],
    relatedCommanderIds: ['heraclius'],
  },
  {
    id: 'furusiyya-muqaddimah-mamluk',
    shortName: 'Binh Thư Kỵ Chiến Furūsiyya & Muqaddimah Hồi Giáo',
    title: 'Bách Khoa Kỵ Chiến Furūsiyya (Nihāyat al-Su’l) & Chiến Lược Học Ibn Khaldun',
    originalTitle: 'نهاية السؤل والأمنية في تعلم أعمال الفروسية • مقدمة ابن خلدون',
    author: 'Học giả Quân sự Mamluk Al-Aqsara’i (~1371) & Triết gia Lịch sử Ibn Khaldun (1377)',
    polityOrCivilization: 'Hồi quốc Mamluk Ai Cập – Syria & Thế giới Ả Rập – Bắc Phi',
    flagCode: 'mamluk',
    eraId: 'medieval',
    tradition: 'south-west-asia',
    composedPeriod: '1260 – 1377',
    yearNumeric: 1371,
    structureAndChapters:
      'Hệ thống sách cẩm nang huấn luyện & bày trận Hoàng gia Mamluk "Nihāyat al-Su’l" (12 bài học từ bắn cung phi ngựa, đấu thương, hỏa khí dầu mỏ Naphtha, tới sơ đồ bày trận Trăng Khuyết bao vây Mông Cổ) kết hợp chương Chiến tranh trong kiệt tác "Muqaddimah" của Ibn Khaldun.',
    immortalMaxim:
      '"Thắng bại trên chiến trường được quyết định bởi sức gắn kết tinh thần tập thể (Asabiyyah) và sự kết hợp giữa kỷ luật hàng ngũ kín kẽ với đòn xuất kích giả thua đúng thời khắc!"',
    corePhilosophy:
      'Ibn Khaldun phân tích hai hình thái tác chiến lớn của nhân loại — lối đánh xung kích tự do của bộ lạc thảo nguyên và lối đánh dàn hàng ngang kỷ luật thép (Zahf / Saf) của các đế chế định cư — khẳng định quân đội bất khả chiến bại là đội quân kết hợp được cả tốc độ kỵ cung thảo nguyên lẫn bức tường hàng ngũ kỷ luật không thể xuyên thủng.',
    strategicPillars: [
      'Khoa học Furūsiyya 7 môn bắt buộc: Kỵ thuật, Cung thuật trên yên (bắn 3 phát trong 1,5 giây), Trường thương thuật, Kiếm thuật, Chùy phá giáp, Đấu vật trên ngựa và Bày trận sa mạc.',
      'Tiên phong biên soạn công thức chế tạo lựu đạn gốm cháy, pháo cầm tay Midfa và mũi tên lửa chống voi chiến – thiết kỵ.',
      'Nghệ thuật "Đốt sạch đồng cỏ biên giới" dọc sông Euphrates để làm đói hàng chục vạn ngựa chiến Mông Cổ trước khi nhử địch vào thung lũng phục kích.',
    ],
    battlefieldApplications: [
      'Đại thắng bước ngoặt Ain Jalut (03/09/1260), Homs (1281) và Marj al-Saffar (1303): Kỵ binh Mamluk đánh bại hoàn toàn các đạo quân viễn chinh Mông Cổ – Y Nhi Hãn quốc và thu hồi pháo đài Thập tự quân Acre (1291).',
    ],
    historicalInfluence:
      'Đỉnh cao khoa học quân sự và xã hội học chiến tranh của thế giới Hồi giáo thời Trung đại, lưu giữ những bản vẽ sơ đồ trận địa kỵ binh chi tiết nhất thế kỷ 14.',
    relatedWarIds: ['mongol-conquests', 'the-crusades'],
    relatedCommanderIds: ['baibars', 'saladin'],
  },

  // ======================== 4. PHƯƠNG TÂY & HIỆN ĐẠI – ĐA MIỀN (10 BỘ) ========================
  {
    id: 'vegetius-de-re-militari',
    shortName: 'Epitoma Rei Militaris (Vegetius — Binh Thư La Mã)',
    title: 'Epitoma Rei Militaris (De Re Militari) — Kinh Thánh Quân Sự Đế Chế La Mã',
    originalTitle: 'Epitoma Rei Militaris ("Si Vis Pacem, Para Bellum")',
    author: 'Học giả La Mã Publius Flavius Vegetius Renatus',
    polityOrCivilization: 'Đế quốc La Mã Cổ đại',
    flagCode: 'rome-spqr',
    eraId: 'classical',
    tradition: 'western-modern',
    composedPeriod: 'Cuối thế kỷ 4 SCN (~385 – 400)',
    yearNumeric: 390,
    structureAndChapters:
      '4 Quyển hệ thống hóa toàn bộ tinh hoa 800 năm bách chiến của Quân đoàn La Mã: Quyển I (Tuyển quân, tập bơi, hành quân 32 km vác 27 kg và đào trại pháo đài mỗi đêm), Quyển II (Biên chế Quân đoàn Legio), Quyển III (Chiến lược dã chiến & 7 cách bày trận kinh điển), Quyển IV (Công thành chiến & Thủy chiến).',
    immortalMaxim:
      '"Igitur qui desiderat pacem, praeparet bellum — Vậy nên kẻ nào khao khát hòa bình, hãy chuẩn bị sẵn sàng cho chiến tranh!"',
    corePhilosophy:
      'La Mã chinh phục cả thế giới Địa Trung Hải không phải vì đông người như người Gaul, cao to như người German hay khôn khéo như người Hy Lạp, mà thuần túy nhờ **kỷ luật thao trường khoa học, kỹ thuật công binh đào hào và hậu cần chuẩn xác**.',
    strategicPillars: [
      '7 Phương thức Bày trận Dã chiến La Mã (Quyển III.20): Từ dàn ngang cân xứng, tiến công chéo cánh phải, tiến công chéo cánh trái, tiến công hai cánh lõm giữa tới đội hình mũi đinh nhọn dựa địa hình che sườn.',
      'Nguyên tắc vàng của chiến dịch Fabius: "Đánh gục kẻ địch bằng nạn đói và sự thiếu thốn lương thảo an toàn hơn gấp bội so với đánh cược bằng sắt thép trên chiến trường mở".',
      'Cấm tuyệt đối dồn kẻ địch bị vây vào đường cùng không lối thoát ("hãy chừa một khe thoát giả để địch bỏ khiên quay lưng chạy, khi ấy chém giết không tốn một giọt máu").',
    ],
    battlefieldApplications: [
      'Không chỉ đúc kết các chiến dịch của Scipio Africanus và Julius Caesar, cuốn sách tay chép của Vegetius còn được Vua Anh Richard Tim Sư Tử, Vua Pháp Philippe Augustus và Tướng Mỹ George Washington luôn mang theo trong túi hành trang chiến dịch!',
    ],
    historicalInfluence:
      'Cuốn binh thư có ảnh hưởng lớn nhất toàn châu Âu suốt hơn 1.100 năm từ khi La Mã sụp đổ tới thời Phục Hưng.',
    relatedWarIds: ['gallic-wars', 'caesar-civil-war', 'second-punic-war'],
    relatedCommanderIds: ['julius-caesar', 'scipio-africanus'],
  },
  {
    id: 'machiavelli-art-of-war',
    shortName: 'Nghệ Thuật Chiến Tranh (Niccolò Machiavelli)',
    title: 'Bàn Về Nghệ Thuật Chiến Tranh Thời Phục Hưng (Dell’Arte della Guerra)',
    originalTitle: 'Dell’Arte della Guerra (7 Quyển Đối Thoại Phục Hưng Ý)',
    author: 'Nhà tư tưởng chính trị – quân sự Niccolò Machiavelli (1469 – 1527)',
    polityOrCivilization: 'Cộng hòa Florence — Thời Phục Hưng Ý',
    flagCode: 'italy',
    eraId: 'early-modern',
    tradition: 'western-modern',
    composedPeriod: '1519 – 1521',
    yearNumeric: 1521,
    structureAndChapters:
      '7 Quyển viết dưới dạng cuộc đối thoại trong khu vườn Orti Oricellari tại Florence với danh tướng Fabrizio Colonna: lên án gay gắt lính đánh thuê Condottieri, khôi phục chế độ nghĩa vụ quân đội công dân, kết hợp trường mâu Thụy Sĩ với đoản kiếm La Mã và thiết kế pháo đài góc sao chống đại bác.',
    immortalMaxim:
      '"Luật pháp tốt và Quân đội tốt là hai trụ cột duy nhất của mọi nhà nước; không thể có luật pháp tốt ở nơi không có quân đội công dân tự bảo vệ mình!"',
    corePhilosophy:
      'Tác phẩm duy nhất được in khi Machiavelli còn sống (và cũng là cuốn ông tự hào hơn cả "Quân Vương"): gắn kết chặt chẽ chế độ cộng hòa công dân với sức mạnh quốc phòng, bác bỏ sự lệ thuộc vào các toán lính đánh thuê chỉ đánh giả vờ kiếm tiền rồi phản chủ khi nguy biến.',
    strategicPillars: [
      'Đặt Bộ binh trở lại vị trí "xương sống và thần kinh của quân đội", coi pháo binh thời đầu chỉ là đòn mở màn để bộ binh xung kích quyết định chiến trường.',
      'Đề xuất biên chế Tiểu đoàn hỗn hợp kết hợp hàng giáo dài chống kỵ binh kiểu Thụy Sĩ ở mặt ngoài với chiến binh cầm khiên – kiếm ngắn kiểu Lê dương La Mã ở bên trong (dự báo đúng sự ra đời của đội hình Tercio Tây Ban Nha một thập kỷ sau!).',
      'Xây dựng thành lũy thấp dày có pháo đài nhô góc (Trace Italienne) và dự trữ lương thực 1 năm chống vây hãm.',
    ],
    battlefieldApplications: [
      'Trực tiếp truyền cảm hứng cho Hoàng thân Maurice xứ Nassau cải cách Quân đội Hà Lan (tạo ra điều lệnh bắn súng luân phiên đánh bại Tây Ban Nha) và Vua Thụy Điển Gustavus Adolphus.',
    ],
    historicalInfluence:
      'Cầu nối vĩ đại chuyển giao nền quân sự châu Âu từ thời đại hiệp sĩ – đánh thuê Trung cổ sang kỷ nguyên Quân đội Quốc gia Thường trực thời Cận đại.',
    relatedWarIds: ['dutch-eighty-years-war', 'thirty-years-war'],
    relatedCommanderIds: ['gustavus-adolphus'],
  },
  {
    id: 'clausewitz-on-war',
    shortName: 'Bàn Về Chiến Tranh (Vom Kriege — Clausewitz)',
    title: 'Bàn Về Chiến Tranh (Vom Kriege) — Triết Học Chiến Tranh Vĩ Đại Nhất Phương Tây',
    originalTitle: 'Vom Kriege (On War — 8 Quyển, Xuất Bản Năm 1832)',
    author: 'Thiếu tướng Phổ Carl von Clausewitz (1780 – 1831, Phu nhân Marie biên tập xuất bản)',
    polityOrCivilization: 'Vương quốc Phổ (Trường phái Tổng tham mưu Đức)',
    flagCode: 'prussia',
    eraId: 'industrial-19c',
    tradition: 'western-modern',
    composedPeriod: '1816 – 1831 (Xuất bản 1832)',
    yearNumeric: 1832,
    structureAndChapters:
      '8 Quyển đồ sộ đúc kết từ kinh nghiệm sống còn chống Napoléon tại Jena, Borodino và Waterloo: Quyển I (Bản chất chiến tranh), Quyển II (Lý luận chiến tranh), Quyển III (Chiến lược tổng quát), Quyển IV (Giao chiến), Quyển V (Lực lượng quân sự), Quyển VI (Phòng ngự – quyển dày nhất!), Quyển VII (Tiến công), Quyển VIII (Kế hoạch chiến tranh).',
    immortalMaxim:
      '"Chiến tranh chẳng qua chỉ là sự kế tục của chính trị bằng những phương tiện khác!" (Der Krieg ist eine bloße Fortsetzung der Politik mit anderen Mitteln)',
    corePhilosophy:
      'Bác bỏ mọi công thức hình học cứng nhắc trên giấy để nhìn thẳng vào bản chất hỗn loạn thực sự của chiến tranh thông qua "Bộ Ba Kỳ Diệu" (Wunderliche Dreifaltigkeit): 1) Lòng căm thù & nhiệt huyết nguyên thủy của Nhân dân; 2) Trò chơi xác suất, sáng tạo và lòng quả cảm của Tướng lĩnh – Quân đội; 3) Lý trí mục tiêu chính trị của Chính phủ.',
    strategicPillars: [
      'Khái niệm "Sương Mù Chiến Tranh" (Fog of War — 3/4 thông tin trên chiến trường là bất định hoặc sai lệch) và "Ma Sát" (Friction — trong chiến tranh điều đơn giản nhất cũng trở nên cực kỳ khó khăn do mưa bùn, mệt mỏi, hiểu nhầm mệnh lệnh).',
      'Khái niệm "Trọng Tâm" (Schwerpunkt / Center of Gravity): Tìm ra đúng trung tâm sức mạnh và ý chí kháng cự của kẻ địch (thủ đô, đạo quân chủ lực hay liên minh) để dồn toàn lực giáng đòn quyết định.',
      '"Đỉnh Điểm Của Tiến Công" (Culminating Point of Victory): Mọi cuộc tiến công càng đi sâu càng suy yếu dần; thiên tài của người chỉ huy là biết dừng lại chuyển sang phòng ngự tích cực trước khi vượt quá giới hạn hậu cần (như sai lầm Moscow 1812 của Napoléon).',
    ],
    battlefieldApplications: [
      'Kim chỉ nam trực tiếp cho Thống chế Helmuth von Moltke Lớn chỉ huy Quân đội Phổ đánh bại Áo (1866) và Pháp (1870–1871) thống nhất nước Đức, đồng thời định hình học thuyết chiến lược của cả NATO, Liên Xô (Lenin nghiên cứu ghi chú từng trang) và học thuyết Powell-Weinberger của Mỹ.',
    ],
    historicalInfluence:
      'Được giảng dạy như tác phẩm lý luận chiến lược số 1 của phương Tây tại tất cả các trường Đại học Chiến tranh trên toàn thế giới suốt gần 200 năm qua.',
    relatedWarIds: ['napoleonic-wars', 'franco-prussian-war'],
    relatedCommanderIds: ['napoleon-bonaparte', 'cmd-w2-thong-che-helmuth-von-moltke-lon'],
  },
  {
    id: 'jomini-art-of-war',
    shortName: 'Tổng Luận Nghệ Thuật Chiến Tranh (Jomini)',
    title: 'Tổng Luận Nghệ Thuật Chiến Tranh — Hình Học Tuyến Tác Chiến Napoléon',
    originalTitle: 'Précis de l’Art de la Guerre (Summary of the Art of War)',
    author: 'Đại tướng Nam tước Antoine-Henri Jomini (1779 – 1869)',
    polityOrCivilization: 'Thụy Sĩ • Tham mưu trưởng Đế chế Pháp & Cố vấn Quân sự Nga',
    flagCode: 'france',
    eraId: 'industrial-19c',
    tradition: 'western-modern',
    composedPeriod: '1838',
    yearNumeric: 1838,
    structureAndChapters:
      '7 Chương chuẩn hóa toàn bộ hệ thống thuật ngữ quân sự hiện đại: Chính sách chiến tranh, Chiến lược (Strategy), Đại chiến thuật (Grand Tactics — tiền thân cấp Chiến dịch), Hậu cần (Logistique — chính Jomini phổ biến thuật ngữ này!), Công binh và Bố trí đội hình hợp đồng binh chủng.',
    immortalMaxim:
      '"Toàn bộ bí mật của nghệ thuật chiến tranh nằm ở một nguyên lý duy nhất: Đưa khối lượng chủ lực quân ta lần lượt đập vào từng phần chia cắt của quân địch tại điểm quyết định!"',
    corePhilosophy:
      'Đối trọng trực tiếp với sự trừu tượng triết học của Clausewitz, Jomini giải mã phương pháp hành quân thần tốc của Napoléon thành những quy luật không gian – hình học rõ ràng mà bất kỳ sĩ quan tham mưu nào cũng có thể vẽ trên bản đồ và thực hành ngay.',
    strategicPillars: [
      'Ưu thế tuyệt đối của "Tuyến Tác Chiến Nội Tuyến" (Interior Lines): Đứng ở vị trí trung tâm giữa hai đạo quân địch bị chia cắt để dùng cùng một lực lượng xoay sang đánh gục đạo A trước khi đạo B kịp tới cứu.',
      'Định nghĩa khoa học Hậu cần (Logistics) là nghệ thuật tính toán thời gian – không gian di chuyển các Quân đoàn, kho đạn và tuyến giao thông căn cứ.',
      'Uy hiếp trực tiếp "Tuyến Giao thông Hậu phương" của địch khiến địch tự rút lui rối loạn mà chưa cần đánh vỗ mặt.',
    ],
    battlefieldApplications: [
      'Trong Nội chiến Hoa Kỳ (1861–1865), người ta nói vui rằng các tướng lĩnh cả hai phe Bắc và Nam đều tiến ra chiến trường "một tay cầm kiếm, tay kia cầm bản dịch cuốn sách của Jomini" (tiêu biểu là chiến dịch Thung lũng Shenandoah của Stonewall Jackson và Robert E. Lee)!',
    ],
    historicalInfluence:
      'Cha đẻ của hệ thống từ vựng tham mưu chiến dịch và hậu cần quân sự chuẩn mực của thế kỷ 19–20.',
    relatedWarIds: ['napoleonic-wars', 'american-civil-war'],
    relatedCommanderIds: ['napoleon-bonaparte'],
  },
  {
    id: 'mahan-influence-of-sea-power',
    shortName: 'Quyền Lực Biển Trong Lịch Sử (Đô Đốc Mahan)',
    title: 'Ảnh Hưởng Của Quyền Lực Biển Đối Với Lịch Sử (Học Thuyết Hải Quyền Mahan)',
    originalTitle: 'The Influence of Sea Power Upon History, 1660–1783',
    author: 'Chuẩn Đô đốc Hải quân Hoa Kỳ Alfred Thayer Mahan (1840 – 1914)',
    polityOrCivilization: 'Hợp chúng quốc Hoa Kỳ (Học viện Chiến tranh Hải quân Newport)',
    flagCode: 'usa',
    eraId: 'industrial-19c',
    tradition: 'western-modern',
    composedPeriod: '1890',
    yearNumeric: 1890,
    structureAndChapters:
      'Phân tích 6 điều kiện địa lý – kinh tế kiến tạo một Siêu cường Biển và lịch sử tranh giành đại dương giữa Anh, Pháp, Hà Lan, Tây Ban Nha để rút ra học thuyết Hạm đội Thiết giáp Quyết chiến Đại dương.',
    immortalMaxim:
      '"Ai làm chủ đại dương và các eo biển yết hầu thương mại, người đó nắm giữ mạch máu thịnh vượng thời bình và định đoạt thắng bại thời chiến!"',
    corePhilosophy:
      'Bác bỏ học thuyết hải quân phòng thủ bờ biển hay chỉ đánh cướp tàu buôn lẻ tẻ (Guerre de course): muốn làm cường quốc toàn cầu, quốc gia bắt buộc phải xây dựng một **Hạm đội Thiết giáp hạm tập trung** ( tuyệt đối không chia nhỏ hạm đội!) để tìm diệt hạm đội chủ lực của địch trong một trận hải chiến quyết định rồi phong tỏa nghẹt thở bờ biển đối phương.',
    strategicPillars: [
      'Quy tắc sắt của Mahan: "Đừng bao giờ chia cắt Hạm đội Chiến đấu!" (Never divide the Fleet) — tập trung sức mạnh pháo hạm áp đảo tại một đại dương trọng điểm.',
      'Kiểm soát chuỗi căn cứ hậu cần than/dầu và các Eo biển Yết hầu toàn cầu (Gibraltar, Kênh đào Suez, Kênh đào Panama, Eo biển Malacca, Eo biển Tsushima).',
      'Sự gắn kết tuần hoàn: Thương mại hàng hải → Thuộc địa/Căn cứ tiếp vận → Hạm đội Hải quân Viễn dương bảo vệ thương mại.',
    ],
    battlefieldApplications: [
      'Hoàng đế Đức Wilhelm II ra lệnh đặt bản dịch sách của Mahan trên mọi chiến hạm Đức; Hải quân Đế quốc Nhật Bản đưa Mahan vào giáo trình bắt buộc dẫn tới đại thắng Hải chiến Tsushima (1905), và Tổng thống Mỹ Theodore Roosevelt đào kênh Panama – lập Đại Hạm đội Trắng đưa Mỹ lên siêu cường biển.',
    ],
    historicalInfluence:
      'Cuốn sách có tác động địa chính trị thực tế mạnh mẽ nhất cuối thế kỷ 19 – thế kỷ 20, định hình toàn bộ cấu trúc Hải quân Đại dương hiện đại.',
    relatedWarIds: ['russo-japanese-war', 'world-war-i', 'pearl-harbor-pacific-opening'],
    relatedCommanderIds: ['togo-heihachiro', 'horatio-nelson'],
  },
  {
    id: 'guderian-liddell-hart-armored-indirect',
    shortName: 'Tiếp Cận Gián Tiếp & Chiến Tranh Thiết Giáp (Achtung – Panzer!)',
    title: 'Chiến Lược Tiếp Cận Gián Tiếp & Học Thuyết Chiến Tranh Thiết Giáp Cơ Giới Hóa',
    originalTitle: 'Strategy: The Indirect Approach (Liddell Hart) & Achtung – Panzer! (Heinz Guderian)',
    author: 'B.H. Liddell Hart (1929), J.F.C. Fuller (Anh) & Đại tướng Heinz Guderian (1937, Đức)',
    polityOrCivilization: 'Vương quốc Anh & Nước Đức (Cách mạng Cơ giới hóa Thế kỷ 20)',
    flagCode: 'wehrmacht-germany',
    eraId: 'twentieth-century',
    tradition: 'western-modern',
    composedPeriod: '1929 – 1937',
    yearNumeric: 1937,
    structureAndChapters:
      'Từ thảm kịch hàng triệu lính chết vô ích trước dây thép gai và súng máy Thế chiến I (Verdun, Somme), Liddell Hart đúc kết học thuyết "Dòng Nước Chảy Khai Thác Điểm Yếu" (Expanding Torrent) & "Tiếp Cận Gián Tiếp", còn Guderian viết bản tuyên ngôn kỹ thuật – chiến thuật "Achtung – Panzer!" khai sinh Sư đoàn Thiết giáp độc lập.',
    immortalMaxim:
      '"Trong suốt lịch sử chiến tranh, con đường dài nhất đi vòng qua nơi địch không ngờ tới lại luôn là con đường ngắn nhất dẫn đến chiến thắng! • Đừng đấm lẻ tẻ bằng ngón tay xòe ra, hãy đấm bằng cả nắm đấm xe tăng!"',
    corePhilosophy:
      'Mục tiêu tối thượng của chiến tranh hiện đại không phải là giết từng người lính địch ở tiền tuyến, mà là dùng tốc độ của động cơ đốt trong, thiết giáp, máy bay và vô tuyến điện đâm thẳng vào **não bộ chỉ huy và dây thần kinh liên lạc** ở hậu phương khiến cả đạo quân địch tê liệt sụp đổ về tâm lý!',
    strategicPillars: [
      'Tập trung toàn bộ xe tăng vào các Sư đoàn Panzer tự chủ (thay vì xé lẻ 3–4 chiếc đi kèm bộ binh), bắt buộc mọi binh chủng đi cùng (pháo binh, công binh, bộ binh) phải được cơ giới hóa đồng tốc độ với xe tăng.',
      'Phương pháp "Dòng Nước Lũ Mở Rộng": Tìm một khe nứt nhỏ trên phòng tuyến địch, rót toàn bộ quân đoàn cơ giới tràn qua khe nứt ấy rồi lập tức tỏa rộng cắt đứt sở chỉ huy và kho xăng đạn phía sau.',
      'Biến không quân cường kích thành "pháo binh bay theo yêu cầu qua bộ đàm" thay cho các đợt bắn pháo cố định mất nhiều ngày chuẩn bị.',
    ],
    battlefieldApplications: [
      'Chiến dịch Ardennes – Sedan (05/1940): Quân đoàn Panzer XIX của Guderian vượt sông Meuse lao một mạch 350 km ra biển Manche làm sụp đổ hệ thống phòng tuyến Maginot mà không cần đánh trực diện vào pháo đài.',
      'Được Mỹ – Liên minh áp dụng hoàn hảo ở quy mô công nghệ cao trong đòn móc trái thiết giáp "Left Hook" Chiến dịch Bão táp Sa mạc (02/1991 – giải phóng Kuwait chỉ trong 100 giờ tác chiến mặt đất).',
    ],
    historicalInfluence:
      'Chấm dứt chiến tranh chiến hào tĩnh tại kiểu Thế chiến I và khai sinh nền chiến tranh cơ động cơ giới tốc độ cao của thế kỷ 20.',
    relatedWarIds: ['world-war-ii', 'gulf-war-1991'],
    relatedCommanderIds: ['heinz-guderian', 'erwin-rommel'],
  },
  {
    id: 'tukhachevsky-deep-battle',
    shortName: 'Học Thuyết Tác Chiến Chiều Sâu (Deep Battle — Liên Xô)',
    title: 'Học Thuyết Tác Chiến Chiều Sâu & Nghệ Thuật Chiến Dịch (Glubokaya Operatsiya)',
    originalTitle: 'Теория глубокой операции (PU-36 Field Regulations — Soviet Deep Battle)',
    author: 'Nguyên soái Mikhail Tukhachevsky, Vladimir Triandafillov & Georgy Isserson',
    polityOrCivilization: 'Liên bang Xô viết (Hồng quân Công nông Liên Xô)',
    flagCode: 'ussr',
    eraId: 'twentieth-century',
    tradition: 'western-modern',
    composedPeriod: '1929 – 1936 (Đỉnh cao thực chiến 1943 – 1945)',
    yearNumeric: 1936,
    structureAndChapters:
      'Điều lệnh Dã chiến Hồng quân PU-36 và chuyên khảo "Sự Tiến Hóa Của Nghệ Thuật Chiến Dịch": lần đầu tiên trên thế giới tách lập cấp **"Nghệ thuật Chiến dịch" (Operational Art)** đứng giữa Chiến thuật (Tactics — thắng 1 trận đánh) và Chiến lược (Strategy — thắng cả cuộc chiến tranh).',
    immortalMaxim:
      '"Không chỉ chọc thủng lớp vỏ đầu tiên của địch, mà phải giáng đòn đồng thời bằng pháo binh, thiết giáp, không quân và lính dù suốt toàn bộ chiều sâu 200–300 km của hệ thống phòng ngự đối phương!"',
    corePhilosophy:
      'Trong chiến tranh công nghiệp triệu quân, không một trận đánh đơn lẻ kiểu Austerlitz hay Cannae nào có thể kết thúc ngay cuộc chiến; thắng lợi chỉ đạt được bằng chuỗi các Chiến dịch kế tiếp nhau (Successive Operations) đồng loạt làm tê liệt cả tiền tuyến, lực lượng dự bị chiến dịch lẫn đầu mối đường sắt hậu phương của đối phương.',
    strategicPillars: [
      'Cấu trúc 2 Thê đội Chiến dịch rõ rệt: Thê đội 1 (Các Tập đoàn quân Binh chủng hợp thành + Pháo binh mật độ 250 khẩu/km) đập vỡ khu phòng ngự chiến thuật → Thê đội 2 (Các Tập đoàn quân Xe tăng "Nhóm Cơ động Chiến dịch") lập tức tràn qua cửa mở sạch sẽ lúc vẫn còn 100% sức chiến đấu để thọc sâu 250–400 km!',
      'Kết hợp chặt chẽ với "Maskirovka" (Nghi binh Chiến lược toàn diện: lập sở chỉ huy sóng vô tuyến giả, xe tăng gỗ giả, hành quân ban đêm) để đối phương phán đoán sai hoàn toàn hướng đột kích chính.',
      'Mở nhiều mũi đột phá song song trên chính diện rộng khiến địch không biết rút quân dự bị đi cứu chỗ nào.',
    ],
    battlefieldApplications: [
      'Chiến dịch Bagration (Mùa hè 1944): Kiệt tác Tác chiến Chiều sâu của Zhukov – Vasilevsky – Rokossovsky nghiền nát hoàn toàn Cụm Tập đoàn quân Trung tâm Đức (tiến xa 600 km trong 5 tuần) và Chiến dịch Mãn Châu (08/1945 – vượt dãy Đại Hưng An đánh tan Đạo quân Quan Đông Nhật trên mặt trận rộng 5.000 km chỉ trong 11 ngày!).',
    ],
    historicalInfluence:
      'Thúc đẩy Lục quân Hoa Kỳ thập niên 1980 cải cách học thuyết của mình thành "AirLand Battle" (Không – Bộ Hợp nhất) và chính thức đưa cấp "Operational Art" vào mọi học viện quân sự phương Tây.',
    relatedWarIds: ['world-war-ii', 'soviet-japanese-manchuria-1945'],
    relatedCommanderIds: ['georgy-zhukov', 'aleksandr-vasilevsky'],
  },
  {
    id: 'boyd-ooda-loop',
    shortName: 'Vòng Lặp Quyết Định OODA & Chiến Tranh Cơ Động (John Boyd)',
    title: 'Lý Thuyết Vòng Lặp OODA & Chiến Tranh Làm Sụp Đổ Nhận Thức (Patterns of Conflict)',
    originalTitle: 'Patterns of Conflict & The OODA Loop (Observe – Orient – Decide – Act)',
    author: 'Đại tá Phi công Tiêm kích & Lý luận gia Mỹ John Boyd (1927 – 1997)',
    polityOrCivilization: 'Hợp chúng quốc Hoa Kỳ (Thủy quân Lục chiến & Không quân Mỹ)',
    flagCode: 'usa',
    eraId: 'twentieth-century',
    tradition: 'western-modern',
    composedPeriod: '1976 – 1987',
    yearNumeric: 1986,
    structureAndChapters:
      'Tổng hợp từ vật lý năng lượng – cơ động không chiến (E-M Theory thiết kế nên tiêm kích F-15, F-16), Định lý Bất toàn Gödel, Nguyên lý Bất định Heisenberg, Nhiệt động lực học và 2.500 năm lịch sử từ Tôn Tử, Mông Cổ tới Guderian thành bản thuyết trình huyền thoại dài 14 tiếng "Patterns of Conflict".',
    immortalMaxim:
      '"Con người chiến đấu trước, máy móc chỉ là công cụ! Ai xoay vòng chu trình Quan sát – Định hướng – Quyết định – Hành động (OODA) nhanh hơn và khó đoán hơn sẽ khiến não bộ kẻ địch tự tan rã từ bên trong!"',
    corePhilosophy:
      'Mọi tổ chức quân sự sinh tồn bằng cách liên tục chạy vòng lặp **OODA**: **O**bserve (Quan sát) → **O**rient (Định hướng phân tích văn hóa/dữ liệu — khâu quan trọng nhất!) → **D**ecide (Quyết định) → **A**ct (Hành động). Nếu ta hành động biến hóa nhanh hơn tốc độ địch cập nhật thông tin ("xâm nhập vào bên trong vòng lặp OODA của địch"), mọi mệnh lệnh địch ban ra đều chỉ đánh vào khoảng không quá khứ, gây hoang mang tê liệt dây chuyền.',
    strategicPillars: [
      '4 phẩm chất cốt lõi của Chiến tranh Cơ động (Maneuver Warfare): Ráp nối sự đồng thuận ngầm (Fingerspitzengefühl / Trực giác chiến trường), Chỉ huy theo Ý định (Mission Command), Tốc độ biến thiên bất ngờ (Schnelligkeit) và Khoét sâu điểm yếu (Schwerpunkt).',
      'Cắt đứt sự gắn kết tinh thần giữa các đơn vị địch bằng sự mơ hồ, lừa gạt và tốc độ chuyển hướng đột ngột.',
    ],
    battlefieldApplications: [
      'Trở thành nền tảng Sổ tay Học thuyết FMFM-1 "Warfighting" của Thủy quân Lục chiến Hoa Kỳ (1989) và là bộ khung trực tiếp thiết kế kế hoạch nghi binh đổ bộ biển kết hợp đột kích vu hồi sa mạc trong Chiến tranh Vùng Vịnh 1991.',
    ],
    historicalInfluence:
      'Một trong những lý thuyết chiến lược có sức lan tỏa lớn nhất cuối thế kỷ 20 – đầu thế kỷ 21 từ không chiến, chỉ huy số hóa AI cho đến an ninh mạng.',
    relatedWarIds: ['gulf-war-1991'],
    relatedCommanderIds: [],
  },
  {
    id: 'warden-five-rings-airpower',
    shortName: 'Học Thuyết Không Quyền & Mô Hình 5 Vòng Tròn (John Warden)',
    title: 'Học Thuyết Không Quyền Tê Liệt Song Song & Mô Hình 5 Vòng Tròn Hệ Thống',
    originalTitle: 'The Air Campaign & Warden’s Five Rings Strategic Paralysis Model',
    author: 'Giulio Douhet (1921), Billy Mitchell & Đại tá Không quân Mỹ John A. Warden III (1988)',
    polityOrCivilization: 'Ý & Hợp chúng quốc Hoa Kỳ (Học thuyết Không lực Chiến lược)',
    flagCode: 'usa',
    eraId: 'twentieth-century',
    tradition: 'western-modern',
    composedPeriod: '1921 (Douhet) – 1988/1991 (John Warden)',
    yearNumeric: 1988,
    structureAndChapters:
      'Khởi nguồn từ cuốn "Làm Chủ Bầu Trời" (Il Dominio dell’Aria, 1921) của Tướng Ý Giulio Douhet, hoàn thiện thành Mô hình 5 Vòng Tròn Đồng Tâm của John Warden (Chiến dịch Instant Thunder): coi quốc gia đối phương như một cơ thể sống gồm 5 vòng từ trong ra ngoài.',
    immortalMaxim:
      '"Thay vì tốn hàng vạn sinh mạng gặm nhấm vòng ngoài cùng là quân đội dã chiến, hãy dùng không lực tàng hình và vũ khí chính xác đánh sập ngay Vòng Tròn Tâm Điểm là bộ não chỉ huy ngay trong giờ đầu tiên!"',
    corePhilosophy:
      'Sự ra đời của máy bay tàng hình và bom đạn dẫn đường laser/vệ tinh chính xác (PGM) cho phép thực hiện **"Chiến tranh Song song" (Parallel Warfare)**: đánh trúng hàng trăm mục tiêu thuộc cả 5 vòng tròn cùng một đêm thay vì phải đánh tuần tự từ biên giới vào thủ đô như các thế kỷ trước.',
    strategicPillars: [
      '5 Vòng Tròn Đồng Tâm từ tâm ra ngoài: 1. Bộ não Lãnh đạo & Thông tin Chỉ huy C4I (Tâm điểm quan trọng nhất) → 2. Hạ tầng Thiết yếu (Điện lực, Xăng dầu tinh chế) → 3. Mạng lưới Giao thông Cầu đường → 4. Hệ thống Hậu cần – Dân cư → 5. Lực lượng Quân sự Dã chiến (Vòng ngoài cùng kém hiệu quả nhất nếu đánh trực diện trước).',
      'Chiếm quyền Làm chủ Bầu trời tuyệt đối (Air Supremacy) trong 24–48 giờ đầu tiên bằng cách chế áp lưới radar phòng không (SEAD).',
    ],
    battlefieldApplications: [
      'Đêm mở màn Chiến dịch Bão táp Sa mạc tại Baghdad (17/01/1991): Máy bay tàng hình F-117 Nighthawk và tên lửa hành trình Tomahawk đánh sập trung tâm viễn thông, sở chỉ huy phòng không và lưới điện chỉ trong vài giờ đầu, cắt đứt hoàn toàn liên lạc giữa Baghdad với 50 vạn quân Iraq ở tiền tuyến.',
    ],
    historicalInfluence:
      'Định hình chuẩn mực các chiến dịch không kích chính xác cao của cuối thế kỷ 20 và đầu thế kỷ 21, đồng thời thúc đẩy các quốc gia xây dựng sở chỉ huy ngầm cáp quang phân tán để chống lại học thuyết này.',
    relatedWarIds: ['gulf-war-1991', 'world-war-ii'],
    relatedCommanderIds: [],
  },
  {
    id: 'multi-domain-unrestricted-ai-warfare-2026',
    shortName: 'Tác Chiến Liên Hợp Đa Miền, UAV Bầy Đàn & AI (Đến 12/2026)',
    title: 'Học Thuyết Tác Chiến Đa Miền (MDO), Chiến Tranh Phi Đối Xứng Mạng – Không Gian & Thuật Toán AI',
    originalTitle: 'Multi-Domain Operations (MDO), Mosaic/Algorithmic Warfare & Unmanned Swarm Doctrine (1999 – 2026)',
    author: 'Các Học viện Chiến lược Mỹ (TRADOC MDO / DARPA Mosaic), Trung Quốc (Siêu Hạn Chiến / Hệ thống Thông tin hóa – Trí tuệ hóa), Nga & Ukraine',
    polityOrCivilization: 'Các Nền Quân sự Tiên phong Thế kỷ 21 (Cập nhật đến Tháng 12/2026)',
    flagCode: 'nato',
    eraId: 'twenty-first-century',
    tradition: 'western-modern',
    composedPeriod: '1999 – Hiện tại (12/2026)',
    yearNumeric: 2026,
    structureAndChapters:
      'Tổng hợp ba trào lưu học thuyết định hình chiến tranh đương đại đến năm 2026: 1) "Chiến tranh Không Giới Hạn / Siêu Hạn Chiến" (mở rộng xung đột sang tài chính, chuỗi cung ứng chip, thông tin mạng, pháp lý); 2) "Tác chiến Đa Miền & Chiến tranh Ghép mảnh Mosaic" (kết nối liền mạch 5 miền Bộ – Hải – Không – Vũ trụ – Không gian mạng/Phổ điện từ); 3) "Học thuyết Chiến trường Trong Suốt UAV – Tác chiến Điện tử (EW) – AI" đúc kết trực tiếp từ thực chiến 2022–2026.',
    immortalMaxim:
      '"Trên chiến trường cảm biến vệ tinh và bầy đàn UAV năm 2026: Bất cứ thứ gì bị nhìn thấy đều sẽ bị đánh trúng; muốn sống sót phải phân tán, tàng hình điện từ và kết nối bằng mạng lưới sát thương AI (Kill Web) tính bằng giây!"',
    corePhilosophy:
      'Sự kết hợp giữa chùm vệ tinh quỹ đạo thấp (LEO), hàng triệu thiết bị bay/xuồng không người lái giá rẻ (FPV/USV/Cáp quang) và phần mềm chỉ huy trí tuệ nhân tạo đã xóa bỏ khả năng tập trung hàng trăm xe tăng ở tiền tuyến mà không bị phát hiện: ưu thế chuyển từ "số lượng pháo/tăng" sang **tốc độ khép chu trình Cảm biến – Xử lý AI – Hỏa lực (Sensor-to-Shooter < 30 giây)** và cuộc chiến làm chủ phổ điện từ.',
    strategicPillars: [
      '"Chiến tranh Ghép mảnh" (Mosaic Warfare): Thay vì phụ thuộc vào vài siêu vũ khí đắt đỏ dễ bị đánh hỏng toàn bộ, ghép linh hoạt hàng nghìn nút cảm biến rẻ tiền, bệ phóng phân tán và bầy đàn không người lái như các mảnh ghép Lego — mất một mảnh, thuật toán tự động định tuyến lại ngay.',
      'Làm chủ Phổ Điện Từ & Không gian mạng: Gây nhiễu định vị GPS, giả lập tín hiệu radar, đối đầu với UAV dẫn đường thị giác máy tính (AI Terminal Guidance) và cáp quang chống nhiễu.',
      'Phòng thủ Đa tầng Chi phí Hợp lý: Dùng laser công suất cao, vi ba chống bầy đàn và pháo phòng không thông minh để tránh việc bắn một quả tên lửa 2 triệu USD vào một chiếc drone 1.000 USD.',
    ],
    battlefieldApplications: [
      'Thực tiễn chiến trường Đông Âu (2022–2026), Biển Đỏ và Trung Đông (2024–2026): Hàng triệu UAV FPV, xuồng USV hải quân và các đòn đánh chặn phòng không – tên lửa đạn đạo ngoài khí quyển đã viết lại toàn bộ giáo trình chiến thuật lục – hải – không quân thế giới.',
    ],
    historicalInfluence:
      'Học thuyết sống đang trực tiếp dẫn dắt cuộc tái cấu trúc quân đội lớn nhất toàn cầu kể từ năm 1945 tính đến tháng 12/2026.',
    relatedWarIds: [
      'russia-ukraine-war',
      'nagorno-karabakh-2020',
      'iran-israel-us-wars-2025-2026',
    ],
    relatedCommanderIds: [],
  },
];

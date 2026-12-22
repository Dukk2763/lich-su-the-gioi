import type { GenealogyNodeRecord } from './royalGenealogies';

/**
 * Chuẩn hóa niên đại hiển thị cho các cây phả hệ được gom từ nhiều mốc thời kỳ (stitched buckets)
 * tránh hiển thị niên đại gộp chung hoặc lặp năm.
 */
export const DYNASTY_PERIOD_DISPLAY_OVERRIDES: Record<string, string> = {
  'dyn-vnm-phu-nam': 'Thế kỷ 1 – Thế kỷ 7 SCN',
  'dyn-vnm-champa': '192 – 1832',
  'dyn-chn-western-xia': '1038 – 1227',
  'dyn-deu-salian': '1024 – 1125',
  'dyn-deu-hohenstaufen': '1138 – 1254',
  'dyn-esp-umayyad-cordoba': '756 – 1031',
  'dyn-esp-nasrid-granada': '1230 – 1492',
  'dyn-eth-solomonic': '1270 – 12/09/1974',
  'dyn-gbr-windsor': '1901 – 12/2026 (Đương vị)',
  'dyn-sau-modern-al-saud': '1902 / 1932 – 12/2026 (Đương vị)',
  'dyn-khm-post-angkor-norodom': '1431 / 1860 – 12/2026 (Đương vị)',
};

/**
 * Chuẩn hóa thứ tự niên đại (chronologyOrder) cho các triều đại giao thoa biên giới hoặc chuyển tiếp:
 * - Nhà Thanh (khởi phát Hậu Kim 1616 ngoài quan ải, nhập quan 1644 và trị vì Trung Hoa tới tận 1912)
 *   phải xếp SAU Nhà Minh (1368–1644) và các chính quyền chuyển tiếp Minh mạt (Đại Thuận 1644–1645,
 *   Đại Tây 1644–1646, Nam Minh 1644–1662), đứng CUỐI CÙNG trong chuỗi vương triều Trung Quốc.
 * - Nhà Bắc Chu (557–581) kết thúc năm 581 nhường ngôi cho Nhà Tùy, xếp trước Nhà Trần Nam Triều (557–589).
 * - Hoàng triều Solomon Ethiopia (1270–1974, trị vì tới Haile Selassie năm 1974) đứng cuối chuỗi quân chủ Ethiopia.
 */
export const DYNASTY_CHRONOLOGY_ORDER_OVERRIDES: Record<string, number> = {
  'dyn-chn-3': -1046, // Nhà Tây Chu đứng trước toàn bộ các nước chư hầu được Chu phân phong
  'chn-bei-northern-zhou': 556.8,
  'chn-nan-chen': 557.2,
  'ming-dynasty-china': 1368,
  'chn-shun-li-zicheng': 1644.1,
  'chn-daxi-zhang-xianzhong': 1644.2,
  'dyn-chn-southern-ming': 1644.3,
  'qing-dynasty-china': 1663, // Triều đại phong kiến cuối cùng của Trung Quốc (kết thúc 1912)
  'dyn-tur-3': 1308,
  'dyn-tur-4': 1453, // Đế quốc Ottoman (tồn tại đến 1922) đứng cuối chuỗi quân chủ Thổ Nhĩ Kỳ
  'dyn-eth-solomonic': 1856, // Hoàng triều Solomon tồn tại đến tận năm 1974 (Haile Selassie)
};

/**
 * Mô tả lịch sử chuyên biệt cho từng vương triều (tuyệt đối không dùng chuỗi mũi tên A → B → C của quốc gia).
 */
export const DYNASTY_HISTORICAL_OVERVIEW_OVERRIDES: Record<string, string> = {
  // ==================== VIỆT NAM ====================
  'dyn-vnm-1':
    'Thời đại dựng nước đầu tiên của dân tộc Việt Nam kéo dài suốt 18 đời Hùng Vương từ Kinh Dương Vương (nước Xích Quỷ) và Lạc Long Quân – Âu Cơ đến nước Văn Lang đóng đô tại Phong Châu (Phú Thọ), gắn liền với nền văn minh lúa nước sông Hồng và đỉnh cao trống đồng Đông Sơn.',
  'dyn-vnm-2':
    'Nhà nước Âu Lạc do Thục Phán An Dương Vương hợp nhất hai tộc Âu Việt và Lạc Việt năm 257 TCN, dời đô xuống đồng bằng dựng tòa thành ốc Cổ Loa ba vòng hào lũy kiên cố cùng kỹ thuật chế tác nỏ liên châu ("Nỏ thần Cao Lỗ") bắn hàng loạt mũi tên đồng.',
  'dyn-vnm-3':
    'Vương triều Nam Việt do Triệu Đà thiết lập tại Phiên Ngung sau khi Tần sụp đổ, trải qua 5 đời vua họ Triệu giữ thế độc lập tự chủ ở phương Nam đối trọng với nhà Tây Hán cho tới năm 111 TCN.',
  'dyn-vnm-4':
    'Chuỗi các cuộc khởi nghĩa giành độc lập oanh liệt của dân tộc Việt suốt hơn 8 thế kỷ chống ách đô hộ phương Bắc: mở đầu bằng cuộc khởi nghĩa Hai Bà Trưng dựng đô tại Mê Linh (40–43), tiếp nối bởi Bà Triệu (248), Mai Hắc Đế Mai Thúc Loan tại Vạn An (713–722) và Bố Cái Đại Vương Phùng Hưng tại Tống Bình (766–791).',
  'dyn-vnm-phu-nam':
    'Đế chế hải thương cổ đại hùng mạnh bậc nhất Đông Nam Á từ thế kỷ 1 đến thế kỷ 7 tại châu thổ Cửu Long (Nam Bộ), nổi tiếng với hệ thống kênh đào chằng chịt và thương cảng quốc tế Óc Eo kết nối trực tiếp hàng hóa La Mã, Ba Tư, Ấn Độ và Trung Hoa.',
  'dyn-vnm-champa':
    'Vương quốc hàng hải và văn hóa Ấn hóa rực rỡ ở dải đất miền Trung Việt Nam (khởi lập từ Khu Liên năm 192 với quốc hiệu Lâm Ấp → Hoàn Vương → Chiêm Thành), để lại di sản thánh địa Mỹ Sơn, hệ thống tháp gạch Chăm tinh xảo và các thương cảng Đại Chiêm – Thị Nại.',
  'dyn-vnm-5':
    'Năm 544 Lý Bí (Lý Nam Đế) đánh đuổi thứ sử Tiêu Tư nhà Lương, xưng Hoàng đế đầu tiên trong lịch sử dân tộc, đặt quốc hiệu Vạn Xuân, niên hiệu Thiên Đức, dựng chùa Khai Quốc bên sông Tô Lịch; tiếp nối bởi cuộc kháng chiến đầm Dạ Trạch thần kỳ của Triệu Việt Vương Triệu Quang Phục.',
  'dyn-vnm-ho-khuc-tu-chu':
    'Nhân lúc nhà Đường suy sụp năm 905, hào trưởng Hồng Châu là Khúc Thừa Dụ tiến vào thành Đại La tự xưng Tiết độ sứ Tĩnh Hải Quân, cùng con là Khúc Hạo cải cách hành chính ("Chính sự cốt chuộng khoan dung giản dị, nhân dân đều được yên vui") đặt nền móng thực tế cho nền độc lập tự chủ lâu dài.',
  'dyn-vnm-ho-duong-tu-chu':
    'Năm 931 tướng cũ họ Khúc là Dương Đình Nghệ từ Ái Châu (Thanh Hóa) đem quân ra Bắc công phá thành Đại La, đánh tan viện binh Nam Hán của Lý Tiến – Trần Bảo, tự xưng Tiết độ sứ giữ vững quyền tự chủ và đào tạo nên các danh tướng Ngô Quyền, Đinh Công Trứ.',
  'dyn-vnm-8':
    'Mở đầu kỷ nguyên độc lập lâu dài của dân tộc sau đại thắng cọc ngầm sông Bạch Đằng tháng 11/938 đánh chìm hạm đội Hoàng tử Nam Hán Hoằng Tháo: mùa xuân năm 939 Ngô Quyền xưng Vương, bỏ chức Tiết độ sứ phương Bắc, định đô tại thành Cổ Loa lịch sử.',
  'dyn-vnm-11':
    'Giai đoạn phân liệt 965–968 cuối thời Ngô khi 12 sứ quân cát cứ các vùng trọng yếu đồng bằng và trung du Bắc Bộ, trước khi Vạn Thắng Vương Đinh Bộ Lĩnh từ động Hoa Lư lần lượt thu phục và đánh dẹp hoàn toàn để thống nhất giang sơn.',
  'dyn-vnm-9':
    'Năm 968 Đinh Bộ Lĩnh lên ngôi Hoàng đế (Đinh Tiên Hoàng), đặt quốc hiệu Đại Cồ Việt, lấy niên hiệu Thái Bình (đúc đồng tiền Thái Bình Hưng Bảo đầu tiên), định đô tại thành núi đá vôi Hoa Lư hiểm yếu, khẳng định vị thế Hoàng đế ngang hàng phương Bắc.',
  'dyn-vnm-10':
    'Thập đạo tướng quân Lê Hoàn được triều thần và Thái hậu Dương Vân Nga suy tôn lên ngôi Hoàng đế (Lê Đại Hành) năm 980 trước họa xâm lăng nhà Tống, lập tức đại thắng quân Tống ở Bạch Đằng – Chi Lăng (981), mở kinh tế đào sông từ Thanh Hóa đến Nghệ An và củng cố quốc lực Đại Cồ Việt.',
  'dyn-vnm-15':
    'Năm 1400 Hồ Quý Ly lập nhà Hồ, đổi quốc hiệu là Đại Ngu, xây thành đá Tây Đô (Vĩnh Lộc, Thanh Hóa) kiên cố bậc nhất Đông Nam Á, ban hành hàng loạt cải cách táo bạo (tiền giấy Thông Bảo Hội Sao, hạn điền, hạn nô, cải cách thi cử chữ Nôm và súng thần cơ của Hồ Nguyên Trừng).',
  'dyn-vnm-14':
    'Cuộc kháng chiến phục quốc bi tráng của hoàng tộc nhà Trần (Giản Định Đế Trần Ngỗi và Trùng Quang Đế Trần Quý Khoáng cùng các danh thần Đặng Tất, Đặng Dung, Nguyễn Cảnh Chân, Nguyễn Cảnh Dị) chống lại đại quân xâm lược nhà Minh từ năm 1407 đến năm 1413.',
  'dyn-vnm-17':
    'Triều đại do Thái tổ Mạc Đăng Dung lập năm 1527 tại Đông Kinh (Thăng Long) và phát triển quê hương Dương Kinh (Hải Phòng) thành đô thị ven biển sầm uất; chú trọng khoa cử (tổ chức đều đặn 22 khoa thi Hội lấy đỗ 485 Tiến sĩ, có Trạng Trình Nguyễn Bỉnh Khiêm), mở cởi mở thủ công thương nghiệp gốm Chu Đậu trước khi rút lên Cao Bằng tới năm 1677.',
  'dyn-vnm-18':
    'Giai đoạn phục hưng vương triều Hậu Lê kéo dài 256 năm (1533–1789) từ Lê Trang Tông tại Vạn Lại – Yên Trường (Thanh Hóa) tiến ra thu phục Thăng Long năm 1592 đến Lê Chiêu Thống, tồn tại trong thể chế độc đáo "Vua Lê – Chúa Trịnh" ở Đàng Ngoài và cuộc mở cõi phương Nam của Chúa Nguyễn.',
  'dyn-vnm-19':
    'Hệ thống 12 đời Chúa Trịnh nối nhau nắm thực quyền điều hành quân chính Đàng Ngoài bên cạnh Hoàng đế Lê Trung Hưng suốt hơn 240 năm (từ Trịnh Kiểm, Bình An Vương Trịnh Tùng đến Tĩnh Đô Vương Trịnh Sâm và Án Đô Vương Trịnh Bồng), xây dựng Phủ Chúa quy mô và bảo vệ biên cương phía Bắc.',
  'dyn-vnm-20':
    'Chín đời Chúa Nguyễn khai mở và kiến tạo vùng đất Đàng Trong suốt hơn hai thế kỷ (từ Tiên Chúa Nguyễn Hoàng vào trấn thủ Thuận Hóa năm 1558 đến Định Vương Nguyễn Phúc Thuần), mở rộng bờ cõi từ đèo Ngang tới tận mũi Cà Mau – Hà Tiên, xác lập chủ quyền Hoàng Sa – Trường Sa và phát triển thương cảng quốc tế Hội An.',

  // ==================== TRUNG QUỐC ====================
  'dyn-chn-1':
    'Vương triều thế tập đầu tiên trong sử biên niên Trung Hoa do Đại Vũ (Họ Tự) sáng lập khoảng năm 2070 TCN sau công cuộc trị thủy sông Hoàng Hà, chuyển chế độ "nhường ngôi hiền" sang cha truyền con nối qua 17 đời vua gắn với văn hóa khảo cổ Nhị Lý Đầu (Hà Nam).',
  'dyn-chn-2':
    'Vương triều đồ đồng rực rỡ của Họ Tử (~1600–1046 TCN) do Thương Thành Thang lật đổ Hạ Kiệt kiến lập, nhiều lần thiên đô trước khi Bàn Canh định đô tại Ân Khư (An Dương), để lại kho tàng chữ Giáp cốt khắc trên mai rùa xương thú và đỉnh đồng Tư Mẫu Mậu khổng lồ.',
  'dyn-chn-3':
    'Triều đại dài lâu bậc nhất cổ đại Trung Hoa do Chu Vũ Vương (Họ Cơ) kiến lập sau đại chiến Mục Dã năm 1046 TCN tại kinh đô Phong – Cảo (Tây An), xác lập chế độ Tông pháp – Phân phong chư hầu, Tỉnh điền và hệ thống Lễ Nhạc nền tảng của văn minh Hoa Hạ tới năm 771 TCN.',
  'dyn-chn-8':
    'Đế chế phong kiến trung ương tập quyền đầu tiên thống nhất toàn Trung Hoa năm 221 TCN dưới tay Tần Thủy Hoàng Doanh Chính tại kinh đô Hàm Dương: phế bỏ phân phong lập quận huyện, thống nhất văn tự Tiểu triện, tiền tệ, đo lường, trục xe và nối liền Vạn Lý Trường Thành.',
  'dyn-chn-western-han':
    'Triều đại hoàng kim định hình bản sắc tộc Hán do Hán Cao Tổ Lưu Bang sáng lập năm 202 TCN tại kinh thành Trường An: trải qua thời thịnh trị "Văn Cảnh chi trị" và đỉnh cao Hán Vũ Đế Lưu Triệt đánh bật Hung Nô, phái Trương Khiên mở thông Con đường Tơ lụa xuyên Á – Âu.',
  'dyn-chn-xin-wang-mang':
    'Triều đại ngắn ngủi (9–23 SCN) xen giữa Tây Hán và Đông Hán do ngoại thích Vương Mãng soán ngôi thiết lập tại Trường An, ban hành hàng loạt cải cách kinh tế mang tính lý tưởng hóa cổ lễ Chu ("Vương điền", cấm mua bán nô tỳ, quốc hữu hóa muối sắt – đúc tiền) dẫn đến khởi nghĩa Lục Lâm – Xích Mi.',
  'dyn-chn-10':
    'Giai đoạn phục hưng rực rỡ của nhà Hán kéo dài gần hai thế kỷ (25–220 SCN) do Hán Quang Vũ Đế Lưu Tú thống nhất thiên hạ định đô tại Lạc Dương: nổi bật với "Quang Vũ trung hưng", "Minh Chương chi trị", Ban Siêu kinh lược Tây Vực, Thái Luân cải tiến nghề làm giấy và địa chấn kế Trương Hành.',
  'dyn-chn-11':
    'Chính quyền hùng mạnh nhất thời Tam Quốc nắm giữ toàn bộ lưu vực Hoàng Hà và Trung Nguyên, do Ngụy Vũ Đế Tào Tháo đặt nền móng ("Đồn điền", "Cửu phẩm trung chính") và Tào Phi chính thức xưng Đế năm 220 tại Lạc Dương, sau chinh phục Thục Hán năm 263 trước khi quyền bính chuyển sang họ Tư Mã.',
  'dyn-chn-12':
    'Chính quyền kế tục danh nghĩa hoàng thống nhà Hán tại vùng đất hiểm yếu Ích Châu (Tứ Xuyên) do Hán Chiêu Liệt Đế Lưu Bị sáng lập năm 221 tại Thành Đô với sự phò tá tận trung của Thừa tướng Vũ Hương Hầu Gia Cát Lượng qua 5 cuộc Bắc phạt Kỳ Sơn.',
  'dyn-chn-13':
    'Đế chế sông nước phương Nam thời Tam Quốc do họ Tôn (Tôn Kiên – Tôn Sách – Ngô Đại Đế Tôn Quyền) gây dựng ở Giang Đông với kinh đô Kiến Nghiệp (Nam Kinh), lập kỳ tích hỏa công đại phá Tào Tháo tại Xích Bích (208) và phát triển kinh tế – hàng hải Giang Nam tới năm 280.',
  'dyn-chn-western-jin':
    'Triều đại của hoàng tộc Họ Tư Mã do Tấn Vũ Đế Tư Mã Viêm sáng lập năm 265 tại Lạc Dương và diệt Đông Ngô năm 280 để tái thống nhất Trung Hoa sau gần một thế kỷ loạn lạc cuối Hán – Tam Quốc; tuy nhiên nhanh chóng suy sụp bởi "Loạn Bát Vương" (291–306) và biến cố Vĩnh Gia (311).',
  'dyn-chn-eastern-jin':
    'Chính quyền nối tiếp dòng dõi nhà Tấn do Lang Gia Vương Tư Mã Duệ (Tấn Nguyên Đế) cùng các thế gia vọng tộc Vương Đạo – Tạ An tái lập ở bờ Nam Trường Giang tại kinh đô Kiến Khang (Nam Kinh, 317–420), nổi tiếng với văn hóa phong lưu Ngụy Tấn và chiến thắng Sông Phì Thủy (383) lấy 8 vạn thắng 80 vạn quân Tiền Tần.',
  'dyn-chn-15':
    'Triều đại bản lề vĩ đại do Tùy Văn Đế Dương Kiên kiến lập năm 581 và diệt nhà Trần năm 589, chấm dứt gần 300 năm đại phân liệt Ngũ Hồ – Nam Bắc Triều: khai sáng chế độ Tam tỉnh Lục bộ, mở đầu Khoa cử tuyển quan và đào hệ thống Đại Vận Hà dài 2.700 km nối liền Bắc – Nam Trung Hoa.',
  'dyn-chn-later-liang':
    'Triều đại mở màn thời kỳ Ngũ Đại (907–923) tại Trung Nguyên do Chu Ôn (Chu Toàn Trung) phế Đường Ai Đế lập nên, đặt kinh đô tại Đông Kinh Khai Phong và Lạc Dương, liên tục giao chiến sinh tử suốt 16 năm với quân Tấn Hà Đông của Lý Khắc Dụng – Lý Tồn Úc.',
  'dyn-chn-later-tang':
    'Triều đại thứ hai và có lãnh thổ rộng lớn nhất trong Ngũ Đại (923–936) do Hậu Đường Trang Tông Lý Tồn Úc (tộc Sa Đà) diệt Hậu Lương dựng nên tại Lạc Dương và thu phục cả Tiền Thục; dưới thời Hậu Đường Minh Tông Lý Tự Nguyên đất nước tạm thời ổn định trước khi mất về tay Thạch Kính Đường.',
  'dyn-chn-later-jin':
    'Triều đại thứ ba của Ngũ Đại (936–947) tại Khai Phong do Hà Đông Tiết độ sứ Thạch Kính Đường lập nên sau khi cắt nhượng vùng chiến lược "Yên Vân thập lục châu" cho Hoàng đế Khiết Đan Da Luật Đức Quang; sụp đổ năm 947 khi quân Liêu nam hạ bắt Hậu Tấn Xuất Đế.',
  'dyn-chn-later-han':
    'Triều đại ngắn nhất thời Ngũ Đại (947–950, chỉ 4 năm) do Hà Đông Tiết độ sứ Lưu Tri Viễn (tộc Sa Đà) khởi binh từ Thái Nguyên tiến vào Khai Phong thu phục Trung Nguyên sau khi quân Khiết Đan rút về Bắc, trước khi đại tướng Quách Uy binh biến lập nhà Hậu Chu.',
  'dyn-chn-later-zhou':
    'Triều đại cuối cùng và tiến bộ nhất của Ngũ Đại (951–960) tại Khai Phong: Hậu Chu Thái Tổ Quách Uy và đặc biệt là vị anh quân Hậu Chu Thế Tông Sài Vinh chấn chỉnh cấm quân Điện tiền, đại thắng Bắc Hán ở Cao Bình, thu phục Giang Bắc từ Nam Đường, mở sẵn nền móng trực tiếp cho Triệu Khuông Dẫn thống nhất thiên hạ.',
  'dyn-chn-liao-khitan':
    'Đế chế hùng cường phương Bắc kéo dài hơn hai thế kỷ (916–1125, và Tây Liêu ở Trung Á đến 1218) do Liêu Thái Tổ Da Luật A Bảo Cơ của tộc Khiết Đan sáng lập: áp dụng thể chế song hành độc đáo "Bắc viện trị du mục – Nam viện trị nông nghiệp Hán" với 5 kinh đô và ký Hòa ước Thiền Uyên (1005) bình đẳng với Bắc Tống.',
  'dyn-chn-23':
    'Triều đại phồn vinh bậc nhất về kinh tế thị dân, khoa học kỹ thuật và văn học nghệ thuật Trung Hoa do Tống Thái Tổ Triệu Khuông Dẫn sáng lập năm 960 tại Đông Kinh Biện Lương (Khai Phong): thời kỳ bùng nổ in chữ rời Tất Thăng, la bàn hàng hải, thuốc súng, tiền giấy Giao tử và biến pháp Vương An Thạch trước biến cố Tĩnh Khang (1127).',
  'dyn-chn-western-xia':
    'Vương quốc Đại Hạ hùng cứ vùng hành lang Hà Tây – Ninh Hạ suốt gần hai thế kỷ (1038–1227) do Cảnh Tông Lý Nguyên Hạo tộc Đảng Hạng sáng lập tại Hưng Khánh Phủ (Ngân Xuyên): sáng tạo hệ chữ Tây Hạ độc lập, kiểm soát yết hầu Con đường Tơ lụa tạo thế chân vạc Tống – Liêu/Kim – Hạ cho tới chiến dịch cuối cùng của Thành Cát Tư Hãn.',
  'dyn-chn-jin-jurchen':
    'Đế chế của tộc Nữ Chân rừng núi Bạch Sơn Hắc Thủy do Kim Thái Tổ Hoàn Nuyên A Cốt Đả quật khởi năm 1115: liên tiếp diệt nhà Liêu (1125) và hạ Khai Phong của Bắc Tống (1127), thiên đô về Trung Đô Yên Kinh (Bắc Kinh) năm 1153 cai trị toàn bộ Hoa Bắc suốt hơn một thế kỷ trước sức công phá của liên quân Mông – Tống (1234).',
  'dyn-chn-24':
    'Giai đoạn nửa sau triều Tống (1127–1279) do Tống Cao Tông Triệu Cấu tái lập ở phía Nam sông Hoài với hành tại Lâm An (Hàng Châu): biến Giang Nam thành trung tâm hải thương và tơ sứ sầm uất bậc nhất thế giới, đồng thời kiên cường cầm cự suốt 45 năm trước đế quốc Mông Cổ từ Tương Dương đến trận Nhai Sơn bi tráng.',
  'dyn-chn-25':
    'Đại Nguyên Đế quốc (1271–1368) do Nguyên Thế Tổ Hốt Tất Liệt (cháu nội Thành Cát Tư Hãn) thiết lập với kinh đô Đại Đô (Bắc Kinh) và Thượng Đô: lần đầu tiên đặt cả Tây Tạng, Vân Nam vào bản đồ hành chính chế độ Hành tỉnh, mở thông giao thương Á – Âu thời Marco Polo và hải thương Tuyền Châu.',
  'dyn-chn-southern-ming':
    'Chuỗi các triều đình kháng chiến của hoàng thân họ Chu ở miền Nam Trung Quốc suốt 18 năm (1644–1662: Hoằng Quang Đế tại Nam Kinh, Long Vũ Đế tại Phúc Châu, Lỗ Vương và Vĩnh Lịch Đế Chu Do Lang từ Quảng Đông đến Vân Nam – Miến Điện) cùng các danh tướng Sử Khả Pháp, Trịnh Thành Công, Lý Định Quốc kiên cường chống Thanh phục Minh.',

  // ==================== NHẬT BẢN & BÁN ĐẢO TRIỀU TIÊN ====================
  'dyn-jpn-imperial-house-yamato':
    'Hoàng gia có dòng truyền thừa liên tục lâu đời nhất thế giới còn trị vì (từ truyền thuyết Thiên hoàng Jimmu năm 660 TCN qua các thời đại Yamato, Asuka, Nara, Heian tại Kyoto đến Cải cách Minh Trị 1868 tại Tokyo và Thiên hoàng Naruhito niên hiệu Lệnh Hòa đương vị năm 2026).',
  'dyn-jpn-2':
    'Chính quyền quân sự Samurai (Mạc phủ) đầu tiên của Nhật Bản do Chinh di Đại tướng quân Minamoto no Yoritomo thiết lập năm 1192 tại Kamakura và được gia tộc Nhiếp chính Hōjō điều hành, lập chiến công hai lần đánh bại hạm đội xâm lược Nguyên – Mông vào các năm 1274 và 1281.',
  'dyn-jpn-4':
    'Thời kỳ lưỡng triều phân liệt kéo dài 56 năm (Nanboku-chō, 1336–1392) giữa Nam Triều chính thống của Thiên hoàng Go-Daigo ẩn cư ở vùng núi Yoshino và Bắc Triều tại Kyoto do Mạc phủ Ashikaga hậu thuẫn, khép lại khi Shogun Ashikaga Yoshimitsu hòa giải hợp nhất hai dòng.',
  'dyn-jpn-3':
    'Mạc phủ thứ hai của Nhật Bản do gia tộc Ashikaga thiết lập tại quận Muromachi ngay trong kinh đô Kyoto (1336–1573): sản sinh nền văn hóa Thiền tông Higashiyama – Kitayama tinh tế (Kim Các Tự, Ngân Các Tự, Trà đạo, Kịch Nō) trước khi loạn Ōnin (1467) đẩy đất nước vào thời Chiến Quốc.',
  'dyn-jpn-5':
    'Kỷ nguyên quần hùng cát cứ sôi động bậc nhất lịch sử quân sự Nhật Bản (Sengoku Jidai, 1467–1600) khi hàng trăm lãnh chúa Daimyō (Takeda Shingen, Uesugi Kenshin, Mōri Motonari, Hōjō Ujiyasu, Date Masamune, Shimazu...) xây thành quách và cải tiến súng hỏa mai Tanegashima tranh bá toàn quốc.',
  'dyn-jpn-azuchi-momoyama':
    'Giai đoạn bản lề thống nhất Nhật Bản (1568–1600): Oda Nobunaga dùng ba hàng súng hỏa mai đánh bại kỵ binh Takeda ở Nagashino và bãi bỏ Mạc phủ Muromachi, tiếp nối bởi Thái chính đại thần Toyotomi Hideyoshi hoàn tất thống nhất toàn cõi Nhật Bản từ lâu đài Osaka – Fushimi.',
  'dyn-kor-gojoseon':
    'Nhà nước cổ đại đầu tiên của dân tộc Triều Tiên gắn với quốc tổ truyền thuyết Dangun Wanggeom (~2333 TCN) và vương triều Vệ Mãn Triều Tiên đóng đô tại Vương Hiểm Thành (Bình Nhưỡng), đặt nền tảng văn hóa đồ đồng – đồ sắt vùng Liêu Đông và Bắc bán đảo Triều Tiên tới năm 108 TCN.',
  'dyn-kor-silla':
    'Vương quốc khởi dựng ở Đông Nam bán đảo Triều Tiên với kinh đô Seorabeol / Gyeongju suốt gần 1.000 năm (57 TCN – 935): nổi tiếng với tầng lớp thanh niên quý tộc Hwarang, vương miện vàng ròng tinh xảo, Phật tự Bulguksa và công cuộc thống nhất Tam Quốc Triều Tiên vào nửa sau thế kỷ 7.',
  'dyn-kor-goguryeo':
    'Cường quốc quân sự kỵ xạ hùng cứ miền Bắc bán đảo Triều Tiên và vùng Mãn Châu suốt hơn 700 năm (37 TCN – 668): đạt cực thịnh thời Quảng Khai Thổ Thái Vương – Trường Thọ Vương dời đô về Bình Nhưỡng và đại thắng 1,13 triệu quân Tùy Dạng Đế tại trận Sông Salsu (612).',
  'dyn-kor-baekje':
    'Vương quốc hải thương và văn hóa Phật giáo tinh hoa ở Tây Nam bán đảo Triều Tiên (18 TCN – 660, kinh đô Wiryeseong → Ungjin → Sabi/Buyeo), đóng vai trò cầu nối truyền bá chữ viết, kiến trúc chùa tháp và kỹ nghệ luyện kim sang quần đảo Nhật Bản thời Asuka.',
  'dyn-prk-2':
    'Vương triều Cao Ly (Goryeo, 918–1392) do Thái Tổ Vương Kiến thống nhất Hậu Tam Quốc lập nên tại kinh đô Khai Thành (Kaesong) – gốc từ tên gọi quốc tế "Korea", nổi tiếng với bộ mộc bản Bát Vạn Đại Tạng Kinh, nghệ thuật gốm men ngọc bích và công nghệ in chữ kim loại rời sớm nhất thế giới (1234).',
  'dyn-prk-3':
    'Vương triều Nho giáo dài lâu nhất bán đảo Triều Tiên (1392–1910) do Lý Thành Quế sáng lập tại Hán Thành (Seoul): rực rỡ dưới thời Thế Tông Đại Vương sáng tạo chữ quốc ngữ Hangul (1443) và Đô đốc Lý Thuấn Thần dùng tàu chiến Quy thuyền đánh bại thủy quân Nhật Bản trong Chiến tranh Nhâm Thìn (1592–1598).',

  // ==================== ĐÔNG NAM Á ====================
  'dyn-tha-2':
    'Vương quốc cổ mở đầu nền độc lập của người Thái tại trung lưu sông Chao Phraya (1238–1438): đạt đỉnh cao dưới thời Đại đế Ramkhamhaeng – người chuẩn hóa hệ chữ viết Thái năm 1283 và kiến tạo kinh đô Sukhothai thanh bình với nghệ thuật tượng Phật đi bộ thanh thoát.',
  'dyn-tha-4':
    'Vương quốc "Triệu Cánh Đồng Lúa" (Lanna) do Vua Mangrai sáng lập năm 1292 tại kinh đô Chiang Mai ở miền Bắc Thái Lan, phát triển nền văn hóa Phật giáo Nam tông, chữ viết Tham và kiến trúc chùa gỗ đặc sắc giao thoa giữa người Thái Bắc, Shan và Lào suốt gần năm thế kỷ.',
  'dyn-tha-3':
    'Đế chế sông nước phồn vinh kéo dài 417 năm (1351–1767) trên hòn đảo hợp lưu ba con sông ở trung tâm Xiêm La: một trong những đô thị mậu dịch quốc tế lớn nhất châu Á thế kỷ 17 với luật pháp Tam Ấn và ngoại giao rộng mở tới Pháp, Ba Tư, Nhật Bản, Trung Hoa.',
  'dyn-tha-thonburi':
    'Triều đại phục quốc thần tốc (1767–1782) của Quốc vương Taksin Đại đế: chỉ trong vòng vài tháng sau khi kinh thành Ayutthaya thất thủ trước quân Miến Điện, ông tập hợp nghĩa quân đánh đuổi ngoại xâm, tái thống nhất toàn cõi Xiêm La và lập kinh đô mới tại cảng Thonburi bên bờ Tây sông Chao Phraya.',
  'dyn-tha-chakri-dynasty':
    'Vương triều đương đại của Vương quốc Thái Lan do Vua Rama I (Phutthayotfa Chulalok) khai sáng năm 1782 khi dời đô sang bờ Đông lập kinh đô Bangkok (Rattanakosin): nổi bật với cải cách hiện đại hóa giữ vững độc lập trước chủ nghĩa thực dân của Vua Mongkut (Rama IV) – Chulalongkorn (Rama V) và truyền nối tới Vua Rama X hiện nay.',
  'dyn-khm-funan':
    'Giai đoạn đế chế hải thương Phù Nam sơ kỳ trên vùng hạ lưu sông Mekong – Tonlé Sap (thế kỷ 1 – 550) với cố đô Vyadhapura (Angkor Borei), đặt nền tảng hệ thống thủy lợi, tôn giáo Ấn Độ giáo – Phật giáo và chữ Phạn cổ cho văn minh Campuchia.',
  'dyn-khm-chenla':
    'Vương quốc Chân Lạp (550–802, gồm Lục Chân Lạp và Thủy Chân Lạp) kế thừa Phù Nam tại khu vực Sambor Prei Kuk (Isanapura), thống nhất các tiểu quốc vùng trung lưu Mekong và chuẩn bị tiền đề trực tiếp cho Jayavarman II khai sinh Đế chế Angkor năm 802.',
  'dyn-khm-post-angkor-norodom':
    'Hoàng gia Campuchia thời hậu Angkor chuyển dịch kinh đô qua Longvek – Oudong về Phnom Penh (1866) và truyền nối qua Vương tộc Norodom (từ Vua Ang Duong, Vua Norodom, Quốc trưởng – Quốc vương Norodom Sihanouk giành độc lập năm 1953 đến Quốc vương Norodom Sihamoni đương vị).',
  'dyn-mmr-pagan':
    'Đế chế thống nhất đầu tiên trên lưu vực sông Irrawaddy do Vua Anawrahta kiến lập năm 1044 tại bình nguyên Bagan: xác lập Phật giáo Nam tông làm quốc giáo và xây dựng hơn 10.000 ngôi đền tháp gạch đỏ kỳ vĩ trước khi tan rã sau các đợt tiến công của quân Nguyên năm 1287.',
  'dyn-mmr-toungoo':
    'Vương triều quân sự hùng mạnh nhất lịch sử Đông Nam Á lục địa thế kỷ 16 (1510–1752) dưới thời Vua Tabinshwehti và Đại đế Bayinnaung tại kinh đô Bago (Pegu) rồi Ava, từng mở rộng ảnh hưởng bao trùm lưu vực Irrawaddy, Shan, Lanna, Lan Xang và Ayutthaya.',
  'dyn-mmr-konbaung':
    'Vương triều phong kiến cuối cùng của Miến Điện (1752–1885) do Vua Alaungpaya sáng lập: tái thống nhất đất nước, đánh lui 4 cuộc viễn chinh lớn của nhà Thanh (1765–1769), nhiều lần thiên đô quanh Amarapura – Mandalay trước khi kết thúc sau ba cuộc chiến tranh Anh – Miến năm 1885.',
  'dyn-lao-3':
    'Thời kỳ phân liệt kéo dài gần hai thế kỷ (1707–1893) sau thời hoàng kim Lan Xang khi đất nước chia làm ba vương quốc riêng biệt: Vương quốc Luang Prabang ở miền Bắc, Vương quốc Viêng Chăn ở miền Trung (với cuộc khởi nghĩa bi tráng của Vua Anouvong 1826–1828) và Vương quốc Champasak ở miền Nam.',
  'dyn-lao-4':
    'Nhánh hoàng gia Vương tộc Khun Lo tại cố đô Luang Prabang tiếp nối truyền thống Vương quốc Triệu Voi (Lan Xang), trở thành hoàng triều của Vương quốc Lào thống nhất thời cận – hiện đại (Sisavang Vong, Savang Vatthana) cho tới khi thành lập nước Cộng hòa năm 1975.',

  // ==================== NAM Á, BA TƯ, TRUNG ĐÔNG & AI CẬP – CHÂU PHI ====================
  'dyn-ind-early-magadha':
    'Ba vương triều liên tiếp (Haryanka của Vua Bimbisara – Ajatashatru thời Đức Phật tại thế, Shishunaga và đế chế Nanda giàu có với quân đội voi chiến khổng lồ) biến vương quốc Magadha với kinh đô Rajagriha rồi Pataliputra thành bá chủ lưu vực sông Hằng trước thời Alexander Đại đế.',
  'dyn-ind-maurya':
    'Đế chế thống nhất toàn tiểu lục địa Ấn Độ đầu tiên (322–185 TCN) do Chandragupta Maurya cùng quân sư Kautilya (tác giả bộ chính trị luận Arthashastra) sáng lập tại Pataliputra, đạt đỉnh cao nhân văn dưới thời Đại đế Ashoka – người từ bỏ chinh phạt sau trận Kalinga để truyền bá Phật pháp và khắc trụ đá Sư tử Ashoka.',
  'dyn-ind-gupta':
    'Thời đại Hoàng kim cổ điển của văn minh Ấn Độ (319–550 SCN) dưới các Hoàng đế Chandragupta I, Samudragupta và Chandragupta II Vikramaditya: thời kỳ nhà toán học Aryabhata xác lập số 0 và hệ thập phân, đại học Phật giáo Nalanda hưng thịnh, thơ kịch Kalidasa và bích họa hang đá Ajanta.',
  'dyn-ind-chola':
    'Đế chế hàng hải vĩ đại nhất miền Nam Ấn Độ (tộc Tamil, cực thịnh thế kỷ 9–13 tại Thanjavur và Gangaikonda Cholapuram): dưới thời Rajaraja I và Rajendra Chola I, hạm đội Chola làm chủ vịnh Bengal, giao thương tận Srivijaya – nhà Tống và dựng đại đền đá Brihadisvara.',
  'dyn-ind-delhi-sultanate':
    'Chuỗi 5 vương triều Hồi giáo cai trị Bắc Ấn tại Delhi (Mamluk mở đầu với tháp Qutb Minar, Khalji đánh lui quân Mông Cổ, Tughlaq, Sayyid và Lodi, 1206–1526) song hành cùng Đế chế Ấn Độ giáo Vijayanagara huy hoàng ở cao nguyên Deccan miền Nam (1336–1646).',
  'dyn-ind-mughal':
    'Đế chế cận đại lừng lẫy tiểu lục địa Ấn Độ (1526–1857) do Babur (hậu duệ Timur và Thành Cát Tư Hãn) sáng lập sau trận Panipat: đạt cực thịnh dưới thời Akbar Đại đế, Jahangir, Shah Jahan (người xây kiệt tác Taj Mahal và Pháo đài Đỏ Delhi) và Aurangzeb khi chiếm gần 1/4 GDP toàn cầu thế kỷ 17.',
  'dyn-ind-maratha':
    'Liên bang quân sự Ấn Độ giáo quật khởi từ cao nguyên Tây Ghats do Chhatrapati Shivaji Maharaj sáng lập năm 1674 tại pháo đài núi Raigad và được các Thủ tướng thế tập Peshwa tại Pune mở rộng khắp trung tâm Ấn Độ thế kỷ 18, thay thế quyền bá chủ của Mughal trước khi đối đầu Đông Ấn Anh.',
  'dyn-ind-sikh-empire':
    'Đế chế hùng mạnh vùng Ngũ Hà (Punjab) ở Tây Bắc tiểu lục địa (1799–1849) do "Sư tử xứ Punjab" Maharaja Ranjit Singh thống nhất các liên minh Sikh Misls tại kinh đô Lahore, xây dựng lực lượng pháo binh – bộ binh Fauj-i-Khas huấn luyện theo chuẩn châu Âu hiện đại.',
  'dyn-irn-media':
    'Vương quốc Iran cổ đại đầu tiên thống nhất các bộ lạc cao nguyên miền Tây Ba Tư tại kinh đô Ecbatana (Hamadan, 678–550 TCN), dưới thời Cyaxares đã liên minh với Tân Babylon hạ gục thành Nineveh chấm dứt Đế chế Assyria năm 612 TCN.',
  'dyn-irn-achaemenid':
    'Đế quốc liên lục địa Á – Phi – Âu đầu tiên của nhân loại (559–330 TCN) do Cyrus Đại đế sáng lập với Tuyên ngôn nhân quyền Trụ đất nung Cyrus và Darius Đại đế hoàn thiện hệ thống hành tỉnh Satrapy, Hoàng đạo dài 2.700 km cùng cố đô nghi lễ Persepolis tráng lệ.',
  'dyn-irn-parthia-arsacid':
    'Đế chế kỵ cung thiết giáp kéo dài gần 500 năm của Vương tộc Arsaces (247 TCN – 224 SCN, kinh đô Ctesiphon bên sông Tigris): bức tường thép phương Đông chặn đứng sự bành trướng của Cộng hòa & Đế chế La Mã qua đại thắng tiêu diệt quân đoàn Crassus tại Carrhae (53 TCN).',
  'dyn-irn-sasanian':
    'Đế chế Tân Ba Tư hào hùng trước thời Hồi giáo (224–651 SCN) do Ardashir I sáng lập: phục hưng Hỏa giáo (Zoroastrianism), đối trọng ngang ngửa với Đế quốc La Mã – Đông La Mã suốt 4 thế kỷ, đạt đỉnh cao văn hóa – học thuật tại Viện Hàn lâm Gundishapur thời Khosrow I Anushirvan.',
  'dyn-irn-medieval-renaissance':
    'Giai đoạn Phục hưng văn hóa Ba Tư thời Hồi giáo trung đại (819–1501): từ vương triều Samanid ở Bukhara bảo trợ thiên sử thi Shahnameh của Ferdowsi và y học Ibn Sina, vương triều Buyid nắm quyền ở Shiraz – Baghdad đến Đế chế Đại Seljuk của Alp Arslan, Malik-Shah và Tể tướng Nizam al-Mulk.',
  'dyn-irn-safavid':
    'Triều đại đặt nền móng bản sắc quốc gia Iran cận – hiện đại (1501–1736) do Shah Ismail I sáng lập và xác lập Hồi giáo Shia Mười Hai Imam làm quốc giáo; đạt đỉnh cao rực rỡ dưới thời Shah Abbas Đại đế khi kiến tạo kinh đô Isfahan hoa lệ ("Isfahan là một nửa thế giới").',
  'dyn-irn-afsharid':
    'Triều đại quân sự lẫy lừng (1736–1796) gắn liền với "Napoleon của Ba Tư" Nader Shah Afshar: người quét sạch ngoại xâm khỏi Ba Tư, đánh bại Ottoman, viễn chinh tiến vào Delhi thu viên kim cương Koh-i-Noor và Ngai vàng Công từ Đế chế Mughal năm 1739.',
  'dyn-irn-qajar':
    'Vương triều cai trị Ba Tư suốt hơn một thế kỷ biến động địa chính trị "Ván cờ Lớn" giữa Nga và Anh (1789–1925): Agha Mohammad Khan Qajar chọn Tehran làm thủ đô mới của Iran từ năm 1786 và chứng kiến Cuộc Cách mạng Hiến pháp Ba Tư đầu tiên ở châu Á (1905–1911).',
  'dyn-irn-pahlavi':
    'Vương triều quân chủ cuối cùng của Iran (1925–1979) gồm hai cha con Reza Shah (đổi quốc hiệu quốc tế từ Persia sang Iran năm 1935, xây đường sắt xuyên Iran) và Mohammad Reza Pahlavi (công nghiệp hóa dầu mỏ "Cách mạng Trắng") trước Cách mạng Hồi giáo tháng 2/1979.',
  'dyn-egy-old-kingdom':
    'Kỷ nguyên Kim Tự Tháp vĩ đại mở đầu nền văn minh Ai Cập thống nhất Thượng – Hạ Ai Cập từ Vua Narmer/Menes lập đô ở Memphis đến các Vương triều thứ 3–6: thời kỳ Pharaoh Djoser dựng Kim tự tháp bậc thang đá đầu tiên và Pharaoh Khufu xây Đại Kim Tự Tháp Giza kỳ quan cổ đại duy nhất còn tồn tại.',
  'dyn-egy-middle-kingdom':
    'Thời kỳ tái thống nhất và cổ điển văn chương Ai Cập cổ đại (Vương triều thứ 11–12, 2055–1650 TCN) do Mentuhotep II khởi xướng từ Thebes và các Pharaoh Amenemhat – Senusret mở rộng hệ thống thủy lợi ốc đảo Faiyum, chinh phục vùng Hạ Nubia giàu mỏ vàng.',
  'dyn-egy-new-kingdom':
    'Thời đại Đế chế cực thịnh bậc nhất lịch sử Ai Cập cổ đại (Vương triều thứ 18–20, 1550–1069 TCN) với kinh đô Thebes (Luxor – Karnak) và Thung lũng Các Vị Vua: quy tụ Nữ Pharaoh Hatshepsut, "Napoleon cổ đại" Thutmose III, cuộc cải cách độc thần của Akhenaten, kho báu Tutankhamun và đại đế Ramesses II ký hòa ước Kadesh sớm nhất lịch sử.',
  'dyn-egy-late-pharaohs':
    'Giai đoạn Hậu kỳ Ai Cập cổ đại (Vương triều thứ 21–30, 943–343 TCN) chứng kiến sự trỗi dậy của Vương triều thứ 25 các Pharaoh da màu xứ Kush (Piye, Taharqa) và thời kỳ Phục hưng Saite của Vương triều thứ 26 (Psamtik I, Necho II cho đoàn thuyền Phoenicia đi vòng quanh châu Phi).',
  'dyn-egy-ptolemaic':
    'Vương triều Hy Lạp hóa trị vì Ai Cập suốt gần 300 năm (305–30 TCN) do Đại tướng Ptolemaios I Soter của Alexander Đại đế sáng lập tại siêu đô thị Alexandria: nơi quy tụ Hải đăng Pharos, Đại Thư viện Alexandria lừng danh thế giới cổ đại và khép lại với Nữ hoàng Cleopatra VII.',
  'dyn-egy-fatimid':
    'Đế chế Khalip dòng Shia Ismaili hùng mạnh ở Bắc Phi và Địa Trung Hải: năm 969 tướng Jawhar al-Siqilli chinh phục Ai Cập xây dựng thành phố mới Al-Qahirah (Cairo) và sáng lập Đại học – Thánh đường Al-Azhar (970) – một trong những trung tâm học thuật lâu đời nhất thế giới.',
  'dyn-egy-ayyubid':
    'Vương triều Hồi giáo Sunni lừng danh (1171–1250) do Sultan Salah ad-Din (Saladin) người gốc Kurd sáng lập tại Cairo: hợp nhất Ai Cập – Syria, xây dựng Thành cổ Cairo kiên cố và đại thắng quân Thập tự chinh tại Sừng Hattin để thu phục thánh địa Jerusalem năm 1187.',
  'dyn-egy-mamluk':
    'Hồi quốc của tầng lớp chiến binh kỵ binh tinh nhuệ Mamluk đóng đô tại Cairo suốt hơn hai thế kỷ rưỡi (1250–1517): lập chiến công lịch sử chặn đứng làn sóng chinh phạt của đế quốc Mông Cổ tại trận Ain Jalut (1260, dưới quyền Qutuz và Sultan Baybars) và kiểm soát tuyến hương liệu Biển Đỏ.',
  'dyn-tur-3':
    'Thời kỳ quá độ sôi động ở bán đảo Tiểu Á (Anatolia) sau khi Hồi quốc Seljuk xứ Rum tan rã đầu thế kỷ 14: hàng chục tiểu quốc Thổ Beylik (Karaman, Germiyan, Aydin, Osman...) cạnh tranh quyết liệt cùng cuộc nội chiến kế vị ("Đại loạn 1402–1413") sau trận Ankara trước khi Mehmed I tái thống nhất cơ nghiệp Ottoman.',
  'dyn-tur-4':
    'Đế quốc liên lục địa kéo dài 623 năm (1299–1922) do Osman I khởi dựng ở Tây Bắc Anatolia, lên đỉnh cao thế giới khi Sultan Mehmed II Nhà Chinh Phạt hạ thành Constantinople năm 1453 và Suleiman Đại đế mở rộng cương vực bao trùm Đông Nam Âu, Tây Á, Bắc Phi suốt nhiều thế kỷ.',
  'dyn-sau-modern-al-saud':
    'Vương quốc Ả Rập Xê Út hiện đại do Quốc vương lập quốc Abdulaziz Ibn Saud tái chiếm pháo đài Masmak tại Riyadh năm 1902 và thống nhất vùng Najd – Hejaz ngày 23/09/1932; truyền ngôi ngang hàng độc đáo qua các người con trai của Ibn Saud và hiện do Quốc vương Salman cùng Thái tử Mohammed bin Salman lãnh đạo.',
  'dyn-AFG-house-barakzai':
    'Nhánh hoàng gia Vương tộc Barakzai (nhánh Musahiban) cai trị Tiểu vương quốc rồi Vương quốc Afghanistan tại Kabul từ Emir Dost Mohammad Khan thế kỷ 19 qua cuộc cải cách của Vua Amanullah Khan giành độc lập hoàn toàn năm 1919 đến 40 năm hòa bình ổn định của Quốc vương cuối cùng Mohammed Zahir Shah (1933–1973).',
  'dyn-eth-zagwe':
    'Vương triều Cơ Đốc giáo vùng cao nguyên Lasta của Ethiopia trung đại (1137–1270), lưu danh muôn thuở dưới triều Vua Gebre Mesqel Lalibela với kỳ tích đục thẳng xuống nền đá núi lửa đỏ nguyên khối kiến tạo 11 nhà thờ ngầm Lalibela ("Jerusalem Mới của châu Phi").',
  'dyn-eth-solomonic':
    'Hoàng triều lâu bền bậc nhất châu Phi (1270–1974) do Yekuno Amlak phục hưng dựa trên truyền thống Kebra Nagast nối dòng Vua Solomon và Nữ hoàng Sheba: nổi bật với Hoàng đế Menelik II đại thắng quân Ý tại trận Adwa (1896) bảo vệ độc lập châu Phi và Hoàng đế cuối cùng Haile Selassie I.',
  'dyn-mar-alaouite':
    'Hoàng triều Sharifian đương vị của Vương quốc Maroc liên tục từ năm 1666 đến nay (hậu duệ Nhà tiên tri Muhammad định cư tại ốc đảo Tafilalt): nổi bật với Sultan Moulay Ismail kiến thiết đế đô Meknes, Sultan Mohammed III công nhận độc lập Hoa Kỳ đầu tiên trên thế giới (1777) và Vua Mohammed VI đương vị.',
  'dyn-BTN-house-wangchuck':
    'Hoàng tộc Wangchuck thống nhất vương quốc Himalaya Bhutan dưới chế độ quân chủ cha truyền con nối từ ngày 17/12/1907 (Vua Ugyen Wangchuck), nổi tiếng toàn cầu với triết lý chỉ số "Tổng Hạnh phúc Quốc gia" (GNH) và chuyển sang quân chủ lập hiến dân chủ dưới triều Quốc vương Jigme Khesar Namgyel Wangchuck.',
  'dyn-BRN-house-bolkiah':
    'Một trong những hoàng gia Hồi giáo có phả hệ liên tục lâu đời nhất Đông Nam Á (từ thế kỷ 14, cực thịnh dưới triều Sultan Bolkiah thế kỷ 16 cai quản vùng biển Borneo – Sulu) và hiện nay do Quốc vương Hassanal Bolkiah trị vì tại Bandar Seri Begawan từ năm 1967.',
  'dyn-BHR-house-al-khalifa':
    'Gia tộc cầm quyền Al Khalifa định hình nhà nước Bahrain hiện đại từ năm 1783 khi Ahmed al-Fateh tiếp quản quần đảo ngọc trai và thương cảng Vịnh Ba Tư, chuyển từ Tiểu vương quốc lên Vương quốc quân chủ lập hiến năm 2002 dưới triều Quốc vương Hamad bin Isa Al Khalifa.',
  'dyn-KWT-house-al-sabah':
    'Gia tộc cầm quyền Al Sabah lãnh đạo thương cảng hàng hải và nhà nước Kuwait bên bờ Tây Bắc Vịnh Ba Tư liên tục từ khi Sabah I bin Jaber được các thị tộc bầu chọn năm 1752, đưa Kuwait từ trung tâm đóng thuyền buồm dhow truyền thống thành quốc gia năng lượng hiện đại.',
  'dyn-OMN-house-al-bu-said':
    'Vương triều Al Bu Said do Imam Ahmad bin Said sáng lập năm 1744 sau khi đánh đuổi quân xâm lược khỏi Muscat: từng xây dựng đế chế hàng hải Ấn Độ Dương nối Oman với quần đảo hương liệu Zanzibar ở Đông Phi thế kỷ 19 và hiện đại hóa rực rỡ dưới thời Sultan Qaboos và Sultan Haitham.',
  'dyn-QAT-house-al-thani':
    'Gia tộc Al Thani thống nhất các thị tộc bán đảo Qatar từ giữa thế kỷ 19 dưới quyền Sheikh Mohammed bin Thani và người sáng lập nhà nước Qatar hiện đại Sheikh Jassim bin Mohammed Al Thani (1878), phát triển Doha thành trung tâm khí đốt tự nhiên hóa lỏng và ngoại giao toàn cầu.',
  'dyn-SWZ-house-dlamini':
    'Hoàng gia Vương tộc Dlamini lãnh đạo vương quốc Eswatini (Swaziland) ở miền Nam châu Phi từ thời Sobhuza I đầu thế kỷ 19, giành lại độc lập hoàn toàn năm 1968 dưới triều Vua Sobhuza II (trị vì 82 năm – lâu nhất lịch sử ghi nhận) và hiện do Vua Mswati III cùng Thái hậu Ndlovukati đồng cai quản.',
  'dyn-LSO-house-moshoeshoe-seeiso':
    'Hoàng tộc sáng lập và bảo vệ bản sắc Vương quốc núi cao Lesotho do vị vua ngoại giao lỗi lạc Moshoeshoe I tập hợp người Basotho trên pháo đài núi phẳng Thaba Bosiu năm 1822, truyền nối tới Quốc vương lập hiến Letsie III đương vị tại Maseru.',
  'dyn-TUN-house-husainid':
    'Vương triều Husainid cai trị xứ Tunis từ năm 1705 (do Al-Husayn I ibn Ali sáng lập), ban hành Hiến pháp thành văn đầu tiên của thế giới Ả Rập năm 1861 và khép lại chế độ quân chủ dưới triều Quốc vương Muhammad VIII al-Amin năm 1957.',

  // ==================== CHÂU ÂU & BẮC ÂU ====================
  'dyn-gbr-wessex':
    'Vương triều Anglo-Saxon thống nhất nước Anh từ xứ Wessex (kinh đô Winchester): dưới sự lãnh đạo kiệt xuất của Alfred Đại đế – người chặn đứng đại quân Viking Đan Mạch, xây dựng hệ thống pháo đài Burh và hạm đội Anh, rồi các cháu là Æthelstan trở thành vị "Quốc vương toàn cõi Anh" đầu tiên năm 927.',
  'dyn-gbr-danish-jelling':
    'Giai đoạn Vương tộc Jelling của Viking Đan Mạch chinh phục và cai trị nước Anh (1013–1042), đạt đỉnh cao dưới thời Đại đế Cnut (Canute) – vị quân vương xây dựng "Đế chế Biển Bắc" hợp nhất cùng lúc ba vương miện Anh, Đan Mạch và Na Uy.',
  'dyn-gbr-normandy':
    'Vương triều mở ra bước ngoặt toàn diện của nước Anh trung đại sau khi Công tước William Nhà Chinh Phạt đổ bộ thắng trận Hastings ngày 14/10/1066: xây dựng Tháp London, kiểm kê đất đai toàn quốc trong Sách Điền Thổ Domesday Book (1086) và dung hợp văn hóa Pháp-Norman với Anglo-Saxon.',
  'dyn-gbr-plantagenet':
    'Đại vương triều gốc Anjou cai trị nước Anh suốt gần ba thế kỷ (1154–1399): thời kỳ của Đế chế Angevin trải dài từ Scotland đến dãy Pyrenees (Henry II), Vua Sư Tử Tâm Richard I Thập tự chinh, Đại Hiến chương Magna Carta 1215 đặt nền móng pháp quyền (John) và thể chế Nghị viện lưỡng viện thời Edward I – Edward III.',
  'dyn-gbr-lancaster':
    'Nhánh thứ của hoàng gia Plantagenet mang biểu tượng Hoa Hồng Đỏ (1399–1461/1471) do Henry IV lập nên: lừng danh với chiến công thần kỳ của Vua Henry V dùng cung dài đại thắng kỵ sĩ Pháp tại trận Agincourt (1415) trước khi vướng vào Chiến tranh Hoa Hồng dưới triều Henry VI.',
  'dyn-gbr-york':
    'Nhánh hoàng tộc Plantagenet mang biểu tượng Hoa Hồng Trắng đối đầu trực tiếp với Nhà Lancaster trong Chiến tranh Hoa Hồng (1461–1485): gồm Vua Edward IV khôi phục thương mại nước Anh, vị vua thiếu niên Edward V trong Tháp London và Vua Richard III tử trận tại Bosworth Field.',
  'dyn-gbr-stuart':
    'Hoàng tộc gốc Scotland hợp nhất hai vương miện Anh và Scotland từ Vua James I/VI năm 1603: trải qua Nội chiến Anh thời Charles I, thời Phục hoàng khoa học Hoàng gia của Charles II, Cách mạng Vinh quang xác lập Quân chủ lập hiến Nghị viện (1688–1689) và Đạo luật Liên hiệp 1707 lập Vương quốc Đại Anh thời Nữ hoàng Anne.',
  'dyn-gbr-hanover':
    'Vương triều gốc tuyển hầu Đức kế vị ngai vàng Anh theo Đạo luật Kế vị Tin Lành từ năm 1714 (George I – IV, William IV đến kỷ nguyên Nữ hoàng Victoria 1837–1901): thời kỳ hình thành chức vụ Thủ tướng hiện đại, Cách mạng Công nghiệp đầu tiên và Đế quốc Anh mở rộng khắp năm châu.',
  'dyn-gbr-windsor':
    'Hoàng gia đương vị của Vương quốc Liên hiệp Anh và các Vương quốc Thịnh vượng chung (đổi tên từ Saxe-Coburg và Gotha sang Windsor theo Lâu đài Windsor năm 1917 dưới thời Vua George V): đi qua hai cuộc Thế chiến, 70 năm trị vì kỷ lục của Nữ vương Elizabeth II và Quốc vương Charles III đương vị.',
  'dyn-fra-merovingian':
    'Vương triều của các vị "Vua Tóc Dài" tộc Frank thống nhất xứ Gaul hậu La Mã (481–751): Vua Clovis I chịu phép rửa tội Công giáo tại Reims và chọn Lutetia (Paris) làm kinh đô năm 508, đặt viên gạch nền tảng đầu tiên cho quốc gia Pháp trung đại.',
  'dyn-fra-carolingian':
    'Đế triều Tây Âu vĩ đại do Tể tướng Charles Martel (thắng trận Tours 732) khởi nguồn, Pepin Lùn đăng quang năm 751 và đạt cực thịnh dưới thời Hoàng đế Charlemagne (lên ngôi năm 800 tại Rome, định đô Aachen, phục hưng văn hóa Carolingian) trước khi Hiệp ước Verdun 843 phân định hình hài Pháp và Đức.',
  'dyn-fra-direct-capet':
    'Nhánh trực hệ của Vương tộc Capet mở ra từ Hugues Capet năm 987 với 15 đời vua cha truyền con nối không gián đoạn suốt 341 năm tại Paris: dưới thời Philippe II Auguste (thắng trận Bouvines), Thánh Louis IX và Philippe IV Đẹp Trai đã biến vương quyền nhỏ bé vùng Île-de-France thành cường quốc hàng đầu châu Âu.',
  'dyn-fra-valois':
    'Nhánh thứ của đại gia tộc Capet trị vì nước Pháp suốt 261 năm (1328–1589): vượt qua thử thách sinh tử của Chiến tranh Trăm Năm (với bước ngoặt Jeanne d’Arc thời Charles VII), tập quyền hóa dưới thời Louis XI và đưa nghệ thuật Phục Hưng Pháp nở rộ dọc các lâu đài sông Loire thời François I bảo trợ Leonardo da Vinci.',
  'dyn-deu-ottonian':
    'Vương triều xứ Sachsen đặt nền móng cho Vương quốc Đức và khai sinh Đế quốc La Mã Thần thánh (919–1024): Vua Heinrich I Người Bắt Chim củng cố biên cương và Hoàng đế Otto I Đại đế đại phá kỵ binh Magyar tại Lechfeld (955) trước khi đăng quang Hoàng đế năm 962.',
  'dyn-deu-salian':
    'Hoàng triều gốc Franken cai trị Đế quốc La Mã Thần thánh (1024–1125, trung tâm tại vùng sông Rhine với Nhà thờ chính tòa Speyer đồ sộ), gắn liền với cuộc Tranh chấp Quyền tấn phong giáo sĩ lịch sử giữa Hoàng đế Heinrich IV và Giáo hoàng Gregory VII ("Cuộc hành hương Canossa" năm 1077).',
  'dyn-deu-hohenstaufen':
    'Hoàng triều hào hoa bậc nhất trung đại Đức – Ý (1138–1254) mang biệt danh Ghibelline: lừng danh với Hoàng đế "Râu Đỏ" Friedrich I Barbarossa và người cháu bác học đa ngôn ngữ Friedrich II ("Kỳ quan của Thế giới" – Stupor Mundi) trị vì từ triều đình đa văn hóa Palermo.',
  'dyn-deu-luxembourg-habsburg-hre':
    'Giai đoạn hậu trung đại đến cận đại của Đế quốc La Mã Thần thánh (1273–1806): Nhà Luxembourg ban hành Sắc chỉ Vàng 1356 ấn định 7 Tuyển hầu tước từ kinh đô Praha (Karl IV), tiếp nối bởi chuỗi Hoàng đế Nhà Habsburg tại Viên (Maximilian I, Karl V đến Franz II giải thể đế chế trước Napoleon năm 1806).',
  'dyn-aut-babenberg':
    'Vương tộc Phiên hầu tước rồi Công tước đầu tiên kiến tạo lãnh thổ Áo dọc sông Danube suốt 270 năm (976–1246): nâng cấp Áo thành Công quốc độc lập qua sắc lệnh Privilegium Minus (1156) và chuyển kinh đô về thành phố Viên (Vienna) phồn thịnh.',
  'dyn-aut-habsburg-vienna':
    'Một trong những hoàng tộc quyền lực nhất lịch sử châu Âu đặt đại bản doanh tại Cung điện Hofburg – Viên suốt hơn 640 năm (từ Rudolf I thắng trận Marchfeld năm 1278 qua Nữ Đại Công tước cải cách Maria Theresia và Joseph II đến thời hiện đại), xây dựng đế chế đa sắc tộc trung tâm châu Âu.',
  'dyn-ita-roman-kingdom-7kings':
    'Thời kỳ Quân chủ khai sáng thành bang La Mã cổ đại bên bảy ngọn đồi sông Tiber (753–509 TCN) qua 7 vị Quốc vương từ người lập thành Romulus, vị vua lập lễ nghi tôn giáo Numa Pompilius, vua xây tường thành Servius Tullius đến Tarquinius Kiêu Ngạo trước khi lập nền Cộng hòa La Mã.',
  'dyn-ita-rome-julio-claudian':
    'Hoàng triều đầu tiên mở màn Đế quốc La Mã và nền Hòa bình La Mã (Pax Romana, 27 TCN – 68 SCN): từ Hoàng đế khai quốc Augustus ("Ta nhận một thành Rome bằng gạch và để lại một thành Rome bằng cẩm thạch") nối qua Tiberius, Caligula, Claudius chinh phục đảo Anh đến Nero.',
  'dyn-ita-rome-flavian':
    'Hoàng triều tái lập trật tự Đế quốc La Mã sau "Năm Tứ Đế" (69–96 SCN) do danh tướng Vespasian cùng hai con trai Titus và Domitian trị vì: thời kỳ khởi công và khánh thành Đấu trường La Mã Colosseum vĩ đại, dẹp chiến sự Judea và chứng kiến thảm họa núi lửa Vesuvius chôn vùi Pompeii (79 SCN).',
  'dyn-ita-rome-nerva-antonine':
    'Kỷ nguyên cực thịnh của "Năm Hoàng Đế Hiền Minh" tuyển chọn người kế vị theo tài năng qua nhận con nuôi (96–192 SCN): Đế quốc La Mã đạt diện tích lãnh thổ tối đa 5 triệu km² thời Trajan, củng cố trường thành biên giới thời Hadrian và kết tinh triết học Khắc kỷ trong cuốn Suy Tưởng của Hoàng đế Marcus Aurelius.',
  'dyn-ita-rome-severan-late':
    'Các hoàng triều hậu kỳ Đế quốc La Mã từ Nhà Severus (Septimius Severus, Caracalla ban quyền công dân toàn đế chế năm 212), cuộc cải tổ Tứ Đế chế của Diocletian, bước ngoặt Công giáo hóa & dời đô sang Constantinople của Constantine Đại đế đến vị hoàng đế Tây La Mã cuối cùng Romulus Augustulus (476).',
  'dyn-ita-house-of-savoy':
    'Một trong những vương tộc cổ xưa nhất châu Âu khởi nguồn từ năm 1003 tại vùng núi Alps – Piedmont (Sardinia), trở thành hạt nhân công cuộc Thống nhất nước Ý (Risorgimento) năm 1861 dưới triều Vua Vittorio Emanuele II cùng Thủ tướng Cavour – tướng Garibaldi cho tới cuộc trưng cầu dân ý lập Cộng hòa năm 1946.',
  'dyn-esp-umayyad-cordoba':
    'Tiểu vương quốc rồi Đế chế Khalip Hồi giáo Al-Andalus huy hoàng do Hoàng tử lưu vong Abd al-Rahman I của nhà Umayyad lập nên tại Córdoba năm 756: dưới thời Abd al-Rahman III, Córdoba trở thành đô thị nửa triệu dân rực sáng ánh đèn đường, thư viện 400.000 cuốn sách và Đại Thánh đường Mezquita lừng danh châu Âu trung đại.',
  'dyn-esp-nasrid-granada':
    'Vương triều Hồi giáo cuối cùng trụ vững suốt 262 năm ở miền Nam bán đảo Iberia (1230–1492) dưới chân dãy núi tuyết Sierra Nevada, để lại cho nhân loại tuyệt tác kiến trúc Cung điện và vườn nước Alhambra tại Granada trước khi trao chìa khóa thành cho Quân vương Công giáo ngày 02/01/1492.',
  'dyn-esp-reconquista-kings':
    'Các vương triều Cơ Đốc giáo kiên trì tiến hành công cuộc Tái chiếm bán đảo Iberia (Reconquista) từ dãy núi Asturias phía Bắc xuống phía Nam (Vương quốc Asturias, León, Castile và Vương miện Aragon hàng hải Địa Trung Hải), mở bước ngoặt với đại thắng Las Navas de Tolosa (1212) và Fernando III thu phục Córdoba – Sevilla.',
  'dyn-esp-trastamara-catholic':
    'Cuộc hôn nhân lịch sử năm 1469 giữa Nữ vương Isabel I xứ Castile và Quốc vương Fernando II xứ Aragon (Nhà Trastámara) hợp nhất nền tảng Vương quốc Tây Ban Nha: hoàn tất công cuộc Reconquista tại Granada và tài trợ đoàn thuyền Christopher Columbus vượt Đại Tây Dương mở ra Tân Thế Giới năm 1492.',
  'dyn-esp-habsburg':
    'Thời đại Hoàng kim (Siglo de Oro) đưa Tây Ban Nha thành siêu cường toàn cầu "Đế quốc không bao giờ lặn mặt trời" (1516–1700): dưới triều Hoàng đế Carlos I/V và Felipe II (người chọn Madrid làm thủ đô năm 1561 và xây cung điện El Escorial), đế chế kiểm soát từ châu Mỹ, Philippines đến Hà Lan và Nam Ý.',
  'dyn-esp-bourbon':
    'Nhánh Tây Ban Nha của Vương tộc Bourbon đăng quang từ Vua Felipe V năm 1700 (Chiến tranh Kế vị Tây Ban Nha), tiến hành cải cách Khai sáng thời Carlos III và sau giai đoạn chuyển đổi dân chủ năm 1975–1978 của Vua Juan Carlos I tiếp tục trị vì dưới chính thể quân chủ lập hiến với Vua Felipe VI đương vị.',
  'dyn-prt-aviz':
    'Vương triều Hoàng kim mở màn Kỷ nguyên Đại Hàng Hải của nhân loại (1385–1580) do Vua João I sáng lập sau chiến thắng Aljubarrota: dưới sự bảo trợ của Hoàng tử Henrique Nhà Hàng Hải, Vua João II và Manuel I, các hạm đội Vasco da Gama mở đường biển sang Ấn Độ (1498) và Pedro Álvares Cabral đặt chân tới Brazil (1500).',
  'dyn-prt-braganza':
    'Vương triều khôi phục nền độc lập Bồ Đào Nha năm 1640 từ Vua João IV đến năm 1910: cai quản đế quốc hải ngoại trải dài từ Brazil (từng đặt triều đình hoàng gia tại Rio de Janeiro giai đoạn 1808–1821 thời chiến tranh Napoleon) tới Angola, Mozambique, Goa và Macau.',
  'dyn-NLD-house-orange-nassau':
    'Hoàng tộc gắn liền với vận mệnh dân tộc Hà Lan từ người cha lập quốc Willem Trầm Mặc lãnh đạo khởi nghĩa giành độc lập thế kỷ 16 đến Vương quốc Hà Lan chính thức thành lập năm 1815 (Willem I – III, ba đời Nữ vương Wilhelmina, Juliana, Beatrix và Quốc vương Willem-Alexander đương vị).',
  'dyn-BEL-house-saxe-coburg-và-gotha':
    'Hoàng gia Vương quốc Bỉ (từ năm 1920 mang danh xưng Vương gia Bỉ) được Quốc hội lập hiến mời Thân vương Leopold I đăng quang ngày 21/07/1831 ngay sau Cách mạng giành độc lập, đóng vai trò biểu tượng thống nhất hiến định giữa hai cộng đồng ngôn ngữ Bắc – Nam tới Vua Philippe đương vị.',
  'dyn-ROU-house-hohenzollern-sigmaringen':
    'Nhánh Công giáo của Vương tộc Hohenzollern dẫn dắt công cuộc độc lập và hiện đại hóa Vương quốc Romania (1866–1947): Vua Carol I giành độc lập hoàn toàn từ Ottoman năm 1877–1878, Vua Ferdinand I thống nhất Đại Romania năm 1918 và Vua Mihai I lật đổ chế độ thân Phát xít tháng 8/1944.',
  'dyn-MCO-house-grimaldi':
    'Gia tộc quý tộc hàng hải gốc Genoa cai trị Thân vương quốc Monaco bên bờ Địa Trung Hải từ đêm ngày 08/01/1297 khi François Grimaldi cải trang tu sĩ chiếm pháo đài đá Monaco – một trong những triều đại cầm quyền lâu đời nhất châu Âu kéo dài tới Thân vương Albert II hiện nay.',
  'and-coprinces-parage-andorra':
    'Thể chế Đồng Thân vương (Co-Principality) độc nhất vô nhị tại dãy núi Pyrenees hình thành từ Hiệp ước Paréage ngày 08/09/1278, trong đó chủ quyền Andorra được chia sẻ đồng thời giữa Giám mục xứ Urgell (Tây Ban Nha) và Nguyên thủ nước Pháp (từ Bá tước xứ Foix → Vua Pháp → Tổng thống Pháp).',

  // ==================== BA VƯƠNG QUỐC BẮC ÂU (THỤY ĐIỂN, NA UY, ĐAN MẠCH) ====================
  'dyn-SWE-house-munsö':
    'Vương triều Viking đầu tiên được lịch sử xác thực thống nhất vùng Svealand và Götaland của Thụy Điển quanh cố đô cổ Uppsala – Sigtuna (970–1060): từ Vua Chiến thắng Eric đến Vua Olof Skötkonung – vị vua Thụy Điển đầu tiên chịu phép rửa tội Cơ Đốc giáo và đúc tiền bạc mang tên mình.',
  'dyn-SWE-house-stenkil':
    'Vương triều vùng Tây Götaland kế tục Nhà Munsö (1060–1125), củng cố quá trình Cơ Đốc giáo hóa hòa bình tại Thụy Điển và khép lại dần các đền tế cổ Bắc Âu tại Gamla Uppsala.',
  'dyn-SWE-house-sverker':
    'Gia tộc quý tộc vùng Östergötland thay phiên tranh đoạt và nắm giữ ngai vàng Thụy Điển với Nhà Eric suốt gần một thế kỷ trung đại (1130–1222), sáng lập các đan viện Xitô đầu tiên như Alvastra và thiết lập Tổng giáo phận riêng của Thụy Điển tại Uppsala (1164).',
  'dyn-SWE-house-eric':
    'Vương tộc xuất phát từ Thánh vương Erik IX Jedvardsson – vị thánh bảo hộ trong truyền thống trung đại Thụy Điển (1156–1250), mở rộng ảnh hưởng sang Phần Lan và đặt nền móng cho sự chuyển tiếp quyền lực sang dòng bá tước quyền thần Birger Jarl.',
  'dyn-SWE-house-bjälbo-folkung-':
    'Đại vương triều trung đại định hình nhà nước Thụy Điển thống nhất (Nhà Bjälbo / Folkung, 1250–1364) do Nhiếp chính Birger Jarl sáng lập: xây dựng thủ đô Stockholm bên cửa biển Baltic, ban hành các đạo luật bảo vệ phụ nữ & an ninh hộ gia, và ban Bộ luật Quốc gia chung toàn cõi thời Vua Magnus IV Eriksson.',
  'dyn-SWE-house-vasa':
    'Vương triều huy hoàng đưa Thụy Điển thoát khỏi Liên minh Kalmar năm 1523 dưới tay Quốc phụ Gustav I Vasa, tiến hành Cải cách Kháng Cách và vươn lên thành Đại Cường Quốc quân sự Bắc Âu ("Đế quốc Thụy Điển") dưới triều "Sư tử Phương Bắc" Gustav II Adolf và Nữ vương học giả Kristina.',
  'dyn-SWE-house-palatinate-zweibrücken':
    'Nhánh Wittelsbach kế vị Nữ vương Kristina đánh dấu đỉnh cao lãnh thổ và quân sự của Đế chế Thụy Điển quanh biển Baltic (1654–1720): Vua Karl X Gustav thực hiện cuộc hành quân băng qua eo biển đóng băng đánh bại Đan Mạch và Vua chiến binh trẻ tuổi Karl XII tung hoành khắp Đại chiến Bắc Âu.',
  'dyn-SWE-house-holstein-gottorp':
    'Thời đại Khai sáng văn hóa – nghệ thuật của Thụy Điển (1751–1818): đặc biệt dưới thời Vua Gustav III sáng lập Viện Hàn lâm Thụy Điển năm 1786 (cơ quan trao Giải Nobel Văn học ngày nay) và Nhà hát Hoàng gia tại Stockholm.',
  'dyn-SWE-house-bernadotte':
    'Hoàng gia đương vị của Thụy Điển khởi nguồn năm 1818 khi Quốc hội Thụy Điển bầu Thống chế Pháp Jean-Baptiste Bernadotte lên ngôi (Vua Karl XIV Johan): mở ra hơn hai thế kỷ hòa bình liên tục, trung lập thịnh vượng và chế độ quân chủ lập hiến hiện đại dưới triều Vua Carl XVI Gustaf.',
  'dyn-NOR-house-fairhair':
    'Vương triều Tóc Đẹp khai sinh Vương quốc Na Uy thống nhất sau đại chiến vịnh Hafrsfjord (~872) của Vua Harald I Fairhair, tiếp nối bởi các vị vua Viking lừng lẫy thời kỳ khám phá Bắc Đại Tây Dương như Olaf Tryggvason và Thánh vương Olaf II Haraldsson tại cố đô Nidaros (Trondheim).',
  'dyn-NOR-house-hardrada':
    'Triều đại của "Vị vua Viking cuối cùng" Harald III Hardrada (người sáng lập thành phố Oslo khoảng năm 1048 và tử trận tại Stamford Bridge nước Anh năm 1066) cùng các hậu duệ như Vua thập tự chinh Sigurd I Jorsalfar dẫn 60 thuyền rồng tới tận Jerusalem (1107–1110).',
  'dyn-NOR-house-sverre':
    'Thời đại Hoàng kim trung đại của Vương quốc Na Uy (1184–1319) do Vua Sverre Sigurdsson thắng nội chiến thiết lập tại Bergen: đạt cực thịnh dưới thời Håkon IV Già khi quyền lực Na Uy vươn khắp Bắc Đại Tây Dương bao trùm Iceland, Greenland, quần đảo Faroe, Shetland và Orkney, cùng Bộ luật Quốc gia thống nhất năm 1274 của Magnus VI Nhà Lập Pháp.',
  'dyn-NOR-house-glücksburg':
    'Hoàng gia Na Uy độc lập hiện đại từ cuộc trưng cầu dân ý năm 1905 bầu Hoàng tử Đan Mạch Carl lên ngôi lấy hiệu Haakon VII: trở thành biểu tượng kháng chiến chống phát xít kiên cường cùng Vua Olav V trong Thế chiến II và hiện do Quốc vương Harald V trị vì tại Oslo.',
  'dyn-DNK-house-knýtlinga':
    'Vương triều Jelling khai sáng Vương quốc Đan Mạch lịch sử từ Vua Gorm Già và con trai Harald Răng Xanh (Harald Bluetooth – người dựng bia cổ ngữ Runes Jelling khắc dòng chữ thống nhất & Cơ Đốc giáo hóa Đan Mạch, nguồn cảm hứng đặt tên công nghệ không dây Bluetooth!) tới Đế chế Biển Bắc của Sweyn Forkbeard và Cnut Đại đế.',
  'dyn-DNK-house-estridsen':
    'Vương triều trị vì Đan Mạch suốt 365 năm (1047–1412) từ cháu ngoại Cnut Đại đế là Vua Sweyn II Estridsen: trải qua thời cường thịnh Baltic của Valdemar Đại đế – Giám mục Absalon (người xây pháo đài mở đầu thủ đô Copenhagen năm 1167) và đạt đỉnh cao khi Nữ vương Margrete I hợp nhất cả Đan Mạch, Na Uy, Thụy Điển trong Liên minh Kalmar (1397).',
  'dyn-DNK-house-oldenburg':
    'Đại vương triều Bắc Âu cai trị Đan Mạch – Na Uy suốt hơn 4 thế kỷ (1448–1863) từ Vua Christian I: tiến hành Cải cách Luther (Christian III), kiến thiết hàng loạt cung điện Phục Hưng Copenhagen dưới 60 năm trị vì của Christian IV và chuyển sang Hiến pháp dân chủ tự do năm 1849 thời Frederik VII.',
  'dyn-DNK-house-glücksburg':
    'Nhánh đương vị của Vương tộc Oldenburg đăng quang tại Đan Mạch từ năm 1863 với Vua Christian IX ("Nhạc phụ của Châu Âu" – tổ phụ kết nối hoàng gia Anh, Nga, Hy Lạp, Na Uy), tiếp nối qua 52 năm trị vì được kính mến của Nữ vương Margrethe II và Vua Frederik X đăng quang tháng 01/2024.',

  // ==================== MÔNG CỔ & CHÂU ĐẠI DƯƠNG ====================
  'dyn-mng-2':
    'Đế quốc lục địa liền mạch lớn nhất lịch sử loài người (24 triệu km²) do Thành Cát Tư Hãn Thiết Mộc Chân thống nhất thảo nguyên năm 1206 tại đại hội Kurultai bên sông Onon và các Đại Hãn Đà Lôi, Oa Khoát Đài, Quý Do, Mông Kha mở rộng từ Thái Bình Dương tới trung tâm châu Âu dưới nền Hòa bình Mông Cổ (Pax Mongolica).',
  'dyn-mng-3':
    'Thời kỳ hậu đế chế thống nhất khi thế giới Mông Cổ phân thành Tứ Đại Hãn Quốc (Kim Trướng, Sát Hợp Đài, Y Nhi, Đại Nguyên) và các thế hệ Khả hãn Bắc Nguyên – Đông Mông Cổ (Dayan Khan tái thống nhất sáu vạn bộ lạc Khalkha, Altan Khan truyền bá Phật giáo Tây Tạng và Hãn quốc Dzungar Oirat).',
  'dyn-TON-house-tupou':
    'Vương quốc quân chủ bản địa duy nhất tại Thái Bình Dương chưa từng đánh mất chủ quyền vào tay thực dân: do Vua George Tupou I thống nhất quần đảo Tonga năm 1845, ban hành Hiến pháp 1875 và truyền nối qua Nữ vương Salote Tupou III đến Quốc vương Tupou VI đương vị tại Nukuʻalofa.',
  'dyn-WSM-house-malietoa':
    'Một trong tứ đại tước hiệu Hoàng tộc tối cao (Tama-a-Aiga) cổ truyền của quần đảo Samoa ở Nam Thái Bình Dương; khi Tây Samoa giành độc lập năm 1962 (quốc gia Polynesia đầu tiên độc lập thế kỷ 20), Quốc vương Malietoa Tanumafili II giữ cương vị Nguyên thủ quốc gia trọn đời suốt 45 năm (1962–2007).',
  'dyn-TWN-house-họ-viên-nhữ-nam':
    'Nỗ lực phục bích đế chế ngắn ngủi kéo dài đúng 83 ngày (12/1915 – 03/1916) của Đại tổng thống Bắc Dương Viên Thế Khải khi tự xưng Hoàng đế Hồng Hiến tại Bắc Kinh, lập tức vấp phải Chiến tranh Hộ Quốc của Thái Ngạc – Lương Khải Siêu khiến phải tuyên bố hủy bỏ đế chế.',
};

/**
 * Chuẩn hóa chuỗi niên đại cho các nhánh hoàng tộc ghép từ nhiều mốc thời gian:
 * tránh lặp "Từ 2022 – Từ 2022" hoặc giữ đuôi "Từ 2013 (Đương nhiệm / Cuối kỳ)".
 */
export function normalizeDynastyPeriodString(
  treeId: string,
  rawPeriod: string
): string {
  if (DYNASTY_PERIOD_DISPLAY_OVERRIDES[treeId]) {
    return DYNASTY_PERIOD_DISPLAY_OVERRIDES[treeId];
  }
  let p = rawPeriod.trim();
  // Replace "Từ YYYY (Đương nhiệm / Cuối kỳ) – Từ YYYY (Đương nhiệm / Cuối kỳ)" -> "Từ YYYY – 12/2026 (Đương vị)"
  const dupModern = p.match(
    /^Từ\s+(\d{4})\s*\(Đương nhiệm[^)]*\)\s*[–-]\s*Từ\s+\1\s*\(Đương nhiệm[^)]*\)$/i
  );
  if (dupModern) {
    return `${dupModern[1]} – 12/2026 (Đương vị)`;
  }
  // Replace "<start> – Từ YYYY (Đương nhiệm / Cuối kỳ)" -> "<start> – 12/2026 (Đương vị)"
  p = p.replace(
    /[–-]\s*Từ\s+\d{4}\s*\(Đương nhiệm\s*\/\s*Cuối kỳ\)$/i,
    '– 12/2026 (Đương vị)'
  );
  // Replace "<start> – lên ngôi DD/MM/YYYY" -> "<start> – 12/2026 (Đương vị)"
  p = p.replace(/[–-]\s*lên ngôi\s+\d{2}\/\d{2}\/\d{4}$/i, '– 12/2026 (Đương vị)');
  // Replace "A – A" exact duplicate halves
  const parts = p.split(/\s+[–-]\s+/);
  if (parts.length === 2 && parts[0].trim() === parts[1].trim()) {
    return parts[0].trim();
  }
  return p;
}

/**
 * Sinh mô tả lịch sử chuyên biệt cho riêng từng Vương triều / Hoàng tộc (100% không bao giờ xuất chuỗi A → B → C).
 */
export function resolveSpecificDynastyOverview(params: {
  treeId: string;
  countryIso: string;
  countryName: string;
  title: string;
  shortTitle: string;
  periodDisplay: string;
  capitalDisplay: string;
  candidateOverview: string;
  countryFeudalChain: string;
  nodes: GenealogyNodeRecord[];
  isSharedMilestoneText?: boolean;
}): string {
  const {
    treeId,
    countryIso,
    countryName,
    shortTitle,
    periodDisplay,
    capitalDisplay,
    candidateOverview,
    countryFeudalChain,
    nodes,
    isSharedMilestoneText = false,
  } = params;

  // 1. Ưu tiên mô tả biên soạn chuyên sâu cho riêng vương triều đó
  if (DYNASTY_HISTORICAL_OVERVIEW_OVERRIDES[treeId]) {
    return DYNASTY_HISTORICAL_OVERVIEW_OVERRIDES[treeId];
  }

  // 2. Nếu candidateOverview là mô tả riêng thật sự (không chứa mũi tên chuỗi triều đại "→", không trùng feudalDynastiesSummary, không dùng chung giữa nhiều triều đại)
  const cand = (candidateOverview || '').trim();
  const isArrowChain =
    cand.includes('→') ||
    cand === (countryFeudalChain || '').trim() ||
    /^31 vương triều pharaoh/i.test(cand);

  if (cand.length >= 45 && !isArrowChain && !isSharedMilestoneText) {
    return cand;
  }

  // 3. Các Vương quốc Thịnh vượng chung (Commonwealth Realms) & lãnh thổ hải ngoại dưới Vương tộc Windsor / Hanover / Saxe-Coburg
  if (
    /house-windsor/i.test(treeId) &&
    countryIso !== 'GBR'
  ) {
    const firstNode = nodes[0];
    const lastNode = nodes[nodes.length - 1];
    const spanNames =
      nodes.length > 1 && firstNode && lastNode
        ? `từ ${firstNode.name} đến ${lastNode.name}`
        : firstNode
        ? `dưới triều ${firstNode.name}`
        : '';
    return `Chính thể quân chủ lập hiến thuộc Khối Thịnh vượng chung tại ${countryName} (${periodDisplay}), trong đó Quốc vương Vương tộc Windsor ${spanNames} giữ cương vị Nguyên thủ quốc gia biểu tượng theo hiến định và được đại diện tại ${capitalDisplay} thông qua Toàn quyền / Thống đốc.`;
  }

  // 4. Tổng hợp học thuật chuyên biệt trực tiếp từ dữ liệu hoàng đế / quốc vương, kinh đô & chiến công của đúng triều đại đó
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const notableHighlights = nodes
    .map((n) => {
      const deed = (n.highlights || '').trim();
      return deed ? `${n.name} (${deed.replace(/\.$/, '')})` : '';
    })
    .filter(Boolean)
    .slice(0, 2);

  if (nodes.length === 1 && first) {
    const deedText = (
      first.highlights || 'nắm giữ vương quyền trong giai đoạn bản lề'
    ).replace(/\.$/, '');
    const roleLabel = first.throneOrder || first.personalOrTempleName || first.reignOrRolePeriod;
    return `${shortTitle} trong lịch sử quân chủ ${countryName} (niên đại ${periodDisplay}, trung tâm tại ${capitalDisplay}), gắn liền với triều đại của ${first.name} (${roleLabel}): ${deedText}.`;
  }

  const rulerSpan =
    first && last
      ? `khởi đầu từ ${first.name} (${first.reignOrRolePeriod}) và truyền nối qua ${nodes.length} đời quân chủ đến ${last.name} (${last.reignOrRolePeriod})`
      : `truyền nối qua ${nodes.length} đời quân chủ`;

  const highlightClause =
    notableHighlights.length > 0
      ? ` Dấu ấn tiêu biểu gồm: ${notableHighlights.join('; ')}.`
      : '';

  return `${shortTitle} của ${countryName} trị vì trong giai đoạn ${periodDisplay} với kinh đô / trung tâm quyền lực đặt tại ${capitalDisplay}, ${rulerSpan}.${highlightClause}`;
}

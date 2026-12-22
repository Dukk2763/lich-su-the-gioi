import { WarRecord } from '../../types/history';

export const MODERN_WARS_19C_20C: WarRecord[] = [
  {
    "id": "napoleonic-wars",
    "name": "Các Cuộc Chiến Tranh Napoleon",
    "englishName": "Napoleonic Wars (Coalitions III – VII)",
    "eraId": "industrial-19c",
    "scale": "world",
    "region": "Toàn Châu Âu, Đại Tây Dương, Địa Trung Hải, Ai Cập – Nga",
    "startYear": 1803,
    "endYear": 1815,
    "dateDisplay": "18/05/1803 – 20/11/1815 (tiếp nối Chiến tranh Cách mạng Pháp từ 1792)",
    "durationDisplay": "12 năm 6 tháng (23 năm nếu tính từ 1792)",
    "durationDays": 4569,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế chế Pháp Đệ Nhất & Các quốc gia vệ tinh (Liên bang sông Rhine, Vương quốc Ý, Công quốc Warsaw...)",
        "badge": "Đế chế Pháp (Napoleon)",
        "commanders": [
          "Hoàng đế Napoleon I Bonaparte",
          "Thống chế Michel Ney",
          "Louis-Nicolas Davout",
          "Jean Lannes",
          "Joachim Murat",
          "Thống chế Pháp André Masséna (\"Đứa Con Cưng Của Chiến Thắng\")",
          "Thống chế Tham mưu trưởng Berthier, Thống chế Soult, Thống chế Suchet & Bernadotte",
          "Thống chế Ba Lan Thân vương Józef Poniatowski & Phó vương Ý Eugène de Beauharnais",
          "Đô đốc Pháp Pierre-Charles Villeneuve & Đô đốc Tây Ban Nha Federico Gravina (Trafalgar)"
        ],
        "troopStrength": "Huy động tổng cộng ~2.800.000 quân Pháp + >1.000.000 quân chư hầu (riêng đạo quân Grande Armée xâm lược Nga năm 1812 đạt đỉnh 685.000 quân!)",
        "casualties": "~1.000.000 – 1.400.000 quân nhân Pháp & đồng minh tử trận vì chiến đấu, giá rét nước Nga và dịch bệnh (riêng chiến dịch Nga 1812 mất ~500.000 quân!)",
        "equipmentLosses": "Hạm đội Pháp - Tây Ban Nha bị đánh quỵ tại Trafalgar (1805); mất >1.000 khẩu đại bác và 200.000 ngựa chiến tại Nga năm 1812"
      },
      "sideB": {
        "name": "Liên minh Châu Âu lần thứ 3 đến thứ 7: Vương quốc Anh, Đế quốc Nga, Áo, Phổ, Tây Ban Nha, Bồ Đào Nha, Thụy Điển",
        "badge": "Liên minh Châu Âu (Anh – Nga – Phổ – Áo)",
        "commanders": [
          "Công tước xứ Wellington (Arthur Wellesley)",
          "Đô đốc Horatio Nelson (tử trận tại Trafalgar)",
          "Nguyên soái Mikhail Kutuzov (Nga)",
          "Thống chế Gebhard von Blücher (Phổ)",
          "Đại công tước Charles (Áo)",
          "Sa hoàng Nga Alexander I, Nguyên soái Barclay de Tolly & Đại tướng Pyotr Bagration",
          "Thống chế Áo Schwarzenberg (Tổng tư lệnh Đại chiến Leipzig 1813), Hoàng đế Francis I & Metternich",
          "Thủ tướng Chiến thời Anh William Pitt Trẻ, Vua George III & Ngoại trưởng Tử tước Castlereagh",
          "Quốc vương Phổ Frederick William III & Hai Nhà Cải cách Bộ Tham mưu Scharnhorst – Gneisenau"
        ],
        "troopStrength": "Tổng quân số huy động qua 5 Liên minh >4.500.000 – 5.500.000 quân nhân & du kích Tây Ban Nha",
        "casualties": "~1.800.000 – 2.500.000 quân nhân Liên minh tử trận và thiệt mạng vì dịch bệnh",
        "equipmentLosses": "Chi phí tài chính khổng lồ: Anh quốc chi hơn 830 triệu bảng vàng viện trợ vũ khí cho toàn bộ Liên minh chống Pháp"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">8.500.000 lượt quân nhân trên bộ và trên biển",
      "troopsNumeric": 8500000,
      "totalDeathsEstimate": "3.500.000 – 6.000.000 người (gồm quân nhân và thường dân châu Âu)",
      "deathsNumeric": 5000000,
      "civilianToll": "Khoảng 1.000.000 – 2.500.000 thường dân thiệt mạng, đặc biệt khốc liệt tại Chiến tranh Bán đảo Tây Ban Nha - Bồ Đào Nha (nơi khai sinh thuật ngữ \"Guerrilla\" - chiến tranh du kích) và chiến dịch đốt cháy Moscow 1812",
      "materialAndEconomicCost": "Làm biến đổi hoàn toàn cấu trúc nhà nước châu Âu: giải thể Đế quốc La Mã Thần thánh nghìn năm tuổi (1806) và truyền bá Bộ luật Dân sự Napoleon",
      "dailyDeathRateEstimate": "Trận Borodino (07/09/1812): ~75.000 thương vong chỉ trong 12 giờ đồng hồ!"
    },
    "weaponsAndTactics": [
      "Hệ thống Quân đoàn độc lập (Corps d'Armée): Mỗi quân đoàn 20.000–30.000 quân có đủ bộ binh, kỵ binh, pháo binh riêng, hành quân phân tán trên các trục đường song song rồi hội tụ sấm sét vào một điểm quyết chiến (\"March divided, fight united\")",
      "Tập trung đại pháo binh quy mô lớn (Grand Battery hơn 100 khẩu pháo 12-pounder bắn xé toạc trung tâm địch) kết hợp nghĩa vụ quân sự toàn dân (Levée en masse)"
    ],
    "causes": "Sự đối đầu không khoan nhượng giữa nước Pháp hậu Cách mạng dưới tham vọng bá chủ lục địa của Hoàng đế Napoleon I với ưu thế hải quyền - tài chính của Anh quốc và các vương triều quân chủ chuyên chế châu Âu.",
    "phases": [
      {
        "phaseTitle": "Trafalgar trên biển & Đỉnh cao Austerlitz – Jena trên bộ (1805 – 1809)",
        "period": "1805 – 1809",
        "description": "Ngày 21/10/1805 Đô đốc Nelson hủy diệt hạm đội Pháp - Tây Ban Nha ở mũi Trafalgar bảo đảm quyền làm chủ đại dương cho Anh. Chỉ 6 tuần sau (02/12/1805), Napoleon đạt kiệt tác chiến thuật đời mình tại Trận Tam Hoàng Austerlitz đánh gục liên quân Nga - Áo, tiếp đó nghiền nát quân đội Phổ trong 19 ngày tại Jena-Auerstedt (1806)."
      },
      {
        "phaseTitle": "Sa lầy ở Tây Ban Nha & Thảm họa Mùa đông Nước Nga (1808 – 1812)",
        "period": "1808 – 1812",
        "description": "Trong khi 300.000 quân Pháp chảy máu ở Tây Ban Nha trước chiến tranh du kích và quân Anh của Wellington, tháng 6/1812 Napoleon dẫn 685.000 quân vượt sông Neman đánh Nga. Chiến lược tiêu thổ của Kutuzov, trận Borodino đẫm máu, Moscow bốc cháy và cái lạnh -35°C khiến chưa đầy 50.000 lính Grande Armée lành lặn lê bước trở về!"
      },
      {
        "phaseTitle": "Trận Các Dân Tộc Leipzig, Đảo Elba & Hồi kết Waterloo (1813 – 1815)",
        "period": "1813 – 1815",
        "description": "Liên minh thứ 6 đánh bại Napoleon ở trận Leipzig lớn nhất châu Âu trước Thế chiến I (>560.000 quân tham chiến, 10/1813) buộc ông thoái vị ra đảo Elba (1814). Trốn về phục vị \"Triều đại Một Trăm Ngày\", Napoleon chịu thất bại cuối cùng trước Wellington và Blücher tại Waterloo (18/06/1815) và bị đày ra đảo Saint Helena."
      }
    ],
    "outcome": "Chiến thắng của Liên minh thứ 7; Hội nghị Viên (1815) thiết lập hệ thống cân bằng quyền lực châu Âu (Concert of Europe) duy trì hòa bình tương đối giữa các đại cường suốt gần một thế kỷ.",
    "historicalImpact": "Gieo mầm tư tưởng tự do, bình đẳng trước pháp luật (Bộ luật Napoleon) và đánh thức chủ nghĩa dân tộc dẫn tới sự thống nhất Đức và Ý; đồng thời sự suy yếu của Tây Ban Nha & Bồ Đào Nha đã mở đường cho toàn bộ Mỹ Latinh giành độc lập (1810–1825).",
    "keyBattles": [
      {
        "name": "Hải chiến Mũi Trafalgar (Tây Ban Nha)",
        "date": "21/10/1805",
        "lat": 36.183,
        "lng": -6.033,
        "combatants": "27 thiết hạm buồm Anh (Nelson) vs 33 thiết hạm Pháp – Tây Ban Nha",
        "casualties": "Anh mất 0 tàu (458 tử trận, gồm Đô đốc Nelson) vs Liên quân mất 22 tàu & 4.395 tử trận!",
        "summary": "Bảo đảm ngôi vị bá chủ đại dương thế giới của Hải quân Hoàng gia Anh suốt hơn 100 năm."
      },
      {
        "name": "Trận Austerlitz (\"Trận Tam Hoàng\", Cộng hòa Séc)",
        "date": "02/12/1805",
        "lat": 49.128,
        "lng": 16.762,
        "combatants": "72.000 quân Pháp (Napoleon) vs 85.000 liên quân Nga – Áo",
        "casualties": "~8.800 thương vong Pháp vs ~36.000 thương vong & tù binh Nga – Áo",
        "summary": "Đòn nhử địch bỏ trống cao điểm Pratzen hoàn hảo nhất sự nghiệp Napoleon."
      },
      {
        "name": "Trận Borodino (Cửa ngõ Moscow, Nga)",
        "date": "07/09/1812",
        "lat": 55.526,
        "lng": 35.821,
        "combatants": "130.000 quân Pháp vs 120.000 quân Nga (Kutuzov)",
        "casualties": "~30.000–35.000 thương vong Pháp vs ~40.000–45.000 thương vong Nga trong 1 ngày",
        "summary": "Ngày giao tranh đơn lẻ đẫm máu nhất toàn bộ các cuộc chiến tranh Napoleon."
      },
      {
        "name": "Trận Waterloo (Bỉ)",
        "date": "18/06/1815",
        "lat": 50.68,
        "lng": 4.412,
        "combatants": "73.000 quân Pháp vs 68.000 quân Anh-Đồng minh (Wellington) + 50.000 quân Phổ (Blücher)",
        "casualties": "~41.000 thương vong & bị bắt phía Pháp vs ~24.000 thương vong Liên minh",
        "summary": "Khép lại vĩnh viễn thời đại Hoàng đế Napoleon Bonaparte."
      }
    ],
    "mapConfig": {
      "center": [
        49.5,
        14
      ],
      "zoom": 4,
      "theaters": [
        {
          "name": "Đế chế Pháp & Không gian Kiểm soát Trung – Tây Âu",
          "lat": 48.85,
          "lng": 2.35,
          "radiusKm": 420,
          "side": "A",
          "description": "Trung tâm huy động Grande Armée và Hệ thống Phong tỏa Lục địa."
        },
        {
          "name": "Hải quyền Anh Quốc & Mặt trận Bán đảo Iberia",
          "lat": 51.5,
          "lng": -0.12,
          "radiusKm": 320,
          "side": "B",
          "description": "Pháo đài tài chính - hải quân bất khả xâm phạm của phe Liên minh."
        },
        {
          "name": "Chiến trường Chiều sâu Nước Nga (Smolensk – Borodino – Moscow)",
          "lat": 55.75,
          "lng": 37.61,
          "radiusKm": 450,
          "side": "B",
          "description": "Nơi chôn vùi hơn 500.000 binh sĩ Grande Armée mùa đông năm 1812."
        }
      ],
      "movements": [
        {
          "label": "1805: Grande Armée thần tốc từ bờ biển Boulogne xuyên Đức đại thắng ở Austerlitz",
          "from": [
            50.72,
            1.61
          ],
          "to": [
            49.128,
            16.762
          ],
          "side": "A",
          "year": "1805"
        },
        {
          "label": "1812: 685.000 quân Napoleon vượt sông Neman tiến sâu tới Moscow rồi thảm bại rút lui",
          "from": [
            54.9,
            23.9
          ],
          "to": [
            55.75,
            37.61
          ],
          "side": "A",
          "year": "1812"
        },
        {
          "label": "1813–1815: Liên quân Nga-Phổ-Áo-Anh phản công qua Leipzig tiến vào Paris & Waterloo",
          "from": [
            51.34,
            12.37
          ],
          "to": [
            50.68,
            4.412
          ],
          "side": "B",
          "year": "1813–1815"
        }
      ]
    }
  },
  {
    "id": "first-opium-war",
    "name": "Chiến Tranh Nha Phiến Lần Thứ Nhất (Anh vs Nhà Thanh)",
    "englishName": "First Opium War",
    "eraId": "industrial-19c",
    "scale": "regional",
    "region": "Đông Á (Duyên hải Đông Nam Trung Quốc & Hạ lưu Trường Giang)",
    "startYear": 1839,
    "endYear": 1842,
    "dateDisplay": "04/09/1839 – 29/08/1842",
    "durationDisplay": "2 năm 11 tháng",
    "durationDays": 1090,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Anh & Công ty Đông Ấn Anh (EIC)",
        "badge": "Đế quốc Anh",
        "commanders": [
          "Phó Đô đốc William Parker",
          "Thiếu tướng Hugh Gough",
          "Charles Elliot",
          "Henry Pottinger",
          "Nữ hoàng Victoria, Ngoại trưởng Tử tước Palmerston & Thủ tướng Melbourne – Robert Peel",
          "Đô đốc George Elliot, Thiếu tướng Hải quân Gordon Bremer & Hạm trưởng Tàu Sắt Hơi Nước Nemesis"
        ],
        "troopStrength": "Tối đa chỉ ~19.000 quân viễn chinh Anh - Ấn, 37 chiến hạm Hải quân Hoàng gia & tàu pháo hơi nước vỏ sắt **HEICS Nemesis**",
        "casualties": "Chênh lệch không tưởng: chỉ **69 binh sĩ tử trận trong chiến đấu** (451 bị thương; ~400+ chết vì sốt rét/kiết lỵ)",
        "equipmentLosses": "Không mất một chiến hạm chủ lực nào trong giao tranh"
      },
      "sideB": {
        "name": "Đại Thanh (Thời Đạo Quang)",
        "badge": "Đại Thanh",
        "commanders": [
          "Khâm sai Lâm Tắc Từ",
          "Quan Thiên Bồi (tử trận tại Hổ Môn)",
          "Dịch Kinh",
          "Kỳ Anh",
          "Hoàng đế Đạo Quang, Đại học sĩ Kỳ Sơn (Qishan) & Tĩnh Nghịch Tướng quân Dịch Sơn",
          "Giang Nam Đề đốc Trần Hóa Thành & \"Định Hải Tam Tổng Binh\" Cát Vân Phi – Vương Tích Bằng – Trịnh Quốc Hồng"
        ],
        "troopStrength": "~200.000 – 220.000 quân Bát Kỳ và Lục Doanh được điều động dọc bờ biển từ Quảng Đông tới Giang Tô",
        "casualties": "~18.000 – 20.000 binh sĩ tử trận và bị thương",
        "equipmentLosses": "Hàng trăm thuyền mành chiến đấu gỗ và pháo đài bờ biển Hổ Môn, Định Hải, Ngô Tùng bị bắn nát; cắt nhượng đảo Hồng Kông và bồi thường 21 triệu bạc nén"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~240.000 quân hai phía (tỷ lệ quân số 1 Anh : 11 Thanh nhưng hỏa lực công nghiệp áp đảo hoàn toàn)",
      "troopsNumeric": 240000,
      "totalDeathsEstimate": "~20.000 – 25.000 người",
      "deathsNumeric": 22000,
      "civilianToll": "Các đô thị cảng Định Hải, Ninh Ba, Trấn Giang chịu thương vong pháo kích và hỗn loạn kinh tế nghiêm trọng",
      "materialAndEconomicCost": "Mở đầu Hiệp ước bất bình đẳng Nam Kinh (29/08/1842): mở 5 thương cảng, cắt nhượng Hồng Kông và hợp pháp hóa trên thực tế dòng chảy thuốc phiện làm cạn kiệt bạc trắng nhà Thanh",
      "dailyDeathRateEstimate": "Trận Trấn Giang (21/07/1842): hàng nghìn binh sĩ và gia quyến Bát Kỳ tử tiết trong 1 ngày"
    },
    "weaponsAndTactics": [
      "Tàu chiến hơi nước đáy bằng vỏ sắt đầu tiên trên chiến trường châu Á **HEICS Nemesis** (lắp pháo xoay 32-pounder và tên lửa Congreve) đi ngược dòng sông cạn bất chấp gió ngược, chỉ trong 1 ngày tại Hổ Môn (07/01/1841) bắn nổ 11 chiến thuyền nhà Thanh!",
      "Súng hỏa mai nòng trơn/kíp nổ công nghiệp Anh tốc độ bắn 3–4 phát/phút tầm xa 200 m đối đầu cung tên, giáo mác và súng hỏa mai đốt dây mồi thời Minh - sơ Thanh lạc hậu 200 năm"
    ],
    "causes": "Để đảo ngược thâm hụt thương mại bạc do mua trà, tơ lụa và gốm sứ Trung Quốc, thương nhân Anh buôn lậu hàng nghìn tấn thuốc phiện từ Ấn Độ vào Quảng Châu. Tháng 6/1839, Khâm sai Lâm Tắc Từ tịch thu và tiêu hủy hơn 1.200 tấn (20.283 thùng) thuốc phiện tại Hổ Môn; Chính phủ Anh cử hạm đội viễn chinh sang dùng pháo hạm mở cửa thị trường.",
    "phases": [
      {
        "phaseTitle": "Phá vỡ phòng tuyến Hổ Môn (Quảng Châu) & Đánh chiếm Chu Sơn (1839 – 1841)",
        "period": "1839 – 1841",
        "description": "Hạm đội Anh phong tỏa cửa sông Châu Giang, công phá pháo đài Hổ Môn (Đề đốc Quan Thiên Bồi tử trận) và đánh chiếm quần đảo Chu Sơn, Hạ Môn, Ninh Ba."
      },
      {
        "phaseTitle": "Cắt đứt Đại Vận Hà tại Trấn Giang & Hiệp ước Nam Kinh (1842)",
        "period": "Mùa hè 1842",
        "description": "Thay vì đánh thẳng Bắc Kinh, hạm đội hơi nước Anh ngược dòng sông Trường Giang đánh chiếm Trấn Giang — yết hầu giao cắt với Đại Vận Hà cung cấp lúa gạo cho kinh đô Bắc Kinh, rồi chĩa đại bác thẳng vào thành Nam Kinh buộc triều Đạo Quang ký Hiệp ước Nam Kinh (29/08/1842)."
      }
    ],
    "outcome": "Đế quốc Anh toàn thắng; ký Hiệp ước Nam Kinh — hiệp ước bất bình đẳng đầu tiên trong lịch sử cận đại Trung Quốc.",
    "historicalImpact": "Cú sốc văn minh chấn động toàn Đông Á: một đế chế phong kiến chiếm gần 1/3 GDP thế giới đầu thế kỷ 19 gục ngã trước 19.000 quân công nghiệp hóa, mở đầu \"Thế kỷ Ô nhục\" của Trung Hoa đồng thời gióng hồi chuông cảnh tỉnh giúp Nhật Bản kịp tiến hành Minh Trị Duy Tân (1868).",
    "keyBattles": [
      {
        "name": "Trận Pháo đài Hổ Môn lần 2 (Cửa sông Châu Giang, Quảng Đông)",
        "date": "23 – 26/02/1841",
        "lat": 22.793,
        "lng": 113.621,
        "combatants": "Hạm đội Anh & tàu sắt Nemesis vs Các pháo đài bờ biển của Đề đốc Quan Thiên Bồi",
        "casualties": "0 lính Anh tử trận (5 bị thương) vs ~500 quân Thanh tử trận, 1.300 bị bắt",
        "summary": "Minh chứng tàn khốc về khoảng cách kỹ thuật pháo binh trước và sau Cách mạng Công nghiệp."
      },
      {
        "name": "Trận Trấn Giang (Cửa ngõ Đại Vận Hà – Trường Giang)",
        "date": "21/07/1842",
        "lat": 32.204,
        "lng": 119.455,
        "combatants": "~7.000 quân Anh - Ấn (Hugh Gough) vs ~3.000 quân Bát Kỳ trú phòng",
        "casualties": "37 lính Anh tử trận vs >1.000 quân Bát Kỳ tử chiến & tự sát",
        "summary": "Cắt đứt huyết mạch lương thực lên Bắc Kinh, buộc nhà Thanh đầu hàng tại Nam Kinh."
      }
    ],
    "mapConfig": {
      "center": [
        27.5,
        118
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Căn cứ bàn đạp Hồng Kông – Cửa sông Châu Giang",
          "lat": 22.3,
          "lng": 114.17,
          "radiusKm": 130,
          "side": "A",
          "description": "Điểm neo đậu chiến lược của Hạm đội Viễn chinh Anh."
        },
        {
          "name": "Hạ lưu sông Trường Giang & Cố đô Nam Kinh",
          "lat": 32.06,
          "lng": 118.79,
          "radiusKm": 170,
          "side": "B",
          "description": "Yết hầu kinh tế và vận tải thủy của Đế quốc Đại Thanh."
        }
      ],
      "movements": [
        {
          "label": "1840–1841: Hạm đội Anh từ Hồng Kông đánh dọc bờ biển Hạ Môn lên quần đảo Chu Sơn",
          "from": [
            22.28,
            114.16
          ],
          "to": [
            30.01,
            122.1
          ],
          "side": "A",
          "year": "1840–1841"
        },
        {
          "label": "1842: Ngược dòng Trường Giang hạ Ngô Tùng, Trấn Giang, áp sát thành Nam Kinh",
          "from": [
            31.38,
            121.5
          ],
          "to": [
            32.06,
            118.79
          ],
          "side": "A",
          "year": "1842"
        }
      ]
    }
  },
  {
    "id": "taiping-rebellion",
    "name": "Nội Chiến Thái Bình Thiên Quốc",
    "englishName": "Taiping Rebellion (Taiping Civil War)",
    "eraId": "industrial-19c",
    "scale": "major",
    "region": "Đông Á (Miền Nam & Miền Trung Trung Quốc)",
    "startYear": 1850,
    "endYear": 1864,
    "dateDisplay": "12/1850 – 08/1864",
    "durationDisplay": "13 năm 8 tháng",
    "durationDays": 5000,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đại Thanh (Tương Quân của Tăng Quốc Phiên, Hoài Quân của Lý Hồng Chương) & Đội quân Thường Thắng (cố vấn Anh - Pháp - Mỹ)",
        "badge": "Triều đình Nhà Thanh",
        "commanders": [
          "Tăng Quốc Phiên",
          "Lý Hồng Chương",
          "Tả Tông Đường",
          "Charles \"Chinese\" Gordon",
          "Frederick Townsend Ward",
          "Hoàng đế Hàm Phong, Từ Hi Thái Hậu & Cung Thân Vương Dịch Hân",
          "Kỵ tướng Mông Cổ Tăng Cách Lâm Thấm, Hồ Lâm Dực & Tăng Quốc Thuyên (Người Hạ Thành Thiên Kinh)"
        ],
        "troopStrength": "Hơn 1.100.000 – 2.000.000 quân Bát Kỳ, Lục Doanh và hương dũng địa phương (Tương Quân, Hoài Quân trang bị súng trường phương Tây)",
        "casualties": "Hàng triệu binh sĩ và dân đoàn tử trận qua 14 năm giao tranh trên 18 tỉnh",
        "equipmentLosses": "Quân chính quy Lục Doanh tan rã giai đoạn đầu, quyền binh thực tế rơi vào tay các tổng đốc người Hán"
      },
      "sideB": {
        "name": "Thái Bình Thiên Quốc (Nhà nước thần quyền quân sự đóng đô tại Thiên Kinh / Nam Kinh)",
        "badge": "Thái Bình Thiên Quốc",
        "commanders": [
          "Thiên Vương Hồng Tú Toàn",
          "Đông Vương Dương Tú Thanh",
          "Trung Vương Lý Tú Thành",
          "Dực Vương Thạch Đạt Khai",
          "Nam Vương Phùng Vân Sơn, Tây Vương Tiêu Triều Quý, Bắc Vương Vi Xương Huy & Nữ Tướng Hồng Tuyên Kiều",
          "Anh Vương Trần Ngọc Thành, Can Vương Hồng Nhân Can & Thị Vương Lý Thế Hiền"
        ],
        "troopStrength": "Cao điểm >1.000.000 – 1.800.000 quân chính quy (bao gồm cả các tiểu đoàn nữ binh riêng biệt)",
        "casualties": "Bị tiêu diệt hoàn toàn; chỉ riêng trận vây phá Thiên Kinh (Nam Kinh, 07/1864) hơn 100.000 quân dân Thái Bình thiệt mạng trong 3 ngày!",
        "equipmentLosses": "Mất toàn bộ lãnh thổ trù phú vùng Giang Nam kiểm soát suốt 11 năm (1853–1864)"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">3.500.000 – 4.500.000 quân hai phía",
      "troopsNumeric": 4000000,
      "totalDeathsEstimate": "20.000.000 – 30.000.000 người (một số nghiên cứu nhân khẩu hiện đại ước tính lên tới 40 triệu!)",
      "deathsNumeric": 25000000,
      "civilianToll": "**Cuộc nội chiến đẫm máu nhất trong toàn bộ lịch sử nhân loại** (lớn hơn cả tổng số người chết của Thế chiến thứ nhất!): các tỉnh Giang Tô, Chiết Giang, An Huy, Giang Tây mất từ 30% đến hơn 50% dân số vì chiến tranh tiêu thổ, nạn đói và dịch tả",
      "materialAndEconomicCost": "Vùng đồng bằng Trường Giang giàu có bậc nhất châu Á bị tàn phá suốt hơn một thập niên; tháp sứ Báo Ân Tự Nam Kinh (kỳ quan Trung cổ) bị phá hủy",
      "dailyDeathRateEstimate": "~5.000 người chết mỗi ngày liên tục suốt gần 14 năm!"
    },
    "weaponsAndTactics": [
      "Chiến tranh tổng lực huy động cả nam giới lẫn phụ nữ theo mô hình công xã quân sự \"Thánh khố\" của Thái Bình Thiên Quốc",
      "Chiến thuật bao vây chiến hào và thủy quân pháo thuyền bọc lưới sắt trên sông Trường Giang của Tương Quân (Tăng Quốc Phiên) kết hợp pháo binh hiện đại của \"Đội quân Thường Thắng\" do sĩ quan Anh Charles Gordon huấn luyện"
    ],
    "causes": "Khủng hoảng kinh tế - xã hội trầm trọng hậu Chiến tranh Nha phiến I, nạn đói, tham nhũng Mãn Thanh; Hồng Tú Toàn (một nho sĩ thi trượt khoa cử tiếp xúc với tờ rơi Tin Lành) tự nhận là em trai Chúa Giêsu được Thượng Đế sai xuống trừ tà và phát động Khởi nghĩa Kim Điền ở Quảng Tây (1850–1851).",
    "phases": [
      {
        "phaseTitle": "Từ Kim Điền tiến chiếm Nam Kinh lập Thiên Kinh (1850 – 1856)",
        "period": "1850 – 1856",
        "description": "Từ 20.000 giáo dân ở Quảng Tây, đạo quân Thái Bình lớn nhanh như bão táp lên hơn nửa triệu người, quét qua Hồ Nam, Vũ Hán và chiếm cố đô Nam Kinh tháng 3/1853, đổi tên là Thiên Kinh, kiểm soát vựa lúa trù phú nhất đế quốc."
      },
      {
        "phaseTitle": "Biến cố Thiên Kinh tự tàn sát & Cuộc phản công của Tương – Hoài Quân (1856 – 1864)",
        "period": "1856 – 1864",
        "description": "Năm 1856 nội bộ lãnh đạo Thái Bình tự thanh trừng đẫm máu (Sự biến Thiên Kinh làm 20.000 người phe Đông Vương bị giết, Thạch Đạt Khai bỏ đi). Dù danh tướng trẻ Lý Tú Thành giữ vững mặt trận phía Đông nhiều năm, Tương Quân hạ thành An Khánh (1861) cắt đường tiếp tế, rồi dùng thuốc nổ phá sập tường thành Nam Kinh ngày 19/07/1864 sau khi Hồng Tú Toàn qua đời."
      }
    ],
    "outcome": "Nhà Thanh dập tắt hoàn toàn Thái Bình Thiên Quốc nhưng quyền lực trung ương người Mãn suy kiệt, chuyển dịch sang giới quân phiệt địa phương người Hán.",
    "historicalImpact": "Thảm họa nhân mạng lớn nhất thế kỷ 19 toàn cầu, thúc đẩy Phong trào Tự Cường (Dương Vụ) tại Trung Quốc và đặt tiền đề cho sự sụp đổ cuối cùng của chế độ quân chủ nhà Thanh năm 1911.",
    "keyBattles": [
      {
        "name": "Khởi nghĩa Kim Điền (Quế Bình, Quảng Tây)",
        "date": "01/1851",
        "lat": 23.54,
        "lng": 110.08,
        "combatants": "~20.000 quân Thái Bình sơ kỳ vs Quân Lục Doanh nhà Thanh",
        "casualties": "Đánh bật quân triều đình, chính thức lập quốc hiệu Thái Bình Thiên Quốc",
        "summary": "Đốm lửa khởi phát cuộc nội chiến 25 triệu sinh mạng."
      },
      {
        "name": "Cuộc vây hãm An Khánh (An Huy)",
        "date": "1860 – 05/09/1861",
        "lat": 30.543,
        "lng": 117.063,
        "combatants": "Tương Quân (Tăng Quốc Thuyên) vs Quân cứu viện Thái Bình (Trần Ngọc Thành)",
        "casualties": "Hàng chục nghìn quân dân chết đói và tử trận khi thành vỡ",
        "summary": "Bước ngoặt chiến lược mở toang tuyến đường thủy Trường Giang đánh thẳng vào Nam Kinh."
      },
      {
        "name": "Trận Công hạ Thiên Kinh (Nam Kinh lần 3)",
        "date": "1862 – 19/07/1864",
        "lat": 32.06,
        "lng": 118.796,
        "combatants": ">120.000 Tương Quân bao vây vs >100.000 quân dân cố thủ Thiên Kinh",
        "casualties": ">100.000 người chết trong 3 ngày thành vỡ; Trung Vương Lý Tú Thành bị bắt xử tử",
        "summary": "Trận công thành đường hầm thuốc nổ khép lại 14 năm nội chiến."
      }
    ],
    "mapConfig": {
      "center": [
        28.5,
        115.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Lãnh thổ trung tâm Thái Bình Thiên Quốc (Thiên Kinh – Tô Châu – Hàng Châu)",
          "lat": 31.3,
          "lng": 119.5,
          "radiusKm": 280,
          "side": "B",
          "description": "Trung tâm kinh tế Giang Nam dưới quyền kiểm soát của Thái Bình Thiên Quốc."
        },
        {
          "name": "Hậu phương Bắc Trung Quốc & Căn cứ Tương Quân (Hồ Nam – Bắc Kinh)",
          "lat": 34.5,
          "lng": 114.5,
          "radiusKm": 340,
          "side": "A",
          "description": "Vùng kiểm soát của triều đình nhà Thanh."
        }
      ],
      "movements": [
        {
          "label": "1851–1853: Quân Thái Bình từ Quảng Tây vượt Hồ Nam, Vũ Xương đánh chiếm Nam Kinh",
          "from": [
            23.54,
            110.08
          ],
          "to": [
            32.06,
            118.796
          ],
          "side": "B",
          "year": "1851–1853"
        },
        {
          "label": "1860–1864: Tương Quân xuôi dòng Trường Giang hạ An Khánh, Hoài Quân từ Thượng Hải ép vào Nam Kinh",
          "from": [
            28.22,
            112.93
          ],
          "to": [
            32.06,
            118.796
          ],
          "side": "A",
          "year": "1861–1864"
        }
      ]
    }
  },
  {
    "id": "anglo-zulu-war",
    "name": "Chiến Tranh Anh – Zulu (Nam Phi)",
    "englishName": "Anglo-Zulu War",
    "eraId": "industrial-19c",
    "scale": "micro",
    "region": "Nam Phi (Zululand / KwaZulu-Natal)",
    "startYear": 1879,
    "endYear": 1879,
    "dateDisplay": "11/01 – 04/07/1879",
    "durationDisplay": "5 tháng 3 tuần",
    "durationDays": 174,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Anh & Lực lượng Thuộc địa Natal",
        "badge": "Đế quốc Anh",
        "commanders": [
          "Trung tướng Huân tước Chelmsford",
          "Đại tá Evelyn Wood",
          "Trung úy John Chard (Rorke's Drift)",
          "Trung úy Gonville Bromhead (Rorke's Drift)",
          "Thủ tướng Anh Benjamin Disraeli, Cao ủy Sir Henry Bartle Frere & Đại tướng Sir Garnet Wolseley",
          "Trung tá Henry Pulleine & Anthony Durnford (Tử trận Tại Isandlwana), Thiếu tướng Redvers Buller & Đại tá Pearson"
        ],
        "troopStrength": "Đợt 1: ~16.800 quân (5.400 lính chính quy Anh + quân bản địa Natal); Đợt 2 tăng viện lên ~25.000 quân trang bị pháo binh và súng máy quay tay Gatling",
        "casualties": "1.727 tử trận (riêng ngày thảm bại Isandlwana mất 1.329 sĩ quan & binh lính!), 256 bị thương",
        "equipmentLosses": "Hơn 1.000 súng trường Martini-Henry và 2 khẩu sơn pháo bị quân Zulu thu giữ tại Isandlwana"
      },
      "sideB": {
        "name": "Vương quốc Zulu",
        "badge": "Vương quốc Zulu",
        "commanders": [
          "Vua Cetshwayo kaMpande",
          "Tướng Ntshingwayo kaMahole",
          "Hoàng thân Dabulamanzi kaMpande",
          "Đồng Tổng tư lệnh Thắng Trận Isandlwana Mavumengwana kaNdlela & Tể tướng Zulu Mnyamana",
          "Danh tướng Trinh sát – Xung kích Zibhebhu kaMaphitha & Hoàng thân Du kích Mbilini waMswati"
        ],
        "troopStrength": "~35.000 – 40.000 chiến binh trung đoàn Impi (hệ thống trung đoàn theo lứa tuổi do Vua Shaka Zulu sáng lập)",
        "casualties": "~6.930+ chiến binh tử trận và hàng nghìn người bị thương trước hỏa lực súng trường và súng Gatling",
        "equipmentLosses": "Kinh đô Hoàng gia Ulundi bị thiêu rụi ngày 04/07/1879, Vua Cetshwayo bị bắt lưu đày"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~60.000 quân hai phía",
      "troopsNumeric": 60000,
      "totalDeathsEstimate": "~8.700 – 10.000 người",
      "deathsNumeric": 9000,
      "civilianToll": "Các khu định cư Kraal hoàng gia Zulu bị thiêu đốt trong đợt tiến công thứ hai của quân Anh",
      "materialAndEconomicCost": "Trận Rorke's Drift ghi nhận kỷ lục 11 Huân chương Chữ thập Victoria (Victoria Cross) được trao trong một trận đánh duy nhất cho 150 người phòng thủ!",
      "dailyDeathRateEstimate": "Ngày 22/01/1879 (Isandlwana + Rorke's Drift): >3.000 người chết chỉ trong 24 giờ"
    },
    "weaponsAndTactics": [
      "Đội hình \"Sừng Trâu Chiến\" (Impondo Zankomo) truyền thống từ thời Vua Shaka Zulu: \"Ngực\" tấn công ghìm chính diện, hai \"Sừng\" chạy bộ tốc độ cao vòng rộng khóa hậu, \"Lưng\" làm lực lượng dự bị; sử dụng giáo đâm ngắn **Iklwa** và khiên da bò Nguni",
      "Súng trường nạp hậu **Martini-Henry** cỡ đạn .577/450 tầm bắn 400–1.000 m kết hợp đội hình ô vuông bộ binh dày đặc, pháo 7-pounder và **súng máy quay tay Gatling** bắn 200–400 viên/phút tại trận cuối Ulundi"
    ],
    "causes": "Cao ủy Anh tại Nam Phi Sir Bartle Frere muốn sáp nhập Vương quốc Zulu độc lập vào Liên bang Nam Phi thuộc Anh để phục vụ lợi ích khai mỏ kim cương, nên tự ý gửi tối hậu thư bất khả thi ngày 11/12/1878 buộc Vua Cetshwayo phải giải tán quân đội truyền thống Impi trong 30 ngày.",
    "phases": [
      {
        "phaseTitle": "Cú sốc Isandlwana & Kỳ tích phòng ngự Rorke's Drift (22 – 23/01/1879)",
        "period": "Tháng 1/1879",
        "description": "Chủ quan chia nhỏ quân và không đào công sự tại chân núi Isandlwana, cánh quân trung tâm ~1.700 người Anh bị 20.000 chiến binh Zulu dùng đội hình Sừng Trâu bao vây tiêu diệt hơn 1.300 người — thất bại nặng nề nhất của quân đội hiện đại Anh trước một lực lượng bản địa trang bị vũ khí lạnh! Ngay chiều đêm hôm đó (22–23/01), chỉ 154 lính Anh (trong đó có 35 thương bệnh binh) đã dựa vào bao bột ngô ở trạm truyền giáo Rorke's Drift đánh lui suốt 12 giờ tấn công của 3.000–4.000 chiến binh Zulu."
      },
      {
        "phaseTitle": "Đợt xâm lược lần 2 & Trận ô vuông súng máy Ulundi (03 – 07/1879)",
        "period": "Tháng 3 – 04/07/1879",
        "description": "Luân Đôn gửi viện binh lớn sang rửa hận. Rút kinh nghiệm xương máu, Huân tước Chelmsford luôn đóng trại công sự kín. Ngày 04/07/1879 trước kinh đô Ulundi, 5.200 quân Anh xếp thành khối chữ nhật khép kín có pháo và súng Gatling ở các góc, bắn gục ~1.500 chiến binh Zulu chỉ trong 30 phút mà không một chiến binh Zulu nào chạm được tới hàng lưỡi lê Anh (Anh chỉ mất 13 người tử trận!)."
      }
    ],
    "outcome": "Đế quốc Anh chiến thắng, xóa bỏ nền độc lập của Vương quốc Zulu và chia tách lãnh thổ Zululand thành 13 tiểu khu để làm suy yếu sức kháng cự.",
    "historicalImpact": "Điển hình nổi tiếng nhất của một cuộc chiến tranh thuộc địa quy mô nhỏ thế kỷ 19 nơi kỷ luật chiến thuật bản địa gây chấn động cả Đế quốc Anh (Isandlwana), nhưng cuối cùng sức mạnh công nghiệp súng máy Gatling đã định đoạt chiến trường.",
    "keyBattles": [
      {
        "name": "Trận núi Isandlwana",
        "date": "22/01/1879",
        "lat": -28.3536,
        "lng": 30.6531,
        "combatants": "~1.800 quân Anh & Natal vs ~20.000 chiến binh Zulu",
        "casualties": "1.329 quân Anh tử trận vs ~1.000–2.000 chiến binh Zulu tử trận",
        "summary": "Thất bại chấn động nhất của quân đội Victoria trước vũ khí truyền thống châu Phi."
      },
      {
        "name": "Trận Trạm Rorke's Drift",
        "date": "22 – 23/01/1879",
        "lat": -28.3492,
        "lng": 30.5367,
        "combatants": "154 quân nhân Anh vs 3.000–4.000 chiến binh Zulu",
        "casualties": "17 lính Anh tử trận vs 351+ chiến binh Zulu tử trận quanh chiến lũy bao ngô",
        "summary": "Trận phòng ngự điểm chốt kinh điển bậc nhất lịch sử quân sự."
      },
      {
        "name": "Trận Kinh đô Ulundi",
        "date": "04/07/1879",
        "lat": -28.3167,
        "lng": 31.4167,
        "combatants": "5.317 quân Anh, 12 đại bác & 2 súng máy Gatling vs ~15.000 chiến binh Zulu",
        "casualties": "13 quân Anh tử trận vs ~1.500 quân Zulu thương vong",
        "summary": "Hỏa lực súng máy công nghiệp kết thúc nền độc lập của Vương quốc Zulu."
      }
    ],
    "mapConfig": {
      "center": [
        -28.45,
        30.95
      ],
      "zoom": 8,
      "theaters": [
        {
          "name": "Thuộc địa Natal của Anh (Bờ Tây sông Buffalo)",
          "lat": -28.55,
          "lng": 30.2,
          "radiusKm": 45,
          "side": "A",
          "description": "Bàn đạp xuất phát 3 mũi tiến quân của Tướng Chelmsford."
        },
        {
          "name": "Lãnh thổ Vương quốc Zulu & Kinh đô Ulundi",
          "lat": -28.32,
          "lng": 31.42,
          "radiusKm": 55,
          "side": "B",
          "description": "Trung tâm của Vua Cetshwayo và các trung đoàn Impi."
        }
      ],
      "movements": [
        {
          "label": "01/1879: Cánh quân trung tâm Anh vượt Rorke's Drift tiến tới núi Isandlwana",
          "from": [
            -28.3492,
            30.5367
          ],
          "to": [
            -28.3536,
            30.6531
          ],
          "side": "A",
          "year": "01/1879"
        },
        {
          "label": "06–07/1879: Quân viễn chinh Anh đợt 2 tiến thẳng vào kinh đô Ulundi",
          "from": [
            -28.4,
            30.7
          ],
          "to": [
            -28.3167,
            31.4167
          ],
          "side": "A",
          "year": "07/1879"
        }
      ]
    }
  },
  {
    "id": "anglo-zanzibar-war",
    "name": "Chiến Tranh Anh – Zanzibar (38 Phút — Ngắn Nhất Lịch Sử!)",
    "englishName": "Anglo-Zanzibar War (38-Minute War)",
    "eraId": "industrial-19c",
    "scale": "micro",
    "region": "Đông Phi / Ấn Độ Dương (Đảo Zanzibar, Tanzania ngày nay)",
    "startYear": 1896,
    "endYear": 1896,
    "dateDisplay": "09:02 – 09:40 sáng ngày 27/08/1896",
    "durationDisplay": "Đúng 38 phút (một số tài liệu hàng hải ghi 38 – 45 phút)",
    "durationDays": 0.026,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Anh (Hải quân Hoàng gia Anh & Quân đoàn Bảo hộ Đông Phi)",
        "badge": "Hải quân Hoàng gia Anh",
        "commanders": [
          "Chuẩn Đô đốc Harry Rawson",
          "Chuẩn tướng Lloyd Mathews",
          "Quyền Tổng Lãnh sự Anh Basil Cave, Trung úy Arthur Raikes & Tân Sultan Hamoud bin Mohammed",
          "Các Hạm trưởng Hải đoàn Hoàng gia Anh: HMS St George, HMS Philomel, HMS Racoon, HMS Thrush & HMS Sparrow"
        ],
        "troopStrength": "3 tàu tuần dương (HMS St George, Philomel, Racoon), 2 pháo hạm (Thrush, Sparrow) & **1.050 quân** (150 thủy quân lục chiến Anh + 900 lính Askari Zanzibar thân Anh)",
        "casualties": "**Đúng 1 hạ sĩ quan trên tàu HMS Thrush bị thương nhẹ** (và bình phục hoàn toàn sau vài ngày!), **0 tử trận!**",
        "equipmentLosses": "Không tổn thất tàu chiến nào; tiêu thụ khoảng 500 quả đạn hải pháo, 4.100 viên đạn súng máy và 1.000 viên đạn súng trường"
      },
      "sideB": {
        "name": "Hồi quốc Zanzibar (Phe tự xưng Quốc vương Khalid bin Barghash)",
        "badge": "Vệ binh Cung điện Zanzibar",
        "commanders": [
          "Sultan Khalid bin Barghash",
          "Tướng Saleh",
          "Hạm trưởng & Thủy thủ đoàn Tàu Hoàng gia HHS Glasgow Cùng Khẩu đội Pháo Cung điện Beit al-Hukum"
        ],
        "troopStrength": "~2.800 vệ binh hoàng gia, nô lệ vũ trang và dân binh trong cung điện gỗ Beit al-Hukm, 4 khẩu pháo đồng/Maxim trên bờ & 1 du thuyền hoàng gia vũ trang **HHS Glasgow**",
        "casualties": "**~500 binh sĩ và tùy tùng thiệt mạng hoặc bị thương** trong cung điện bốc cháy và trên tàu Glasgow",
        "equipmentLosses": "Du thuyền hoàng gia HHS Glasgow cùng 2 xuồng hơi nước bị bắn chìm ngay tại cảng; Cung điện gỗ Harem đổ sập trong biển lửa"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~3.850 người cả hai phía",
      "troopsNumeric": 3850,
      "totalDeathsEstimate": "~500 thương vong (khoảng 150–250 tử vong & ~250–350 bị thương phía Zanzibar; 0 tử vong phía Anh)",
      "deathsNumeric": 220,
      "civilianToll": "Một số người hầu và cư dân khu cung điện Stone Town thiệt mạng do hỏa hoạn từ đạn pháo nổ mạnh",
      "materialAndEconomicCost": "Chính quyền bù nhìn mới của Zanzibar còn bị nước Anh bắt phải... thanh toán hóa đơn tiền đạn pháo mà Hải quân Anh đã dùng để bắn sập cung điện!",
      "dailyDeathRateEstimate": "Trung bình ~13 thương vong mỗi phút (tương đương tốc độ ~18.900 thương vong/ngày nếu kéo dài 24 giờ!)"
    },
    "weaponsAndTactics": [
      "Pháo hạm ngoại giao (Gunboat Diplomacy) ở mức độ cực đoan nhất: 5 chiến hạm vỏ thép hiện đại neo cách bờ biển Stone Town chỉ vài trăm mét, nã pháo bắn nhanh 6-inch và súng máy Maxim trực xạ thẳng vào cung điện gỗ ngay giây phút đồng hồ điểm 09:00 hết hạn tối hậu thư"
    ],
    "causes": "Ngày 25/08/1896, Quốc vương Zanzibar thân Anh Hamad bin Thuwaini đột ngột qua đời. Hoàng thân Khalid bin Barghash tự ý chiếm cung điện lên ngôi mà không xin phép Tổng lãnh sự Anh theo hiệp ước bảo hộ 1890; Anh lập tức điều 5 chiến hạm ra tối hậu thư đòi Khalid hạ cờ trước 09:00 sáng ngày 27/08/1896.",
    "phases": [
      {
        "phaseTitle": "08:00 – 09:02 sáng 27/08/1896: Tối hậu thư bị khước từ & Phát đạn khai hỏa",
        "period": "09:00 – 09:02 (27/08/1896)",
        "description": "Tin rằng người Anh chỉ dọa suông, Khalid từ chối rút khỏi cung điện. Đúng 09:00 tối hậu thư hết hạn, 09:02 Đô đốc Rawson phát lệnh cho 5 tàu chiến đồng loạt khai hỏa dập tắt toàn bộ pháo bờ biển của Zanzibar trong vài phút."
      },
      {
        "phaseTitle": "09:15 – 09:40 sáng: Đánh chìm tàu HHS Glasgow & Hạ cờ đầu hàng sau 38 phút",
        "period": "09:15 – 09:40 (27/08/1896)",
        "description": "Lúc 09:15 du thuyền vũ trang HHS Glasgow dũng cảm bắn trả tàu tuần dương HMS St George bằng pháo 9-pounder cỡ nhỏ và lập tức bị đạn pháo hạng nặng Anh bắn thủng chìm xuống vũng cảng cạn (thủy thủ Anh sau đó còn cứu vớt các thủy thủ Zanzibar bám trên cột buồm nhô khỏi mặt nước!). Bản thân Khalid đã chạy sang Lãnh sự quán Đức xin tị nạn ngay từ đợt pháo đầu; đúng **09:40 sáng**, lá cờ của Sultan trên cung điện bị bắn gãy gục, tiếng súng chấm dứt sau đúng 38 phút!"
      }
    ],
    "outcome": "Chiến thắng tức thời của Đế quốc Anh; chiều cùng ngày Anh đưa Sultan thân Anh Hamoud bin Mohammed lên ngôi, xóa bỏ hoàn toàn quyền tự chủ của Zanzibar.",
    "historicalImpact": "Được Sách Kỷ lục thế giới Guinness và giới sử học ghi nhận chính thức là **cuộc chiến tranh giữa hai quốc gia có chủ quyền ngắn nhất trong toàn bộ lịch sử nhân loại (38 phút)**.",
    "keyBattles": [
      {
        "name": "Cuộc pháo kích Cung điện Stone Town & Cảng Zanzibar",
        "date": "09:02 – 09:40 ngày 27/08/1896",
        "lat": -6.1588,
        "lng": 39.1887,
        "combatants": "5 chiến hạm & 1.050 quân Anh vs ~2.800 quân Khalid bin Barghash & tàu HHS Glasgow",
        "casualties": "1 thủy thủ Anh bị thương vs ~500 thương vong phía Zanzibar",
        "summary": "Toàn bộ cuộc chiến mở màn và kết thúc trọn vẹn trong 38 phút đồng hồ."
      }
    ],
    "mapConfig": {
      "center": [
        -6.159,
        39.189
      ],
      "zoom": 13,
      "theaters": [
        {
          "name": "Đội hình 5 Chiến hạm Hải quân Hoàng gia Anh trên Vũng cảng Zanzibar",
          "lat": -6.156,
          "lng": 39.184,
          "radiusKm": 1.2,
          "side": "A",
          "description": "HMS St George, Philomel, Racoon, Thrush, Sparrow dàn hàng cách bờ vài trăm mét."
        },
        {
          "name": "Khu Cung điện Hoàng gia Beit al-Hukm & Lãnh sự quán Đức (Stone Town)",
          "lat": -6.1595,
          "lng": 39.1905,
          "radiusKm": 1,
          "side": "B",
          "description": "Tâm điểm chịu 500 quả đạn pháo trong 38 phút sáng 27/08/1896."
        }
      ],
      "movements": [
        {
          "label": "09:02–09:40: Hỏa lực hải pháo bắn chìm tàu Glasgow & Thủy quân lục chiến đổ bộ chiếm cung điện",
          "from": [
            -6.156,
            39.184
          ],
          "to": [
            -6.1588,
            39.1887
          ],
          "side": "A",
          "year": "27/08/1896"
        },
        {
          "label": "Khalid bin Barghash chạy thoát sang Lãnh sự quán Đức xin tị nạn chính trị",
          "from": [
            -6.1588,
            39.1887
          ],
          "to": [
            -6.1635,
            39.1918
          ],
          "side": "B",
          "year": "27/08/1896"
        }
      ]
    }
  },
  {
    "id": "world-war-i",
    "name": "Chiến Tranh Thế Giới Thứ Nhất (Thế Chiến I)",
    "englishName": "World War I (The Great War)",
    "eraId": "twentieth-century",
    "scale": "world",
    "region": "Châu Âu (Mặt trận Tây, Đông, Ý, Balkan), Trung Đông, Châu Phi & Các Đại dương",
    "startYear": 1914,
    "endYear": 1918,
    "dateDisplay": "28/07/1914 – 11/11/1918",
    "durationDisplay": "4 năm, 3 tháng, 2 tuần",
    "durationDays": 1567,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Khối Hiệp Ước & Đồng Minh: Pháp, Đế quốc Anh, Đế quốc Nga (đến 1917), Ý (từ 1915), Hoa Kỳ (từ 1917), Nhật Bản, Serbia, Romania...",
        "badge": "Khối Hiệp Ước (Entente)",
        "commanders": [
          "Thống chế Ferdinand Foch (Pháp)",
          "Philippe Pétain",
          "Thống chế Douglas Haig (Anh)",
          "Tướng Aleksei Brusilov (Nga)",
          "Tướng John J. Pershing (Mỹ)",
          "Thống chế Pháp Joseph Joffre (\"Người Cứu Nước Pháp Bên Dòng Sông Marne 1914\")",
          "Tam Hùng Chính trị Đồng Minh: Tổng thống Mỹ Woodrow Wilson, Thủ tướng Pháp Clemenceau & Thủ tướng Anh Lloyd George",
          "Đô đốc John Jellicoe – David Beatty (Hải chiến Jutland), Thống chế Allenby & \"Lawrence Xứ Ả Rập\"",
          "Thống chế Ý Armando Diaz (Đại thắng Vittorio Veneto), Đại Công tước Nga Nikolai, Vua Bỉ Albert I & Nguyên soái Serbia Putnik"
        ],
        "troopStrength": "**42.950.000 quân nhân được tổng động viên** (Nga: 12 triệu; Pháp: 8,4 triệu; Đế quốc Anh: 8,9 triệu; Ý: 5,6 triệu; Mỹ: 4,35 triệu...)",
        "casualties": "**~5.525.000 quân nhân tử trận**, 12.831.000 bị thương, 4.121.000 mất tích/tù binh (Nga ~1,8 triệu chết; Pháp ~1,39 triệu chết; Anh ~886.000 chết; Ý ~651.000 chết; Mỹ 116.708 chết)",
        "equipmentLosses": "Hàng nghìn tàu buôn và tàu chiến bị tàu ngầm U-boat Đức đánh đắm (~12,8 triệu tấn tải trọng tàu Đồng Minh bị đánh chìm)"
      },
      "sideB": {
        "name": "Liên Minh Trung Tâm: Đế quốc Đức, Đế quốc Áo – Hung, Đế quốc Ottoman & Vương quốc Bulgaria",
        "badge": "Liên minh Trung tâm",
        "commanders": [
          "Thống chế Paul von Hindenburg",
          "Tướng Erich Ludendorff",
          "Erich von Falkenhayn",
          "Conrad von Hötzendorf (Áo-Hung)",
          "Mustafa Kemal (Gallipoli)",
          "Hoàng đế Đức Wilhelm II (Kaiser Wilhelm II)",
          "Tổng Tham mưu trưởng Moltke Trẻ, Thống chế Bách chiến August von Mackensen, Đô đốc Reinhard Scheer & Tướng Lettow-Vorbeck",
          "Hoàng đế Áo – Hung Franz Joseph I – Karl I, Bộ ba Enver Pasha (Ottoman) & Sa hoàng Bulgaria Ferdinand I – Tướng Nikola Zhekov"
        ],
        "troopStrength": "**25.250.000 quân nhân được tổng động viên** (Đức: 13,25 triệu; Áo-Hung: 7,8 triệu; Ottoman: 2,85 triệu; Bulgaria: 1,2 triệu)",
        "casualties": "**~4.386.000 quân nhân tử trận**, 8.388.000 bị thương, 3.629.000 mất tích/tù binh (Đức: 2.037.000 chết; Áo-Hung: 1.200.000 chết; Ottoman: 771.000 chết)",
        "equipmentLosses": "Cả 4 đế chế Đức, Áo-Hung, Ottoman (và Nga Sa hoàng trước đó) đều sụp đổ hoàn toàn khi cuộc chiến khép lại!"
      }
    },
    "stats": {
      "totalTroopsMobilized": "**~68.200.000 quân nhân** từ hơn 30 quốc gia và vùng thuộc địa",
      "troopsNumeric": 68200000,
      "totalDeathsEstimate": "**19.000.000 – 22.000.000 người** (~9,9 triệu quân nhân & ~8–11 triệu dân thường do giao tranh, nạn đói phong tỏa và diệt chủng Armenia)",
      "deathsNumeric": 20000000,
      "civilianToll": "~8 – 11 triệu dân thường thiệt mạng (chưa kể Đại dịch Cúm Tây Ban Nha 1918–1920 phát tán qua các đoàn quân về nước giết thêm 50 triệu người toàn cầu!)",
      "materialAndEconomicCost": "Ước tính chi phí trực tiếp ~208 tỷ USD thời giá 1918 (tương đương >4.500 tỷ USD ngày nay); bắn tổng cộng **hơn 1,45 tỷ quả đạn pháo**!",
      "dailyDeathRateEstimate": "**~6.300 binh sĩ tử trận mỗi ngày** suốt 1.567 ngày (riêng ngày đầu trận Somme 01/07/1916 quân Anh thương vong 57.470 người, có 19.240 tử trận!)"
    },
    "weaponsAndTactics": [
      "Chiến tranh Chiến hào công nghiệp hóa: 700 km hệ thống hào kẽm gai không đứt đoạn từ biên giới Thụy Sĩ tới Biển Bắc được bảo vệ bởi súng máy Maxim/Vickers (600 viên/phút) và pháo binh hạng nặng (chiếm ~65% tổng thương vong cả cuộc chiến)",
      "Sự xuất hiện lần đầu tiên trong chiến tranh quy mô lớn của: **Khí độc hóa học** (Clo, Phosgene, Khí mù tạt tại Ypres 1915), **Xe tăng** (Anh đưa xe tăng Mark I ra trận tại Somme tháng 9/1916; Pháp chế tạo xe tăng tháp pháo xoay Renault FT), **Không chiến tiêm kích**, **Tàu ngầm U-boat** và **Súng phun lửa**"
    ],
    "causes": "Cạnh tranh đế quốc gay gắt, chạy đua hải quân Anh - Đức, chủ nghĩa dân tộc Balkan và hệ thống liên minh quân sự chằng chịt bị kích nổ bởi vụ ám sát Thái tử Áo-Hung Franz Ferdinand tại Sarajevo ngày 28/06/1914.",
    "phases": [
      {
        "phaseTitle": "Kế hoạch Schlieffen phá sản ở sông Marne & Bế tắc Chiến hào (1914 – 1915)",
        "period": "08/1914 – 1915",
        "description": "Đức tràn qua Bỉ nhằm đánh gục Pháp trong 6 tuần nhưng bị chặn đứng tại \"Phép màu sông Marne\" (09/1914); Mặt trận phía Tây đóng băng thành địa ngục chiến hào. Ở phía Đông, Đức thắng Nga tại Tannenberg, còn năm 1915 Liên quân Anh - ANZAC chịu thất bại đẫm máu khi đổ bộ lên bán đảo Gallipoli (Thổ Nhĩ Kỳ)."
      },
      {
        "phaseTitle": "Năm Cối xay thịt 1916 (Verdun – Somme – Brusilov) & Bước ngoặt 1917",
        "period": "1916 – 1917",
        "description": "Năm 1916 chứng kiến Trận Verdun kéo dài 303 ngày (~700.000 thương vong Pháp-Đức) và Trận sông Somme (~1.000.000 thương vong Anh-Pháp-Đức) chỉ để dịch chuyển chiến tuyến vài km! Năm 1917, Cách mạng Tháng Mười Nga nổ ra đưa nước Nga rút khỏi cuộc chiến, nhưng chiến dịch tàu ngầm không hạn chế của Đức đã kéo siêu cường công nghiệp Hoa Kỳ tham chiến bên phe Hiệp Ước."
      },
      {
        "phaseTitle": "Tổng tiến công Mùa xuân Đức & Phản công Trăm Ngày kết thúc Đại chiến (1918)",
        "period": "03/1918 – 11/11/1918",
        "description": "Mùa xuân 1918 Ludendorff tung đòn đánh cuối cùng áp sát Paris trước khi kiệt sức. Từ tháng 8/1918, Liên quân Anh - Pháp - Mỹ với hàng trăm xe tăng mở Chiến dịch Trăm Ngày xuyên thủng Phòng tuyến Hindenburg; Cách mạng Đức nổ ra, Hoàng đế Wilhelm II thoái vị và Hiệp định Đình chiến có hiệu lực lúc 11 giờ ngày 11/11/1918."
      }
    ],
    "outcome": "Khối Hiệp Ước chiến thắng; Hòa ước Versailles (1919) giải thể 4 đế chế lớn, tái lập Ba Lan, Tiệp Khắc, Nam Tư, các nước Baltic và thành lập Hội Quốc Liên.",
    "historicalImpact": "Khép lại quyền bá chủ toàn cầu tuyệt đối của châu Âu thế kỷ 19, khai sinh Nhà nước Liên bang Xô viết đầu tiên trên thế giới, nhưng những điều khoản bồi thường khắc nghiệt của Hòa ước Versailles đã trực tiếp gieo mầm cho sự trỗi dậy của Chủ nghĩa Phát xít và Thế chiến II chỉ 20 năm sau.",
    "keyBattles": [
      {
        "name": "Trận sông Marne lần thứ nhất (Đông Bắc Paris)",
        "date": "05 – 12/09/1914",
        "lat": 49.01,
        "lng": 3.39,
        "combatants": "~1.071.000 quân Pháp – Anh vs ~1.485.000 quân Đức",
        "casualties": "~263.000 Hiệp Ước vs ~250.000 Đức thương vong",
        "summary": "600 chiếc taxi Paris chở lính dự bị ra tiền tuyến đập tan giấc mộng thắng nhanh của Đức."
      },
      {
        "name": "Chiến dịch Đổ bộ Bán đảo Gallipoli (Dardanelles)",
        "date": "19/02/1915 – 09/01/1916",
        "lat": 40.237,
        "lng": 26.277,
        "combatants": "~568.000 quân Anh, Pháp, Úc & New Zealand (ANZAC) vs ~315.000 quân Ottoman",
        "casualties": "~302.000 thương vong Hiệp Ước vs ~250.000 thương vong Ottoman",
        "summary": "Thất bại đổ bộ lớn nhất Thế chiến I, đưa Mustafa Kemal (Atatürk) trở thành anh hùng dân tộc Thổ Nhĩ Kỳ."
      },
      {
        "name": "Trận Verdun (Đông Bắc Pháp)",
        "date": "21/02 – 18/12/1916 (303 ngày)",
        "lat": 49.208,
        "lng": 5.421,
        "combatants": "~1.140.000 quân Pháp luân chuyển vs ~1.250.000 quân Đức",
        "casualties": "377.231 thương vong Pháp (163.000 chết) vs 337.000 thương vong Đức (143.000 chết)",
        "summary": "Trận chiến tiêu hao dài nhất lịch sử Thế chiến I với khẩu hiệu \"Chúng sẽ không thể đi qua!\" (Ils ne passeront pas)."
      },
      {
        "name": "Trận sông Somme (Picardy, Pháp)",
        "date": "01/07 – 18/11/1916",
        "lat": 50.015,
        "lng": 2.697,
        "combatants": "~2.500.000 quân Anh – Pháp vs ~1.000.000 quân Đức",
        "casualties": "419.654 Anh, 204.253 Pháp vs ~465.000–500.000 Đức (tổng >1.080.000 thương vong!)",
        "summary": "Lần đầu tiên xe tăng xuất hiện trên chiến trường nhân loại (15/09/1916)."
      }
    ],
    "mapConfig": {
      "center": [
        49,
        12
      ],
      "zoom": 4,
      "theaters": [
        {
          "name": "Mặt trận Phía Tây (Bắc Pháp – Bỉ: Somme, Ypres, Verdun)",
          "lat": 49.6,
          "lng": 3.5,
          "radiusKm": 230,
          "side": "contested",
          "description": "700 km chiến hào tiêu hao hơn 10 triệu thương vong hai phe."
        },
        {
          "name": "Khối Liên minh Trung tâm (Đức – Áo-Hung)",
          "lat": 51,
          "lng": 13.5,
          "radiusKm": 380,
          "side": "B",
          "description": "Bị khóa chặt trong chiến tranh hai mặt trận và phong tỏa hải quân Anh."
        },
        {
          "name": "Mặt trận Phía Đông (Đông Phổ – Ba Lan – Galicia)",
          "lat": 51.5,
          "lng": 22.5,
          "radiusKm": 350,
          "side": "contested",
          "description": "Mặt trận cơ động rộng lớn giữa Nga và Liên minh Đức – Áo-Hung."
        }
      ],
      "movements": [
        {
          "label": "08/1914: Đức thực hiện vòng cung Kế hoạch Schlieffen xuyên Bỉ ép xuống sông Marne",
          "from": [
            50.77,
            6.08
          ],
          "to": [
            49.01,
            3.39
          ],
          "side": "B",
          "year": "1914"
        },
        {
          "label": "1916: Tổng tiến công Brusilov của Nga đánh sập phòng tuyến Áo-Hung ở Galicia",
          "from": [
            50.45,
            30.52
          ],
          "to": [
            49.84,
            24.03
          ],
          "side": "A",
          "year": "1916"
        },
        {
          "label": "1917–1918: 2 triệu quân Viễn chinh Mỹ (AEF) vượt Đại Tây Dương đổ bộ Pháp phản công",
          "from": [
            47.27,
            -2.21
          ],
          "to": [
            49.26,
            5.13
          ],
          "side": "A",
          "year": "1918"
        }
      ],
      "frontline": {
        "label": "Chiến tuyến Hào Tây Âu cố định (1914–1918)",
        "coordinates": [
          [
            51.15,
            2.75
          ],
          [
            50.85,
            2.88
          ],
          [
            50.01,
            2.7
          ],
          [
            49.45,
            3.6
          ],
          [
            49.21,
            5.42
          ],
          [
            48.5,
            7.1
          ],
          [
            47.5,
            7.15
          ]
        ],
        "color": "#ef4444"
      }
    }
  },
  {
    "id": "world-war-ii",
    "name": "Chiến Tranh Thế Giới Thứ Hai (Thế Chiến II)",
    "englishName": "World War II",
    "eraId": "twentieth-century",
    "scale": "world",
    "region": "Toàn Cầu (Châu Âu, Liên Xô, Đông Á, Đông Nam Á, Thái Bình Dương, Bắc Phi, Đại Tây Dương)",
    "startYear": 1939,
    "endYear": 1945,
    "dateDisplay": "01/09/1939 – 02/09/1945 (Tại châu Á chiến tranh Trung-Nhật bùng nổ từ 07/07/1937)",
    "durationDisplay": "6 năm, 1 ngày (2.194 ngày toàn cầu)",
    "durationDays": 2194,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Khối Đồng Minh: Liên Xô, Hoa Kỳ, Vương quốc Anh & Khối Thịnh vượng chung, Trung Quốc, Pháp Tự do, Ba Lan, Canada, Nam Tư và hơn 40 quốc gia",
        "badge": "Khối Đồng Minh (Allies)",
        "commanders": [
          "Nguyên soái Georgy Zhukov (Liên Xô)",
          "Nguyên soái Aleksandr Vasilevsky (Liên Xô)",
          "Thống tướng Dwight D. Eisenhower (Mỹ)",
          "Thống tướng Douglas MacArthur (Mỹ)",
          "Thủy sư Đô đốc Chester W. Nimitz (Mỹ)",
          "Thống chế Bernard Montgomery (Anh)",
          "Thủ tướng Vương quốc Liên hiệp Anh Sir Winston Churchill",
          "Tổng thống Hợp chúng quốc Hoa Kỳ Franklin D. Roosevelt ( & Tổng thống Kế nhiệm Harry S. Truman)",
          "Tổng Tư lệnh Tối cao Liên Xô Đại Nguyên soái Joseph Stalin",
          "Lãnh tụ Nước Pháp Tự do Tướng Charles de Gaulle & Thống chế Trung Hoa Dân Quốc Tưởng Giới Thạch",
          "Đại tướng Thiết giáp Mỹ George S. Patton, Thống tướng George C. Marshall & Đại tướng Omar Bradley",
          "Các Nguyên soái Liên Xô Công phá Berlin: Konstantin Rokossovsky, Ivan Konev & Đại tướng Vasily Chuikov",
          "Thống chế Anh Alanbrooke – William Slim (Miến Điện), Tư lệnh Phòng không Hugh Dowding & Đô đốc Mỹ Raymond Spruance (Midway)"
        ],
        "troopStrength": "**~73.000.000 – 80.000.000 quân nhân được huy động** (Liên Xô: ~34,5 triệu; Hoa Kỳ: 16,1 triệu; Trung Quốc: ~14 triệu; Đế quốc Anh & Thịnh vượng chung: ~11 triệu...)",
        "casualties": "**~16.000.000 quân nhân tử trận** & ~45.000.000+ dân thường thiệt mạng (Liên Xô chịu hy sinh lớn nhất: ~26,6–27 triệu quân dân thiệt mạng, trong đó ~8,7–11,4 triệu Hồng quân; Trung Quốc: ~15–20 triệu quân dân; Ba Lan: ~5,8 triệu / 17% dân số; Mỹ: 416.800; Anh: 383.700)",
        "equipmentLosses": "Liên Xô mất ~83.500 xe tăng/pháo tự hành & 106.400 máy bay nhưng sản xuất vượt ngưỡng bù đắp; Mỹ & Anh mất hàng nghìn máy bay ném bom chiến lược và tàu vận tải Đại Tây Dương"
      },
      "sideB": {
        "name": "Phe Trục Phát xít: Đức Quốc xã, Đế quốc Nhật Bản, Phát xít Ý cùng Hungary, Romania, Phần Lan (1941–44), Bulgaria",
        "badge": "Phe Trục (Axis)",
        "commanders": [
          "Adolf Hitler (Đức Quốc xã)",
          "Thống chế Erich von Manstein (Đức)",
          "Đại tướng Heinz Guderian (Đức)",
          "Thống chế Erwin Rommel (Đức)",
          "Đô đốc Isoroku Yamamoto (Nhật Bản)",
          "Đại tướng Hideki Tojo (Nhật Bản)",
          "Thủ tướng Lãnh tụ Phát xít Ý Benito Mussolini (Il Duce)",
          "Thống chế Đức Gerd von Rundstedt, Thống chế Bộ Chỉ huy Tối cao Wilhelm Keitel & Thống chế Không quân Hermann Göring",
          "Đại Đô đốc Tư lệnh Tàu ngầm U-boat & Quốc trưởng Kế vị Cuối cùng Đức Quốc xã Karl Dönitz",
          "Thiên hoàng Hirohito, Phó Đô đốc Chuichi Nagumo (Trân Châu Cảng – Midway), Đại tướng Tomoyuki Yamashita & Tướng Kuribayashi"
        ],
        "troopStrength": "**~34.000.000 – 38.000.000 quân nhân được huy động** (Đức Wehrmacht & Waffen-SS: 18,2 triệu; Nhật Bản: ~9,1 triệu; Ý: ~3,8 triệu; Chư hầu Trục: ~3,5 triệu)",
        "casualties": "**~8.000.000+ quân nhân tử trận** & ~4.000.000 dân thường thiệt mạng (Đức: ~5,3 triệu quân nhân chết + ~1,5–2 triệu dân thường; Nhật Bản: ~2,1–2,3 triệu quân nhân chết + ~800.000 dân thường; Ý: ~457.000 quân dân)",
        "equipmentLosses": "Toàn bộ nền công nghiệp quân sự, 1.150+ tàu ngầm U-boat Đức, toàn bộ hạm đội tàu sân bay Hải quân Đế quốc Nhật Bản (bao gồm siêu thiết giáp hạm Yamato 72.800 tấn) bị tiêu diệt sạch!"
      }
    },
    "stats": {
      "totalTroopsMobilized": "**~110.000.000 – 127.000.000 quân nhân** — Cuộc tổng động viên quân sự lớn nhất lịch sử loài người!",
      "troopsNumeric": 115000000,
      "totalDeathsEstimate": "**70.000.000 – 85.000.000 người** (tương đương **~3% – 3,7% tổng dân số toàn thế giới năm 1940**!)",
      "deathsNumeric": 75000000,
      "civilianToll": "~50 – 55 triệu dân thường thiệt mạng, bao gồm tội ác diệt chủng **Holocaust** sát hại 6 triệu người Do Thái và hàng triệu người Slav, Romani; thảm sát Nam Kinh; vây hãm Leningrad 872 ngày; ném bom rải thảm và 2 quả bom nguyên tử xuống Hiroshima & Nagasaki (~200.000 người chết)",
      "materialAndEconomicCost": "Tổng chi phí trực tiếp vượt **1.500 tỷ USD thời giá 1945 (~25.000+ tỷ USD hiện nay)**; sản xuất tổng cộng **>800.000 máy bay quân sự** và **>280.000 xe tăng** trong 6 năm!",
      "dailyDeathRateEstimate": "**Trung bình ~34.000 – 38.000 người chết MỖI NGÀY** suốt 6 năm ròng rã!"
    },
    "weaponsAndTactics": [
      "Chiến tranh Chớp nhoáng (**Blitzkrieg**) hiệp đồng quân đoàn xe tăng Panzer - cường kích bổ nhào Stuka - liên lạc vô tuyến của Đức (1939–1941), sau đó bị đánh bại bởi học thuyết **Tác chiến Chiều sâu (Deep Battle)** của Hồng quân Liên Xô (xe tăng T-34, pháo phản lực Katyusha) và sức mạnh hậu cần công nghiệp khổng lồ của Mỹ",
      "Cuộc cách mạng Hải chiến Tàu sân bay tại Thái Bình Dương (Trân Châu Cảng, Midway, Vịnh Leyte) đặt dấu chấm hết cho thời đại thiết giáp hạm pháo lớn",
      "Đột phá khoa học quân sự làm thay đổi vĩnh viễn thế giới: **Radar**, máy giải mã **Enigma (Alan Turing)**, động cơ **phản lực (Me 262)**, tên lửa đạn đạo đầu tiên **V-2**, kháng sinh **Penicillin** hàng loạt, và **Vũ khí Hạt nhân (Dự án Manhattan)**"
    ],
    "causes": "Chủ nghĩa phát xít bành trướng cực đoan của Đức Quốc xã (Adolf Hitler xóa bỏ Hòa ước Versailles, đòi \"Không gian sinh tồn\" Lebensraum), quân phiệt Nhật Bản xâm lược Trung Quốc & Đông Nam Á để chiếm tài nguyên, cùng sự nhượng bộ ban đầu (Hiệp ước Munich 1938) của các cường quốc phương Tây.",
    "phases": [
      {
        "phaseTitle": "Cơn lốc Phe Trục: Ba Lan, Pháp sụp đổ, Không chiến nước Anh & Chiến dịch Barbarossa (1939 – 1941)",
        "period": "09/1939 – 12/1941",
        "description": "Đức tấn công Ba Lan (01/09/1939), đánh sập Pháp chỉ trong 6 tuần (05–06/1940) nhưng thất bại trên bầu trời nước Anh. Ngày 22/06/1941, Hitler tung 3,8 triệu quân mở Chiến dịch Barbarossa xâm lược Liên Xô áp sát ngoại ô Moscow trước khi bị chặn lại trong mùa đông. Ngày 07/12/1941, Nhật tập kích Trân Châu Cảng kéo Mỹ vào cuộc và đánh chiếm toàn bộ Đông Nam Á."
      },
      {
        "phaseTitle": "Ba Bước Ngoặt Xoay Chuyển Vận Mệnh Thế Giới: Midway – El Alamein – Stalingrad & Kursk (1942 – 1943)",
        "period": "06/1942 – 08/1943",
        "description": "Tháng 6/1942 Hải quân Mỹ đánh chìm 4 tàu sân bay Nhật ở Midway; tháng 11/1942 quân Anh đánh bại Rommel ở Bắc Phi. Đặc biệt trên Mặt trận phía Đông (nơi nghiền nát ~75–80% sinh lực quân Đức!), Hồng quân bao vây tiêu diệt Tập đoàn quân số 6 của Thống chế Paulus tại **Stalingrad** (02/02/1943, ~2 triệu thương vong hai bên) và thắng trận đấu tăng lớn nhất lịch sử tại **Vòng cung Kursk** (07–08/1943, >6.000 xe tăng!)."
      },
      {
        "phaseTitle": "Đổ bộ Normandy D-Day, Chiến dịch Bagration, Công phá Berlin & Bom nguyên tử kết thúc chiến tranh (1944 – 09/1945)",
        "period": "06/1944 – 02/09/1945",
        "description": "Ngày 06/06/1944 (D-Day), 156.000 quân Đồng Minh mở cuộc đổ bộ đường biển lớn nhất lịch sử lên bờ biển Normandy (Pháp), phối hợp với Chiến dịch Bagration khổng lồ của Liên Xô ở phía Đông ép chặt nước Đức. Ngày 30/04/1945 Hitler tự sát dưới hầm ngầm khi Hồng quân cắm cờ trên nóc Quốc hội Reichstag ở Berlin (Đức đầu hàng 08/05/1945). Tại châu Á, sau các trận Iwo Jima, Okinawa, hai quả bom nguyên tử Mỹ ném xuống Hiroshima (06/08) & Nagasaki (09/08) và chiến dịch Mãn Châu thần tốc của Hồng quân, Nhật Bản ký văn kiện đầu hàng trên thiết giáp hạm USS Missouri ngày **02/09/1945**."
      }
    ],
    "outcome": "Khối Đồng Minh toàn thắng; Chủ nghĩa Phát xít và Quân phiệt bị tiêu diệt hoàn toàn; thành lập Tổ chức Liên Hợp Quốc (24/10/1945) và Tòa án Tội phạm Chiến tranh Nuremberg & Tokyo.",
    "historicalImpact": "Cuộc chiến định hình toàn bộ trật tự thế giới đương đại: đưa Hoa Kỳ và Liên Xô lên ngôi hai siêu cường hạt nhân mở đầu Chiến tranh Lạnh, làm sụp đổ hệ thống thuộc địa châu Âu dẫn tới sự ra đời của hàng chục quốc gia độc lập ở Á - Phi (trong đó Việt Nam tuyên bố Độc lập đúng ngày 02/09/1945!).",
    "keyBattles": [
      {
        "name": "Tập kích Trân Châu Cảng (Hawaii) & Hải chiến Midway",
        "date": "07/12/1941 & 04–07/06/1942",
        "lat": 28.207,
        "lng": 182.627,
        "combatants": "Hạm đội Tàu sân bay Mỹ (Nimitz/Spruance) vs Hạm đội Liên hợp Nhật Bản (Yamamoto/Nagumo)",
        "casualties": "Tại Midway: Nhật mất 4 tàu sân bay chủ lực (Akagi, Kaga, Soryu, Hiryu), 248 máy bay & 3.057 thủy thủ; Mỹ mất 1 tàu sân bay Yorktown",
        "summary": "Xoay chuyển hoàn toàn thế chủ động chiến lược trên chiến trường Thái Bình Dương."
      },
      {
        "name": "Trận Stalingrad (Volgograd, Nga)",
        "date": "23/08/1942 – 02/02/1943",
        "lat": 48.708,
        "lng": 44.513,
        "combatants": ">1.100.000 Hồng quân Liên Xô vs >1.000.000 quân Đức & chư hầu Trục",
        "casualties": "~1.129.000 thương vong Hồng quân vs ~800.000+ thương vong & 91.000 tù binh Phe Trục",
        "summary": "Trận đánh đơn lẻ đẫm máu nhất lịch sử loài người và là bước ngoặt quyết định của Thế chiến II tại châu Âu."
      },
      {
        "name": "Trận Vòng cung Kursk (Nga)",
        "date": "05/07 – 23/08/1943",
        "lat": 51.73,
        "lng": 36.19,
        "combatants": "1.910.000 Hồng quân & 5.128 xe tăng vs 780.000 quân Đức & 2.928 xe tăng",
        "casualties": "Đức mất vĩnh viễn quyền chủ động chiến lược trên Mặt trận phía Đông",
        "summary": "Trận chiến xe tăng - thiết giáp lớn nhất mọi thời đại."
      },
      {
        "name": "Cuộc đổ bộ Normandy (D-Day – Operation Overlord, Pháp)",
        "date": "06/06/1944",
        "lat": 49.369,
        "lng": -0.871,
        "combatants": "156.000 quân Mỹ, Anh, Canada (6.939 tàu thuyền, 11.590 máy bay) trong ngày đầu vs Bức tường Đại Tây Dương của Đức",
        "casualties": "~10.000 thương vong Đồng Minh ngày D-Day (4.414 tử trận); toàn chiến dịch Normandy >425.000 thương vong hai bên",
        "summary": "Cuộc đổ bộ hiệp đồng hải - lục - không quân lớn nhất lịch sử thế giới mở Mặt trận thứ hai giải phóng Tây Âu."
      },
      {
        "name": "Chiến dịch Công phá Berlin",
        "date": "16/04 – 02/05/1945",
        "lat": 52.5186,
        "lng": 13.3761,
        "combatants": "2.500.000 Hồng quân Liên Xô (6.250 xe tăng, 41.600 pháo) vs ~766.000 quân phòng thủ Đức",
        "casualties": "81.116 Hồng quân tử trận vs ~92.000–100.000 quân Đức tử trận & 480.000 đầu hàng",
        "summary": "Chấm dứt sự tồn tại của Đệ Tam Đế chế Đức Quốc xã."
      },
      {
        "name": "Vụ ném bom nguyên tử Hiroshima & Nagasaki",
        "date": "06/08 & 09/08/1945",
        "lat": 34.3955,
        "lng": 132.4536,
        "combatants": "Pháo đài bay B-29 Enola Gay & Bockscar của Mỹ tấn công hai thành phố Nhật Bản",
        "casualties": "~140.000 người chết tại Hiroshima và ~74.000 người chết tại Nagasaki tính đến cuối năm 1945",
        "summary": "Lần đầu tiên và duy nhất tới nay vũ khí hạt nhân được sử dụng trong chiến tranh."
      }
    ],
    "mapConfig": {
      "center": [
        32,
        92
      ],
      "zoom": 2,
      "theaters": [
        {
          "name": "Mặt trận Phía Đông Châu Âu (Berlin – Warsaw – Kursk – Stalingrad)",
          "lat": 51,
          "lng": 32,
          "radiusKm": 1100,
          "side": "contested",
          "description": "Chiến trường bộ binh - thiết giáp lớn nhất lịch sử với hơn 35 triệu quân dân thiệt mạng."
        },
        {
          "name": "Mặt trận Tây Âu – Địa Trung Hải – Bắc Phi",
          "lat": 47.5,
          "lng": 4,
          "radiusKm": 800,
          "side": "A",
          "description": "Chiến trường không chiến, đổ bộ Normandy và giải phóng Tây Âu."
        },
        {
          "name": "Chiến trường Châu Á – Thái Bình Dương (Nhật Bản – Đông Nam Á – Midway – Hawaii)",
          "lat": 22,
          "lng": 156,
          "radiusKm": 2600,
          "side": "contested",
          "description": "Không gian đại chiến hải – không quân tàu sân bay xuyên Thái Bình Dương và kháng chiến chống quân phiệt Nhật."
        }
      ],
      "movements": [
        {
          "label": "1941–1942: Đức Quốc xã mở Chiến dịch Barbarossa tiến từ Ba Lan qua Minsk áp sát ngoại ô Moscow & Stalingrad",
          "from": [
            52.23,
            21.01
          ],
          "waypoints": [
            [
              53.9,
              27.56
            ],
            [
              51.7,
              36.2
            ]
          ],
          "to": [
            48.708,
            44.513
          ],
          "side": "B",
          "year": "1941–1942"
        },
        {
          "label": "1943–1945: Hồng quân Liên Xô tổng phản công từ Stalingrad qua Vòng cung Kursk, Minsk, Warsaw thẳng tới Berlin",
          "from": [
            48.708,
            44.513
          ],
          "waypoints": [
            [
              51.73,
              36.19
            ],
            [
              53.9,
              27.56
            ],
            [
              52.23,
              21.01
            ]
          ],
          "to": [
            52.5186,
            13.3761
          ],
          "side": "A",
          "year": "1943–1945"
        },
        {
          "label": "1944–1945: Đồng Minh phương Tây đổ bộ Normandy (D-Day), giải phóng Paris và vượt sông Rhine vào Đức",
          "from": [
            50.8,
            -1.08
          ],
          "waypoints": [
            [
              49.369,
              -0.871
            ],
            [
              48.85,
              2.35
            ],
            [
              50.93,
              6.96
            ]
          ],
          "to": [
            51.5,
            9.9
          ],
          "side": "A",
          "year": "1944–1945"
        },
        {
          "label": "1942–1945 (Mũi Trung Thái Bình Dương – Đô đốc Nimitz): Hải quân Mỹ \"Nhảy cóc qua các đảo\" từ Trân Châu Cảng & Midway → Tarawa → Saipan → Iwo Jima → Okinawa áp sát Nhật Bản",
          "from": [
            21.365,
            202.05
          ],
          "waypoints": [
            [
              28.207,
              182.627
            ],
            [
              7.1,
              171.2
            ],
            [
              15.18,
              145.75
            ],
            [
              24.78,
              141.32
            ],
            [
              26.33,
              127.8
            ]
          ],
          "to": [
            34.3955,
            132.4536
          ],
          "side": "A",
          "year": "1942–1945"
        },
        {
          "label": "1942–1945 (Mũi Tây Nam Thái Bình Dương – Tướng MacArthur): Phản công từ Guadalcanal qua New Guinea → Vịnh Leyte (Philippines) → Okinawa",
          "from": [
            -9.43,
            160.02
          ],
          "waypoints": [
            [
              -5.5,
              145.8
            ],
            [
              2,
              128.6
            ],
            [
              11,
              125
            ]
          ],
          "to": [
            26.33,
            127.8
          ],
          "side": "A",
          "year": "1942–1945"
        }
      ]
    }
  },
  {
    "id": "first-indochina-dien-bien-phu",
    "name": "Chiến Tranh Đông Dương Lần Thứ Nhất & Chiến Dịch Điện Biên Phủ",
    "englishName": "First Indochina War & Battle of Dien Bien Phu",
    "eraId": "twentieth-century",
    "scale": "regional",
    "region": "Đông Nam Á (Việt Nam, Lào, Campuchia)",
    "startYear": 1946,
    "endYear": 1954,
    "dateDisplay": "19/12/1946 – 21/07/1954 (Điện Biên Phủ: 13/03 – 07/05/1954)",
    "durationDisplay": "8 năm kháng chiến (56 ngày đêm quyết chiến Điện Biên Phủ)",
    "durationDays": 2771,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Việt Nam Dân chủ Cộng hòa (Quân đội Nhân dân Việt Nam) cùng Lực lượng Kháng chiến Pathet Lào & Khmer Issarak",
        "badge": "Việt Nam DCCH",
        "commanders": [
          "Chủ tịch Hồ Chí Minh",
          "Đại tướng Võ Nguyên Giáp",
          "Hoàng Văn Thái",
          "Vương Thừa Vũ",
          "Lê Trọng Tấn",
          "Tổng Bí thư Trường Chinh, Phó Thủ tướng Phạm Văn Đồng & Chủ nhiệm Cung cấp Trần Đăng Ninh – Đặng Kim Giang",
          "Chủ nhiệm Chính trị Lê Liêm & Các Đại đoàn trưởng Điện Biên Phủ: Đào Văn Trường (351), Lê Quảng Ba (316) & Hoàng Minh Thảo (304)",
          "Hoàng thân Lào Souphanouvong, Kaysone Phomvihane (Pathet Lào) & Sơn Ngọc Minh (Khmer Issarak)"
        ],
        "troopStrength": "Toàn quốc 1954: ~330.000 bộ đội chủ lực & địa phương; Tại Điện Biên Phủ: **~55.000 quân chủ lực** (4 đại đoàn bộ binh 308, 312, 316, 304 & đại đoàn công pháo 351) + **261.453 dân công hỏa tuyến & 20.991 xe đạp thồ**!",
        "casualties": "Toàn cuộc chiến: ~175.000 – 300.000 chiến sĩ hy sinh; Riêng Chiến dịch Điện Biên Phủ: **4.020 liệt sĩ, 9.691 thương binh, 792 mất tích**",
        "equipmentLosses": "Hầu như không có không quân, bù đắp bằng hệ thống 400+ km chiến hào siết cổ tập đoàn cứ điểm"
      },
      "sideB": {
        "name": "Liên hiệp Pháp (Đạo quân Viễn chinh Pháp Viễn Đông CEFEO, Lê dương Pháp & Quân đội Quốc gia) với viện trợ ~78% chiến phí từ Hoa Kỳ",
        "badge": "Liên hiệp Pháp",
        "commanders": [
          "Đại tướng Henri Navarre",
          "Thiếu tướng Christian de Castries (bị bắt sống tại ĐBP)",
          "Jean de Lattre de Tassigny",
          "Raoul Salan",
          "Cao ủy Đô đốc Thierry d'Argenlieu, Đại tướng Philippe Leclerc, Tướng Jean Valluy & Tướng René Cogny",
          "Các Sĩ quan Chỉ huy Tử thủ Điện Biên Phủ: Trung tá Pháo binh Piroth, Trung tá Gaucher, Trung tá Dù Langlais & Thiếu tá Bigeard",
          "Quốc trưởng Bảo Đại & Trung tướng Tổng Tham mưu trưởng Nguyễn Văn Hinh"
        ],
        "troopStrength": "Toàn Đông Dương 1954: ~450.000 quân (190.000 quân Viễn chinh Pháp/Lê dương/Bắc Phi + ~260.000 quân bản xứ); Tại Điện Biên Phủ: **16.200 quân tinh nhuệ nhất** chia làm 49 cứ điểm, 10 xe tăng M24 Chaffee",
        "casualties": "Toàn cuộc chiến: 94.581 quân Liên hiệp Pháp tử trận/mất tích; Riêng Điện Biên Phủ: **toàn bộ 16.200 quân bị loại khỏi vòng chiến** (~2.200 tử trận, 11.721 bị bắt làm tù binh gồm tướng De Castries)",
        "equipmentLosses": "Riêng tại Điện Biên Phủ Pháp mất **62 máy bay bị bắn rơi/phá hủy**, toàn bộ 49 cứ điểm, 10 xe tăng và 28 khẩu đại bác 105mm/155mm"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~800.000 – 900.000 quân hai phía vào giai đoạn đỉnh điểm 1953–1954",
      "troopsNumeric": 850000,
      "totalDeathsEstimate": "~400.000 – 600.000 người (quân nhân và dân thường Đông Dương)",
      "deathsNumeric": 500000,
      "civilianToll": "~250.000 – 350.000 dân thường Việt Nam thiệt mạng trong 9 năm chiến tranh thực dân tái xâm lược",
      "materialAndEconomicCost": "Đến năm 1954 Hoa Kỳ đã tài trợ tới 78% chi phí chiến tranh Đông Dương của Pháp (~2,6 tỷ USD thời giá 1954) nhưng vẫn không cứu vãn nổi sự sụp đổ của chủ nghĩa thực dân cũ",
      "dailyDeathRateEstimate": "Tại lòng chảo Điện Biên Phủ: trung bình ~110 binh sĩ hai bên tử trận mỗi ngày suốt 56 ngày đêm"
    },
    "weaponsAndTactics": [
      "Quyết định lịch sử khó khăn nhất đời cầm quân của Đại tướng Võ Nguyên Giáp ngày 26/01/1954: chuyển phương châm từ \"Đánh nhanh, thắng nhanh\" sang **\"Đánh chắc, tiến chắc\"**, kéo pháo ra rồi lại kéo pháo vào hầm ngầm khoét sâu trong sườn núi đá bao quanh lòng chảo!",
      "Chiến thuật \"Bạch tuộc giao thông hào\" dài hơn 400 km đào lấn sát vào hàng rào dây thép gai sân bay Mường Thanh kết hợp lưới lửa pháo cao xạ 37mm cắt đứt hoàn toàn cầu hàng không tiếp tế của Pháp và dùng 1.000 kg thuốc nổ đánh sập hầm ngầm đồi A1"
    ],
    "causes": "Sau Thế chiến II và Cách mạng Tháng Tám 1945, thực dân Pháp quyết tâm dùng vũ lực tái lập chế độ thuộc địa tại Đông Dương, buộc Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc Kháng chiến đêm 19/12/1946.",
    "phases": [
      {
        "phaseTitle": "Từ Phòng ngự Việt Bắc (1947) đến Mở thông Chiến dịch Biên giới (1950)",
        "period": "1946 – 1950",
        "description": "Sau 60 ngày đêm chiến đấu giam chân địch ở Thủ đô Hà Nội và đập tan cuộc hành quân Léa lên căn cứ Việt Bắc (thu đông 1947), mùa thu 1950 QĐNDVN thắng lớn ở Chiến dịch Biên giới (Đông Khê - Cao Bằng), phá thế bao vây và giành quyền chủ động chiến lược."
      },
      {
        "phaseTitle": "Kế hoạch Navarre & 56 Ngày Đêm Chấn Động Địa Cầu Tại Điện Biên Phủ (1953 – 07/05/1954)",
        "period": "11/1953 – 21/07/1954",
        "description": "Tháng 11/1953 Tướng Navarre thả dù xây dựng \"Pháo đài bất khả xâm phạm\" Điện Biên Phủ ở Tây Bắc. Chiều 13/03/1954 pháo binh Việt Nam bất ngờ trút bão lửa san phẳng Him Lam, Độc Lập, khóa chặt sân bay Mường Thanh và sau trận quyết chiến đồi A1 đêm 06/05, đúng 17h30 ngày **07/05/1954** lá cờ Quyết chiến Quyết thắng tung bay trên nóc hầm tướng De Castries, dẫn thẳng tới Hiệp định Genève (21/07/1954)."
      }
    ],
    "outcome": "Việt Nam Dân chủ Cộng hòa giành thắng lợi quyết định; Hiệp định Genève công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia (tạm thời lấy Vĩ tuyến 17 làm giới tuyến quân sự chờ tổng tuyển cử).",
    "historicalImpact": "Lần đầu tiên trong lịch sử cận - hiện đại, quân đội của một dân tộc thuộc địa châu Á đánh bại hoàn toàn đạo quân viễn chinh nhà nghề của một cường quốc phương Tây trong một trận công kiên quy ước, mở màn sự sụp đổ dây chuyền của Đế quốc thực dân Pháp tại Algeria và châu Phi (1954–1962).",
    "keyBattles": [
      {
        "name": "Chiến dịch Việt Bắc Thu – Đông 1947 (Đoan Hùng – Sông Lô)",
        "date": "07/10 – 20/12/1947",
        "lat": 21.625,
        "lng": 105.186,
        "combatants": "Bộ đội Việt Minh vs 12.000 quân Pháp (Chiến dịch Léa)",
        "casualties": "Đánh chìm nhiều tàu chiến trên Sông Lô, bảo vệ an toàn cơ quan đầu não kháng chiến",
        "summary": "Làm phá sản âm mưu \"đánh nhanh thắng nhanh\" của thực dân Pháp."
      },
      {
        "name": "Chiến dịch Biên giới Thu – Đông 1950 (Đông Khê – Thất Khê)",
        "date": "16/09 – 14/10/1950",
        "lat": 22.433,
        "lng": 106.433,
        "combatants": "~30.000 quân chủ lực QĐNDVN vs Binh đoàn Charton & Lepage của Pháp",
        "casualties": "Loại khỏi vòng chiến ~8.000 quân tinh nhuệ Pháp, giải phóng 750 km biên giới Việt – Trung",
        "summary": "Bước ngoặt chuyển cuộc kháng chiến từ phòng ngự sang tiến công chiến lược."
      },
      {
        "name": "Chiến dịch Điện Biên Phủ (Lòng chảo Mường Thanh – Đồi A1)",
        "date": "13/03 – 07/05/1954",
        "lat": 21.386,
        "lng": 103.016,
        "combatants": "~55.000 quân QĐNDVN (+260.000 dân công) vs 16.200 tinh binh Tập đoàn cứ điểm Pháp",
        "casualties": "4.020 liệt sĩ Việt Nam vs Toàn bộ 16.200 quân Pháp tử trận hoặc bị bắt sống",
        "summary": "\"Lừng lẫy năm châu, chấn động địa cầu\" — Cột mốc cáo chung của chủ nghĩa thực dân cũ."
      }
    ],
    "mapConfig": {
      "center": [
        21.3,
        104.8
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Căn cứ địa Việt Bắc (Thái Nguyên – Tuyên Quang – Cao Bằng)",
          "lat": 22,
          "lng": 105.6,
          "radiusKm": 95,
          "side": "A",
          "description": "Thủ đô Gió Ngàn điều hành 9 năm kháng chiến."
        },
        {
          "name": "Đồng bằng Sông Hồng & Phòng tuyến De Lattre (Hà Nội – Hải Phòng)",
          "lat": 20.95,
          "lng": 106.15,
          "radiusKm": 80,
          "side": "B",
          "description": "Khu vực tập trung binh lực và sân bay chính của Quân viễn chinh Pháp."
        },
        {
          "name": "Tập đoàn cứ điểm lòng chảo Điện Biên Phủ",
          "lat": 21.386,
          "lng": 103.016,
          "radiusKm": 45,
          "side": "contested",
          "description": "Thung lũng quyết chiến chiến lược mùa xuân năm 1954."
        }
      ],
      "movements": [
        {
          "label": "1950: QĐNDVN tiến công giải phóng hành lang biên giới Cao Bằng – Lạng Sơn",
          "from": [
            22.15,
            105.83
          ],
          "to": [
            22.433,
            106.433
          ],
          "side": "A",
          "year": "1950"
        },
        {
          "label": "11/1953: Pháp nhảy dù lập tập đoàn cứ điểm Điện Biên Phủ ở Tây Bắc",
          "from": [
            21.028,
            105.854
          ],
          "to": [
            21.386,
            103.016
          ],
          "side": "B",
          "year": "11/1953"
        },
        {
          "label": "12/1953–03/1954: Các đại đoàn Việt Nam cùng 20.991 xe đạp thồ vượt đèo Pha Đin vây chặt Điện Biên Phủ",
          "from": [
            21.59,
            105.84
          ],
          "to": [
            21.386,
            103.016
          ],
          "side": "A",
          "year": "1954"
        }
      ]
    }
  },
  {
    "id": "six-day-war",
    "name": "Chiến Tranh Sáu Ngày (Trung Đông 1967)",
    "englishName": "Six-Day War (June 1967 Arab–Israeli War)",
    "eraId": "twentieth-century",
    "scale": "micro",
    "region": "Trung Đông (Bán đảo Sinai, Dải Gaza, Bờ Tây – Jerusalem, Cao nguyên Golan)",
    "startYear": 1967,
    "endYear": 1967,
    "dateDisplay": "05/06 – 10/06/1967",
    "durationDisplay": "6 ngày (132 giờ 30 phút tác chiến)",
    "durationDays": 6,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Nhà nước Israel (Lực lượng Phòng vệ Israel – IDF)",
        "badge": "Israel (IDF)",
        "commanders": [
          "Bộ trưởng Quốc phòng Moshe Dayan",
          "Tổng Tham mưu trưởng Yitzhak Rabin",
          "Tư lệnh Không quân Mordechai Hod",
          "Ariel Sharon",
          "Thủ tướng Israel Levi Eshkol & Thiếu tướng Thiết giáp Israel Tal (\"Cha Đẻ Xe Tăng Merkava\")",
          "Thiếu tướng Uzi Narkiss, Đại tá Dù Mordechai \"Motta\" Gur (Đông Jerusalem) & Thiếu tướng David Elazar (Cao nguyên Golan)"
        ],
        "troopStrength": "264.000 quân (50.000 thường trực + 214.000 quân dự bị), **300 máy bay chiến đấu** (Mirage III, Mystère) & 800 xe tăng",
        "casualties": "**776 – 983 binh sĩ tử trận**, 4.517 bị thương, 15 bị bắt làm tù binh",
        "equipmentLosses": "Mất 46 máy bay chiến đấu và ~400 xe tăng bị bắn hỏng (phần lớn được sửa chữa khôi phục)"
      },
      "sideB": {
        "name": "Liên minh Ả Rập: Ai Cập (CH Ả Rập Thống nhất), Syria, Jordan (cùng lực lượng chi viện từ Iraq)",
        "badge": "Liên quân Ai Cập – Syria – Jordan",
        "commanders": [
          "Tổng thống Gamal Abdel Nasser (Ai Cập)",
          "Thống chế Abdel Hakim Amer (Ai Cập)",
          "Vua Hussein (Jordan)",
          "Bộ trưởng Quốc phòng Hafez al-Assad (Syria)",
          "Salah Jadid (Syria)",
          "Đại tướng Ai Cập Abdul Munim Riad (Tổng tư lệnh Mặt trận Jordan) & Thượng tướng Mặt trận Sinai Abd al-Muhsin Murtagi",
          "Tổng thống Syria Nureddin al-Atassi – Tổng Tham mưu trưởng Ahmed Suwaydani & Tổng thống Iraq Abdul Rahman Arif"
        ],
        "troopStrength": "~547.000 quân tổng cộng (**~240.000 quân trực tiếp triển khai sát biên giới**), **957 máy bay chiến đấu** (MiG-21, Tu-16...) & 2.504 xe tăng",
        "casualties": "**~15.000 – 20.000 binh sĩ tử trận** (Ai Cập ~10.000–15.000; Jordan ~700–1.000; Syria ~1.000–2.500), >30.000 bị thương & >6.000 tù binh",
        "equipmentLosses": "Thiệt hại khí tài kinh hoàng: **452 máy bay chiến đấu bị phá hủy** (hơn 300 chiếc bị diệt ngay trên đường băng trong sáng đầu tiên!) và >800 xe tăng bị tiêu diệt/thu giữ"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~500.000+ quân trực tiếp tham chiến trên 3 mặt trận cùng lúc",
      "troopsNumeric": 510000,
      "totalDeathsEstimate": "~18.000 – 22.000 người chỉ trong 6 ngày",
      "deathsNumeric": 20000,
      "civilianToll": "Hơn 300.000 người Palestine ở Bờ Tây/Gaza và ~100.000 người Syria ở Cao nguyên Golan phải di tản rời bỏ nhà cửa",
      "materialAndEconomicCost": "Trong 132 giờ, diện tích lãnh thổ do Israel kiểm soát tăng lên **gấp 3,5 lần**; Kênh đào Suez bị đóng cửa suốt 8 năm (1967–1975)!",
      "dailyDeathRateEstimate": "**~3.300 người chết/ngày** — cường độ tác chiến cơ giới cực cao"
    },
    "weaponsAndTactics": [
      "Đòn không kích phủ đầu kinh điển **Chiến dịch Focus (07:45 sáng 05/06/1967)**: Gần như toàn bộ Không quân Israel (196 máy bay, chỉ để lại 12 chiếc giữ nhà!) bay là là sát mặt biển ở độ cao 18 mét dưới tầm radar Ai Cập, ném bom phá đường băng bê tông xuyên phá (anti-runway bombs) và quay vòng tiếp dầu-vũ khí chỉ trong 7 phút 30 giây, xóa sổ toàn bộ Không quân Ai Cập trong 3 tiếng đồng hồ!",
      "Tác chiến đột kích xe tăng sa mạc ban đêm phối hợp lính dù tại Abu-Ageila (Sinai) của tướng Ariel Sharon và Israel Tal"
    ],
    "causes": "Tháng 5/1967, sau các tin tình báo căng thẳng biên giới Syria, Tổng thống Ai Cập Nasser yêu cầu lực lượng gìn giữ hòa bình LHQ rút khỏi Sinai, điều 100.000 quân áp sát biên giới và ngày 22/05 phong tỏa eo biển Tiran đối với tàu biển Israel (điều Israel đã tuyên bố là hành động tuyên chiến).",
    "phases": [
      {
        "phaseTitle": "Ngày 1 – 4 (05 – 08/06/1967): Hủy diệt Không quân Ả Rập, Quét sạch Sinai & Chiếm Đông Jerusalem",
        "period": "05 – 08/06/1967",
        "description": "Làm chủ bầu trời tuyệt đối ngay từ sáng 05/06, thiết giáp Israel chọc thủng Sinai tiến ra tới bờ Kênh đào Suez trong 4 ngày; đồng thời sau khi Jordan pháo kích Tây Jerusalem, lính dù Israel phản công đánh chiếm Khu Phố Cổ Đông Jerusalem và toàn bộ Bờ Tây sông Jordan ngày 07/06."
      },
      {
        "phaseTitle": "Ngày 5 – 6 (09 – 10/06/1967): Đột kích Cao nguyên Golan & Ngừng bắn LHQ",
        "period": "09 – 10/06/1967",
        "description": "Hai ngày cuối cùng, IDF chuyển hướng lên phía Bắc công kích hệ thống công sự dốc đứng của Syria trên Cao nguyên Golan và chiếm Quneitra trước khi lệnh ngừng bắn của Hội đồng Bảo an LHQ có hiệu lực tối 10/06/1967."
      }
    ],
    "outcome": "Chiến thắng quân sự áp đảo của Israel; Israel kiểm soát Bán đảo Sinai, Dải Gaza, Bờ Tây, Đông Jerusalem và Cao nguyên Golan.",
    "historicalImpact": "Một cuộc chiến chỉ vỏn vẹn 6 ngày đã định hình toàn bộ cục diện địa chính trị và xung đột Trung Đông suốt gần 60 năm tiếp theo (Nghị quyết 242 của LHQ, Chiến tranh Yom Kippur 1973, Hiệp định Trại David trả lại Sinai cho Ai Cập 1979, và vấn đề Bờ Tây - Gaza - Golan kéo dài tới tận năm 2026).",
    "keyBattles": [
      {
        "name": "Chiến dịch Không kích Focus (Các sân bay Quân sự Ai Cập)",
        "date": "07:45 sáng 05/06/1967",
        "lat": 30.112,
        "lng": 31.4,
        "combatants": "196 chiến đấu cơ Israel tấn công đồng loạt 11 căn cứ không quân Ai Cập",
        "casualties": "Phá hủy >300 máy bay Ai Cập ngay trên mặt đất chỉ trong buổi sáng",
        "summary": "Đòn không kích phủ đầu hiệu quả bậc nhất lịch sử không chiến hiện đại."
      },
      {
        "name": "Trận Đồi Đạn Dược & Đông Jerusalem",
        "date": "06 – 07/06/1967",
        "lat": 31.799,
        "lng": 35.228,
        "combatants": "Lữ đoàn Dù 55 Israel vs Quân đoàn Ả Rập tinh nhuệ của Jordan",
        "casualties": "182 lính Israel & ~700 lính Jordan tử trận quanh Jerusalem",
        "summary": "Lính dù Israel tiến tới Bức tường Phía Tây (Kotel) tại Khu Phố Cổ Jerusalem."
      },
      {
        "name": "Trận đột phá Abu-Ageila & Đèo Mitla (Bán đảo Sinai)",
        "date": "05 – 08/06/1967",
        "lat": 30.025,
        "lng": 32.903,
        "combatants": "3 Sư đoàn Thiết giáp Israel vs 7 Sư đoàn Ai Cập tại Sinai",
        "casualties": "Hàng trăm xe tăng Ai Cập bị không quân và thiết giáp Israel tiêu diệt trên đường rút qua đèo Mitla",
        "summary": "Đưa chiến tuyến Israel tiến thẳng tới bờ Đông Kênh đào Suez."
      }
    ],
    "mapConfig": {
      "center": [
        31.2,
        34.5
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Lãnh thổ Israel trước ngày 05/06/1967",
          "lat": 32.08,
          "lng": 34.78,
          "radiusKm": 45,
          "side": "A",
          "description": "Chiều ngang hẹp nhất tại vùng ven biển chỉ rộng 15 km."
        },
        {
          "name": "Bán đảo Sinai (Mặt trận Ai Cập)",
          "lat": 29.8,
          "lng": 33.6,
          "radiusKm": 110,
          "side": "contested",
          "description": "Chiến trường thiết giáp rộng 60.000 km² bị đánh chiếm trong 96 giờ."
        },
        {
          "name": "Bờ Tây & Cao nguyên Golan (Mặt trận Jordan & Syria)",
          "lat": 32.4,
          "lng": 35.5,
          "radiusKm": 65,
          "side": "B",
          "description": "Hai mặt trận phía Đông và Đông Bắc bị IDF kiểm soát ngày 07–10/06."
        }
      ],
      "movements": [
        {
          "label": "05/06/1967: Không quân Israel bay thấp vòng ra ngoài khơi Địa Trung Hải rồi quặt thẳng xuống hủy diệt các sân bay Ai Cập",
          "from": [
            31.9,
            34.6
          ],
          "waypoints": [
            [
              32.18,
              33
            ],
            [
              31.55,
              31.35
            ]
          ],
          "to": [
            30.112,
            31.4
          ],
          "side": "A",
          "year": "05/06/1967"
        },
        {
          "label": "05–08/06: Thiết giáp Israel xuyên qua Abu-Ageila và đèo Mitla tới Kênh đào Suez",
          "from": [
            31.25,
            34.79
          ],
          "to": [
            30.025,
            32.903
          ],
          "side": "A",
          "year": "05–08/06/1967"
        },
        {
          "label": "09–10/06: Đột kích đánh chiếm Cao nguyên Golan ở biên giới Syria",
          "from": [
            32.98,
            35.55
          ],
          "to": [
            33.12,
            35.82
          ],
          "side": "A",
          "year": "09–10/06/1967"
        }
      ]
    }
  },
  {
    "id": "football-war-1969",
    "name": "Chiến Tranh Bóng Đá (Chiến Tranh 100 Giờ — Trung Mỹ 1969)",
    "englishName": "Football War / 100-Hour War (El Salvador vs Honduras)",
    "eraId": "twentieth-century",
    "scale": "micro",
    "region": "Trung Mỹ (Biên giới El Salvador – Honduras)",
    "startYear": 1969,
    "endYear": 1969,
    "dateDisplay": "14/07 – 18/07/1969",
    "durationDisplay": "Đúng 100 giờ đồng hồ (4 ngày 4 giờ)",
    "durationDays": 4.17,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Cộng hòa El Salvador",
        "badge": "El Salvador",
        "commanders": [
          "Tổng thống Tướng Fidel Sánchez Hernández",
          "Tướng José Alberto Medrano",
          "Bộ trưởng Quốc phòng El Salvador Fidel Torres, Trung tá Mario Velásquez & Phi đội trưởng F4U Corsair Salvador Cezeña"
        ],
        "troopStrength": "~20.000 quân lục quân & vệ binh quốc gia, xe bọc thép tự chế và phi đội máy bay cánh quạt Thế chiến II (**P-51D Mustang**, FG-1D Corsair, C-47 cải hoán ném bom!)",
        "casualties": "~900 quân nhân và dân thường thiệt mạng",
        "equipmentLosses": "Mất 5 máy bay cánh quạt, các kho nhiên liệu cảng Acajutla và Cutuco bị Không quân Honduras ném bom cháy rụi làm tê liệt đà tiến thiết giáp"
      },
      "sideB": {
        "name": "Cộng hòa Honduras",
        "badge": "Honduras",
        "commanders": [
          "Tổng thống Tướng Oswaldo López Arellano",
          "Thiếu tá phi công Fernando Soto Henríquez",
          "Bộ trưởng Quốc phòng Honduras Salomon Ciliezar & Chỉ huy Không quân Đại tá Enrique Soto Cano"
        ],
        "troopStrength": "~12.000 quân lục quân nhưng sở hữu phi đội tiêm kích cánh quạt **Chance Vought F4U-5 Corsair** ưu tú hơn trên không",
        "casualties": "~2.100 người thiệt mạng (phần lớn là dân thường vùng biên giới Nueva Ocotepeque) và ~130.000+ người mất nhà cửa/bị trục xuất",
        "equipmentLosses": "Mất thị trấn biên giới Nueva Ocotepeque trong 4 ngày trước khi El Salvador rút quân theo áp lực của Tổ chức các Quốc gia Châu Mỹ (OAS)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~32.000 quân hai nước láng giềng Trung Mỹ",
      "troopsNumeric": 32000,
      "totalDeathsEstimate": "**~3.000 người thiệt mạng** chỉ trong 100 giờ giao tranh",
      "deathsNumeric": 3000,
      "civilianToll": "~300.000 người nhập cư Salvador bị trục xuất khỏi Honduras đẩy El Salvador vào khủng hoảng ruộng đất dẫn tới Nội chiến thập niên 1980",
      "materialAndEconomicCost": "Làm tê liệt Thị trường Chung Trung Mỹ (CACM) suốt 22 năm; hai nước chỉ ký hòa ước chính thức năm 1980",
      "dailyDeathRateEstimate": "~720 người chết/ngày trong 4 ngày chiến sự"
    },
    "weaponsAndTactics": [
      "**Trận không chiến cuối cùng trong lịch sử thế giới giữa các máy bay tiêm kích động cơ piston cánh quạt thời Thế chiến II!** Ngày 17/07/1969, phi công Honduras Fernando Soto lái chiếc F4U-5 Corsair bắn hạ 1 chiếc Cavalier Mustang và 2 chiếc FG-1D Corsair của El Salvador trong một ngày, trở thành phi công \"Át chủ bài\" duy nhất ở Tây bán cầu dùng máy bay cánh quạt kể từ sau Chiến tranh Triều Tiên!",
      "Máy bay vận tải Douglas C-47 Skytrain được mở cửa khoang để lính dùng tay... đẩy bom lăn xuống đường băng đối phương!"
    ],
    "causes": "Mâu thuẫn sâu xa về đất đai và dân số: El Salvador diện tích nhỏ bằng 1/5 Honduras nhưng đông dân gấp rưỡi, khiến ~300.000 nông dân Salvador di cư sang canh tác tại Honduras. Khi Honduras ban hành luật cải cách ruộng đất trục xuất nông dân Salvador đầu năm 1969, bạo động bùng phát dữ dội đúng vào 3 trận play-off vòng loại **World Cup 1970** đầy máu lửa giữa hai đội tuyển quốc gia (tháng 6/1969), dẫn tới cắt đứt ngoại giao và El Salvador mở cuộc tấn công lúc chạng vạng 14/07/1969.",
    "phases": [
      {
        "phaseTitle": "Giờ thứ 1 – 48 (14 – 16/07/1969): Không kích chạng vạng & Lục quân Salvador vượt biên giới",
        "period": "14 – 16/07/1969",
        "description": "Chiều 14/07 El Salvador dùng máy bay vận tải C-47 ném bom sân bay Toncontín (Tegucigalpa) và xua bộ binh đánh sâu vào hai trục đường xuyên Mỹ, chiếm thủ phủ tỉnh Nueva Ocotepeque của Honduras."
      },
      {
        "phaseTitle": "Giờ thứ 49 – 100 (17 – 18/07/1969): F4U Corsair phản đòn kho xăng & OAS áp đặt ngừng bắn",
        "period": "17 – 18/07/1969",
        "description": "Không quân Honduras xuất kích bắn rơi 3 tiêm kích Salvador và ném bom thiêu hủy bể chứa dầu cảng Acajutla khiến đoàn xe quân sự Salvador hết sạch xăng phải khựng lại. Đêm 18/07/1969 (đúng 100 giờ sau phát súng đầu), lệnh ngừng bắn do OAS dàn xếp có hiệu lực."
      }
    ],
    "outcome": "Bế tắc quân sự và trở lại nguyên trạng biên giới sau khi OAS đe dọa trừng phạt kinh tế buộc El Salvador rút quân vào tháng 8/1969.",
    "historicalImpact": "Đi vào lịch sử với cái tên \"Chiến tranh Bóng đá\" do nhà báo Ryszard Kapuściński đặt — minh chứng điển hình cho việc một sự kiện thể thao cuồng nhiệt có thể trở thành tia lửa châm ngòi cho thùng thuốc súng kinh tế - nhân khẩu tích tụ lâu ngày, đồng thời khép lại vĩnh viễn kỷ nguyên không chiến cánh quạt piston.",
    "keyBattles": [
      {
        "name": "Trận đánh chiếm Nueva Ocotepeque (Tây Honduras)",
        "date": "15 – 16/07/1969",
        "lat": 14.433,
        "lng": -89.183,
        "combatants": "Lục quân El Salvador vs Quân biên phòng Honduras",
        "casualties": "Hàng trăm thương vong, thị trấn biên giới rơi vào tay quân Salvador",
        "summary": "Mũi tiến công trên bộ sâu nhất của El Salvador trước khi cạn nhiên liệu."
      },
      {
        "name": "Không chiến Cánh quạt trên cảng Acajutla & Vịnh Fonseca",
        "date": "16 – 17/07/1969",
        "lat": 13.592,
        "lng": -89.827,
        "combatants": "Tiêm kích F4U-5 Corsair Honduras vs Mustang & Corsair El Salvador",
        "casualties": "3 tiêm kích Salvador bị bắn hạ, kho dầu chiến lược Acajutla bốc cháy dữ dội",
        "summary": "Trận dogfight máy bay cánh quạt cuối cùng trong lịch sử quân sự thế giới."
      }
    ],
    "mapConfig": {
      "center": [
        14.05,
        -88.4
      ],
      "zoom": 8,
      "theaters": [
        {
          "name": "Lãnh thổ El Salvador (San Salvador & Cảng dầu Acajutla)",
          "lat": 13.7,
          "lng": -89.2,
          "radiusKm": 55,
          "side": "A",
          "description": "Quốc gia diện tích nhỏ mật độ dân số cao phát động chiến dịch 14/07."
        },
        {
          "name": "Tây Nam Honduras & Thủ đô Tegucigalpa",
          "lat": 14.2,
          "lng": -87.7,
          "radiusKm": 70,
          "side": "B",
          "description": "Vùng phòng thủ trên bộ và căn cứ không quân F4U Corsair."
        }
      ],
      "movements": [
        {
          "label": "14–16/07: Bộ binh El Salvador tiến công 2 mũi vào Nueva Ocotepeque & đường đi Tegucigalpa",
          "from": [
            13.99,
            -89.55
          ],
          "to": [
            14.433,
            -89.183
          ],
          "side": "A",
          "year": "15/07/1969"
        },
        {
          "label": "16–17/07: Không quân Honduras xuất kích từ Tegucigalpa hủy diệt kho nhiên liệu cảng Acajutla",
          "from": [
            14.06,
            -87.22
          ],
          "to": [
            13.592,
            -89.827
          ],
          "side": "B",
          "year": "17/07/1969"
        }
      ]
    }
  },
  {
    "id": "vietnam-war",
    "name": "Chiến Tranh Việt Nam (Kháng Chiến Chống Mỹ, Cứu Nước)",
    "englishName": "Vietnam War (Second Indochina War / Resistance War Against America)",
    "eraId": "twentieth-century",
    "scale": "major",
    "region": "Đông Nam Á (Việt Nam, mở rộng sang Lào & Campuchia)",
    "startYear": 1955,
    "endYear": 1975,
    "dateDisplay": "01/11/1955 – 30/04/1975",
    "durationDisplay": "19 năm 6 tháng",
    "durationDays": 7120,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Việt Nam Dân chủ Cộng hòa (QĐNDVN) & Cộng hòa Miền Nam Việt Nam (Mặt trận Dân tộc Giải phóng / QGP), với sự viện trợ vũ khí từ Liên Xô, Trung Quốc & khối XHCN",
        "badge": "VNDCCH & MTDTGP Miền Nam",
        "commanders": [
          "Chủ tịch Hồ Chí Minh",
          "Lê Duẩn",
          "Đại tướng Võ Nguyên Giáp",
          "Đại tướng Nguyễn Chí Thanh",
          "Đại tướng Văn Tiến Dũng",
          "Thượng tướng Trần Văn Trà",
          "Nguyễn Thị Định",
          "Cố vấn Đặc biệt Phái đoàn Hòa bình Paris Lê Đức Thọ & Bộ trưởng Ngoại giao Nguyễn Thị Bình",
          "Bí thư Trung ương Cục Miền Nam Phạm Hùng, Luật sư Chủ tịch MTDTGP Nguyễn Hữu Thọ & Chủ tịch CPCMLT Huỳnh Tấn Phát",
          "Các Danh tướng Chiến lược: Đại tướng Hoàng Văn Thái, Đại tướng Lê Trọng Tấn, Đại tướng Chu Huy Mân, Thượng tướng Hoàng Minh Thảo & Trung tướng Đồng Sỹ Nguyên",
          "Tư lệnh Phòng không – Không quân Lê Văn Tri – Phùng Thế Tài (\"Điện Biên Phủ Trên Không\" 12/1972) & Tư lệnh Hải quân Nguyễn Bá Phát (Đường Hồ Chí Minh Trên Biển)"
        ],
        "troopStrength": "Đến mùa xuân 1975: **>1.000.000 quân chủ lực & bộ đội địa phương** (4 Quân đoàn cơ giới hiệp đồng binh chủng I, II, III, IV + Đoàn 232) cùng hàng triệu dân quân du kích và thanh niên xung phong trên Đường Trường Sơn",
        "casualties": "**~850.000 – 1.100.000 liệt sĩ hy sinh** và ~600.000 thương binh trong suốt 20 năm chiến đấu bảo vệ độc lập và thống nhất đất nước",
        "equipmentLosses": "Cơ sở hạ tầng cầu cống, đường sắt, nhà máy miền Bắc và rừng rậm miền Nam bị bom đạn tàn phá nặng nề"
      },
      "sideB": {
        "name": "Hoa Kỳ, Việt Nam Cộng hòa (QLVNCH) & Quân đồng minh (Hàn Quốc ~320.000 lượt quân, Úc, Thái Lan, New Zealand, Philippines)",
        "badge": "Hoa Kỳ, VNCH & Đồng minh",
        "commanders": [
          "Tổng thống Mỹ John F. Kennedy",
          "Tổng thống Mỹ Lyndon B. Johnson",
          "Tổng thống Mỹ Richard Nixon",
          "Đại tướng William Westmoreland (Mỹ)",
          "Đại tướng Creighton Abrams (Mỹ)",
          "Tổng thống Nguyễn Văn Thiệu (VNCH)",
          "Bộ trưởng Quốc phòng Mỹ Robert McNamara & Cố vấn An ninh Quốc gia / Ngoại trưởng Mỹ Henry Kissinger",
          "Tổng thống Mỹ Gerald Ford, Đại tướng Tư lệnh Cuối cùng MACV Frederick Weyand & Đô đốc Tư lệnh Thái Bình Dương Ulysses S. G. Sharp",
          "Tổng thống Đệ nhất Cộng hòa Ngô Đình Diệm, Thiếu tướng Nguyễn Cao Kỳ & Tổng thống Cuối cùng Đại tướng Dương Văn Minh",
          "Đại tướng Tổng Tham mưu trưởng VNCH Cao Văn Viên, Trung tướng Ngô Quang Trưởng & Trung tướng Tư lệnh Quân Hàn Quốc Chae Myung-shin"
        ],
        "troopStrength": "Đỉnh cao năm 1969: **543.400 quân viễn chinh Mỹ đồn trú tại miền Nam** (tổng cộng **2.709.918 lượt quân nhân Mỹ** từng sang Việt Nam) + **>1.000.000 quân VNCH** + ~70.000 quân đồng minh thường trực",
        "casualties": "Hoa Kỳ: **58.220 quân nhân tử trận** & 303.644 bị thương; Quân lực VNCH: **~254.256 tử trận** & >780.000 bị thương; Hàn Quốc: 5.099 tử trận; Úc: 521 tử trận",
        "equipmentLosses": "Tổn thất không quân lớn nhất kể từ sau Thế chiến II: Hoa Kỳ mất **~3.744 máy bay cánh bằng và ~5.607 trực thăng** (tổng cộng >9.350 phương tiện bay, trong đó có 34 pháo đài bay chiến lược B-52 tại miền Bắc tháng 12/1972 theo số liệu VN / 15–16 B-52 theo số liệu Mỹ công nhận bị SAM bắn hạ tại chỗ)!"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">4.500.000 lượt binh sĩ các bên tham chiến",
      "troopsNumeric": 4500000,
      "totalDeathsEstimate": "**~2.500.000 – 3.400.000 người** (quân nhân các bên và dân thường tại Việt Nam; cộng thêm hàng trăm nghìn nạn nhân tại Lào và Campuchia)",
      "deathsNumeric": 3100000,
      "civilianToll": "~2.000.000 dân thường Việt Nam hai miền thiệt mạng và hàng triệu nạn nhân di chứng **Chất độc Da cam / Dioxin** qua nhiều thế hệ",
      "materialAndEconomicCost": "Hoa Kỳ ném tổng cộng **>7.500.000 tấn bom đạn** xuống Đông Dương (**gấp hơn 3 lần tổng lượng bom tất cả các nước sử dụng trong toàn bộ Thế chiến II!**), rải **~75 triệu lít chất diệt cỏ** (Chiến dịch Ranch Hand) và chi tiêu ~168 tỷ USD thời giá 1975 (~1.100+ tỷ USD hiện nay)",
      "dailyDeathRateEstimate": "Giai đoạn ác liệt 1968–1972: trung bình >700 – 1.000 sinh mạng mỗi ngày"
    },
    "weaponsAndTactics": [
      "Chiến tranh Nhân dân kết hợp tác chiến du kích (Địa đạo Củ Chi dài 250 km) với tác chiến binh đoàn chủ lực cơ động và tuyến vận tải chiến lược huyền thoại **Đường Trường Sơn – Đường Hồ Chí Minh** dài hơn 20.000 km mạng lưới đường bộ - đường ống dẫn xăng dầu xuyên rừng",
      "Không quân - Trực thăng vận Mỹ (UH-1 Huey, pháo đài bay B-52, tiêm kích F-4 Phantom, bom Napalm & bom dẫn đường laser thế hệ đầu) đối đầu lưới lửa phòng không đa tầng hiện đại nhất thế giới thời bấy giờ tại miền Bắc (Tên lửa phòng không **SAM-2 / S-75 Dvina**, tiêm kích **MiG-21** và cao xạ)"
    ],
    "causes": "Trong bối cảnh Chiến tranh Lạnh và \"Học thuyết Domino\", Hoa Kỳ can thiệp ngăn cản Tổng tuyển cử thống nhất Việt Nam năm 1956 theo Hiệp định Genève, dựng lên và bảo trợ chính quyền Việt Nam Cộng hòa ở miền Nam đối đầu với phong trào đấu tranh thống nhất đất nước của nhân dân Việt Nam.",
    "phases": [
      {
        "phaseTitle": "Đồng Khởi, Chiến tranh Đặc biệt & Leo thang Chiến tranh Cục bộ (1955 – 1967)",
        "period": "1955 – 1967",
        "description": "Từ phong trào Đồng Khởi (1960) và chiến thắng Ấp Bắc (1963) làm phá sản \"Chiến tranh đặc biệt\", sau Sự kiện Vịnh Bắc Bộ (08/1964), từ tháng 3/1965 Mỹ ồ ạt đổ hơn nửa triệu quân viễn chinh vào miền Nam (Ia Drăng, Vạn Tường, Cedar Falls, Junction City) và mở chiến dịch không kích Sấm Rền ra miền Bắc."
      },
      {
        "phaseTitle": "Tổng tiến công Tết Mậu Thân 1968, Việt Nam Hóa & \"Điện Biên Phủ Trên Không\" 12/1972",
        "period": "1968 – 01/1973",
        "description": "Đòn Tổng tiến công đồng loạt Tết Mậu Thân (01/1968) vào Sài Gòn, Huế và gần 40 đô thị làm lung lay tận gốc ý chí chiến tranh tại nước Mỹ. Nixon chuyển sang \"Việt Nam hóa chiến tranh\"; sau Chiến dịch Xuân - Hè 1972 (Thành cổ Quảng Trị 81 ngày đêm) và chiến thắng oanh liệt 12 ngày đêm **\"Hà Nội – Điện Biên Phủ trên không\"** (18–29/12/1972) đánh bại cuộc tập kích B-52 Linebacker II, Mỹ buộc phải ký Hiệp định Paris (27/01/1973) và rút hết quân viễn chinh."
      },
      {
        "phaseTitle": "Tổng Tiến Công Và Nổi Dậy Mùa Xuân 1975 — Thống Nhất Tổ Quốc",
        "period": "04/03 – 30/04/1975",
        "description": "Chỉ trong 55 ngày đêm thần tốc: mở màn bằng trận then chốt đột phá **Buôn Ma Thuột** (10/03/1975), tiếp nối bằng Chiến dịch Huế – Đà Nẵng và đỉnh cao là **Chiến dịch Hồ Chí Minh** (26–30/04/1975) với 5 cánh quân tiến thẳng vào Sài Gòn. Đúng 11h30 ngày **30/04/1975**, xe tăng tiến vào Dinh Độc Lập, non sông Việt Nam thu về một mối!"
      }
    ],
    "outcome": "Thắng lợi trọn vẹn của sự nghiệp thống nhất Việt Nam; thành lập nước Cộng hòa Xã hội Chủ nghĩa Việt Nam thống nhất (1976).",
    "historicalImpact": "Cuộc xung đột nóng lớn nhất, dài nhất và có sức chấn động văn hóa - chính trị sâu rộng nhất thời kỳ Chiến tranh Lạnh: tạo ra \"Hội chứng Việt Nam\" thay đổi chính sách đối ngoại và chế độ quân dịch của Hoa Kỳ, đồng thời trở thành biểu tượng toàn cầu của ý chí độc lập dân tộc.",
    "keyBattles": [
      {
        "name": "Trận Thung lũng Ia Drăng (Gia Lai)",
        "date": "14 – 18/11/1965",
        "lat": 13.575,
        "lng": 107.721,
        "combatants": "Sư đoàn Không kỵ số 1 Mỹ vs Trung đoàn 33 & 66 QĐNDVN",
        "casualties": "305 lính Mỹ tử trận vs ~1.000+ chiến sĩ QĐNDVN hy sinh",
        "summary": "Trận đụng độ chủ lực lớn đầu tiên giữa quân chính quy Mỹ và QĐNDVN với chiến thuật \"nắm thắt lưng địch mà đánh\"."
      },
      {
        "name": "Tổng tiến công và nổi dậy Tết Mậu Thân (Sài Gòn – Huế – Khe Sanh)",
        "date": "30/01 – 03/1968",
        "lat": 16.4637,
        "lng": 107.5909,
        "combatants": ">80.000 quân Giải phóng đồng loạt tấn công >100 mục tiêu đô thị toàn miền Nam",
        "casualties": "Hàng chục nghìn thương vong hai phía; bước ngoặt tâm lý làm Tổng thống Mỹ Lyndon Johnson tuyên bố ngừng tranh cử",
        "summary": "Đòn chiến lược làm đảo chiều dư luận nước Mỹ và mở đường tới bàn đàm phán Paris."
      },
      {
        "name": "81 Ngày Đêm Bảo Vệ Thành Cổ Quảng Trị",
        "date": "28/06 – 16/09/1972",
        "lat": 16.753,
        "lng": 107.186,
        "combatants": "Bộ đội QĐNDVN vs Sư đoàn Dù & Thủy quân Lục chiến VNCH được hải-không quân Mỹ yểm trợ",
        "casualties": "Mảnh đất chưa đầy 3 km² hứng chịu ~328.000 tấn bom đạn (tương đương sức công phá của 7 quả bom nguyên tử Hiroshima!)",
        "summary": "Biểu tượng bi tráng bậc nhất trong cuộc chiến đấu phục vụ đấu tranh ngoại giao tại Paris."
      },
      {
        "name": "Chiến dịch Phòng không Hà Nội – Hải Phòng (\"Điện Biên Phủ Trên Không\")",
        "date": "18 – 29/12/1972",
        "lat": 21.0285,
        "lng": 105.8542,
        "combatants": "Quân chủng Phòng không – Không quân VN (SAM-2, MiG-21) vs 193–207 pháo đài bay B-52 & >1.000 máy bay chiến thuật Mỹ (Linebacker II)",
        "casualties": "Bắn rơi 81 máy bay Mỹ (trong đó có 34 B-52 theo số liệu VN), buộc Mỹ ngừng ném bom ký Hiệp định Paris",
        "summary": "Lần đầu tiên trong lịch sử quân sự thế giới pháo đài bay chiến lược B-52 chịu tổn thất nặng trước lưới lửa phòng không."
      },
      {
        "name": "Chiến dịch Hồ Chí Minh Giải Phóng Sài Gòn",
        "date": "26/04 – 30/04/1975",
        "lat": 10.7769,
        "lng": 106.6954,
        "combatants": "5 cánh quân lớn (15 sư đoàn chủ lực QĐNDVN, ~270.000 quân) tiến vào Sài Gòn",
        "casualties": "Tổng thống Dương Văn Minh tuyên bố đầu hàng vô điều kiện trưa 30/04/1975, bảo toàn nguyên vẹn thành phố",
        "summary": "Kết thúc 30 năm chiến tranh giải phóng và hoàn thành thống nhất đất nước."
      }
    ],
    "mapConfig": {
      "center": [
        16,
        106.8
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Hậu phương lớn Miền Bắc & Lưới lửa Phòng không Hà Nội – Hải Phòng",
          "lat": 20.9,
          "lng": 105.9,
          "radiusKm": 160,
          "side": "A",
          "description": "Trung tâm chỉ huy chiến lược và đánh trả hai cuộc chiến tranh phá hoại bằng không quân Mỹ."
        },
        {
          "name": "Tuyến vận tải chiến lược Đường Trường Sơn (Đường Hồ Chí Minh)",
          "lat": 16.2,
          "lng": 106.5,
          "radiusKm": 180,
          "side": "contested",
          "description": "Huyết mạch chi viện Bắc – Nam vượt qua hơn 4 triệu tấn bom ngăn chặn."
        },
        {
          "name": "Chiến trường Trọng điểm Nam Bộ & Sài Gòn",
          "lat": 11.1,
          "lng": 106.6,
          "radiusKm": 160,
          "side": "B",
          "description": "Đầu não quân sự Mỹ - VNCH và đích đến của Chiến dịch Hồ Chí Minh 04/1975."
        }
      ],
      "movements": [
        {
          "label": "1959–1975: Tuyến chi viện chiến lược Đường Trường Sơn chạy dọc sườn dãy Trường Sơn vào Tây Nguyên & Đông Nam Bộ",
          "from": [
            19.3,
            105.4
          ],
          "waypoints": [
            [
              17.4,
              106.15
            ],
            [
              15.6,
              107.25
            ],
            [
              13.575,
              107.721
            ]
          ],
          "to": [
            11.6,
            106.6
          ],
          "side": "A",
          "year": "1959–1975"
        },
        {
          "label": "12/1972: Pháo đài bay B-52 Mỹ từ đảo Guam & Thái Lan tập kích Hà Nội – Hải Phòng",
          "from": [
            15.1,
            102.8
          ],
          "to": [
            21.0285,
            105.8542
          ],
          "side": "B",
          "year": "12/1972"
        },
        {
          "label": "03–04/1975: Từ đột phá Buôn Ma Thuột & Huế – Đà Nẵng, đại quân thần tốc tiến thẳng giải phóng Sài Gòn",
          "from": [
            12.666,
            108.05
          ],
          "to": [
            10.7769,
            106.6954
          ],
          "side": "A",
          "year": "03–04/1975"
        }
      ],
      "frontline": {
        "label": "Giới tuyến quân sự tạm thời Vĩ tuyến 17 (Sông Bến Hải – DMZ 1954–1975)",
        "coordinates": [
          [
            17.004,
            106.55
          ],
          [
            17.004,
            107.11
          ]
        ],
        "color": "#f59e0b"
      }
    }
  },
  {
    "id": "falklands-war",
    "name": "Chiến Tranh Quần Đảo Falklands / Malvinas (1982)",
    "englishName": "Falklands War (Guerra de las Malvinas)",
    "eraId": "twentieth-century",
    "scale": "micro",
    "region": "Nam Đại Tây Dương (Quần đảo Falklands / Malvinas)",
    "startYear": 1982,
    "endYear": 1982,
    "dateDisplay": "02/04 – 14/06/1982",
    "durationDisplay": "74 ngày",
    "durationDays": 74,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương quốc Liên hiệp Anh (Lực lượng Đặc nhiệm Hải - Lục - Không quân vượt 12.800 km)",
        "badge": "Vương quốc Anh",
        "commanders": [
          "Thủ tướng Margaret Thatcher",
          "Đô đốc John \"Sandy\" Woodward",
          "Thiếu tướng Jeremy Moore",
          "Đô đốc Tư lệnh Hải quân Thứ nhất Sir Henry Leach & Đô đốc Tổng tư lệnh Chiến dịch Huân tước John Fieldhouse",
          "Đề đốc Đổ bộ Michael Clapp, Chuẩn tướng Thủy quân Lục chiến Julian Thompson & Trung tá Dù Anh hùng \"H\" Jones"
        ],
        "troopStrength": "Lực lượng Đặc nhiệm 127 tàu (gồm 2 tàu sân bay hạng nhẹ HMS Hermes & Invincible, tàu ngầm hạt nhân HMS Conqueror, 42 tiêm kích cất cánh thẳng đứng **Sea Harrier** & ~28.000 quân nhân/thủy thủ)",
        "casualties": "**255 quân nhân Anh tử trận**, 775 bị thương + 3 cư dân đảo Falkland thiệt mạng",
        "equipmentLosses": "**Mất 6 tàu chiến/vận tải bị đánh chìm** (khu trục hạm hiện đại HMS Sheffield, Coventry; hộ vệ hạm Ardent, Antelope; tàu đổ bộ Sir Galahad & tàu container chở trực thăng Atlantic Conveyor) cùng 34 máy bay/trực thăng"
      },
      "sideB": {
        "name": "Cộng hòa Argentina (Chính quyền Quân sự)",
        "badge": "Argentina",
        "commanders": [
          "Tổng thống Tướng Leopoldo Galtieri",
          "Chuẩn tướng Mario Menéndez (Thống đốc quân sự trên đảo)",
          "Hai Thành viên Hội đồng Quân sự Tối cao Argentina: Đô đốc Hải quân Jorge Anaya & Thượng tướng Không quân Basilio Lami Dozo",
          "Chuẩn Đô đốc Đổ bộ Carlos Büsser (Chiến dịch Rosario 02/04), Chuẩn tướng Không quân Ernesto Crespo & Chuẩn tướng Lục quân Oscar Jofre"
        ],
        "troopStrength": "~12.000 – 14.000 quân đồn trú trên quần đảo, Hải quân Argentina & ~122 máy bay chiến đấu (Super Étendard mang tên lửa Exocet, A-4 Skyhawk, Dagger)",
        "casualties": "**649 quân nhân Argentina tử trận** (riêng vụ chìm tàu tuần dương ARA General Belgrano mất 323 thủy thủ!), 1.657 bị thương & 11.313 bị bắt làm tù binh",
        "equipmentLosses": "Mất tuần dương hạm hạng nặng ARA General Belgrano, tàu ngầm ARA Santa Fe và ~99 máy bay/trực thăng"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~42.000 quân nhân hải - lục - không quân hai nước",
      "troopsNumeric": 42000,
      "totalDeathsEstimate": "**907 người thiệt mạng** trong 74 ngày",
      "deathsNumeric": 907,
      "civilianToll": "3 phụ nữ dân thường trên đảo thiệt mạng do pháo kích nhầm; kỷ luật nhân đạo với dân thường và tù binh được hai bên tuân thủ tương đối nghiêm túc",
      "materialAndEconomicCost": "Cuộc hải - không chiến tên lửa hiện đại lớn nhất thế giới kể từ sau năm 1945 (cho tới chiến trường Biển Đen 2022!)",
      "dailyDeathRateEstimate": "~12 quân nhân tử trận/ngày giữa mùa đông giá lạnh Nam Cực"
    },
    "weaponsAndTactics": [
      "**Cú sốc tên lửa chống hạm lướt mặt biển**: Chỉ với 5 quả tên lửa chống hạm **AM39 Exocet** do Pháp sản xuất phóng từ máy bay Super Étendard, các phi công Argentina bay sát mặt sóng đã đánh chìm khu trục hạm tối tân HMS Sheffield (04/05/1982) và tàu vận tải chiến lược Atlantic Conveyor!",
      "**Vụ đánh chìm đầu tiên và duy nhất trong lịch sử bằng tàu ngầm hạt nhân**: Ngày 02/05/1982, tàu ngầm hạt nhân Anh **HMS Conqueror** phóng ngư lôi đánh chìm tuần dương hạm ARA General Belgrano khiến toàn bộ hạm đội mặt nước Argentina phải rút hẳn về cảng không dám ra khơi",
      "Tiêm kích cất hạ cánh thẳng đứng **Sea Harrier** dùng tên lửa tầm nhiệt AIM-9L Sidewinder lập tỷ lệ không chiến 20 thắng – 0 thua trên không trung!"
    ],
    "causes": "Tranh chấp chủ quyền kéo dài từ năm 1833 đối với quần đảo Falklands (Argentina gọi là Islas Malvinas); tháng 4/1982 Chính quyền quân sự Galtieri đang khủng hoảng kinh tế trong nước quyết định đổ bộ thu hồi đảo với tính toán sai lầm rằng nước Anh ở cách xa gần 13.000 km sẽ không thể phản ứng quân sự.",
    "phases": [
      {
        "phaseTitle": "Argentina đổ bộ Port Stanley & Hải-Không chiến khốc liệt quanh vịnh San Carlos (02/04 – 25/05/1982)",
        "period": "02/04 – 25/05/1982",
        "description": "Ngày 02/04 Argentina đổ bộ kiểm soát đảo. Thủ tướng Anh Margaret Thatcher lập tức phái hạm đội vượt xích đạo xuống Nam bán cầu. Sau khi tàu Belgrano và HMS Sheffield liên tiếp bị đánh chìm đầu tháng 5, ngày 21/05 lính thủy đánh bộ và lính dù Anh đổ bộ lên vịnh San Carlos (\"Ngõ Bom\") bất chấp các đợt công kích quả cảm ở độ cao cực thấp của phi công Argentina."
      },
      {
        "phaseTitle": "Hành quân bộ Yomp xuyên đầm lầy & Đầu hàng tại Port Stanley (28/05 – 14/06/1982)",
        "period": "28/05 – 14/06/1982",
        "description": "Vì trực thăng vận tải bị chìm theo tàu Atlantic Conveyor, lính thủy đánh bộ và lính dù Anh phải vác balô 36 kg đi bộ xuyên đầm lầy băng giá 90 km (\"The Yomp\"), thắng trận Goose Green và dùng lưỡi lê đánh chiếm dãy cao điểm núi Tumbledown đêm 13–14/06, buộc tướng Menéndez ký giấy đầu hàng ngày 14/06/1982."
      }
    ],
    "outcome": "Vương quốc Anh tái khẳng định quyền kiểm soát quần đảo Falklands và Nam Georgia.",
    "historicalImpact": "Làm sụp đổ chế độ độc tài quân sự tại Argentina (khôi phục nền dân chủ cho Argentina năm 1983!), củng cố vị thế chính trị của Thủ tướng Margaret Thatcher tại Anh và viết lại toàn bộ giáo trình phòng không hạm tàu hiện đại trước mối đe dọa tên lửa chống hạm lướt biển.",
    "keyBattles": [
      {
        "name": "Tàu ngầm hạt nhân HMS Conqueror đánh chìm ARA General Belgrano",
        "date": "02/05/1982",
        "lat": -55.4,
        "lng": -61.533,
        "combatants": "Tàu ngầm hạt nhân Anh HMS Conqueror vs Tuần dương hạm Argentina Belgrano",
        "casualties": "323 thủy thủ Argentina thiệt mạng",
        "summary": "Khóa chặt Hải quân mặt nước Argentina trong bến cảng suốt phần còn lại của cuộc chiến."
      },
      {
        "name": "Tên lửa Exocet bắn cháy Khu trục hạm HMS Sheffield",
        "date": "04/05/1982",
        "lat": -52.8,
        "lng": -57.66,
        "combatants": "2 cường kích Super Étendard Argentina vs Tàu khu trục Type 42 HMS Sheffield",
        "casualties": "20 thủy thủ Anh thiệt mạng, chiến hạm hiện đại đầu tiên của Hải quân Anh bị đánh chìm kể từ 1945",
        "summary": "Cú sốc công nghệ tên lửa chống hạm đối với hải quân toàn thế giới."
      },
      {
        "name": "Đổ bộ Vịnh San Carlos (\"Bomb Alley\") & Trận Port Stanley",
        "date": "21/05 – 14/06/1982",
        "lat": -51.697,
        "lng": -57.852,
        "combatants": "2 lữ đoàn lính dù & thủy quân lục chiến Anh vs Đồn trú Argentina quanh thủ phủ Stanley",
        "casualties": "Quân trú phòng Argentina đầu hàng ngày 14/06/1982",
        "summary": "Chiến dịch đổ bộ và tác chiến bộ binh cận chiến bằng lưỡi lê cuối thế kỷ 20."
      }
    ],
    "mapConfig": {
      "center": [
        -52,
        -61
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Vùng Loại trừ Hàng hải 200 Hải lý quanh Quần đảo Falklands",
          "lat": -51.75,
          "lng": -59,
          "radiusKm": 220,
          "side": "contested",
          "description": "Không gian quyết chiến hải - không quân Nam Đại Tây Dương."
        },
        {
          "name": "Các Căn cứ Không quân Bờ biển Nam Argentina (Río Grande & Río Gallegos)",
          "lat": -52.7,
          "lng": -68.5,
          "radiusKm": 180,
          "side": "B",
          "description": "Điểm xuất kích ở giới hạn bán kính bay của cường kích Argentina."
        }
      ],
      "movements": [
        {
          "label": "04–05/1982: Hạm đội Đặc nhiệm Anh từ đảo tiền tiêu Ascension vượt Nam Đại Tây Dương đổ bộ San Carlos",
          "from": [
            -45,
            -48
          ],
          "to": [
            -51.5,
            -59
          ],
          "side": "A",
          "year": "05/1982"
        },
        {
          "label": "05/1982: Phi đội Super Étendard & Skyhawk Argentina từ đất liền công kích hạm đội Anh",
          "from": [
            -53.78,
            -67.75
          ],
          "to": [
            -51.697,
            -57.852
          ],
          "side": "B",
          "year": "05/1982"
        }
      ]
    }
  },
  {
    "id": "gulf-war-1991",
    "name": "Chiến Tranh Vùng Vịnh (Chiến Dịch Bão Táp Sa Mạc 1990 – 1991)",
    "englishName": "Gulf War (Operation Desert Shield & Desert Storm)",
    "eraId": "twentieth-century",
    "scale": "major",
    "region": "Trung Đông (Kuwait, Miền Nam Iraq & Ả Rập Xê Út)",
    "startYear": 1990,
    "endYear": 1991,
    "dateDisplay": "02/08/1990 – 28/02/1991 (Bão táp Sa mạc: 17/01 – 28/02/1991)",
    "durationDisplay": "42 ngày chiến dịch (38 ngày không kích + đúng 100 giờ tấn công trên bộ!)",
    "durationDays": 42,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Liên quân 35 Quốc gia được Liên Hợp Quốc ủy nhiệm do Hoa Kỳ dẫn đầu (Mỹ, Anh, Pháp, Ả Rập Xê Út, Ai Cập, Syria, Kuwait...)",
        "badge": "Liên quân Đa quốc gia (35 nước)",
        "commanders": [
          "Đại tướng H. Norman Schwarzkopf",
          "Đại tướng Colin Powell",
          "Hoàng thân Khaled bin Sultan (Ả Rập Xê Út)",
          "Tướng Peter de la Billière (Anh)",
          "Tổng thống Hợp chúng quốc Hoa Kỳ George H. W. Bush ( & Bộ trưởng Quốc phòng Dick Cheney)",
          "Trung tướng Tư lệnh Không chiến Chuck Horner, Trung tướng Thiết giáp Quân đoàn VII Frederick Franks Jr. & Trung tướng Pháp Michel Roquejeoffre",
          "Quốc vương Ả Rập Xê Út Fahd, Quốc vương Kuwait Jaber III, Tổng thống Ai Cập Hosni Mubarak & Tổng thống Pháp François Mitterrand – Thủ tướng Anh John Major"
        ],
        "troopStrength": "**956.600 quân nhân** (trong đó Hoa Kỳ đóng góp **697.000 quân**), >2.780 máy bay chiến đấu, 6 nhóm tác chiến tàu sân bay & >3.500 xe tăng hiện đại (M1A1 Abrams, Challenger 1)",
        "casualties": "Tỷ lệ tổn thất thấp chưa từng thấy cho một cuộc chiến cấp Tập đoàn quân: **292 quân nhân tử trận** (chỉ 147 tử trận do hỏa lực địch, còn lại do tai nạn/bắn nhầm!) & 776 bị thương",
        "equipmentLosses": "Mất 75 máy bay (44 chiếc do hỏa lực phòng không) và chỉ ~31 xe tăng Abrams bị hư hại (không chiếc M1A1 nào bị hỏa lực xe tăng địch xuyên thủng gây tử vong kíp lái!)"
      },
      "sideB": {
        "name": "Cộng hòa Iraq (Chính quyền Đảng Ba'ath)",
        "badge": "Cộng hòa Iraq",
        "commanders": [
          "Tổng thống Saddam Hussein",
          "Bộ trưởng Quốc phòng Ali Hassan al-Majid",
          "Tư lệnh Vệ binh Cộng hòa Iyad Futayyih al-Rawi",
          "Phó Thủ tướng Ngoại trưởng Iraq Tariq Aziz, Bộ trưởng Quốc phòng Saadi Tu'ma Abbas & Tổng Tham mưu trưởng Hussein Rashid",
          "Thiếu tướng Tư lệnh Quân đoàn III Iraq Salah Aboud Mahmoud (Trận Khafji) & Lực lượng Tên lửa Đạn đạo Al-Hussein (Scud)"
        ],
        "troopStrength": "Quân đội lớn thứ 4 thế giới trên giấy tờ năm 1990: **~650.000 quân triển khai tại chiến trường Kuwait – Nam Iraq**, ~4.200–5.500 xe tăng (T-72, T-62, Type 69) & >700 máy bay chiến đấu",
        "casualties": "**~20.000 – 35.000 binh sĩ tử trận**, >75.000 bị thương & **>80.000 binh sĩ đầu hàng làm tù binh**",
        "equipmentLosses": "Bị hủy diệt hoàn toàn cơ giới: mất **~3.700 xe tăng, 2.400 xe bọc thép, 2.600 khẩu pháo** và >250 máy bay (hơn 130 chiếc phải bay trốn sang Iran!)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "**~1.600.000 quân nhân** đối đầu trên sa mạc Vùng Vịnh",
      "troopsNumeric": 1600000,
      "totalDeathsEstimate": "~25.000 – 40.000 người trực tiếp trong chiến dịch (chưa tính các cuộc nổi dậy nội bộ Iraq ngay sau đó)",
      "deathsNumeric": 32000,
      "civilianToll": "~3.664 dân thường Iraq và ~1.000 dân thường Kuwait thiệt mạng trực tiếp trong chiến dịch; quân Iraq rút lui châm lửa đốt cháy **>600–700 giếng dầu Kuwait** gây thảm họa sinh thái khói đen che kín bầu trời vùng Vịnh nhiều tháng",
      "materialAndEconomicCost": "Tổng chi phí chiến dịch Liên quân ~61 tỷ USD (trong đó Ả Rập Xê Út, Kuwait, Nhật Bản và Đức đóng góp tài trợ tới 54 tỷ USD!); thiệt hại hạ tầng Iraq & Kuwait vượt 200 tỷ USD",
      "dailyDeathRateEstimate": "~750 người/ngày trong 42 ngày Chiến dịch Bão táp Sa mạc"
    },
    "weaponsAndTactics": [
      "**Cuộc cách mạng Kỹ thuật Quân sự (RMA) của Chiến tranh Thông tin**: Lần đầu tiên thực chiến quy mô lớn **máy bay tàng hình F-117 Nighthawk**, tên lửa hành trình **BGM-109 Tomahawk**, bom dẫn đường **Laser thông minh**, định vị vệ tinh **GPS** (giúp Quân đoàn VII Mỹ thực hiện \"Cú đấm móc trái\" Left Hook xuyên qua sa mạc trống không hề có mốc địa hình để đánh thốc sau lưng Vệ binh Cộng hòa Iraq!), và tên lửa đánh chặn tên lửa đạn đạo **Patriot vs Scud**",
      "Kính ngắm ảnh nhiệt ban đêm và đạn thanh xuyên dưới cỡ Uranium nghèo trên xe tăng M1A1 Abrams bắn hạ xe tăng T-72 Iraq từ cự ly 3.000 m xuyên qua bão cát trước cả khi đối phương nhìn thấy mục tiêu (Trận 73 Easting)"
    ],
    "causes": "Nợ nần chồng chất sau 8 năm Chiến tranh Iran - Iraq (1980–1988) và tranh chấp giá dầu mỏ, ngày 02/08/1990 Saddam Hussein xua 100.000 quân đánh chiếm và tuyên bố sáp nhập nước láng giềng giàu dầu mỏ Kuwait làm \"tỉnh thứ 19\", dẫn tới Nghị quyết 678 của Hội đồng Bảo an LHQ cho phép dùng vũ lực giải phóng Kuwait.",
    "phases": [
      {
        "phaseTitle": "Lá chắn Sa mạc & 38 Ngày Không kích Tê liệt Hệ thống Thần kinh (17/01 – 23/02/1991)",
        "period": "08/1990 – 23/02/1991",
        "description": "Sau 5 tháng tập kết nửa triệu quân bảo vệ Ả Rập Xê Út, rạng sáng 17/01/1991 máy bay tàng hình F-117 và tên lửa Tomahawk đánh mù toàn bộ trung tâm chỉ huy và lưới radar phòng không KARI của Baghdad trong đêm đầu tiên (được truyền hình trực tiếp toàn cầu lần đầu qua kênh CNN!). Hơn 100.000 phi vụ không kích cắt đứt hậu cần Iraq; Iraq đáp trả bằng việc bắn 88 tên lửa đạn đạo Scud vào Israel và Ả Rập Xê Út."
      },
      {
        "phaseTitle": "100 Giờ Bão Táp Sa Mạc Trên Bộ — \"Cú Móc Trái\" Giải Phóng Kuwait (24 – 28/02/1991)",
        "period": "24 – 28/02/1991",
        "description": "Ngày 24/02, trong khi Thủy quân lục chiến Mỹ nghi binh ngoài biển và đột phá thẳng lên Kuwait City, Quân đoàn VII thiết giáp và Quân đoàn XVIII Nhảy dù bí mật vòng rộng hàng trăm km qua sa mạc phía Tây (nhờ định vị vệ tinh GPS) đánh gãy sườn Vệ binh Cộng hòa Iraq tại trận tăng 73 Easting và Medina Ridge. Đúng 100 giờ sau, Tổng thống George H.W. Bush tuyên bố ngừng bắn giải phóng hoàn toàn Kuwait ngày 28/02/1991."
      }
    ],
    "outcome": "Kuwait được giải phóng hoàn toàn; quân đội Iraq bị đánh quỵ tại chiến trường miền Nam nhưng Liên quân dừng lại không tiến vào lật đổ chế độ Baghdad năm 1991.",
    "historicalImpact": "Gây cú sốc học thuyết quân sự toàn cầu (đặc biệt buộc Trung Quốc và Nga phải cải tổ toàn diện quân đội từ mô hình số lượng cơ giới Thế chiến II sang tác chiến công nghệ cao tin học hóa - dẫn đường chính xác).",
    "keyBattles": [
      {
        "name": "Đêm Không kích Mở màn Baghdad (F-117 & Tomahawk)",
        "date": "17/01/1991",
        "lat": 33.315,
        "lng": 44.366,
        "combatants": "Không quân - Hải quân Liên quân vs Hệ thống Phòng không tích hợp Baghdad",
        "casualties": "Tê liệt hoàn toàn hệ thống thông tin chỉ huy quốc gia Iraq trong 24 giờ",
        "summary": "Mở màn kỷ nguyên chiến tranh tàng hình và vũ khí dẫn đường chính xác."
      },
      {
        "name": "Trận Đấu tăng 73 Easting (Sa mạc Nam Iraq)",
        "date": "26/02/1991",
        "lat": 29.545,
        "lng": 46.625,
        "combatants": "Trung đoàn Kỵ binh Thiết giáp số 2 & Sư đoàn Bộ binh 3 Mỹ vs Sư đoàn Vệ binh Cộng hòa Tawakalna Iraq",
        "casualties": "Mỹ mất 1 xe Bradley (6 tử trận) vs Iraq mất ~160 xe tăng & thiết giáp, >600 tử trận",
        "summary": "Được mệnh danh là \"trận đại chiến xe tăng lớn cuối cùng của thế kỷ 20\"."
      },
      {
        "name": "Giải phóng Thủ đô Kuwait City & Xa lộ Tử thần (Highway 80)",
        "date": "26 – 27/02/1991",
        "lat": 29.3759,
        "lng": 47.9774,
        "combatants": "Liên quân Mỹ - Ả Rập - Kuwait vs Quân đoàn chiếm đóng Iraq đang rút lui",
        "casualties": "Hơn 1.400–2.000 phương tiện quân sự Iraq bị không kích phá hủy dọc Quốc lộ 80",
        "summary": "Khôi phục hoàn toàn chủ quyền cho Nhà nước Kuwait."
      }
    ],
    "mapConfig": {
      "center": [
        30.2,
        46.5
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Căn cứ tập kết Liên quân tại Đông Bắc Ả Rập Xê Út",
          "lat": 27.8,
          "lng": 46.5,
          "radiusKm": 200,
          "side": "A",
          "description": "Bàn đạp của Chiến dịch Lá chắn Sa mạc với gần 1 triệu quân."
        },
        {
          "name": "Nhà nước Kuwait bị chiếm đóng & Phòng tuyến Saddam",
          "lat": 29.35,
          "lng": 47.7,
          "radiusKm": 95,
          "side": "contested",
          "description": "Tâm điểm giải phóng và hàng trăm giếng dầu bốc cháy."
        },
        {
          "name": "Lãnh thổ Iraq & Thủ đô Baghdad",
          "lat": 32,
          "lng": 45.2,
          "radiusKm": 220,
          "side": "B",
          "description": "Hậu phương của Vệ binh Cộng hòa và trận địa tên lửa Scud."
        }
      ],
      "movements": [
        {
          "label": "02/08/1990: Quân đoàn Vệ binh Cộng hòa Iraq tràn qua biên giới chiếm Kuwait",
          "from": [
            30.5,
            47.8
          ],
          "to": [
            29.3759,
            47.9774
          ],
          "side": "B",
          "year": "08/1990"
        },
        {
          "label": "24–28/02/1991: \"Cú móc trái\" GPS xuyên sa mạc Iraq đánh vòng khóa hậu tại 73 Easting",
          "from": [
            28.5,
            44.2
          ],
          "to": [
            29.545,
            46.625
          ],
          "side": "A",
          "year": "02/1991"
        },
        {
          "label": "24–27/02/1991: Thủy quân lục chiến Mỹ & Liên quân Ả Rập đột phá trực diện giải phóng Kuwait City",
          "from": [
            28.4,
            48.2
          ],
          "to": [
            29.3759,
            47.9774
          ],
          "side": "A",
          "year": "02/1991"
        }
      ]
    }
  },
  {
    "id": "second-congo-war",
    "name": "Chiến Tranh Congo Lần Thứ Hai (\"Đại Chiến Châu Phi\")",
    "englishName": "Second Congo War (Great War of Africa)",
    "eraId": "twentieth-century",
    "scale": "major",
    "region": "Trung Phi (Cộng hòa Dân chủ Congo & Vùng Hồ Lớn)",
    "startYear": 1998,
    "endYear": 2003,
    "dateDisplay": "02/08/1998 – 18/07/2003 (xung đột tàn dư ở miền Đông Kivu kéo dài tới tận 2026)",
    "durationDisplay": "4 năm 11 tháng (chính thức)",
    "durationDays": 1811,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Chính phủ CHDC Congo được hậu thuẫn quân sự trực tiếp bởi Angola, Zimbabwe, Namibia, Chad & các lực lượng dân quân Mai-Mai",
        "badge": "Liên minh Chính phủ Kinshasa (5 nước)",
        "commanders": [
          "Tổng thống Laurent-Désiré Kabila (bị ám sát 2001)",
          "Tổng thống Joseph Kabila",
          "Tổng thống Sam Nujoma (Namibia)",
          "Bộ chỉ huy Quân viễn chinh Angola & Zimbabwe",
          "Tổng thống Angola José Eduardo dos Santos & Tổng Tham mưu trưởng Đại tướng João de Matos (Cuộc Phản kích Cứu Kinshasa 08/1998!)",
          "Tổng thống Zimbabwe Robert Mugabe, Emmerson Mnangagwa & Tư lệnh Viễn chinh Trung tướng Constantine Chiwenga",
          "Tổng Tham mưu trưởng Quân đội Congo Tướng Dieudonné Kayembe – Célestin Kifwa & Tư lệnh Quân đội Namibia Tướng Dimo Hamaambo – Martin Shalli"
        ],
        "troopStrength": "~150.000 – 200.000 quân chính phủ Congo, quân viễn chinh Angola, Zimbabwe, Namibia và hàng chục nhóm vũ trang đồng minh",
        "casualties": "Hàng chục nghìn binh sĩ tử trận vì giao tranh và sốt rét rừng nhiệt đới",
        "equipmentLosses": "Sụp đổ hạ tầng giao thông, y tế và quản lý hành chính trên diện tích bằng cả Tây Âu"
      },
      "sideB": {
        "name": "Rwanda, Uganda, Burundi & Các phong trào nổi dậy được hậu thuẫn (RCD tại Goma, MLC tại miền Bắc)",
        "badge": "Liên minh Rwanda – Uganda & Phiến quân",
        "commanders": [
          "Paul Kagame (Rwanda)",
          "Yoweri Museveni (Uganda)",
          "Jean-Pierre Bemba (MLC)",
          "Laurent Nkunda",
          "Hai Danh tướng Tham mưu Rwanda: Đại tướng James Kabarebe (Chỉ huy Chiến dịch Cầu Không vận Kitona 1998) & Thiếu tướng Kayumba Nyamwasa",
          "Tư lệnh Quân viễn chinh Uganda Thiếu tướng James Kazini – Tướng Jeje Odongo & Các Chủ tịch Phong trào RCD Wamba dia Wamba – Azarias Ruberwa"
        ],
        "troopStrength": "~100.000 – 150.000 quân Rwanda, Uganda, Burundi cùng các phe nhóm phiến quân RCD, MLC (sau đó chính quân Rwanda và Uganda còn giao chiến với nhau tại Kisangani để tranh mỏ kim cương!)",
        "casualties": "Hàng chục nghìn tay súng tử trận",
        "equipmentLosses": "Khai thác và tuồn lậu hàng tỷ USD khoáng sản chiến lược (Coltan sản xuất điện thoại, vàng, kim cương, thiếc) ra khỏi miền Đông Congo"
      }
    },
    "stats": {
      "totalTroopsMobilized": "**9 quốc gia châu Phi và ~25 tập đoàn vũ trang** với >350.000 chiến binh",
      "troopsNumeric": 360000,
      "totalDeathsEstimate": "**~3.800.000 – 5.400.000 người thiệt mạng** (theo khảo sát dịch tễ học của Ủy ban Cứu hộ Quốc tế IRC 1998–2007)",
      "deathsNumeric": 5400000,
      "civilianToll": "**Cuộc chiến có số người thiệt mạng lớn nhất thế giới kể từ sau Thế chiến thứ hai!** Khoảng 350.000 người chết do bạo lực súng đạn trực tiếp, còn gần 5 triệu người (một nửa là trẻ em dưới 5 tuổi!) tử vong vì suy dinh dưỡng, sốt rét, dịch tả khi phải chạy trốn vào rừng sâu không thuốc men",
      "materialAndEconomicCost": "Biến \"lời nguyền tài nguyên\" khoáng sản điện tử Coltan/Cobalt tại Đông Congo thành động cơ duy trì các nhóm phiến quân (như M23 vẫn tiếp tục chiếm thành phố Goma vào năm 2025–2026!)",
      "dailyDeathRateEstimate": "**~2.500 – 3.000 người chết mỗi ngày** do hệ lụy chiến tranh, đói và bệnh tật"
    },
    "weaponsAndTactics": [
      "Đòn không vận táo bạo **Chiến dịch Kitona (08/1998)**: Sĩ quan Rwanda James Kabarebe cướp máy bay dân dụng Boeing chở hàng nghìn quân đổ bộ bất ngờ xuống bờ Tây Congo cách biên giới Rwanda 1.600 km, cắt điện đập thủy điện Inga và suýt chiếm được thủ đô Kinshasa nếu máy bay tiêm kích và thiết giáp Angola không can thiệp phút chót!",
      "Chiến tranh ủy nhiệm chia cắt tài nguyên rừng nhiệt đới và tuyển mộ hàng chục nghìn lính trẻ em (Child soldiers)"
    ],
    "causes": "Hệ quả dây chuyền từ Nạn diệt chủng Rwanda 1994 và Chiến tranh Congo lần 1 (1996–1997): sau khi được Rwanda và Uganda đưa lên lật đổ nhà độc tài Mobutu năm 1997, Tổng thống Laurent Kabila ra lệnh trục xuất cố vấn quân sự Rwanda tháng 7/1998, kích hoạt cuộc nổi dậy và can thiệp của 9 quốc gia vùng Hồ Lớn.",
    "phases": [
      {
        "phaseTitle": "Đòn đánh úp Kinshasa & Sự can thiệp của Angola – Zimbabwe (08/1998 – 1999)",
        "period": "1998 – 1999",
        "description": "Rwanda và RCD nổi dậy ở thành phố Goma miền Đông đồng thời mở cầu hàng không đánh thẳng vào cửa ngõ thủ đô Kinshasa ở miền Tây. Quân đội Angola và Zimbabwe lập tức đưa xe tăng, tiêm kích vào cứu chính quyền Kabila, chia cắt đất nước Congo khổng lồ thành 3 vùng kiểm soát."
      },
      {
        "phaseTitle": "Chiến tranh tài nguyên đẫm máu ở Miền Đông & Hiệp định Hòa bình Sun City (2000 – 2003)",
        "period": "2000 – 2003",
        "description": "Dù ký ngừng bắn Lusaka (1999), giao tranh giành mỏ kim cương và coltan vẫn tàn phá Kisangani, Ituri và Bắc/Nam Kivu. Sau khi Laurent Kabila bị cận vệ ám sát (01/2001), con trai là Joseph Kabila đàm phán Hiệp định Pretoria & Sun City (2002–2003) đưa quân nước ngoài rút lui và lập Chính phủ chuyển tiếp, dù xung đột ở Kivu vẫn âm ỉ tới tận năm 2026."
      }
    ],
    "outcome": "Các quân đội nước ngoài chính thức rút quân năm 2002–2003, thiết lập Chính phủ chuyển tiếp thống nhất tại Kinshasa và Phái bộ gìn giữ hòa bình lớn nhất của LHQ (MONUC/MONUSCO).",
    "historicalImpact": "Được mệnh danh là \"Thế chiến của Châu Phi\" — một thảm kịch nhân đạo 5,4 triệu sinh mạng ít được truyền thông quốc tế chú ý đúng mức, để lại bất ổn kéo dài ở Bắc & Nam Kivu suốt hơn 25 năm sau.",
    "keyBattles": [
      {
        "name": "Chiến dịch Không vận Kitona & Bảo vệ Thủ đô Kinshasa",
        "date": "04 – 30/08/1998",
        "lat": -4.325,
        "lng": 15.322,
        "combatants": "Đặc nhiệm không vận Rwanda/Phiến quân vs Quân đội Angola – Zimbabwe – Congo",
        "casualties": "Hàng nghìn thương vong quanh sân bay Ndjili và cảng Matadi",
        "summary": "Cuộc tập kích đường không 1.600 km suýt lật đổ thủ đô Kinshasa trong 3 tuần."
      },
      {
        "name": "Chiến sự 6 Ngày tại Kisangani (Rwanda vs Uganda)",
        "date": "05 – 10/06/2000",
        "lat": 0.515,
        "lng": 25.191,
        "combatants": "Quân đội Rwanda vs Quân đội Uganda (hai cựu đồng minh bắn pháo vào nhau tranh trung tâm kim cương!)",
        "casualties": ">1.000 dân thường Congo thiệt mạng, 6.000 tòa nhà bị pháo cối phá hủy",
        "summary": "Phơi bày bản chất khai thác tài nguyên khốc liệt của cuộc chiến."
      },
      {
        "name": "Mặt trận Goma & Vùng Hồ Kivu",
        "date": "1998 – 2003 (và tái diễn 2012, 2025–2026)",
        "lat": -1.658,
        "lng": 29.22,
        "combatants": "Phiến quân RCD (sau là CNDP, M23) vs Quân chính phủ FARDC & Dân quân Mai-Mai",
        "casualties": "Tâm chấn khủng hoảng nhân đạo và di tản hàng triệu người tại miền Đông Congo",
        "summary": "Điểm nóng xung đột khoáng sản chiến lược bậc nhất lục địa đen."
      }
    ],
    "mapConfig": {
      "center": [
        -2.5,
        23.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Vùng Kiểm soát Chính phủ Kinshasa & Liên minh Angola – Zimbabwe (Tây & Nam Congo)",
          "lat": -5.5,
          "lng": 19.5,
          "radiusKm": 520,
          "side": "A",
          "description": "Thủ đô Kinshasa, hành lang ra Đại Tây Dương và vùng mỏ đồng Katanga."
        },
        {
          "name": "Miền Đông & Bắc Congo do Phiến quân RCD / MLC cùng Rwanda – Uganda kiểm soát",
          "lat": 0.2,
          "lng": 27.5,
          "radiusKm": 480,
          "side": "B",
          "description": "Khu vực giàu mỏ vàng, kim cương và quặng điện tử Coltan."
        }
      ],
      "movements": [
        {
          "label": "08/1998: Cầu hàng không táo bạo từ Goma bay vọt 1.600 km sang căn cứ Kitona đánh vào Kinshasa",
          "from": [
            -1.658,
            29.22
          ],
          "to": [
            -5.88,
            12.45
          ],
          "side": "B",
          "year": "08/1998"
        },
        {
          "label": "08/1998: Quân thiết giáp & không quân Angola từ Cabinda/Luanda tiến lên giải vây Kinshasa",
          "from": [
            -8.83,
            13.23
          ],
          "to": [
            -4.325,
            15.322
          ],
          "side": "A",
          "year": "08/1998"
        }
      ]
    }
  }
];

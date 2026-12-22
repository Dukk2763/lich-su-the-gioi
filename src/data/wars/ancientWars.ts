import { WarRecord } from '../../types/history';

export const ANCIENT_WARS: WarRecord[] = [
  {
    "id": "jebel-sahaba",
    "name": "Xung Đột Vũ Trang Jebel Sahaba (Thời Đồ Đá)",
    "englishName": "Jebel Sahaba Prehistoric Conflict (Site 117)",
    "eraId": "stone-age",
    "scale": "micro",
    "region": "Đông Bắc Phi (Thung lũng sông Nile, Sudan)",
    "startYear": -11500,
    "endYear": -11500,
    "dateDisplay": "~11.500 TCN (Cuối Đồ Đá Cũ / Đồ Đá Giữa)",
    "durationDisplay": "Nhiều đợt tập kích kéo dài vài tuần – vài tháng",
    "durationDays": 30,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Các thị tộc săn bắt - đánh cá Văn hóa Qadan (Bờ Đông Nile)",
        "badge": "Thị tộc Qadan A",
        "commanders": [
          "Thủ lĩnh thị tộc săn bắt tiền sử (vô danh)"
        ],
        "troopStrength": "~80 – 150 chiến binh bộ lạc",
        "casualties": "Chưa xác định (bên tiến công/tập kích bằng cung tên vi thạch)",
        "equipmentLosses": "Hàng trăm mảnh tước đá lửa gắn đầu mũi tên gãy trong hài cốt"
      },
      "sideB": {
        "name": "Cộng đồng cư dân bản địa Jebel Sahaba (Nghĩa địa 117)",
        "badge": "Cộng đồng Site 117",
        "commanders": [
          "Trưởng lão cộng đồng định cư ven sông"
        ],
        "troopStrength": "~100 – 200 thành viên thị tộc (cả nam, nữ và trẻ em)",
        "casualties": "Ít nhất 61 người được chôn cất; >27 bộ hài cốt (45%) mang vết thương vũ khí trực tiếp, tổng cộng >100 vết đâm/bắn trên xương",
        "equipmentLosses": "Mất bãi ngư trường và dải đất ven sông màu mỡ hiếm hoi"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~200 – 350 người tham gia giao tranh",
      "troopsNumeric": 300,
      "totalDeathsEstimate": "61+ người (theo di cốt khai quật, thực tế có thể ~100+)",
      "deathsNumeric": 80,
      "civilianToll": "Bao gồm cả phụ nữ và trẻ em bị trúng mũi tên đá lửa",
      "materialAndEconomicCost": "Tranh chấp sinh tồn nguồn cá, nước ngọt và bãi bồi sông Nile cuối Kỷ Băng Hà (sự kiện lạnh Younger Dryas)",
      "dailyDeathRateEstimate": "~2 – 3 người/ngày giao tranh (tương đương 20–30% dân số toàn thị tộc!)"
    },
    "weaponsAndTactics": [
      "Cung tên gắn mảnh tước đá vi thạch (microliths) sắc nhọn gây xuất huyết sâu",
      "Giáo phóng gỗ gắn mũi đá lửa và chùy xương/đá đánh cận chiến",
      "Chiến thuật phục kích lặp đi lặp lại dọc bờ sông (phân tích năm 2021 chứng minh nhiều nạn nhân có vết thương cũ đã lành trước khi tử trận ở đợt tấn công sau)"
    ],
    "causes": "Biến đổi khí hậu khô lạnh cuối Thế Canh Tân khiến lưu vực sông Nile thu hẹp thành các đầm lầy biệt lập; các nhóm săn bắt - hái lượm Văn hóa Qadan buộc phải chiến đấu sinh tử để giành nguồn thực phẩm duy nhất.",
    "phases": [
      {
        "phaseTitle": "Các đợt đụng độ biên giới ngư trường",
        "period": "~11.500 TCN (Giai đoạn đầu)",
        "description": "Phân tích nhân chủng học pháp y (CNRS 2021) cho thấy nhiều bộ xương có vết mũi tên đá đã liền sẹo, chứng tỏ đây không phải một vụ thảm sát đơn lẻ mà là chuỗi giao tranh đột kích - trả đũa kéo dài."
      },
      {
        "phaseTitle": "Đợt tập kích hủy diệt tại Khúc quanh Wadi Halfa",
        "period": "~11.500 TCN (Cao trào)",
        "description": "Các đợt mưa tên gắn đá mảnh bắn từ nhiều góc độ khiến hàng chục thành viên cộng đồng tử vong, một số thi hài vẫn còn tới 19 mảnh đá lửa găm trong khung xương chậu và đốt sống."
      }
    ],
    "outcome": "Cộng đồng cư trú tại Địa điểm 117 chịu tổn thất nhân mạng nặng nề và rút khỏi khu vực; di chỉ bị cát sa mạc và trầm tích sông Nile vùi lấp cho tới khi nhà khảo cổ Fred Wendorf khai quật năm 1965.",
    "historicalImpact": "Bác bỏ giả thuyết rằng chiến tranh chỉ mới xuất hiện sau khi có nông nghiệp và nhà nước: Jebel Sahaba là bằng chứng khảo cổ lâu đời nhất thế giới về chiến tranh liên cộng đồng có tổ chức ngay từ Thời kỳ Đồ Đá.",
    "keyBattles": [
      {
        "name": "Giao tranh Nghĩa địa 117 (Jebel Sahaba, gần Wadi Halfa)",
        "date": "~11.500 TCN",
        "lat": 21.97,
        "lng": 31.37,
        "combatants": "Các nhóm săn bắt Văn hóa Qadan lưu vực Nile",
        "casualties": "61 bộ hài cốt khai quật (ít nhất 41 bộ có vết chấn thương bạo lực rõ rệt theo tái giám định vi mô 2021)",
        "summary": "Địa điểm chiến trường thời Đồ Đá cổ nhất nhân loại, hiện lưu giữ hiện vật tại Bảo tàng Anh (British Museum)."
      }
    ],
    "mapConfig": {
      "center": [
        21.95,
        31.35
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Vùng sinh tồn khúc quanh sông Nile (Wadi Halfa)",
          "lat": 21.97,
          "lng": 31.37,
          "radiusKm": 45,
          "side": "contested",
          "description": "Dải ốc đảo hẹp nơi các thị tộc săn bắt Qadan tranh giành bãi cá và thú rừng."
        }
      ],
      "movements": [
        {
          "label": "Mũi đột kích ven sông từ thượng nguồn Nubia",
          "from": [
            21.4,
            31.05
          ],
          "to": [
            21.97,
            31.37
          ],
          "side": "A",
          "year": "~11.500 TCN"
        }
      ]
    }
  },
  {
    "id": "battle-of-megiddo",
    "name": "Chiến Dịch Canaan & Trận Megiddo",
    "englishName": "Battle of Megiddo (Canaan Campaign of Thutmose III)",
    "eraId": "bronze-river",
    "scale": "regional",
    "region": "Cận Đông / Levant (Israel ngày nay)",
    "startYear": -1457,
    "endYear": -1457,
    "dateDisplay": "Tháng 4 – Tháng 11 năm 1457 TCN",
    "durationDisplay": "1 ngày quyết chiến + 7 tháng vây thành",
    "durationDays": 215,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Tân Vương quốc Ai Cập (Vương triều thứ 18)",
        "badge": "Đế quốc Ai Cập",
        "commanders": [
          "Pharaoh Thutmose III (\"Napoleon của Ai Cập cổ đại\")",
          "Tướng quân Djehuty (Cận thần Thutmose III)",
          "Đội trưởng Cận vệ Amenemhab"
        ],
        "troopStrength": "10.000 – 20.000 quân (bộ binh khiên-rìu đồng khopesh & ~1.000 chiến xa)",
        "casualties": "Thấp (~vài trăm thương vong nhờ yếu tố bất ngờ chiến thuật)",
        "equipmentLosses": "Không đáng kể"
      },
      "sideB": {
        "name": "Liên minh 330 Vương hầu Canaan do Kadesh & Megiddo đứng đầu (Mitanni hậu thuẫn)",
        "badge": "Liên minh Canaan",
        "commanders": [
          "Vua xứ Kadesh",
          "Vua xứ Megiddo",
          "Vua Durusha Xứ Kadesh (Minh chủ Liên minh)"
        ],
        "troopStrength": "10.000 – 15.000 bộ binh & ~1.000 chiến xa",
        "casualties": "Biên niên sử Đền Karnak ghi chính xác: 83 tử trận tại trận địa mở, 340 bị bắt sống ngay ngày đầu, toàn bộ thành đầu hàng sau 7 tháng",
        "equipmentLosses": "Mất 924 chiến xa (gồm 2 chiến xa dát vàng của hai vua), 2.041 con ngựa, 200 bộ giáp đồng, 1.929 gia súc lớn và >20.000 gia súc nhỏ"
      }
    },
    "stats": {
      "totalTroopsMobilized": "20.000 – 35.000 quân",
      "troopsNumeric": 28000,
      "totalDeathsEstimate": "~1.000 – 2.500 người (gồm chết đói khi vây thành)",
      "deathsNumeric": 1800,
      "civilianToll": "Cư dân thành Megiddo chịu nạn đói 7 tháng nhưng được Thutmose III tha mạng sau khi tuyên thệ thần phục",
      "materialAndEconomicCost": "Ai Cập thu 207.300 bao lúa mì từ cánh đồng thung lũng Jezreel làm chiến phí",
      "dailyDeathRateEstimate": "~8 – 12 người/ngày toàn chiến dịch"
    },
    "weaponsAndTactics": [
      "Chiến xa hai bánh nhẹ Ai Cập cơ động cao kết hợp cung tổng hợp (composite bow)",
      "Đao lưỡi liềm đồng Khopesh và rìu chiến xuyên giáp vảy đồng",
      "Hành quân táo bạo xuyên qua hẻm núi hẹp Aruna bất chấp lời khuyên an toàn của các tướng lĩnh để đánh úp sườn đối phương",
      "Xây dựng chiến lũy gỗ bao vây kép (\"Bức tường Thutmose vây hãm người châu Á\") quanh thành Megiddo"
    ],
    "causes": "Sau khi Nữ hoàng Hatshepsut qua đời, liên minh các thành bang Canaan do Vua xứ Kadesh cầm đầu nổi dậy tại giao lộ thương mại chiến lược Megiddo nhằm lật đổ quyền bá chủ của Ai Cập ở Levant.",
    "phases": [
      {
        "phaseTitle": "Cuộc hành quân mạo hiểm qua đèo Aruna",
        "period": "Tháng 4 – 5/1457 TCN",
        "description": "Bác bỏ 2 tuyến đường rộng nhưng đã bị địch phục sẵn ở Taanach và Yokneam, Thutmose III tự mình dẫn đầu đoàn quân đi hàng một xuyên qua khe núi hẹp Aruna, xuất hiện bất ngờ ngay trước thành Megiddo."
      },
      {
        "phaseTitle": "Đòn xung kích chiến xa hình bán nguyệt & 7 tháng vây hãm",
        "period": "Tháng 5 – 11/1457 TCN",
        "description": "Đội hình cánh cung của Ai Cập nghiền nát liên quân Canaan khiến các vua Canaan phải bỏ lại chiến xa vàng, được kéo bằng quần áo lên tường thành. Vì quân Ai Cập mải thu chiến lợi phẩm, thành Megiddo kịp đóng cổng và cầm cự thêm 7 tháng trước khi đầu hàng."
      }
    ],
    "outcome": "Chiến thắng hoàn toàn của Tân Vương quốc Ai Cập; các vương hầu Canaan tuyên thệ trung thành và gửi hoàng tử về Thebes làm con tin giáo dục theo văn hóa Ai Cập.",
    "historicalImpact": "Trận đánh đầu tiên trong lịch sử nhân loại được viên thư lại quân sự Tjaneni ghi chép trực tiếp bằng số liệu định lượng chi tiết trên vách Đền Amun tại Karnak; địa danh Megiddo (Har-Megiddo) về sau trở thành biểu tượng \"Armageddon\" trong Sách Khải Huyền.",
    "keyBattles": [
      {
        "name": "Hành quân vượt hẻm núi Aruna (Wadi Ara)",
        "date": "Tháng 5/1457 TCN",
        "lat": 32.51,
        "lng": 35.1,
        "combatants": "Quân tiên phong Thutmose III",
        "casualties": "Không tổn thất do đối phương không ngờ tới",
        "summary": "Đòn cơ động chiến dịch kinh điển đầu tiên trong lịch sử quân sự cổ đại."
      },
      {
        "name": "Trận cánh đồng & Vây hãm thành Megiddo",
        "date": "Tháng 5 – 11/1457 TCN",
        "lat": 32.585,
        "lng": 35.184,
        "combatants": "~15.000 quân Ai Cập vs ~12.000 liên quân Canaan",
        "casualties": "83 tử trận ban đầu, 340 tù binh, thu 924 chiến xa",
        "summary": "Mở đầu đế chế Ai Cập vươn tới tận bờ sông Euphrates."
      }
    ],
    "mapConfig": {
      "center": [
        32.1,
        34.8
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Hành lang ven biển Ai Cập – Gaza",
          "lat": 31.5,
          "lng": 34.46,
          "radiusKm": 55,
          "side": "A",
          "description": "Bàn đạp hậu cần của quân viễn chinh Thutmose III."
        },
        {
          "name": "Thung lũng Jezreel & Thành Megiddo",
          "lat": 32.585,
          "lng": 35.184,
          "radiusKm": 45,
          "side": "B",
          "description": "Nút giao thông huyết mạch nối Ai Cập với Lưỡng Hà và Tiểu Á."
        }
      ],
      "movements": [
        {
          "label": "Thutmose III hành quân từ pháo đài Tjaru qua Gaza tới Yehem",
          "from": [
            30.9,
            32.3
          ],
          "to": [
            32.38,
            35.02
          ],
          "side": "A",
          "year": "1457 TCN"
        },
        {
          "label": "Đột phá hẻm núi Aruna đánh thẳng vào Megiddo",
          "from": [
            32.38,
            35.02
          ],
          "to": [
            32.585,
            35.184
          ],
          "side": "A",
          "year": "1457 TCN"
        }
      ]
    }
  },
  {
    "id": "egyptian-hittite-kadesh",
    "name": "Chiến Tranh Ai Cập – Hittite & Trận Kadesh",
    "englishName": "Battle of Kadesh (Egyptian–Hittite War)",
    "eraId": "bronze-river",
    "scale": "regional",
    "region": "Syria / Cận Đông (Sông Orontes)",
    "startYear": -1274,
    "endYear": -1259,
    "dateDisplay": "Tháng 5/1274 TCN (Hòa ước năm 1259 TCN)",
    "durationDisplay": "Trận quyết chiến 2 ngày (xung đột biên giới 15 năm)",
    "durationDays": 5475,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Tân Vương quốc Ai Cập (Vương triều thứ 19)",
        "badge": "Ai Cập (Ramesses II)",
        "commanders": [
          "Pharaoh Ramesses II Đại đế",
          "Thái tử Amun-her-khepeshef",
          "Chỉ huy Quân đoàn Cứu viện Ne'arin"
        ],
        "troopStrength": "20.000 bộ binh (4 quân đoàn Amun, Ra, Ptah, Set + viện binh Ne'arin) & 2.000 chiến xa nhẹ (4.000 kỵ thủ/xạ thủ)",
        "casualties": "Nặng nề ở Quân đoàn Ra & một phần Quân đoàn Amun (~3.000 – 5.000 thương vong ước tính)",
        "equipmentLosses": "Hàng trăm chiến xa Quân đoàn Ra bị phá hủy trong đợt phục kích đầu tiên"
      },
      "sideB": {
        "name": "Đế quốc Hittite & 19 nước chư hầu Tiểu Á - Syria",
        "badge": "Đế quốc Hittite",
        "commanders": [
          "Đại vương Muwatalli II",
          "Hoàng đệ Hattusili (sau là Hattusili III)",
          "Phó vương Sahurunuwa Xứ Carchemish",
          "Vua Talmi-Sharruma Xứ Aleppo"
        ],
        "troopStrength": "37.000 bộ binh & 3.500 chiến xa hạng nặng 3 người lái (10.500 quân chiến xa)",
        "casualties": "Tổn thất lớn lực lượng chiến xa và nhiều quý tộc chỉ huy bị đẩy xuống sông Orontes (~4.000 – 6.000 thương vong)",
        "equipmentLosses": "Hơn 1.000 chiến xa hạng nặng bị loại khỏi vòng chiến hoặc kẹt bên bờ sông Orontes"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~73.000 quân nhân & 5.500 – 6.000 chiến xa",
      "troopsNumeric": 73000,
      "totalDeathsEstimate": "~8.000 – 12.000 tử trận qua chiến dịch và các đợt giao tranh biên giới",
      "deathsNumeric": 10000,
      "civilianToll": "Thấp (giao tranh chủ yếu là hội chiến quy ước ngoài thành Kadesh)",
      "materialAndEconomicCost": "Trận chiến cơ giới chiến xa tốn kém nhất Thời đại Đồ Đồng (mỗi cỗ chiến xa tương đương xe tăng chủ lực thời cổ đại)",
      "dailyDeathRateEstimate": "~2.000 – 3.000 thương vong/ngày trong 2 ngày cao điểm tại Kadesh"
    },
    "weaponsAndTactics": [
      "Chiến xa nhẹ 2 người Ai Cập (1 lái, 1 cung thủ) cơ động linh hoạt đối đầu Chiến xa nặng 3 người Hittite (1 lái, 1 cầm khiên, 1 đâm giáo dài)",
      "Hoạt động phản gián tình báo sớm nhất lịch sử: Muwatalli II cài 2 gián điệp người Shasu giả hàng để đánh lừa Ramesses II rằng quân Hittite còn cách 200 km ở Aleppo",
      "Chiến thuật phản kích dọc bờ sông tận dụng viện binh Ne'arin cập cảng Amurru đúng thời điểm nguy cấp"
    ],
    "causes": "Tranh giành quyền bá chủ vùng đệm Amurru và pháo đài chiến lược Kadesh (Syria) giữa hai siêu cường lớn nhất Hậu kỳ Đồ Đồng là Ai Cập và Hittite.",
    "phases": [
      {
        "phaseTitle": "Bẫy tình báo & Đòn phục kích vượt sông Orontes",
        "period": "Ngày 1 – Trưa tháng 5/1274 TCN",
        "description": "Tin lời gián điệp giả, Ramesses II thúc Quân đoàn Amun tiến quá nhanh lên cắm trại tây bắc Kadesh. 2.500 chiến xa Hittite ẩn sau thành bất ngờ vượt sông Orontes cắt đôi và đánh tan Quân đoàn Ra đang hành quân phía sau, rồi tràn thẳng vào trại hoàng gia Ai Cập."
      },
      {
        "phaseTitle": "Phản kích tuyệt vọng của Ramesses II & Cứu viện Ne'arin",
        "period": "Chiều Ngày 1 – Ngày 2",
        "description": "Khi quân Hittite mải cướp trại, Ramesses II tập hợp lực lượng cận vệ phản công liên tiếp 6 đợt, đúng lúc đạo quân tinh nhuệ Ne'arin từ hướng biển kéo tới và Quân đoàn Ptah tiến lên từ phía nam, dồn chiến xa nặng Hittite xuống sông Orontes."
      },
      {
        "phaseTitle": "Thế bế tắc chiến lược & Hiệp ước Hòa bình Vĩnh cửu",
        "period": "1274 – 1259 TCN",
        "description": "Ai Cập giữ vững chiến trường nhưng không đủ sức công hạ thành Kadesh; Hittite bảo toàn được Syria. Năm 1259 TCN, hai đế quốc ký Hiệp ước Hòa bình Ai Cập - Hittite."
      }
    ],
    "outcome": "Hòa về chiến thuật tại Kadesh, thắng lợi chiến lược phòng thủ cho Hittite (giữ được Kadesh và Amurru); hai bên ký Hiệp ước Hòa bình song ngữ Ai Cập – Hittite (1259 TCN).",
    "historicalImpact": "Là trận chiến xa lớn nhất từng diễn ra trong lịch sử nhân loại (~6.000 chiến xa) và sản sinh văn bản Hiệp ước Hòa bình Quốc tế cổ nhất thế giới còn lưu giữ nguyên bản (bản sao đất nung trưng bày tại trụ sở Liên Hợp Quốc ở New York).",
    "keyBattles": [
      {
        "name": "Trận chiến xa Kadesh bên sông Orontes",
        "date": "Tháng 5/1274 TCN",
        "lat": 34.558,
        "lng": 36.519,
        "combatants": "24.000 quân Ai Cập (2.000 chiến xa) vs 47.500 quân Hittite (3.500 chiến xa)",
        "casualties": "~7.000 – 10.000 thương vong cả hai phía",
        "summary": "Cuộc đụng độ thiết kỵ lớn nhất thời Cổ đại Đồ Đồng."
      }
    ],
    "mapConfig": {
      "center": [
        33.8,
        35.8
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Lãnh thổ kiểm soát Bắc Syria của Hittite",
          "lat": 35.5,
          "lng": 36.8,
          "radiusKm": 110,
          "side": "B",
          "description": "Vùng hậu phương của Đại vương Muwatalli II kéo dài từ Tiểu Á xuống Aleppo."
        },
        {
          "name": "Vùng bảo hộ Nam Levant của Ai Cập",
          "lat": 32.5,
          "lng": 35.2,
          "radiusKm": 110,
          "side": "A",
          "description": "Các tỉnh Canaan thuộc quyền kiểm soát của Tân Vương quốc Ai Cập."
        },
        {
          "name": "Chiến trường Kadesh & Hành lang Amurru",
          "lat": 34.558,
          "lng": 36.519,
          "radiusKm": 55,
          "side": "contested",
          "description": "Khu vực quyết chiến của 5.500+ chiến xa bên bờ sông Orontes."
        }
      ],
      "movements": [
        {
          "label": "4 Quân đoàn Ramesses II hành quân từ Bắc Ai Cập lên Kadesh",
          "from": [
            30.8,
            32.3
          ],
          "to": [
            34.558,
            36.519
          ],
          "side": "A",
          "year": "1274 TCN"
        },
        {
          "label": "Đạo quân Ne'arin cơ động từ bờ biển Amurru ứng cứu",
          "from": [
            34.65,
            35.98
          ],
          "to": [
            34.558,
            36.519
          ],
          "side": "A",
          "year": "1274 TCN"
        },
        {
          "label": "Đại quân Muwatalli II tiến xuống từ Anatolia qua Aleppo",
          "from": [
            36.2,
            37.15
          ],
          "to": [
            34.558,
            36.519
          ],
          "side": "B",
          "year": "1274 TCN"
        }
      ]
    }
  },
  {
    "id": "trojan-war",
    "name": "Chiến Tranh Thành Troy & Khủng Hoảng Cuối Thời Đồ Đồng",
    "englishName": "Trojan War & Late Bronze Age Aegean Conflict",
    "eraId": "bronze-river",
    "scale": "regional",
    "region": "Tây Bắc Tiểu Á & Biển Aegean (Thổ Nhĩ Kỳ – Hy Lạp)",
    "startYear": -1194,
    "endYear": -1184,
    "dateDisplay": "~1194 – 1184 TCN (Niên đại Eratosthenes & tầng khảo cổ Troia VIIa)",
    "durationDisplay": "~10 năm (theo truyền thống sử thi & xung đột nhiều đợt)",
    "durationDays": 3650,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Liên minh các Vương quốc Hy Lạp Mycenae (Achaeans)",
        "badge": "Liên minh Mycenae",
        "commanders": [
          "Vua Agamemnon xứ Mycenae",
          "Achilles",
          "Odysseus",
          "Diomedes (theo truyền thống Iliad)",
          "Vua Menelaus Xứ Sparta",
          "Đại Dũng sĩ Ajax (Telamonian Ajax)",
          "Patroclus",
          "Vua Nestor Xứ Pylos"
        ],
        "troopStrength": "Sử thi Homer: 1.186 chiến thuyền (~50.000–100.000 quân); Ước tính khảo cổ học hiện đại: ~10.000 – 25.000 quân viễn chinh hải - bộ",
        "casualties": "Nặng nề do giao tranh kéo dài và dịch bệnh tại trại ven biển",
        "equipmentLosses": "Nhiều chiến thuyền gỗ mái chèo tổn thất khi vượt biển Aegean"
      },
      "sideB": {
        "name": "Thành bang Wilusa / Troia (Troy) & Các đồng minh Anatolia",
        "badge": "Thành Troia (Wilusa)",
        "commanders": [
          "Vua Priam (tài liệu Hittite nhắc tới vua Alaksandu xứ Wilusa)",
          "Thái tử Hector",
          "Aeneas",
          "Hoàng tử Paris (Alexander)",
          "Vua Sarpedon Xứ Lycia",
          "Vua Memnon (Quân cứu viện Đông Phương)"
        ],
        "troopStrength": "Ước tính khảo cổ đô thị Troia VIh/VIIa: dân số 5.000 – 10.000 người, lực lượng phòng thủ + đồng minh Tiểu Á ~8.000 – 15.000 quân",
        "casualties": "Thành trì bị thiêu rụi và cướp phá nặng nề (tầng Troia VIIa ~1180 TCN chứa tro cháy, đầu mũi tên đồng và hài cốt chưa chôn cất)",
        "equipmentLosses": "Toàn bộ hệ thống tường thành đá nghiêng và khu nội thành bị tàn phá"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~20.000 – 40.000 quân (thực tế lịch sử) / >130.000 (truyền thuyết sử thi)",
      "troopsNumeric": 30000,
      "totalDeathsEstimate": "~10.000 – 20.000 người (khảo cổ ước tính)",
      "deathsNumeric": 15000,
      "civilianToll": "Cư dân thành Troia VIIa bị tàn sát hoặc bắt làm nô lệ khi thành thất thủ",
      "materialAndEconomicCost": "Sự hủy diệt trạm thu phí hải thương giàu có kiểm soát cửa ngõ eo biển Dardanelles vào Biển Đen",
      "dailyDeathRateEstimate": "Giao tranh theo mùa biển êm quanh đồng bằng Scamander"
    },
    "weaponsAndTactics": [
      "Giáp đồng toàn thân kiểu Dendra, mũ nanh lợn rừng Mycenae, khiên số 8 và giáo đồng dài",
      "Tàu chiến 50 mái chèo (Penteconter) đổ bộ lập doanh trại kiên cố trên bờ biển Hellespont",
      "Phòng thủ thành đá vát nghiêng chống động đất/thang vây kết hợp hào cắt ngang chống chiến xa ở ngoại ô thành Hạ Troia (khai quật bởi Manfred Korfmann)"
    ],
    "causes": "Truyền thuyết thần thoại gắn với vụ hoàng tử Paris bắt cóc hoàng hậu Helen xứ Sparta; dưới góc độ địa chính trị và văn thư ngoại giao Hittite (thư Tawagalawa về xung đột giữa Ahhiyawa/Mycenae và Wilusa/Troia), nguyên nhân cốt lõi là cuộc tranh giành tuyến hàng hải độc quyền qua eo biển Hellespont (Dardanelles) giàu thiếc, vàng và ngũ cốc.",
    "phases": [
      {
        "phaseTitle": "Đổ bộ bờ biển Hellespont & Phong tỏa ngoại vi",
        "period": "Giai đoạn đầu (~1194 – 1186 TCN)",
        "description": "Hạm đội Mycenae xuất phát từ vịnh Aulis, đổ bộ lên đồng bằng sông Scamander và đánh chiếm các đảo/thành phụ cận ở Troad để cắt nguồn tiếp tế cho thành Troia kiên cố."
      },
      {
        "phaseTitle": "Sự sụp đổ của tầng Troia VIIa",
        "period": "~1184 / 1180 TCN",
        "description": "Khảo cổ học tại đồi Hisarlik xác nhận cư dân Troia VIIa đã phải tích trữ vại lương thực khổng lồ chôn dưới sàn nhà chứng tỏ một cuộc vây hãm dài ngày, kết thúc bằng hỏa hoạn toàn diện, mũi tên đồng găm trên phố và sự suy tàn của cả bên thắng lẫn bên bại trong cơn bão Sụp đổ cuối Thời Đồ Đồng."
      }
    ],
    "outcome": "Thành Troia (tầng VIIa) bị công phá và thiêu hủy; tuy nhiên ngay sau đó chính các cung điện Mycenae (Mycenae, Pylos, Tiryns) tại Hy Lạp cũng sụp đổ dây chuyền trong thế kỷ 12 TCN.",
    "historicalImpact": "Trở thành nền tảng văn hóa tối thượng của văn minh phương Tây thông qua hai bộ sử thi Iliad và Odyssey của Homer, đồng thời khép lại Kỷ nguyên Anh hùng Thời Đồ Đồng.",
    "keyBattles": [
      {
        "name": "Các trận đánh đồng bằng sông Scamander & Vây hãm đồi Hisarlik (Troia)",
        "date": "~1190 – 1184 TCN",
        "lat": 39.957,
        "lng": 26.239,
        "combatants": "Liên quân Mycenae vs Thành bang Wilusa/Troia",
        "casualties": "Hàng vạn thương vong và sự sụp đổ hoàn toàn của đô thị Troia VIIa",
        "summary": "Tọa độ khảo cổ thực tế tại Çanakkale, Thổ Nhĩ Kỳ (Di sản Thế giới UNESCO)."
      }
    ],
    "mapConfig": {
      "center": [
        38.7,
        24.5
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Trung tâm các Vương quốc Mycenae (Peloponnese & Boeotia)",
          "lat": 37.73,
          "lng": 22.75,
          "radiusKm": 120,
          "side": "A",
          "description": "Liên minh các thành trì Mycenae, Argos, Sparta, Pylos."
        },
        {
          "name": "Thành Troia (Hisarlik) & Cửa ngõ eo biển Dardanelles",
          "lat": 39.957,
          "lng": 26.239,
          "radiusKm": 75,
          "side": "B",
          "description": "Pháo đài kiểm soát luồng gió và hải lưu nối Địa Trung Hải với Biển Đen."
        }
      ],
      "movements": [
        {
          "label": "Hạm đội Mycenae tập kết tại cảng Aulis vượt biển Aegean tới Troia",
          "from": [
            38.43,
            23.6
          ],
          "to": [
            39.957,
            26.239
          ],
          "side": "A",
          "year": "~1194 TCN"
        }
      ]
    }
  },
  {
    "id": "greco-persian-wars",
    "name": "Chiến Tranh Hy Lạp – Ba Tư",
    "englishName": "Greco-Persian Wars",
    "eraId": "classical",
    "scale": "major",
    "region": "Hy Lạp, Biển Aegean & Tiểu Á",
    "startYear": -499,
    "endYear": -449,
    "dateDisplay": "499 TCN – 449 TCN",
    "durationDisplay": "50 năm (cao điểm hai cuộc viễn chinh 490 TCN & 480–479 TCN)",
    "durationDays": 18250,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Liên minh các Thành bang Hy Lạp (Athens, Sparta, Corinth, Plataea...)",
        "badge": "Liên minh Hy Lạp",
        "commanders": [
          "Miltiades",
          "Vua Leonidas I (Sparta)",
          "Themistocles (Athens)",
          "Pausanias",
          "Cimon",
          "Đô đốc Sparta Eurybiades",
          "Aristides \"Người Công Chính\"",
          "Vua Sparta Leotychidas II & Xanthippus",
          "Tư lệnh Callimachus (Trận Marathon)"
        ],
        "troopStrength": "Marathon: ~10.000–11.000 quân; Thermopylae: ~7.000 quân; Salamis: 371 tàu Trireme; Plataea: ~38.700 hoplite & ~40.000 quân nhẹ",
        "casualties": "~40.000 – 60.000 quân nhân & thủy thủ trong toàn bộ 50 năm chiến tranh (Marathon: chỉ 192 người Athens tử trận; Thermopylae: ~2.000–4.000 tử trận)",
        "equipmentLosses": "~100+ tàu chiến Trireme tại Artemisium, Salamis và chiến dịch Ai Cập"
      },
      "sideB": {
        "name": "Đế quốc Ba Tư Achaemenid (Siêu cường lớn nhất thế giới cổ đại thời điểm đó)",
        "badge": "Đế quốc Achaemenid",
        "commanders": [
          "Hoàng đế Darius I Đại đế",
          "Hoàng đế Xerxes I",
          "Mardonius",
          "Datis",
          "Artemisia I",
          "Thống chế Ba Tư Artaphernes",
          "Tư lệnh Đội Quân Bất Tử Hydarnes",
          "Danh tướng Ba Tư Artabazus I",
          "Hoàng đệ Đô đốc Achaemenes & Ariabignes"
        ],
        "troopStrength": "Sử gia hiện đại ước tính đạo quân Xerxes (480 TCN): ~150.000 – 300.000 bộ-kỵ binh & 600 – 1.207 tàu chiến (Herodotus chép cường điệu 2,6 triệu)",
        "casualties": "~150.000 – 250.000 binh sĩ và thủy thủ tử trận, chết đuối hoặc chết vì dịch bệnh trong rút quân (Marathon: ~6.400 tử trận; Salamis: >200–300 tàu chìm)",
        "equipmentLosses": "Hơn 500–700 chiến thuyền Phoenicia/Ai Cập bị đánh chìm hoặc bão phá hủy"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~400.000 – 550.000 quân qua các chiến dịch",
      "troopsNumeric": 450000,
      "totalDeathsEstimate": "~200.000 – 300.000 người (quân sự và dân thường các thành bị đốt như Miletus, Athens)",
      "deathsNumeric": 250000,
      "civilianToll": "Thành Athens bị quân Xerxes sơ tán và thiêu rụi năm 480 TCN; Miletus và Eretria bị phá hủy và lưu đày dân cư",
      "materialAndEconomicCost": "Ba Tư xây cầu phao kép dài >1,2 km bắc qua eo biển Hellespont và đào kênh cắt bán đảo Athos dài 2 km",
      "dailyDeathRateEstimate": "Cao điểm tại Salamis & Plataea: >20.000 – 40.000 người tử trận trong một ngày quyết chiến"
    },
    "weaponsAndTactics": [
      "Đội hình phương trận Phalanx của lính bộ binh nặng Hoplite (khiên tròn đồng Aspis nặng 7 kg, giáo Dory dài 2,5 m, giáp ngực đồng)",
      "Chiến thuyền 3 tầng chèo Trireme (170 tay chèo) gắn mũi đâm bọc đồng (ram) lao húc tốc độ 9–10 hải lý/giờ",
      "Đội quân Bất Tử (10.000 tinh binh Ba Tư) sử dụng cung tên mật độ cao, kỵ binh Media và khiên liễu đan nhẹ nhưng thiếu giáp nặng khi cận chiến trong địa hình hẹp"
    ],
    "causes": "Các thành bang Hy Lạp vùng Ionia (Tiểu Á) nổi dậy chống sự cai trị của Đế quốc Ba Tư (499 TCN) và nhận viện trợ tàu chiến từ Athens & Eretria, dẫn đến quyết tâm trừng phạt và thôn tính toàn bộ Hy Lạp lục địa của Hoàng đế Darius I và con trai là Xerxes I.",
    "phases": [
      {
        "phaseTitle": "Khởi nghĩa Ionia & Chiến thắng Marathon (499 – 490 TCN)",
        "period": "499 – 490 TCN",
        "description": "Sau khi dập tắt khởi nghĩa Ionia, Darius I cử hạm đội đổ bộ lên vịnh Marathon (490 TCN). Tướng Miltiades kéo mỏng trung tâm, tăng cường hai cánh chạy xung phong bao vây tiêu diệt 6.400 quân Ba Tư trong khi Athens chỉ mất 192 chiến sĩ."
      },
      {
        "phaseTitle": "Đại viễn chinh của Xerxes I: Thermopylae & Hải chiến Salamis (480 TCN)",
        "period": "480 TCN",
        "description": "Vua Leonidas cùng 300 chiến binh Sparta, 700 quân Thespiae và 400 quân Thebes tử thủ 3 ngày ở hẻm núi Thermopylae để cầm chân đại quân Xerxes. Sau khi Athens bị đốt, Themistocles nhử hạm đội khổng lồ Ba Tư vào eo biển hẹp Salamis và đánh tan tành hải quân địch."
      },
      {
        "phaseTitle": "Quyết chiến Plataea, Mycale & Hòa ước Callias (479 – 449 TCN)",
        "period": "479 – 449 TCN",
        "description": "Năm 479 TCN, liên quân Hy Lạp do Pausanias chỉ huy đánh bại và giết thống chế Mardonius tại Plataea, chấm dứt vĩnh viễn mưu đồ xâm lược châu Âu của Ba Tư; Liên minh Delos tiếp tục phản công giải phóng bờ biển Aegean."
      }
    ],
    "outcome": "Chiến thắng chiến lược của Liên minh các thành bang Hy Lạp; Đế quốc Ba Tư rút khỏi toàn bộ Hy Lạp lục địa, biển Aegean và công nhận quyền tự chủ của các thành bang Ionia (Hòa ước Callias 449 TCN).",
    "historicalImpact": "Bảo vệ sự tồn tại độc lập của nền văn minh Hy Lạp cổ điển ngay trước Thế kỷ Hoàng kim Pericles — cái nôi khai sinh dân chủ, kịch nghệ, sử học (Herodotus, Thucydides), kiến trúc Parthenon và triết học Socrates - Plato - Aristotle.",
    "keyBattles": [
      {
        "name": "Trận Marathon",
        "date": "Tháng 9/490 TCN",
        "lat": 38.118,
        "lng": 23.978,
        "combatants": "10.000 quân Athens & 1.000 quân Plataea vs ~25.000 quân Ba Tư",
        "casualties": "192 quân Athens, 11 quân Plataea vs ~6.400 quân Ba Tư tử trận",
        "summary": "Đánh bại cuộc đổ bộ đầu tiên của Ba Tư; nguồn cảm hứng cho cự ly chạy Marathon 42,195 km."
      },
      {
        "name": "Trận Hẻm núi Thermopylae",
        "date": "Tháng 8/480 TCN",
        "lat": 38.796,
        "lng": 22.536,
        "combatants": "~7.000 liên quân Hy Lạp (300 Sparta trụ lại cuối cùng) vs ~150.000+ quân Xerxes I",
        "casualties": "~2.000–4.000 quân Hy Lạp vs ~20.000 quân Ba Tư tử trận",
        "summary": "Biểu tượng bất tử của tinh thần chiến đấu bảo vệ quê hương trong địa hình hẹp."
      },
      {
        "name": "Hải chiến Eo biển Salamis",
        "date": "Tháng 9/480 TCN",
        "lat": 37.951,
        "lng": 23.568,
        "combatants": "371 tàu Trireme Hy Lạp vs ~600–800 tàu chiến Ba Tư",
        "casualties": "40 tàu Hy Lạp chìm vs ~200–300 tàu Ba Tư bị đánh chìm",
        "summary": "Bước ngoặt quyết định buộc Xerxes I phải rút đại bộ phận quân đội về châu Á."
      },
      {
        "name": "Trận Plataea",
        "date": "Tháng 8/479 TCN",
        "lat": 38.221,
        "lng": 23.273,
        "combatants": "~80.000 liên quân Hy Lạp vs ~70.000–120.000 quân Ba Tư của Mardonius",
        "casualties": "~1.360–10.000 Hy Lạp vs >50.000 quân Ba Tư tử trận (Mardonius tử thương)",
        "summary": "Trận hội chiến bộ binh xóa sổ hoàn toàn đạo quân viễn chinh Ba Tư trên đất châu Âu."
      }
    ],
    "mapConfig": {
      "center": [
        38.5,
        25
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Lãnh địa Liên minh Thành bang Hy Lạp (Attica & Peloponnese)",
          "lat": 37.9,
          "lng": 23.1,
          "radiusKm": 130,
          "side": "A",
          "description": "Trung tâm kháng chiến của Athens, Sparta và Corinth."
        },
        {
          "name": "Các tỉnh Satrapy Tiểu Á thuộc Đế quốc Ba Tư (Sardis)",
          "lat": 38.48,
          "lng": 28.04,
          "radiusKm": 180,
          "side": "B",
          "description": "Căn cứ tập kết hậu cần khổng lồ của Darius I và Xerxes I tại Tây Tiểu Á."
        }
      ],
      "movements": [
        {
          "label": "Hạm đội Darius I vượt biển Aegean đổ bộ lên Marathon (490 TCN)",
          "from": [
            37.5,
            27.3
          ],
          "to": [
            38.118,
            23.978
          ],
          "side": "B",
          "year": "490 TCN"
        },
        {
          "label": "Đại quân Xerxes I vượt cầu phao Hellespont tiến qua Thrace xuống Thermopylae",
          "from": [
            40.15,
            26.4
          ],
          "to": [
            38.796,
            22.536
          ],
          "side": "B",
          "year": "480 TCN"
        },
        {
          "label": "Hạm đội Liên minh Delos phản công giải phóng Ionia",
          "from": [
            37.95,
            23.65
          ],
          "to": [
            37.69,
            27.03
          ],
          "side": "A",
          "year": "479–449 TCN"
        }
      ]
    }
  },
  {
    "id": "alexander-conquests",
    "name": "Các Cuộc Chinh Phạt Của Alexander Đại Đế",
    "englishName": "Wars & Conquests of Alexander the Great",
    "eraId": "classical",
    "scale": "world",
    "region": "Hy Lạp, Tiểu Á, Ai Cập, Lưỡng Hà, Ba Tư, Trung Á & Tây Bắc Ấn Độ",
    "startYear": -334,
    "endYear": -323,
    "dateDisplay": "Mùa xuân 334 TCN – Tháng 6/323 TCN",
    "durationDisplay": "11 năm hành quân liên tục hơn 35.000 km",
    "durationDays": 4050,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương quốc Macedonia & Liên minh Corinth",
        "badge": "Đế quốc Macedonia",
        "commanders": [
          "Alexander III Đại đế",
          "Parmenion",
          "Hephaestion",
          "Ptolemy",
          "Seleucus",
          "Craterus",
          "Nhiếp chính Antipater",
          "Antigonus Độc Nhãn",
          "Cận vệ Lysimachus & Perdiccas",
          "Đô đốc Hải trình Nearchus & Cleitus Đen"
        ],
        "troopStrength": "Xuất phát năm 334 TCN: 43.000 bộ binh & 5.500 kỵ binh; tối đa ~75.000–120.000 quân khi bổ sung quân bản địa châu Á",
        "casualties": "~15.000 – 30.000 tử trận trong chiến đấu & thiệt hại nặng khi băng qua sa mạc Gedrosia (bất bại trong mọi trận hội chiến!)",
        "equipmentLosses": "Thấp đáng kinh ngạc so với quy mô chiến dịch xuyên 3 châu lục"
      },
      "sideB": {
        "name": "Đế quốc Ba Tư Achaemenid, Thành Týros, Các bộ lạc Sogdiana & Vương quốc Paurava (Ấn Độ)",
        "badge": "Ba Tư & Vương quốc Á châu",
        "commanders": [
          "Hoàng đế Darius III",
          "Bessus",
          "Spitamenes (Sogdiana)",
          "Vua Porus (Ấn Độ)",
          "Danh tướng Đánh thuê Memnon Xứ Rhodes",
          "Tổng trấn Mazaeus (Chỉ huy Cánh phải Gaugamela)",
          "Dũng tướng Ariobarzanes (\"Thermopylae Của Ba Tư\")"
        ],
        "troopStrength": "Ba Tư huy động tổng cộng >300.000 – 500.000 quân qua các chiến dịch; Vua Porus tại sông Hydaspes: ~34.000 quân & 200 voi chiến",
        "casualties": "~250.000 – 400.000 binh sĩ tử trận hoặc bị bắt (Gaugamela: ~40.000–90.000 thương vong; Týros: 8.000 chết, 30.000 bị bán làm nô lệ)",
        "equipmentLosses": "Toàn bộ ngân khố hoàng gia Ba Tư (180.000 talent bạc — tương đương hàng trăm tỷ USD), chiến xa lưỡi hái và hạm đội Phoenicia"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~500.000 – 650.000 quân trên toàn chiến trường từ Balkan tới sông Ấn",
      "troopsNumeric": 550000,
      "totalDeathsEstimate": "~300.000 – 500.000 người (quân nhân và dân cư các thành chống cự như Thebes, Týros, Gaza, Malli)",
      "deathsNumeric": 400000,
      "civilianToll": "Thành Thebes, Týros, Gaza và các thị tộc thung lũng sông Ấn chịu tàn sát khắc nghiệt khi từ chối đầu hàng; Persepolis bị thiêu hủy năm 330 TCN",
      "materialAndEconomicCost": "Lập hơn 20 thành phố mang tên Alexandria; giải phóng kho vàng bạc dự trữ của Ba Tư gây bùng nổ tiền tệ khắp Địa Trung Hải",
      "dailyDeathRateEstimate": "~90 – 120 người/ngày suốt 11 năm viễn chinh"
    },
    "weaponsAndTactics": [
      "Chiến thuật \"Đe và Búa\" (Hammer and Anvil): Phương trận Phalanx Macedonia cầm giáo Sarissa dài 5,5–6 m ghim chặt mặt trận địch (\"Cái Đe\"), trong khi Kỵ binh Chiến hữu (Companion Cavalry) do chính Alexander dẫn đầu đột kích chéo góc xé toạc điểm nối đội hình địch (\"Cái Búa\")",
      "Kỹ thuật công thành siêu việt: Đắp đê biển dài 800 m rộng 60 m nối đất liền ra đảo Týros kết hợp tháp công thành cao 50 m và máy bắn đá xoắn (torsion catapult)"
    ],
    "causes": "Thực hiện di nguyện của vua cha Philip II trả đũa các cuộc xâm lược Hy Lạp của Ba Tư thế kỷ trước và khát vọng chinh phục tới \"tận cùng thế giới\" của vị vua 22 tuổi Alexander.",
    "phases": [
      {
        "phaseTitle": "Giải phóng Tiểu Á, Đánh bại Darius III tại Issus & Công hạ đảo Týros (334 – 332 TCN)",
        "period": "334 – 332 TCN",
        "description": "Vượt Hellespont thắng trận Granicus (334 TCN), đánh tan đại quân do chính Hoàng đế Darius III chỉ huy tại dải đất hẹp Issus (333 TCN), công hạ pháo đài hải đảo Týros sau 7 tháng để khóa chặt biển Địa Trung Hải và tiến vào Ai Cập được tôn làm Pharaoh."
      },
      {
        "phaseTitle": "Đại chiến Gaugamela & Sự sụp đổ hoàn toàn của Đế quốc Ba Tư (331 – 328 TCN)",
        "period": "331 – 328 TCN",
        "description": "Ngày 01/10/331 TCN tại đồng bằng Gaugamela (gần Mosul, Iraq), 47.000 quân Alexander dùng đội hình lệch cánh nghiền nát đại quân >100.000–250.000 người kèm chiến xa lưỡi hái của Darius III, chiếm Babylon, Susa, Persepolis và bình định vùng núi hiểm trở Bactria - Sogdiana (Afghanistan & Uzbekistan)."
      },
      {
        "phaseTitle": "Chiến dịch Ấn Độ, Trận Hydaspes & Hồi quân về Babylon (327 – 323 TCN)",
        "period": "327 – 323 TCN",
        "description": "Vượt dãy Hindu Kush đánh bại đội quân 200 voi chiến của Vua Porus trong mưa bão bên sông Hydaspes (326 TCN). Khi quân sĩ kiệt sức từ chối vượt sông Hyphasis để đánh tiếp sang lưu vực sông Hằng, Alexander rút về Babylon và qua đời đột ngột ở tuổi 32 (10/06/323 TCN)."
      }
    ],
    "outcome": "Đế quốc Achaemenid Ba Tư diệt vong hoàn toàn; Alexander thiết lập một đế chế rộng 5,2 triệu km² trải dài trên 3 châu lục Âu – Á – Phi trước khi phân liệt thành các vương quốc Diadochi (Ptolemy, Seleucid, Antigonid).",
    "historicalImpact": "Khai mở Thời đại Hy Lạp hóa (Hellenistic Age) kéo dài 300 năm: tiếng Hy Lạp Koine trở thành ngôn ngữ quốc tế (ngôn ngữ viết Tân Ước về sau), Thư viện Alexandria trở thành trung tâm khoa học thế giới, và nghệ thuật Phật giáo Gandhara hình thành từ sự giao thoa điêu khắc Hy Lạp với Phật giáo Ấn Độ.",
    "keyBattles": [
      {
        "name": "Trận Issus",
        "date": "Tháng 11/333 TCN",
        "lat": 36.838,
        "lng": 36.165,
        "combatants": "40.000 quân Macedonia vs ~80.000–100.000 quân Ba Tư (Darius III)",
        "casualties": "~450 Macedonia tử trận vs ~20.000+ quân Ba Tư thương vong",
        "summary": "Mũi xung kích kỵ binh của Alexander buộc Darius III phải bỏ chạy trên chiến xa."
      },
      {
        "name": "Cuộc vây hãm hải đảo Týros (Tyre)",
        "date": "Tháng 1 – 7/332 TCN",
        "lat": 33.27,
        "lng": 35.196,
        "combatants": "35.000 quân & 220 tàu đồng minh Alexander vs Thành đảo Týros",
        "casualties": "400 Macedonia tử trận vs 8.000 quân dân Týros chết, 30.000 bị bắt",
        "summary": "Đê biển nhân tạo của Alexander biến đảo Týros thành bán đảo vĩnh viễn tới tận ngày nay."
      },
      {
        "name": "Trận Gaugamela (Arbela)",
        "date": "01/10/331 TCN",
        "lat": 36.56,
        "lng": 43.25,
        "combatants": "47.000 quân Macedonia vs ~100.000–250.000 quân Ba Tư, 200 chiến xa lưỡi hái, 15 voi",
        "casualties": "~500–1.200 Macedonia tử trận vs ~40.000+ quân Ba Tư tử trận",
        "summary": "Đỉnh cao nghệ thuật điều binh cổ đại, đặt dấu chấm hết cho Đế quốc Achaemenid."
      },
      {
        "name": "Trận sông Hydaspes (Jhelum, Pakistan)",
        "date": "Tháng 5/326 TCN",
        "lat": 32.83,
        "lng": 73.63,
        "combatants": "~40.000 quân Alexander vs ~34.000 quân & 200 voi chiến của Vua Porus",
        "casualties": "~1.000 quân Macedonia tử trận vs ~12.000–20.000 quân Ấn Độ tử trận & 9.000 bị bắt",
        "summary": "Trận đánh đẫm máu nhất đời Alexander với màn vượt sông ban đêm trong giông bão."
      }
    ],
    "mapConfig": {
      "center": [
        34,
        48
      ],
      "zoom": 4,
      "theaters": [
        {
          "name": "Cội nguồn Macedonia & Hy Lạp (Pella)",
          "lat": 40.76,
          "lng": 22.52,
          "radiusKm": 250,
          "side": "A",
          "description": "Bàn đạp xuất phát 48.500 tinh binh Macedonia - Hy Lạp."
        },
        {
          "name": "Vùng Lõi Lưỡng Hà – Ba Tư (Babylon & Persepolis)",
          "lat": 32.54,
          "lng": 44.42,
          "radiusKm": 450,
          "side": "B",
          "description": "Trung tâm chính trị và kho báu của Hoàng đế Darius III."
        },
        {
          "name": "Mặt trận Đông Bắc: Bactria & Thung lũng sông Ấn",
          "lat": 33.5,
          "lng": 71,
          "radiusKm": 350,
          "side": "contested",
          "description": "Giới hạn cực Đông của đế chế Alexander tại Afghanistan và Punjab."
        }
      ],
      "movements": [
        {
          "label": "334–332 TCN: Pella → Vượt Hellespont → Granicus → Issus → Týros → Ai Cập (Alexandria)",
          "from": [
            40.76,
            22.52
          ],
          "waypoints": [
            [
              40.15,
              26.4
            ],
            [
              38.4,
              27.2
            ],
            [
              36.838,
              36.165
            ],
            [
              33.27,
              35.196
            ],
            [
              31.5,
              34.46
            ]
          ],
          "to": [
            31.2,
            29.91
          ],
          "side": "A",
          "year": "334–332 TCN"
        },
        {
          "label": "331–330 TCN: Ai Cập → Vượt Lưỡng Hà → Đại thắng Gaugamela → Babylon → Kinh đô Persepolis",
          "from": [
            31.2,
            29.91
          ],
          "waypoints": [
            [
              31.5,
              34.46
            ],
            [
              35.9,
              38.9
            ],
            [
              36.56,
              43.25
            ],
            [
              32.54,
              44.42
            ]
          ],
          "to": [
            29.93,
            52.89
          ],
          "side": "A",
          "year": "331–330 TCN"
        },
        {
          "label": "329–326 TCN: Vượt cao nguyên Iran & Hindu Kush chinh phạt Bactria – Sogdiana tới sông Hydaspes (Ấn Độ)",
          "from": [
            29.93,
            52.89
          ],
          "waypoints": [
            [
              35.6,
              53.4
            ],
            [
              36.75,
              66.9
            ],
            [
              39.65,
              66.96
            ],
            [
              34.55,
              69.2
            ]
          ],
          "to": [
            32.83,
            73.63
          ],
          "side": "A",
          "year": "329–326 TCN"
        }
      ]
    }
  },
  {
    "id": "qin-unification-wars",
    "name": "Chiến Tranh Thống Nhất Trung Hoa Của Nhà Tần (& Trận Trường Bình)",
    "englishName": "Qin's Wars of Unification (& Battle of Changping)",
    "eraId": "classical",
    "scale": "major",
    "region": "Đông Á (Lưu vực Hoàng Hà – Trường Giang, Trung Quốc)",
    "startYear": -260,
    "endYear": -221,
    "dateDisplay": "260 TCN (Trường Bình) / 230 – 221 TCN (Chiến dịch Thống nhất Lục quốc)",
    "durationDisplay": "39 năm từ bước ngoặt Trường Bình (10 năm chiến dịch diệt 6 nước liên tiếp)",
    "durationDays": 14235,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Nước Tần (Pháp gia Thương Ưởng – Doanh Chính / Tần Thủy Hoàng)",
        "badge": "Nước Tần",
        "commanders": [
          "Tần Thủy Hoàng (Doanh Chính)",
          "Bạch Khởi (\"Nhân Đồ\")",
          "Vương Tiễn",
          "Vương Bí",
          "Mông Điềm",
          "Lý Tín",
          "Phó tướng Mông Vũ (Thân phụ Mông Điềm)",
          "Tướng quân Hoàn Nghĩ",
          "Tướng quân Dương Đoan Hòa & Khương Hội",
          "Thừa tướng Lý Tư & Quốc úy Úy缭 (Úy Liêu)"
        ],
        "troopStrength": "Thường trực >600.000 – 1.000.000 quân (riêng chiến dịch diệt Sở của Vương Tiễn huy động 600.000 quân; Trường Bình huy động ~550.000 quân)",
        "casualties": "~500.000 – 700.000 thương vong suốt các chiến dịch (riêng trận Trường Bình Tần mất hơn một nửa quân số tham chiến ~250.000 thương vong)",
        "equipmentLosses": "Tiêu hao khổng lồ lương thảo vận chuyển từ Quan Trung và Tứ Xuyên"
      },
      "sideB": {
        "name": "Sáu nước Sơn Đông: Hàn, Triệu, Ngụy, Sở, Yên, Tề (Chiến Quốc Thất Hùng)",
        "badge": "Lục Quốc Sơn Đông",
        "commanders": [
          "Liêm Pha",
          "Lý Mục",
          "Triệu Quát (Triệu)",
          "Hạng Yên (Sở)",
          "Thái tử Đan (Yên)",
          "Tín Lăng Quân Ngụy Vô Kỵ (Nước Ngụy)",
          "Tướng quân Bàng Noãn (Nước Triệu)",
          "Xương Bình Quân Hùng Khải (Vua Sở Cuối cùng)",
          "Ngụy Vương Giả & Tề Vương Kiến"
        ],
        "troopStrength": "Tổng quân lực 6 nước cộng lại >1.500.000 – 2.000.000 quân (nhưng chia rẽ, thiếu liên minh thống nhất)",
        "casualties": ">1.200.000 – 1.500.000 quân tử trận hoặc bị hành quyết (Sử ký Tư Mã Thiên chép riêng Trận Trường Bình 260 TCN có 450.000 quân Triệu tử trận & bị chôn sống!)",
        "equipmentLosses": "Toàn bộ đô thành Hàm Đan, Đại Lương, Thọ Xuân, Kế Thành, Lâm Truy thất thủ; vũ khí đồng lục quốc bị thu gom đúc 12 tượng đồng khổng lồ"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">2.500.000 quân nhân huy động trong chế độ tổng động viên nông-chiến",
      "troopsNumeric": 2500000,
      "totalDeathsEstimate": "~1.700.000 – 2.200.000 người",
      "deathsNumeric": 2000000,
      "civilianToll": "Trận ngập nước thành Đại Lương (nước Ngụy, 225 TCN) khi Vương Bí dẫn nước Hoàng Hà dìm thành khiến hàng trăm nghìn quân dân thiệt mạng",
      "materialAndEconomicCost": "Tần xây kênh Trịnh Quốc và hệ thống thủy lợi Đô Giang Yển biến Quan Trung & đất Thục thành kho lương nuôi chiến tranh tổng lực",
      "dailyDeathRateEstimate": "Trận Trường Bình (260 TCN): trung bình hàng nghìn người/ngày, đỉnh điểm tàn sát hàng vạn tù binh"
    },
    "weaponsAndTactics": [
      "Nỏ Tần lẫy đồng chuẩn hóa hàng loạt (cơ cấu lẫy nỏ lắp lẫn linh kiện sớm hơn châu Âu 2.000 năm!), tầm bắn xuyên giáp 200–300 m",
      "Chế độ quân công 20 bậc của Thương Ưởng biến toàn bộ xã hội Tần thành cỗ máy chiến tranh kỷ luật thép",
      "Chiến lược ngoại giao \"Viễn giao cận công\" (kết thân nước xa, đánh dứt điểm nước gần) của Phạm Thư và Úy Liêu chia rẽ liên minh Hợp Tung"
    ],
    "causes": "Kết cục tất yếu của hơn 5 thế kỷ phân liệt Xuân Thu – Chiến Quốc; cải cách Pháp gia triệt để giúp nước Tần tích lũy sức mạnh kinh tế - quân sự vượt trội so với 6 vương quốc quý tộc phía Đông.",
    "phases": [
      {
        "phaseTitle": "Bước ngoặt chiến lược: Đại chiến Trường Bình (262 – 260 TCN)",
        "period": "260 TCN",
        "description": "Võ An Quân Bạch Khởi giả thua nhử 45 vạn quân Triệu của Triệu Quát vào vòng vây chia cắt lương đạo suốt 46 ngày. Sau khi Triệu Quát tử trận, quân Triệu đầu hàng và bị tàn sát trên quy mô chưa từng có (hố hài cốt tập thể vẫn còn được khai quật tại Cao Bình, Sơn Tây ngày nay), khiến đối thủ quân sự mạnh nhất của Tần quỵ ngã."
      },
      {
        "phaseTitle": "Quét sạch Tam Tấn & Phương Bắc: Diệt Hàn (230), Triệu (228), Ngụy (225), Yên (222)",
        "period": "230 – 222 TCN",
        "description": "Vua Tần Doanh Chính mở chiến dịch dồn dập: Nội sử Đằng diệt Hàn; Vương Tiễn dùng kế phản gián loại danh tướng Lý Mục để hạ Hàm Đan (Triệu); Vương Bí dẫn nước sông dìm thành Đại Lương (Ngụy) và truy kích diệt Yên ở Liêu Đông."
      },
      {
        "phaseTitle": "Đại chiến diệt Sở (60 vạn quân) & Thu phục nước Tề (224 – 221 TCN)",
        "period": "224 – 221 TCN",
        "description": "Sau thất bại của 20 vạn quân Lý Tín trước danh tướng Hạng Yên nước Sở, lão tướng Vương Tiễn trực tiếp cầm 60 vạn đại quân kiên trì đóng trại làm mệt mỏi quân Sở rồi bất ngờ phản công tiêu diệt Hạng Yên (223 TCN). Năm 221 TCN, nước Tề đầu hàng không đánh, Tần Thủy Hoàng lên ngôi Hoàng đế đầu tiên."
      }
    ],
    "outcome": "Sáu vương quốc Hàn, Triệu, Ngụy, Sở, Yên, Tề bị xóa bỏ hoàn toàn; thành lập Đế quốc Tần trung ương tập quyền thống nhất đầu tiên năm 221 TCN.",
    "historicalImpact": "Định hình mô hình nhà nước đế chế thống nhất Trung Hoa kéo dài hơn 2.100 năm sau đó (đồng văn tự, đồng trục xe, đồng đo lường - tiền tệ, chế độ quận huyện và kết nối Vạn Lý Trường Thành).",
    "keyBattles": [
      {
        "name": "Trận Trường Bình (Cao Bình, Sơn Tây)",
        "date": "Tháng 4 – 9/260 TCN",
        "lat": 35.8,
        "lng": 112.92,
        "combatants": "~550.000 quân Tần (Bạch Khởi) vs ~450.000 quân Triệu (Triệu Quát)",
        "casualties": "~250.000 thương vong Tần vs ~450.000 quân Triệu thiệt mạng",
        "summary": "Một trong những trận đánh hủy diệt đẫm máu nhất toàn bộ thời Cổ đại thế giới."
      },
      {
        "name": "Trận dìm thành Đại Lương (Khai Phong, Hà Nam)",
        "date": "225 TCN",
        "lat": 34.797,
        "lng": 114.307,
        "combatants": "Quân Tần (Vương Bí) vs Kinh đô nước Ngụy",
        "casualties": "Hàng trăm nghìn quân dân thành Đại Lương, Vua Ngụy Giả đầu hàng",
        "summary": "Vương Bí đào kênh dẫn nước Hoàng Hà làm sập tường thành kinh đô nước Ngụy sau 3 tháng."
      },
      {
        "name": "Chiến dịch Thọ Xuân – Kỳ Nam diệt nước Sở",
        "date": "224 – 223 TCN",
        "lat": 32.57,
        "lng": 116.78,
        "combatants": "600.000 quân Tần (Vương Tiễn) vs ~400.000+ quân Sở (Hạng Yên)",
        "casualties": "Quân chủ lực Sở tan vỡ, đại tướng Hạng Yên tử tiết",
        "summary": "Chiến dịch huy động binh lực đơn lẻ lớn nhất thời Chiến Quốc."
      }
    ],
    "mapConfig": {
      "center": [
        34.8,
        113.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Đất căn bản Quan Trung – Hàm Dương của Nước Tần",
          "lat": 34.33,
          "lng": 108.7,
          "radiusKm": 240,
          "side": "A",
          "description": "Pháo đài tự nhiên được che chở bởi ải Hàm Cốc và vựa lúa Tứ Xuyên."
        },
        {
          "name": "Đồng bằng Trung Nguyên & Sơn Đông của Lục Quốc",
          "lat": 35.5,
          "lng": 115,
          "radiusKm": 380,
          "side": "B",
          "description": "Không gian đô thị đông đúc của Hàn, Triệu, Ngụy, Yên, Tề."
        },
        {
          "name": "Lưu vực Trường Giang – Hoài Hà (Nước Sở)",
          "lat": 31.5,
          "lng": 115.5,
          "radiusKm": 300,
          "side": "B",
          "description": "Lãnh thổ rộng lớn phương Nam của nước Sở."
        }
      ],
      "movements": [
        {
          "label": "Xuất kích từ Hàm Dương qua ải Hàm Cốc đánh Trường Bình & diệt Hàn - Triệu - Ngụy",
          "from": [
            34.33,
            108.7
          ],
          "to": [
            36.6,
            114.48
          ],
          "side": "A",
          "year": "260–225 TCN"
        },
        {
          "label": "60 vạn quân Vương Tiễn nam tiến công phá Thọ Xuân diệt Sở",
          "from": [
            34.33,
            108.7
          ],
          "to": [
            32.57,
            116.78
          ],
          "side": "A",
          "year": "224–223 TCN"
        },
        {
          "label": "Vương Bí từ đất Yên tiến thẳng xuống Lâm Truy thu phục Tề",
          "from": [
            39.9,
            116.4
          ],
          "to": [
            36.81,
            118.28
          ],
          "side": "A",
          "year": "221 TCN"
        }
      ]
    }
  },
  {
    "id": "second-punic-war",
    "name": "Chiến Tranh Punic Lần Thứ Hai (La Mã vs Carthage)",
    "englishName": "Second Punic War (Hannibalic War)",
    "eraId": "classical",
    "scale": "major",
    "region": "Tây Địa Trung Hải (Ý, Tây Ban Nha, Dãy Alps, Bắc Phi)",
    "startYear": -218,
    "endYear": -201,
    "dateDisplay": "Mùa xuân 218 TCN – 201 TCN",
    "durationDisplay": "17 năm",
    "durationDays": 6205,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Cộng hòa La Mã & Vương quốc Numidia (giai đoạn cuối dưới thời Massinissa)",
        "badge": "Cộng hòa La Mã",
        "commanders": [
          "Publius Cornelius Scipio Africanus",
          "Quintus Fabius Maximus (\"Người Trì Hoãn\")",
          "Marcus Claudius Marcellus",
          "Chấp chính quan Gaius Terentius Varro",
          "Chấp chính quan Lucius Aemilius Paullus",
          "Chấp chính quan Gaius Claudius Nero",
          "Chấp chính quan Marcus Livius Salinator & Laelius",
          "Vua Kỵ binh Numidia Masinissa (Đồng minh La Mã)"
        ],
        "troopStrength": "Tổng nguồn nhân lực công dân & đồng minh Ý ~770.000 người (duy trì thường xuyên 150.000–250.000 quân thuộc 20–25 Quân đoàn)",
        "casualties": "~300.000+ binh sĩ tử trận (riêng chuỗi Trebia – Trasimene – Cannae trong 22 tháng làm La Mã mất ~120.000–150.000 quân, ~1/5 nam giới trưởng thành!)",
        "equipmentLosses": "Hàng chục nghị sĩ Viện Nguyên lão, 1 Chấp chính quan tử trận tại Cannae; miền Nam Ý bị tàn phá 15 năm"
      },
      "sideB": {
        "name": "Đế quốc Carthage, Lính đánh thuê Iberia/Gaul, Syracuse & Macedonia đồng minh",
        "badge": "Đế quốc Carthage",
        "commanders": [
          "Hannibal Barca",
          "Hasdrubal Barca",
          "Mago Barca",
          "Syphax",
          "Tư lệnh Kỵ binh Maharbal",
          "Đại tướng Hasdrubal Gisco",
          "Vua Macedonia Philip V & Nhà Bác học Archimedes (Syracuse)"
        ],
        "troopStrength": "Đạo quân Hannibal vượt Alps: xuất phát ~90.000 bộ, 12.000 kỵ, 37 voi → xuống tới đất Ý còn 20.000 bộ, 6.000 kỵ; tổng lực toàn cuộc chiến ~350.000+ quân",
        "casualties": "~250.000 – 300.000 binh sĩ tử trận và bị bắt tại Ý, Tây Ban Nha (Ilipa, Metaurus) và Bắc Phi (Zama)",
        "equipmentLosses": "Mất hoàn toàn lãnh thổ Tây Ban Nha, hạm đội chiến thuyền 500 chiếc bị La Mã đốt bỏ, bồi thường 10.000 talent bạc trong 50 năm"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.000.000 quân hai phía trong 17 năm trên 4 mặt trận",
      "troopsNumeric": 1050000,
      "totalDeathsEstimate": "~600.000 – 750.000 người (quân nhân và dân thường các thành Capua, Syracuse, Cartagena)",
      "deathsNumeric": 680000,
      "civilianToll": "Hơn 400 thị trấn tại bán đảo Ý bị thiêu hủy; thành Syracuse (nơi nhà bác học Archimedes tử nạn năm 212 TCN) bị cướp phá",
      "materialAndEconomicCost": "La Mã phải hạ hàm lượng bạc đồng Denarius và huy động cả nô lệ tình nguyện để tránh sụp đổ tài chính trước khi chiếm được mỏ bạc Tây Ban Nha",
      "dailyDeathRateEstimate": "Trận Cannae (02/08/216 TCN): ~55.000 – 75.000 người chết chỉ trong một buổi chiều (~100 người chết mỗi phút cận chiến!)"
    },
    "weaponsAndTactics": [
      "Nghệ thuật bao vây hai cánh kinh điển của Hannibal tại Cannae: bố trí trung tâm lồi hình trăng khuyết rút lùi có kiểm soát để hút 86.000 quân La Mã vào túi rồi dùng kỵ binh nặng khóa hậu",
      "Chiến lược tiêu hao \"Fabian Strategy\" của Fabius Maximus: tránh quyết chiến trực diện với thiên tài Hannibal, cắt đứt tiếp tế và cô lập quân Carthage",
      "Cải cách chiến thuật Quân đoàn La Mã linh hoạt theo cấp Cohort của Scipio Africanus và phối hợp kỵ binh Numidia đánh trả Hannibal tại Zama"
    ],
    "causes": "Mối thù từ thất bại Chiến tranh Punic lần 1 (264–241 TCN) và cuộc tranh chấp quyền bá chủ Tây Địa Trung Hải bùng nổ khi Hannibal công hạ thành Saguntum (Tây Ban Nha) — đồng minh của La Mã.",
    "phases": [
      {
        "phaseTitle": "Kỳ tích vượt dãy Alps & Cơn ác mộng Cannae (218 – 216 TCN)",
        "period": "218 – 216 TCN",
        "description": "Thay vì đi đường biển nơi La Mã làm chủ, Hannibal dẫn đại quân và 37 voi chiến vượt dãy Alps phủ tuyết đánh thốc vào miền Bắc Ý. Ông liên tiếp hủy diệt các đạo quân La Mã tại sông Trebia (218), hồ Trasimene (217) và đỉnh cao là Trận Cannae (02/08/216 TCN) — tiêu diệt gần trọn 86.400 quân La Mã."
      },
      {
        "phaseTitle": "Chiến lược Trì hoãn của La Mã & Scipio phản công ở Tây Ban Nha (215 – 206 TCN)",
        "period": "215 – 206 TCN",
        "description": "Dù mất hàng trăm nghìn quân, Viện Nguyên lão La Mã kiên quyết không cầu hòa. Trong khi Fabius cầm chân Hannibal ở Nam Ý và quân La Mã tiêu diệt viện binh của em trai Hannibal là Hasdrubal tại sông Metaurus (207 TCN), tướng trẻ Scipio quét sạch căn cứ hậu cần của Carthage tại Tây Ban Nha (hạ New Carthage & thắng trận Ilipa 206 TCN)."
      },
      {
        "phaseTitle": "Đổ bộ Bắc Phi & Quyết chiến Zama (204 – 201 TCN)",
        "period": "204 – 201 TCN",
        "description": "Scipio đổ bộ thẳng vào đất mẹ Carthage ở Tunisia, buộc Hannibal phải rời đất Ý sau 15 năm bất bại để về cứu Tổ quốc. Tại Trận Zama (19/10/202 TCN), Scipio mở hành lang vô hiệu hóa 80 voi chiến của Hannibal và dùng kỵ binh đánh tan quân Carthage."
      }
    ],
    "outcome": "Thắng lợi hoàn toàn của Cộng hòa La Mã; Carthage mất toàn bộ đế chế hải ngoại, hạm đội bị giải giáp và trở thành nước phụ thuộc trước khi bị xóa sổ ở Chiến tranh Punic lần 3 (146 TCN).",
    "historicalImpact": "Biến Cộng hòa La Mã từ một cường quốc bán đảo Ý thành bá chủ tuyệt đối của toàn bộ lưu vực Địa Trung Hải (Mare Nostrum), đồng thời để lại bài học chiến thuật Cannae được giảng dạy tại mọi học viện quân sự thế giới suốt 2.200 năm.",
    "keyBattles": [
      {
        "name": "Phục kích Hồ Trasimene",
        "date": "21/06/217 TCN",
        "lat": 43.197,
        "lng": 12.106,
        "combatants": "55.000 quân Hannibal vs 30.000 quân La Mã (Flaminius)",
        "casualties": "2.500 Carthage vs 15.000 La Mã tử trận, 15.000 bị bắt",
        "summary": "Cuộc phục kích nguyên một đạo quân lớn nhất lịch sử quân sự trong làn sương mù ven hồ."
      },
      {
        "name": "Trận Cannae (Apulia, Nam Ý)",
        "date": "02/08/216 TCN",
        "lat": 41.306,
        "lng": 16.132,
        "combatants": "50.000 quân Hannibal vs 86.400 quân La Mã (16 quân đoàn La Mã & đồng minh)",
        "casualties": "~5.700–8.000 Carthage tử trận vs 50.000–70.000 La Mã tử trận, 10.000 bị bắt",
        "summary": "Kiệt tác bao vây tiêu diệt hoàn hảo nhất trong lịch sử chiến tranh thế giới."
      },
      {
        "name": "Vây hãm Syracuse (Sicily)",
        "date": "213 – 212 TCN",
        "lat": 37.075,
        "lng": 15.286,
        "combatants": "Quân La Mã (Marcellus) vs Thành Syracuse (vũ khí cơ khí của Archimedes)",
        "casualties": "Thành thất thủ, nhà bác học thiên tài Archimedes bị lính La Mã sát hại",
        "summary": "Cuộc đấu trí kỹ thuật công thành nổi tiếng nhất thời Cổ đại."
      },
      {
        "name": "Trận Zama (Tunisia)",
        "date": "19/10/202 TCN",
        "lat": 36.098,
        "lng": 9.211,
        "combatants": "35.100 quân La Mã - Numidia (Scipio) vs 40.000 quân & 80 voi chiến (Hannibal)",
        "casualties": "~1.500–2.500 La Mã tử trận vs 20.000 Carthage tử trận, 20.000 bị bắt",
        "summary": "Thất bại duy nhất và định mệnh của Hannibal Barca, quyết định bá quyền Địa Trung Hải."
      }
    ],
    "mapConfig": {
      "center": [
        40.2,
        8.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Trung tâm Cộng hòa La Mã (Latium & Trung Ý)",
          "lat": 41.9,
          "lng": 12.5,
          "radiusKm": 180,
          "side": "A",
          "description": "Trái tim chính trị La Mã kiên cường đứng vững sau thảm họa Cannae."
        },
        {
          "name": "Thủ đô Carthage & Lãnh địa Bắc Phi (Tunisia)",
          "lat": 36.85,
          "lng": 10.32,
          "radiusKm": 170,
          "side": "B",
          "description": "Đô thị thương mại hàng hải hùng mạnh của đế chế Punic."
        },
        {
          "name": "Căn cứ Iberia của gia tộc Barca (Cartagena, Tây Ban Nha)",
          "lat": 37.6,
          "lng": -0.98,
          "radiusKm": 200,
          "side": "contested",
          "description": "Nguồn cung bạc và bộ binh thiện chiến của Hannibal trước khi bị Scipio đánh chiếm."
        }
      ],
      "movements": [
        {
          "label": "218–216 TCN: Hannibal hành quân từ Cartagena qua Tây Ban Nha, vượt sông Rhône & băng qua dãy núi Alps xuống Trasimene – Cannae",
          "from": [
            37.6,
            -0.98
          ],
          "waypoints": [
            [
              40.8,
              0.5
            ],
            [
              43.8,
              4.65
            ],
            [
              45.15,
              6.9
            ],
            [
              45,
              9.6
            ],
            [
              43.197,
              12.106
            ]
          ],
          "to": [
            41.306,
            16.132
          ],
          "side": "B",
          "year": "218–216 TCN"
        },
        {
          "label": "210–206 TCN: Scipio Africanus đi đường biển Tây Địa Trung Hải chinh phục Tây Ban Nha (Cartagena & Ilipa)",
          "from": [
            41.75,
            12.28
          ],
          "waypoints": [
            [
              42.2,
              7.5
            ],
            [
              41.1,
              1.3
            ]
          ],
          "to": [
            37.6,
            -0.98
          ],
          "side": "A",
          "year": "210–206 TCN"
        },
        {
          "label": "204–202 TCN: Scipio từ đảo Sicily vượt eo biển đổ bộ thẳng vào Bắc Phi quyết chiến tại Zama",
          "from": [
            37.8,
            12.43
          ],
          "waypoints": [
            [
              37.05,
              10.9
            ]
          ],
          "to": [
            36.098,
            9.211
          ],
          "side": "A",
          "year": "204–202 TCN"
        }
      ]
    }
  },
  {
    "id": "teutoburg-forest",
    "name": "Trận Phục Kích Rừng Teutoburg (Biến Cố Varian)",
    "englishName": "Battle of the Teutoburg Forest (Varian Disaster)",
    "eraId": "classical",
    "scale": "micro",
    "region": "Tây Bắc Đức (Hạ Saxony – Kalkriese ngày nay)",
    "startYear": 9,
    "endYear": 9,
    "dateDisplay": "Tháng 9 năm 9 SCN",
    "durationDisplay": "4 ngày hành quân dưới mưa bão trong rừng rậm đầm lầy",
    "durationDays": 4,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Liên minh 6 Bộ tộc Germania (Cherusci, Marsi, Chatti, Bructeri, Chauci, Sicambri)",
        "badge": "Liên minh Bộ tộc Đức",
        "commanders": [
          "Arminius (Hermann — quý tộc Cherusci từng là sĩ quan kỵ binh phụ trợ La Mã)",
          "Thủ lĩnh Segimer & Inguiomer (Cherusci)"
        ],
        "troopStrength": "~15.000 – 25.000 chiến binh bộ tộc thông thuộc địa hình rừng lầy",
        "casualties": "Thấp (~1.000 – 2.000 thương vong nhờ chiến thuật đánh du kích từ chiến lũy đất ẩn trong bìa rừng)",
        "equipmentLosses": "Không đáng kể"
      },
      "sideB": {
        "name": "Đế quốc La Mã (Thời Hoàng đế Augustus)",
        "badge": "Đế quốc La Mã",
        "commanders": [
          "Thống đốc Publius Quinctilius Varus (tự sát tại trận)",
          "Đô hộ doanh trại Lucius Eggius & Ceionius"
        ],
        "troopStrength": "3 Quân đoàn chủ lực (Legio XVII, XVIII, XIX), 6 tiểu đoàn bộ binh phụ trợ, 3 phi đội kỵ binh (~18.000 – 20.000 quân nhân + hàng nghìn dân thường hậu cần)",
        "casualties": "Hủy diệt hoàn toàn: ~16.000 – 20.000 lính La Mã tử trận hoặc bị bắt tế thần; chỉ một số rất ít lọt vây chạy thoát về sông Rhine",
        "equipmentLosses": "Mất cả 3 biểu tượng Đại bàng Vàng (Aquila); La Mã vĩnh viễn xóa sổ phiên hiệu XVII, XVIII, XIX khỏi biên chế quân đội!"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~35.000 – 45.000 người trong hẻm rừng hẹp",
      "troopsNumeric": 40000,
      "totalDeathsEstimate": "~18.000 – 22.000 người trong 96 giờ",
      "deathsNumeric": 20000,
      "civilianToll": "Gia quyến và đoàn thương nhân hậu cần đi theo 3 quân đoàn bị tiêu diệt trọn vẹn",
      "materialAndEconomicCost": "Xóa sổ ngay lập tức ~11% tổng số Quân đoàn thường trực của toàn Đế quốc La Mã (3 trên 28 Quân đoàn)!",
      "dailyDeathRateEstimate": "~5.000 người/ngày — mật độ tiêu diệt cao bậc nhất chiến tranh rừng rậm cổ đại"
    },
    "weaponsAndTactics": [
      "Đoàn quân La Mã bị kéo giãn thành hàng dài 15–20 km trong khe hẹp rộng chỉ 60–100 m giữa sườn đồi Kalkriese và đầm lầy lớn, khiến đội hình chiến thuật Quân đoàn hoàn toàn tê liệt",
      "Chiến lũy đất đắp cỏ ngụy trang có rãnh thoát nước dài hàng trăm mét do Arminius chuẩn bị sẵn dọc mép rừng (được nhà khảo cổ Tony Clunn phát hiện từ năm 1987 tại Kalkriese)",
      "Lao ngắn Framea và chiến thuật xung kích cận chiến chớp nhoáng trong mưa giông làm cung nỏ và khiên gỗ bọc da Scutum của La Mã ngấm nước nặng trĩu"
    ],
    "causes": "Thống đốc La Mã Varus áp đặt thuế khóa nặng nề và luật pháp La Mã hà khắc lên các bộ tộc Đức vừa quy phục phía Đông sông Rhine; Arminius — người mang quốc tịch Hiệp sĩ La Mã và là cố vấn thân tín của Varus — bí mật kết minh các bộ tộc và dựng tin giả về một vụ nổi loạn nhỏ để nhử 3 quân đoàn đi chệch vào bẫy rừng sâu.",
    "phases": [
      {
        "phaseTitle": "Tin tình báo giả & Cơn bão chia cắt đoàn quân 15 km",
        "period": "Ngày 1 – 2 (Tháng 9 năm 9 SCN)",
        "description": "Rời trại hè về trại đông dọc sông Weser, Varus nghe lời Arminius rẽ vào lối mòn rừng rậm để dẹp loạn. Mưa giông dữ dội biến đường rừng thành bùn lầy trước khi mưa lao từ hai bên rừng bất ngờ trút xuống."
      },
      {
        "phaseTitle": "Nút thắt tử thần tại đèo hẹp Kalkriese",
        "period": "Ngày 3 – 4",
        "description": "Đoàn quân La Mã kiệt sức lọt vào dải đất hẹp giữa đồi Kalkriese và đầm lầy Great Bog, nơi người Đức đã đắp sẵn tường đất dọc bìa rừng để phóng lao xuống rồi tràn ra chia cắt. Varus và các tướng lĩnh cao cấp tuẫn tiết bằng gươm; sử gia Suetonius chép Hoàng đế Augustus ở Rome đã đập đầu vào cửa gào thét: \"Quintilius Varus, hãy trả lại các Quân đoàn cho trẫm!\""
      }
    ],
    "outcome": "Chiến thắng tuyệt đối của liên minh bộ tộc Đức; biên giới Đế quốc La Mã bị đẩy lùi vĩnh viễn về bờ Tây sông Rhine.",
    "historicalImpact": "Dù quy mô binh lực nhỏ hơn nhiều so với Chiến tranh Punic, trận phục kích 4 ngày này đã làm thay đổi vĩnh viễn bản đồ ngôn ngữ và văn hóa châu Âu: vùng Germania không bao giờ bị La Mã hóa, tạo nên ranh giới lịch sử giữa châu Âu nói tiếng Hệ La-tinh (Pháp, Ý, Tây Ban Nha) và châu Âu nói tiếng Hệ Đức (Đức, Anh, Bắc Âu).",
    "keyBattles": [
      {
        "name": "Eo hẹp đồi Kalkriese (Osnabrück, Hạ Saxony)",
        "date": "Tháng 9 năm 9 SCN",
        "lat": 52.407,
        "lng": 8.13,
        "combatants": "~20.000 chiến binh Đức (Arminius) vs 18.000–20.000 quân La Mã (Varus)",
        "casualties": "3 Quân đoàn La Mã XVII, XVIII, XIX bị xóa sổ hoàn toàn",
        "summary": "Bãi chiến trường khảo cổ tìm thấy mặt nạ kỵ binh bạc La Mã, hơn 6.000 hiện vật quân sự và tường đất phục kích."
      }
    ],
    "mapConfig": {
      "center": [
        52,
        7.6
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Tuyến Phòng thủ Sông Rhine của Đế quốc La Mã (Vetera / Xanten)",
          "lat": 51.66,
          "lng": 6.45,
          "radiusKm": 65,
          "side": "B",
          "description": "Căn cứ hậu phương chính của quân đội La Mã bên bờ Tây sông Rhine."
        },
        {
          "name": "Rừng rậm & Đầm lầy Germania Magna (Vùng Cherusci)",
          "lat": 52.3,
          "lng": 8.6,
          "radiusKm": 85,
          "side": "A",
          "description": "Địa bàn rừng nguyên sinh của liên minh các bộ tộc Arminius."
        }
      ],
      "movements": [
        {
          "label": "3 Quân đoàn Varus rời trại hè sông Weser rẽ vào bẫy hẻm Kalkriese",
          "from": [
            52.28,
            8.91
          ],
          "to": [
            52.407,
            8.13
          ],
          "side": "B",
          "year": "Tháng 9/9 SCN"
        },
        {
          "label": "Các bộ tộc Đức hội quân khóa chặt sườn đồi Kalkriese",
          "from": [
            52.05,
            8.53
          ],
          "to": [
            52.407,
            8.13
          ],
          "side": "A",
          "year": "Tháng 9/9 SCN"
        }
      ],
      "frontline": {
        "label": "Biên giới sông Rhine cố định sau năm 9 SCN",
        "coordinates": [
          [
            51.9,
            6.1
          ],
          [
            51.4,
            6.7
          ],
          [
            50.9,
            6.96
          ],
          [
            50,
            8.27
          ]
        ],
        "color": "#f59e0b"
      }
    }
  }
];

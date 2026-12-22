import { WarRecord } from '../../types/history';

export const EXPANDED_WORLD_CAMPAIGNS: WarRecord[] = [
  {
    "id": "peloponnesian-war",
    "name": "Chiến Tranh Peloponnesus (Athens vs. Sparta)",
    "englishName": "Peloponnesian War",
    "eraId": "classical",
    "scale": "major",
    "region": "Hy Lạp Cổ đại, Biển Aegean, Đảo Sicily & Tiểu Á",
    "startYear": -431,
    "endYear": -404,
    "dateDisplay": "431 – 404 TCN",
    "durationDisplay": "27 năm giằng co trên biển và đất liền",
    "durationDays": 9855,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế chế Hàng hải Athens & Liên minh Delos",
        "badge": "Liên minh Hàng hải Athens",
        "commanders": [
          "Pericles",
          "Alcibiades",
          "Demosthenes (Tướng Athens)",
          "Nicias",
          "Cleon (Thủ lĩnh Phái Chủ chiến Athens)",
          "Đô đốc Bậc thầy Phormio",
          "Đô đốc Dân chủ Thrasybulus",
          "Đô đốc Conon"
        ],
        "troopStrength": ">300 chiến thuyền ba tầng chèo Trireme tinh nhuệ, ~30.000 bộ binh nặng Hoplite và thủy thủ đoàn toàn liên minh",
        "casualties": ">80.000 – 120.000 quân nhân và dân thường (bao gồm trận Đại dịch Athens 430 TCN & thảm bại Viễn chinh Sicily 413 TCN)",
        "equipmentLosses": "Mất hơn 200 chiến thuyền ở Sicily và 170 chiến thuyền cuối cùng tại trận Aegospotami (405 TCN); tường dài Piraeus bị phá bỏ"
      },
      "sideB": {
        "name": "Liên minh Peloponnesus Do Sparta Đứng Đầu (Được Ba Tư Tài Trợ Cuối Chiến Cuộc)",
        "badge": "Liên minh Lục quân Sparta",
        "commanders": [
          "Đô đốc Lysander",
          "Tướng Brasidas",
          "Vua Archidamus II",
          "Danh tướng Sparta Gylippus (Cứu tinh Syracuse)",
          "Quốc vương Sparta Agis II",
          "Đô đốc Sparta Callicratidas",
          "Thống soái Syracuse Hermocrates"
        ],
        "troopStrength": "~40.000 – 60.000 bộ binh giáo dài Hoplite Sparta – Corinth – Thebes và hạm đội đóng mới nhờ vàng Ba Tư từ năm 412 TCN",
        "casualties": "~40.000 – 60.000 chiến binh Liên minh Peloponnesus tử trận qua 27 năm",
        "equipmentLosses": "Thiệt hại nặng hạm đội tại trận Arginusae (406 TCN) trước khi Lysander lật ngược thế cờ"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~180.000 – 250.000 chiến binh và thủy thủ các thành bang Hy Lạp",
      "troopsNumeric": 220000,
      "totalDeathsEstimate": "~150.000 – 200.000 người (gồm chiến trận và dịch bệnh trong thành Athens)",
      "deathsNumeric": 175000,
      "civilianToll": "Đại dịch Athens (430–426 TCN) cướp đi ~1/3 cư dân thành Athens (kể cả nhà lãnh đạo Pericles); thành Melos bị tàn sát năm 416 TCN",
      "materialAndEconomicCost": "Cạn kiệt kho bạc 6.000 talent bạc trên đồi Acropolis, chấm dứt Thời đại Hoàng kim của Athens",
      "dailyDeathRateEstimate": "Chiến dịch Viễn chinh Sicily (415–413 TCN): >40.000 quân viễn chinh Athens tử trận hoặc bị bắt làm nô lệ mỏ đá"
    },
    "weaponsAndTactics": [
      "Đối đầu bất đối xứng kinh điển (\"Cá voi đấu với Voi\"): Hải quân chiến thuyền Trireme và Bức tường Dài nối Athens với cảng Piraeus đối chọi đội hình Phalanx bộ binh Sparta bất khả chiến bại trên bộ",
      "Chiến tranh tâm lý, phong tỏa đường lương thực từ Biển Đen qua eo biển Hellespont và sự ra đời của bộ sử học hiện thực chính trị Thucydides (\"Bẫy Thucydides\")"
    ],
    "causes": "Sự bành trướng bá quyền hàng hải của Đế chế Athens sau Chiến tranh Hy – Ba Tư khiến Sparta lo ngại cán cân quyền lực Hy Lạp bị phá vỡ.",
    "phases": [
      {
        "phaseTitle": "Chiến tranh Archidamus & Đại dịch Athens (431 – 421 TCN)",
        "period": "431 – 421 TCN",
        "description": "Sparta hàng năm tiến vào tàn phá đồng ruộng Attica trong khi hạm đội Athens tập kích ven biển Peloponnesus cho tới Hòa ước tạm thời Nicias (421 TCN)."
      },
      {
        "phaseTitle": "Thảm họa Viễn chinh Đảo Sicily (415 – 413 TCN)",
        "period": "415 – 413 TCN",
        "description": "Theo mưu kế đầy tham vọng của Alcibiades, Athens phái đại hạm đội sang vây thành Syracuse (Sicily) nhưng bị tiêu diệt hoàn toàn."
      },
      {
        "phaseTitle": "Chiến tranh Ionia & Đòn Quyết định Aegospotami (412 – 404 TCN)",
        "period": "412 – 404 TCN",
        "description": "Đô đốc Sparta Lysander nhận viện trợ tài chính của Ba Tư xây hạm đội đánh úp tiêu diệt hạm đội cuối cùng của Athens tại Aegospotami (405 TCN), cắt đứt nguồn lúa mì buộc Athens đầu hàng năm 404 TCN."
      }
    ],
    "outcome": "Chiến thắng hoàn toàn của Sparta; Athens phải phá bỏ Bức tường Dài, giải tán Liên minh Delos và chấp nhận chế độ Ba Mươi Bạo Chúa ngắn ngủi.",
    "historicalImpact": "Làm suy kiệt toàn bộ hệ thống thành bang Hy Lạp cổ điển, tạo khoảng trống quyền lực để Vương quốc Macedonia (Philip II và Alexander Đại đế) thống nhất Hy Lạp ở thế kỷ kế tiếp.",
    "keyBattles": [
      {
        "name": "Trận Pylos & Đảo Sphacteria",
        "date": "425 TCN",
        "lat": 36.93,
        "lng": 21.69,
        "combatants": "Quân Athens (Demosthenes & Cleon) vs 420 chiến binh tinh nhuệ Sparta",
        "casualties": "128 lính Sparta tử trận, 292 chiến binh Sparta đầu hàng gây chấn động toàn Hy Lạp",
        "summary": "Phá vỡ huyền thoại \"chiến binh Sparta không bao giờ đầu hàng\"."
      },
      {
        "name": "Chiến dịch Bao vây Syracuse (Đảo Sicily)",
        "date": "415 – 413 TCN",
        "lat": 37.07,
        "lng": 15.29,
        "combatants": ">45.000 quân viễn chinh & 200 tàu Athens (Nicias & Demosthenes) vs Syracuse & Tướng Sparta Gylippus",
        "casualties": "Toàn bộ ~40.000+ quân và hạm đội viễn chinh Athens bị tiêu diệt hoặc bắt cầm tù",
        "summary": "Bước ngoặt thảm họa làm suy sụp sức mạnh biển của Athens."
      },
      {
        "name": "Hải chiến Aegospotami (Eo biển Dardanelles)",
        "date": "405 TCN",
        "lat": 40.25,
        "lng": 26.55,
        "combatants": "~180 chiến thuyền Athens vs ~170 chiến thuyền Sparta (Đô đốc Lysander)",
        "casualties": "171 trên 180 tàu Athens bị bắt giữ trên bãi biển, >3.000 tù binh Athens bị hành quyết",
        "summary": "Đòn đánh kết liễu tuyến tiếp vận lương thực Biển Đen khiến Athens buộc phải đầu hàng."
      }
    ],
    "mapConfig": {
      "center": [
        37.8,
        22
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Thành bang Athens & Cảng Piraeus",
          "lat": 37.98,
          "lng": 23.72,
          "radiusKm": 90,
          "side": "A",
          "description": "Trung tâm Liên minh Hàng hải Delos."
        },
        {
          "name": "Thành bang Sparta (Laconia)",
          "lat": 37.07,
          "lng": 22.43,
          "radiusKm": 95,
          "side": "B",
          "description": "Thủ phủ Liên minh Lục quân Peloponnesus."
        },
        {
          "name": "Mặt trận Đảo Sicily (Syracuse)",
          "lat": 37.07,
          "lng": 15.29,
          "radiusKm": 110,
          "side": "contested",
          "description": "Mồ chôn đạo quân viễn chinh Athens năm 413 TCN."
        }
      ],
      "movements": [
        {
          "label": "Athens viễn chinh Sicily (415 TCN)",
          "from": [
            37.94,
            23.64
          ],
          "to": [
            37.07,
            15.29
          ],
          "side": "A",
          "year": "415 TCN"
        },
        {
          "label": "Lysander khóa eo biển Hellespont (405 TCN)",
          "from": [
            37.9,
            27.2
          ],
          "to": [
            40.25,
            26.55
          ],
          "side": "B",
          "year": "405 TCN"
        }
      ]
    }
  },
  {
    "id": "chu-han-contention",
    "name": "Chiến Tranh Hán – Sở Tranh Hùng",
    "englishName": "Chu–Han Contention",
    "eraId": "classical",
    "scale": "major",
    "region": "Trung Nguyên, Quan Trung, Giang Đông & Hoài Hà (Trung Quốc)",
    "startYear": -206,
    "endYear": -202,
    "dateDisplay": "206 – 202 TCN",
    "durationDisplay": "4 năm đại chiến giành quyền kế thừa sau Nhà Tần",
    "durationDays": 1550,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Quân Hán & Liên minh Chư hầu Phản Sở",
        "badge": "Hán Vương Lưu Bang",
        "commanders": [
          "Hán Cao Tổ Lưu Bang",
          "Đại tướng quân Hàn Tín",
          "Trương Lương",
          "Tiêu Hà",
          "Tướng quốc Tào Tham",
          "Mưu sĩ Trần Bình",
          "Võ tướng Phàn Khoái & Thái úy Chu Bột",
          "Lương Vương Bành Việt & Hoài Nam Vương Anh Bố"
        ],
        "troopStrength": "Khởi đầu ở Hán Trung ~100.000 quân; tại trận quyết chiến Cai Hạ (202 TCN) hội đủ ~500.000 – 600.000 đại quân các lộ",
        "casualties": "~350.000+ quân Hán tử thương (riêng đại bại Bành Thành năm 205 TCN mất hơn 200.000 quân)",
        "equipmentLosses": "Nhiều lần mất sạch doanh trại ở Huỳnh Dương – Thành Cao nhưng liên tục được Tiêu Hà tiếp viện lương thảo từ Quan Trung"
      },
      "sideB": {
        "name": "Tây Sở Bá Vương & Các Chư hầu Thân Sở",
        "badge": "Tây Sở Bá Vương Hạng Vũ",
        "commanders": [
          "Tây Sở Bá Vương Hạng Vũ",
          "Phạm Tăng",
          "Long Thư",
          "Danh tướng Sở Chung Ly Muội & Quý Bố",
          "Ung Vương Chương Hàm (Danh tướng cuối Tần – Tam Tần)",
          "Hạng Bá & Đại tư mã Tào Cữu"
        ],
        "troopStrength": "~400.000 quân chư hầu sau khi diệt Tần (đội kỵ binh tinh nhuệ Giang Đông 30.000 người)",
        "casualties": ">300.000 quân Sở tử trận hoặc tan rã (200.000 quân Sở – Tề mất ở sông Duy Thủy, 100.000 quân cuối cùng bị vây diệt ở Cai Hạ)",
        "equipmentLosses": "Kinh đô Bành Thành thất thủ, Hạng Vũ tự vẫn bên bờ Ô Giang (202 TCN)"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.000.000 binh sĩ các lộ chư hầu hậu Tần",
      "troopsNumeric": 1100000,
      "totalDeathsEstimate": "~800.000 – 1.500.000 quân dân",
      "deathsNumeric": 1100000,
      "civilianToll": "Chiến hỏa nối tiếp ngay sau sự sụp đổ của nhà Tần khiến dân số Trung Hoa giảm mạnh trước thời Văn Cảnh chi trị",
      "materialAndEconomicCost": "Cung A Phòng và kinh đô Hàm Dương nhà Tần bị thiêu rụi; khai sinh 400 năm Vương triều Đại Hán",
      "dailyDeathRateEstimate": "Trận Bành Thành (205 TCN): 3 vạn kỵ binh Hạng Vũ đánh tan 56 vạn liên quân Hán trong 1 ngày bên sông Tuy Thủy"
    },
    "weaponsAndTactics": [
      "Những tuyệt tác binh pháp cổ đại của Hàn Tín: \"Minh tu sạn đạo, ám độ Trần Thương\", \"Bối thủy nhất chiến\" (Trận Tỉnh Hình 204 TCN) và \"Thập diện mai phục – Tứ diện Sở ca\" (Trận Cai Hạ 202 TCN)",
      "Đối lập giữa thiên tài xung kích chiến thuật cá nhân của Hạng Vũ và đại chiến lược hậu cần – ngoại giao liên minh của bộ tam kiệt Lưu Bang (Trương Lương – Tiêu Hà – Hàn Tín)"
    ],
    "causes": "Sau khi nhà Tần sụp đổ (206 TCN), Hạng Vũ phân phong 18 nước chư hầu và ép Lưu Bang vào đất hiểm Hán Trung, châm ngòi cuộc chiến giành ngôi thiên tử thống nhất Trung Hoa.",
    "phases": [
      {
        "phaseTitle": "Hồng Môn Yến, Ám độ Trần Thương & Đại chiến Bành Thành (206 – 205 TCN)",
        "period": "206 – 205 TCN",
        "description": "Lưu Bang thoát hiểm ở Hồng Môn Yến, phong Hàn Tín làm Đại tướng bình định Tam Tần rồi chiếm Bành Thành nhưng bị 3 vạn thiết kỵ Hạng Vũ đánh đại bại."
      },
      {
        "phaseTitle": "Thế giằng co Huỳnh Dương & Hàn Tín Bắc phạt Diệt Ngụy – Triệu – Tề (204 – 203 TCN)",
        "period": "204 – 203 TCN",
        "description": "Lưu Bang ghìm chân Hạng Vũ ở mặt trận chính Huỳnh Dương (chia đôi Hồng Câu \"biên giới Sở Hà – Hán Giới\" trên bàn cờ tướng!), trong khi Hàn Tín vòng lên phía Bắc quét sạch Ngụy, Triệu, Yên, Tề, hoàn tất thế bao vây chiến lược."
      },
      {
        "phaseTitle": "Thập diện Mai phục Tại Cai Hạ & Hồi kết Bờ Ô Giang (12/203 – 01/202 TCN)",
        "period": "202 TCN",
        "description": "Hàn Tín thống lĩnh 60 vạn quân vây hãm 10 vạn quân Sở cạn lương tại Cai Hạ và cho quân hát dân ca đất Sở ban đêm làm tan rã ý chí quân Sở; Hạng Vũ phá vây tới bờ Ô Giang rồi rút kiếm tự vẫn."
      }
    ],
    "outcome": "Lưu Bang toàn thắng, lên ngôi Hoàng đế khai lập Nhà Tây Hán kéo dài hơn 4 thế kỷ (định hình tên gọi tộc Hán và chữ Hán).",
    "historicalImpact": "Trở thành kho tàng điển tích quân sự – văn hóa sâu đậm nhất Á Đông (bàn cờ tướng \"Sở Hà – Hán Giới\", Hồng Môn Yến, Tứ diện Sở ca) và củng cố mô hình đế chế trung ương tập quyền kết hợp Nho – Pháp.",
    "keyBattles": [
      {
        "name": "Trận Bành Thành (Từ Châu)",
        "date": "Tháng 4/205 TCN",
        "lat": 34.26,
        "lng": 117.18,
        "combatants": "30.000 tinh kỵ Sở (Hạng Vũ) vs ~560.000 liên quân Hán – Chư hầu (Lưu Bang)",
        "casualties": ">200.000 quân Hán tử trận làm tắc nghẽn dòng Tuy Thủy",
        "summary": "Một trong những chiến thắng lấy ít địch nhiều kinh hoàng nhất lịch sử kỵ binh cổ đại."
      },
      {
        "name": "Trận Tỉnh Hình (\"Bối Thủy Nhất Chiến\")",
        "date": "Tháng 10/204 TCN",
        "lat": 38.03,
        "lng": 114.14,
        "combatants": "~30.000 tân binh Hán (Hàn Tín) vs ~200.000 quân nước Triệu (Trần Dư)",
        "casualties": "Quân Triệu tan vỡ hoàn toàn, Triệu Vương Hiết bị bắt sống",
        "summary": "Hàn Tín dàn quân quay lưng ra sông buộc binh sĩ tử chiến, đồng thời cho 2.000 kỵ binh cắm cờ đỏ chiếm trại Triệu."
      },
      {
        "name": "Quyết chiến Cai Hạ (An Huy)",
        "date": "Tháng 12/202 TCN",
        "lat": 33.32,
        "lng": 117.56,
        "combatants": "~600.000 quân Hán (Hàn Tín – Lưu Bang) vs ~100.000 quân Sở (Hạng Vũ)",
        "casualties": ">80.000 quân Sở tử trận và đầu hàng; Hạng Vũ tự vẫn bên sông Ô Giang",
        "summary": "Trận đánh quyết định khai sinh Vương triều Đại Hán."
      }
    ],
    "mapConfig": {
      "center": [
        34.5,
        113.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Căn cứ Quan Trung – Hán Trung (Lưu Bang)",
          "lat": 34.26,
          "lng": 108.94,
          "radiusKm": 180,
          "side": "A",
          "description": "Hậu phương lương thảo bất khả xâm phạm của quân Hán."
        },
        {
          "name": "Kinh đô Tây Sở Bành Thành (Hạng Vũ)",
          "lat": 34.26,
          "lng": 117.18,
          "radiusKm": 170,
          "side": "B",
          "description": "Đại bản doanh Tây Sở Bá Vương."
        },
        {
          "name": "Chiến tuyến Sở Hà – Hán Giới (Huỳnh Dương)",
          "lat": 34.78,
          "lng": 113.38,
          "radiusKm": 120,
          "side": "contested",
          "description": "Giới tuyến giằng co suốt hơn hai năm."
        }
      ],
      "movements": [
        {
          "label": "Hàn Tín Bắc phạt vòng qua Triệu – Tề (204–203 TCN)",
          "from": [
            35.5,
            111
          ],
          "to": [
            36.8,
            118
          ],
          "side": "A",
          "year": "204 TCN"
        },
        {
          "label": "Hợp vây quyết chiến Cai Hạ (202 TCN)",
          "from": [
            34.78,
            113.38
          ],
          "to": [
            33.32,
            117.56
          ],
          "side": "A",
          "year": "202 TCN"
        }
      ]
    }
  },
  {
    "id": "gallic-wars",
    "name": "Chiến Dịch Chinh Phục Xứ Gaul Của Julius Caesar",
    "englishName": "Gallic Wars",
    "eraId": "classical",
    "scale": "major",
    "region": "Xứ Gaul (Pháp, Bỉ, Thụy Sĩ), Sông Rhine & Đảo Anh",
    "startYear": -58,
    "endYear": -50,
    "dateDisplay": "58 – 50 TCN",
    "durationDisplay": "8 năm viễn chinh mở rộng biên giới La Mã tới Đại Tây Dương",
    "durationDays": 2920,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Cộng hòa La Mã (Các Quân đoàn của Thống đốc Julius Caesar)",
        "badge": "Cộng hòa La Mã",
        "commanders": [
          "Julius Caesar",
          "Titus Labienus",
          "Mark Antony (Marcus Antonius)",
          "Đô đốc Decimus Junius Brutus Albinus",
          "Tướng trẻ Publius Licinius Crassus & Quintus Cicero",
          "Tướng quân Gaius Trebonius & Gaius Fabius"
        ],
        "troopStrength": "6 đến 11 Quân đoàn La Mã chính quy (~40.000 – 65.000 bộ binh Legionary + kỵ binh trợ chiến German/Gaul)",
        "casualties": "~30.000 – 45.000 lính La Mã tử thương trong 8 năm (bao gồm 15 đại đội bị phục kích diệt gọn tại Aduatuca 54 TCN)",
        "equipmentLosses": "Tổn thất tàu vận tải vì bão biển khi hai lần đổ bộ trinh sát đảo Britannia (55 & 54 TCN)"
      },
      "sideB": {
        "name": "Liên minh Các Bộ tộc Celt Xứ Gaul, Belgae & Bộ tộc German",
        "badge": "Liên minh Xứ Gaul",
        "commanders": [
          "Vercingetorix (Thủ lĩnh Arverni)",
          "Ambiorix (Thủ lĩnh Eburones)",
          "Ariovistus",
          "Thủ lĩnh Tối cao Đảo Anh Cassivellaunus",
          "Thủ lĩnh Nervii Boduognatus & Indutiomarus",
          "Tướng giải vây Vercassivellaunos & Vua Commius"
        ],
        "troopStrength": ">300.000 – 500.000 chiến binh các bộ tộc qua các đợt tổng động viên (riêng tại Alesia 52 TCN: 80.000 quân trong thành + ~200.000 quân cứu viện)",
        "casualties": "~400.000 – 700.000 chiến binh tử trận và hàng trăm nghìn người bị bắt làm tù binh (theo sử gia Plutarch & ghi chép Commentarii de Bello Gallico)",
        "equipmentLosses": "Toàn bộ các pháo đài đồi Oppidum (Avaricum, Alesia, Uxellodunum) thất thủ và sáp nhập vào La Mã"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~600.000+ chiến binh La Mã và các bộ tộc Gaul – Belgae",
      "troopsNumeric": 650000,
      "totalDeathsEstimate": "~500.000 – 800.000 người",
      "deathsNumeric": 650000,
      "civilianToll": "Nhiều thị tộc (như Eburones và thành Avaricum) chịu tàn phá khốc liệt và bị bán làm nô lệ hàng loạt",
      "materialAndEconomicCost": "Mở rộng gấp đôi lãnh thổ Cộng hòa La Mã ở châu Âu và tạo nguồn chiến lợi phẩm khổng lồ đưa Caesar vượt sông Rubicon (49 TCN)",
      "dailyDeathRateEstimate": "Trận Vây hãm Kép Alesia (09–10/52 TCN): >100.000 quân thương vong quanh hai vòng lũy dài 35 km"
    },
    "weaponsAndTactics": [
      "Đỉnh cao công binh dã chiến La Mã: Bắc cầu gỗ dài 400m qua sông Rhine chỉ trong 10 ngày (55 TCN) và đắp hai vòng hào lũy đồng tâm dài 18 km (vây trong) & 21 km (chặn viện binh ngoài) tại trận Alesia (52 TCN)!",
      "Kỷ luật lao Pilum, kiếm ngắn Gladius và khiên Scutum của các Quân đoàn thứ 10 (Legio X Equestris) áp đảo chiến thuật xung phong bộ tộc"
    ],
    "causes": "Cuộc di cư của bộ tộc Helvetii (58 TCN) tạo cớ để Thống đốc Julius Caesar can thiệp vào nội bộ xứ Gaul nhằm chinh phục vùng đất giàu có này và gây dựng uy thế chính trị đối trọng Viện Nguyên lão Rome.",
    "phases": [
      {
        "phaseTitle": "Đánh bại Helvetii, German & Bình định Xứ Belgae (58 – 56 TCN)",
        "period": "58 – 56 TCN",
        "description": "Caesar chặn người Helvetii ở Bibracte, đẩy thủ lĩnh Ariovistus qua bờ Đông sông Rhine và khuất phục liên minh Belgae thiện chiến ở miền Bắc."
      },
      {
        "phaseTitle": "Bắc cầu Sông Rhine, Đổ bộ Đảo Anh & Khởi nghĩa Ambiorix (55 – 53 TCN)",
        "period": "55 – 53 TCN",
        "description": "Caesar thực hiện hai cuộc viễn chinh biểu dương lực lượng sang bờ Đông sông Rhine và đảo Anh trước khi quay về dẹp cuộc phục kích của Ambiorix mùa đông 54 TCN."
      },
      {
        "phaseTitle": "Tổng Khởi nghĩa Vercingetorix & Tuyệt tác Vây thành Kép Alesia (52 – 50 TCN)",
        "period": "52 – 50 TCN",
        "description": "Thủ lĩnh trẻ Vercingetorix thống nhất toàn xứ Gaul áp dụng chiến thuật tiêu thổ và thắng Caesar tại Gergovia, nhưng bị Caesar vây chặt ở thành Alesia và đánh tan cả đại quân cứu viện bên ngoài, buộc Vercingetorix buông vũ khí đầu hàng."
      }
    ],
    "outcome": "Xứ Gaul hoàn toàn sáp nhập vào La Mã, đặt nền tảng cho nền văn minh Pháp – Gallo-Roman suốt 500 năm tiếp theo.",
    "historicalImpact": "Biến đội quân thiện chiến của Julius Caesar thành thế lực không đối thủ, trực tiếp dẫn tới việc Caesar vượt sông Rubicon (49 TCN) chuyển Cộng hòa La Mã thành Đế quốc La Mã.",
    "keyBattles": [
      {
        "name": "Trận sông Sabis (Bắc Pháp / Bỉ)",
        "date": "57 TCN",
        "lat": 50.23,
        "lng": 3.93,
        "combatants": "8 Quân đoàn La Mã (Caesar) vs ~60.000 chiến binh Nervii – Belgae",
        "casualties": "~50.000 chiến binh Nervii tử trận sau khi suýt tràn ngập doanh trại Caesar",
        "summary": "Caesar trực tiếp cầm khiên ra tuyến đầu xoay chuyển nguy cơ bị phục kích."
      },
      {
        "name": "Trận thành Gergovia",
        "date": "Mùa xuân 52 TCN",
        "lat": 45.72,
        "lng": 3.12,
        "combatants": "6 Quân đoàn La Mã vs Quân Gaul của Vercingetorix",
        "casualties": "46 đại đội trưởng Centurion và ~700 lính La Mã tử trận",
        "summary": "Thất bại hiếm hoi trong đời cầm quân của Julius Caesar trước tài phòng ngự của Vercingetorix."
      },
      {
        "name": "Đại chiến Vây thành Kép Alesia",
        "date": "Tháng 9 – 10/52 TCN",
        "lat": 47.537,
        "lng": 4.5,
        "combatants": "~55.000 quân La Mã (giữa 2 vòng lũy) vs 80.000 quân Vercingetorix trong thành + ~150.000–240.000 viện binh Gaul bên ngoài",
        "casualties": "~12.800 quân La Mã thương vong vs >100.000 quân Gaul tử thương và 40.000 bị bắt cùng Vercingetorix",
        "summary": "Đỉnh cao nghệ thuật công trình vây hãm kép trong toàn bộ lịch sử quân sự cổ đại."
      }
    ],
    "mapConfig": {
      "center": [
        47.5,
        3.2
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Bàn đạp Tỉnh Gallia Narbonensis (La Mã)",
          "lat": 43.8,
          "lng": 4.36,
          "radiusKm": 130,
          "side": "A",
          "description": "Tỉnh bàn đạp phía Nam của Julius Caesar."
        },
        {
          "name": "Trung tâm Kháng chiến Arverni & Alesia",
          "lat": 46.6,
          "lng": 3.8,
          "radiusKm": 180,
          "side": "B",
          "description": "Vùng lõi tổng khởi nghĩa của Vercingetorix."
        }
      ],
      "movements": [
        {
          "label": "Caesar tiến ra Eo biển & Đảo Anh (55 TCN)",
          "from": [
            47.5,
            3.5
          ],
          "to": [
            51.1,
            1.3
          ],
          "side": "A",
          "year": "55 TCN"
        },
        {
          "label": "Vây hãm quyết chiến Alesia (52 TCN)",
          "from": [
            45.72,
            3.12
          ],
          "to": [
            47.537,
            4.5
          ],
          "side": "A",
          "year": "52 TCN"
        }
      ]
    }
  },
  {
    "id": "three-kingdoms-war",
    "name": "Chiến Tranh Tam Quốc & Đại Chiến Xích Bích",
    "englishName": "Wars of the Three Kingdoms (Cao Wei – Shu Han – Eastern Wu)",
    "eraId": "classical",
    "scale": "major",
    "region": "Trung Nguyên, Trường Giang (Kinh Châu – Giang Đông) & Tây Xuyên (Trung Quốc)",
    "startYear": 184,
    "endYear": 280,
    "dateDisplay": "184 / 208 – 280 SCN",
    "durationDisplay": "96 năm từ khởi nghĩa Khăn Vàng – Xích Bích đến Tây Tấn thống nhất",
    "durationDays": 35040,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Tào Ngụy (Hậu thân là Nhà Tây Tấn)",
        "badge": "Tào Ngụy / Tây Tấn",
        "commanders": [
          "Tào Tháo",
          "Tư Mã Ý",
          "Trương Liêu",
          "Đặng Ngải",
          "Song tướng Hạ Hầu Đôn & Hạ Hầu Uyên",
          "Đại tướng quân Tào Nhân, Hứa Chử & Điển Vi",
          "Tứ Lương tướng: Trương Cáp, Từ Hoảng, Vu Cấm & Nhạc Tiến",
          "Tam Đại Mưu sĩ: Tuân Úc, Quách Gia & Giả Hủ",
          "Tư Mã Sư, Tư Mã Chiêu, Chung Hội & Đỗ Dự (Tây Tấn Thống Nhất)",
          "Quần hùng Tiền Tam Quốc: Viên Thiệu & Lữ Bố"
        ],
        "troopStrength": "Thời đỉnh cao thống nhất phương Bắc huy động 400.000 – 600.000 bộ-kỵ binh và thủy quân Thanh – Từ Châu",
        "casualties": ">800.000+ quân sĩ qua gần một thế kỷ chiến chinh (riêng Xích Bích 208 mất phần lớn thủy quân & dịch bệnh)",
        "equipmentLosses": "Toàn bộ liên hoàn chiến thuyền của Tào Tháo bị thiêu rụi trong đêm hỏa công Xích Bích (208)"
      },
      "sideB": {
        "name": "Liên minh Thục Hán & Đông Ngô (Lưu – Tôn Liên Minh)",
        "badge": "Thục Hán & Đông Ngô",
        "commanders": [
          "Lưu Bị",
          "Gia Cát Lượng (Khổng Minh)",
          "Quan Vũ",
          "Tôn Quyền",
          "Chu Du",
          "Lục Tốn",
          "Tam tướng Trương Phi & Thường Sơn Triệu Tử Long (Triệu Vân)",
          "Mã Siêu, Hoàng Trung & Trấn Bắc Tướng quân Ngụy Diên",
          "Phượng Sồ Bàng Thống, Pháp Chính & Đại tướng quân Khương Duy",
          "Vũ Liệt Đế Tôn Kiên & Tiểu Bá Vương Tôn Sách",
          "Hai Đại Đô đốc Đông Ngô: Lỗ Túc & Lữ Mông",
          "Danh tướng Đông Ngô: Hoàng Cái, Cam Ninh, Thái Sử Từ & Lục Kháng"
        ],
        "troopStrength": "Đông Ngô ~200.000–250.000 thủy-bộ quân Trường Giang; Thục Hán ~100.000–120.000 tinh binh Ích Châu",
        "casualties": ">700.000+ quân sĩ (trong đó liên minh Tôn – Lưu tự giao tranh đẫm máu tại Kinh Châu & Hào Đình – Di Lăng 219–222)",
        "equipmentLosses": "Thục Hán mất Kinh Châu (219) và đầu hàng năm 263; Đông Ngô mất hạm đội Trường Giang và đầu hàng năm 280"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.500.000 binh sĩ ba nước Ngụy – Thục – Ngô và các quần hùng cuối Đông Hán",
      "troopsNumeric": 1600000,
      "totalDeathsEstimate": "~30.000.000 – 36.000.000 người (theo đối chiếu điều tra hộ tịch Đông Hán 56 triệu dân xuống còn ~16 triệu hộ tịch đầu Tây Tấn do chiến loạn, nạn đói, dịch bệnh & di tán)",
      "deathsNumeric": 32000000,
      "civilianToll": "Một trong những thời kỳ sụt giảm nhân khẩu và ly tán dân cư thảm khốc nhất lịch sử cổ – trung đại thế giới",
      "materialAndEconomicCost": "Kinh đô Lạc Dương và Trường An cũ bị đốt phá thời Đổng Trác; thúc đẩy khai phá mạnh vùng Giang Nam (Đông Ngô) và Tứ Xuyên (Thục Hán)",
      "dailyDeathRateEstimate": "Đại chiến Xích Bích (Mùa đông 208): >100.000 quân Tào thương vong vì lửa cháy, chết đuối và dịch bệnh trên đường rút qua Hoa Dung"
    },
    "weaponsAndTactics": [
      "Chiến thuật Thủy chiến Hỏa công kinh điển trên sông Trường Giang (Chu Du – Hoàng Cái dùng thuyền mồi lửa nhân gió Đông Nam thiêu rụi hạm đội xích sắt của Tào Tháo tại Xích Bích 208; Lục Tốn hỏa thiêu liên doanh 700 dặm của Lưu Bị tại Di Lăng 222)",
      "Sáng chế kỹ thuật quân sự của Gia Cát Lượng trong 5 lần Bắc phạt Kỳ Sơn: Nỏ liên châu Gia Cát (bắn 10 mũi tên liên tiếp), Trâu gỗ Ngựa máy vận lương đường núi và Bát Trận Đồ"
    ],
    "causes": "Sự suy sụp của triều Đông Hán sau Khởi nghĩa Khăn Vàng (184) và loạn Đổng Trác dẫn tới quần hùng cát cứ, định hình thế chân vạc Tam Quốc sau đại chiến Xích Bích năm 208.",
    "phases": [
      {
        "phaseTitle": "Quần hùng Trục lộc: Quan Độ & Đại chiến Xích Bích (190 – 208)",
        "period": "190 – 208",
        "description": "Tào Tháo lấy ít thắng nhiều đánh bại Viên Thiệu ở Quan Độ (200) thống nhất phương Bắc, nhưng khi dẫn đại quân xuôi Nam đã bị liên quân 5 vạn thủy binh Tôn Quyền (Chu Du) – Lưu Bị (Gia Cát Lượng) đánh tan tại Xích Bích (208), xác lập thế chân vạc ba nước."
      },
      {
        "phaseTitle": "Tranh chấp Kinh Châu, Trận Di Lăng & Ngũ Trượng Nguyên (209 – 234)",
        "period": "209 – 234",
        "description": "Lưu Bị lấy Ích Châu – Hán Trung lập nhà Thục Hán; năm 219 Đông Ngô đánh úp giết Quan Vũ chiếm Kinh Châu dẫn đến thất bại của Lưu Bị trước Lục Tốn ở Di Lăng (222). Gia Cát Lượng tái lập liên minh Ngô – Thục, 5 lần Bắc phạt đấu trí với Tư Mã Ý tới khi lâm bệnh mất tại gò Ngũ Trượng Nguyên (234)."
      },
      {
        "phaseTitle": "Họ Tư Mã Nắm Quyền Ngụy — Diệt Thục (263) & Bình Ngô Thống Nhất (280)",
        "period": "249 – 280",
        "description": "Gia tộc Tư Mã Ý thâu tóm quyền lực Tào Ngụy; năm 263 Đặng Ngải vượt đường hiểm Âm Bình đánh úp Thành Đô diệt Thục Hán; năm 280 Tấn Vũ Đế Tư Mã Viêm cho 6 lộ thủy bộ quân xuôi Trường Giang hạ Kiến Nghiệp (Nam Kinh), chấm dứt thời Tam Quốc."
      }
    ],
    "outcome": "Nhà Tây Tấn (kế thừa từ Tào Ngụy) thống nhất toàn cõi Trung Hoa năm 280 sau gần một thế kỷ chia cắt.",
    "historicalImpact": "Trở thành thiên sử thi chiến lược – nhân vật nổi tiếng nhất văn hóa Đông Á (Tam Quốc Chí của Trần Thọ và tiểu thuyết Tam Quốc Diễn Nghĩa của La Quán Trung), ảnh hưởng sâu sắc tới tư duy quân sự, quản trị và tín ngưỡng Quan Công khắp Á Đông.",
    "keyBattles": [
      {
        "name": "Trận Quan Độ (Hà Nam)",
        "date": "Năm 200",
        "lat": 34.72,
        "lng": 114.02,
        "combatants": "~20.000–40.000 quân Tào Tháo vs >100.000 đại quân Viên Thiệu",
        "casualties": ">70.000 quân Viên Thiệu bị tiêu diệt sau khi kho lương Ô Sào bị Tào Tháo đốt cháy",
        "summary": "Bước ngoặt giúp Tào Tháo làm chủ toàn bộ bình nguyên Hoàng Hà phương Bắc."
      },
      {
        "name": "Đại chiến Xích Bích (Sông Trường Giang, Hồ Bắc)",
        "date": "Mùa đông 208 – 209",
        "lat": 29.88,
        "lng": 113.62,
        "combatants": "~220.000–240.000 đại quân Tào Tháo vs ~50.000 liên quân Tôn – Lưu (Chu Du, Gia Cát Lượng, Lưu Bị)",
        "casualties": ">100.000 quân Tào thiệt mạng vì hỏa công và dịch bệnh; liên quân Tôn – Lưu tổn thất nhẹ",
        "summary": "Trận thủy chiến hỏa công lừng danh bậc nhất lịch sử thế giới, định hình cục diện chia ba thiên hạ."
      },
      {
        "name": "Trận Di Lăng – Hào Đình",
        "date": "Năm 221 – 222",
        "lat": 30.69,
        "lng": 111.29,
        "combatants": "~50.000 quân Đông Ngô (Đô đốc Lục Tốn) vs ~50.000–70.000 quân Thục Hán (Lưu Bị)",
        "casualties": ">40.000 tinh binh Thục Hán bị thiêu diệt dọc 40 doanh trại rừng núi; Lưu Bị lui về thành Bạch Đế rồi băng hà",
        "summary": "Chấm dứt tham vọng thu phục Kinh Châu của Thục Hán."
      },
      {
        "name": "Chiến dịch Bắc phạt & Gò Ngũ Trượng Nguyên",
        "date": "Năm 234",
        "lat": 34.35,
        "lng": 107.63,
        "combatants": "~100.000 quân Thục Hán (Thừa tướng Gia Cát Lượng) vs ~150.000–200.000 quân Tào Ngụy (Tư Mã Ý)",
        "casualties": "Thế giằng co hơn 100 ngày; Gia Cát Lượng qua đời tại doanh trại và quân Thục rút lui nguyên vẹn (\"Tử Gia Cát tẩu sinh Trọng Đạt\")",
        "summary": "Cuộc đối đầu chiến lược kinh điển giữa Gia Cát Lượng và Tư Mã Ý trên mặt trận Quan Trung."
      }
    ],
    "mapConfig": {
      "center": [
        31.5,
        111.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Trung Nguyên – Hứa Đô / Lạc Dương (Tào Ngụy)",
          "lat": 34.62,
          "lng": 112.45,
          "radiusKm": 260,
          "side": "A",
          "description": "Trung tâm kinh tế – quân sự phương Bắc của Tào Ngụy."
        },
        {
          "name": "Ích Châu – Thành Đô & Hán Trung (Thục Hán)",
          "lat": 30.67,
          "lng": 104.06,
          "radiusKm": 210,
          "side": "B",
          "description": "Căn cứ hiểm yếu đất Thục của Lưu Bị và Gia Cát Lượng."
        },
        {
          "name": "Giang Đông – Kiến Nghiệp (Đông Ngô)",
          "lat": 32.06,
          "lng": 118.79,
          "radiusKm": 220,
          "side": "B",
          "description": "Thế lực thủy quân Trường Giang của họ Tôn."
        }
      ],
      "movements": [
        {
          "label": "Tào Tháo nam hạ đánh Xích Bích (208)",
          "from": [
            34.02,
            113.82
          ],
          "to": [
            29.88,
            113.62
          ],
          "side": "A",
          "year": "208"
        },
        {
          "label": "Gia Cát Lượng Bắc phạt Kỳ Sơn – Ngũ Trượng Nguyên (228–234)",
          "from": [
            33.07,
            107.03
          ],
          "to": [
            34.35,
            107.63
          ],
          "side": "B",
          "year": "234"
        }
      ]
    }
  },
  {
    "id": "song-dai-viet-war-1075",
    "name": "Chiến Tranh Tống – Việt & Phòng Tuyến Sông Như Nguyệt",
    "englishName": "Song–Đại Việt War (1075–1077)",
    "eraId": "medieval",
    "scale": "regional",
    "region": "Quảng Tây (Ung – Khâm – Liêm Châu) & Bắc Bộ Đại Việt (Sông Cầu / Như Nguyệt)",
    "startYear": 1075,
    "endYear": 1077,
    "dateDisplay": "10/1075 – 03/1077",
    "durationDisplay": "1 năm 5 tháng (Từ chiến dịch Tiên phát chế nhân đến đại thắng Như Nguyệt)",
    "durationDays": 510,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Quốc gia Đại Việt (Vương triều Nhà Lý)",
        "badge": "Đại Việt – Nhà Lý",
        "commanders": [
          "Thái úy Lý Thường Kiệt",
          "Tông Đản",
          "Hoàng chân & Chiêu Văn",
          "Lý Kế Nguyên",
          "Vua Lý Nhân Tông, Nguyên phi Ỷ Lan & Thái sư Lý Đạo Thành",
          "Phò mã Thân Cảnh Phúc & Thủ lĩnh Lưu Kỷ (Động Giáp – Quảng Nguyên)"
        ],
        "troopStrength": "~100.000 quân chủ lực Thăng Long, thủy binh Đông Bắc và thổ binh các châu vùng cao (Tông Đản)",
        "casualties": "~15.000 – 25.000 quân sĩ (bao gồm hai hoàng thân Hoàng Chân, Chiêu Văn hy sinh anh dũng trên sông Như Nguyệt)",
        "equipmentLosses": "Tổn thất một phần chiến thuyền trong trận đầu vượt sông nhưng giữ vững hoàn toàn kinh đô Thăng Long"
      },
      "sideB": {
        "name": "Đế quốc Bắc Tống (Triều Tống Thần Tông – Tể tướng Vương An Thạch)",
        "badge": "Đế quốc Bắc Tống",
        "commanders": [
          "Tuyên phủ sứ Quách Quỳ",
          "Phó sứ Triệu Tiết",
          "Tô Giám (Tri châu Ung Châu)",
          "Hoàng đế Tống Thần Tông & Tể tướng Vương An Thạch",
          "Kinh lược sứ Thẩm Khởi – Lưu Di, Tiên phong Yên Đạt & Thủy tướng Hòa Mâu"
        ],
        "troopStrength": "Đạo quân xâm lược 100.000 quân chiến đấu chính quy (kỵ binh phương Bắc), 10.000 ngựa chiến và 200.000 dân phu vận lương (cộng ~58.000 quân đồn trú Ung – Khâm – Liêm năm 1075)",
        "casualties": "Chính sử nhà Tống thừa nhận quá nửa đạo quân viễn chinh bỏ mạng: ~50.000+ lính chiến và >100.000 dân phu chết trận hoặc chết vì lam chướng, cộng ~58.000 quân thiệt mạng ở Ung Châu (1075–1076)",
        "equipmentLosses": "Tiêu tốn 5,19 triệu lạng vàng, toàn bộ kho tàng hậu cần Ung Châu bị thiêu hủy và thủy quân Hòa Mâu bị chặn đứt ở vùng biển Đông Bắc"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~400.000 quân nhân và dân phu hai bên",
      "troopsNumeric": 400000,
      "totalDeathsEstimate": "~180.000 – 230.000 người",
      "deathsNumeric": 200000,
      "civilianToll": "Kinh thành Thăng Long ở bờ Nam sông Cầu được bảo vệ hoàn toàn nguyên vẹn không bị tàn phá",
      "materialAndEconomicCost": "Làm phá sản kế hoạch mở đất phương Nam trong Biến pháp Vương An Thạch của Bắc Tống",
      "dailyDeathRateEstimate": "Trận tập kích đêm Như Nguyệt (Mùa xuân 1077): Quân Tống \"mười phần chết đến năm, sáu phần\""
    },
    "weaponsAndTactics": [
      "Học thuyết độc nhất vô nhị \"Ngồi yên đợi giặc không bằng đem quân đánh trước để bẻ gãy mũi nhọn của giặc\" (Tiên phát chế nhân): Lý Thường Kiệt bất ngờ đem 10 vạn quân thủy bộ đánh tan 3 căn cứ bàn đạp Ung – Khâm – Liêm Châu ngay trên đất Tống (1075–1076)!",
      "Chiến lũy phòng ngự chiều sâu dọc bờ Nam sông Như Nguyệt (sông Cầu) kết hợp thủy quân Lý Kế Nguyên chặn đứng hải đội Tống ngoài biển khiến bộ binh Quách Quỳ không có thuyền qua sông, kết thúc bằng đòn tập kích đêm và chủ động mở lối \"giảng hòa giữ thể diện cho nước lớn\""
    ],
    "causes": "Tể tướng Bắc Tống Vương An Thạch chủ trương đánh chiếm Đại Việt lập công để lấy đà tiến công Tây Hạ – Liêu và tích trữ lương thảo, vũ khí sát biên giới tại Ung – Khâm – Liêm Châu.",
    "phases": [
      {
        "phaseTitle": "Chiến dịch Tiên phát Chế nhân Hạ Thành Ung Châu (10/1075 – 03/1076)",
        "period": "10/1075 – 03/1076",
        "description": "Lý Thường Kiệt và Tông Đản chia hai gọng kìm thủy – bộ tiến sang hạ nhanh Khâm Châu, Liêm Châu rồi bao vây công phá đại đồn Ung Châu trong 42 ngày, hủy toàn bộ kho lương thảo xâm lược của nhà Tống rồi rút quân nguyên vẹn về nước lập phòng tuyến."
      },
      {
        "phaseTitle": "Chặn đứng Thủy quân Tống & Quyết chiến Phòng tuyến Sông Như Nguyệt (12/1076 – 03/1077)",
        "period": "12/1076 – 03/1077",
        "description": "Thủy quân Lý Kế Nguyên đánh bại hải đội Tống ở Đông Kênh khiến 10 vạn đại quân Quách Quỳ – Triệu Tiết bị giam chân trước lũy cọc tre sông Như Nguyệt (Bắc Ninh). Đêm bên đền Trương Hống – Trươngát vang lên bài thơ thần \"Nam quốc sơn hà\" khích lệ quân sĩ Đại Việt vượt sông phản kích đêm đánh quỵ quân Tống, rồi Lý Thường Kiệt khéo léo cử sứ giả đề nghị \"bàn hòa không nhọc tướng sĩ\" để quân Tống rút về và trả lại các châu Quảng Nguyên (Cao Bằng)."
      }
    ],
    "outcome": "Thắng lợi chiến lược trọn vẹn của Đại Việt: quân Tống rút lui, thừa nhận biên giới độc lập và trao trả toàn bộ đất Quảng Nguyên, Môn Châu, Tô Mậu cho nhà Lý.",
    "historicalImpact": "Sản sinh bản Tuyên ngôn Độc lập đầu tiên của dân tộc Việt Nam (\"Nam quốc sơn hà Nam đế cư\") và đưa nghệ thuật kết hợp quân sự tiến công – phòng ngự với ngoại giao mềm dẻo của Lý Thường Kiệt thành kinh điển.",
    "keyBattles": [
      {
        "name": "Chiến dịch Công phá Thành Ung Châu (Nam Ninh)",
        "date": "01 – 01/03/1076 (42 ngày vây thành)",
        "lat": 22.817,
        "lng": 108.366,
        "combatants": "~100.000 quân Đại Việt (Lý Thường Kiệt & Tông Đản) vs Quân đồn trú Bắc Tống (Tô Giám)",
        "casualties": "Thành Ung Châu thất thủ, toàn bộ căn cứ xuất phát xâm lược của nhà Tống bị triệt hạ",
        "summary": "Đòn đánh phủ đầu phá hủy hậu cần khiến cuộc xâm lược của Bắc Tống bị chậm mất gần một năm."
      },
      {
        "name": "Hải chiến Đông Kênh (Vân Đồn, Quảng Ninh)",
        "date": "Cuối năm 1076",
        "lat": 20.98,
        "lng": 107.42,
        "combatants": "Thủy quân Đại Việt (Lý Kế Nguyên) vs Thủy quân Bắc Tống (Hòa Mâu & Dương Tùng Tiên)",
        "casualties": "Hải đội Tống bị đánh bật không thể tiến vào sông Bạch Đằng hội quân với bộ binh Quách Quỳ",
        "summary": "Chìa khóa chiến lược khiến đại quân bộ binh Quách Quỳ bị mắc kẹt không có chiến thuyền vượt sông Hồng – sông Cầu."
      },
      {
        "name": "Đại chiến Phòng tuyến Sông Như Nguyệt (Sông Cầu)",
        "date": "Tháng 1 – 03/1077",
        "lat": 21.225,
        "lng": 105.975,
        "combatants": "~60.000–80.000 chủ lực Đại Việt (Lý Thường Kiệt) vs ~100.000 quân Bắc Tống (Quách Quỳ – Triệu Tiết)",
        "casualties": "Quân Tống tổn thất >50% quân số trước đòn phản kích vượt sông ban đêm và phải chấp nhận giảng hòa rút lui",
        "summary": "Trận quyết chiến bảo vệ Thăng Long gắn liền với bản hùng văn \"Nam quốc sơn hà\"."
      }
    ],
    "mapConfig": {
      "center": [
        21.9,
        107
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Kinh đô Thăng Long & Phòng tuyến Sông Như Nguyệt",
          "lat": 21.12,
          "lng": 105.92,
          "radiusKm": 65,
          "side": "A",
          "description": "Bức tường thành bảo vệ trái tim Đại Việt."
        },
        {
          "name": "Căn cứ Hậu cần Bắc Tống (Ung – Khâm – Liêm Châu)",
          "lat": 22.4,
          "lng": 108.5,
          "radiusKm": 110,
          "side": "B",
          "description": "Bàn đạp quân sự nhà Tống ở Quảng Tây."
        }
      ],
      "movements": [
        {
          "label": "Lý Thường Kiệt Tiên phát chế nhân hạ Ung Châu (1075–1076)",
          "from": [
            21.03,
            105.85
          ],
          "to": [
            22.817,
            108.366
          ],
          "side": "A",
          "year": "1075"
        },
        {
          "label": "Quách Quỳ nam xâm bị chặn đứng tại Như Nguyệt (1077)",
          "from": [
            22.817,
            108.366
          ],
          "to": [
            21.225,
            105.975
          ],
          "side": "B",
          "year": "1077"
        }
      ]
    }
  },
  {
    "id": "hundred-years-war",
    "name": "Chiến Tranh Trăm Năm Anh – Pháp",
    "englishName": "Hundred Years' War",
    "eraId": "medieval",
    "scale": "major",
    "region": "Vương quốc Pháp (Normandy, Aquitaine, Thung lũng Loire), Eo biển Manche & Vùng Thấp",
    "startYear": 1337,
    "endYear": 1453,
    "dateDisplay": "1337 – 1453",
    "durationDisplay": "116 năm (Xung đột phong kiến kéo dài nhất lịch sử Tây Âu)",
    "durationDays": 42340,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương quốc Pháp (Vương triều Valois) & Đồng minh Scotland – Castile",
        "badge": "Vương quốc Pháp (Nhà Valois)",
        "commanders": [
          "Nữ Anh hùng Jeanne d'Arc",
          "Quốc vương Charles V Thông thái",
          "Quốc vương Charles VII",
          "Tổng tư lệnh Bertrand du Guesclin",
          "Jean Bureau (Tư lệnh Pháo binh)",
          "Quốc vương Pháp Philippe VI & Quốc vương Jean II Tốt bụng",
          "Bá tước Jean de Dunois & Danh tướng La Hire (Chiến hữu Jeanne d'Arc)",
          "Tổng tư lệnh Arthur de Richemont (Công tước Brittany)"
        ],
        "troopStrength": "Huy động 25.000 – 50.000 kỵ sĩ giáp sắt, lính nỏ và ở giai đoạn cuối là đội quân thường trực pháo binh đồng hiện đại đầu tiên ở châu Âu",
        "casualties": "~180.000 – 250.000 hiệp sĩ và binh sĩ Pháp tử trận qua 3 giai đoạn lớn",
        "equipmentLosses": "Giới quý tộc hiệp sĩ Pháp bị sát thương nặng nề tại Crécy (1346), Poitiers (1356, Vua Jean II bị bắt!) và Agincourt (1415) trước khi lật ngược cục diện từ 1429"
      },
      "sideB": {
        "name": "Vương quốc Anh (Nhà Plantagenet & Lancaster) & Phe Công quốc Burgundy (1419–1435)",
        "badge": "Vương quốc Anh (Plantagenet)",
        "commanders": [
          "Quốc vương Edward III",
          "Hoàng tử Đen Edward (Edward the Black Prince)",
          "Quốc vương Henry V",
          "John Talbot (Bá tước Shrewsbury)",
          "Công tước John of Gaunt & Hiệp sĩ Chiến lược Sir John Chandos",
          "Nhiếp chính Anh Tại Pháp: Công tước Xứ Bedford (John of Lancaster)",
          "Công tước Xứ Burgundy Philip Tử Tế (Đồng minh Anh 1419 – 1435)"
        ],
        "troopStrength": "Các đạo quân viễn chinh tinh gọn 8.000 – 20.000 quân với lực lượng nòng cốt là cung thủ cung dài xứ Wales & Anh (English Longbowmen)",
        "casualties": "~100.000 – 150.000 binh sĩ Anh tử trận và chết vì dịch bệnh khi đồn trú",
        "equipmentLosses": "Mất toàn bộ lãnh thổ lục địa trên đất Pháp (Normandy, Gascony/Bordeaux) năm 1453, chỉ còn giữ duy nhất cảng Calais"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">600.000 hiệp sĩ, cung thủ và lính pháo binh qua hơn 1 thế kỷ",
      "troopsNumeric": 650000,
      "totalDeathsEstimate": "~2.300.000 – 3.300.000 người (chiến trận, các toán lính đánh thuê Écorcheurs cướp phá nông thôn & cộng hưởng Đại dịch Cái Chết Đen 1348)",
      "deathsNumeric": 2500000,
      "civilianToll": "Nông thôn miền Bắc và Tây Nam nước Pháp bị các cuộc hành quân tàn phá (Chevauchée) thiêu đốt nặng nề, dân số Pháp giảm gần 40–50% giữa thế kỷ 14–15",
      "materialAndEconomicCost": "Làm khánh kiệt ngân khố phong kiến hai vương quốc, trực tiếp châm ngòi cuộc nội chiến Chiến tranh Hoa Hồng tại nước Anh (1455)",
      "dailyDeathRateEstimate": "Trận Agincourt (25/10/1415): ~6.000–8.000 hiệp sĩ và quý tộc Pháp tử trận chỉ trong vài giờ trước mưa tên cung dài trên cánh đồng bùn lầy"
    },
    "weaponsAndTactics": [
      "Cung dài gỗ thủy tùng Anh (Longbow tầm bắn >250m, tốc độ 10–12 mũi tên/phút xuyên giáp) đặt dấu chấm hết cho thời kỳ độc tôn của kỵ binh hiệp sĩ phong kiến xung phong chính diện (Crécy, Poitiers, Agincourt)",
      "Bước ngoặt cuộc Cách mạng Thuốc súng cuối chiến cuộc: Anh em pháo sư Pháp Jean & Gaspard Bureau tổ chức trận địa đại bác đồng cơ động nghiền nát đội hình cung dài Anh tại Formigny (1450) và Castillon (1453)!"
    ],
    "causes": "Vua Anh Edward III (cháu ngoại vua Pháp Philip IV) đòi quyền kế vị ngai vàng Pháp sau khi dòng trực hệ Capet tuyệt tự, cộng với xung đột kinh tế buôn len vùng Flanders và lãnh địa rượu vang Gascony.",
    "phases": [
      {
        "phaseTitle": "Giai đoạn Edward & Thời đại Cung dài Anh: Crécy – Poitiers (1337 – 1360)",
        "period": "1337 – 1360",
        "description": "Hải quân Anh thắng trận Sluys (1340), cung dài của Edward III và Hoàng tử Đen đại thắng Crécy (1346), hạ Calais và bắt sống cả Vua Pháp Jean II tại Poitiers (1356); sau đó Vua Pháp Charles V cùng danh tướng du kích Bertrand du Guesclin kiên trì thu hồi phần lớn đất đai (1369–1389)."
      },
      {
        "phaseTitle": "Giai đoạn Lancaster: Đỉnh cao Henry V Tại Agincourt (1415 – 1428)",
        "period": "1415 – 1428",
        "description": "Lợi dụng nội chiến Pháp (Armagnac – Burgundy), Vua Anh Henry V đại thắng Agincourt (1415), chiếm Normandy – Paris và ký Hòa ước Troyes (1420) được công nhận làm người kế vị ngai vàng Pháp, dồn Thái tử Charles VII về phía Nam sông Loire."
      },
      {
        "phaseTitle": "Kỳ tích Jeanne d'Arc Tại Orléans & Đại pháo Pháp Quét sạch Quân Anh (1429 – 1453)",
        "period": "1429 – 1453",
        "description": "Năm 1429 cô gái nông dân 17 tuổi Jeanne d'Arc khơi dậy lòng yêu nước giải vây thành Orléans trong 9 ngày và đưa Charles VII đăng quang tại Reims; dù Jeanne bị xử hỏa thiêu năm 1431, Charles VII cải tổ quân đội thường trực và dùng hỏa lực pháo binh đại thắng trận cuối Castillon (17/07/1453)."
      }
    ],
    "outcome": "Chiến thắng chung cuộc của Vương quốc Pháp (Nhà Valois); quân Anh mất toàn bộ lãnh thổ lục địa (trừ cảng Calais giữ đến 1558) và chấm dứt vĩnh viễn yêu sách ngai vàng Pháp.",
    "historicalImpact": "Chấm dứt chế độ quân đội hiệp sĩ phong kiến trung cổ, khai sinh ý thức quốc gia – dân tộc hiện đại tách biệt rõ rệt giữa nước Pháp và nước Anh cùng kỷ nguyên quân đội thường trực sử dụng hỏa pháo.",
    "keyBattles": [
      {
        "name": "Trận Crécy",
        "date": "26/08/1346",
        "lat": 50.256,
        "lng": 1.902,
        "combatants": "~12.000 quân Anh (Edward III) vs ~30.000 quân Pháp & lính nỏ Genoa (Philip VI)",
        "casualties": "~300 quân Anh vs >4.000 hiệp sĩ và bộ binh Pháp tử trận",
        "summary": "Màn ra mắt hủy diệt của đội hình cung thủ cung dài Anh trên chiến trường lục địa châu Âu."
      },
      {
        "name": "Trận Agincourt",
        "date": "25/10/1415",
        "lat": 50.463,
        "lng": 2.142,
        "combatants": "~6.000–8.000 quân Anh (5/6 là cung thủ, Vua Henry V) vs ~20.000–25.000 đại quân hiệp sĩ Pháp",
        "casualties": "~400–600 quân Anh vs ~6.000+ quý tộc – hiệp sĩ Pháp tử trận và ~1.500 bị bắt",
        "summary": "Hiệp sĩ giáp nặng Pháp lún sâu trong bùn lầy bị mưa tên và cọc nhọn của Henry V đánh gục."
      },
      {
        "name": "Chiến dịch Giải vây Thành Orléans",
        "date": "12/10/1428 – 08/05/1429",
        "lat": 47.902,
        "lng": 1.909,
        "combatants": "Quân Pháp dưới ngọn cờ Jeanne d'Arc & Jean de Dunois vs Quân vây thành Anh",
        "casualties": ">4.000 quân Anh thương vong và phải rút bỏ vòng vây sau 9 ngày Jeanne d'Arc xuất hiện",
        "summary": "Bước ngoặt tinh thần thần kỳ cứu vãn vận mệnh nước Pháp khỏi nguy cơ diệt vong."
      },
      {
        "name": "Trận Castillon (Gần Bordeaux)",
        "date": "17/07/1453",
        "lat": 44.853,
        "lng": -0.044,
        "combatants": "~9.000 quân Pháp & 300 khẩu pháo đồng (Jean Bureau) vs ~7.000 quân Anh (Lão tướng John Talbot)",
        "casualties": "~100 quân Pháp vs ~4.000 quân Anh tử thương/bị bắt (Tướng Talbot tử trận)",
        "summary": "Trận đánh dã chiến đầu tiên ở châu Âu được quyết định hoàn toàn bằng hỏa lực pháo binh công sự, khép lại Chiến tranh Trăm Năm."
      }
    ],
    "mapConfig": {
      "center": [
        47.5,
        1.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Thung lũng Sông Loire & Kinh đô Pháp (Orléans – Reims – Paris)",
          "lat": 48.2,
          "lng": 2.4,
          "radiusKm": 160,
          "side": "A",
          "description": "Vùng trung tâm kháng chiến và phản công của Nhà Valois."
        },
        {
          "name": "Bàn đạp Anh Quốc & Xứ Gascony / Normandy",
          "lat": 49.5,
          "lng": -0.8,
          "radiusKm": 150,
          "side": "B",
          "description": "Hướng đổ bộ chủ lực của các vua Anh qua Eo biển Manche."
        }
      ],
      "movements": [
        {
          "label": "Hành quân Agincourt của Vua Henry V (1415)",
          "from": [
            49.49,
            0.1
          ],
          "to": [
            50.463,
            2.142
          ],
          "side": "B",
          "year": "1415"
        },
        {
          "label": "Phản công từ Orléans xuống giải phóng Bordeaux – Castillon (1429–1453)",
          "from": [
            47.902,
            1.909
          ],
          "to": [
            44.853,
            -0.044
          ],
          "side": "A",
          "year": "1429–1453"
        }
      ]
    }
  },
  {
    "id": "lam-son-uprising",
    "name": "Khởi Nghĩa Lam Sơn & Chiến Dịch Chi Lăng – Xương Giang",
    "englishName": "Lam Sơn Uprising (Đại Việt War of Independence against Ming)",
    "eraId": "medieval",
    "scale": "major",
    "region": "Thanh Hóa, Nghệ An – Thuận Hóa & Đồng bằng Bắc Bộ – Ải Chi Lăng (Việt Nam)",
    "startYear": 1418,
    "endYear": 1427,
    "dateDisplay": "02/1418 – 12/1427",
    "durationDisplay": "10 năm kháng chiến giải phóng dân tộc (\"Nếm mật nằm gai\")",
    "durationDays": 3600,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Nghĩa quân Lam Sơn – Quốc gia Đại Việt Khôi phục",
        "badge": "Nghĩa quân Lam Sơn (Đại Việt)",
        "commanders": [
          "Bình Định Vương Lê Lợi (Lê Thái Tổ)",
          "Quân sư Nguyễn Trãi",
          "Trần Nguyên Hãn",
          "Lê Sát",
          "Đinh Lễ & Nguyễn Xí",
          "Anh hùng Liều mình Cứu Chúa Lê Lai",
          "Danh tướng Nguyễn Chích & Thái phó Lưu Nhân Chú",
          "Tướng dụ địch Trần Lựu, Dũng tướng Lý Triện & Thái bảo Phạm Văn Xảo"
        ],
        "troopStrength": "Khởi đầu tại núi Chí Linh – Lam Sơn chỉ ~2.000 nghĩa sĩ (có lúc còn hơn 100 người); đến giai đoạn 1426–1427 phát triển lên ~250.000 – 350.000 quân chủ lực và dân binh cả nước",
        "casualties": "~25.000 – 40.000 nghĩa sĩ hy sinh (Lê Lai liều mình cứu Chúa năm 1419, Đinh Lễ tử trận tại My Động 1427)",
        "equipmentLosses": "Ba lần phải rút lên núi Chí Linh chịu tuyệt lương giai đoạn 1418–1422 trước khi mở mặt trận Nghệ An xoay chuyển toàn cục"
      },
      "sideB": {
        "name": "Đế quốc Đại Minh (Triều Minh Thành Tổ Vĩnh Lạc – Minh Tuyên Tông)",
        "badge": "Đế quốc Đại Minh",
        "commanders": [
          "Tổng binh Vương Thông",
          "Chinh lỗ Phó tướng quân Liễu Thăng",
          "Thái sư Mộc Thạnh",
          "Thượng thư Lương Minh & Lý Khánh",
          "Hoàng đế Minh Thành Tổ, Minh Tuyên Tông & Tổng binh Trương Phụ",
          "Tổng binh Trần Trí, Phương Chính, Mã Kỳ & Nội quan Sơn Thọ",
          "Đô đốc Thôi Tụ & Thượng thư Hoàng Phúc – Trần Hiệp"
        ],
        "troopStrength": ">100.000 quân Minh đồn trú các thành Đông Quan – Tây Đô – Nghệ An, cộng ~50.000 viện binh Vương Thông (1426) và ~150.000 đại quân cứu viện hai đạo Liễu Thăng – Mộc Thạnh (1427)",
        "casualties": ">120.000 – 150.000 quân Minh tử trận (50.000+ ở Tốt Động – Chúc Động, ~70.000+ đạo quân Liễu Thăng bị tiêu diệt ở Chi Lăng – Xương Giang) và >100.000 quân bị bắt/đầu hàng được cấp lương thuyền cho về nước!",
        "equipmentLosses": "Toàn bộ hệ thống thành trì Giao Chỉ sụp đổ; Tổng binh Liễu Thăng, Lương Minh bị chém, Lý Khánh tự vẫn, ấn tín Tổng binh bị thu giữ"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">600.000 quân sĩ hai bên trong 10 năm",
      "troopsNumeric": 600000,
      "totalDeathsEstimate": "~200.000 – 300.000 người (bao gồm ách bóc lột Giao Chỉ của quân Minh 1407–1427)",
      "deathsNumeric": 250000,
      "civilianToll": "Chấm dứt 20 năm đô hộ tàn bạo hủy diệt sách vở văn hóa Đại Việt của nhà Minh; nghĩa quân Lam Sơn mở kho thóc cứu dân khắp các vùng giải phóng",
      "materialAndEconomicCost": "Sau đại thắng, Lê Lợi – Nguyễn Trãi nhân đạo cấp 500 chiếc thuyền và hàng nghìn cỗ ngựa cho 10 vạn tù binh Vương Thông rút về nước an toàn để \"dập tắt muôn đời chiến tranh\"",
      "dailyDeathRateEstimate": "Trận Tốt Động – Chúc Động (11/1426): 6.000 tinh binh Lam Sơn đánh tan gần 100.000 quân Vương Thông, loại khỏi vòng chiến >50.000 giặc Minh"
    },
    "weaponsAndTactics": [
      "Chiến lược \"Lấy yếu chống mạnh, lấy ít địch nhiều\" chuyển hóa linh hoạt từ du kích rừng núi Thanh Hóa sang đánh vận động bao vây thành – diệt viện binh quy mô lớn và \"Mưu phạt tâm công\" (đánh vào lòng người bằng Quân trung từ mệnh tập của Nguyễn Trãi khiến hàng chục thành Minh không đánh mà mở cửa đầu hàng!)",
      "Nghệ thuật \"Vây thành diệt viện\" hoàn hảo năm 1427: Vừa xiết vòng vây 10 vạn quân Vương Thông trong thành Đông Quan, vừa hạ gấp pháo đài Xương Giang ngay trước mũi viện binh, rồi bày liên hoàn bẫy phục kích từ ải Chi Lăng xuống Cần Trạm – Phố Cát – Xương Giang tiêu diệt trọn đạo quân Liễu Thăng"
    ],
    "causes": "Ách thống trị hà khắc và chính sách đồng hóa, đốt phá di sản văn hóa suốt 20 năm của nhà Minh (từ sau khi nhà Hồ thất bại năm 1407) thôi thúc hào kiệt khắp nơi tụ hội về Hội thề Lũng Nhai cùng Lê Lợi.",
    "phases": [
      {
        "phaseTitle": "Gian nan Núi Chí Linh – Lam Sơn (1418 – 1423)",
        "period": "1418 – 1423",
        "description": "Nghĩa quân chiến đấu trong vòng vây hiểm nghèo ở thượng du Thanh Hóa; năm 1419 tướng Lê Lai đóng giả Lê Lợi hy sinh phá vây cứu chúa."
      },
      {
        "phaseTitle": "Kế hoạch Nguyễn Chích Tiến Vào Giải phóng Nghệ An – Thuận Hóa & Đại thắng Tốt Động – Chúc Động (1424 – 1426)",
        "period": "1424 – 1426",
        "description": "Trong vòng hai năm nghĩa quân giải phóng toàn dải đất từ Thanh Hóa tới đèo Hải Vân rồi chia 3 đạo tiến ra Bắc; tháng 11/1426 Đinh Lễ – Nguyễn Xí dùng 6.000 quân mai phục giữa cánh đồng lầy Tốt Động – Chúc Động đánh tan gần 10 vạn quân của Tổng binh Vương Thông, dồn địch cố thủ trong thành Đông Quan (Hà Nội)."
      },
      {
        "phaseTitle": "Đại thắng Chi Lăng – Xương Giang & Hội thề Đông Quan (10 – 12/1427)",
        "period": "10 – 12/1427",
        "description": "Tháng 10/1427 nhà Minh cử 15 vạn viện binh chia hai ngả Lạng Sơn (Liễu Thăng) và Vân Nam (Mộc Thạnh). Ngày 10/10/1427 Trần Lựu giả thua nhử Liễu Thăng vào ải núi đá Chi Lăng chém chết chủ tướng địch ngay trận đầu, sau đó Lê Sát – Trần Nguyên Hãn vây diệt toàn bộ tàn quân địch trước cánh đồng Xương Giang (03/11/1427); đạo Mộc Thạnh hoảng loạn tháo chạy, buộc Vương Thông dự Hội thề Đông Quan (10/12/1427) rút toàn bộ quân Minh về nước."
      }
    ],
    "outcome": "Đại Việt hoàn toàn giải phóng, Lê Lợi lên ngôi Hoàng đế khai lập Nhà Hậu Lê (1428), Nguyễn Trãi viết áng thiên cổ hùng văn Bình Ngô Đại Cáo tuyên bố nền độc lập.",
    "historicalImpact": "Mở ra kỷ nguyên thịnh trị bậc nhất của chế độ phong kiến Việt Nam (thời Lê Sơ – Hồng Đức) và thiết lập nền hòa bình biên giới Việt – Minh kéo dài suốt hơn 300 năm.",
    "keyBattles": [
      {
        "name": "Đại thắng Tốt Động – Chúc Động (Chương Mỹ, Hà Nội)",
        "date": "05 – 07/11/1426",
        "lat": 20.915,
        "lng": 105.685,
        "combatants": "~6.000 tinh binh thiết đột Lam Sơn (Đinh Lễ, Nguyễn Xí, Lý Triện) vs ~90.000–100.000 quân Minh (Vương Thông)",
        "casualties": ">50.000 quân Minh tử trận (Thượng thư Trần Hiệp bị chém), >10.000 bị bắt sống; Vương Thông bị thương tháo chạy vào thành Đông Quan",
        "summary": "Trận phục kích lấy ít thắng nhiều xoay chuyển hẳn thế chủ động chiến lược trên toàn chiến trường Bắc Bộ."
      },
      {
        "name": "Trận Phục kích Ải Chi Lăng (Lạng Sơn)",
        "date": "10/10/1427",
        "lat": 21.655,
        "lng": 106.585,
        "combatants": "Quân mai phục Lam Sơn (Lê Sát, Lưu Nhân Chú, Trần Lựu) vs Tiên phong 100.000 viện binh Minh (Chủ tướng Liễu Thăng)",
        "casualties": "Chủ tướng Chinh lỗ Phó tướng quân Liễu Thăng bị chém chết tại sườn núi Mã Yên cùng 10.000 kỵ binh tiên phong",
        "summary": "\"Ngày mười tám trận Chi Lăng, Liễu Thăng thất thế\" — chặt đứt đầu não đạo viện binh nhà Minh ngay cửa ải biên giới."
      },
      {
        "name": "Quyết chiến Cánh đồng Xương Giang (Bắc Giang) & Hội thề Đông Quan",
        "date": "03/11 – 10/12/1427",
        "lat": 21.288,
        "lng": 106.208,
        "combatants": "~50.000 chủ lực Lam Sơn (Lê Sát, Trần Nguyên Hãn) vs ~70.000 tàn quân viện binh Minh (Thôi Tụ, Hoàng Phúc)",
        "casualties": "~50.000 quân Minh bị tiêu diệt, Thôi Tụ – Hoàng Phúc cùng 30.000 lính bị bắt sống; Vương Thông xin giảng hòa tại Đông Quan",
        "summary": "Đòn quyết định kết thúc thắng lợi hoàn toàn 10 năm Khởi nghĩa Lam Sơn."
      }
    ],
    "mapConfig": {
      "center": [
        20.5,
        105.9
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Căn cứ Phát tích Lam Sơn (Thanh Hóa) & Hậu phương Nghệ An",
          "lat": 19.91,
          "lng": 105.4,
          "radiusKm": 110,
          "side": "A",
          "description": "Căn cứ địa khởi nghĩa và bàn đạp giải phóng."
        },
        {
          "name": "Thành Đông Quan (Thăng Long / Hà Nội)",
          "lat": 21.028,
          "lng": 105.85,
          "radiusKm": 55,
          "side": "contested",
          "description": "Nơi 10 vạn quân Vương Thông bị vây hãm năm 1426–1427."
        },
        {
          "name": "Hành lang Biên giới Chi Lăng – Xương Giang",
          "lat": 21.5,
          "lng": 106.4,
          "radiusKm": 70,
          "side": "B",
          "description": "Tuyến hành quân tử địa của đạo viện binh Liễu Thăng."
        }
      ],
      "movements": [
        {
          "label": "Nghĩa quân Lam Sơn tiến quân ra Bắc giải phóng Đông Đô (1426)",
          "from": [
            19.91,
            105.4
          ],
          "to": [
            20.915,
            105.685
          ],
          "side": "A",
          "year": "1426"
        },
        {
          "label": "Viện binh Liễu Thăng bị tiêu diệt dọc Chi Lăng – Xương Giang (10–11/1427)",
          "from": [
            21.95,
            106.75
          ],
          "to": [
            21.288,
            106.208
          ],
          "side": "B",
          "year": "1427"
        }
      ]
    }
  },
  {
    "id": "sengoku-jidai-sekigahara",
    "name": "Chiến Tranh Thời Chiến Quốc Nhật Bản (Sengoku) & Trận Sekigahara",
    "englishName": "Sengoku Period Wars & Battle of Sekigahara",
    "eraId": "early-modern",
    "scale": "major",
    "region": "Quần đảo Nhật Bản (Kyoto, Owari, Kai, Sekigahara & Thành Osaka)",
    "startYear": 1467,
    "endYear": 1615,
    "dateDisplay": "1467 – 1615 (Đỉnh cao thống nhất: 1560 – 1615)",
    "durationDisplay": "148 năm nội chiến từ Loạn Ōnin đến Vây thành Osaka",
    "durationDays": 54020,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Tam Kiệt Thống Nhất & Liên minh Đông Quân Tokugawa",
        "badge": "Oda – Toyotomi – Đông Quân Tokugawa",
        "commanders": [
          "Oda Nobunaga",
          "Toyotomi Hideyoshi",
          "Tokugawa Ieyasu",
          "Honda Tadakatsu",
          "Tam Kiệt Tứ Thiên Vương Tokugawa: Ii Naomasa, Sakakibara Yasumasa & Sakai Tadatsugu",
          "\"Độc Nhãn Long\" Date Masamune (Bá chủ Miền Đông Bắc)",
          "Quân sư Kuroda Kanbei (Yoshitaka), Kuroda Nagamasa, Fukushima Masanori & Tōdō Takatora",
          "Trưởng lão Oda: Shibata Katsuie & Maeda Toshiie (\"Thương hựu tả\")"
        ],
        "troopStrength": "Thời Nobunaga – Hideyoshi huy động tới 200.000+ Samurai & bộ binh Ashigaru; tại trận Sekigahara (1600) Đông Quân của Tokugawa có ~88.888 quân (Vây thành Osaka 1614: ~194.000 quân)",
        "casualties": ">250.000+ võ sĩ và binh sĩ qua hàng trăm chiến dịch công thành và quyết chiến suốt thế kỷ 16–17",
        "equipmentLosses": "Oda Nobunaga tử nạn trong biến cố phản loạn của Akechi Mitsuhide tại chùa Honnō-ji (1582)"
      },
      "sideB": {
        "name": "Quần hùng Lãnh chúa Chiến Quốc & Liên minh Tây Quân (Hậu thuẫn Họ Toyotomi)",
        "badge": "Quần hùng Sengoku & Tây Quân Ishida",
        "commanders": [
          "Takeda Shingen (\"Hổ xứ Kai\")",
          "Uesugi Kenshin (\"Rồng xứ Echigo\")",
          "Ishida Mitsunari",
          "Sanada Yukimura",
          "Akechi Mitsuhide (Biến cố Chùa Honnō-ji 1582) & Imagawa Yoshimoto (Trận Okehazama)",
          "Mưu thần Mōri Motonari (\"Bài học Ba Mũi Tên\") & Thống soái Tây Quân Mōri Terumoto",
          "Phó soái Tây Quân Ukita Hideie, Dũng tướng Nghĩa khí Ōtani Yoshitsugu & Quân sư Shima Sakon",
          "Uesugi Kagekatsu – Naoe Kanetsugu (Mặt trận Phía Bắc) & Thiếu chúa Toyotomi Hideyori (Thành Osaka)"
        ],
        "troopStrength": "Các gia tộc Takeda, Uesugi, Mōri, Hōjō, Shimazu mỗi phiên huy động 20.000–50.000 quân; tại Sekigahara (1600) Tây Quân của Ishida Mitsunari có ~81.890 quân (Thành Osaka 1615: ~100.000 Ronin)",
        "casualties": ">350.000+ võ sĩ tử trận (riêng ngày 21/10/1600 tại Sekigahara: ~32.000 chiến binh Tây Quân tử trận sau khi Kobayakawa phản bội)",
        "equipmentLosses": "Kỵ binh Takeda bị xóa sổ tại Nagashino (1575); Lâu đài Osaka bị thiêu rụi năm 1615 khép lại hoàn toàn thời Chiến Quốc"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.200.000 võ sĩ Samurai và bộ binh trường thương/súng hỏa mai Ashigaru",
      "troopsNumeric": 1200000,
      "totalDeathsEstimate": "~1.000.000 – 1.800.000 quân dân trong gần 1,5 thế kỷ loạn lạc",
      "deathsNumeric": 1300000,
      "civilianToll": "Kinh đô Kyoto bị thiêu rụi trong Loạn Ōnin (1467–1477), nhưng sau năm 1615 Nhật Bản bước vào 250 năm hòa bình thịnh vượng hoàn toàn không có chiến tranh",
      "materialAndEconomicCost": "Hàng trăm tòa thành đá nhiều tầng (Himeji, Osaka, Nagoya, Azuchi) và các đô thị quanh thành (Jōkamachi) ra đời định hình mạng lưới đô thị Nhật Bản hiện đại",
      "dailyDeathRateEstimate": "Đại chiến Sekigahara (21/10/1600): >35.000 Samurai tử trận chỉ trong 6 giờ giao tranh giữa sương mù!"
    },
    "weaponsAndTactics": [
      "Nhật Bản thế kỷ 16 sản xuất nhiều súng hỏa mai Tanegashima (du nhập từ Bồ Đào Nha năm 1543) hơn bất kỳ quốc gia châu Âu nào cùng thời! Tại trận Nagashino (1575), Oda Nobunaga bố trí 3.000 tay súng nấp sau hàng rào gỗ bắn luân phiên đánh gục kỵ binh tinh nhuệ nhà Takeda",
      "Đội hình bộ binh giáo dài Yari Ashigaru kỷ luật cao kết hợp kiến trúc thành quách tường đá dốc cong chống đạn pháo và động đất"
    ],
    "causes": "Sự suy sụp quyền lực của Mạc phủ Ashikaga từ Loạn Ōnin (1467) mở ra thời kỳ \"Hạ khắc thượng\" (cấp dưới lật đổ cấp trên), hơn 200 lãnh chúa Daimyo cát cứ tranh giành quyền tiến về Kyoto thống nhất thiên hạ.",
    "phases": [
      {
        "phaseTitle": "Quần hùng Cát cứ & Đột phá Súng hỏa mai của Oda Nobunaga (1467 – 1582)",
        "period": "1467 – 1582",
        "description": "Giữa lúc hai kỳ phùng địch thủ Takeda Shingen và Uesugi Kenshin ghìm chân nhau qua 5 trận Kawanakajima, Oda Nobunaga đánh úp tiêu diệt Imagawa ở Okehazama (1560), thắng lớn ở Nagashino (1575) bình định miền Trung trước khi bị thuộc tướng Akechi Mitsuhide tập kích tại chùa Honnō-ji (1582)."
      },
      {
        "phaseTitle": "Toyotomi Hideyoshi Thống nhất Toàn Quốc (1582 – 1598)",
        "period": "1582 – 1598",
        "description": "Từ một người lính nông dân mang dép cho Nobunaga, Hideyoshi thần tốc báo thù ở trận Yamazaki, thu phục Kyushu – Shikoku và hạ thành Odawara (1590), hoàn tất thống nhất toàn bộ Nhật Bản."
      },
      {
        "phaseTitle": "Đại chiến Quyết định Thiên hạ Sekigahara (1600) & Thành Osaka (1614 – 1615)",
        "period": "1600 – 1615",
        "description": "Sau khi Hideyoshi qua đời, ngày 21/10/1600 tại thung lũng Sekigahara hơn 160.000 quân Đông – Tây quyết chiến; Tokugawa Ieyasu kết hợp tác chiến với đòn thuyết phục Kobayakawa Hideaki đổi phe giữa trận đánh tan Tây Quân, lên ngôi Shogun lập Mạc phủ Edo (1603) và diệt nốt thành trì cuối cùng của họ Toyotomi tại Osaka năm 1615."
      }
    ],
    "outcome": "Tokugawa Ieyasu thống nhất tuyệt đối Nhật Bản, mở ra Mạc phủ Tokugawa (Thời đại Edo 1603–1868) thái bình suốt hơn 2,5 thế kỷ.",
    "historicalImpact": "Định hình văn hóa võ sĩ đạo (Bushidō), kỷ luật tổ chức xã hội Nhật Bản, hệ thống đô thị Edo (Tokyo) – Osaka – Nagoya và nền kinh tế nội địa phát triển cao làm tiền đề cho Minh Trị Duy Tân sau này.",
    "keyBattles": [
      {
        "name": "Trận Kỳ tập Hẻm núi Okehazama",
        "date": "12/06/1560",
        "lat": 35.059,
        "lng": 136.98,
        "combatants": "~2.500 quân Oda Nobunaga vs ~25.000 đại quân Imagawa Yoshimoto",
        "casualties": "Chủ tướng Imagawa Yoshimoto bị chém chết ngay trong lều giữa cơn mưa giông",
        "summary": "Chiến thắng bước ngoặt đưa lãnh chúa trẻ Oda Nobunaga bước lên vũ đài thống nhất Nhật Bản."
      },
      {
        "name": "Trận Nagashino (Hỏa mai Đấu Kỵ binh)",
        "date": "28/06/1575",
        "lat": 34.922,
        "lng": 137.56,
        "combatants": "~38.000 liên quân Oda Nobunaga – Tokugawa Ieyasu (3.000 súng hỏa mai) vs ~15.000 quân Takeda Katsuyori",
        "casualties": "~10.000 võ sĩ và hầu hết danh tướng kỳ cựu nhà Takeda tử trận trước hàng rào súng hỏa mai",
        "summary": "Bước ngoặt lịch sử chiến tranh hỏa khí Đông Á."
      },
      {
        "name": "Đại chiến Sekigahara (\"Trận đánh Phân định Thiên hạ\")",
        "date": "21/10/1600",
        "lat": 35.367,
        "lng": 136.462,
        "combatants": "~88.888 Đông Quân (Tokugawa Ieyasu) vs ~81.890 Tây Quân (Ishida Mitsunari)",
        "casualties": "~8.000 quân Đông Quân vs ~32.000 quân Tây Quân tử trận; Ishida Mitsunari bị bắt xử tử",
        "summary": "Trận đánh Samurai lớn nhất lịch sử Nhật Bản, quyết định quyền lực về tay Mạc phủ Tokugawa."
      },
      {
        "name": "Chiến dịch Mùa hè Vây Thành Osaka",
        "date": "Tháng 5 – 06/1615",
        "lat": 34.687,
        "lng": 135.526,
        "combatants": "~155.000 đại quân Mạc phủ Tokugawa vs ~60.000–100.000 quân Toyotomi Hideyori & Sanada Yukimura",
        "casualties": "Sanada Yukimura xung kích thẳng tới đại bản doanh Ieyasu trước khi tử trận; Thành Osaka thất thủ",
        "summary": "Khép lại hoàn toàn hơn một thế kỷ rưỡi chiến tranh thời Chiến Quốc Nhật Bản."
      }
    ],
    "mapConfig": {
      "center": [
        35.4,
        136.8
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Miền Đông – Edo & Căn cứ Tokugawa / Oda",
          "lat": 35.5,
          "lng": 138.8,
          "radiusKm": 130,
          "side": "A",
          "description": "Hậu phương Quan Đông của Đông Quân Tokugawa."
        },
        {
          "name": "Miền Tây – Kinh đô Kyoto & Thành Osaka (Tây Quân)",
          "lat": 34.8,
          "lng": 135.6,
          "radiusKm": 110,
          "side": "B",
          "description": "Trung tâm của họ Toyotomi và Liên minh Tây Quân."
        },
        {
          "name": "Nút cổ chai Chiến lược Thung lũng Sekigahara",
          "lat": 35.367,
          "lng": 136.462,
          "radiusKm": 45,
          "side": "contested",
          "description": "Giao điểm sinh tử nối Đông – Tây Nhật Bản."
        }
      ],
      "movements": [
        {
          "label": "Đông Quân Tokugawa hành quân dọc Tōkaidō tới Sekigahara (1600)",
          "from": [
            35.68,
            139.76
          ],
          "to": [
            35.367,
            136.462
          ],
          "side": "A",
          "year": "1600"
        },
        {
          "label": "Chiến dịch cuối công hạ Thành Osaka (1614–1615)",
          "from": [
            35.367,
            136.462
          ],
          "to": [
            34.687,
            135.526
          ],
          "side": "A",
          "year": "1615"
        }
      ]
    }
  },
  {
    "id": "spanish-conquest-inca",
    "name": "Cuộc Chinh Phạt Đế Chế Inca Tại Dãy Andes",
    "englishName": "Spanish Conquest of the Inca Empire",
    "eraId": "early-modern",
    "scale": "major",
    "region": "Dãy núi Andes Nam Mỹ (Peru, Ecuador, Bolivia — Kinh đô Cusco & Vilcabamba)",
    "startYear": 1532,
    "endYear": 1572,
    "dateDisplay": "1532 – 1572",
    "durationDisplay": "40 năm từ vụ tập kích Cajamarca đến thành trì rừng rậm Vilcabamba cuối cùng",
    "durationDays": 14600,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đội quân Viễn chinh Conquistador Đế quốc Tây Ban Nha & Các Bộ tộc Bản địa Đồng minh",
        "badge": "Đế quốc Tây Ban Nha",
        "commanders": [
          "Francisco Pizarro",
          "Hernando de Soto",
          "Diego de Almagro",
          "Ba anh em Pizarro: Hernando, Juan & Gonzalo Pizarro",
          "Tướng Sebastián de Benalcázar (Mặt trận Quito) & Phó vương Francisco de Toledo"
        ],
        "troopStrength": "Tại Cajamarca (1532): chỉ 168 binh sĩ Tây Ban Nha (62 kỵ binh, 106 bộ binh & 4 khẩu pháo nhỏ); sau đó được tiếp viện hàng nghìn lính Tây Ban Nha và hàng chục nghìn chiến binh bản địa Cañari, Huanca chống Inca",
        "casualties": "~1.500 – 2.500 binh sĩ Tây Ban Nha tử trận (kể cả nội chiến giữa phe Pizarro và Almagro) cùng hàng chục nghìn quân bản địa trợ chiến",
        "equipmentLosses": "Lima và Cusco suýt thất thủ trong cuộc đại phản công vây thành 10 tháng của Manco Inca năm 1536–1537"
      },
      "sideB": {
        "name": "Đế chế Inca – Tawantinsuyu & Nhà nước Tân Inca Vilcabamba",
        "badge": "Đế chế Mặt Trời Inca",
        "commanders": [
          "Hoàng đế Atahualpa",
          "Hoàng đế Manco Inca Yupanqui",
          "Tướng Quizquiz",
          "Hoàng đế Túpac Amaru",
          "Hai Đại Thống soái Inca: Chalcuchimac & Rumiñahui (Anh hùng Phòng thủ Quito)",
          "Đại Tư tế Chiến tranh Vila Oma & Dũng sĩ Tháp Đá Cahuide (Sacsayhuamán 1536)"
        ],
        "troopStrength": "Quân đội thường trực Đế chế Inca >100.000 – 200.000 chiến binh (riêng cuộc đại vây hãm Cusco năm 1536 của Manco Inca huy động ~100.000 quân)",
        "casualties": ">300.000+ chiến binh tử trận trong nội chiến & kháng chiến, cộng hàng triệu dân cư Andes thiệt mạng vì đại dịch đậu mùa và sởi từ châu Âu lan tới",
        "equipmentLosses": "Hoàng đế Atahualpa bị bắt chuộc bằng cả một căn phòng đầy vàng ròng (6 tấn vàng & 12 tấn bạc!) rồi vẫn bị xử tử; kinh đô Cusco và pháo đài Sacsayhuamán thất thủ"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">250.000 chiến binh Inca, liên quân bản địa và Tây Ban Nha",
      "troopsNumeric": 280000,
      "totalDeathsEstimate": "~3.000.000 – 8.000.000 người (kết hợp chiến tranh chinh phạt, chế độ lao dịch mỏ bạc Mita và thảm họa dịch bệnh truyền nhiễm châu Âu)",
      "deathsNumeric": 5000000,
      "civilianToll": "Dân số vùng Andes ước tính giảm hơn 70–80% trong vòng một thế kỷ sau cuộc tiếp xúc châu Âu",
      "materialAndEconomicCost": "Hàng nghìn tác phẩm điêu khắc vàng bạc vô giá của đền Mặt Trời Coricancha bị nấu chảy thành thỏi chở về Tây Ban Nha; khai mở Phó vương quốc Peru",
      "dailyDeathRateEstimate": "Trận Phục kích Quảng trường Cajamarca (16/11/1532): 168 lính Tây Ban Nha giết ~6.000–7.000 cận vệ không vũ khí của Hoàng đế Atahualpa trong một buổi chiều mà không mất 1 người lính nào!"
    },
    "weaponsAndTactics": [
      "Sự chênh lệch công nghệ quân sự đột biến: Kiếm thép Toledo, áo giáp sắt, súng hỏa mai, đại bác và đặc biệt là kỵ binh ngựa chiến châu Âu (loài vật chưa từng tồn tại ở Nam Mỹ) đối đầu vũ khí chùy đá/đồng và ná dây phóng đá của quân Inca",
      "Sự thích nghi nhanh chóng của người Inca dưới Manco Inca (1536–1537): tận dụng bậc thang đá dốc núi Andes vô hiệu hóa ngựa chiến, dùng dây quăng Bola quấn chân ngựa và thu giữ cả kiếm sắt – ngựa Tây Ban Nha để chiến đấu!"
    ],
    "causes": "Đế chế Inca vừa bị tàn phá bởi đại dịch đậu mùa (cướp mạng Hoàng đế Huayna Capac năm 1527) và cuộc nội chiến huynh đệ tương tàn giữa hai hoàng tử Huáscar và Atahualpa đúng vào lúc đoàn thám hiểm săn tìm vàng của Francisco Pizarro đổ bộ từ Panama xuống năm 1532.",
    "phases": [
      {
        "phaseTitle": "Cạm bẫy Quảng trường Cajamarca & Kho Vàng Chuộc Mạng Atahualpa (1532 – 1533)",
        "period": "1532 – 1533",
        "description": "Ngày 16/11/1532 Pizarro dụ Hoàng đế Atahualpa vào quảng trường kín Cajamarca rồi xua kỵ binh và súng pháo bắt sống vị hoàng đế thần thánh ngay trước mắt 8 vạn quân Inca; sau khi nhận đủ cả căn phòng chất đầy vàng bạc chuộc mạng, Pizarro vẫn xử tử Atahualpa (07/1533) và tiến chiếm kinh đô Cusco."
      },
      {
        "phaseTitle": "Đại Khởi nghĩa Vây Thành Cusco Của Manco Inca & Nhà nước Tân Inca Vilcabamba (1536 – 1572)",
        "period": "1536 – 1572",
        "description": "Năm 1536 vị hoàng đế trẻ Manco Inca thoát khỏi Cusco, huy động 10 vạn đại quân bao vây đốt cháy Cusco suốt 10 tháng (quyết chiến tại pháo đài đá khổng lồ Sacsayhuamán) trước khi rút vào rừng núi hiểm trở lập Nhà nước Tân Inca Vilcabamba duy trì kháng chiến suốt 36 năm cho tới khi Hoàng đế cuối cùng Túpac Amaru bị bắt năm 1572."
      }
    ],
    "outcome": "Đế chế lớn nhất châu Mỹ thời tiền Columbus sụp đổ, Tây Ban Nha thiết lập Phó vương quốc Peru (thủ phủ Lima) thống trị vùng Andes gần 300 năm.",
    "historicalImpact": "Biến nguồn bạc và vàng từ Peru – Thượng Peru (Potosí) thành huyết mạch tài chính của Đế quốc Habsburg Tây Ban Nha và thương mại toàn cầu thế kỷ 16–17, đồng thời đưa cây khoai tây vùng Andes đi nuôi sống dân số toàn thế giới.",
    "keyBattles": [
      {
        "name": "Biến cố Phục kích Cajamarca",
        "date": "16/11/1532",
        "lat": -7.161,
        "lng": -78.512,
        "combatants": "168 quân Tây Ban Nha (Francisco Pizarro, Hernando de Soto) vs Đoàn hộ tống nghi lễ ~7.000 người của Hoàng đế Atahualpa",
        "casualties": "0 lính Tây Ban Nha tử trận vs ~6.000–7.000 người Inca thiệt mạng; Hoàng đế Atahualpa bị bắt sống",
        "summary": "Đòn bắt sống nguyên thủ làm tê liệt hệ thống chỉ huy thần quyền tập trung của Đế chế Inca."
      },
      {
        "name": "Đại Vây hãm Cusco & Pháo đài Đá Sacsayhuamán",
        "date": "05/1536 – 03/1537",
        "lat": -13.508,
        "lng": -71.982,
        "combatants": "~190 lính Tây Ban Nha & ~30.000 quân bản địa đồng minh vs ~100.000 đại quân Inca (Hoàng đế Manco Inca)",
        "casualties": "Juan Pizarro tử trận cùng hàng chục nghìn chiến binh hai bên tại các bức tường đá tảng Sacsayhuamán",
        "summary": "Nỗ lực tổng phản công lớn nhất và suýt thành công của người Inca nhằm giành lại kinh đô cổ."
      },
      {
        "name": "Chiến dịch Công chiếm Thành trì Rừng rậm Cuối cùng Vilcabamba",
        "date": "06 – 09/1572",
        "lat": -13.1,
        "lng": -72.93,
        "combatants": "Quân Phó vương Francisco de Toledo vs Hoàng đế Inca cuối cùng Túpac Amaru",
        "casualties": "Vilcabamba thất thủ, Hoàng đế Túpac Amaru bị bắt và hành quyết tại quảng trường Cusco (24/09/1572)",
        "summary": "Chấm dứt sự tồn tại của chính quyền hoàng gia Inca độc lập cuối cùng."
      }
    ],
    "mapConfig": {
      "center": [
        -11.5,
        -75.2
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Thủ phủ Ven biển Lima & Tuyến Đổ bộ Tây Ban Nha",
          "lat": -12.046,
          "lng": -77.042,
          "radiusKm": 130,
          "side": "A",
          "description": "Trung tâm tiếp viện hàng hải của Pizarro lập năm 1535."
        },
        {
          "name": "Kinh đô Mặt Trời Cusco & Vùng Rừng núi Vilcabamba",
          "lat": -13.53,
          "lng": -71.96,
          "radiusKm": 180,
          "side": "B",
          "description": "Trái tim văn minh và kháng chiến của Đế chế Inca."
        }
      ],
      "movements": [
        {
          "label": "Pizarro đổ bộ tiến lên Cajamarca (1532)",
          "from": [
            -5.19,
            -80.63
          ],
          "to": [
            -7.161,
            -78.512
          ],
          "side": "A",
          "year": "1532"
        },
        {
          "label": "Tiến chiếm Kinh đô Cusco (1533)",
          "from": [
            -7.161,
            -78.512
          ],
          "to": [
            -13.53,
            -71.96
          ],
          "side": "A",
          "year": "1533"
        }
      ]
    }
  },
  {
    "id": "imjin-war",
    "name": "Chiến Tranh Nhâm Thìn (Imjin): Liên Minh Triều Tiên – Minh Chống Nhật Bản",
    "englishName": "Imjin War (Japanese Invasions of Korea 1592–1598)",
    "eraId": "early-modern",
    "scale": "major",
    "region": "Bán đảo Triều Tiên & Vùng biển Nam Hải – Hoàng Hải",
    "startYear": 1592,
    "endYear": 1598,
    "dateDisplay": "05/1592 – 12/1598",
    "durationDisplay": "6 năm 7 tháng (Hai đợt xâm lược Nhâm Thìn 1592 & Đinh Dậu 1597)",
    "durationDays": 2400,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương quốc Triều Tiên (Nhà Joseon), Nghĩa binh Dân gian & Quân Viện trợ Nhà Minh",
        "badge": "Liên minh Joseon – Đại Minh",
        "commanders": [
          "Thủy sư Đô đốc Yi Sun-sin (Lý Thuần Thần)",
          "Nguyên soái Kwon Yul",
          "Đề đốc Nhà Minh Lý Như Tùng",
          "Đô đốc Thủy quân Minh Trần Lân",
          "Vua Seonjo, Thế tử Gwanghaegun & Lãnh nghị chính Ryu Seong-ryong",
          "Anh hùng Thành Jinju Kim Si-min & \"Hồng Y Tướng quân\" Nghĩa binh Kwak Jae-u",
          "Phó Đô đốc Thủy quân Yi Eok-gi & Kwon Jun – Jeong Un",
          "Thống soái Minh Dương Hạo, Tổng binh Ma Quý & Lão tướng Thủy quân Đặng Tử Long"
        ],
        "troopStrength": "Quân chính quy & nghĩa binh Joseon ~170.000–200.000 người + Quân viễn chinh Nhà Minh huy động ~110.000–160.000 quân qua hai giai đoạn; Hải quân Joseon có tàu bọc giáp Quy giáp thuyền (Geobukseon) & tàu Panokseon đại bác",
        "casualties": "~180.000 – 250.000 quân nhân Joseon & ~30.000–40.000 quân Minh tử thương (Đô đốc Yi Sun-sin trúng đạn hy sinh ngay khoảnh khắc toàn thắng trận cuối Noryang 1598)",
        "equipmentLosses": "Kinh thành Hanyang (Seoul) và Bình Nhưỡng thất thủ giai đoạn đầu 1592; hạm đội Joseon từng bị Nguyên Quân làm tan rã tại Chilcheollyang trước khi Yi Sun-sin khôi phục chỉ với 13 chiến thuyền!"
      },
      "sideB": {
        "name": "Quân Viễn chinh Nhật Bản Thời Azuchi-Momoyama (Chính quyền Toyotomi Hideyoshi)",
        "badge": "Nhật Bản – Chính quyền Toyotomi",
        "commanders": [
          "Quan bạch Toyotomi Hideyoshi",
          "Konishi Yukinaga",
          "Katō Kiyomasa",
          "Shimazu Yoshihiro",
          "Tổng tư lệnh Tiền phương Nhật Ukita Hideie, Kuroda Nagamasa & Kobayakawa Takakage",
          "Hai Đô đốc Thủy quân Nhật Bản: Tōdō Takatora & Wakizaka Yasuharu"
        ],
        "troopStrength": "Đợt 1 (1592): ~158.800 quân đổ bộ + 150.000 quân dự bị ở Nagoya (Kyushu); Đợt 2 (1597): ~141.500 lục-thủy quân trang bị dày đặc súng hỏa mai Tanegashima",
        "casualties": "~100.000 – 130.000 võ sĩ và binh lính Nhật tử trận, chết rét hoặc bệnh dịch",
        "equipmentLosses": "Mất hơn 400–500 chiến thuyền và tàu vận tải trên biển trước hạm đội của Đô đốc Yi Sun-sin, toàn bộ quân viễn chinh phải triệt thoái về Nhật cuối năm 1598"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">650.000 quân nhân ba quốc gia Đông Á (cuộc chiến quốc tế quy mô lớn nhất thế giới thế kỷ 16!)",
      "troopsNumeric": 650000,
      "totalDeathsEstimate": "~1.000.000+ người (bao gồm dân thường Triều Tiên thiệt mạng vì chiến sự và nạn đói)",
      "deathsNumeric": 1100000,
      "civilianToll": "Diện tích đất canh tác của Joseon sụt giảm tới 2/3 sau chiến tranh; hàng chục nghìn thợ gốm và học giả Triều Tiên bị bắt đưa sang Nhật",
      "materialAndEconomicCost": "Làm suy kiệt ngân khố thời Vạn Lịch của Nhà Minh (góp phần khiến Minh suy yếu trước Mãn Châu) và làm lung lay thế lực họ Toyotomi trước Tokugawa Ieyasu tại Nhật",
      "dailyDeathRateEstimate": "Hải chiến Myeongnyang (26/10/1597): 13 chiến thuyền của Yi Sun-sin đánh chìm 31 chiến thuyền trong hạm đội 133 tàu chiến Nhật mà không mất một chiếc tàu nào!"
    },
    "weaponsAndTactics": [
      "Bất bại tuyệt đối trên biển (23/23 trận toàn thắng!) của Thủy sư Đô đốc Yi Sun-sin: kết hợp tàu chiến gỗ thông dày hai tầng chèo Panokseon lắp thần công tầm xa với Tàu Quy giáp bọc gai sắt (Geobukseon) và chiến thuật \"Cánh hạc\" (Đảo Hansan 1592) cắt đứt hoàn toàn đường tiếp tế biển của lục quân Nhật",
      "Sự đụng độ giữa bộ binh súng hỏa mai Nhật Bản, pháo binh hạng nặng Công thành nhà Minh và hỏa tiễn phóng loạt Hwacha (bắn 100–200 mũi tên lửa cùng lúc) của Joseon tại pháo đài Haengju (1593)"
    ],
    "causes": "Sau khi thống nhất Nhật Bản năm 1590, Toyotomi Hideyoshi nuôi tham vọng chinh phục Đại Minh và yêu cầu Vương quốc Joseon \"mượn đường phạt Minh\"; khi Joseon từ chối, Nhật Bản mở cuộc đổ bộ khổng lồ vào Busan tháng 05/1592.",
    "phases": [
      {
        "phaseTitle": "Đổ bộ Thần tốc Của Lục quân Nhật & Chuỗi Chiến thắng Trên Biển Của Yi Sun-sin (1592)",
        "period": "05 – 12/1592",
        "description": "Quân Nhật chiếm Busan, chỉ mất 20 ngày tiến vào Hanyang rồi chiếm Bình Nhưỡng; nhưng trên biển Đô đốc Yi Sun-sin liên tiếp hủy diệt hạm đội tiếp vận Nhật tại Okpo, Sacheon và trận cánh hạc Đảo Hansan, khiến đà tiến của lục quân Nhật bị tê liệt vì thiếu lương thực."
      },
      {
        "phaseTitle": "Viện binh Nhà Minh Tham chiến, Đại thắng Bình Nhưỡng – Haengju & Đàm phán (1593 – 1596)",
        "period": "1593 – 1596",
        "description": "Đầu năm 1593 Đề đốc Lý Như Tùng dùng trọng pháo tái chiếm Bình Nhưỡng và Nguyên soái Kwon Yul dùng xe tên lửa Hwacha đánh lui 30.000 quân Nhật tại đồi Haengju, buộc quân Nhật rút về các pháo đài ven biển Nam Bộ đàm phán."
      },
      {
        "phaseTitle": "Tái xâm Đinh Dậu, Kỳ tích 13 Tàu Thắng 133 Tàu Ở Myeongnyang & Hải chiến Noryang (1597 – 1598)",
        "period": "1597 – 1598",
        "description": "Khi hòa đàm vỡ năm 1597, Yi Sun-sin được phục chức chỉ với 13 con tàu còn sót lại đã lợi dụng dòng xoáy thủy triều eo biển Myeongnyang đánh bại 133 chiến thuyền Nhật! Sau khi Hideyoshi qua đời (09/1598), liên quân thủy chiến Joseon – Minh (Yi Sun-sin & Trần Lân) tiêu diệt hơn 200 tàu Nhật trên đường rút chạy ở vịnh Noryang (16/12/1598)."
      }
    ],
    "outcome": "Chiến thắng bảo vệ trọn vẹn chủ quyền lãnh thổ của liên minh Triều Tiên Joseon – Đại Minh; Nhật Bản rút toàn bộ quân và tái lập hòa hiếu dưới thời Mạc phủ Tokugawa.",
    "historicalImpact": "Làm thay đổi tận gốc cán cân địa chính trị toàn Đông Bắc Á thế kỷ 17: sự sụp đổ của họ Toyotomi mở đường cho Tokugawa Ieyasu ở Nhật (1600), đồng thời sự hao tổn tài chính của nhà Minh tạo thời cơ cho Nỗ Nhĩ Cáp Xích (Hậu Kim / Mãn Thanh) trỗi dậy ở Liêu Đông.",
    "keyBattles": [
      {
        "name": "Đại Hải chiến Đảo Hansan (\"Trận Đồ Cánh Hạc\")",
        "date": "14/08/1592",
        "lat": 34.79,
        "lng": 128.48,
        "combatants": "56 chiến thuyền Joseon (Đô đốc Yi Sun-sin) vs 73 chiến thuyền Nhật Bản (Wakizaka Yasuharu)",
        "casualties": "47 chiến thuyền Nhật bị đánh chìm, 12 tàu bị bắt, ~9.000 quân Nhật thiệt mạng; Joseon không mất 1 con tàu nào",
        "summary": "Đập tan chiến lược \"thủy lục tịnh tiến\" của Toyotomi Hideyoshi."
      },
      {
        "name": "Trận Bảo vệ Sơn thành Haengju (Gần Seoul)",
        "date": "14/03/1593",
        "lat": 37.596,
        "lng": 126.826,
        "combatants": "~2.800 quân dân Joseon & xe hỏa tiễn Hwacha (Nguyên soái Kwon Yul) vs ~30.000 đại quân Nhật (Ukita Hideie)",
        "casualties": "Quân Nhật hứng chịu hàng nghìn thương vong trước mưa tên lửa Hwacha và phải rút bỏ vùng phụ cận Seoul",
        "summary": "Một trong Tam đại thắng trận của cuộc Chiến tranh Nhâm Thìn."
      },
      {
        "name": "Hải chiến Eo biển Myeongnyang (\"Kỳ tích 13 Đấu 133\")",
        "date": "26/10/1597",
        "lat": 34.573,
        "lng": 126.306,
        "combatants": "13 tàu Panokseon Joseon (Yi Sun-sin) vs 133 tàu chiến (và ~200 tàu hậu cần) Nhật Bản",
        "casualties": "0 tàu Joseon bị mất (chỉ 2 binh sĩ hy sinh trên soái hạm!) vs 31 chiến thuyền Nhật bị đánh đắm, Tư lệnh Kurushima Michifusa tử trận",
        "summary": "Một trong những kỳ tích hải chiến phi thường nhất trong toàn bộ lịch sử hải quân thế giới."
      },
      {
        "name": "Hải chiến Cuối cùng Tại Vịnh Noryang",
        "date": "16/12/1598",
        "lat": 34.945,
        "lng": 127.878,
        "combatants": "~150 chiến thuyền Liên quân Joseon – Đại Minh (Yi Sun-sin & Trần Lân) vs ~500 tàu Nhật Bản rút quân (Shimazu Yoshihiro)",
        "casualties": ">200 tàu Nhật bị đánh chìm hoặc bắt giữ; Đô đốc Yi Sun-sin trúng đạn hy sinh và dặn \"Hãy giấu cái chết của ta, cứ tiếp tục đánh trống trận!\"",
        "summary": "Trận đánh khép lại hoàn toàn 7 năm chiến tranh Đông Á."
      }
    ],
    "mapConfig": {
      "center": [
        36.2,
        128
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Vùng biển Nam Hải – Tuyến Phòng thủ Thép Của Đô đốc Yi Sun-sin",
          "lat": 34.75,
          "lng": 127.7,
          "radiusKm": 130,
          "side": "A",
          "description": "Vùng biển nơi Hải quân Joseon bất bại suốt 7 năm."
        },
        {
          "name": "Hành lang Viện trợ Bắc Bộ – Bình Nhưỡng (Joseon – Minh)",
          "lat": 39.02,
          "lng": 125.75,
          "radiusKm": 130,
          "side": "A",
          "description": "Hướng phản công trên bộ của liên quân Minh – Triều."
        },
        {
          "name": "Đầu cầu Đổ bộ Busan & Kyushu (Nhật Bản)",
          "lat": 34.4,
          "lng": 129.4,
          "radiusKm": 120,
          "side": "B",
          "description": "Bàn đạp xuất quân và hệ thống pháo đài ven biển của quân Nhật."
        }
      ],
      "movements": [
        {
          "label": "Quân Nhật đổ bộ Busan tiến lên Hanyang – Bình Nhưỡng (1592)",
          "from": [
            35.1,
            129.04
          ],
          "to": [
            39.02,
            125.75
          ],
          "side": "B",
          "year": "1592"
        },
        {
          "label": "Liên quân Minh – Joseon phản công thu hồi Bình Nhưỡng & Seoul (1593)",
          "from": [
            40.1,
            124.38
          ],
          "to": [
            37.56,
            126.97
          ],
          "side": "A",
          "year": "1593"
        }
      ]
    }
  },
  {
    "id": "great-northern-war",
    "name": "Đại Chiến Bắc Âu (Nga vs. Đế Quốc Thụy Điển)",
    "englishName": "Great Northern War",
    "eraId": "early-modern",
    "scale": "major",
    "region": "Biển Baltic, Nga, Ukraina (Poltava), Ba Lan, Phần Lan & Bắc Âu",
    "startYear": 1700,
    "endYear": 1721,
    "dateDisplay": "1700 – 1721",
    "durationDisplay": "21 năm tranh giành bá quyền vùng Baltic và Đông Bắc Âu",
    "durationDays": 7850,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Nước Nga Sa hoàng / Đế quốc Nga & Liên minh Đan Mạch-Na Uy – Ba Lan-Saxony",
        "badge": "Đế quốc Nga & Liên minh Bắc Âu",
        "commanders": [
          "Sa hoàng Peter I Đại đế",
          "Nguyên soái Aleksandr Menshikov",
          "Nguyên soái Boris Sheremetev",
          "Tổng Đô đốc Nga Fyodor Apraksin & Nguyên soái Anikita Repnin",
          "Quốc vương Đan Mạch – Na Uy Frederick IV & Phó Đô đốc Huyền thoại Peter Tordenskjold",
          "Quốc vương Ba Lan – Saxony Augustus II Mạnh mẽ & Thống chế Schulenburg"
        ],
        "troopStrength": "Quân đội cải cách hiện đại của Peter Đại đế >200.000 lục quân chính quy và Hạm đội Baltic đóng mới từ con số không",
        "casualties": "~120.000 – 180.000 quân nhân Liên minh tử trận hoặc chết vì giá rét, dịch bệnh",
        "equipmentLosses": "Thất bại nặng nề ở trận đầu Narva (1700, mất toàn bộ pháo binh) trước khi Peter Đại đế đúc lại pháo mới và toàn thắng từ 1709"
      },
      "sideB": {
        "name": "Đế quốc Thụy Điển & Lực lượng Cossack Đồng minh của Hetman Mazepa",
        "badge": "Đế quốc Thụy Điển",
        "commanders": [
          "Quốc vương Charles XII (Karl XII)",
          "Thống chế Carl Gustav Rehnskiöld",
          "Adam Ludwig Lewenhaupt",
          "Thống chế Thụy Điển Magnus Stenbock & Tướng Carl Gustaf Armfeldt",
          "Hetman Cossack Ivan Mazepa & Quốc vương Ba Lan Thân Thụy Điển Stanisław Leszczyński",
          "Nữ hoàng Thụy Điển Ulrika Eleonora, Quốc vương Frederick I & Bá tước Arvid Horn"
        ],
        "troopStrength": "~70.000 – 110.000 tinh binh Caroleans (kỷ luật xung kích lưỡi lê và hỏa lực cực kỳ thiện chiến)",
        "casualties": "~200.000 binh sĩ Thụy Điển tử trận, chết cóng mùa đông 1708–1709 hoặc bị bắt làm tù binh (Vua Charles XII tử trận năm 1718 tại Na Uy)",
        "equipmentLosses": "Toàn bộ đạo quân viễn chinh chính quy bị xóa sổ tại Poltava & Perevolochna (1709); mất toàn bộ các tỉnh Đông Baltic (Estonia, Livonia, Ingria)"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">600.000 binh sĩ các cường quốc Bắc – Đông Âu",
      "troopsNumeric": 650000,
      "totalDeathsEstimate": "~350.000 – 500.000 người (cộng nạn đói và dịch hạch vùng Baltic 1710)",
      "deathsNumeric": 420000,
      "civilianToll": "Phần Lan, Estonia, Latvia và Ba Lan chịu tàn phá nặng nề và dịch hạch suốt hai thập kỷ giao tranh",
      "materialAndEconomicCost": "Peter Đại đế xây dựng thủ đô cảng mới Saint Petersburg (1703) ngay trên vùng đất cửa sông Neva vừa giành được giữa cuộc chiến!",
      "dailyDeathRateEstimate": "Trận Poltava (08/07/1709): ~10.000 quân Thụy Điển thương vong và 16.000 quân còn lại đầu hàng 3 ngày sau đó, lật đổ vị thế siêu cường của Thụy Điển chỉ trong một buổi sáng"
    },
    "weaponsAndTactics": [
      "Chiến thuật tấn công xung kích quyết liệt \"Gå-På\" của bộ binh Caroleans Thụy Điển (tiến sát ở cự ly 30 bước mới nổ súng đồng loạt rồi xông thẳng lưỡi lê) đối đầu hệ thống đồn lũy Redoubt chữ T kết hợp hơn 100 khẩu đại bác cơ động của Peter Đại đế tại Poltava (1709)",
      "Tác chiến hải quân thuyền chèo Galley luồn lách qua quần đảo đá ven bờ Phần Lan giúp Hải quân non trẻ của Nga thắng Hải quân Hoàng gia Thụy Điển tại Mũi Gangut (1714)"
    ],
    "causes": "Liên minh Nga – Đan Mạch – Saxony-Ba Lan muốn phá thế độc quyền \"hồ nội địa Biển Baltic\" của Đế quốc Thụy Điển khi vị vua trẻ Charles XII mới lên ngôi ở tuổi 15–18.",
    "phases": [
      {
        "phaseTitle": "Cơn lốc Chiến thắng Của Vị Vua 18 Tuổi Charles XII Tại Narva & Ba Lan (1700 – 1707)",
        "period": "1700 – 1707",
        "description": "Charles XII bất ngờ đổ bộ buộc Đan Mạch rút khỏi vòng chiến, dùng 10.000 quân đánh tan 37.000 quân Nga trong bão tuyết Narva (11/1700) rồi dành 6 năm truất ngôi Vua Ba Lan-Saxony — vô tình cho Peter Đại đế thời gian quý báu để cải tổ quân đội và lập thành Saint Petersburg (1703)."
      },
      {
        "phaseTitle": "Chiến dịch Viễn chinh Đông Tiến & Bước ngoặt Poltava (1708 – 1709)",
        "period": "1708 – 1709",
        "description": "Mùa đông giá băng kỷ lục 1708–1709 và chiến thuật vườn không nhà trống của Nga cùng trận Lesnaya chặt đứt đoàn xe lương Thụy Điển khiến quân Charles XII suy yếu trầm trọng trước khi bị đại quân Peter Đại đế đè bẹp hoàn toàn tại Poltava (Ukraina, 08/07/1709)."
      },
      {
        "phaseTitle": "Nga Làm Chủ Bờ Đông Baltic & Hòa ước Nystad (1710 – 1721)",
        "period": "1710 – 1721",
        "description": "Quân Nga chiếm Riga, Tallinn, tiến qua Phần Lan và thắng hải chiến Gangut (1714); Charles XII tử trận khi vây pháo đài Fredriksten ở Na Uy (1718), dẫn đến Hòa ước Nystad (1721) công nhận sự ra đời của Đế quốc Nga."
      }
    ],
    "outcome": "Chấm dứt Kỷ nguyên Đại cường quốc của Thụy Điển; Nga giành trọn cửa ngõ ra Biển Baltic và Peter I chính thức xưng Hoàng đế Đế quốc Nga (1721).",
    "historicalImpact": "Đưa Nước Nga vươn lên hàng ngũ các Đại Cường quốc Châu Âu lần đầu tiên trong lịch sử, làm thay đổi vĩnh viễn cán cân quyền lực Đông và Bắc Âu.",
    "keyBattles": [
      {
        "name": "Trận Bão tuyết Narva (Estonia)",
        "date": "30/11/1700",
        "lat": 59.377,
        "lng": 28.19,
        "combatants": "~10.500 quân Thụy Điển (Vua Charles XII) vs ~37.000 quân Nga",
        "casualties": "~1.900 quân Thụy Điển vs ~8.000–9.000 quân Nga tử thương và hàng vạn bị bắt",
        "summary": "Thất bại thức tỉnh thúc đẩy Sa hoàng Peter Đại đế hiện đại hóa triệt để quân đội Nga."
      },
      {
        "name": "Đại chiến Bước ngoặt Poltava",
        "date": "08/07/1709",
        "lat": 49.631,
        "lng": 34.553,
        "combatants": "~42.000–45.000 quân Nga & 102 khẩu pháo (Peter Đại đế) vs ~20.000–24.000 quân Thụy Điển & chỉ 4 khẩu pháo còn đạn",
        "casualties": "~4.600 quân Nga thương vong vs ~9.200 quân Thụy Điển tử thương/bị bắt tại trận và 16.000 đầu hàng tại sông Dnieper",
        "summary": "Một trong những trận đánh xoay chuyển địa chính trị lớn nhất lịch sử châu Âu cận đại."
      },
      {
        "name": "Hải chiến Mũi Gangut (Hanko, Phần Lan)",
        "date": "07/08/1714",
        "lat": 59.83,
        "lng": 22.95,
        "combatants": "99 thuyền chèo Galley Nga (Đô đốc Apraksin & Peter Đại đế) vs Hải đội Thụy Điển (Nils Ehrenskiöld)",
        "casualties": "Toàn bộ phân hạm đội Thụy Điển bị bắt giữ",
        "summary": "Chiến thắng quan trọng đầu tiên trong lịch sử Hải quân Nga."
      }
    ],
    "mapConfig": {
      "center": [
        55.5,
        26.5
      ],
      "zoom": 4,
      "theaters": [
        {
          "name": "Thủ đô Mới Saint Petersburg & Bờ Đông Baltic (Đế quốc Nga)",
          "lat": 59.93,
          "lng": 30.33,
          "radiusKm": 180,
          "side": "A",
          "description": "\"Cửa sổ trông ra Châu Âu\" của Peter Đại đế."
        },
        {
          "name": "Stockholm & Lõi Đế quốc Thụy Điển",
          "lat": 59.33,
          "lng": 18.06,
          "radiusKm": 190,
          "side": "B",
          "description": "Trung tâm của Đế quốc Thụy Điển."
        }
      ],
      "movements": [
        {
          "label": "Charles XII viễn chinh từ Ba Lan xuống Poltava (1708–1709)",
          "from": [
            52.23,
            21.01
          ],
          "to": [
            49.631,
            34.553
          ],
          "side": "B",
          "year": "1709"
        },
        {
          "label": "Hạm đội Nga tiến công làm chủ vịnh Phần Lan (1710–1714)",
          "from": [
            59.93,
            30.33
          ],
          "to": [
            59.83,
            22.95
          ],
          "side": "A",
          "year": "1714"
        }
      ]
    }
  },
  {
    "id": "seven-years-war",
    "name": "Chiến Tranh Bảy Năm (Đại Chiến Toàn Cầu Đầu Tiên)",
    "englishName": "Seven Years' War",
    "eraId": "early-modern",
    "scale": "world",
    "region": "Trung Âu, Bắc Mỹ (Canada – Ohio), Tiểu lục địa Ấn Độ, Caribe & Đại Tây Dương",
    "startYear": 1756,
    "endYear": 1763,
    "dateDisplay": "1756 – 1763 (Xung đột Bắc Mỹ từ 1754)",
    "durationDisplay": "7 năm giao tranh đồng thời trên 5 châu lục (Winston Churchill gọi là \"Thế chiến thực sự đầu tiên\")",
    "durationDays": 2555,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương quốc Đại Anh, Vương quốc Phổ, Tuyển hầu quốc Hanover & Bồ Đào Nha",
        "badge": "Liên minh Anh – Phổ",
        "commanders": [
          "Quốc vương Phổ Frederick II Đại đế",
          "Thiếu tướng Anh James Wolfe",
          "Robert Clive (Mặt trận Ấn Độ)",
          "Thủ tướng Chiến lược William Pitt Già",
          "Quốc vương Anh George II – George III & Tổng tư lệnh Bắc Mỹ Jeffery Amherst",
          "Thủy sư Đô đốc Anh Edward Hawke (Hải chiến Vịnh Quiberon) & Đô đốc George Anson",
          "Thân vương Ferdinand Xứ Brunswick, Hoàng đệ Phổ Henry & Hai Kỵ tướng Seydlitz – Zieten"
        ],
        "troopStrength": "Phổ ~150.000–200.000 tinh binh giữ mặt trận lục địa châu Âu; Đế quốc Anh huy động >120.000 thủy thủ Hải quân Hoàng gia và ~90.000 lục quân/dân binh thuộc địa khắp Bắc Mỹ – Ấn Độ",
        "casualties": "~180.000 quân Phổ tử thương (nước Phổ suýt diệt vong trước \"Phép màu Nhà Brandenburg\" 1762!) và ~20.000–30.000 quân Anh",
        "equipmentLosses": "Berlin từng bị quân Nga – Áo đột kích chiếm ngắn hạn năm 1760"
      },
      "sideB": {
        "name": "Vương quốc Pháp, Quân chủ Habsburg Áo, Đế quốc Nga, Thụy Điển & Đế quốc Tây Ban Nha (từ 1762)",
        "badge": "Liên minh Pháp – Áo – Nga – Tây Ban Nha",
        "commanders": [
          "Nữ hoàng Áo Maria Theresa",
          "Thống chế Áo Leopold von Daun",
          "Hầu tước Pháp Louis-Joseph de Montcalm",
          "Nguyên soái Nga Pyotr Saltykov",
          "Quốc vương Pháp Louis XV, Thống chế Thân vương Soubise, Bá tước Lally & Bougainville",
          "Hai Đại Thống chế Áo: Ernst Gideon von Laudon & Franz Moritz von Lacy",
          "Nữ hoàng Nga Elizabeth Petrovna, Tướng Zakhar Chernyshyov & Bá tước Pyotr Rumyantsev"
        ],
        "troopStrength": "Đại liên minh áp đảo quân số >500.000 – 650.000 quân vây ép nước Phổ từ bốn hướng tại châu Âu và đồn trú Bắc Mỹ – Ấn Độ",
        "casualties": ">400.000 – 550.000 binh sĩ các nước Liên minh tử trận, bị thương và chết vì bệnh dịch hàng hải",
        "equipmentLosses": "Pháp mất toàn bộ đế chế thuộc địa Tân Pháp (Canada), vùng Đông sông Mississippi và các thương điểm chủ lực tại Ấn Độ; Tây Ban Nha từng mất cả La Habana và Manila vào tay Hải quân Anh năm 1762!"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.400.000 quân nhân lục-hải quân khắp Âu – Mỹ – Á – Phi",
      "troopsNumeric": 1450000,
      "totalDeathsEstimate": "~900.000 – 1.400.000 người",
      "deathsNumeric": 1150000,
      "civilianToll": "Vùng Silesia, Đông Phổ và thung lũng Ohio – Québec hứng chịu tàn phá nặng nề",
      "materialAndEconomicCost": "Gánh nặng nợ chiến tranh khổng lồ của cả Anh và Pháp trở thành nguyên nhân trực tiếp châm ngòi Cách mạng Hoa Kỳ (1775, do Anh đánh thuế thuộc địa bù nợ!) và Đại Cách mạng Pháp (1789)!",
      "dailyDeathRateEstimate": "Trận Kunersdorf (12/08/1759): ~35.000 binh sĩ Nga – Áo – Phổ thương vong chỉ trong 6 giờ pháo kích và xung phong"
    },
    "weaponsAndTactics": [
      "Đội hình tiến công \"Thê đội Xiên\" (Oblique Order) bậc thầy của Vua Phổ Frederick Đại đế tại trận Leuthen (1757): tập trung 2/3 hỏa lực súng hỏa mai bắn nhanh bằng thông nòng sắt đánh sập một cánh quân Áo đông gấp đôi!",
      "Chiến lược toàn cầu của Thủ tướng Anh William Pitt: dùng vàng tài trợ nước Phổ ghìm chân Pháp ở châu Âu trong khi Hải quân Hoàng gia Anh khóa chặt Đại Tây Dương để đánh chiếm Canada, Caribe và Bengal (Ấn Độ)"
    ],
    "causes": "Cuộc \"Cách mạng Ngoại giao 1756\" đảo ngược liên minh châu Âu: Áo bắt tay Pháp – Nga nhằm thu hồi vùng Silesia giàu khoáng sản từ tay nước Phổ, hòa quyện cùng cuộc chiến tranh giành thuộc địa Bắc Mỹ và Ấn Độ giữa Anh và Pháp.",
    "phases": [
      {
        "phaseTitle": "Cặp Đại thắng Kép Của Frederick Đại đế Tại Rossbach – Leuthen & Trận Plassey Ấn Độ (1756 – 1757)",
        "period": "1756 – 1757",
        "description": "Chỉ trong vòng 1 tháng cuối năm 1757, Frederick Đại đế đánh tan liên quân Pháp ở Rossbach rồi đại thắng quân Áo ở Leuthen; cùng năm đó tại Ấn Độ, Robert Clive thắng trận Plassey đặt nền móng quyền cai trị của Anh tại tiểu lục địa Ấn Độ."
      },
      {
        "phaseTitle": "\"Năm Kỳ diệu 1759\" Của Nước Anh (Hạ Thành Québec) & Cơn Nguy Khốn Của Nước Phổ (1758 – 1761)",
        "period": "1758 – 1761",
        "description": "Tháng 09/1759 Tướng Anh James Wolfe trèo vách đá ban đêm thắng Tướng Pháp Montcalm trên Đồng bằng Abraham (Québec), định đoạt Bắc Mỹ nói tiếng Anh; tại châu Âu, Phổ kiệt sức trước liên quân Nga – Áo."
      },
      {
        "phaseTitle": "\"Phép màu Nhà Brandenburg\" & Hòa ước Paris – Hubertusburg (1762 – 1763)",
        "period": "1762 – 1763",
        "description": "Đầu năm 1762 Nữ hoàng Nga Elizabeth đột ngột qua đời, tân Sa hoàng Peter III ngưỡng mộ Frederick Đại đế nên rút Nga khỏi chiến tranh cứu sống nước Phổ; năm 1763 Hòa ước Paris trao trọn Canada và bá quyền Ấn Độ cho Anh, còn Phổ giữ vững Silesia."
      }
    ],
    "outcome": "Đế quốc Anh trở thành siêu cường hàng hải – thuộc địa số một toàn cầu; Vương quốc Phổ khẳng định vị thế đại cường quân sự ở Trung Âu.",
    "historicalImpact": "Định hình Bắc Mỹ trở thành châu lục nói tiếng Anh, mở đầu gần 200 năm Anh cai trị Ấn Độ và gieo mầm tài chính trực tiếp dẫn tới hai cuộc đại cách mạng thế kỷ 18: Cách mạng Mỹ (1776) và Cách mạng Pháp (1789).",
    "keyBattles": [
      {
        "name": "Trận Plassey (Tây Bengal, Ấn Độ)",
        "date": "23/06/1757",
        "lat": 23.8,
        "lng": 88.25,
        "combatants": "~3.000 quân Công ty Đông Ấn Anh (Robert Clive) vs ~50.000 quân Nawab xứ Bengal & pháo binh Pháp",
        "casualties": "~70 quân Anh thương vong vs ~500 quân Bengal (do tướng Mir Jafar ngầm ly khai không tham chiến)",
        "summary": "Bước ngoặt mở đầu sự thống trị của Đế quốc Anh tại toàn bộ tiểu lục địa Ấn Độ."
      },
      {
        "name": "Trận Leuthen (Silesia / Ba Lan)",
        "date": "05/12/1757",
        "lat": 51.132,
        "lng": 16.801,
        "combatants": "~36.000 quân Phổ (Vua Frederick II Đại đế) vs ~66.000 quân Habsburg Áo",
        "casualties": "~6.300 quân Phổ vs ~22.000 quân Áo thương vong và bị bắt cùng 116 khẩu pháo",
        "summary": "Napoleon Bonaparte sau này ca ngợi Leuthen là \"kiệt tác cơ động chiến thuật của mọi thời đại\"."
      },
      {
        "name": "Trận Đồng bằng Abraham (Québec, Canada)",
        "date": "13/09/1759",
        "lat": 46.803,
        "lng": -71.22,
        "combatants": "~4.400 quân Anh (Tướng James Wolfe) vs ~4.500 quân Pháp & dân quân (Hầu tước Montcalm)",
        "casualties": "Cả hai vị tư lệnh James Wolfe và Montcalm đều trúng đạn hy sinh trong trận đánh quyết định chỉ kéo dài 30 phút!",
        "summary": "Chấm dứt sự tồn tại của đế chế Tân Pháp (New France) ở Bắc Mỹ."
      }
    ],
    "mapConfig": {
      "center": [
        38,
        -10
      ],
      "zoom": 2,
      "theaters": [
        {
          "name": "Chiến trường Lục địa Trung Âu (Phổ – Silesia)",
          "lat": 51.8,
          "lng": 14.5,
          "radiusKm": 350,
          "side": "contested",
          "description": "Vòng vây 4 phía quanh Vương quốc Phổ của Frederick Đại đế."
        },
        {
          "name": "Mặt trận Bắc Mỹ (Québec & Thung lũng Ohio)",
          "lat": 45.5,
          "lng": -73.5,
          "radiusKm": 450,
          "side": "A",
          "description": "Chiến trường kết thúc quyền lực thuộc địa Pháp ở Canada."
        },
        {
          "name": "Mặt trận Bengal & Nam Ấn Độ",
          "lat": 22.8,
          "lng": 87.8,
          "radiusKm": 350,
          "side": "A",
          "description": "Nơi Công ty Đông Ấn Anh giành quyền kiểm soát Bengal."
        }
      ],
      "movements": [
        {
          "label": "1759: Hải quân Hoàng gia Anh vượt Bắc Đại Tây Dương tiến vào vịnh và sông Saint Lawrence công chiếm Québec",
          "from": [
            50.8,
            -1.1
          ],
          "waypoints": [
            [
              50.2,
              -25
            ],
            [
              47.5,
              -52
            ],
            [
              49.2,
              -64.5
            ]
          ],
          "to": [
            46.803,
            -71.22
          ],
          "side": "A",
          "year": "1759"
        },
        {
          "label": "Frederick Đại đế cơ động phản kích Rossbach – Leuthen (1757)",
          "from": [
            51.25,
            11.9
          ],
          "to": [
            51.132,
            16.801
          ],
          "side": "A",
          "year": "1757"
        }
      ]
    }
  },
  {
    "id": "american-revolutionary-war",
    "name": "Chiến Tranh Cách Mạng Độc Lập Hoa Kỳ",
    "englishName": "American Revolutionary War",
    "eraId": "early-modern",
    "scale": "major",
    "region": "13 Thuộc địa Bờ Đông Bắc Mỹ, Caribe & Vùng biển Đại Tây Dương",
    "startYear": 1775,
    "endYear": 1783,
    "dateDisplay": "19/04/1775 – 03/09/1783",
    "durationDisplay": "8 năm 4 tháng (Tuyên ngôn Độc lập ngày 04/07/1776)",
    "durationDays": 3059,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Hợp chúng quốc Hoa Kỳ (13 Thuộc địa Thống nhất) & Liên minh Vương quốc Pháp – Tây Ban Nha – Hà Lan",
        "badge": "Hoa Kỳ & Liên minh Pháp",
        "commanders": [
          "Đại tướng Tổng tư lệnh George Washington",
          "Hầu tước xứ Lafayette",
          "Bá tước Rochambeau",
          "Thiếu tướng Nathanael Greene",
          "Nhà Ngoại giao Chiến lược Benjamin Franklin, John Hancock & John Adams",
          "Tướng Pháo binh Henry Knox, Horatio Gates (Saratoga), Daniel Morgan & Đô đốc John Paul Jones",
          "Đô đốc Pháp Bá tước de Grasse (Vịnh Chesapeake) & Thống đốc Tây Ban Nha Bernardo de Gálvez",
          "Các Tướng Tình nguyện Châu Âu: Nam tước Phổ Von Steuben & Hai Anh hùng Ba Lan Kościuszko – Pulaski"
        ],
        "troopStrength": "~230.000 lính Lục quân Lục địa & ~145.000 dân quân luân phiên qua 8 năm (thường trực mỗi chiến dịch ~15.000–35.000 quân) + ~12.000 quân viễn chinh và 36 chiến hạm Pháp tại Yorktown",
        "casualties": "~25.000 – 50.000 chiến sĩ Mỹ thiệt mạng (8.000 tử trận, phần lớn chết vì giá rét Valley Forge và bệnh đậu mùa trong trại tù) + ~10.000 quân Pháp – Tây Ban Nha",
        "equipmentLosses": "Mất thành phố New York (1776) và Charleston (1780) trước khi bao vây hợp đồng thủy – bộ thắng quyết định tại Yorktown (1781)"
      },
      "sideB": {
        "name": "Đế quốc Đại Anh, Quân Bảo hoàng Mỹ (Loyalists) & Lính đánh thuê Đức Xứ Hesse",
        "badge": "Đế quốc Anh & Quân Hesse",
        "commanders": [
          "Tướng William Howe",
          "Trung tướng Charles Cornwallis",
          "Tướng John Burgoyne",
          "Quốc vương Anh George III, Thủ tướng Huân tước North & Bộ trưởng Chiến tranh Thuộc địa Germain",
          "Hai Tổng tư lệnh Quân Anh Tại Bắc Mỹ: Tướng Thomas Gage & Trung tướng Sir Henry Clinton",
          "Đô đốc George Rodney, Kỵ tướng Banastre Tarleton & Tướng Đào tẩu Benedict Arnold"
        ],
        "troopStrength": "~56.000 quân chính quy Áo Đỏ (Redcoats), ~30.000 lính đánh thuê người Đức (Hessians), ~25.000 quân Bảo hoàng và các bộ lạc Iroquois đồng minh",
        "casualties": "~24.000+ quân Anh & ~7.700 lính Hesse thiệt mạng (cùng hai đạo quân chủ lực của Burgoyne 6.000 người ở Saratoga và Cornwallis 8.000 người ở Yorktown phải hạ vũ khí đầu hàng!)",
        "equipmentLosses": "Mất hoàn toàn 13 thuộc địa giàu có ở Bắc Mỹ theo Hòa ước Paris (1783)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~500.000+ binh sĩ, thủy thủ và dân quân các nước tham chiến",
      "troopsNumeric": 520000,
      "totalDeathsEstimate": "~100.000 – 130.000 người (gồm quân nhân và dịch đậu mùa Bắc Mỹ 1775–1782)",
      "deathsNumeric": 115000,
      "civilianToll": "~60.000–80.000 người Mỹ Bảo hoàng (Loyalists) di cư sang Canada (Ontario, Nova Scotia) sau chiến tranh",
      "materialAndEconomicCost": "Khoản viện trợ ~1,3 tỷ Livres của Vua Pháp Louis XVI giúp Mỹ giành độc lập nhưng trực tiếp đẩy ngân sách hoàng gia Pháp vào phá sản dẫn tới Cách mạng Pháp 1789!",
      "dailyDeathRateEstimate": "Trận Đồi Bunker (17/06/1775): >1.050 sĩ quan và binh lính Anh thương vong chỉ sau 3 đợt xung phong lên đồi trước hỏa lực dân quân thuộc địa"
    },
    "weaponsAndTactics": [
      "Kết hợp đội hình tác chiến tuyến chính quy châu Âu (được Nam tước Phổ von Steuben huấn luyện qua mùa đông khắc nghiệt Valley Forge 1777–1778) với xạ thủ súng trường rãnh xoắn đường dài Kentucky/Pennsylvania bắn tỉa sĩ quan chỉ huy đối phương trong rừng rậm",
      "Tác chiến liên hợp Hải – Lục quân Pháp – Mỹ mẫu mực năm 1781: Hạm đội Pháp của Đô đốc de Grasse đánh bật Hải quân Anh ở vịnh Chesapeake khóa chặt đường biển trong khi đại quân Washington – Rochambeau hành quân thần tốc từ New York xuống bao vây Yorktown trên bộ!"
    ],
    "causes": "Việc Quốc hội Anh áp đặt hàng loạt sắc thuế mới (Đạo luật Tem thư, Thuế Trà — dẫn tới Vụ Đổ Trà Boston 1773) mà không cho cư dân 13 thuộc địa có đại biểu tại Nghị viện London (\"Không đóng thuế nếu không có đại diện\" — No taxation without representation).",
    "phases": [
      {
        "phaseTitle": "Phát súng Lexington, Tuyên ngôn Độc lập (04/07/1776) & Vượt sông Delaware Đêm Giáng sinh (1775 – 1776)",
        "period": "1775 – 1776",
        "description": "Chiến sự nổ ra tại Lexington & Concord (04/1775); ngày 04/07/1776 Đại hội Lục địa tại Philadelphia thông qua Tuyên ngôn Độc lập của Thomas Jefferson; giữa lúc nguy ngập sau khi mất New York, đêm Giáng sinh 1776 George Washington vượt sông băng Delaware đánh úp quân Hesse tại Trenton vực dậy tinh thần cách mạng."
      },
      {
        "phaseTitle": "Bước ngoặt Saratoga (1777) Đưa Nước Pháp Chính thức Liên minh Tham chiến (1777 – 1780)",
        "period": "1777 – 1780",
        "description": "Tháng 10/1777 quân Mỹ vây bắt trọn đạo quân Anh của Tướng Burgoyne tại Saratoga, thuyết phục Pháp (do Benjamin Franklin vận động tại Paris) rồi Tây Ban Nha và Hà Lan tuyên chiến với Anh, biến cuộc chiến thuộc địa thành chiến tranh đại dương toàn cầu."
      },
      {
        "phaseTitle": "Chiến dịch Miền Nam & Đòn Quyết định Bao vây Yorktown (1781 – 1783)",
        "period": "1781 – 1783",
        "description": "Nathanael Greene bào mòn quân Anh ở miền Nam, dồn Tướng Cornwallis về bán đảo Yorktown (Virginia); tháng 10/1781 liên quân Mỹ – Pháp cùng hạm đội Pháp khóa chặt vòng vây buộc 8.000 quân Cornwallis đầu hàng ngày 19/10/1781, dẫn đến Hiệp ước Paris công nhận độc lập Hoa Kỳ (03/09/1783)."
      }
    ],
    "outcome": "Đế quốc Anh chính thức công nhận nền độc lập và chủ quyền của Hợp chúng quốc Hoa Kỳ trải rộng từ Đại Tây Dương tới sông Mississippi.",
    "historicalImpact": "Khai sinh nước cộng hòa dân chủ hiến định hiện đại lớn đầu tiên trong lịch sử thế giới (sau thực dân hóa) và truyền ngọn lửa cảm hứng trực tiếp sang Cách mạng Pháp (1789), Cách mạng Haiti (1804) và phong trào Độc lập Mỹ Latinh.",
    "keyBattles": [
      {
        "name": "Trận Lexington, Concord & Đồi Bunker (Boston)",
        "date": "04 – 06/1775",
        "lat": 42.376,
        "lng": -71.06,
        "combatants": "Dân quân Yêu nước Massachusetts vs Quân đồn trú Anh (Tướng Gage & Howe)",
        "casualties": "~450 dân quân Mỹ vs >1.050 lính Áo Đỏ Anh thương vong tại Đồi Bunker",
        "summary": "\"Phát súng vang dội khắp hoàn cầu\" mở màn Chiến tranh Độc lập Hoa Kỳ."
      },
      {
        "name": "Chiến dịch Bước ngoặt Saratoga (Bang New York)",
        "date": "19/09 – 17/10/1777",
        "lat": 42.999,
        "lng": -73.637,
        "combatants": "~15.000 quân Lục địa Mỹ (Horatio Gates & Benedict Arnold) vs ~7.200 quân Anh (Tướng John Burgoyne)",
        "casualties": "Toàn bộ đạo quân còn lại gần 6.000 người của Tướng Burgoyne hạ vũ khí đầu hàng",
        "summary": "Chiến thắng ngoại giao – quân sự then chốt đưa Pháp chính thức ký Hiệp ước Liên minh với Hoa Kỳ (1778)."
      },
      {
        "name": "Trận Bao vây Liên hợp Yorktown (Virginia)",
        "date": "28/09 – 19/10/1781",
        "lat": 37.238,
        "lng": -76.509,
        "combatants": "~19.900 liên quân Mỹ – Pháp (George Washington, Rochambeau, Lafayette) & Hạm đội Pháp de Grasse vs ~9.000 quân Anh (Lord Cornwallis)",
        "casualties": "~390 quân Mỹ-Pháp thương vong vs >8.000 quân Anh bị bắt sống khi Cornwallis đầu hàng",
        "summary": "Trận quyết chiến trên bộ cuối cùng chấm dứt ý chí tiếp tục chiến tranh của Quốc hội Anh."
      }
    ],
    "mapConfig": {
      "center": [
        39.5,
        -75.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Thủ đô Cách mạng Philadelphia & Miền Đông Bắc (New England)",
          "lat": 40.5,
          "lng": -74.5,
          "radiusKm": 220,
          "side": "A",
          "description": "Nơi ra đời Tuyên ngôn Độc lập 1776 và quân chủ lực của Washington."
        },
        {
          "name": "Căn cứ Hải quân Anh Tại New York & Bán đảo Virginia",
          "lat": 38.5,
          "lng": -75.5,
          "radiusKm": 190,
          "side": "contested",
          "description": "Trục cơ động dẫn tới trận quyết chiến Yorktown 1781."
        }
      ],
      "movements": [
        {
          "label": "Liên quân Washington – Rochambeau hành quân thần tốc xuống Yorktown (1781)",
          "from": [
            41,
            -73.9
          ],
          "to": [
            37.238,
            -76.509
          ],
          "side": "A",
          "year": "1781"
        },
        {
          "label": "Hạm đội Pháp de Grasse khóa chặt vịnh Chesapeake (09/1781)",
          "from": [
            20,
            -72
          ],
          "to": [
            36.96,
            -76
          ],
          "side": "A",
          "year": "1781"
        }
      ]
    }
  },
  {
    "id": "south-american-independence-wars",
    "name": "Các Cuộc Chiến Tranh Độc Lập Nam Mỹ (Bolívar & San Martín)",
    "englishName": "Spanish American Wars of Independence in South America",
    "eraId": "industrial-19c",
    "scale": "world",
    "region": "Toàn Lục địa Nam Mỹ (Dãy Andes: Venezuela, Colombia, Ecuador, Peru, Bolivia, Argentina, Chile)",
    "startYear": 1810,
    "endYear": 1825,
    "dateDisplay": "1810 – 1825",
    "durationDisplay": "15 năm giải phóng toàn bộ lục địa Nam Mỹ khỏi 300 năm chế độ thực dân Tây Ban Nha",
    "durationDays": 5475,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Các Đạo Quân Giải Phóng Nam Mỹ (Đại Colombia, Río de la Plata / Argentina, Chile & Peru)",
        "badge": "Quân Giải phóng Nam Mỹ",
        "commanders": [
          "Simón Bolívar (\"Người Giải phóng\")",
          "Đại tướng José de San Martín",
          "Nguyên soái Antonio José de Sucre",
          "Bernardo O'Higgins",
          "Phó Tổng thống Đại Colombia Francisco de Paula Santander & \"Sư tử Đồng cỏ\" José Antonio Páez",
          "Tướng Manuel Belgrano (Người Tạo Quốc kỳ Argentina), Martín Güemes & Đô đốc Huân tước Cochrane",
          "Nguyên soái Andrés de Santa Cruz, Nguyên soái Agustín Gamarra & Nữ Tướng Juana Azurduy"
        ],
        "troopStrength": "Hai gọng kìm chiến lược từ Bắc (Đạo quân Giải phóng phương Bắc của Bolívar ~15.000–25.000 quân + kỵ binh thảo nguyên Llaneros & Quân đoàn tình nguyện Anh) và từ Nam (Đạo quân Andes của San Martín ~5.000–12.000 quân + Hải quân Đô đốc Cochrane)",
        "casualties": "~150.000 – 220.000 chiến sĩ yêu nước Nam Mỹ hy sinh qua các chiến dịch vượt núi băng Andes cao >4.000m và thảo nguyên ngập nước",
        "equipmentLosses": "Hai nền Đệ Nhất & Đệ Nhị Cộng hòa Venezuela từng sụp đổ (1812, 1814) buộc Bolívar lưu vong sang Jamaica – Haiti trước khi trở lại toàn thắng từ 1819"
      },
      "sideB": {
        "name": "Đế quốc Tây Ban Nha & Quân đội Bảo hoàng Phó vương quốc Peru – Tân Granada",
        "badge": "Quân Bảo hoàng Tây Ban Nha",
        "commanders": [
          "Phó vương Peru José de la Serna",
          "Thống chế Tây Ban Nha Pablo Morillo",
          "Quốc vương Tây Ban Nha Ferdinand VII, Phó vương Peru Pezuela & Tướng Mariano Osorio",
          "Trung tướng José de Canterac (Ayacucho), Thống chế Miguel de la Torre & Thủ lĩnh José Tomás Boves"
        ],
        "troopStrength": "~45.000 quân viễn chinh từ chính quốc Tây Ban Nha (sau khi Napoleon thất bại 1815) + >80.000 quân Bảo hoàng tuyển mộ tại Mỹ Latinh (tập trung mạnh nhất ở thành trì Phó vương quốc Peru)",
        "casualties": ">120.000 – 180.000 quân Bảo hoàng thương vong và toàn bộ ban tham mưu Phó vương bị bắt sống tại trận Ayacucho (1824)",
        "equipmentLosses": "Chấm dứt hoàn toàn đế chế lục địa rộng hàng chục triệu km² kéo dài suốt 3 thế kỷ của Tây Ban Nha tại châu Mỹ!"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">400.000 binh sĩ qua 15 năm chiến dịch trải dài 7.000 km dãy núi Andes",
      "troopsNumeric": 420000,
      "totalDeathsEstimate": "~500.000 – 700.000 người (riêng Venezuela mất gần 1/4 tổng dân số trong giai đoạn \"Chiến tranh Tử chiến\" 1813–1814)",
      "deathsNumeric": 600000,
      "civilianToll": "Thiệt hại dân sự và nông – mục nghiệp cực lớn tại lưu vực Orinoco và cao nguyên Andes trước khi nền cộng hòa được xác lập khắp lục địa",
      "materialAndEconomicCost": "Khai sinh hàng loạt quốc gia cộng hòa độc lập mới (Venezuela, Colombia, Ecuador, Panama, Peru, Bolivia, Argentina, Chile, Uruguay, Paraguay) và bãi bỏ dần chế độ nô lệ",
      "dailyDeathRateEstimate": "Cuộc hành quân vượt đèo băng Pisba (cao 3.960m) của Bolívar (06–07/1819): ~1/3 binh sĩ và toàn bộ ngựa chết cóng trên đỉnh Andes nhưng đổi lại đòn đánh úp giải phóng hoàn toàn Bogotá!"
    },
    "weaponsAndTactics": [
      "Hai cuộc hành quân vượt dãy núi cao nhất Tây bán cầu sánh ngang Hannibal vượt dãy Alps: Năm 1817 Tướng San Martín dẫn 5.200 quân vượt đèo Andes cao >4.000m từ Argentina sang giải phóng Chile; năm 1819 Simón Bolívar dẫn quân băng qua đồng ngập mưa và đèo băng Pisba đánh úp giải phóng Colombia!",
      "Lực lượng kỵ binh thương dài thảo nguyên Llaneros của Tướng Páez kết hợp bộ binh súng hỏa mai lưỡi lê chiến đấu trên độ cao loãng không khí 3.400m tại trận cuối Ayacucho (1824)"
    ],
    "causes": "Ảnh hưởng của tư tưởng Khai sáng, Cách mạng Mỹ – Pháp – Haiti và sự bất bình của tầng lớp người gốc Âu sinh tại bản địa (Criollos) cùng người bản địa/đa sắc tộc, bùng nổ khi Napoleon chiếm Tây Ban Nha năm 1808 làm tê liệt chính quốc Madrid.",
    "phases": [
      {
        "phaseTitle": "Cách mạng Năm 1810 & Những Thử thách Đẫm máu Ban Đầu (1810 – 1816)",
        "period": "1810 – 1816",
        "description": "Các hội đồng tự trị nổ ra từ Caracas đến Buenos Aires (1810); Argentina giữ vững độc lập (Tuyên ngôn Tucumán 1816), trong khi ở phương Bắc quân viễn chinh Tây Ban Nha của Pablo Morillo tái chiếm Venezuela – Colombia buộc Bolívar rút ra đảo Haiti nhận viện trợ của Tổng thống Pétion."
      },
      {
        "phaseTitle": "Hai Gọng Kìm Vượt Đỉnh Andes: San Martín Giải phóng Chile (1817) & Bolívar Thắng Trận Boyacá – Carabobo (1819 – 1822)",
        "period": "1817 – 1822",
        "description": "Phía Nam, San Martín cùng O'Higgins vượt Andes thắng trận Chacabuco & Maipú giải phóng Chile rồi đổ bộ bằng đường biển vào Lima tuyên bố Peru độc lập (1821). Phía Bắc, Bolívar vượt Andes thắng trận Boyacá (1819), Carabobo (1821) và Sucre thắng trận Pichincha (1822) lập nên Liên bang Đại Colombia. Tháng 07/1822 hai vĩ nhân Bolívar và San Martín hội kiến bí mật tại Guayaquil!"
      },
      {
        "phaseTitle": "Đòn Kết liễu Chế độ Thực dân Tại Cao nguyên Ayacucho (1824 – 1825)",
        "period": "1824 – 1825",
        "description": "San Martín nhường quyền chỉ huy tối cao mặt trận cuối tại cao nguyên Peru cho Bolívar; ngày 09/12/1824 ở độ cao 3.400m tại cánh đồng Ayacucho, vị Nguyên soái 29 tuổi Antonio José de Sucre đánh bại và bắt sống Phó vương Tây Ban Nha cuối cùng José de la Serna cùng 14 tướng lĩnh, giải phóng nốt Thượng Peru (đặt tên nước mới là Bolivia năm 1825!)."
      }
    ],
    "outcome": "Thắng lợi tuyệt đối của phong trào Độc lập Nam Mỹ; chấm dứt vĩnh viễn 300 năm thống trị của Đế quốc Tây Ban Nha trên toàn bộ lục địa Nam Mỹ.",
    "historicalImpact": "Vẽ nên bản đồ chính trị hiện đại của toàn bộ Nam Mỹ với hệ thống các quốc gia cộng hòa độc lập (không lập chế độ vua chúa ngoài Đế quốc Brasil nói tiếng Bồ Đào Nha) và thúc đẩy Học thuyết Monroe (1823) chống châu Âu tái thực dân hóa Tây bán cầu.",
    "keyBattles": [
      {
        "name": "Trận Chacabuco (Vượt Dãy Andes Giải phóng Chile)",
        "date": "12/02/1817",
        "lat": -32.993,
        "lng": -70.684,
        "combatants": "~3.600 quân Đạo quân Andes (José de San Martín & Bernardo O'Higgins) vs ~1.500–2.000 quân Tây Ban Nha",
        "casualties": "~130 quân Giải phóng vs >1.100 quân Bảo hoàng thương vong/bị bắt; mở cửa tiến vào Santiago",
        "summary": "Thành quả chiến lược rực rỡ của cuộc hành quân vượt dãy Andes hùng vĩ của Tướng San Martín."
      },
      {
        "name": "Trận Cầu Boyacá (Giải phóng Colombia)",
        "date": "07/08/1819",
        "lat": 5.45,
        "lng": -73.429,
        "combatants": "~2.850 quân Simón Bolívar vs ~2.670 quân Tây Ban Nha (José María Barreiro)",
        "casualties": "Chỉ 13 quân Bolívar tử trận vs 1.600 quân Tây Ban Nha cùng Tư lệnh Barreiro bị bắt sống",
        "summary": "Giải phóng thủ phủ Phó vương quốc Tân Granada (Bogotá) và khai sinh Cộng hòa Đại Colombia."
      },
      {
        "name": "Trận Carabobo (Giải phóng Hoàn toàn Venezuela)",
        "date": "24/06/1821",
        "lat": 10.004,
        "lng": -68.165,
        "combatants": "~6.500 quân Simón Bolívar & kỵ binh Páez vs ~4.300 quân Tây Ban Nha",
        "casualties": "~200–300 quân Bolívar vs ~2.900 quân Tây Ban Nha thương vong và đầu hàng",
        "summary": "Quyết định nền độc lập vĩnh viễn của quê hương Venezuela của Bolívar."
      },
      {
        "name": "Quyết chiến Cuối cùng Tại Cánh đồng Ayacucho (Peru)",
        "date": "09/12/1824",
        "lat": -13.042,
        "lng": -74.132,
        "combatants": "5.780 quân Liên hợp Giải phóng Nam Mỹ (Nguyên soái Sucre) vs 9.310 quân Bảo hoàng (Phó vương José de la Serna)",
        "casualties": "~370 quân Giải phóng tử trận vs ~1.800 quân Bảo hoàng tử trận và Phó vương cùng toàn bộ quân còn lại ký văn kiện đầu hàng",
        "summary": "Đặt dấu chấm hết cho Đế quốc Tây Ban Nha tại lục địa Nam Mỹ."
      }
    ],
    "mapConfig": {
      "center": [
        -12,
        -70
      ],
      "zoom": 3,
      "theaters": [
        {
          "name": "Gọng kìm Phương Bắc — Đại Colombia (Simón Bolívar)",
          "lat": 6.5,
          "lng": -71.5,
          "radiusKm": 550,
          "side": "A",
          "description": "Chiến trường Venezuela – Colombia – Ecuador của Bolívar."
        },
        {
          "name": "Gọng kìm Phương Nam — Río de la Plata & Chile (San Martín)",
          "lat": -33.4,
          "lng": -69,
          "radiusKm": 500,
          "side": "A",
          "description": "Hướng vượt Andes từ Mendoza sang Santiago rồi tiến lên Lima."
        },
        {
          "name": "Thành trì Cuối cùng Phó vương quốc Peru – Cao nguyên Andes",
          "lat": -13.2,
          "lng": -73.5,
          "radiusKm": 380,
          "side": "B",
          "description": "Trung tâm kháng cự cuối cùng của quân Bảo hoàng Tây Ban Nha."
        }
      ],
      "movements": [
        {
          "label": "1819–1824: Đại quân Simón Bolívar hành quân dọc dãy Andes từ Venezuela – Boyacá (Colombia) qua Quito xuống Ayacucho (Peru)",
          "from": [
            10.004,
            -68.165
          ],
          "waypoints": [
            [
              5.45,
              -73.429
            ],
            [
              -0.22,
              -78.51
            ],
            [
              -8.11,
              -79.03
            ]
          ],
          "to": [
            -13.042,
            -74.132
          ],
          "side": "A",
          "year": "1819–1824"
        },
        {
          "label": "1817–1821: San Martín vượt dãy Andes giải phóng Chile (Chacabuco) rồi đi tàu chiến dọc Thái Bình Dương đổ bộ giải phóng Lima",
          "from": [
            -32.89,
            -68.84
          ],
          "waypoints": [
            [
              -32.993,
              -70.684
            ],
            [
              -33.04,
              -71.63
            ],
            [
              -23.5,
              -72.8
            ],
            [
              -14.2,
              -76.6
            ]
          ],
          "to": [
            -12.04,
            -77.04
          ],
          "side": "A",
          "year": "1817–1821"
        }
      ]
    }
  },
  {
    "id": "american-civil-war",
    "name": "Nội Chiến Hoa Kỳ (Bảo Toàn Liên Bang & Xóa Bỏ Chế Độ Nô Lệ)",
    "englishName": "American Civil War",
    "eraId": "industrial-19c",
    "scale": "major",
    "region": "Miền Đông (Virginia – Pennsylvania), Thung lũng Sông Mississippi & Miền Nam Hoa Kỳ",
    "startYear": 1861,
    "endYear": 1865,
    "dateDisplay": "12/04/1861 – 09/04/1865",
    "durationDisplay": "4 năm chiến tranh tổng lực công nghiệp hóa đầu tiên thời hiện đại",
    "durationDays": 1458,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Hợp chúng quốc Hoa Kỳ — Phe Liên Bang Miền Bắc (The Union)",
        "badge": "Liên bang Miền Bắc (Union)",
        "commanders": [
          "Tổng thống Abraham Lincoln",
          "Thống tướng Ulysses S. Grant",
          "Thiếu tướng William Tecumseh Sherman",
          "Thiếu tướng George G. Meade",
          "Thiếu tướng Tổng tư lệnh Binh đoàn Potomac George B. McClellan",
          "Kỵ tướng Philip Sheridan & Thiếu tướng George H. Thomas (\"Tảng Đá Xứ Chickamauga\")",
          "Thủy sư Đô đốc David Farragut, Lão tướng Winfield Scott (\"Kế hoạch Trăn Siết\") & Tướng Hancock"
        ],
        "troopStrength": "~2.200.000 quân nhân phục vụ trong Lục quân và Hải quân Liên bang (trong đó có gần 180.000 chiến sĩ người Mỹ gốc Phi chiến đấu vì tự do sau năm 1863!)",
        "casualties": "~360.222 binh sĩ Liên bang tử trận và chết vì bệnh dịch chiến trường + ~275.000 bị thương (Tổng thống Lincoln bị ám sát chỉ 5 ngày sau khi Tướng Lee đầu hàng tháng 04/1865)",
        "equipmentLosses": "Tổn thất lớn trong các đợt tấn công công sự Fredericksburg, Cold Harbor nhưng năng lực đường sắt và nhà máy miền Bắc áp đảo hoàn toàn"
      },
      "sideB": {
        "name": "Liên minh Các Tiểu bang Miền Nam Ly khai (Confederate States of America — 11 Bang)",
        "badge": "Liên minh Miền Nam (CSA)",
        "commanders": [
          "Tổng thống CSA Jefferson Davis",
          "Đại tướng Robert E. Lee",
          "Trung tướng Thomas \"Stonewall\" Jackson",
          "Trung tướng Quân đoàn 1 James Longstreet (\"Con Ngựa Chiến Già Của Tướng Lee\")",
          "Hai Đại tướng Miền Nam: P. G. T. Beauregard (Pháo đài Sumter & Bull Run) & Joseph E. Johnston",
          "Kỵ tướng J. E. B. Stuart, Nathan Bedford Forrest, Đại tướng Albert Sidney Johnston & Tướng Pemberton"
        ],
        "troopStrength": "~750.000 – 1.000.000 binh sĩ động viên từ 11 tiểu bang nông nghiệp đồn điền miền Nam",
        "casualties": "~258.000 – 290.000 binh sĩ Liên minh Miền Nam tử thương/chết bệnh + >200.000 bị thương (Tướng Stonewall Jackson tử thương tại Chancellorsville 1863)",
        "equipmentLosses": "Thủ đô Richmond thất thủ, đường sắt và cảng xuất khẩu bông bị phong tỏa theo \"Kế hoạch Trăn Siết Anaconda\""
      }
    },
    "stats": {
      "totalTroopsMobilized": ">3.100.000 binh sĩ Mỹ hai miền Bắc – Nam",
      "troopsNumeric": 3150000,
      "totalDeathsEstimate": "~620.000 – 750.000 binh sĩ và ~50.000 dân thường (cuộc chiến gây tử vong cho người Mỹ nhiều hơn cả Thế chiến I, Thế chiến II, Triều Tiên và Việt Nam cộng lại!)",
      "deathsNumeric": 700000,
      "civilianToll": "4.000.000 người nô lệ gốc Phi được giải phóng hoàn toàn theo Tu chính án thứ 13 của Hiến pháp Hoa Kỳ (1865)",
      "materialAndEconomicCost": ">6,7 tỷ USD thời giá 1865 (~150+ tỷ USD quy đổi), hạ tầng đồn điền miền Nam (Atlanta, Columbia, Richmond) bị tàn phá trong \"Cuộc hành quân ra biển\" của Tướng Sherman",
      "dailyDeathRateEstimate": "Trận Antietam (17/09/1862): 22.717 người thương vong trong 12 giờ — ngày đẫm máu nhất trong lịch sử quân sự nước Mỹ; Trận Gettysburg (01–03/07/1863): ~51.000 người thương vong trong 3 ngày!"
    },
    "weaponsAndTactics": [
      "Cuộc chiến tranh Công nghiệp hiện đại đầu tiên: ứng dụng đại trà đường sắt vận chuyển quân đoàn, điện báo Morse chỉ huy thời gian thực từ Nhà Trắng, súng trường rãnh xoắn nạp đạn đầu nòng Minié ball tầm xa 400m, súng liên thanh quay tay Gatling, chiến hào công sự Petersburg và trận đấu pháo đầu tiên trên thế giới giữa hai tàu thiết giáp sắt USS Monitor vs. CSS Virginia (03/1862)!",
      "Đại chiến lược tổng lực của Grant & Sherman năm 1864–1865: Grant ghìm chặt quân chủ lực của Robert E. Lee ở Virginia trong khi Sherman cắt đôi hậu phương kinh tế miền Nam từ Atlanta ra cảng Savannah"
    ],
    "causes": "Mâu thuẫn không thể điều hòa xoay quanh chế độ nô lệ trên các vùng lãnh thổ mở rộng và quyền ly khai tiểu bang; khi Abraham Lincoln (Đảng Cộng hòa chống mở rộng nô lệ) đắc cử Tổng thống cuối năm 1860, 11 bang miền Nam tuyên bố ly khai và pháo kích Pháo đài Sumter ngày 12/04/1861.",
    "phases": [
      {
        "phaseTitle": "Pháo đài Sumter, Ưu thế Ban Đầu Của Tướng Lee Ở Miền Đông & Tuyên ngôn Giải phóng Nô lệ (1861 – 1862)",
        "period": "1861 – 1862",
        "description": "Tướng miền Nam Robert E. Lee cùng Stonewall Jackson liên tiếp thắng lớn tại Virginia nhưng bị chặn lại ở trận Antietam đẫm máu (09/1862), tạo tiền đề để Tổng thống Lincoln ban hành Tuyên ngôn Giải phóng Nô lệ (01/01/1863) biến cuộc chiến thành cuộc thập tự chinh vì tự do nhân quyền."
      },
      {
        "phaseTitle": "Tuần lễ Bước ngoặt Sinh tử Tháng 07/1863: Gettysburg & Vicksburg",
        "period": "07/1863",
        "description": "Chỉ trong hai ngày 03–04/07/1863: tại miền Đông, Tướng Meade đánh bại cuộc bắc tiến lớn nhất của Tướng Lee trong trận Gettysburg 3 ngày (nơi Lincoln đọc Diễn văn Gettysburg bất hủ); tại miền Tây, Ulysses S. Grant hạ pháo đài Vicksburg kiểm soát trọn dòng sông Mississippi chia đôi miền Nam."
      },
      {
        "phaseTitle": "Chiến dịch Tổng lực Của Grant – Sherman & Đầu hàng Tại Appomattox (1864 – 04/1865)",
        "period": "1864 – 04/1865",
        "description": "Lincoln bổ nhiệm Grant làm Tổng tư lệnh; Sherman hạ thành Atlanta (09/1864) tiến hành \"Cuộc hành quân ra biển\", còn Grant phá vỡ chiến hào Petersburg – Richmond, dồn Tướng Robert E. Lee ký văn kiện đầu hàng danh dự tại Tòa án Appomattox ngày 09/04/1865."
      }
    ],
    "outcome": "Chiến thắng hoàn toàn của Liên bang Miền Bắc: bảo toàn trọn vẹn sự thống nhất lãnh thổ Hợp chúng quốc Hoa Kỳ và vĩnh viễn xóa bỏ chế độ nô lệ bằng Tu chính án thứ 13.",
    "historicalImpact": "Chuyển hóa Hoa Kỳ từ một liên hiệp lỏng lẻo các tiểu bang thành một quốc gia công nghiệp thống nhất hùng mạnh, tạo nền tảng để Mỹ vươn lên thành nền kinh tế lớn nhất thế giới vào cuối thế kỷ 19.",
    "keyBattles": [
      {
        "name": "Trận sông Antietam (Sharpsburg, Maryland)",
        "date": "17/09/1862",
        "lat": 39.473,
        "lng": -77.744,
        "combatants": "~87.000 quân Liên bang (McClellan) vs ~38.000 quân Miền Nam (Robert E. Lee)",
        "casualties": "22.717 người chết, bị thương và mất tích chỉ trong 1 ngày giao tranh",
        "summary": "Chặn cuộc bắc tiến đầu tiên của Lee, giúp Lincoln công bố Tuyên ngôn Giải phóng Nô lệ và ngăn Anh – Pháp công nhận Miền Nam."
      },
      {
        "name": "Đại chiến 3 Ngày Tại Gettysburg (Pennsylvania)",
        "date": "01 – 03/07/1863",
        "lat": 39.811,
        "lng": -77.235,
        "combatants": "~93.900 quân Liên bang (George Meade) vs ~71.600 quân Miền Nam (Robert E. Lee)",
        "casualties": "~23.000 quân Miền Bắc vs ~28.000 quân Miền Nam thương vong (Đợt xung phong Pickett's Charge ngày thứ 3 bị bẻ gãy)",
        "summary": "Trận đánh lớn nhất từng diễn ra trên lục địa Bắc Mỹ và là bước ngoặt quyết định của Nội chiến Hoa Kỳ."
      },
      {
        "name": "Chiến dịch Vây hãm Pháo đài Vicksburg (Sông Mississippi)",
        "date": "18/05 – 04/07/1863",
        "lat": 32.352,
        "lng": -90.877,
        "combatants": "~77.000 quân Liên bang (Ulysses S. Grant) vs ~33.000 quân đồn trú Miền Nam (Pemberton)",
        "casualties": "~29.500 quân Miền Nam hạ vũ khí đầu hàng đúng Quốc khánh Mỹ 04/07/1863",
        "summary": "Giúp Liên bang làm chủ hoàn toàn huyết mạch sông Mississippi, cắt rời Texas – Louisiana khỏi miền Đông."
      },
      {
        "name": "Chiến dịch Atlanta – Appomattox Court House (Virginia)",
        "date": "09/1864 – 09/04/1865",
        "lat": 37.377,
        "lng": -78.796,
        "combatants": "~100.000+ quân Liên bang (Ulysses S. Grant) vs ~28.000 quân còn lại của Bắc Virginia (Robert E. Lee)",
        "casualties": "Tướng Robert E. Lee đầu hàng Thống tướng Grant với các điều khoản hòa giải danh dự",
        "summary": "Khép lại 4 năm nội chiến đẫm máu nhất lịch sử Hoa Kỳ."
      }
    ],
    "mapConfig": {
      "center": [
        35.8,
        -83.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Thủ đô Liên bang Washington D.C. & Mặt trận Đông Bắc",
          "lat": 39.3,
          "lng": -77.1,
          "radiusKm": 180,
          "side": "A",
          "description": "Trung tâm chính trị – công nghiệp Liên bang Miền Bắc."
        },
        {
          "name": "Thủ đô Miền Nam Richmond & Bắc Virginia",
          "lat": 37.54,
          "lng": -77.43,
          "radiusKm": 160,
          "side": "B",
          "description": "Mặt trận phòng ngự ác liệt suốt 4 năm của Đại tướng Robert E. Lee."
        },
        {
          "name": "Trục Chia cắt Sông Mississippi & Chiến dịch Georgia",
          "lat": 33.4,
          "lng": -87.5,
          "radiusKm": 320,
          "side": "contested",
          "description": "Mặt trận miền Tây quyết định của Grant và Sherman."
        }
      ],
      "movements": [
        {
          "label": "Grant kiểm soát dọc sông Mississippi xuống Vicksburg (1862–1863)",
          "from": [
            37,
            -89.1
          ],
          "to": [
            32.352,
            -90.877
          ],
          "side": "A",
          "year": "1863"
        },
        {
          "label": "Sherman \"Hành quân ra biển\" xuyên Georgia (1864)",
          "from": [
            33.75,
            -84.39
          ],
          "to": [
            32.08,
            -81.09
          ],
          "side": "A",
          "year": "1864"
        }
      ]
    }
  },
  {
    "id": "first-italo-ethiopian-adwa",
    "name": "Chiến Tranh Ý – Ethiopia Lần Thứ Nhất & Đại Thắng Adwa",
    "englishName": "First Italo-Ethiopian War & Battle of Adwa",
    "eraId": "industrial-19c",
    "scale": "regional",
    "region": "Cao nguyên Bắc Ethiopia (Tigray, Amba Alagi, Mekelle & Thung lũng Núi Adwa)",
    "startYear": 1895,
    "endYear": 1896,
    "dateDisplay": "01/1895 – 26/10/1896 (Quyết chiến Adwa: 01/03/1896)",
    "durationDisplay": "1 năm 9 tháng (Đập tan cuộc xâm lược thực dân châu Âu giữa cao trào Xâu xé Châu Phi)",
    "durationDays": 650,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Ethiopia Thống nhất (Abyssinia — Vương triều Solomon)",
        "badge": "Đế quốc Ethiopia",
        "commanders": [
          "Hoàng đế Menelik II",
          "Hoàng hậu Taytu Betul",
          "Ras Makonnen Wolde Mikael",
          "Ras Alula Engida",
          "Quốc vương Wollo Tekle Haymanot, Kỵ tướng Ras Mikael, Ras Mengesha Yohannes & Ras Welle Betul",
          "Danh tướng Tiên phong Tử trận Fitawrari Gebeyehu & Bộ trưởng Chiến tranh Fitawrari Habte Giyorgis"
        ],
        "troopStrength": "Lời hiệu triệu toàn quốc huy động ~100.000 – 120.000 chiến binh từ khắp các xứ Ethiopia, trang bị tới ~80.000 súng trường nạp hậu hiện đại (Remington, Gras, Berdan) và 42 khẩu pháo sơn chiến bắn nhanh Hotchkiss!",
        "casualties": "~4.000 – 7.000 chiến sĩ tử trận và ~8.000–10.000 người bị thương",
        "equipmentLosses": "Tổn thất rất thấp về vũ khí, thu giữ toàn bộ 56 khẩu đại bác và hơn 11.000 súng trường của quân đội Ý tại Adwa!"
      },
      "sideB": {
        "name": "Vương quốc Ý & Binh đoàn Thuộc địa Eritrea (Ascari)",
        "badge": "Vương quốc Ý Thực dân",
        "commanders": [
          "Trung tướng Thống đốc Oreste Baratieri",
          "Thiếu tướng Matteo Albertone",
          "Thiếu tướng Vittorio Dabormida",
          "Quốc vương Ý Umberto I, Thủ tướng Francesco Crispi & Tân Tổng tư lệnh Antonio Baldissera",
          "Thiếu tướng Giuseppe Arimondi (Tử trận Tại Adwa), Tướng Giuseppe Ellena, Thiếu tá Toselli & Trung tá Galliano"
        ],
        "troopStrength": "Đạo quân viễn chinh tại trận Adwa ~17.700 – 20.000 quân (4 lữ đoàn bộ binh sơn cước Ý & lính Ascari cùng 56 khẩu sơn pháo)",
        "casualties": "Thất bại thảm khốc nhất của một cường quốc châu Âu tại châu Phi thế kỷ 19: >6.100–7.000 quân tử trận (gồm 2 Thiếu tướng Ý!), ~1.500 bị thương và ~3.000–4.000 lính Ý bị bắt làm tù binh",
        "equipmentLosses": "Mất 100% toàn bộ 56 khẩu pháo dã chiến trên chiến trường Adwa; chính phủ Thủ tướng Ý Francesco Crispi sụp đổ ngay lập tức tại Rome!"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~145.000 binh sĩ hai bên",
      "troopsNumeric": 145000,
      "totalDeathsEstimate": "~13.000 – 15.000 quân nhân",
      "deathsNumeric": 14000,
      "civilianToll": "Nhờ thắng lợi nhanh gọn ngay tại vùng biên cương phía Bắc Tigray, toàn bộ nội địa Ethiopia được bảo vệ nguyên vẹn khỏi ách thuộc địa hóa",
      "materialAndEconomicCost": "Vương quốc Ý buộc phải ký Hiệp ước Addis Ababa (26/10/1896) hủy bỏ Hiệp ước Wuchale, bồi thường chi phí nuôi tù binh và công nhận vô điều kiện chủ quyền độc lập của Đế quốc Ethiopia!",
      "dailyDeathRateEstimate": "Trận Adwa (01/03/1896): Hơn 60% toàn bộ đạo quân viễn chinh Ý bị tiêu diệt hoặc bắt sống chỉ trong vòng 6 giờ buổi sáng!"
    },
    "weaponsAndTactics": [
      "Tầm nhìn hiện đại hóa quân sự xuất sắc của Hoàng đế Menelik II và Hoàng hậu Taytu Betul: dùng nguồn xuất khẩu ngà voi – cà phê nhập khẩu gần 100.000 khẩu súng trường hiện đại và đại bác sơn chiến từ Pháp – Nga trước khi chiến tranh nổ ra, khiến quân Ý choáng váng vì đối đầu một đội quân châu Phi có hỏa lực ngang ngửa châu Âu!",
      "Tình báo phản gián bậc thầy của Ras Alula: cung cấp tin tình báo giả rằng quân Ethiopia đang thiếu lương rã đám, dụ Tướng Baratieri chia 4 cột quân hành quân đêm lạc nhau giữa mê cung hẻm núi Adwa để quân Ethiopia bao vây tiêu diệt từng lữ đoàn một"
    ],
    "causes": "Vương quốc Ý đánh tráo văn bản dịch Điều 17 Hiệp ước Wuchale (1889): bản tiếng Amharic của Ethiopia ghi Hoàng đế \"có thể\" nhờ Ý làm trung gian ngoại giao, nhưng bản tiếng Ý lại sửa thành \"bắt buộc phải\" qua Ý nhằm biến Ethiopia thành xứ bảo hộ; Hoàng đế Menelik II lập tức xé bỏ hiệp ước lừa dối và kêu gọi toàn dân cầm vũ khí bảo vệ Tổ quốc.",
    "phases": [
      {
        "phaseTitle": "Quân Ý Xâm lấn Tigray & Cuộc Tổng Động viên Đoàn kết Dân tộc Của Menelik II (1895)",
        "period": "01 – 12/1895",
        "description": "Tướng Ý Baratieri tiến sâu vào Tigray; tháng 09/1895 Hoàng đế Menelik II ra tuyên cáo lịch sử kêu gọi mọi sắc tộc Ethiopia đứng lên, dẫn đại quân 10 vạn người từ Addis Ababa tiến lên phía Bắc đánh thắng Amba Alagi và bức hàng pháo đài Mekelle (nhờ mưu kế cắt nguồn nước của Hoàng hậu Taytu!)."
      },
      {
        "phaseTitle": "Đại thắng Lịch sử Tại Lòng chảo Núi Adwa (01/03/1896)",
        "period": "01/03/1896",
        "description": "Đêm 29/02 – rạng sáng 01/03/1896, dưới sức ép từ Thủ tướng Crispi ở Rome, Tướng Baratieri chia 4 lữ đoàn tiến quân đêm bằng bản đồ phác thảo sai lệch và bị lạc giữa rặng núi Adwa; rạng sáng quân Ethiopia tràn xuống chia cắt tiêu diệt trọn từng lữ đoàn của Albertone, Arimondi và Dabormida, buộc tàn quân Ý tháo chạy về Eritrea."
      }
    ],
    "outcome": "Hiệp ước Addis Ababa (26/10/1896) hủy bỏ hoàn toàn Hiệp ước Wuchale; các cường quốc Anh, Pháp, Ý, Nga đồng loạt mở đại sứ quán tại Addis Ababa công nhận Ethiopia là quốc gia độc lập có chủ quyền.",
    "historicalImpact": "Chiến thắng Adwa trở thành ngọn hải đăng bất diệt của phong trào Liên Phi (Pan-Africanism) và giải phóng dân tộc toàn cầu, đập tan định kiến thực dân thế kỷ 19 và giữ cho Ethiopia trở thành quốc gia bản địa duy nhất ở châu Phi thoát khỏi cuộc Xâu xé Châu Phi (3 màu Xanh – Vàng – Đỏ của cờ Ethiopia sau này được hàng chục nước châu Phi chọn làm màu quốc kỳ khi giành độc lập!).",
    "keyBattles": [
      {
        "name": "Trận Amba Alagi & Vây hãm Pháo đài Mekelle",
        "date": "07/12/1895 – 21/01/1896",
        "lat": 13.496,
        "lng": 39.475,
        "combatants": "Quân tiên phong Ethiopia (Ras Makonnen & Hoàng hậu Taytu Betul) vs Quân đồn trú Ý (Thiếu tá Toselli & Galliano)",
        "casualties": "~2.000 quân tiên phong Ý bị tiêu diệt ở Amba Alagi; đồn trú Mekelle khát nước phải đầu hàng và được Menelik II tha cho rút về",
        "summary": "Mở toang đường tiến của đại quân Hoàng đế Menelik II tới chiến trường quyết định Adwa."
      },
      {
        "name": "Đại chiến Thung lũng Núi Adwa",
        "date": "01/03/1896",
        "lat": 14.169,
        "lng": 38.895,
        "combatants": "~100.000 quân Ethiopia hiện đại hóa (Hoàng đế Menelik II, Hoàng hậu Taytu, Ras Alula, Ras Makonnen) vs ~17.700 quân viễn chinh Ý (Tướng Oreste Baratieri)",
        "casualties": "~4.000–7.000 quân Ethiopia tử trận vs ~7.000 quân Ý tử trận, 1.500 bị thương, >3.000 bị bắt cùng toàn bộ 56 khẩu đại bác",
        "summary": "Chiến thắng chống thực dân vĩ đại nhất lịch sử châu Phi cận đại."
      }
    ],
    "mapConfig": {
      "center": [
        12.5,
        39.2
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Thủ đô Addis Ababa & Cao nguyên Abyssinia (Đế quốc Ethiopia)",
          "lat": 9.03,
          "lng": 38.74,
          "radiusKm": 200,
          "side": "A",
          "description": "Trung tâm tổng động viên 10 vạn quân của Hoàng đế Menelik II."
        },
        {
          "name": "Thuộc địa Eritrea Bờ Biển Đỏ (Bàn đạp Quân Ý)",
          "lat": 15.33,
          "lng": 38.93,
          "radiusKm": 130,
          "side": "B",
          "description": "Căn cứ xuất phát xâm lược của Tướng Baratieri."
        }
      ],
      "movements": [
        {
          "label": "Đại quân Hoàng đế Menelik II hành quân 1.000 km lên Adwa (1895–1896)",
          "from": [
            9.03,
            38.74
          ],
          "to": [
            14.169,
            38.895
          ],
          "side": "A",
          "year": "1896"
        },
        {
          "label": "Quân Ý tiến xuống Tigray rồi tháo chạy sau thảm bại Adwa (03/1896)",
          "from": [
            15.33,
            38.93
          ],
          "to": [
            14.169,
            38.895
          ],
          "side": "B",
          "year": "1896"
        }
      ]
    }
  },
  {
    "id": "russo-japanese-war",
    "name": "Chiến Tranh Nga – Nhật & Hải Chiến Đối Mã (Tsushima)",
    "englishName": "Russo-Japanese War",
    "eraId": "twentieth-century",
    "scale": "major",
    "region": "Mãn Châu (Lữ Thuận – Phụng Thiên), Hoàng Hải, Eo biển Đối Mã (Tsushima) & Đảo Sakhalin",
    "startYear": 1904,
    "endYear": 1905,
    "dateDisplay": "08/02/1904 – 05/09/1905",
    "durationDisplay": "1 năm 7 tháng (Lần đầu tiên thời cận-hiện đại một cường quốc Á châu đánh bại một Đế quốc Châu Âu!)",
    "durationDays": 575,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Đại Nhật Bản (Hải quân Liên hợp Hạm đội & Lục quân Hoàng gia)",
        "badge": "Đế quốc Nhật Bản",
        "commanders": [
          "Đô đốc Tōgō Heihachirō",
          "Nguyên soái Ōyama Iwao",
          "Đại tướng Nogi Maresuke",
          "Đại tướng Tổng Tham mưu trưởng Mặt trận Mãn Châu Kodama Gentarō (Bộ Óc Chiến Lược Số Một Của Nhật)",
          "Thiên hoàng Minh Trị (Meiji), Nguyên soái Yamagata Aritomo & Bộ trưởng Hải quân Yamamoto Gonnohyōe",
          "Các Tư lệnh Tập đoàn quân Chủ lực: Kuroki Tamemoto, Oku Yasukata, Nozu Michitsura & Phó Đô đốc Kamimura"
        ],
        "troopStrength": "Huy động ~1.090.000 lục quân qua các tập đoàn quân tại Mãn Châu và Hạm đội Liên hợp hiện đại (4 thiết giáp hạm chủ lực Mikasa, 8 tuần dương hạm bọc thép)",
        "casualties": "~84.000 – 88.000 binh sĩ Nhật thiệt mạng (riêng cuộc vây hãm đẫm máu Pháo đài Lữ Thuận 1904–1905 mất gần 59.000 quân thương vong!)",
        "equipmentLosses": "Mất 2 thiết giáp hạm (Hatsuse, Yashima) trúng thủy lôi ngoài khơi Lữ Thuận và cạn kiệt nguồn tài chính vay nợ quốc tế vào mùa thu 1905"
      },
      "sideB": {
        "name": "Đế quốc Nga (Sa hoàng Nicholas II — Hạm đội Thái Bình Dương & Hạm đội Baltic)",
        "badge": "Đế quốc Nga Sa hoàng",
        "commanders": [
          "Đô đốc Stepan Makarov",
          "Đại tướng Aleksey Kuropatkin",
          "Phó Đô đốc Zinovy Rozhestvensky",
          "Sa hoàng Nga Nicholas II, Phó vương Viễn Đông Đô đốc Alekseyev & Trưởng đoàn Đàm phán Sergei Witte",
          "Thiếu tướng Anh hùng Phòng thủ Lữ Thuận Roman Kondratenko & Trung tướng Anatoly Stessel",
          "Chuẩn Đô đốc Wilgelm Vitgeft (Hải chiến Hoàng Hải), Đại tướng Nikolai Linevich & Tướng Pháo binh Shikhlinski"
        ],
        "troopStrength": "~1.200.000 quân vận chuyển qua tuyến Đường sắt Xuyên Siberia đơn tuyến vừa mới xây, cùng 2 đại hạm đội Thái Bình Dương và Baltic",
        "casualties": "~50.000 – 71.000 quân nhân tử thương + >74.000 tù binh; thất bại chấn động làm bùng nổ Cách mạng Nga lần thứ nhất năm 1905!",
        "equipmentLosses": "Cả hai hạm đội Thái Bình Dương (tại Lữ Thuận) và Hạm đội Baltic vượt 33.000 km nửa vòng Trái Đất (tại Hải chiến Đối Mã: mất 21 tàu chìm, 7 thiết giáp hạm bị bắt/giải giáp!) đều bị xóa sổ hoàn toàn!"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">2.300.000 binh sĩ và thủy thủ hai đế quốc",
      "troopsNumeric": 2300000,
      "totalDeathsEstimate": "~130.000 – 160.000 quân nhân và ~20.000 dân thường Mãn Châu",
      "deathsNumeric": 155000,
      "civilianToll": "Giao tranh lớn diễn ra ngay trên lãnh thổ Mãn Châu thuộc nhà Thanh đứng trung lập bất lực",
      "materialAndEconomicCost": "Nhật Bản tiêu tốn 1,7 tỷ Yên (gấp 7 lần ngân sách thường niên); Nga rơi vào khủng hoảng cách mạng 1905 (vụ Chiến hạm Potemkin nổi dậy)",
      "dailyDeathRateEstimate": "Trận Phụng Thiên / Mukden (02–03/1905): >600.000 quân hai bên đối đầu trên chiến tuyến 140 km với ~155.000 thương vong — trận đánh trên bộ lớn nhất thế giới trước Thế chiến I!"
    },
    "weaponsAndTactics": [
      "Bản nháp đẫm máu báo trước Thế chiến I (1914): giao thông hào nhiều tầng, hàng rào dây thép gai nhiễm điện, đèn pha chiếu đêm, súng máy Maxim quạt ngã từng đợt xung phong biển người tại Đồi 203m (Lữ Thuận) và pháo vây thành hạng nặng 280mm!",
      "Đỉnh cao hải chiến thiết giáp hạm hơi nước tại Eo biển Đối Mã (Tsushima 27–28/05/1905): Đô đốc Tōgō Heihachirō trên kỳ hạm Mikasa dùng điện báo vô tuyến trinh sát và cơ động chiến thuật \"Cắt chữ T\" (Crossing the T) tập trung đạn nổ mạnh Shimose tiêu diệt trọn Hạm đội Baltic của Nga!"
    ],
    "causes": "Xung đột quyền lợi đế quốc giữa Nga (chiếm đóng Mãn Châu, thuê cảng nước ấm quanh năm Lữ Thuận / Port Arthur) và Nhật Bản sau Minh Trị Duy Tân xoay quanh quyền kiểm soát bán đảo Triều Tiên và Nam Mãn Châu.",
    "phases": [
      {
        "phaseTitle": "Đòn Tập kích Đêm Lữ Thuận & Cuộc Vây hãm Pháo đài Đẫm máu Đồi 203 (02/1904 – 01/1905)",
        "period": "02/1904 – 01/1905",
        "description": "Đêm 08/02/1904 khu trục hạm Nhật phóng ngư lôi tập kích cảng Lữ Thuận trước khi tuyên chiến; Tướng Nogi Maresuke mất 5 tháng và hàng vạn sinh mạng chiếm cao điểm Đồi 203m để đặt trọng pháo 280mm bắn chìm toàn bộ Hạm đội Thái Bình Dương Nga nằm trong cảng, buộc Lữ Thuận đầu hàng ngày 02/01/1905."
      },
      {
        "phaseTitle": "Đại chiến Trên Bộ Phụng Thiên & Hủy diệt Hạm đội Baltic Tại Eo biển Đối Mã (02 – 09/1905)",
        "period": "02 – 09/1905",
        "description": "Tháng 03/1905 Nguyên soái Ōyama Iwao đánh bại 33 vạn quân Nga tại trận Phụng Thiên (Thẩm Dương); tháng 05/1905 Hạm đội Baltic của Nga sau hành trình 7 tháng vượt 18.000 hải lý từ biển Baltic vòng qua châu Phi tới eo biển Tsushima bị Đô đốc Tōgō đánh bại hoàn toàn trong 24 giờ, đưa hai bên ký Hòa ước Portsmouth (05/09/1905, trung gian bởi Tổng thống Mỹ Theodore Roosevelt — Nobel Hòa bình 1906)."
      }
    ],
    "outcome": "Chiến thắng vang dội của Đế quốc Nhật Bản: Nga nhượng lại quân cảng Lữ Thuận – Đại Liên, tuyến đường sắt Nam Mãn Châu, nửa phía Nam đảo Sakhalin và công nhận quyền chi phối của Nhật tại Triều Tiên.",
    "historicalImpact": "Gây chấn động tâm lý trên toàn thế giới thuộc địa châu Á (truyền cảm hứng cho phong trào Đông Du của Phan Bội Châu ở Việt Nam, Tôn Trung Sơn ở Trung Quốc, Nehru ở Ấn Độ) khi chứng minh một dân tộc châu Á hiện đại hóa có thể đánh thắng một đại cường quốc châu Âu; đồng thời châm ngòi Cách mạng Nga 1905 và nuôi lớn chủ nghĩa quân phiệt Nhật dẫn tới Thế chiến II.",
    "keyBattles": [
      {
        "name": "Chiến dịch Bao vây Quân cảng Lữ Thuận (Port Arthur — Đồi 203)",
        "date": "01/08/1904 – 02/01/1905",
        "lat": 38.813,
        "lng": 121.242,
        "combatants": "~90.000–120.000 quân Nhật (Tập đoàn quân 3 — Nogi Maresuke) vs ~50.000 quân Nga đồn trú pháo đài",
        "casualties": "~57.780 quân Nhật thương vong vs ~31.300 quân Nga thương vong và >24.000 đầu hàng; Hạm đội Thái Bình Dương Nga bị bắn chìm trong cảng",
        "summary": "Trận công phá pháo đài chiến hào dây thép gai – súng máy khốc liệt đầu tiên của thế kỷ 20."
      },
      {
        "name": "Đại chiến Lục quân Phụng Thiên (Mukden / Thẩm Dương)",
        "date": "20/02 – 10/03/1905",
        "lat": 41.805,
        "lng": 123.431,
        "combatants": "~270.000 quân Nhật (Nguyên soái Ōyama Iwao) vs ~340.000 quân Nga (Đại tướng Kuropatkin)",
        "casualties": "~75.000 quân Nhật vs ~89.000 quân Nga thương vong và bị bắt",
        "summary": "Trận đánh lục quân lớn nhất lịch sử nhân loại kể từ trận Leipzig (1813) đến trước Thế chiến I."
      },
      {
        "name": "Đại Hải chiến Eo biển Đối Mã (Tsushima)",
        "date": "27 – 28/05/1905",
        "lat": 34.26,
        "lng": 129.93,
        "combatants": "Hạm đội Liên hợp Nhật Bản (Đô đốc Tōgō Heihachirō trên kỳ hạm Mikasa) vs Hạm đội Thái Bình Dương 2 / Hạm đội Baltic Nga (38 tàu — Rozhestvensky)",
        "casualties": "Nhật chỉ mất 3 tàu phóng lôi nhỏ & 117 thủy thủ vs Nga mất 21 tàu chìm (gồm 6 thiết giáp hạm chủ lực!), 7 tàu bị bắt, 4.380 tử trận & 5.917 bị bắt (kể cả Đô đốc Rozhestvensky)",
        "summary": "Hải chiến pháo hạm bọc thép một chiều hoàn hảo nhất kể từ sau trận Trafalgar (1805)."
      }
    ],
    "mapConfig": {
      "center": [
        38.2,
        126
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Quần đảo Nhật Bản & Eo biển Chiến lược Đối Mã (Tsushima)",
          "lat": 34.4,
          "lng": 130.4,
          "radiusKm": 150,
          "side": "A",
          "description": "Căn cứ xuất phát và nút chặn hải chiến quyết định của Đô đốc Tōgō."
        },
        {
          "name": "Bán đảo Liêu Đông (Lữ Thuận) & Mặt trận Mãn Châu (Phụng Thiên)",
          "lat": 40.3,
          "lng": 122.5,
          "radiusKm": 200,
          "side": "contested",
          "description": "Chiến trường giao thông hào và đại quân lục chiến."
        }
      ],
      "movements": [
        {
          "label": "Lục quân Nhật tiến từ Triều Tiên & Liêu Đông lên Phụng Thiên (1904–1905)",
          "from": [
            38.813,
            121.242
          ],
          "to": [
            41.805,
            123.431
          ],
          "side": "A",
          "year": "1905"
        },
        {
          "label": "05/1905: Hạm đội Baltic Nga sau hải trình 33.000 km vượt qua biển Hoa Đông tiến vào quyết chiến tại Eo biển Đối Mã (Tsushima)",
          "from": [
            23.5,
            121.8
          ],
          "waypoints": [
            [
              27.5,
              124.2
            ],
            [
              31.5,
              127.4
            ]
          ],
          "to": [
            34.26,
            129.93
          ],
          "side": "B",
          "year": "05/1905"
        }
      ]
    }
  },
  {
    "id": "korean-war",
    "name": "Chiến Tranh Triều Tiên (Xung Đột Nóng Đầu Tiên Thời Chiến Tranh Lạnh)",
    "englishName": "Korean War",
    "eraId": "twentieth-century",
    "scale": "major",
    "region": "Toàn Bán đảo Triều Tiên (Seoul, Busan, Incheon, Bình Nhưỡng, Sông Áp Lục, Vĩ tuyến 38)",
    "startYear": 1950,
    "endYear": 1953,
    "dateDisplay": "25/06/1950 – 27/07/1953 (Đình chiến Bàn Môn Điếm)",
    "durationDisplay": "3 năm 1 tháng 2 ngày (Hiện vẫn trong tình trạng Hiệp định Đình chiến chưa ký Hòa ước chính thức đến 2026)",
    "durationDays": 1128,
    "status": "ceasefire-fragile",
    "belligerents": {
      "sideA": {
        "name": "Đại Hàn Dân Quốc (Hàn Quốc) & Bộ Tư lệnh Liên Hợp Quốc Do Hoa Kỳ Dẫn Đầu (16 Quốc gia Gửi Quân Chiến đấu)",
        "badge": "Hàn Quốc & Liên quân LHQ (Mỹ)",
        "commanders": [
          "Đại tướng Mỹ Douglas MacArthur",
          "Đại tướng Matthew Ridgway",
          "Đại tướng Hàn Quốc Paik Sun-yup",
          "Tổng thống Hàn Quốc Syngman Rhee",
          "Tổng thống Hợp chúng quốc Hoa Kỳ Harry S. Truman",
          "Trung tướng Walton Walker (Vành đai Pusan), Đại tướng James Van Fleet, Mark W. Clark (Đình chiến 1953) & Thiếu tướng TQLC Oliver P. Smith",
          "Tổng Tham mưu trưởng Hàn Quốc Chung Il-kwon, Thủ tướng Anh Clement Attlee & Tư lệnh Liên quân Quốc tế (Anh – Canada – Thổ Nhĩ Kỳ)"
        ],
        "troopStrength": "Đỉnh điểm ~970.000 – 1.100.000 quân thường trực trên mặt trận (~590.000 quân Hàn Quốc, ~326.000 quân Mỹ, ~50.000 quân Khối Thịnh vượng chung Anh, Úc, Canada, Thổ Nhĩ Kỳ, Pháp...)",
        "casualties": "~138.000 binh sĩ Hàn Quốc tử trận, ~36.574 binh sĩ Mỹ tử trận, ~3.900 binh sĩ các nước LHQ khác tử trận và >550.000 bị thương",
        "equipmentLosses": "Thủ đô Seoul 4 lần đổi chủ trong vòng 9 tháng đầu cuộc chiến!"
      },
      "sideB": {
        "name": "Cộng hòa Dân chủ Nhân dân Triều Tiên, Chí nguyện quân Nhân dân Trung Quốc & Không quân/Cố vấn Liên Xô",
        "badge": "Triều Tiên – Chí nguyện quân Trung Quốc – Liên Xô",
        "commanders": [
          "Nguyên soái CHDCND Triều Tiên Kim Nhật Thành",
          "Nguyên soái Trung Quốc Bành Đức Hoài",
          "Tướng Đặng Hoa",
          "Chủ tịch Cộng hòa Nhân dân Trung Hoa Mao Trạch Đông",
          "Các Phó Tư lệnh Chí nguyện quân Trung Quốc: Đại tướng Trần Canh, Hồng Học Trí, Tống Thời Luân (Hồ Trường Tân) & Dương Đắc Chí",
          "Phó Nguyên soái Triều Tiên Choi Yong-kun – Kim Chaek, Đại tướng Đàm phán Nam Il & Quân đoàn Tiêm kích MiG-15 Liên Xô"
        ],
        "troopStrength": "Đỉnh điểm ~1.600.000 quân (~260.000–400.000 Quân đội Nhân dân Triều Tiên + >1.350.000 Chí nguyện quân Trung Quốc luân phiên vượt sông Áp Lục; Không quân Liên Xô triển khai các phi đoàn tiêm kích phản lực MiG-15 bí mật tại \"Hành lang MiG\")",
        "casualties": "~215.000 – 350.000 binh sĩ Triều Tiên tử trận, ~183.108 – 400.000 Chí nguyện quân Trung Quốc tử trận (kể cả Mao Ngạn Anh — con trai trưởng của Mao Trạch Đông) và ~300 phi công/quân nhân Liên Xô",
        "equipmentLosses": "Hầu hết các đô thị và nhà máy miền Bắc Triều Tiên bị không quân chiến lược Mỹ ném hơn 635.000 tấn bom và 32.000 tấn napalm san phẳng"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">5.500.000 lượt quân nhân được triển khai qua 3 năm chiến sự",
      "troopsNumeric": 5500000,
      "totalDeathsEstimate": "~2.500.000 – 3.500.000 người (trong đó ~2.000.000 là dân thường hai miền Nam – Bắc Triều Tiên!)",
      "deathsNumeric": 3000000,
      "civilianToll": "~10% tổng dân số toàn bán đảo Triều Tiên năm 1950 thiệt mạng hoặc bị thương, hàng triệu gia đình ly tán hai bên giới tuyến DMZ suốt hơn 70 năm đến năm 2026",
      "materialAndEconomicCost": "Hoa Kỳ chi ~30 tỷ USD thời giá 1953 (~390 tỷ USD quy đổi) và tăng gấp 4 ngân sách quốc phòng Chiến tranh Lạnh; hơn 80% hạ tầng công nghiệp bán đảo bị hủy hoại",
      "dailyDeathRateEstimate": "Trận Hồ Trường Tân / Chosin Reservoir dưới cái lạnh âm 35°C (11–12/1950): >50.000 binh sĩ Mỹ và Trung Quốc thương vong, tê cóng trong 17 ngày đêm băng giá"
    },
    "weaponsAndTactics": [
      "Cuộc không chiến giữa các tiêm kích phản lực cánh xuôi đầu tiên trong lịch sử nhân loại: MiG-15 của Liên Xô đọ cánh với F-86 Sabre của Mỹ trên bầu trời sông Áp Lục (\"MiG Alley\"), cùng việc trực thăng tải thương y tế (MASH) lần đầu được sử dụng quy mô lớn",
      "Chiến dịch đổ bộ đường biển táo bạo bậc thầy vào hậu phương Incheon của Tướng Douglas MacArthur (15/09/1950) đối lại nghệ thuật hành quân đêm giấu hàng chục vạn quân không bị máy bay trinh sát phát hiện của Chí nguyện quân Bành Đức Hoài vượt sông Áp Lục (10–11/1950)"
    ],
    "causes": "Sau Thế chiến II, bán đảo Triều Tiên bị Liên Xô và Mỹ tạm chia đôi giải giáp quân Nhật dọc Vĩ tuyến 38 rồi hình thành hai chính phủ đối lập năm 1948; rạng sáng 25/06/1950 Quân đội Nhân dân Triều Tiên với xe tăng T-34 mở cuộc tổng tiến công vượt Vĩ tuyến 38 nhằm thống nhất bán đảo bằng quân sự.",
    "phases": [
      {
        "phaseTitle": "Nam Tiến Tới Vành đai Busan & Cú Phản Đòn Đổ bộ Incheon Của MacArthur (06 – 10/1950)",
        "period": "06 – 10/1950",
        "description": "Quân miền Bắc chiếm Seoul trong 3 ngày và dồn quân Hàn – Mỹ vào góc Đông Nam (Vành đai Busan); ngày 15/09/1950 Đại tướng MacArthur mở cuộc đổ bộ lật sườn táo bạo vào cảng thủy triều Incheon giải phóng Seoul, rồi vượt Vĩ tuyến 38 đánh chiếm Bình Nhưỡng tiến sát biên giới sông Áp Lục của Trung Quốc."
      },
      {
        "phaseTitle": "30 Vạn Chí nguyện quân Trung Quốc Vượt Sông Áp Lục & Rút lui Băng giá Hồ Trường Tân (10/1950 – 05/1951)",
        "period": "10/1950 – 05/1951",
        "description": "Cuối tháng 10 – 11/1950, Nguyên soái Bành Đức Hoài bí mật đưa Chí nguyện quân Trung Quốc vượt sông Áp Lục phản công tổng lực dưới trời tuyết âm 35°C tại sông Thanh Xuyên và Hồ Trường Tân (Chosin), đẩy lùi quân LHQ về phía Nam tái chiếm Seoul lần hai (01/1951) trước khi Tướng Matthew Ridgway ổn định phòng tuyến phản công giành lại Seoul lần bốn (03/1951; Tổng thống Truman cách chức MacArthur vì đòi mở rộng chiến tranh hạt nhân sang Trung Quốc!)."
      },
      {
        "phaseTitle": "Hai Năm Chiến tranh Chiến hào Cao điểm Quanh Vĩ tuyến 38 & Hiệp định Đình chiến Bàn Môn Điếm (07/1951 – 27/07/1953)",
        "period": "07/1951 – 07/1953",
        "description": "Mặt trận đóng băng thành cuộc chiến giành giật đẫm máu từng ngọn đồi (Đồi Thịt Băm Pork Chop Hill, Đồi Bạch Mã, Thượng Cam Lĩnh / Triangle Hill) song hành với 2 năm đàm phán cho tới khi ký Hiệp định Đình chiến tại Bàn Môn Điếm ngày 27/07/1953 thiết lập Khu Phi Quân Sự (DMZ) rộng 4 km."
      }
    ],
    "outcome": "Đình chiến quân sự dọc giới tuyến DMZ gần trùng với Vĩ tuyến 38 ban đầu; bán đảo Triều Tiên tiếp tục chia cắt thành hai quốc gia Hàn Quốc và CHDCND Triều Tiên cho đến tận tháng 12/2026.",
    "historicalImpact": "Biến Chiến tranh Lạnh thành đối đầu quân sự nóng toàn cầu, thúc đẩy tái vũ trang NATO, sự phục hồi công nghiệp Nhật Bản (nhờ đơn đặt hàng hậu cần quân Mỹ) và để lại một trong những ranh giới quân sự hóa căng thẳng nhất thế giới suốt hơn 7 thập kỷ.",
    "keyBattles": [
      {
        "name": "Phòng tuyến Vành đai Sông Nakdong – Busan",
        "date": "04/08 – 18/09/1950",
        "lat": 35.85,
        "lng": 128.56,
        "combatants": "~140.000 quân Hàn Quốc & Tập đoàn quân 8 Mỹ vs ~98.000 Quân đội Nhân dân Triều Tiên",
        "casualties": ">60.000 thương vong hai bên trong 6 tuần tử thủ bàn đạp cuối cùng ở Đông Nam bán đảo",
        "summary": "Giữ vững đầu cầu sống còn để Liên quân LHQ tích tụ lực lượng phản công."
      },
      {
        "name": "Chiến dịch Đổ bộ Đường biển Incheon (Operation Chromite)",
        "date": "15 – 19/09/1950",
        "lat": 37.474,
        "lng": 126.62,
        "combatants": "~75.000 quân Đổ bộ Quân đoàn X Mỹ – Hàn & 261 tàu chiến (Douglas MacArthur) vs Quân đồn trú Triều Tiên",
        "casualties": "~566 quân LHQ thương vong; cắt đứt hoàn toàn đường rút lui và hậu cần của chủ lực miền Bắc ở phía Nam",
        "summary": "Một trong những chiến dịch đổ bộ vu hồi chiến lược ngoạn mục nhất thế kỷ 20."
      },
      {
        "name": "Trận Bao vây Băng giá Hồ Trường Tân (Chosin Reservoir)",
        "date": "27/11 – 13/12/1950",
        "lat": 40.48,
        "lng": 127.2,
        "combatants": "~30.000 quân LHQ (Sư đoàn 1 TQLC Mỹ) vs ~120.000 Chí nguyện quân Trung Quốc (Binh đoàn 9 — Tống Thời Luân)",
        "casualties": "~17.000 thương vong/tê cóng phía Mỹ-LHQ vs ~48.000 thương vong/chết cóng phía Chí nguyện quân dưới thời tiết âm 35°C; TQLC Mỹ mở đường máu rút ra cảng Hưng Nam",
        "summary": "Trận chiến khắc nghiệt bậc nhất lịch sử quân sự hiện đại buộc quân LHQ phải rút toàn bộ khỏi Bắc Triều Tiên."
      },
      {
        "name": "Trận Thượng Cam Lĩnh (Triangle Hill) & Ký Đình chiến Bàn Môn Điếm",
        "date": "10 – 11/1952 & 27/07/1953",
        "lat": 37.956,
        "lng": 126.677,
        "combatants": "Liên quân Mỹ – Hàn Quốc vs Chí nguyện quân Trung Quốc & Quân đội Triều Tiên",
        "casualties": "~20.000+ thương vong hai bên chỉ trên một diện tích đồi rộng 3,7 km² trong 42 ngày pháo kích",
        "summary": "Đỉnh cao chiến tranh tiêu hao hầm ngầm dẫn tới việc ký Hiệp định Đình chiến tại Bàn Môn Điếm (37.956°, 126.677°)."
      }
    ],
    "mapConfig": {
      "center": [
        37.8,
        127.3
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Thủ đô Seoul, Incheon & Vành đai Busan (Hàn Quốc – LHQ)",
          "lat": 36.2,
          "lng": 127.8,
          "radiusKm": 160,
          "side": "A",
          "description": "Miền Nam vĩ tuyến 38 do Hàn Quốc và Liên quân LHQ bảo vệ."
        },
        {
          "name": "Bình Nhưỡng, Hồ Trường Tân & Biên giới Sông Áp Lục",
          "lat": 39.7,
          "lng": 126.5,
          "radiusKm": 160,
          "side": "B",
          "description": "Miền Bắc và hành lang Chí nguyện quân vượt sông Áp Lục."
        }
      ],
      "frontline": {
        "label": "Khu Phi Quân Sự Đình Chiến (DMZ 1953 – 2026)",
        "coordinates": [
          [
            37.78,
            126.18
          ],
          [
            37.956,
            126.677
          ],
          [
            38.28,
            127.35
          ],
          [
            38.35,
            128.05
          ],
          [
            38.61,
            128.36
          ]
        ],
        "color": "#facc15"
      },
      "movements": [
        {
          "label": "15/09/1950: Hạm đội Liên Hợp Quốc vòng qua vùng biển phía Nam và Hoàng Hải đổ bộ lật sườn vào cảng Incheon",
          "from": [
            35.1,
            129.04
          ],
          "waypoints": [
            [
              34.15,
              128.4
            ],
            [
              34.05,
              125.7
            ],
            [
              36.1,
              125.6
            ]
          ],
          "to": [
            37.474,
            126.62
          ],
          "side": "A",
          "year": "09/1950"
        },
        {
          "label": "Chí nguyện quân Bành Đức Hoài vượt sông Áp Lục phản công (11/1950)",
          "from": [
            40.12,
            124.39
          ],
          "to": [
            39.02,
            125.75
          ],
          "side": "B",
          "year": "11/1950"
        }
      ]
    }
  }
];

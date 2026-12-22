import { WarRecord } from '../../types/history';

export const MEDIEVAL_EARLY_MODERN_WARS: WarRecord[] = [
  {
    "id": "early-muslim-conquests",
    "name": "Các Cuộc Chinh Phạt Hồi Giáo Sơ Kỳ",
    "englishName": "Early Muslim Conquests (Rashidun & Umayyad)",
    "eraId": "medieval",
    "scale": "world",
    "region": "Bán đảo Ả Rập, Cận Đông, Ba Tư, Bắc Phi, Tây Ban Nha & Trung Á",
    "startYear": 622,
    "endYear": 750,
    "dateDisplay": "622 – 750",
    "durationDisplay": "128 năm mở rộng liên tục qua 3 châu lục",
    "durationDays": 46720,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Nhà nước Hồi giáo Medina, Đế quốc Rashidun & Vương triều Umayyad",
        "badge": "Đế quốc Khalip Hồi giáo",
        "commanders": [
          "Khalid ibn al-Walid (\"Thanh kiếm của Thượng đế\")",
          "Sa'd ibn Abi Waqqas",
          "Amr ibn al-As",
          "Tariq ibn Ziyad",
          "Tổng tư lệnh Abu Ubaydah ibn al-Jarrah",
          "Tướng Yazid ibn Abi Sufyan, Shurahbil & Al-Qa'qa' ibn Amr",
          "Tổng trấn Musa ibn Nusayr & Abd al-Rahman al-Ghafiqi",
          "Thống soái Qutayba ibn Muslim (Trung Á) & Muhammad ibn Qasim (Sông Ấn)"
        ],
        "troopStrength": "Giai đoạn Rashidun (Yarmouk/Qadisiyyah): 25.000 – 45.000 kỵ-bộ binh cực kỳ cơ động; thời Umayyad cực thịnh: >300.000 quân thường trực toàn đế quốc",
        "casualties": "~100.000 – 180.000 chiến binh tử trận suốt hơn một thế kỷ chinh chiến từ Đại Tây Dương tới biên giới Trung Hoa",
        "equipmentLosses": "Tổn thất lớn hạm đội và bộ binh trong hai cuộc vây hãm Constantinople bất thành (674–678 & 717–718, gặp \"Lửa Hy Lạp\")"
      },
      "sideB": {
        "name": "Đế quốc Đông La Mã (Byzantine), Đế quốc Ba Tư Sasanian, Vương quốc Visigoth (Tây Ban Nha) & Frank",
        "badge": "Byzantine, Sasanian & Châu Âu",
        "commanders": [
          "Hoàng đế Heraclius (Byzantine)",
          "Thống chế Rostam Farrokhzad (Ba Tư)",
          "Vua Roderic (Visigoth)",
          "Charles Martel (Frank)",
          "Tổng tư lệnh Byzantine Vahan & Hoàng đệ Theodore",
          "Hoàng đế Sasanian Yazdegerd III & Tướng Bahman Jaduya",
          "Công tước Odo Đại Đế Xứ Aquitaine"
        ],
        "troopStrength": "Đông La Mã & Sasanian tổng quân lực >300.000 – 400.000 quân nhưng vừa kiệt quệ sau 26 năm đại chiến La Mã - Ba Tư (602–628)",
        "casualties": ">400.000 – 600.000 quân nhân tử trận hoặc bị bắt qua hàng chục chiến dịch lớn",
        "equipmentLosses": "Đế quốc Ba Tư Sasanian sụp đổ hoàn toàn; Byzantine mất 2/3 lãnh thổ (Syria, Palestine, Ai Cập, Bắc Phi)"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">1.000.000 binh sĩ các đế quốc tham chiến trong hơn một thế kỷ",
      "troopsNumeric": 1100000,
      "totalDeathsEstimate": "~600.000 – 900.000 người",
      "deathsNumeric": 750000,
      "civilianToll": "Tương đối ôn hòa hơn chuẩn mực trung cổ nhờ chế độ thuế bảo hộ Dhimmi dành cho cư dân \"Dân của Sách Thánh\" tại Damascus, Jerusalem, Alexandria",
      "materialAndEconomicCost": "Hình thành Đế quốc Umayyad rộng 11,1 triệu km² (cai quản ~29% dân số thế giới thế kỷ 8)",
      "dailyDeathRateEstimate": "Trận Yarmouk (636): ~45.000+ người thiệt mạng trong 6 ngày giao tranh"
    },
    "weaponsAndTactics": [
      "Cơ động chiến lược xuyên sa mạc bằng lạc đà kết hợp xung kích kỵ binh ngựa Ả Rập (Khalid ibn al-Walid dẫn quân băng qua sa mạc Syria không nguồn nước trong 5 ngày để đánh úp hậu phương Byzantine)",
      "Đội hình kỵ binh nhẹ linh hoạt đánh tạt sườn kỵ binh thiết giáp nặng Cataphract của Byzantine và voi chiến Sasanian"
    ],
    "causes": "Sự thống nhất các bộ lạc Ả Rập dưới ngọn cờ Hồi giáo đúng thời điểm hai siêu cường láng giềng Đông La Mã và Ba Tư Sasanian suy kiệt toàn diện vì chiến tranh và dịch hạch Justinian.",
    "phases": [
      {
        "phaseTitle": "Cơn lốc Levant & Lưỡng Hà: Yarmouk và Qadisiyyah (633 – 642)",
        "period": "633 – 642",
        "description": "Chỉ trong năm 636, Khalid ibn al-Walid đánh quỵ đại quân Đông La Mã ở sông Yarmouk (giành toàn bộ Syria & Jerusalem), trong khi Sa'd ibn Abi Waqqas đánh sập quân chủ lực Ba Tư tại Qadisiyyah và hạ kinh đô Ctesiphon, tiếp đó Amr ibn al-As tiến vào Ai Cập (641)."
      },
      {
        "phaseTitle": "Mở rộng hai gọng kìm Tây – Đông thời Umayyad (661 – 750)",
        "period": "661 – 750",
        "description": "Phía Tây chinh phục trọn Bắc Phi, Tariq ibn Ziyad vượt eo biển Gibraltar (711) chinh phục bán đảo Iberia cho tới khi bị Charles Martel chặn lại ở trận Tours/Poitiers (732). Phía Đông tiến qua Iran, bình định Transoxiana (Uzbekistan) và thung lũng sông Ấn (Pakistan)."
      }
    ],
    "outcome": "Thành lập một nền văn minh và đế chế Hồi giáo liên lục địa trải dài từ bờ Đại Tây Dương (Bồ Đào Nha) tới lưu vực sông Ấn và biên giới nhà Đường.",
    "historicalImpact": "Vẽ lại vĩnh viễn bản đồ tôn giáo, ngôn ngữ (tiếng Ả Rập) và thương mại toàn cầu, mở đường cho Thời đại Hoàng kim Hồi giáo kết nối tri thức Hy Lạp, Ba Tư, Ấn Độ và Trung Hoa.",
    "keyBattles": [
      {
        "name": "Trận sông Yarmouk",
        "date": "15 – 20/08/636",
        "lat": 32.814,
        "lng": 35.955,
        "combatants": "~25.000–40.000 quân Rashidun (Khalid) vs ~40.000–80.000 quân Byzantine",
        "casualties": "~4.000 quân Hồi giáo vs ~25.000–45.000 quân Đông La Mã tử trận",
        "summary": "Chấm dứt 700 năm cai trị của La Mã tại Syria và Levant."
      },
      {
        "name": "Trận al-Qadisiyyah (Iraq)",
        "date": "Tháng 11/636",
        "lat": 31.583,
        "lng": 44.333,
        "combatants": "~30.000 quân Rashidun vs ~45.000–60.000 quân Ba Tư Sasanian & 33 voi chiến",
        "casualties": "~6.000–8.500 quân Rashidun vs >20.000 quân Ba Tư (Thống chế Rostam tử trận)",
        "summary": "Mở toang cánh cửa vào kinh đô Ctesiphon, dẫn tới sự sụp đổ của Đế quốc Ba Tư cổ đại."
      },
      {
        "name": "Trận Tours (Poitiers, Pháp)",
        "date": "10/10/732",
        "lat": 46.76,
        "lng": 0.54,
        "combatants": "~15.000–20.000 quân Frank (Charles Martel) vs ~20.000–25.000 quân Umayyad",
        "casualties": "~1.000–1.500 quân Frank vs ~10.000+ quân Umayyad (Tổng trấn Abd al-Rahman tử trận)",
        "summary": "Giới hạn cực Bắc của đà tiến quân Hồi giáo tại Tây Âu."
      }
    ],
    "mapConfig": {
      "center": [
        33,
        28
      ],
      "zoom": 4,
      "theaters": [
        {
          "name": "Cội nguồn Bán đảo Ả Rập (Medina & Mecca)",
          "lat": 24.47,
          "lng": 39.61,
          "radiusKm": 350,
          "side": "A",
          "description": "Trung tâm khởi phát của Nhà nước Hồi giáo sơ kỳ."
        },
        {
          "name": "Đế quốc Đông La Mã (Tiểu Á & Constantinople)",
          "lat": 39.9,
          "lng": 32.8,
          "radiusKm": 320,
          "side": "B",
          "description": "Vùng lõi Đông La Mã trụ vững nhờ bức tường Constantinople."
        },
        {
          "name": "Cao nguyên Iran (Đế quốc Sasanian)",
          "lat": 32.6,
          "lng": 51.6,
          "radiusKm": 380,
          "side": "contested",
          "description": "Toàn bộ đế chế Sasanian sáp nhập vào thế giới Hồi giáo sau năm 651."
        }
      ],
      "movements": [
        {
          "label": "634–642: Từ Medina tiến lên đại thắng Yarmouk (Syria), giải phóng Jerusalem rồi chinh phục Ai Cập",
          "from": [
            24.47,
            39.61
          ],
          "waypoints": [
            [
              29.5,
              36.5
            ],
            [
              32.814,
              35.955
            ],
            [
              31.78,
              35.23
            ]
          ],
          "to": [
            30.04,
            31.23
          ],
          "side": "A",
          "year": "634–642"
        },
        {
          "label": "636–651: Đánh bại Đế chế Ba Tư Sasanian tại al-Qadisiyyah (Iraq), hạ Ctesiphon và vươn tới Khurasan",
          "from": [
            24.47,
            39.61
          ],
          "waypoints": [
            [
              29,
              43
            ],
            [
              31.583,
              44.333
            ],
            [
              33.1,
              44.58
            ]
          ],
          "to": [
            36.2,
            58.8
          ],
          "side": "A",
          "year": "636–651"
        },
        {
          "label": "670–732: Tiến dọc bờ biển Bắc Phi (Kairouan → Tangier), vượt eo biển Gibraltar qua Tây Ban Nha tới Poitiers (Pháp)",
          "from": [
            30.04,
            31.23
          ],
          "waypoints": [
            [
              32.11,
              20.07
            ],
            [
              35.67,
              10.1
            ],
            [
              35.85,
              -5.6
            ],
            [
              37.88,
              -4.78
            ],
            [
              41.65,
              -0.89
            ],
            [
              43.3,
              -1.5
            ]
          ],
          "to": [
            46.76,
            0.54
          ],
          "side": "A",
          "year": "670–732"
        }
      ]
    }
  },
  {
    "id": "battle-of-talas",
    "name": "Trận Sông Talas (Nhà Đường vs Vương Triều Abbasid)",
    "englishName": "Battle of Talas River",
    "eraId": "medieval",
    "scale": "micro",
    "region": "Trung Á (Biên giới Kyrgyzstan – Kazakhstan ngày nay)",
    "startYear": 751,
    "endYear": 751,
    "dateDisplay": "Tháng 7 năm 751",
    "durationDisplay": "5 ngày giao tranh quyết liệt",
    "durationDays": 5,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Vương triều Abbasid (Ả Rập Hồi giáo), Quân Tây Tạng đồng minh & Kỵ binh bộ tộc Karluk",
        "badge": "Đế quốc Abbasid",
        "commanders": [
          "Ziyad ibn Salih",
          "Abu Muslim (Tổng trấn Khorasan)",
          "Khalip Al-Saffah & Al-Mansur (Triều Abbasid)",
          "Thủ lĩnh Bộ tộc Kỵ binh Karluk (Cát La Lộc)"
        ],
        "troopStrength": "~40.000 – 50.000 quân Abbasid + ~15.000–20.000 kỵ binh Karluk chuyển phe",
        "casualties": "~10.000+ thương vong trong 4 ngày đầu trước hỏa lực nỏ bộ binh nhà Đường",
        "equipmentLosses": "Tổn thất đáng kể nên Abbasid cũng dừng đà tiến sâu vào Tân Cương"
      },
      "sideB": {
        "name": "Nhà Đường (Đô hộ phủ An Tây – Thời Đường Huyền Tông)",
        "badge": "Đại Đường",
        "commanders": [
          "Tiết độ sứ Cao Tiên Chi (tướng gốc Cao Câu Ly)",
          "Lý Tự Nghiệp",
          "Đoàn Tú Thực",
          "Đường Huyền Tông & Quốc vương Fergana"
        ],
        "troopStrength": "~30.000 quân (gồm ~10.000 tinh binh Hán của An Tây và ~20.000 lính đánh thuê du mục Karluk & Fergana)",
        "casualties": "Sử nhà Đường (Thông Điển, Tư Trị Thông Giám) ghi: hơn 20.000 quân tử trận hoặc bị bắt làm tù binh, chỉ vài nghìn quân của Cao Tiên Chi mở đường máu rút về An Tây",
        "equipmentLosses": "Mất toàn bộ đoàn quân tư trang và hàng nghìn thợ thủ công (trong đó có thợ làm giấy và dệt lụa)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~80.000 – 100.000 quân tại thung lũng sông Talas",
      "troopsNumeric": 90000,
      "totalDeathsEstimate": "~25.000 – 35.000 tử trận trong 5 ngày",
      "deathsNumeric": 30000,
      "civilianToll": "Thấp (hội chiến quân sự tại biên thùy thảo nguyên)",
      "materialAndEconomicCost": "Chuyển giao công nghệ chiến lược bậc nhất thời Trung đại: xưởng làm giấy đầu tiên ngoài Đông Á được mở tại Samarkand ngay sau trận đánh!",
      "dailyDeathRateEstimate": "~6.000 người/ngày trong 5 ngày quyết chiến"
    },
    "weaponsAndTactics": [
      "Bộ binh nặng nhà Đường cầm Mạch đao (đại đao hai lưỡi dài chém ngựa) do Lý Tự Nghiệp chỉ huy kết hợp đội hình nỏ cứng ghìm chân kỵ binh Ả Rập suốt 4 ngày đầu",
      "Đòn phản bội chiến thuật ngày thứ 5: Kỵ binh bộ tộc Karluk (Ca La Lộc) vốn đi theo quân Đường bất ngờ quay giáo đánh thốc vào sau lưng trung quân Cao Tiên Chi phối hợp với mũi xung phong chính diện của Abbasid"
    ],
    "causes": "Sự va chạm tất yếu giữa hai siêu đế chế lớn nhất thế giới thế kỷ 8 khi Nhà Đường bành trướng sang phía Tây dãy Pamir còn Đế quốc Hồi giáo Abbasid tiến về phía Đông sông Syr Darya, châm ngòi bởi tranh chấp giữa hai tiểu quốc Tashkent và Fergana.",
    "phases": [
      {
        "phaseTitle": "Bốn ngày giằng co bất phân thắng bại bên bờ sông Talas",
        "period": "Ngày 1 – 4 (Tháng 7/751)",
        "description": "Cao Tiên Chi hành quân hơn 700 dặm vây thành Atlakh bên sông Talas thì chạm trán viện quân lớn của Ziyad ibn Salih từ Samarkand kéo lên. Hỏa lực nỏ và đội hình Mạch đao An Tây giữ vững trận tuyến suốt 4 ngày."
      },
      {
        "phaseTitle": "Bộ tộc Karluk trở giáo & Cuộc tháo chạy đêm khuya",
        "period": "Ngày 5 (Tháng 7/751)",
        "description": "Ngày thứ 5, bộ tộc Karluk bất ngờ tấn công từ phía sau làm đội hình quân Đường vỡ trận. Phó tướng Lý Tự Nghiệp phải vung đại đao mở đường qua cầu hẹp cho Cao Tiên Chi thoát thân; hàng vạn quân Đường và thợ thủ công bị bắt về Samarkand và Baghdad."
      }
    ],
    "outcome": "Chiến thắng chiến thuật của Vương triều Abbasid; 4 năm sau Loạn An Sử (755–763) bùng nổ buộc Nhà Đường rút vĩnh viễn khỏi Trung Á.",
    "historicalImpact": "Cuộc đụng độ trực tiếp duy nhất trong lịch sử giữa quân đội đế chế Trung Hoa và quân đội Khalip Ả Rập: quyết định Trung Á trở thành không gian văn minh Hồi giáo thay vì văn hóa Hán - Phật giáo, đồng thời theo ghi chép của Đỗ Hoàn (tù binh trở về viết Kinh Hành Ký), các thợ thủ công bị bắt tại Talas đã truyền kỹ thuật làm giấy từ Samarkand tới Baghdad, Damascus và châu Âu.",
    "keyBattles": [
      {
        "name": "Trận thành Atlakh bên sông Talas",
        "date": "Tháng 7/751",
        "lat": 42.52,
        "lng": 72.24,
        "combatants": "30.000 quân Đường & đồng minh vs ~50.000+ quân Abbasid & Karluk",
        "casualties": ">20.000 quân Đường tử trận/bị bắt; ~10.000 quân Abbasid thương vong",
        "summary": "Năm ngày giao tranh rẽ hướng lịch sử tôn giáo Trung Á và lịch sử truyền thông nhân loại."
      }
    ],
    "mapConfig": {
      "center": [
        41.2,
        72.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Tỉnh Khorasan & Transoxiana của Abbasid (Samarkand)",
          "lat": 39.65,
          "lng": 66.96,
          "radiusKm": 240,
          "side": "A",
          "description": "Căn cứ hậu cần lớn của quân đội Hồi giáo tại Trung Á."
        },
        {
          "name": "An Tây Đô Hộ Phủ của Nhà Đường (Kucha / Tân Cương)",
          "lat": 41.71,
          "lng": 82.96,
          "radiusKm": 260,
          "side": "B",
          "description": "Tiền đồn quân sự cực Tây của Đại Đường trên Con đường Tơ lụa."
        }
      ],
      "movements": [
        {
          "label": "Quân Abbasid hành quân từ Samarkand qua Tashkent lên sông Talas",
          "from": [
            39.65,
            66.96
          ],
          "to": [
            42.52,
            72.24
          ],
          "side": "A",
          "year": "751"
        },
        {
          "label": "Cao Tiên Chi dẫn 3 vạn quân Đường vượt núi Thiên Sơn tới Talas",
          "from": [
            41.71,
            82.96
          ],
          "to": [
            42.52,
            72.24
          ],
          "side": "B",
          "year": "751"
        }
      ]
    }
  },
  {
    "id": "norman-conquest",
    "name": "Cuộc Chinh Phạt Nước Anh Của Người Norman (Trận Hastings)",
    "englishName": "Norman Conquest of England (Battle of Hastings)",
    "eraId": "medieval",
    "scale": "micro",
    "region": "Quần đảo Anh & Eo biển Manche",
    "startYear": 1066,
    "endYear": 1066,
    "dateDisplay": "28/09 – 25/12/1066 (Quyết chiến Hastings: 14/10/1066)",
    "durationDisplay": "Trận quyết chiến 9 giờ trong 1 ngày (chiến dịch 3 tháng)",
    "durationDays": 88,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Công quốc Normandy cùng Hiệp sĩ Breton, Flemish & Pháp",
        "badge": "Quân Norman",
        "commanders": [
          "Công tước William xứ Normandy (William Kẻ Chinh Phạt)",
          "Giám mục Odo xứ Bayeux",
          "Eustace II xứ Boulogne",
          "Thống chế William fitzOsbern & Alan Đỏ Xứ Brittany",
          "Bá tước Robert Xứ Mortain & Hiệp sĩ Richard fitzGilbert"
        ],
        "troopStrength": "7.000 – 8.000 quân (~2.000–3.000 kỵ binh hiệp sĩ giáp lưới sắt, ~1.500 cung thủ/nỏ thủ, ~4.000 bộ binh nặng) vượt biển trên ~700 thuyền",
        "casualties": "~2.000 tử trận và bị thương tại đồi Senlac (Hastings)",
        "equipmentLosses": "Bản thân Công tước William bị đâm chết 3 con chiến mã dưới yên trong ngày 14/10/1066"
      },
      "sideB": {
        "name": "Vương quốc Anh Anglo-Saxon",
        "badge": "Vương quốc Anglo-Saxon",
        "commanders": [
          "Vua Harold II Godwinson (tử trận)",
          "Bá tước Gyrth Godwinson (tử trận)",
          "Bá tước Leofwine Godwinson (tử trận)",
          "Vua Viking Na Uy Harald Hardrada & Tostig Godwinson",
          "Bá tước Edwin Xứ Mercia, Morcar Xứ Northumbria & Hoàng thân Edgar Ætheling"
        ],
        "troopStrength": "7.000 – 8.000 bộ binh (gồm ~2.000 tinh binh Huscarl cầm rìu chiến Đan Mạch cán dài và lực lượng dân binh Fyrd)",
        "casualties": "~2.000 – 4.000 tử trận, bao gồm Vua Harold II và gần như toàn bộ tầng lớp quý tộc chỉ huy Anglo-Saxon",
        "equipmentLosses": "Mất hoàn toàn ngai vàng, đất đai quý tộc Anh được kiểm kê chuyển giao trong Sổ bộ Domesday Book (1086)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~15.000 quân nhân tại trận Hastings (tổng ~30.000 nếu tính cả mặt trận Viking Stamford Bridge 19 ngày trước đó)",
      "troopsNumeric": 15500,
      "totalDeathsEstimate": "~5.000 – 6.000 tử trận năm 1066 (chưa kể chiến dịch đàn áp phương Bắc 1069–1070 sau đó)",
      "deathsNumeric": 5500,
      "civilianToll": "Thấp trong chiến dịch thu đông 1066, nhưng nặng nề tại miền Bắc Anh khi các cuộc nổi dậy nổ ra năm 1069",
      "materialAndEconomicCost": "Xây dựng hàng trăm lâu đài kiểu Motte-and-Bailey (bao gồm Tháp Trắng của Tháp London) để kiểm soát toàn nước Anh",
      "dailyDeathRateEstimate": "4.000+ người tử trận chỉ trong 9 giờ giao tranh ngày 14/10/1066"
    },
    "weaponsAndTactics": [
      "Bức tường khiên (Shield wall) bất khả xâm phạm trên đỉnh đồi Senlac của vệ binh Huscarl dùng rìu hai tay Đan Mạch có thể bổ đôi cả người lẫn đầu ngựa",
      "Hiệp đồng binh chủng Norman: Kỵ binh xung kích kết hợp cung thủ bắn cầu vồng và chiến thuật \"Giả thua rút chạy\" (Feigned retreat) hai lần nhử quân Saxon vỡ hàng lao xuống chân đồi để kỵ binh quay lại bao vây chém giết"
    ],
    "causes": "Vua Anh Edward Người Xưng Tội băng hà tháng 01/1066 không có con nối dõi, dẫn đến cuộc tranh đoạt ngai vàng tay ba giữa Bá tước Harold Godwinson (được hội đồng quý tộc bầu làm vua), Vua Viking Na Uy Harald Hardrada và Công tước William xứ Normandy.",
    "phases": [
      {
        "phaseTitle": "Cú vắt kiệt sức lực: Hành quân thần tốc sau trận Stamford Bridge",
        "period": "25/09 – 13/10/1066",
        "description": "Ngày 25/09/1066, Vua Harold II vừa đại thắng và giết Vua Viking Harald Hardrada tại Stamford Bridge (miền Bắc Anh). Chỉ 3 ngày sau, William đổ bộ lên Pevensey ở miền Nam; Harold phải hành quân cưỡng bức 400 km xuống phía Nam trong 2 tuần với đội quân mỏi mệt."
      },
      {
        "phaseTitle": "9 giờ đẫm máu tại Hastings & Mũi tên định mệnh (14/10/1066)",
        "period": "14/10/1066 – 25/12/1066",
        "description": "Từ 9 giờ sáng đến chiều muộn, bức tường khiên Saxon bẻ gãy mọi đợt xung phong, thậm chí tin đồn William tử trận suýt làm quân Norman vỡ chạy cho đến khi ông lật mũ sắt hô hào quân sĩ. Hai đòn giả rút lui phá toang cánh quân Saxon, và lúc hoàng hôn Vua Harold II gục ngã (Thảm thêu Bayeux khắc họa cảnh mũi tên bắn trúng mắt). Giáng sinh 25/12/1066, William đăng quang tại Tu viện Westminster."
      }
    ],
    "outcome": "Chấm dứt hoàn toàn thời đại cai trị của người Anglo-Saxon tại Anh; thiết lập triều đại Norman gắn kết chặt chẽ vận mệnh nước Anh với lục địa châu Âu.",
    "historicalImpact": "Một trận đánh chỉ với ~7.500 quân mỗi bên đã tái định hình cả thế giới hiện đại: tiếng Pháp Norman hòa quyện với tiếng Anh cổ tạo ra Tiếng Anh hiện đại (hơn 45% từ vựng tiếng Anh có gốc Pháp/Latin!), thiết lập hệ thống Thông luật (Common Law) và kiến trúc lâu đài đá khắp nước Anh.",
    "keyBattles": [
      {
        "name": "Trận Hastings (Đồi Senlac, East Sussex)",
        "date": "14/10/1066",
        "lat": 50.914,
        "lng": 0.487,
        "combatants": "~7.500 quân Norman vs ~7.500 quân Anglo-Saxon",
        "casualties": "~2.000 Norman vs ~3.000–4.000 Saxon (Vua Harold II tử trận)",
        "summary": "Cuộc xâm lược thành công cuối cùng từ đất liền châu Âu vào nước Anh qua eo biển Manche."
      }
    ],
    "mapConfig": {
      "center": [
        50.7,
        0.2
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Bờ biển Công quốc Normandy (Saint-Valery-sur-Somme & Dives)",
          "lat": 49.8,
          "lng": 0.8,
          "radiusKm": 65,
          "side": "A",
          "description": "Nơi hạm đội 700 thuyền của Công tước William chờ gió xuôi vượt biển."
        },
        {
          "name": "Kinh đô London & Miền Nam Vương quốc Anh",
          "lat": 51.5,
          "lng": -0.12,
          "radiusKm": 75,
          "side": "B",
          "description": "Trung tâm quyền lực của Vua Harold II."
        }
      ],
      "movements": [
        {
          "label": "Hạm đội William vượt eo biển Manche đổ bộ Pevensey tiến tới Hastings",
          "from": [
            50.18,
            1.63
          ],
          "to": [
            50.914,
            0.487
          ],
          "side": "A",
          "year": "28/09/1066"
        },
        {
          "label": "Vua Harold II hành quân 400 km từ York qua London xuống Hastings",
          "from": [
            51.5,
            -0.12
          ],
          "to": [
            50.914,
            0.487
          ],
          "side": "B",
          "year": "10/1066"
        }
      ]
    }
  },
  {
    "id": "the-crusades",
    "name": "Các Cuộc Thập Tự Chinh Tại Cận Đông",
    "englishName": "The Crusades in the Levant (1st – 9th Crusades)",
    "eraId": "medieval",
    "scale": "major",
    "region": "Đông Địa Trung Hải, Đất Thánh (Palestine/Israel, Syria, Tiểu Á, Ai Cập)",
    "startYear": 1095,
    "endYear": 1291,
    "dateDisplay": "1095 – 1291 (9 cuộc Thập tự chinh chính tới Cận Đông)",
    "durationDisplay": "196 năm",
    "durationDays": 71540,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Châu Âu Công giáo Tây phương, Các Quốc gia Thập tự quân (Vương quốc Jerusalem) & Các Dòng Hiệp sĩ (Templar, Hospitaller, Teutonic)",
        "badge": "Quân Thập Tự Chinh",
        "commanders": [
          "Godfrey xứ Bouillon",
          "Vua Richard I Tim Sư Tử (Anh)",
          "Vua Philip II (Pháp)",
          "Hoàng đế Frederick Barbarossa",
          "Vua Louis IX (Pháp)",
          "Bohemond Xứ Taranto, Tancred & Bá tước Raymond IV Xứ Toulouse",
          "Quốc vương Baldwin I & \"Vua Phong Cùi\" Baldwin IV Xứ Jerusalem",
          "Hoàng đế Đông La Mã Alexios I Komnenos & Giáo hoàng Urban II",
          "Tổng trấn Venice Enrico Dandolo & Hoàng đế Frederick II"
        ],
        "troopStrength": "Thập tự chinh thứ 1: ~60.000–100.000 người khởi hành (còn ~13.500 tới trước chân thành Jerusalem); Thập tự chinh thứ 3: >100.000 quân; tổng hàng trăm nghìn lượt quân trong 2 thế kỷ",
        "casualties": "Ước tính toàn bộ các đợt: ~600.000 – 1.000.000+ hiệp sĩ, binh lính và khách hành hương thiệt mạng do chiến đấu, khát nước, dịch bệnh trên đường viễn chinh",
        "equipmentLosses": "Mất hoàn toàn các pháo đài khủng khiếp như Krak des Chevaliers và cảng Acre (1291); Thập tự chinh thứ 4 (1204) chệch hướng cướp phá chính Constantinople!"
      },
      "sideB": {
        "name": "Các Triều đại Hồi giáo: Đế quốc Seljuk, Fatimid, Vương triều Ayyubid & Vương quốc Mamluk Ai Cập",
        "badge": "Các Triều đại Hồi giáo",
        "commanders": [
          "Sultan Saladin (Salah ad-Din)",
          "Imad ad-Din Zengi",
          "Nur ad-Din",
          "Sultan Baibars (Mamluk)",
          "Sultan Al-Ashraf Khalil (Mamluk)",
          "Sultan Seljuk Kilij Arslan I & Tổng trấn Mosul Kerbogha",
          "Tướng Shirkuh (Chú Saladin) & Sultan Ayyubid Al-Kamil",
          "Sultan Mamluk Qalawun & Chiến thắng Mansurah (1250)"
        ],
        "troopStrength": "Huy động từ 20.000 – 60.000 kỵ-bộ binh mỗi chiến dịch lớn (Trận Hattin 1187: Saladin chỉ huy ~30.000–40.000 quân; Vây Acre 1291: Mamluk huy động >100.000 quân)",
        "casualties": "~700.000 – 1.200.000+ quân nhân và thường dân thiệt mạng qua 2 thế kỷ chiến tranh",
        "equipmentLosses": "Mất Jerusalem (1099–1187) và dải cảng Levant trước khi Mamluk thu hồi toàn bộ năm 1291"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">2.000.000 lượt quân nhân và dân binh vũ trang qua 9 cuộc viễn chinh",
      "troopsNumeric": 2000000,
      "totalDeathsEstimate": "~1.500.000 – 3.000.000 người (theo tổng hợp sử học hiện đại)",
      "deathsNumeric": 2000000,
      "civilianToll": "Thảm sát cư dân Hồi giáo và Do Thái khi Thập tự quân hạ thành Jerusalem tháng 7/1099; ngược lại năm 1187 Saladin nổi tiếng khoan hồng cho phép cư dân Kitô giáo nộp tiền chuộc rời thành an toàn",
      "materialAndEconomicCost": "Khai sinh hệ thống ngân hàng - tín phiếu xuyên quốc gia đầu tiên của Hiệp sĩ Đền Thánh (Knights Templar) và làm giàu vượt bậc cho các đô thị cảng Venice, Genoa",
      "dailyDeathRateEstimate": "Cao điểm tại Vây hãm Antioch (1097–98), Jerusalem (1099), Hattin (1187) và Vây hãm Acre (1189–91 & 1291)"
    },
    "weaponsAndTactics": [
      "Đòn xung kích sấm sét của Kỵ binh Hiệp sĩ mặc giáp sắt nặng cầm thương dài kết hợp nỏ bắn xuyên giáp (Crossbow) của lính đánh thuê Ý",
      "Chiến thuật kỵ xạ cơ động của Thổ Seljuk, quân Ayyubid và Mamluk: cắt nguồn nước giữa nắng hè Palestine (đỉnh cao ở Trận Sừng Hattin 1187) và dùng máy bắn đá đối trọng lớn (Counterweight Trebuchet) công phá lâu đài đá"
    ],
    "causes": "Lời kêu gọi của Giáo hoàng Urban II tại Công đồng Clermont (27/11/1095) nhằm cứu viện Đế quốc Đông La Mã trước người Thổ Seljuk và giành quyền kiểm soát Mộ Thánh Jerusalem, hòa trộn đức tin tôn giáo cứu rỗi với khát vọng đất đai và hải thương.",
    "phases": [
      {
        "phaseTitle": "Thập tự chinh thứ Nhất & Sự hình thành Vương quốc Jerusalem (1095 – 1144)",
        "period": "1095 – 1144",
        "description": "Vượt qua Tiểu Á và cuộc vây hãm Antioch khốc liệt, ngày 15/07/1099 quân Thập tự công chiếm Jerusalem, thành lập 4 quốc gia Thập tự quân dọc bờ biển Levant (Edessa, Antioch, Tripoli, Jerusalem)."
      },
      {
        "phaseTitle": "Saladin thống nhất Ai Cập - Syria, Đại thắng Hattin & Cuộc đối đầu với Richard Tim Sư Tử (1187 – 1192)",
        "period": "1187 – 1192",
        "description": "Ngày 04/07/1187, Sultan Saladin nhử 20.000 quân Vương quốc Jerusalem vào vùng đồi khô hạn Sừng Hattin, tiêu diệt toàn bộ và thu hồi Jerusalem. Châu Âu phát động Thập tự chinh thứ 3: Vua Anh Richard I thắng Saladin tại Arsuf và chiếm cảng Acre nhưng không thể tái chiếm Jerusalem, hai bên ký Hòa ước Jaffa (1192) bảo đảm quyền hành hương."
      },
      {
        "phaseTitle": "Lệch hướng Constantinople (1204) & Sự cáo chung tại Acre (1291)",
        "period": "1204 – 1291",
        "description": "Thập tự chinh thứ 4 (1204) cướp phá chính kinh đô Kitô giáo Constantinople làm suy kiệt Đông La Mã. Các đợt tiến đánh Ai Cập của Louis IX thất bại, và ngày 18/05/1291 Vương quốc Mamluk công hạ pháo đài cuối cùng là cảng Acre, chấm dứt sự hiện diện của Thập tự quân ở Đất Thánh."
      }
    ],
    "outcome": "Thắng lợi chiến lược cuối cùng thuộc về thế giới Hồi giáo (Vương triều Ayyubid & Mamluk giữ vững toàn bộ Đất Thánh Levant).",
    "historicalImpact": "Dù để lại vết hằn tôn giáo sâu sắc giữa Công giáo, Chính thống giáo và Hồi giáo, hai thế kỷ tiếp xúc đã đưa toán học, y học, quang học, giấy, la bàn, đường mía và kiến thức triết học từ thế giới Hồi giáo tràn vào châu Âu, kích hoạt sự chuyển mình menuju Thời Phục Hưng.",
    "keyBattles": [
      {
        "name": "Cuộc vây hãm Jerusalem (Thập tự chinh thứ 1)",
        "date": "07/06 – 15/07/1099",
        "lat": 31.778,
        "lng": 35.235,
        "combatants": "~13.500 Thập tự quân vs Đồn trú Fatimid",
        "casualties": "Hàng chục nghìn quân trú phòng và cư dân trong thành thiệt mạng",
        "summary": "Thành lập Vương quốc Kitô giáo Jerusalem tồn tại gần một thế kỷ."
      },
      {
        "name": "Trận Sừng Hattin (Gần hồ Galilee)",
        "date": "04/07/1187",
        "lat": 32.801,
        "lng": 35.448,
        "combatants": "~20.000 quân Vương quốc Jerusalem (Guy xứ Lusignan) vs ~30.000–40.000 quân Saladin",
        "casualties": "~17.000 Thập tự quân tử trận hoặc bị bắt, mất Thánh giá Đích thực",
        "summary": "Thắng lợi vĩ đại nhất của Saladin mở đường thu hồi thành Jerusalem mà hầu như không đổ máu."
      },
      {
        "name": "Trận Arsuf (Thập tự chinh thứ 3)",
        "date": "07/09/1191",
        "lat": 32.195,
        "lng": 34.807,
        "combatants": "~15.000–20.000 quân Richard Tim Sư Tử vs ~25.000 quân Saladin",
        "casualties": "~700 Thập tự quân vs ~7.000 quân Ayyubid thương vong",
        "summary": "Màn đấu trí kỷ luật hành quân và xung kích hiệp sĩ kinh điển giữa Richard I và Saladin."
      },
      {
        "name": "Sự sụp đổ của Thành cảng Acre",
        "date": "04/04 – 18/05/1291",
        "lat": 32.923,
        "lng": 35.07,
        "combatants": "~15.000 hiệp sĩ & quân giữ thành vs >100.000 quân Mamluk & 92 máy bắn đá",
        "casualties": "Pháo đài cuối cùng của Thập tự quân bị san phẳng",
        "summary": "Khép lại hoàn toàn gần 200 năm các quốc gia Thập tự quân tại Cận Đông."
      }
    ],
    "mapConfig": {
      "center": [
        34.5,
        30
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Dải Duyên hải Quốc gia Thập tự quân (Outremer: Acre – Jerusalem)",
          "lat": 32.3,
          "lng": 35,
          "radiusKm": 160,
          "side": "contested",
          "description": "Trọng tâm tranh chấp suốt 196 năm dọc bờ Đông Địa Trung Hải."
        },
        {
          "name": "Hậu phương Hồi giáo Ai Cập – Syria (Cairo & Damascus)",
          "lat": 31.8,
          "lng": 33.8,
          "radiusKm": 280,
          "side": "B",
          "description": "Trục quyền lực thống nhất dưới thời Saladin và các Sultan Mamluk."
        }
      ],
      "movements": [
        {
          "label": "1096–1099: Thập tự chinh I hành quân bộ từ Constantinople xuyên Tiểu Á qua Antioch dọc bờ Levant tới Jerusalem",
          "from": [
            41,
            28.97
          ],
          "waypoints": [
            [
              39.77,
              30.52
            ],
            [
              37.87,
              32.48
            ],
            [
              36.2,
              36.16
            ],
            [
              33.89,
              35.5
            ]
          ],
          "to": [
            31.778,
            35.235
          ],
          "side": "A",
          "year": "1096–1099"
        },
        {
          "label": "1190–1191: Hạm đội Richard Tim Sư Tử vượt Địa Trung Hải qua Crete và đảo Síp (Cyprus) đổ bộ thành cảng Acre",
          "from": [
            38.18,
            15.55
          ],
          "waypoints": [
            [
              34.8,
              24.8
            ],
            [
              34.67,
              33.04
            ]
          ],
          "to": [
            32.923,
            35.07
          ],
          "side": "A",
          "year": "1190–1191"
        },
        {
          "label": "1187 & 1291: Quân Ayyubid (Saladin) và Mamluk từ Cairo – Damascus phản công thu hồi Hattin, Jerusalem & Acre",
          "from": [
            30.04,
            31.23
          ],
          "waypoints": [
            [
              31.5,
              34.46
            ],
            [
              33.51,
              36.29
            ]
          ],
          "to": [
            32.801,
            35.448
          ],
          "side": "B",
          "year": "1187–1291"
        }
      ]
    }
  },
  {
    "id": "mongol-conquests",
    "name": "Các Cuộc Chinh Phạt Của Đế Quốc Mông Cổ",
    "englishName": "Mongol Conquests & Invasions",
    "eraId": "medieval",
    "scale": "world",
    "region": "Toàn bộ lục địa Á – Âu (Từ Thái Bình Dương tới Trung Âu & Cận Đông)",
    "startYear": 1206,
    "endYear": 1368,
    "dateDisplay": "1206 – 1368 (Cao điểm bành trướng 1206 – 1294)",
    "durationDisplay": "Gần 1 thế kỷ bành trướng liên tục",
    "durationDays": 32120,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Mông Cổ (và 4 Hãn quốc kế thừa: Đại Nguyên, Kim Trướng, Y Nhi, Sát Hợp Đài)",
        "badge": "Đế quốc Mông Cổ",
        "commanders": [
          "Thành Cát Tư Hãn (Thiết Mộc Chân)",
          "Tốc Bất Đài (Subutai)",
          "Triết Biệt (Jebe)",
          "Bạt Đô (Batu)",
          "Húc Liệt Ngột (Hulagu)",
          "Hốt Tất Liệt",
          "Đại Hãn Oa Khoát Đài (Ögedei), Mông Kha (Möngke) & Đà Lôi (Tolui)",
          "Quốc vương Mộc Hoa Lê (Muqali), Bác Nhĩ Thuật & Ba Nhân (Bayan)",
          "Tướng công thành Quách Khản & Khiếp Đích Bất Hoa (Kitbuqa)"
        ],
        "troopStrength": "Năm 1206: ~105.000 kỵ binh du mục (tổ chức thập phân Tumen 10.000 quân); thời Hốt Tất Liệt kết hợp bộ-thủy binh Hán, Ba Tư, Thổ lên tới >1.000.000 quân",
        "casualties": "~300.000 – 500.000 quân Mông Cổ và chư hầu qua hàng chục chiến dịch xuyên lục địa (thất bại nổi bật tại Ain Jalut 1260, Nhật Bản 1274/1281, Đại Việt 1258/85/88 và Java 1293)",
        "equipmentLosses": "Hai hạm đội xâm lược Nhật Bản (~4.400 tàu năm 1281) bị bão thần Kamikaze đánh chìm; >400 chiến thuyền bị hủy diệt trên sông Bạch Đằng (1288)"
      },
      "sideB": {
        "name": "Tây Hạ, Nhà Kim, Nam Tống, Đế quốc Khwarazm, Khalip Abbasid, Các công quốc Rus, Ba Lan, Hungary, Nhật Bản, Đại Việt, Mamluk",
        "badge": "Các Quốc gia Á – Âu",
        "commanders": [
          "Jalal al-Din Mangburni (Khwarazm)",
          "Văn Thiên Tường (Nam Tống)",
          "Hưng Đạo Vương Trần Quốc Tuấn (Đại Việt)",
          "Sultan Saif ad-Din Qutuz (Mamluk)",
          "Sultan Baibars (Mamluk)",
          "Shah Muhammad II (Khwarazm) & Khalip Al-Musta'sim (Baghdad)",
          "Vua Hungary Béla IV & Công tước Ba Lan Henry II Ngoan đạo",
          "Danh tướng Nam Tống Mạnh Củng – Trương Thế Kiệt & Chấp quyền Nhật Bản Hōjō Tokimune"
        ],
        "troopStrength": "Tổng quân lực các vương triều đối đầu cộng gộp >4.000.000 – 5.000.000 quân",
        "casualties": "Thảm khốc chưa từng có tiền lệ thời Tiền hiện đại: hàng triệu binh sĩ tử trận và hàng chục triệu cư dân đô thị bị tàn sát",
        "equipmentLosses": "Các siêu đô thị Merv, Nishapur, Urgench, Samarkand, Trung Đô (Bắc Kinh), Kyiv và Baghdad bị triệt hạ"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">5.500.000 quân nhân trên khắp lục địa Á – Âu trong thế kỷ 13",
      "troopsNumeric": 5500000,
      "totalDeathsEstimate": "30.000.000 – 60.000.000 người (tương đương ~10% dân số toàn thế giới thế kỷ 13!)",
      "deathsNumeric": 40000000,
      "civilianToll": "Chiến lược khủng bố tâm lý: thành nào chống cự bị tàn sát toàn bộ (riêng cuộc vây hãm Baghdad năm 1258 làm ~200.000 – 800.000 dân thiệt mạng, hệ thống kênh đào Lưỡng Hà và Iran bị phá hủy hàng thế kỷ)",
      "materialAndEconomicCost": "Hình thành Đế quốc có lãnh thổ đất liền liên tục lớn nhất mọi thời đại: **24.000.000 km²** (~16% diện tích đất nổi Trái Đất)",
      "dailyDeathRateEstimate": "Cao điểm chiến dịch Khwarazm (1219–1221) & Baghdad (1258): hàng chục nghìn sinh mạng/ngày"
    },
    "weaponsAndTactics": [
      "Mỗi kỵ binh Mông Cổ dẫn theo 3–5 ngựa dự bị, có thể di chuyển 100 km/ngày liên tục mà không cần đoàn xe lương cồng kềnh, bắn cung tổng hợp lực kéo 70 kg chính xác ngay trên lưng ngựa đang phi nước đại",
      "Khả năng hấp thụ công nghệ thiên tài: tuyển dụng kỹ sư công thành Trung Hoa, thợ máy bắn đá đối trọng Hồi giáo (Hồi Hồi pháo công hạ Tương Dương 1273) và thuốc súng sơ khai (Chấn thiên lôi)",
      "Đòn nghi binh chiến dịch quy mô hàng trăm km và trạm dịch trạm thông tin Yam xuyên lục địa của danh tướng Tốc Bất Đài (người chỉ huy hơn 60 trận hội chiến và chinh phục 32 quốc gia)"
    ],
    "causes": "Thành Cát Tư Hãn thống nhất các bộ lạc thảo nguyên năm 1206, tổ chức nhà nước quân sự hóa tuyệt đối và phát động chiến tranh chinh phục các vương triều nông nghiệp định cư (châm ngòi sang phía Tây khi Tổng trấn Otrar của Khwarazm tàn sát phái đoàn thương nhân Mông Cổ năm 1218).",
    "phases": [
      {
        "phaseTitle": "Thành Cát Tư Hãn đánh sập Tây Hạ, Nhà Kim & Hủy diệt Đế quốc Khwarazm (1206 – 1227)",
        "period": "1206 – 1227",
        "description": "Công hạ Trung Đô (Yên Kinh) của nhà Kim năm 1215, sau đó dẫn 150.000 kỵ binh nghiền nát Đế quốc Hồi giáo Khwarazm hùng mạnh chỉ trong 2 năm (1219–1221), trong khi hai tướng Triết Biệt và Tốc Bất Đài thực hiện cuộc tuần tiễu kỵ binh 8.000 km vòng qua biển Caspi đánh tan liên quân Rus tại sông Kalka (1223)."
      },
      {
        "phaseTitle": "Viễn chinh Châu Âu (1237 – 1242) & Thiêu hủy Baghdad (1258)",
        "period": "1237 – 1260",
        "description": "Bạt Đô và Tốc Bất Đài chinh phục các công quốc Nga giữa mùa đông, hạ Kyiv (1240) rồi chia hai mũi đồng thời tiêu diệt kỵ binh hiệp sĩ Ba Lan - Đức tại Legnica và quân đội Hungary tại sông Sajó/Mohi chỉ cách nhau 2 ngày (04/1241)! Năm 1258, Húc Liệt Ngột san phẳng kinh đô Baghdad, chấm dứt Thời Hoàng kim Abbasid trước khi bị quân Mamluk chặn lại ở Ain Jalut (1260)."
      },
      {
        "phaseTitle": "Hốt Tất Liệt thôn tính Nam Tống (1279) & Giới hạn tại Đông Á – Đông Nam Á",
        "period": "1260 – 1294",
        "description": "Sau 44 năm kháng cự ngoan cường của Nam Tống (vây thành Tương Dương 6 năm), Hốt Tất Liệt thắng hải chiến Nhai Sơn (1279) lập ra nhà Nguyên, nhưng liên tiếp thất bại khi vượt biển đánh Nhật Bản và 3 lần tiến công Đại Việt."
      }
    ],
    "outcome": "Thiết lập Pax Mongolica (Hòa bình Mông Cổ) kết nối thông suốt từ Bắc Kinh tới Biển Đen và Địa Trung Hải dưới 4 Hãn quốc lớn cho tới giữa thế kỷ 14.",
    "historicalImpact": "Tái cấu trúc hoàn toàn lịch sử Nga, Trung Quốc, Iran và Trung Đông; mở toang Con đường Tơ lụa cho thương nhân như Marco Polo, truyền bá thuốc súng và kỹ thuật in sang phương Tây, nhưng mạng lưới giao thương này cũng vô tình phát tán Đại dịch Cái Chết Đen (1347) khắp Á - Âu.",
    "keyBattles": [
      {
        "name": "Chiến dịch Samarkand & Bukhara (Khwarazm)",
        "date": "1220",
        "lat": 39.654,
        "lng": 66.959,
        "combatants": "~100.000–150.000 kỵ binh Thành Cát Tư Hãn vs Quân trú phòng Khwarazm",
        "casualties": "Hàng trăm nghìn quân dân các thành ốc đảo Trung Á thiệt mạng",
        "summary": "Thành Cát Tư Hãn băng qua sa mạc Kyzylkum đánh úp hậu phương Khwarazm."
      },
      {
        "name": "Trận sông Sajó / Mohi (Hungary)",
        "date": "11/04/1241",
        "lat": 47.977,
        "lng": 20.912,
        "combatants": "~50.000 quân Mông Cổ (Bạt Đô & Tốc Bất Đài) vs ~50.000–60.000 quân Vua Béla IV",
        "casualties": "Vài nghìn Mông Cổ vs ~15.000–30.000 hiệp sĩ & bộ binh Hungary tử trận",
        "summary": "Màn bao vây và dùng máy bắn đá yểm trợ vượt cầu đầu tiên trong lịch sử quân sự Trung Âu."
      },
      {
        "name": "Cuộc vây hãm và tàn phá Baghdad",
        "date": "29/01 – 10/02/1258",
        "lat": 33.315,
        "lng": 44.366,
        "combatants": "~150.000 quân Húc Liệt Ngột vs ~50.000 quân Khalip Al-Musta'sim",
        "casualties": "200.000 – 800.000 cư dân chết; Ngôi nhà Trí tuệ Baghdad bị hủy diệt",
        "summary": "Chấm dứt 500 năm Vương triều Khalip Abbasid tại Lưỡng Hà."
      },
      {
        "name": "Vây hãm Tương Dương & Hải chiến Nhai Sơn (Diệt Nam Tống)",
        "date": "1267 – 1279",
        "lat": 22.185,
        "lng": 113.105,
        "combatants": "Thủy-bộ quân nhà Nguyên (Trương Hoằng Phạm) vs 200.000 quân dân Nam Tống cuối cùng",
        "casualties": ">100.000 quân thần Nam Tống tử trận hoặc trầm mình xuống biển theo Vua Tống trẻ tuổi",
        "summary": "Lần đầu tiên toàn bộ lãnh thổ Trung Hoa nằm dưới quyền cai trị của một đế chế thảo nguyên."
      }
    ],
    "mapConfig": {
      "center": [
        44,
        75
      ],
      "zoom": 3,
      "theaters": [
        {
          "name": "Thảo nguyên Mông Cổ & Kinh đô Karakorum",
          "lat": 47.2,
          "lng": 102.84,
          "radiusKm": 550,
          "side": "A",
          "description": "Trung tâm phát tích của đế chế kỵ binh Thành Cát Tư Hãn."
        },
        {
          "name": "Mặt trận Đông Á (Nhà Kim & Nam Tống)",
          "lat": 32,
          "lng": 114,
          "radiusKm": 650,
          "side": "contested",
          "description": "Chiến trường kéo dài từ 1211 đến 1279 lập nên triều Đại Nguyên."
        },
        {
          "name": "Mặt trận Hồi giáo Khwarazm & Lưỡng Hà",
          "lat": 36,
          "lng": 54,
          "radiusKm": 650,
          "side": "B",
          "description": "Trở thành Hãn quốc Sát Hợp Đài và Y Nhi Hãn quốc."
        },
        {
          "name": "Mặt trận Đông – Trung Âu (Rus, Ba Lan, Hungary)",
          "lat": 50.4,
          "lng": 30.5,
          "radiusKm": 550,
          "side": "B",
          "description": "Địa bàn của Hãn quốc Kim Trướng kéo dài suốt hơn 2 thế kỷ."
        }
      ],
      "movements": [
        {
          "label": "1211–1279: Từ thảo nguyên Mông Cổ nam tiến hạ Trung Đô (Bắc Kinh), công phá Tương Dương tới Hải chiến Nhai Sơn",
          "from": [
            47.2,
            102.84
          ],
          "waypoints": [
            [
              39.9,
              116.4
            ],
            [
              32.02,
              112.14
            ],
            [
              26,
              113
            ]
          ],
          "to": [
            22.185,
            113.105
          ],
          "side": "A",
          "year": "1211–1279"
        },
        {
          "label": "1219–1258: Tây chinh vượt Trung Á hạ Samarkand, xuyên cao nguyên Ba Tư hủy diệt kinh thành Baghdad",
          "from": [
            47.2,
            102.84
          ],
          "waypoints": [
            [
              44.2,
              81
            ],
            [
              39.654,
              66.959
            ],
            [
              36.21,
              58.79
            ],
            [
              35.7,
              51.4
            ]
          ],
          "to": [
            33.315,
            44.366
          ],
          "side": "A",
          "year": "1219–1258"
        },
        {
          "label": "1237–1241: Tốc Bất Đài & Bạt Đô quét từ hạ lưu Volga qua Ryazan – Moscow – Kyiv vượt Carpathian vào Hungary",
          "from": [
            48.7,
            44.5
          ],
          "waypoints": [
            [
              54.6,
              39.7
            ],
            [
              50.45,
              30.52
            ],
            [
              48.8,
              23.2
            ]
          ],
          "to": [
            47.977,
            20.912
          ],
          "side": "A",
          "year": "1237–1241"
        }
      ]
    }
  },
  {
    "id": "dai-viet-mongol-wars",
    "name": "Ba Lần Kháng Chiến Chống Quân Xâm Lược Nguyên – Mông Của Đại Việt",
    "englishName": "Mongol–Yuan Invasions of Đại Việt (1258, 1285, 1287–1288)",
    "eraId": "medieval",
    "scale": "regional",
    "region": "Đông Nam Á (Bắc Bộ & Bắc Trung Bộ Việt Nam)",
    "startYear": 1258,
    "endYear": 1288,
    "dateDisplay": "Lần 1: 01/1258 | Lần 2: 01–06/1285 | Lần 3: 12/1287 – 04/1288",
    "durationDisplay": "3 cuộc chiến trong vòng 30 năm (tổng thời gian giao tranh trực tiếp ~10 tháng)",
    "durationDays": 310,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Quốc gia Đại Việt (Vương triều Trần)",
        "badge": "Đại Việt (Nhà Trần)",
        "commanders": [
          "Thái Thượng Hoàng Trần Thái Tông",
          "Thái Thượng Hoàng Trần Thánh Tông",
          "Vua Trần Nhân Tông",
          "Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn",
          "Trần Quang Khải",
          "Trần Nhật Duật",
          "Trần Khánh Dư",
          "Phạm Ngũ Lão",
          "Thái sư Trần Thủ Độ & Ngự sử Đại phu Lê Phụ Trần",
          "Hoài Văn Hầu Trần Quốc Toản & Bảo Nghĩa Vương Trần Bình Trọng",
          "Hưng Vũ Vương Trần Quốc Nghiễn, Hưng Nhượng Vương Trần Quốc Tảng & Tướng Nguyễn Khoái",
          "Thủy tướng Yết Kiêu, Tượng binh Dã Tượng & Anh em Thủ lĩnh Hà Đặc – Hà Chương"
        ],
        "troopStrength": "Lần 1: ~30.000–50.000 quân; Lần 2 & 3: ~150.000 – 200.000 quân Thánh Dực, quân các lộ, hương binh dân tộc thiểu số và ~1.000 chiến thuyền nhẹ",
        "casualties": "~40.000 – 70.000 thương vong quân dân qua 3 cuộc kháng chiến",
        "equipmentLosses": "Kinh thành Thăng Long 3 lần thực hiện \"Vườn không nhà trống\" bị quân địch đốt phá nhưng bảo toàn hoàn toàn chủ lực"
      },
      "sideB": {
        "name": "Đế quốc Mông Cổ (1258) & Đế quốc Đại Nguyên của Hốt Tất Liệt (1285, 1287–1288)",
        "badge": "Đế quốc Nguyên – Mông",
        "commanders": [
          "Ngột Lương Hợp Thai (Uriyangkhadai - Lần 1)",
          "Trấn Nam Vương Thoát Hoan (Toghon)",
          "Toa Đô (Sogetu - tử trận)",
          "Ô Mã Nhi (Omar - bị bắt sống)",
          "Trương Văn Hổ",
          "Đại Hãn Mông Kha & Nguyên Thế Tổ Hốt Tất Liệt (Kublai Khan)",
          "Tướng A Thuật (Aju), Lý Hằng, Lý Quán & Bình chương Áo Lỗ Xích",
          "Tham chính Phàn Tiếp (bị bắt trên sông Bạch Đằng) & Nạp Tốc Lạt Đinh"
        ],
        "troopStrength": "Lần 1: ~30.000–40.000 quân; Lần 2 (1285): Đại Việt Sử Ký chép 500.000 quân (hiện đại ước tính ~150.000–300.000 quân hai gọng kìm Bắc-Nam); Lần 3 (1287–88): ~300.000 quân & 500 chiến thuyền + 70 thuyền lương",
        "casualties": "Thất bại thảm khốc cả 3 lần: hàng chục vạn quân tử trận, chết vì dịch bệnh nhiệt đới và bị bắt (Toa Đô, Lý Hằng, Lý Quán tử trận; Ô Mã Nhi, Phàn Tiếp, Tích Lệ Cơ Ngọc bị bắt sống)",
        "equipmentLosses": "Toàn bộ đoàn thuyền lương Trương Văn Hổ bị đánh đắm ở Vân Đồn; >400 chiến thuyền Ô Mã Nhi bị hủy diệt hoặc bắt giữ trên sông Bạch Đằng (09/04/1288)"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~600.000 – 850.000 lượt quân cả hai phía qua 3 cuộc chiến",
      "troopsNumeric": 700000,
      "totalDeathsEstimate": "~150.000 – 250.000 người",
      "deathsNumeric": 200000,
      "civilianToll": "Nhiều làng mạc đồng bằng sông Hồng bị tàn phá nhưng chính sách sơ tán \"Thanh dã\" đã cứu sống đại bộ phận dân cư kinh thành",
      "materialAndEconomicCost": "Hốt Tất Liệt buộc phải hủy bỏ kế hoạch xâm lược Nhật Bản lần thứ 3 năm 1286 để dồn toàn bộ tàu chiến và binh lương đánh Đại Việt nhưng vẫn đại bại",
      "dailyDeathRateEstimate": "Trận Bạch Đằng (09/04/1288): hàng vạn thủy quân Nguyên bị tiêu diệt hoặc bắt sống chỉ trong một con nước thủy triều rút!"
    },
    "weaponsAndTactics": [
      "Chiến lược \"Thanh dã\" (Vườn không nhà trống) kết hợp đánh cắt đứt hậu cần (Vân Đồn 1287) biến ưu thế binh lực khổng lồ của kỵ binh Nguyên thành gánh nặng thiếu lương giữa khí hậu nóng ẩm",
      "Nghệ thuật \"Đoản binh chế trường trận\", thủy chiến sông ngòi cơ động và Trận địa cọc gỗ lim bịt sắt đóng ngầm theo quy luật thủy triều sông Bạch Đằng của Trần Hưng Đạo",
      "Sức mạnh đoàn kết toàn dân: Hội nghị Bình Than, Hội nghị bô lão Diên Hồng (\"Đánh!\") và chữ \"Sát Thát\" xăm trên cánh tay quân sĩ"
    ],
    "causes": "Tham vọng của Mông Kha Hãn (1258) dùng Đại Việt làm bàn đạp đánh thốc lên lưng Nam Tống, và sau năm 1279 là quyết tâm của Hốt Tất Liệt thôn tính toàn bộ Đông Nam Á (Chiêm Thành, Đại Việt, Champa, Java).",
    "phases": [
      {
        "phaseTitle": "Lần 1 (01/1258): Bình Lệ Nguyên – Vườn không Thăng Long – Phản công Đông Bộ Đầu",
        "period": "Tháng 1/1258",
        "description": "Đạo quân thiện chiến của Ngột Lương Hợp Thai từ Vân Nam tràn xuống. Vua Trần Thái Tông chủ động rút khỏi Thăng Long bỏ trống; chỉ sau 9 ngày quân Mông Cổ thiếu lương rệu rã, quân Trần phản công ban đêm tại bến Đông Bộ Đầu quét sạch địch về Vân Nam."
      },
      {
        "phaseTitle": "Lần 2 (1285): Phá vỡ gọng kìm 50 vạn quân Thoát Hoan – Toa Đô",
        "period": "Tháng 1 – 6/1285",
        "description": "Trước thế gọng kìm khủng khiếp của Thoát Hoan từ Lạng Sơn xuống và Toa Đô từ Chiêm Thành đánh lên Thanh-Nghệ, quân Trần rút lui chiến lược rồi bất ngờ tổng phản công mùa hè tháng 5–6/1285 tại Tây Kết, Hàm Tử, Chương Dương, giải phóng Thăng Long; Thoát Hoan phải chui ống đồng chạy về nước, Toa Đô tử trận."
      },
      {
        "phaseTitle": "Lần 3 (1287 – 04/1288): Đại thắng Vân Đồn & Tuyệt đỉnh Bạch Đằng Giang",
        "period": "12/1287 – 09/04/1288",
        "description": "Trần Khánh Dư phục kích tiêu diệt đoàn thuyền lương Trương Văn Hổ tại Vân Đồn khiến đại quân Thoát Hoan ở Vạn Kiếp rơi vào tuyệt cảnh. Ngày 09/04/1288, Trần Hưng Đạo nhử hạm đội rút lui của Ô Mã Nhi vào bãi cọc ngầm sông Bạch Đằng đúng lúc triều rút, bắt sống toàn bộ thống lĩnh địch."
      }
    ],
    "outcome": "Đại Việt toàn thắng cả 3 lần; nhà Nguyên vĩnh viễn từ bỏ ý định chinh phục Đại Việt và vùng lục địa Đông Nam Á.",
    "historicalImpact": "Một trong những kỳ tích quân sự vĩ đại nhất lịch sử thế giới thời Trung đại: một quốc gia nhỏ bé ba lần đánh bại đội quân đế quốc hùng mạnh nhất hành tinh lúc bấy giờ, sản sinh kiệt tác lý luận quân sự Binh Thư Yếu Lược và Hịch Tướng Sĩ.",
    "keyBattles": [
      {
        "name": "Trận Đông Bộ Đầu (Hà Nội)",
        "date": "29/01/1258",
        "lat": 21.042,
        "lng": 105.848,
        "combatants": "Quân chủ lực nhà Trần vs Quân Mông Cổ (Ngột Lương Hợp Thai)",
        "casualties": "Quân Mông Cổ vỡ trận tháo chạy về Vân Nam không dám cướp phá dọc đường",
        "summary": "Đòn phản công quyết định kết thúc thắng lợi cuộc kháng chiến lần thứ nhất."
      },
      {
        "name": "Chiến thắng Hàm Tử – Chương Dương (Hưng Yên – Hà Nội)",
        "date": "Tháng 5 – 6/1285",
        "lat": 20.835,
        "lng": 105.932,
        "combatants": "Đạo quân Trần Nhật Duật & Trần Quang Khải vs Thủy-bộ quân Nguyên (Toa Đô & Thoát Hoan)",
        "casualties": "Hàng vạn quân Nguyên bị tiêu diệt, tướng Toa Đô tử trận ở Tây Kết",
        "summary": "Bẻ gãy hoàn toàn gọng kìm chiến lược trong cuộc kháng chiến lần thứ hai."
      },
      {
        "name": "Trận hải chiến phục kích Vân Đồn – Cửa Lục (Quảng Ninh)",
        "date": "Tháng 1 – 2/1288",
        "lat": 20.98,
        "lng": 107.42,
        "combatants": "Thủy quân Nhân Huệ Vương Trần Khánh Dư vs Đoàn thuyền lương 70 vạn thạch của Trương Văn Hổ",
        "casualties": "Đánh đắm và thu giữ hầu hết đoàn thuyền lương thiết yếu của đại quân Nguyên",
        "summary": "Đòn cắt đứt dạ dày chiến lược định đoạt số phận 30 vạn quân Thoát Hoan."
      },
      {
        "name": "Đại chiến Sông Bạch Đằng (Quảng Ninh – Hải Phòng)",
        "date": "09/04/1288",
        "lat": 20.916,
        "lng": 106.768,
        "combatants": "Đại quân nhà Trần (Trần Hưng Đạo & hai Vua Trần) vs Hạm đội 400+ chiến thuyền Ô Mã Nhi",
        "casualties": "Thu giữ >400 chiến thuyền, bắt sống Ô Mã Nhi, Phàn Tiếp, Tích Lệ Cơ Ngọc",
        "summary": "Đỉnh cao nghệ thuật thủy chiến lợi dụng địa hình và thủy triều trong lịch sử quân sự."
      }
    ],
    "mapConfig": {
      "center": [
        21.1,
        106.2
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Kinh thành Thăng Long & Phủ Thiên Trường – Trường Yên",
          "lat": 20.6,
          "lng": 105.95,
          "radiusKm": 75,
          "side": "A",
          "description": "Không gian cơ động chiến lược và hậu phương vững chắc của quân dân nhà Trần."
        },
        {
          "name": "Cụm cứ điểm Vạn Kiếp – Cửa sông Bạch Đằng",
          "lat": 21.05,
          "lng": 106.5,
          "radiusKm": 55,
          "side": "contested",
          "description": "Tâm điểm hội quân của Thoát Hoan và cửa tử Bạch Đằng Giang."
        }
      ],
      "movements": [
        {
          "label": "1258: Ngột Lương Hợp Thai từ Vân Nam dọc sông Hồng tiến xuống Bình Lệ Nguyên",
          "from": [
            22.8,
            103.97
          ],
          "to": [
            21.042,
            105.848
          ],
          "side": "B",
          "year": "1258"
        },
        {
          "label": "1285 & 1287: Đại quân Thoát Hoan từ Quảng Tây qua Lạng Sơn tiến chiếm Vạn Kiếp",
          "from": [
            22.1,
            106.8
          ],
          "to": [
            21.13,
            106.31
          ],
          "side": "B",
          "year": "1285–1287"
        },
        {
          "label": "04/1288: Trần Hưng Đạo phản công từ Hưng Yên – Hải Dương dồn địch vào bãi cọc Bạch Đằng",
          "from": [
            20.75,
            106.1
          ],
          "to": [
            20.916,
            106.768
          ],
          "side": "A",
          "year": "1288"
        }
      ]
    }
  },
  {
    "id": "fall-of-constantinople",
    "name": "Cuộc Vây Hãm Và Sụp Đổ Của Thành Constantinople (1453)",
    "englishName": "Fall of Constantinople",
    "eraId": "medieval",
    "scale": "regional",
    "region": "Eo biển Bosphorus (Istanbul, Thổ Nhĩ Kỳ ngày nay)",
    "startYear": 1453,
    "endYear": 1453,
    "dateDisplay": "06/04 – 29/05/1453",
    "durationDisplay": "53 ngày công thành pháo kích không nghỉ",
    "durationDays": 53,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đế quốc Ottoman",
        "badge": "Đế quốc Ottoman",
        "commanders": [
          "Sultan Mehmed II \"Nhà Chinh Phạt\" (21 tuổi)",
          "Zaganos Pasha",
          "Halil Pasha",
          "Kỹ sư Đại bác Orban, Đô đốc Baltoglu – Hamza Bey & Dũng sĩ Ulubatlı Hasan",
          "Tổng trấn Châu Âu Karaca Pasha & Đại Tể tướng Tương lai Mahmud Pasha"
        ],
        "troopStrength": "80.000 – 100.000 quân (gồm ~10.000–12.000 Cấm vệ quân Janissary), 69 khẩu đại bác thuốc súng & 126 tàu chiến",
        "casualties": "~15.000 – 30.000 thương vong trong các đợt công phá bức tường ba lớp Theodosius",
        "equipmentLosses": "Khẩu siêu đại pháo Basilica nứt vỡ sau 6 tuần bắn đạn đá nặng 540 kg"
      },
      "sideB": {
        "name": "Đế quốc Đông La Mã (Byzantine) & Đội tình nguyện Genoa - Venice",
        "badge": "Đông La Mã (Byzantine)",
        "commanders": [
          "Hoàng đế Constantine XI Palaiologos (tử trận cuối cùng)",
          "Giovanni Giustiniani Longo (chỉ huy Genoa)",
          "Đại Công tước Hải quân Loukas Notaras, Hồng y Isidore & Hoàng thân Theophilos Palaiologos",
          "Trưởng đoàn Venice Girolamo Minotto & Kỹ sư Phá hầm Mìn Johannes Grant"
        ],
        "troopStrength": "Chỉ vỏn vẹn ~7.000 – 8.000 chiến binh (gồm ~5.000 quân Byzantine và ~2.000 hiệp sĩ/thủy thủ Ý) cùng 26 tàu bảo vệ 22 km tường thành!",
        "casualties": "~4.000 tử trận (Hoàng đế Constantine XI cởi bỏ hoàng bào xông vào trận tiền tuẫn quốc), ~30.000–50.000 cư dân bị bắt",
        "equipmentLosses": "Toàn bộ đế đô nghìn năm thất thủ, dây xích khổng lồ chắn vịnh Sừng Vàng bị vô hiệu hóa"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~90.000 – 108.000 quân hai bên",
      "troopsNumeric": 98000,
      "totalDeathsEstimate": "~20.000 – 35.000 tử trận",
      "deathsNumeric": 25000,
      "civilianToll": "Khoảng 4.000 thường dân thiệt mạng và ~30.000 người bị bắt làm tù binh trong ngày thành vỡ trước khi Mehmed II ra lệnh dừng cướp bóc để lập thủ đô mới",
      "materialAndEconomicCost": "Mehmed II chi ngân khố khổng lồ thuê kỹ sư Hungary Orban đúc siêu đại pháo Basilica dài 8,2 m, đường kính nòng 76 cm, cần 60 con bò và 200 lính kéo",
      "dailyDeathRateEstimate": "~450 – 650 người/ngày trong 53 ngày vây hãm"
    },
    "weaponsAndTactics": [
      "Pháo binh công thành hạng nặng sử dụng thuốc súng lần đầu tiên chứng minh rằng mọi bức tường đá thời Trung cổ (kể cả Tường thành Theodosius đứng vững 1.000 năm) đều đã lỗi thời!",
      "Kỳ tích vận tải đường bộ trên đồi: Đêm 21–22/04/1453, để vượt qua sợi xích sắt khổng lồ chắn ngang cửa vịnh Sừng Vàng, Mehmed II cho lót ván gỗ bôi mỡ bò kéo hơn 70 chiến thuyền vượt qua đồi Galata trên cạn thả thẳng vào lưng phòng tuyến thủy Byzantine!"
    ],
    "causes": "Đế quốc Đông La Mã cuối thế kỷ 15 chỉ còn thoi thóp quanh nội thành Constantinople nằm lọt giữa lãnh thổ châu Âu và châu Á của Đế quốc Ottoman đang lên; vị Sultan 21 tuổi Mehmed II quyết tâm biến \"Táo Đỏ\" Constantinople thành kinh đô của đế chế mình.",
    "phases": [
      {
        "phaseTitle": "Pháo đài cắt cổ họng Rumelihisarı & Bão đạn pháo Orban (06/04 – 20/04/1453)",
        "period": "06/04 – 20/04/1453",
        "description": "Sau khi xây pháo đài Rumelihisarı khóa chặt eo biển Bosphorus, ngày 06/04 đại pháo Ottoman bắt đầu bắn sập từng đoạn tường ngoại thành, dù ban đêm quân dân Giustiniani lại dùng thùng đất gỗ đắp vá lại kiên cường."
      },
      {
        "phaseTitle": "Kéo thuyền vượt đồi vào vịnh Sừng Vàng & Đêm Tổng công kích cuối cùng (22/04 – 29/05/1453)",
        "period": "22/04 – 29/05/1453",
        "description": "70 chiến thuyền Ottoman xuất hiện trong vịnh Sừng Vàng buộc 7.000 quân giữ thành phải căng mỏng ra hai mặt. Rạng sáng 29/05/1453, Mehmed II tung ba đợt tấn công liên tiếp; khi chỉ huy Genoa Giustiniani trọng thương rút khỏi trận địa và cổng nhỏ Kerkoporta bị phát hiện chưa khóa, quân Janissary tràn qua tường thành."
      }
    ],
    "outcome": "Đế quốc Đông La Mã (hậu duệ trực tiếp kéo dài 1.480 năm kể từ Hoàng đế Augustus của Đế quốc La Mã!) chính thức diệt vong; Constantinople trở thành kinh đô Istanbul của Đế quốc Ottoman.",
    "historicalImpact": "Được giới sử học lấy làm cột mốc phân kỳ khép lại Thời kỳ Trung Đại và mở ra Thời kỳ Cận Đại: làn sóng học giả Hy Lạp mang bản thảo cổ chạy sang Ý thúc đẩy Thời Phục Hưng, còn việc Ottoman kiểm soát tuyến thương mại Đông Địa Trung Hải thôi thúc Bồ Đào Nha và Tây Ban Nha tìm đường biển sang Ấn Độ & châu Mỹ!",
    "keyBattles": [
      {
        "name": "Công phá Tường thành Theodosius & Vịnh Sừng Vàng (Constantinople)",
        "date": "06/04 – 29/05/1453",
        "lat": 41.018,
        "lng": 28.924,
        "combatants": "80.000+ quân Ottoman vs 7.000 quân Byzantine & đồng minh Genoa",
        "casualties": "~25.000 tử trận hai phía, Hoàng đế Constantine XI tuẫn quốc",
        "summary": "Tiếng sấm đại bác thuốc súng khép lại 1.000 năm Trung cổ."
      }
    ],
    "mapConfig": {
      "center": [
        41.03,
        28.98
      ],
      "zoom": 10,
      "theaters": [
        {
          "name": "Nội thành bán đảo Constantinople & Vịnh Sừng Vàng",
          "lat": 41.008,
          "lng": 28.96,
          "radiusKm": 7,
          "side": "B",
          "description": "Kinh đô nghìn năm được bảo vệ bởi tường thành Theodosius và dây xích sắt."
        },
        {
          "name": "Vòng vây Bộ - Hải quân Ottoman & Pháo đài Rumelihisarı",
          "lat": 41.084,
          "lng": 29.056,
          "radiusKm": 18,
          "side": "A",
          "description": "Hệ thống siết chặt eo biển Bosphorus từ cả hai bờ Âu - Á."
        }
      ],
      "movements": [
        {
          "label": "Đại quân Mehmed II từ kinh đô Edirne tiến vây tường thành Theodosius",
          "from": [
            41.67,
            26.55
          ],
          "to": [
            41.018,
            28.924
          ],
          "side": "A",
          "year": "04/1453"
        },
        {
          "label": "70 tàu chiến Ottoman được kéo trên ván gỗ vượt đồi Galata xuống vịnh Sừng Vàng",
          "from": [
            41.035,
            28.99
          ],
          "to": [
            41.032,
            28.962
          ],
          "side": "A",
          "year": "22/04/1453"
        }
      ]
    }
  },
  {
    "id": "spanish-conquest-aztec",
    "name": "Tây Ban Nha Chinh Phạt Đế Chế Aztec",
    "englishName": "Spanish Conquest of the Aztec Empire",
    "eraId": "early-modern",
    "scale": "regional",
    "region": "Trung Mỹ (Thung lũng Mexico)",
    "startYear": 1519,
    "endYear": 1521,
    "dateDisplay": "Tháng 2/1519 – 13/08/1521",
    "durationDisplay": "2 năm 6 tháng (Vây hãm Tenochtitlan: 93 ngày)",
    "durationDays": 910,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Đoàn Viễn chinh Tây Ban Nha (Conquistadors) & Liên minh Bản địa Tlaxcala – Texcoco",
        "badge": "Tây Ban Nha & Đồng minh Tlaxcala",
        "commanders": [
          "Hernán Cortés",
          "Pedro de Alvarado",
          "Xicotencatl Già (Thủ lĩnh Tlaxcala)",
          "Ixtlilxochitl II (Texcoco)",
          "Tướng trẻ Gonzalo de Sandoval, Cristóbal de Olid & Thông dịch Chiến lược La Malinche"
        ],
        "troopStrength": "Chỉ ~508 lính Tây Ban Nha ban đầu (bổ sung lên tối đa ~1.300–1.800 lính Tây Ban Nha, ~90 kỵ binh, 18 khẩu pháo nhỏ & 13 chiến thuyền đóng tại hồ), NHƯNG có tới **100.000 – 200.000 chiến binh bản địa Tlaxcala & đồng minh**!",
        "casualties": "~800 – 1.000 lính Tây Ban Nha tử trận (nặng nhất trong \"Đêm Bi Thương\" La Noche Triste 30/06/1520) & >20.000 chiến binh đồng minh Tlaxcala tử trận",
        "equipmentLosses": "Mất phần lớn pháo và vàng cướp được khi tháo chạy khỏi cầu đắp Tenochtitlan đêm 30/06/1520"
      },
      "sideB": {
        "name": "Đế chế Aztec (Liên minh Tam Thành: Tenochtitlan, Texcoco, Tlacopan)",
        "badge": "Đế chế Aztec (Mexica)",
        "commanders": [
          "Hoàng đế Moctezuma II",
          "Hoàng đế Cuitláhuac (qua đời vì bệnh đậu mùa)",
          "Hoàng đế Cuauhtémoc",
          "Vua Texcoco Cacamatzin & Tướng Trẻ Kháng Tây Ban Nha Xicotencatl Trẻ"
        ],
        "troopStrength": "~250.000 – 300.000 chiến binh Báo đốm & Đại bàng Aztec",
        "casualties": "~100.000 – 240.000 quân dân thiệt mạng trực tiếp trong 93 ngày vây hãm kinh đô hồ Tenochtitlan + hàng triệu cư dân tử vong bởi đại dịch đậu mùa (Cocoliztli / Smallpox)",
        "equipmentLosses": "Siêu đô thị hồ nước Tenochtitlan (200.000+ dân, một trong những thành phố lớn nhất thế giới năm 1519) bị san phẳng để xây Thành phố Mexico"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~400.000 – 500.000 chiến binh (99% là chiến binh bản địa Trung Mỹ ở cả hai phe!)",
      "troopsNumeric": 450000,
      "totalDeathsEstimate": "~250.000 người chết vì giao tranh (và ~5 – 8 triệu người chết vì dịch bệnh châu Âu ngay thập niên 1520)",
      "deathsNumeric": 300000,
      "civilianToll": "Thảm khốc: nguồn nước ngọt dẫn vào đảo Tenochtitlan bị cắt đứt kết hợp với virus đậu mùa mà cư dân châu Mỹ hoàn toàn chưa có miễn dịch sinh học",
      "materialAndEconomicCost": "Mở đầu dòng chảy bạc và vàng Tân Thế Giới nuôi dưỡng Đế quốc Tây Ban Nha Habsburg suốt 2 thế kỷ",
      "dailyDeathRateEstimate": "Vây hãm Tenochtitlan (05–08/1521): >2.000 người chết mỗi ngày vì chiến trận, đói khát và đậu mùa"
    },
    "weaponsAndTactics": [
      "Sự chênh lệch công nghệ Sắt – Thuốc súng – Ngựa chiến đối đầu Vũ khí đá vỏ chai sắc bén Macuahuitl (vốn dùng để bắt sống tù binh hiến tế hơn là chém xuyên giáp thép Toledo)",
      "Vũ khí quyết định thực sự: Ngoại giao chia để trị (lợi dụng lòng căm thù của các thành bang Tlaxcala vốn bị Aztec bắt cống nạp người hiến tế), 13 chiến thuyền Brigantine lắp đại bác khống chế mặt hồ Texcoco, và sự tàn phá sinh học vô hình của bệnh Đậu mùa"
    ],
    "causes": "Cuộc thám hiểm săn tìm vàng, đất đai và truyền giáo của các Conquistador Tây Ban Nha từ căn cứ Cuba tiến vào lục địa Trung Mỹ chưa từng tiếp xúc với Cựu Thế Giới.",
    "phases": [
      {
        "phaseTitle": "Đổ bộ Veracruz, Kết minh Tlaxcala & Bắt giữ Moctezuma II (1519 – 06/1520)",
        "period": "02/1519 – 06/1520",
        "description": "Cortés tự đánh đắm tàu tại Veracruz để triệt đường lui, thông qua nữ thông dịch viên La Malinche kết minh với nước cộng hòa Tlaxcala và tiến vào Tenochtitlan bắt Hoàng đế Moctezuma II làm con tin. Vụ thảm sát lễ hội đền lớn của Alvarado châm ngòi cho toàn thành nổi dậy đánh đuổi quân Tây Ban Nha trong \"Đêm Bi Thương\" (30/06/1520)."
      },
      {
        "phaseTitle": "Đại dịch Đậu mùa & 93 ngày vây hãm thủy-bộ Tenochtitlan (Cuối 1520 – 13/08/1521)",
        "period": "10/1520 – 13/08/1521",
        "description": "Trong khi dịch đậu mùa cướp đi Hoàng đế Cuitláhuac và làm tê liệt nửa dân số Tenochtitlan, Cortés đóng sẵn 13 tàu chiến tháo rời khiêng qua núi lắp xuống hồ Texcoco, cắt cầu dẫn nước ngọt và cùng 150.000 quân Tlaxcala đánh sập từng khu phố cho tới khi bắt được Hoàng đế cuối cùng Cuauhtémoc ngày 13/08/1521."
      }
    ],
    "outcome": "Đế chế Aztec sụp đổ hoàn toàn; Tây Ban Nha thiết lập Phó vương quốc Tân Tây Ban Nha (New Spain).",
    "historicalImpact": "Minh chứng kinh điển của giả thuyết \"Súng, Vi trùng và Thép\" (Guns, Germs, and Steel): đánh dấu sự biến đổi nhân khẩu học, ngôn ngữ, tôn giáo (Công giáo hóa Mỹ Latinh) và sinh thái sâu sắc nhất lịch sử châu Mỹ.",
    "keyBattles": [
      {
        "name": "La Noche Triste (\"Đêm Bi Thương\" trên đê hồ Tenochtitlan)",
        "date": "30/06/1520",
        "lat": 19.436,
        "lng": -99.146,
        "combatants": "1.300 quân Tây Ban Nha & 6.000 quân Tlaxcala vs Hàng vạn chiến binh Aztec trên xuồng",
        "casualties": "~600–800 lính Tây Ban Nha & >4.000 quân Tlaxcala tử trận",
        "summary": "Thất bại nặng nề nhất của Conquistador Tây Ban Nha tại Tân Thế Giới."
      },
      {
        "name": "Trận Otumba",
        "date": "07/07/1520",
        "lat": 19.7,
        "lng": -98.756,
        "combatants": "~500 tàn quân Tây Ban Nha (20 kỵ binh) vs >20.000 quân truy kích Aztec",
        "casualties": "Cortés dùng kỵ binh lao thẳng đâm chết tổng tư lệnh Matlatzincatzin giành cờ lệnh làm quân Aztec tan vỡ",
        "summary": "Đòn kỵ binh giải cứu sự sống còn của đoàn viễn chinh Cortés."
      },
      {
        "name": "Cuộc vây hãm Kinh đô đảo Tenochtitlan",
        "date": "26/05 – 13/08/1521",
        "lat": 19.4326,
        "lng": -99.1332,
        "combatants": "~1.000 Tây Ban Nha + 150.000 đồng minh bản địa + 13 tàu pháo vs ~250.000 quân dân Aztec",
        "casualties": ">100.000–200.000 người Aztec thiệt mạng",
        "summary": "Sự sụp đổ của kinh đô rực rỡ nhất nền văn minh Trung Mỹ cổ đại."
      }
    ],
    "mapConfig": {
      "center": [
        19.35,
        -97.8
      ],
      "zoom": 7,
      "theaters": [
        {
          "name": "Cảng đổ bộ Veracruz & Lãnh địa Đồng minh Tlaxcala",
          "lat": 19.31,
          "lng": -98.24,
          "radiusKm": 65,
          "side": "A",
          "description": "Bàn đạp chính trị và nguồn nhân lực 150.000 chiến binh liên minh chống Aztec."
        },
        {
          "name": "Hồ Texcoco & Kinh đô Đảo Tenochtitlan",
          "lat": 19.4326,
          "lng": -99.1332,
          "radiusKm": 45,
          "side": "B",
          "description": "Trái tim Đế chế Aztec nối với đất liền qua 3 con đê lớn."
        }
      ],
      "movements": [
        {
          "label": "1519: Cortés đổ bộ Veracruz, vượt núi kết minh Tlaxcala tiến vào Tenochtitlan",
          "from": [
            19.2,
            -96.13
          ],
          "to": [
            19.4326,
            -99.1332
          ],
          "side": "A",
          "year": "1519"
        },
        {
          "label": "07/1520: Tháo chạy qua Otumba về Tlaxcala đóng tàu chiến rồi quay lại vây Tenochtitlan",
          "from": [
            19.31,
            -98.24
          ],
          "to": [
            19.4326,
            -99.1332
          ],
          "side": "A",
          "year": "1521"
        }
      ]
    }
  },
  {
    "id": "thirty-years-war",
    "name": "Chiến Tranh Ba Mươi Năm Tại Châu Âu",
    "englishName": "Thirty Years' War",
    "eraId": "early-modern",
    "scale": "major",
    "region": "Trung Âu (Chủ yếu là Đế quốc La Mã Thần thánh / Nước Đức ngày nay)",
    "startYear": 1618,
    "endYear": 1648,
    "dateDisplay": "23/05/1618 – 24/10/1648",
    "durationDisplay": "30 năm 5 tháng",
    "durationDays": 11112,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Liên minh Chống Habsburg: Các vương hầu Tin Lành Đức, Bohemia, Đan Mạch, Thụy Điển, Cộng hòa Hà Lan & Vương quốc Pháp (Công giáo nhưng chống Habsburg!)",
        "badge": "Liên minh Tin Lành – Pháp – Thụy Điển",
        "commanders": [
          "Vua Gustavus Adolphus (Thụy Điển - \"Sư tử phương Bắc\")",
          "Hồng y Richelieu (Pháp)",
          "Thân vương Louis de Condé (Pháp)",
          "Thống chế Turenne (Pháp)",
          "Lennart Torstensson",
          "Thủ tướng Chiến lược Thụy Điển Axel Oxenstierna, Thống chế Johan Banér & Carl Gustaf Wrangel",
          "Vua Đan Mạch Christian IV, Thân vương Hà Lan Frederick Henry Xứ Orange & Hồng y Mazarin"
        ],
        "troopStrength": "Huy động luân phiên >1.000.000 quân qua 4 giai đoạn (Thụy Điển lúc cao điểm duy trì ~150.000 quân; Pháp huy động >150.000–200.000 quân)",
        "casualties": "~600.000+ binh sĩ tử trận vì chiến đấu và dịch sốt phát ban trại lính",
        "equipmentLosses": "Vua Thụy Điển Gustavus Adolphus tử trận ngay giữa chiến thắng Lützen (1632)"
      },
      "sideB": {
        "name": "Liên minh Hoàng gia Habsburg: Đế quốc La Mã Thần thánh, Liên đoàn Công giáo Đức & Đế quốc Tây Ban Nha",
        "badge": "Liên minh Đế quốc Habsburg",
        "commanders": [
          "Albrecht von Wallenstein",
          "Bá tước Tilly",
          "Hoàng đế Ferdinand II",
          "Hoàng đế Ferdinand III",
          "Hồng y - Hoàng tử Ferdinand (Tây Ban Nha)",
          "Tuyển hầu Bavaria Maximilian I & Kỵ tướng Gottfried Heinrich Graf zu Pappenheim",
          "Danh tướng Tây Ban Nha Ambrogio Spinola, Thống chế Áo Ottavio Piccolomini & Raimondo Montecuccoli"
        ],
        "troopStrength": "Huy động luân phiên >1.000.000 quân (riêng đạo quân đánh thuê của Wallenstein từng lên tới >100.000 người; Tây Ban Nha ~300.000 quân toàn đế quốc)",
        "casualties": "~650.000+ binh sĩ tử trận và thiệt mạng vì dịch bệnh",
        "equipmentLosses": "Đội hình Tercio bất khả chiến bại 100 năm của Tây Ban Nha bị phá vỡ tại Rocroi (1643)"
      }
    },
    "stats": {
      "totalTroopsMobilized": ">2.200.000 lượt binh sĩ châu Âu",
      "troopsNumeric": 2200000,
      "totalDeathsEstimate": "7.500.000 – 8.000.000 người (quân nhân và thường dân)",
      "deathsNumeric": 8000000,
      "civilianToll": "Thảm họa nhân khẩu lớn nhất lịch sử nước Đức tỷ lệ theo dân số: các vùng Brandenburg, Pomerania, Württemberg mất **40% – 60% dân số** do lính đánh thuê cướp bóc (\"chiến tranh tự nuôi chiến tranh\"), nạn đói và dịch hạch!",
      "materialAndEconomicCost": "Hơn 2.000 lâu đài, 18.000 làng mạc và 1.500 thị trấn tại Trung Âu bị xóa sổ hoàn toàn",
      "dailyDeathRateEstimate": "~720 người chết mỗi ngày liên tục suốt 30 năm ròng rã"
    },
    "weaponsAndTactics": [
      "Cách mạng quân sự của Vua Thụy Điển Gustavus Adolphus: cải tiến đội hình tuyến tính mỏng cơ động gồm súng hỏa mai nhẹ bắn đồng loạt (salvo fire), pháo dã chiến cơ động đi sát bộ binh và kỵ binh xung kích bằng gươm, đánh bại các khối vuông Tercio nặng nề (Pike and Shot)"
    ],
    "causes": "Khởi phát từ xung đột tôn giáo gay gắt giữa Tin Lành và Công giáo trong lòng Đế quốc La Mã Thần thánh (\"Sự kiện ném qua cửa sổ Praha\" 23/05/1618), sau đó chuyển hóa thành cuộc đại chiến địa chính trị toàn châu Âu giữa Vương triều Bourbon (Pháp) và Vương triều Habsburg (Áo - Tây Ban Nha).",
    "phases": [
      {
        "phaseTitle": "Giai đoạn Bohemia & Đan Mạch (1618 – 1629): Habsburg áp đảo",
        "period": "1618 – 1629",
        "description": "Tướng Tilly và Wallenstein của Hoàng đế Ferdinand II đánh bại cuộc nổi dậy Bohemia ở Núi Trắng (1620) và đánh bại Vua Đan Mạch Christian IV, đẩy phe Tin Lành tới bờ vực sụp đổ."
      },
      {
        "phaseTitle": "Giai đoạn Thụy Điển (1630 – 1635): Cơn lốc phương Bắc của Gustavus Adolphus",
        "period": "1630 – 1635",
        "description": "Vua Thụy Điển Gustavus Adolphus đổ bộ Bắc Đức, đại thắng Tilly tại Breitenfeld (1631) làm đảo ngược toàn cục diện. Dù ông tử trận tại Lützen (1632) và Thụy Điển thua ở Nördlingen (1634), cán cân quyền lực đã thay đổi."
      },
      {
        "phaseTitle": "Giai đoạn Pháp – Thụy Điển & Hòa ước Westphalia (1635 – 1648)",
        "period": "1635 – 1648",
        "description": "Hồng y Công giáo Richelieu đưa nước Pháp trực tiếp tham chiến bên cạnh phe Tin Lành để bẻ gãy bá quyền Habsburg (chứng minh lợi ích quốc gia đã vượt lên trên ý thức hệ tôn giáo!). Chiến thắng Rocroi (1643) và Jankau (1645) buộc các bên ký Hòa ước Westphalia ngày 24/10/1648."
      }
    ],
    "outcome": "Ký kết Hòa ước Westphalia (1648): công nhận bình đẳng 3 hệ phái Công giáo, Luther và Calvin; Hà Lan và Thụy Sĩ độc lập chính thức; Pháp và Thụy Điển trỗi dậy trong khi bá quyền Tây Ban Nha và Hoàng đế Habsburg suy yếu.",
    "historicalImpact": "Khai sinh \"Trật tự Quốc tế Westphalia\" — nền tảng của Luật pháp Quốc tế và Quan hệ Quốc tế hiện đại dựa trên nguyên tắc **Chủ quyền Quốc gia bình đẳng** và không can thiệp vào công việc nội bộ tôn giáo của quốc gia khác.",
    "keyBattles": [
      {
        "name": "Trận Breitenfeld (Gần Leipzig, Đức)",
        "date": "17/09/1631",
        "lat": 51.39,
        "lng": 12.37,
        "combatants": "42.000 quân Thụy Điển - Sachsen vs 35.000 quân Đế quốc (Tilly)",
        "casualties": "3.550 Đồng minh vs 7.600 tử trận & 12.000 bị bắt phía Đế quốc",
        "summary": "Khai sinh nghệ thuật tác chiến hiệp đồng hỏa lực tuyến tính cận đại."
      },
      {
        "name": "Trận Lützen",
        "date": "16/11/1632",
        "lat": 51.258,
        "lng": 12.142,
        "combatants": "19.000 quân Thụy Điển vs 22.000 quân Wallenstein",
        "casualties": "~12.000 thương vong hai bên; Vua Gustavus Adolphus tử trận nhưng quân Thụy Điển giữ được chiến trường",
        "summary": "Một trong những trận đánh sương mù khốc liệt nhất thế kỷ 17."
      },
      {
        "name": "Trận Rocroi (Đông Bắc Pháp)",
        "date": "19/05/1643",
        "lat": 49.925,
        "lng": 4.521,
        "combatants": "23.000 quân Pháp (Hoàng thân Condé 21 tuổi) vs 27.000 quân Tây Ban Nha",
        "casualties": "4.000 Pháp vs 7.000 tử trận & 8.000 bị bắt phía Tây Ban Nha",
        "summary": "Đặt dấu chấm hết cho hơn một thế kỷ bất bại của bộ binh Tercio Tây Ban Nha."
      }
    ],
    "mapConfig": {
      "center": [
        50.8,
        11.5
      ],
      "zoom": 5,
      "theaters": [
        {
          "name": "Chiến trường Trung tâm: Nước Đức & Bohemia (Praha – Leipzig – Magdeburg)",
          "lat": 51,
          "lng": 12.5,
          "radiusKm": 320,
          "side": "contested",
          "description": "Vùng đất chịu sự tàn phá khủng khiếp mất tới 1/3 dân số."
        },
        {
          "name": "Trục Habsburg Áo – Tây Ban Nha (Viên & Madrid/Brussels)",
          "lat": 48.2,
          "lng": 16.37,
          "radiusKm": 200,
          "side": "B",
          "description": "Trung tâm điều hành của Hoàng triều Habsburg."
        },
        {
          "name": "Hậu phương Pháp & Bàn đạp Baltic của Thụy Điển",
          "lat": 48.85,
          "lng": 2.35,
          "radiusKm": 220,
          "side": "A",
          "description": "Hai cường quốc quyết định thắng lợi giai đoạn 1630–1648."
        }
      ],
      "movements": [
        {
          "label": "1630–1632: Gustavus Adolphus vượt biển Baltic đổ bộ Pomerania tiến sâu xuống Munich",
          "from": [
            54.3,
            13.09
          ],
          "to": [
            51.39,
            12.37
          ],
          "side": "A",
          "year": "1630–1632"
        },
        {
          "label": "1635–1648: Quân Pháp vượt biên giới đánh Rocroi và tiến sâu vào Bavaria",
          "from": [
            48.85,
            2.35
          ],
          "to": [
            49.925,
            4.521
          ],
          "side": "A",
          "year": "1643–1648"
        }
      ]
    }
  },
  {
    "id": "tay-son-qing-war",
    "name": "Chiến Tranh Tây Sơn – Thanh (Chiến Dịch Ngọc Hồi – Đống Đa)",
    "englishName": "Battle of Ngọc Hồi – Đống Đa (Tây Sơn–Qing War)",
    "eraId": "early-modern",
    "scale": "regional",
    "region": "Đông Nam Á (Đồng bằng Bắc Bộ Việt Nam)",
    "startYear": 1788,
    "endYear": 1789,
    "dateDisplay": "11/1788 – 30/01/1789 (Cao điểm 5 ngày Tết Kỷ Dậu: 25 – 30/01/1789)",
    "durationDisplay": "Chiến dịch phản công quyết định chỉ trong 5 ngày đêm!",
    "durationDays": 5,
    "status": "concluded",
    "belligerents": {
      "sideA": {
        "name": "Quốc gia Đại Việt (Phong trào & Triều đại Tây Sơn)",
        "badge": "Đại Việt (Quang Trung)",
        "commanders": [
          "Hoàng đế Quang Trung (Nguyễn Huệ)",
          "Đô đốc Tuyết",
          "Đô đốc Bảo",
          "Đô đốc Long",
          "Đô đốc Lộc",
          "Ngô Văn Sở",
          "Ngô Thì Nhậm",
          "Đại Tư mã Phan Văn Lân & Đô đốc Đặng Tiến Đông (Người Đột kích Đồn Khương Thượng – Đống Đa)",
          "Hộ giá Nguyễn Văn Diễm, Đô đốc Nguyễn Văn Hòa & Trấn thủ Tam Điệp Lê Văn Nhận"
        ],
        "troopStrength": "~100.000 tinh binh (5 đạo quân thủy - bộ), >100–200 voi chiến gắn đại bác trên lưng & hạm đội thuyền chiến vượt biển ra Nghệ An – Ninh Bình",
        "casualties": "Ước tính ~5.000 – 8.000 thương vong (chủ yếu ở mặt trận công kiên đồn Ngọc Hồi dưới hỏa lực đại bác Thanh)",
        "equipmentLosses": "Rất thấp nhờ tốc độ hành quân thần tốc và yếu tố bất ngờ đêm Tết Nguyên Đán"
      },
      "sideB": {
        "name": "Đại Thanh (Thời Càn Long) & Quân tàn dư Lê Chiêu Thống",
        "badge": "Nhà Thanh (Tôn Sĩ Nghị)",
        "commanders": [
          "Tổng đốc Lưỡng Quảng Tôn Sĩ Nghị",
          "Đề đốc Hứa Thế Hanh (tử trận)",
          "Tổng binh Trương Triều Long (tử trận)",
          "Thái thú Sầm Nghi Đống (tự sát tại Đống Đa)",
          "Hoàng đế Thanh Cao Tông Càn Long & Tân Tổng đốc Lưỡng Quảng Phúc Khang An",
          "Đề đốc Vân Nam Ô Đại Kinh, Tổng binh Thượng Duy Thăng – Lý Hóa Long & Vua Lê Chiêu Thống"
        ],
        "troopStrength": "Sử liệu Việt Nam ghi 290.000 quân chính quy & dân phu vận lương (4 đạo quân Lưỡng Quảng, Vân - Quý + ~20.000 quân cần vương Lê Chiêu Thống)",
        "casualties": "Tan rã hoàn toàn: hàng vạn quân Thanh tử trận tại Hà Hồi, Ngọc Hồi, Đống Đa và chết đuối khi cầu phao sông Hồng đứt sập; chỉ một bộ phận nhỏ chạy thoát về ải Nam Quan",
        "equipmentLosses": "Mất toàn bộ ấn tín Tổng đốc của Tôn Sĩ Nghị, kho lương thảo, pháo binh và toàn bộ hệ thống đồn lũy quanh Thăng Long"
      }
    },
    "stats": {
      "totalTroopsMobilized": "~390.000 – 400.000 quân nhân và dân phu hai bên",
      "troopsNumeric": 390000,
      "totalDeathsEstimate": "~35.000 – 60.000 người trong 5 ngày Tết Kỷ Dậu",
      "deathsNumeric": 45000,
      "civilianToll": "Thấp nhờ chiến trận diễn ra gọn tại chuỗi đồn ngoại vi và kết thúc chớp nhoáng trong 5 ngày",
      "materialAndEconomicCost": "Năm 1790, Hoàng đế Càn Long nhà Thanh phải nhanh chóng công nhận Quang Trung là Quốc vương hợp pháp để tránh một cuộc chiến tranh biên giới hao tiền tốn của",
      "dailyDeathRateEstimate": "~8.000 – 10.000 người/ngày trong 5 ngày đêm bão táp Tết Kỷ Dậu"
    },
    "weaponsAndTactics": [
      "Kỷ lục hành quân cưỡng bức thần tốc bậc nhất thế giới: Quân Tây Sơn chia tốp 3 người khiêng võng thay phiên nhau vừa đi vừa ngủ/nấu ăn, hành quân từ Phú Xuân (Huế) ra Tam Điệp – Thăng Long hơn 600 km vượt trước kế hoạch dự báo của tình báo Thanh hàng tuần lễ!",
      "Chiến thuật chống hỏa lực công thành Ngọc Hồi: Đội tượng binh hơn 100 voi chiến mở đường, tiếp theo là 600 cảm tử quân ghép 20 tấm ván gỗ quấn rơm ướt làm lá chắn di động tiến sát chân lũy dùng hỏa hổ (ống phun lửa nhựa thông - lưu huỳnh) và đoản đao đánh cận chiến"
    ],
    "causes": "Vua cuối nhà Hậu Lê là Lê Chiêu Thống cầu viện nhà Thanh đưa đại quân sang chiếm đóng Thăng Long tháng 11/1788 với cớ \"phù Lê\" nhằm đặt ách đô hộ lên Đại Việt.",
    "phases": [
      {
        "phaseTitle": "Rút lui chiến lược về Tam Điệp & Lễ lên ngôi Hoàng đế tại núi Bân (11 – 12/1788)",
        "period": "11 – 12/1788",
        "description": "Ngô Thì Nhậm và Ngô Văn Sở chủ động rút quân nguyên vẹn về phòng tuyến Tam Điệp – Biện Sơn để quân Tôn Sĩ Nghị kiêu ngạo vào Thăng Long nghỉ Tết. Ngày 22/12/1788, Nguyễn Huệ lên ngôi Hoàng đế Quang Trung tại Huế và lập tức xuất binh Bắc tiến."
      },
      {
        "phaseTitle": "Năm ngày đêm sấm sét từ Đêm 30 đến Trưa Mùng 5 Tết Kỷ Dậu (25 – 30/01/1789)",
        "period": "25 – 30/01/1789",
        "description": "Đêm 30 Tết vượt sông Gián Khẩu; đêm Mùng 3 Tết vây bắt gọn đồn Hà Hồi mà không tốn một mũi tên; mờ sáng Mùng 5 Tết (30/01/1789) Quang Trung cưỡi voi đốc chiến san phẳng pháo đài then chốt Ngọc Hồi, cùng lúc Đô đốc Long đánh úp đồn Khương Thượng (Đống Đa) khiến Sầm Nghi Đống thắt cổ tự tử. Tôn Sĩ Nghị không kịp đóng yên ngựa tháo chạy qua cầu phao sông Hồng; trưa Mùng 5 Tết chiếc áo bào sạm đen khói súng của Quang Trung tiến vào Thăng Long đúng như lời hẹn!"
      }
    ],
    "outcome": "Chiến thắng hoàn toàn của Đại Việt; đập tan vĩnh viễn mưu đồ can thiệp quân sự của Đế quốc Đại Thanh vào Việt Nam.",
    "historicalImpact": "Đỉnh cao rực rỡ của nghệ thuật chiến dịch cơ động tiến công thần tốc và sử dụng hỏa khí (hỏa hổ, pháo voi) tại Đông Nam Á thời Cận đại, bảo vệ vững chắc độc lập dân tộc ngay cùng năm nổ ra Cách mạng Pháp 1789.",
    "keyBattles": [
      {
        "name": "Đồn Hà Hồi (Thường Tín, Hà Nội)",
        "date": "Đêm Mùng 3 Tết Kỷ Dậu (28/01/1789)",
        "lat": 20.848,
        "lng": 105.875,
        "combatants": "Đại quân chủ lực Quang Trung vs Đồn tiền tiêu quân Thanh",
        "casualties": "Toàn bộ quân Thanh trong đồn hạ vũ khí đầu hàng không kịp báo động về Thăng Long",
        "summary": "Đòn nghi binh bắc loa vây kín trong đêm thu gọn kho quân lương tiền tiêu."
      },
      {
        "name": "Trận Công kiên Đồn Ngọc Hồi (Thanh Trì, Hà Nội)",
        "date": "Rạng sáng Mùng 5 Tết (30/01/1789)",
        "lat": 20.916,
        "lng": 105.854,
        "combatants": "Đạo quân chủ lực Quang Trung & 100+ voi chiến vs 30.000 tinh binh Thanh (Hứa Thế Hanh)",
        "casualties": "Đồn lũy kiên cố nhất phía Nam Thăng Long bị san phẳng, Hứa Thế Hanh tử trận ở Đầm Mực",
        "summary": "Trận đánh then chốt đập gãy xương sống phòng tuyến quân Thanh."
      },
      {
        "name": "Trận Đống Đa – Khương Thượng (Nội thành Hà Nội)",
        "date": "Rạng sáng Mùng 5 Tết (30/01/1789)",
        "lat": 21.012,
        "lng": 105.824,
        "combatants": "Đạo quân Đô đốc Long (Đặng Tiến Đông) vs Quân Điền - Châu (Sầm Nghi Đống)",
        "casualties": "Hàng nghìn quân Thanh tử trận, Sầm Nghi Đống tự vẫn, mở toang cửa ngõ Tây Nam vào phủ Tôn Sĩ Nghị",
        "summary": "Đòn vu hồi bất ngờ làm đại bản doanh Tôn Sĩ Nghị ở Thăng Long sụp đổ ngay lập tức."
      }
    ],
    "mapConfig": {
      "center": [
        20.1,
        106
      ],
      "zoom": 6,
      "theaters": [
        {
          "name": "Phòng tuyến bàn đạp Tam Điệp – Biện Sơn (Ninh Bình – Thanh Hóa)",
          "lat": 20.15,
          "lng": 105.92,
          "radiusKm": 45,
          "side": "A",
          "description": "Nơi hội quân và khao quân ăn Tết sớm trước đêm xuất kích 30 Tết."
        },
        {
          "name": "Hệ thống Đồn lũy Quân Thanh quanh Kinh thành Thăng Long",
          "lat": 21.01,
          "lng": 105.84,
          "radiusKm": 40,
          "side": "B",
          "description": "Chuỗi đồn Gián Khẩu – Hà Hồi – Ngọc Hồi – Khương Thượng bảo vệ Thăng Long."
        }
      ],
      "movements": [
        {
          "label": "12/1788–01/1789: Quang Trung hành quân thần tốc từ Phú Xuân (Huế) qua Nghệ An ra Tam Điệp",
          "from": [
            16.46,
            107.59
          ],
          "to": [
            20.15,
            105.92
          ],
          "side": "A",
          "year": "01/1789"
        },
        {
          "label": "30 Tết – Mùng 5 Tết: Đột kích thẳng qua Hà Hồi, Ngọc Hồi, Đống Đa giải phóng Thăng Long",
          "from": [
            20.15,
            105.92
          ],
          "to": [
            21.028,
            105.854
          ],
          "side": "A",
          "year": "25–30/01/1789"
        },
        {
          "label": "Tàn quân Tôn Sĩ Nghị tháo chạy hỗn loạn từ Thăng Long qua ải Nam Quan về Quảng Tây",
          "from": [
            21.028,
            105.854
          ],
          "to": [
            21.97,
            106.71
          ],
          "side": "B",
          "year": "30/01/1789"
        }
      ]
    }
  }
];

import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  CountryStageCategory,
  PeriodRulerRecord,
  WORLD_COUNTRIES_HISTORY,
} from './worldCountriesHistory';
import {
  GenealogyNodeRecord,
  GenealogyRegionCategory,
  ROYAL_GENEALOGIES,
  RoyalGenealogyTree,
  SuccessionMode,
} from './royalGenealogies';
import {
  SUPPLEMENTAL_WORLD_DYNASTIES,
  SupplementalMonarchEntry,
} from './worldDynastiesSupplement';
import { CHINA_INDIVIDUAL_HOUSES_SPECS } from './chinaSplitDynasties';
import { MONGOL_EMPIRE_AND_FOUR_KHANATES_SPECS } from './mongolKhanatesAndModernSpecs';
import { buildModernLeadershipTreesForCountry } from './modernLeadershipEngine';
import {
  DYNASTY_CHRONOLOGY_ORDER_OVERRIDES,
  normalizeDynastyPeriodString,
  resolveSpecificDynastyOverview,
} from './dynastyHistoricalOverviews';
import {
  MONARCH_META_BY_ISO_NAME,
  MONARCH_META_BY_NODE_KEY,
  MonarchBloodlinePortraitMeta,
} from './monarchBloodlinesAndPortraits';
import { ALL_WARS } from './wars';
import { normalizeSearchVi, parsePeriodRangeVi } from '../utils/yearParser';

function parseHistoricalYear(str: string): number {
  const rng = parsePeriodRangeVi(str);
  return rng ? rng[0] : 0;
}

function parseDynastyEndYear(periodStr: string, fallbackStart: number): number {
  if (/đương vị|đương nhiệm|12\/2026/i.test(periodStr)) return 2026;
  const rng = parsePeriodRangeVi(periodStr);
  return rng ? rng[1] : fallbackStart;
}

function compareCountryDynastyOrder(
  a: RoyalGenealogyTree,
  b: RoyalGenealogyTree
): number {
  const startDiff = (a.chronologyOrder ?? 0) - (b.chronologyOrder ?? 0);
  if (startDiff !== 0) return startDiff;
  const endA = parseDynastyEndYear(a.periodDisplay, a.chronologyOrder ?? 0);
  const endB = parseDynastyEndYear(b.periodDisplay, b.chronologyOrder ?? 0);
  return endA - endB;
}

const ACCENT_PALETTE = [
  '#f59e0b',
  '#ef4444',
  '#10b981',
  '#3b82f6',
  '#a855f7',
  '#ec4899',
  '#06b6d4',
  '#f97316',
  '#14b8a6',
  '#eab308',
];

function pickAccentHex(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return ACCENT_PALETTE[hash % ACCENT_PALETTE.length];
}

export function mapCountryToGenealogyRegion(
  c: Pick<CountryHistoryRecord, 'id' | 'continentId'>
): GenealogyRegionCategory {
  if (c.id === 'VNM') return 'vietnam';
  if (c.continentId === 'europe') return 'europe';
  if (c.continentId === 'africa') return 'africa';
  if (
    c.continentId === 'americas-north-central' ||
    c.continentId === 'americas-south'
  ) {
    return 'americas';
  }
  if (c.continentId === 'oceania-polar') return 'oceania';
  return 'asia';
}

const EXCLUDED_REPUBLIC_OR_COLONIAL_TITLE_RE =
  /(tổng thống|thủ tướng|tổng bí thư|chủ tịch nước|chủ tịch hội đồng|chủ tịch quốc hội|chủ tịch chính phủ|chủ tịch ủy ban|ủy viên hội đồng liên bang|thống đốc thuộc địa|thống đốc đầu tiên|toàn quyền|cao ủy|phó vương tây ban nha|tư lệnh quân quản|cố vấn nhà nước|lãnh tụ công đoàn|lãnh tụ cách mạng|lãnh tụ độc lập|tổng trấn cộng hòa|tổng trấn \(doge\)|đại nghị trưởng|bảo hộ công|cộng hòa la mã|đệ tam cộng hòa|cộng hòa weimar|đệ tam đế chế|quân phiệt|thống soái bạch vệ|lãnh tụ tối cao cộng hòa)/i;

const EXPLICIT_ROYAL_NAME_PREFIX_RE =
  /(^|\s)(hoàng đế|quốc vương|nữ hoàng|nữ vương|sa hoàng|sultan|sultana|shah|thiên hoàng|vua|pharaoh|khalip|caliph|emir|tiểu vương|đại công tước|thân vương|công tước|vương công|đại vương|maharaja|raja|rajah|chhatrapati|sapa inca|hueyi tlatoani|mansa|mai\b|oba\b|kabaka|mwami|negus|asantehene|litunga|kgosi|yang di-pertuan agong|chúa trịnh|chúa nguyễn|shogun|chinh di đại tướng quân|hùng vương|giáo hoàng)/i;

const ROYAL_ROLE_RE =
  /(hoàng đế|quốc vương|nữ hoàng|nữ vương|thiên hoàng|thiên tử|pharaoh|sa hoàng|sultan|sultana|khalip|caliph|emir|tiểu vương|shah|đại hãn|khả hãn|hãn\b|thiền vu|thân vương|đại công tước|công tước|bá tước|phiên hầu|tuyển hầu|hùng vương|quân chủ|quốc chủ|sapa inca|hueyi tlatoani|tlatoani|maharaja|raja|rajah|chhatrapati|nizam|nawab|negus|kabaka|oba\b|mansa|askia|mwami|asantehene|litunga|kgosi|chinh di đại tướng quân|shogun|mạc phủ|daimyo|đại lãnh chúa|chúa trịnh|chúa nguyễn|vương triều|vương tộc|hoàng tộc|nhà normandy|nhà plantagenet|nhà lancaster|nhà york|nhà tudor|nhà stuart|nhà hanover|nhà windsor|nhà babenberg|nhà habsburg|yang di-pertuan agong|imam|wali|khedive|giáo hoàng|sứ quân|tiết độ sứ tự chủ|bá chủ|quốc quân|thiên vương)/i;

/**
 * Kiểm tra chặt chẽ một nhân vật trong CountryHistoryRecord có phải là Quân chủ / Vương công / Triều đại thế tập hay không
 * (Loại bỏ hoàn toàn Tổng thống, Thủ tướng, Toàn quyền thuộc địa, Lãnh đạo đảng phái hiện đại).
 */
export function isStrictlyDynasticMonarch(
  r: PeriodRulerRecord,
  groupName: string,
  stage: CountryStageCategory
): boolean {
  const title = (r.title || '').trim();
  const name = (r.name || '').trim();
  const comb = `${title} ${name}`;

  // Exclude Chinese Republican Warlord Era, French First/Third Republic & non-dynastic tourism/autonomy blocks
  if (
    /(quân phiệt hỗn chiến dân quốc|du lịch nghỉ dưỡng cao cấp|quốc gia tự trị dưới lãnh tụ betico croes|các cộng hòa hàng hải \(venice, genoa\))/i.test(
      groupName
    )
  ) {
    return false;
  }

  // Vietnam Autonomous Khúc & Dương Governors (905–937)
  if (/họ khúc & họ dương/i.test(groupName) && /tiết độ sứ/i.test(title)) {
    return true;
  }

  // Exclude non-person descriptive entries or generic collective nouns without an individual monarch
  if (
    /^(toàn quyền|thống đốc|thời đại sử thi|các tù trưởng|gia tộc bảo trợ)/i.test(
      name
    )
  ) {
    return false;
  }

  // Exclude Oliver & Richard Cromwell from Stuart royal bloodline
  if (/cromwell/i.test(name)) return false;

  if (EXCLUDED_REPUBLIC_OR_COLONIAL_TITLE_RE.test(title)) {
    return false;
  }

  // Generic modern/early-modern leader placeholders: only accept if name explicitly carries a royal title
  if (
    /(nhà cầm quyền cận đại|người đứng đầu nhà nước hiện đại|lãnh đạo cộng hòa|nguyên thủ giai đoạn)/i.test(
      title
    )
  ) {
    return (
      EXPLICIT_ROYAL_NAME_PREFIX_RE.test(name) &&
      !/(thống đốc|toàn quyền|tổng thống|thủ tướng|thống chế cộng hòa|linh mục|tướng )/i.test(
        name
      )
    );
  }

  // Generic pre-modern placeholders
  if (
    /(thủ lĩnh & nhân vật lịch sử|nhà lãnh đạo & nhân vật lịch sử|quân vương \/ thủ lĩnh lịch sử|nguyên thủ \/ nhà lãnh đạo)/i.test(
      title
    )
  ) {
    if (
      stage === 'modern-20c' ||
      stage === 'contemporary-2026'
    ) {
      return EXPLICIT_ROYAL_NAME_PREFIX_RE.test(name);
    }
    return (
      EXPLICIT_ROYAL_NAME_PREFIX_RE.test(name) ||
      /(vương|đế|công|hầu|bá|chúa|khan|hãn)/i.test(name)
    );
  }

  if (/quốc vương \/ quân chủ lịch sử/i.test(title)) {
    return !/(thống đốc|toàn quyền|tổng thống|thủ tướng)/i.test(name);
  }

  if (
    ROYAL_ROLE_RE.test(comb) ||
    /(^|\s)(vua|vương|đế)(\s|$)/i.test(title)
  ) {
    // Double-check name doesn't start with Prime Minister / President
    if (/^(thủ tướng|tổng thống|toàn quyền|thống đốc|thống chế cộng hòa)\b/i.test(name)) {
      return false;
    }
    return true;
  }

  // Special case: German Holy Roman Empire numeric period titles ("1024–1125", "1138–1254") or British "3 Vua", Roman "7 Vua"
  if (
    /^(1024–1125|1138–1254|3 vua|7 vua|haryanka|magadha tiền maurya|samanid|seljuk|al-andalus|cổ joseon|cao câu ly|bách tế|tân la)/i.test(
      title
    )
  ) {
    return true;
  }

  // Vietnam/China dynastic stage groups where every entry is a ruler of that dynasty
  if (
    (stage === 'feudal-dynasties' || stage === 'prehistory-ancient') &&
    !/(cộng hòa|bộ tộc|bộ lạc|bản địa|thổ dân)/i.test(groupName) &&
    /(nhà |vương triều|hoàng triều|vương quốc|đế chế|đế quốc|họ hồng bàng|12 sứ quân|chúa trịnh|chúa nguyễn|mạc phủ)/i.test(
      groupName
    )
  ) {
    return !EXCLUDED_REPUBLIC_OR_COLONIAL_TITLE_RE.test(comb);
  }

  return false;
}

/**
 * Chuẩn hóa tên Vương tộc / Hoàng tộc khi tách từ hậu tố "• Vương tộc ..."
 */
function normalizeRoyalHouseTag(rawHouse: string, countryName: string): {
  houseKey: string;
  displayTitle: string;
  shortTitle: string;
} {
  let h = rawHouse
    .replace(/^vương tộc\s+/i, '')
    .replace(/^hoàng tộc\s+/i, '')
    .replace(/^vương triều\s+/i, '')
    .replace(/^triều đại\s+/i, '')
    .replace(/\s+dynasty$/i, '')
    .replace(/\s+of\s+brunei$/i, '')
    .replace(/\s*\((denmark|norway|romania|thụy điển)\)\s*/gi, '')
    .trim();

  if (/sachsen-coburg|saxe-coburg/i.test(h)) {
    h = 'Saxe-Coburg và Gotha';
  } else if (/schleswig-holstein-sonderburg-glücksburg|glücksburg/i.test(h)) {
    h = 'Glücksburg';
  } else if (/nahyan/i.test(h)) {
    h = 'Al Nahyan';
  } else if (/maktoum/i.test(h)) {
    h = 'Al Maktoum';
  } else if (/sabah/i.test(h)) {
    h = 'Al Sabah';
  } else if (/khalifa/i.test(h)) {
    h = 'Al Khalifa';
  } else if (/thani/i.test(h)) {
    h = 'Al Thani';
  } else if (/al bu said/i.test(h)) {
    h = 'Al Bu Said';
  } else if (/moshoeshoe|seeiso/i.test(h)) {
    h = 'Moshoeshoe – Seeiso';
  } else if (/bjelbo|bjälbo/i.test(h)) {
    h = 'Bjälbo (Folkung)';
  }

  const key = h.toLowerCase().replace(/[^a-z0-9à-ỹ]+/gi, '-');
  return {
    houseKey: key,
    displayTitle: `Vương Tộc ${h} — Phả Hệ Quân Chủ ${countryName}`,
    shortTitle: `Vương tộc ${h}`,
  };
}

interface SubBucket {
  bucketKey: string;
  title: string;
  shortTitle: string;
  monarchs: PeriodRulerRecord[];
}

/**
 * Tách các nhóm gộp nhiều triều đại (ví dụ Nam Triều, Bắc Triều, Ngũ Đại, Chiến Quốc, Anh Normandy-Plantagenet-Lancaster-York,
 * Pháp Merovingian-Carolingian-Capet-Valois, Đức Ottonian-Salian-Hohenstaufen, Tây Ban Nha Habsburg-Bourbon, Ấn Độ, Ba Tư, Ai Cập...)
 * thành từng triều đại riêng biệt — KHÔNG BỎ SÓT 1 TRIỀU ĐẠI NÀO!
 */
function classifySubDynastyBucket(
  iso: string,
  groupName: string,
  m: PeriodRulerRecord,
  idxInGroup: number
): { key: string; title: string; shortTitle: string } | null {
  const t = m.title || '';
  const n = m.name || '';
  const comb = `${t} ${n}`;

  // 1. Explicit "• Vương tộc / Hoàng tộc ..." tag inside title
  if (t.includes('•')) {
    const afterBullet = t.split('•').slice(1).join('•').trim();
    if (/(vương tộc|hoàng tộc|vương triều)/i.test(afterBullet)) {
      const countryName = COUNTRY_BY_ID[iso]?.name || iso;
      const norm = normalizeRoyalHouseTag(afterBullet, countryName);
      return {
        key: `${iso}-house-${norm.houseKey}`,
        title: norm.displayTitle,
        shortTitle: norm.shortTitle,
      };
    }
  }

  // 2. Vietnam Champa vs Funan & Khúc vs Dương split
  if (iso === 'VNM') {
    if (/họ khúc & họ dương/i.test(groupName)) {
      if (/dương đình nghệ/i.test(comb)) {
        return {
          key: 'vnm-ho-duong-tu-chu',
          title: 'Họ Dương Tự Chủ — Tiết Độ Sứ Dương Đình Nghệ Đánh Đuổi Quân Nam Hán (931 – 937)',
          shortTitle: 'Họ Dương Tự Chủ (Dương Đình Nghệ)',
        };
      }
      return {
        key: 'vnm-ho-khuc-tu-chu',
        title: 'Họ Khúc Tự Chủ — Ba Đời Tiết Độ Sứ Họ Khúc Dựng Nền Tự Chủ Tĩnh Hải Quân (905 – 930)',
        shortTitle: 'Họ Khúc Tự Chủ (3 Đời)',
      };
    }
    if (/champa.*phù nam/i.test(groupName)) {
      if (/phù nam|hỗn điền|liễu diệp|phạm sư蔓|phạm chuyên|rudravarman/i.test(comb) && /phù nam/i.test(`${t} ${m.achievement}`)) {
        return {
          key: 'vnm-phu-nam',
          title: 'Vương Quốc Cổ Phù Nam — Các Quốc Vương Hải Thương Đồng Bằng Nam Bộ',
          shortTitle: 'Vương quốc Phù Nam',
        };
      }
      return {
        key: 'vnm-champa',
        title: 'Vương Quốc Lâm Ấp – Hoàn Vương – Chiêm Thành (Champa)',
        shortTitle: 'Vương quốc Champa',
      };
    }
  }

  // 3. China combined groups split into every individual dynasty & warring state!
  if (iso === 'CHN') {
    if (/tây hán.*nhà tân/i.test(groupName)) {
      if (/nhà tân|vương mãng/i.test(comb)) {
        return {
          key: 'chn-xin-wang-mang',
          title: 'Nhà Tân — Triều Đại Cải Cách Của Vương Mãng (9 – 23 SCN)',
          shortTitle: 'Nhà Tân (Vương Mãng)',
        };
      }
      return {
        key: 'chn-western-han',
        title: 'Nhà Tây Hán — Đầy Đủ Toàn Bộ 15 Đời Hoàng Đế Từ Hán Cao Tổ Lưu Bang',
        shortTitle: 'Nhà Tây Hán (15 Vua)',
      };
    }
    if (/tây tấn.*đông tấn/i.test(groupName)) {
      if (/đông tấn|tư mã duệ|nguyên đế|minh đế|thành đế|khang đế|mục đế|ai đế|phế đế|giản văn|hiếu vũ|an đế|cung đế/i.test(comb) && idxInGroup >= 4) {
        return {
          key: 'chn-eastern-jin',
          title: 'Nhà Đông Tấn Tại Kiến Khang — Đầy Đủ 11 Đời Hoàng Đế Họ Tư Mã (317 – 420)',
          shortTitle: 'Nhà Đông Tấn (11 Vua)',
        };
      }
      return {
        key: 'chn-western-jin',
        title: 'Nhà Tây Tấn Thống Nhất Tam Quốc — Đầy Đủ 4 Đời Hoàng Đế (266 – 316)',
        shortTitle: 'Nhà Tây Tấn (4 Vua)',
      };
    }
    if (/chiến quốc.*nước tần.*nước sở/i.test(groupName)) {
      if (/nước sở/i.test(t)) {
        return {
          key: 'chn-warring-chu',
          title: 'Nước Sở Thời Chiến Quốc — Thế Thứ Các Đời Sở Vương (Họ Hùng / Mị)',
          shortTitle: 'Nước Sở (Chiến Quốc)',
        };
      }
      return {
        key: 'chn-warring-qin',
        title: 'Nước Tần Thời Chiến Quốc — Thế Thứ Các Đời Tần Công & Tần Vương Trước Thống Nhất',
        shortTitle: 'Nước Tần (Chiến Quốc)',
      };
    }
    if (/tề, triệu, ngụy, hàn & yên/i.test(groupName)) {
      if (/tề/i.test(t))
        return {
          key: 'chn-warring-qi',
          title: 'Nước Điền Tề Thời Chiến Quốc — Thế Thứ Các Đời Tề Vương Tại Lâm Truy',
          shortTitle: 'Nước Tề (Chiến Quốc)',
        };
      if (/triệu/i.test(t))
        return {
          key: 'chn-warring-zhao',
          title: 'Nước Triệu Thời Chiến Quốc — Thế Thứ Các Đời Triệu Vương (Hồ Phục Kỵ Xạ)',
          shortTitle: 'Nước Triệu (Chiến Quốc)',
        };
      if (/ngụy/i.test(t))
        return {
          key: 'chn-warring-wei',
          title: 'Nước Ngụy Thời Chiến Quốc — Thế Thứ Các Đời Ngụy Hầu & Ngụy Vương',
          shortTitle: 'Nước Ngụy (Chiến Quốc)',
        };
      if (/hàn/i.test(t))
        return {
          key: 'chn-warring-han',
          title: 'Nước Hàn Thời Chiến Quốc — Thế Thứ Các Đời Hàn Hầu & Hàn Vương',
          shortTitle: 'Nước Hàn (Chiến Quốc)',
        };
      if (/yên/i.test(t))
        return {
          key: 'chn-warring-yan',
          title: 'Nước Yên Thời Chiến Quốc — Thế Thứ Các Đời Yên Vương (Họ Cơ)',
          shortTitle: 'Nước Yên (Chiến Quốc)',
        };
    }
    if (/nam triều \(420 – 589\)/i.test(groupName)) {
      if (/lưu tống|nguyên gia/i.test(t))
        return {
          key: 'chn-southern-liu-song',
          title: 'Nhà Lưu Tống (Nam Triều: 420 – 479) — Họ Lưu Của Lưu Dụ',
          shortTitle: 'Nhà Lưu Tống (Nam Triều)',
        };
      if (/nam tề|vĩnh minh/i.test(t))
        return {
          key: 'chn-southern-qi',
          title: 'Nhà Nam Tề (Nam Triều: 479 – 502) — Họ Tiêu Của Tiêu Đạo Thành',
          shortTitle: 'Nhà Nam Tề (Nam Triều)',
        };
      if (/nhà lương/i.test(t))
        return {
          key: 'chn-southern-liang',
          title: 'Nhà Lương (Nam Triều: 502 – 557) — Họ Tiêu Của Lương Vũ Đế Tiêu Diễn',
          shortTitle: 'Nhà Lương (Nam Triều)',
        };
      return {
        key: 'chn-southern-chen',
        title: 'Nhà Trần Phương Nam (Nam Triều: 557 – 589) — Họ Trần Của Trần Bá Tiên',
        shortTitle: 'Nhà Trần (Nam Triều)',
      };
    }
    if (/bắc triều \(386 – 581\)/i.test(groupName)) {
      if (/đông ngụy/i.test(t))
        return {
          key: 'chn-eastern-wei',
          title: 'Nhà Đông Ngụy (Bắc Triều: 534 – 550)',
          shortTitle: 'Nhà Đông Ngụy',
        };
      if (/tây ngụy/i.test(t))
        return {
          key: 'chn-western-wei',
          title: 'Nhà Tây Ngụy (Bắc Triều: 535 – 557)',
          shortTitle: 'Nhà Tây Ngụy',
        };
      if (/bắc tề/i.test(t))
        return {
          key: 'chn-northern-qi',
          title: 'Nhà Bắc Tề (Bắc Triều: 550 – 577) — Họ Cao',
          shortTitle: 'Nhà Bắc Tề',
        };
      if (/bắc chu/i.test(t))
        return {
          key: 'chn-northern-zhou',
          title: 'Nhà Bắc Chu (Bắc Triều: 557 – 581) — Họ Vũ Văn',
          shortTitle: 'Nhà Bắc Chu',
        };
      return {
        key: 'chn-northern-wei',
        title: 'Nhà Bắc Ngụy Tiên Ti (Bắc Triều: 386 – 534) — Họ Thác Bạt / Nguyên',
        shortTitle: 'Nhà Bắc Ngụy',
      };
    }
    if (/thời ngũ đại \(907 – 960\)/i.test(groupName)) {
      if (/hậu lương/i.test(t))
        return {
          key: 'chn-later-liang',
          title: 'Nhà Hậu Lương (Ngũ Đại: 907 – 923) — Họ Chu',
          shortTitle: 'Nhà Hậu Lương – Họ Chu (Ngũ Đại)',
        };
      if (/hậu đường|hiếm hoi thời ngũ đại/i.test(t))
        return {
          key: 'chn-later-tang',
          title: 'Nhà Hậu Đường (Ngũ Đại: 923 – 936) — Họ Lý Sa Đà',
          shortTitle: 'Nhà Hậu Đường – Họ Lý (Ngũ Đại)',
        };
      if (/hậu tấn/i.test(t))
        return {
          key: 'chn-later-jin',
          title: 'Nhà Hậu Tấn (Ngũ Đại: 936 – 947) — Họ Thạch',
          shortTitle: 'Nhà Hậu Tấn – Họ Thạch (Ngũ Đại)',
        };
      if (/hậu hán/i.test(t))
        return {
          key: 'chn-later-han',
          title: 'Nhà Hậu Hán (Ngũ Đại: 947 – 951) — Họ Lưu',
          shortTitle: 'Nhà Hậu Hán – Họ Lưu (Ngũ Đại)',
        };
      return {
        key: 'chn-later-zhou',
        title: 'Nhà Hậu Chu (Ngũ Đại: 951 – 960) — Họ Quách & Họ Sài',
        shortTitle: 'Nhà Hậu Chu – Họ Quách / Sài (Ngũ Đại)',
      };
    }
    if (/đại liêu.*tây hạ.*đại kim/i.test(groupName)) {
      if (/liêu/i.test(t))
        return {
          key: 'chn-liao-khitan',
          title: 'Nhà Đại Liêu & Tây Liêu (Khiết Đan — Họ Gia Luật: 916 – 1218)',
          shortTitle: 'Nhà Đại Liêu (Khiết Đan)',
        };
      if (/tây hạ|đại hạ/i.test(t))
        return {
          key: 'chn-western-xia',
          title: 'Nhà Tây Hạ / Đại Hạ (Người Đảng Hạng — Họ Lý Nguyên Hạo: 1038 – 1227)',
          shortTitle: 'Nhà Tây Hạ',
        };
      return {
        key: 'chn-jin-jurchen',
        title: 'Nhà Đại Kim (Nữ Chân — Họ Hoàn Nhan: 1115 – 1234)',
        shortTitle: 'Nhà Đại Kim (Nữ Chân)',
      };
    }
    if (/cuối minh đầu thanh/i.test(groupName)) {
      if (/nam minh|đông ninh/i.test(t))
        return {
          key: 'chn-southern-ming',
          title: 'Vương Triều Nam Minh & Kháng Thanh Phương Nam — Họ Chu (1644 – 1662)',
          shortTitle: 'Nhà Nam Minh – Họ Chu',
        };
      if (/đại tây|trương hiến trung/i.test(comb))
        return {
          key: 'chn-daxi-skip',
          title: 'SKIP_REPLACED_BY_CHINA_SPLIT',
          shortTitle: 'SKIP',
        };
      return {
        key: 'chn-shun-skip',
        title: 'SKIP_REPLACED_BY_CHINA_SPLIT',
        shortTitle: 'SKIP',
      };
    }
  }

  // 4. Korea Three Kingdoms split
  if (iso === 'KOR' && /tam quốc triều tiên/i.test(groupName)) {
    if (/cổ joseon/i.test(t))
      return {
        key: 'kor-gojoseon',
        title: 'Vương Quốc Cổ Joseon (Từ Quốc Tổ Dangun Đến Vua Jun)',
        shortTitle: 'Cổ Joseon',
      };
    if (/cao câu ly/i.test(t))
      return {
        key: 'kor-goguryeo',
        title: 'Vương Quốc Cao Câu Ly (Goguryeo: 37 TCN – 668 SCN)',
        shortTitle: 'Vương quốc Cao Câu Ly',
      };
    if (/bách tế/i.test(t))
      return {
        key: 'kor-baekje',
        title: 'Vương Quốc Bách Tế (Baekje: 18 TCN – 660 SCN)',
        shortTitle: 'Vương quốc Bách Tế',
      };
    return {
      key: 'kor-silla',
      title: 'Vương Quốc Tân La & Tân La Thống Nhất (Silla: 57 TCN – 935 SCN)',
      shortTitle: 'Vương quốc Tân La (Silla)',
    };
  }

  // 5. Japan: Unify Imperial House across eras & split Sengoku vs Azuchi-Momoyama vs Tokugawa
  if (iso === 'JPN') {
    if (/thiên hoàng/i.test(comb) && !/nam – bắc triều|nanboku/i.test(groupName)) {
      return {
        key: 'jpn-imperial-house-yamato',
        title: 'Hoàng Thất Nhật Bản — Vạn Thế Nhất Hệ (Từ Thiên Hoàng Jimmu Đến Thiên Hoàng Đương Nhiệm Naruhito 2026)',
        shortTitle: 'Hoàng thất Nhật Bản (Jimmu → Naruhito)',
      };
    }
    if (/azuchi-momoyama.*tokugawa/i.test(groupName)) {
      if (/azuchi-momoyama|oda nobunaga|toyotomi/i.test(comb)) {
        return {
          key: 'jpn-azuchi-momoyama',
          title: 'Chính Quyền Thống Nhất Azuchi-Momoyama (Họ Oda & Họ Toyotomi: 1568 – 1600)',
          shortTitle: 'Thời Azuchi-Momoyama (Oda – Toyotomi)',
        };
      }
      return {
        key: 'jpn-tokugawa-dup',
        title: 'Mạc Phủ Tokugawa',
        shortTitle: 'Mạc phủ Tokugawa',
      };
    }
  }

  // 6. Thailand: Unify Chakri Dynasty (Rama I -> Rama X) & separate Thonburi
  if (iso === 'THA') {
    if (/taksin|thonburi/i.test(t)) {
      return {
        key: 'tha-thonburi',
        title: 'Vương Triều Thonburi — Đại Đế Taksin Thống Nhất Xiêm La (1767 – 1782)',
        shortTitle: 'Vương triều Thonburi (Taksin)',
      };
    }
    if (/chakri|rama /i.test(`${groupName} ${comb}`)) {
      return {
        key: 'tha-chakri-dynasty',
        title: 'Vương Triều Chakri Vương Quốc Thái Lan — Đầy Đủ Toàn Bộ 10 Đời Vua Từ Rama I Đến Rama X (1782 – 2026)',
        shortTitle: 'Vương triều Chakri (Rama I → Rama X)',
      };
    }
  }

  // 7. Cambodia: Split Funan vs Chenla, unify Norodom-Sisowath modern monarchy
  if (iso === 'KHM') {
    if (/phù nam.*chân lạp/i.test(groupName)) {
      if (/phù nam/i.test(t)) {
        return {
          key: 'khm-funan',
          title: 'Vương Quốc Phù Nam Cổ Đại (TK 1 – TK 6)',
          shortTitle: 'Vương quốc Phù Nam (Campuchia)',
        };
      }
      return {
        key: 'khm-chenla',
        title: 'Vương Quốc Chân Lạp Tiền Angkor (TK 6 – 802)',
        shortTitle: 'Vương quốc Chân Lạp',
      };
    }
    if (/norodom|sisowath|quốc vương campuchia|quốc vương & quốc trưởng/i.test(comb)) {
      return {
        key: 'khm-post-angkor-norodom',
        title: 'Hoàng Gia Campuchia Hậu Angkor & Vương Triều Norodom – Sisowath (Từ Ponhea Yat Đến Vua Norodom Sihamoni 2026)',
        shortTitle: 'Hoàng gia Campuchia & Nhà Norodom',
      };
    }
  }

  // 8. Myanmar: Split Pagan, Toungoo, Konbaung
  if (iso === 'MMR' && /pagan.*toungoo.*konbaung/i.test(groupName)) {
    if (/pagan/i.test(t))
      return {
        key: 'mmr-pagan',
        title: 'Đế Chế Pagan — Thống Nhất Miến Điện Đầu Tiên (1044 – 1297)',
        shortTitle: 'Đế chế Pagan (Myanmar)',
      };
    if (/toungoo/i.test(t))
      return {
        key: 'mmr-toungoo',
        title: 'Vương Triều Đế Chế Toungoo — Tabinshwehti & Bayinnaung Đại Đế (1510 – 1752)',
        shortTitle: 'Vương triều Toungoo',
      };
    return {
      key: 'mmr-konbaung',
      title: 'Vương Triều Konbaung — Đầy Đủ Toàn Bộ 11 Đời Quốc Vương Cuối Cùng Miến Điện (1752 – 1885)',
      shortTitle: 'Vương triều Konbaung (11 Vua)',
    };
  }

  // 9. India combined groups split
  if (iso === 'IND') {
    if (/magadha sơ kỳ.*maurya/i.test(groupName)) {
      if (/maurya/i.test(t))
        return {
          key: 'ind-maurya',
          title: 'Đế Chế Maurya — Đầy Đủ Toàn Bộ 9 Đời Hoàng Đế Từ Chandragupta & Ashoka Đại Đế (322 – 185 TCN)',
          shortTitle: 'Đế chế Maurya (9 Hoàng đế)',
        };
      return {
        key: 'ind-early-magadha',
        title: 'Ba Vương Triều Magadha Tiền Maurya: Haryanka, Shishunaga & Nanda (544 – 322 TCN)',
        shortTitle: 'Haryanka, Shishunaga & Nanda',
      };
    }
    if (/gupta.*chola/i.test(groupName)) {
      if (/chola/i.test(t))
        return {
          key: 'ind-chola',
          title: 'Vương Triều Đế Quốc Hàng Hải Chola Phương Nam (Rajaraja I & Rajendra I)',
          shortTitle: 'Đế chế Hàng hải Chola',
        };
      return {
        key: 'ind-gupta',
        title: 'Đế Chế Gupta — Thời Đại Hoàng Kim Cổ Điển Ấn Độ (319 – 550)',
        shortTitle: 'Đế chế Gupta',
      };
    }
    if (/hồi quốc delhi.*mughal/i.test(groupName)) {
      if (/mughal/i.test(t))
        return {
          key: 'ind-mughal',
          title: 'Đế Chế Mughal — Đầy Đủ Toàn Bộ 19 Đời Hoàng Đế Từ Babur, Akbar Đến Bahadur Shah II (1526 – 1857)',
          shortTitle: 'Đế chế Mughal (19 Hoàng đế)',
        };
      return {
        key: 'ind-delhi-sultanate',
        title: '5 Vương Triều Hồi Quốc Delhi (Mamluk, Khalji, Tughlaq, Sayyid, Lodi) & Đế Chế Vijayanagara',
        shortTitle: 'Hồi quốc Delhi & Vijayanagara',
      };
    }
    if (/maratha.*sikh/i.test(groupName)) {
      if (/sikh/i.test(t))
        return {
          key: 'ind-sikh-empire',
          title: 'Đế Chế Sikh Xứ Punjab — Maharaja Ranjit Singh & Các Đời Kế Vị (1799 – 1849)',
          shortTitle: 'Đế chế Sikh',
        };
      return {
        key: 'ind-maratha',
        title: 'Đế Chế Maratha — Hoàng Tộc Chhatrapati Shivaji & Các Thủ Tướng Thế Tập Peshwa (1674 – 1818)',
        shortTitle: 'Đế chế Maratha',
      };
    }
  }

  // 10. Iran / Persia combined groups split
  if (iso === 'IRN') {
    if (/media.*achaemenid/i.test(groupName)) {
      if (/media/i.test(t))
        return {
          key: 'irn-media',
          title: 'Vương Quốc Media Cổ Đại (678 – 550 TCN)',
          shortTitle: 'Vương quốc Media',
        };
      return {
        key: 'irn-achaemenid',
        title: 'Đế Quốc Ba Tư Achaemenid — Đầy Đủ Toàn Bộ 13 Đời Đại Đế Từ Cyrus Đại Đế Đến Darius III (550 – 330 TCN)',
        shortTitle: 'Đế quốc Ba Tư Achaemenid (13 Vua)',
      };
    }
    if (/parthia.*sasanian/i.test(groupName)) {
      if (/parthia|arsaces/i.test(t))
        return {
          key: 'irn-parthia-arsacid',
          title: 'Đế Quốc Parthia — Vương Triều Arsaces (247 TCN – 224 SCN)',
          shortTitle: 'Đế quốc Parthia (Nhà Arsaces)',
        };
      return {
        key: 'irn-sasanian',
        title: 'Đế Quốc Tân Ba Tư Sasanian (224 – 651 SCN)',
        shortTitle: 'Đế quốc Sasanian',
      };
    }
    if (/phục hưng ba tư.*safavid/i.test(groupName)) {
      if (/safavid/i.test(t))
        return {
          key: 'irn-safavid',
          title: 'Đế Quốc Ba Tư Safavid — Đầy Đủ Toàn Bộ 11 Đời Shah Từ Ismail I Đến Abbas III (1501 – 1736)',
          shortTitle: 'Đế quốc Safavid (11 Đời Shah)',
        };
      return {
        key: 'irn-medieval-renaissance',
        title: 'Các Vương Triều Phục Hưng Ba Tư Trung Đại: Samanid, Buyid, Ghaznavid & Đại Seljuk',
        shortTitle: 'Samanid – Buyid – Seljuk (Ba Tư)',
      };
    }
    if (/afsharid.*qajar.*pahlavi/i.test(groupName)) {
      if (/afsharid/i.test(t))
        return {
          key: 'irn-afsharid',
          title: 'Vương Triều Afsharid — Nader Shah (1736 – 1796)',
          shortTitle: 'Vương triều Afsharid',
        };
      if (/zand/i.test(t))
        return {
          key: 'irn-zand',
          title: 'Vương Triều Zand Tại Shiraz — Karim Khan Zand (1751 – 1794)',
          shortTitle: 'Vương triều Zand',
        };
      if (/qajar/i.test(t))
        return {
          key: 'irn-qajar',
          title: 'Vương Triều Qajar — Đầy Đủ Toàn Bộ 7 Đời Shah Nước Ba Tư (1789 – 1925)',
          shortTitle: 'Vương triều Qajar (7 Đời Shah)',
        };
      return {
        key: 'irn-pahlavi',
        title: 'Vương Triều Pahlavi — Đầy Đủ 2 Đời Hoàng Đế Cuối Cùng Của Iran (1925 – 1979)',
        shortTitle: 'Vương triều Pahlavi',
      };
    }
  }

  // 11. Egypt combined groups split
  if (iso === 'EGY') {
    if (/31 vương triều pharaoh.*ptolemaios/i.test(groupName)) {
      if (/ptolemaios/i.test(t))
        return {
          key: 'egy-ptolemaic',
          title: 'Vương Triều Ptolemaios Ai Cập Hy Lạp Hóa — Đầy Đủ Từ Ptolemy I Đến Nữ Hoàng Cleopatra VII (305 – 30 TCN)',
          shortTitle: 'Vương triều Ptolemaios (Ai Cập)',
        };
      if (/cổ vương quốc/i.test(t))
        return {
          key: 'egy-old-kingdom',
          title: 'Pharaoh Tảo Kỳ & Cổ Vương Quốc Ai Cập (Vương Triều 1–6: Thời Đại Đại Kim Tự Tháp)',
          shortTitle: 'Pharaoh Cổ Vương Quốc',
        };
      if (/trung vương quốc/i.test(t))
        return {
          key: 'egy-middle-kingdom',
          title: 'Pharaoh Trung Vương Quốc Ai Cập (Vương Triều 11–12)',
          shortTitle: 'Pharaoh Trung Vương Quốc',
        };
      if (/tân vương quốc/i.test(t))
        return {
          key: 'egy-new-kingdom',
          title: 'Pharaoh Tân Vương Quốc Ai Cập (Vương Triều 18–20: Hatshepsut, Tutankhamun & Ramesses II)',
          shortTitle: 'Pharaoh Tân Vương Quốc',
        };
      return {
        key: 'egy-late-pharaohs',
        title: 'Pharaoh Hậu Kỳ Ai Cập Cổ Đại (Vương Triều 21–30)',
        shortTitle: 'Pharaoh Hậu Kỳ Cổ Đại',
      };
    }
    if (/fatimid.*ayyubid.*mamluk/i.test(groupName)) {
      if (/fatimid/i.test(t))
        return {
          key: 'egy-fatimid',
          title: 'Vương Triều Khalip Fatimid Tại Kinh Đô Cairo (969 – 1171)',
          shortTitle: 'Khalip Fatimid (Cairo)',
        };
      if (/ayyubid/i.test(t))
        return {
          key: 'egy-ayyubid',
          title: 'Vương Triều Ayyubid — Đại Đế Saladin & Các Đời Sultan Ai Cập – Syria (1171 – 1250)',
          shortTitle: 'Vương triều Ayyubid (Saladin)',
        };
      return {
        key: 'egy-mamluk',
        title: 'Hồi Quốc Mamluk Ai Cập — Vương Triều Bahri & Burji (Baybars & Qaitbay: 1250 – 1517)',
        shortTitle: 'Hồi quốc Mamluk (Ai Cập)',
      };
    }
  }

  // 12. Saudi Arabia: Unify modern Kingdom of Saudi Arabia (Ibn Saud -> Salman)
  if (iso === 'SAU' && (/vương quốc ả rập xê út/i.test(groupName) || /al saud/i.test(comb))) {
    return {
      key: 'sau-modern-al-saud',
      title: 'Hoàng Tộc Al Saud — Đầy Đủ Toàn Bộ 7 Đời Quốc Vương Vương Quốc Ả Rập Saudi Hiện Đại (1902/1932 – 2026)',
      shortTitle: 'Hoàng tộc Al Saud (7 Quốc vương)',
    };
  }

  // 13. United Kingdom (GBR): Split ALL 10 British royal dynasties cleanly!
  if (iso === 'GBR') {
    if (/nhà wessex & nhà đan mạch/i.test(groupName)) {
      if (/đan mạch/i.test(t))
        return {
          key: 'gbr-danish-jelling',
          title: 'Vương Triều Đan Mạch Tại Vương Quốc Anh (Sweyn Đâu Chẻ & Cnut Đại Đế: 1013 – 1042)',
          shortTitle: 'Vương triều Đan Mạch Tại Anh',
        };
      return {
        key: 'gbr-wessex',
        title: 'Vương Triều Wessex Anglo-Saxon — Từ Alfred Đại Đế Đến Harold II (871 – 1066)',
        shortTitle: 'Vương triều Wessex (Anglo-Saxon)',
      };
    }
    if (/normandy.*plantagenet.*lancaster.*york.*tudor/i.test(groupName)) {
      if (/normandy/i.test(t))
        return {
          key: 'gbr-normandy',
          title: 'Vương Triều Normandy — Đầy Đủ 4 Đời Quốc Vương Anh Từ William I Kẻ Chinh Phạt (1066 – 1154)',
          shortTitle: 'Vương triều Normandy (Anh)',
        };
      if (/plantagenet/i.test(t))
        return {
          key: 'gbr-plantagenet',
          title: 'Vương Triều Plantagenet Trực Hệ — Đầy Đủ 8 Đời Quốc Vương Anh (Henry II, Richard I → Richard II: 1154 – 1399)',
          shortTitle: 'Vương triều Plantagenet (8 Vua)',
        };
      if (/tudor/i.test(t))
        return {
          key: 'gbr-tudor-dup',
          title: 'Vương Triều Tudor',
          shortTitle: 'Vương triều Tudor',
        };
      if (/henry iv|henry v|henry vi/i.test(n))
        return {
          key: 'gbr-lancaster',
          title: 'Vương Triều Lancaster (Hoa Hồng Đỏ) — Đầy Đủ 3 Đời Quốc Vương Henry IV, Henry V & Henry VI (1399 – 1461)',
          shortTitle: 'Vương triều Lancaster (Hoa Hồng Đỏ)',
        };
      return {
        key: 'gbr-york',
        title: 'Vương Triều York (Hoa Hồng Trắng) — Đầy Đủ 3 Đời Quốc Vương Edward IV, Edward V & Richard III (1461 – 1485)',
        shortTitle: 'Vương triều York (Hoa Hồng Trắng)',
      };
    }
    if (/nhà stuart.*nhà hanover/i.test(groupName)) {
      if (/hanover/i.test(t))
        return {
          key: 'gbr-hanover',
          title: 'Vương Triều Hanover — Đầy Đủ 6 Đời Quân Chủ Anh Từ George I Đến Nữ Hoàng Victoria (1714 – 1901)',
          shortTitle: 'Vương triều Hanover (Anh)',
        };
      return {
        key: 'gbr-stuart',
        title: 'Vương Triều Stuart — Hợp Nhất Vương Miện Anh – Scotland Từ James I Đến Nữ Hoàng Anne (1603 – 1714)',
        shortTitle: 'Vương triều Stuart (Anh – Scotland)',
      };
    }
    if (/windsor/i.test(`${groupName} ${t}`)) {
      return {
        key: 'gbr-windsor',
        title: 'Vương Triều Saxe-Coburg & Gotha / Nhà Windsor — Đầy Đủ Từ Edward VII, Elizabeth II Đến Quốc Vương Charles III (1901 – 2026)',
        shortTitle: 'Vương triều Windsor (1901–2026)',
      };
    }
  }

  // 14. France (FRA): Split Merovingian, Carolingian, Capet, Valois (Bourbon & Bonaparte handled by deep curated trees)
  if (iso === 'FRA') {
    if (/merovingian.*carolingian.*capet/i.test(groupName)) {
      if (/merovingian/i.test(t))
        return {
          key: 'fra-merovingian',
          title: 'Vương Triều Merovingian — Các Quốc Vương Frank Đầu Tiên Từ Clovis I (481 – 751)',
          shortTitle: 'Vương triều Merovingian (Pháp)',
        };
      if (/carolingian/i.test(t))
        return {
          key: 'fra-carolingian',
          title: 'Vương Triều Carolingian — Pepin Lùn, Đại Đế Charlemagne & Các Đời Vua Tây Frank (751 – 987)',
          shortTitle: 'Vương triều Carolingian (Pháp)',
        };
      return {
        key: 'fra-direct-capet',
        title: 'Vương Triều Capet Trực Hệ — Đầy Đủ Toàn Bộ 15 Đời Quốc Vương Pháp Từ Hugues Capet (987 – 1328)',
        shortTitle: 'Vương triều Capet Trực hệ (15 Vua)',
      };
    }
    if (/valois.*bourbon/i.test(groupName)) {
      if (/bourbon/i.test(t))
        return {
          key: 'fra-bourbon-dup',
          title: 'Vương triều Bourbon',
          shortTitle: 'Vương triều Bourbon',
        };
      return {
        key: 'fra-valois',
        title: 'Vương Triều Valois — Đầy Đủ Toàn Bộ 13 Đời Quốc Vương Pháp Thời Trăm Năm & Phục Hưng (1328 – 1589)',
        shortTitle: 'Vương triều Valois (13 Vua Pháp)',
      };
    }
    if (/đệ nhất cộng hòa.*đế chế napoleon/i.test(groupName)) {
      return {
        key: 'fra-bourbon-dup',
        title: 'Vương triều Bourbon',
        shortTitle: 'Vương triều Bourbon',
      };
    }
  }

  // 15. Germany (DEU) & Austria (AUT)
  if (iso === 'DEU' && /ottonian.*salian.*hohenstaufen/i.test(groupName)) {
    if (/ottonian/i.test(t))
      return {
        key: 'deu-ottonian',
        title: 'Vương Triều Ottonian (Saxon) — Khai Lập Đế Quốc La Mã Thần Thánh (Henry I & Otto I Đại Đế: 919 – 1024)',
        shortTitle: 'Vương triều Ottonian (Đức)',
      };
    if (/1024–1125/i.test(t))
      return {
        key: 'deu-salian',
        title: 'Vương Triều Salian — Đầy Đủ 4 Đời Hoàng Đế La Mã Thần Thánh (Conrad II → Henry V: 1024 – 1125)',
        shortTitle: 'Vương triều Salian (Đức)',
      };
    if (/1138–1254/i.test(t))
      return {
        key: 'deu-hohenstaufen',
        title: 'Vương Triều Hohenstaufen — Frederick I Barbarossa & Frederick II (1138 – 1254)',
        shortTitle: 'Vương triều Hohenstaufen (Đức)',
      };
    return {
      key: 'deu-luxembourg-habsburg-hre',
      title: 'Các Hoàng Đế La Mã Thần Thánh Vương Triều Luxembourg, Wittelsbach & Habsburg (1273 – 1806)',
      shortTitle: 'Hoàng đế HRE Luxembourg & Habsburg',
    };
  }

  if (iso === 'AUT' && /babenberg.*habsburg/i.test(groupName)) {
    if (/babenberg/i.test(t))
      return {
        key: 'aut-babenberg',
        title: 'Vương Triều Babenberg — Công Quốc Áo Trung Đại (976 – 1246)',
        shortTitle: 'Nhà Babenberg (Áo)',
      };
    return {
      key: 'aut-habsburg-vienna',
      title: 'Vương Triều Quân Chủ Habsburg Tại Kinh Đô Viên (Từ Rudolf I Đến Maria Theresa & Joseph II: 1278 – 1804)',
      shortTitle: 'Vương triều Habsburg (Viên)',
    };
  }

  // 16. Italy / Ancient Rome (ITA)
  if (iso === 'ITA') {
    if (/7 vua.*la mã/i.test(groupName)) {
      if (/7 vua/i.test(t))
        return {
          key: 'ita-roman-kingdom-7kings',
          title: 'Vương Quốc La Mã Cổ Đại — Đầy Đủ 7 Đời Quốc Vương Từ Romulus Đến Tarquinius Superbus (753 – 509 TCN)',
          shortTitle: 'Vương quốc La Mã (7 Đời Vua)',
        };
      if (/julio-claudian/i.test(t))
        return {
          key: 'ita-rome-julio-claudian',
          title: 'Hoàng Triều Julio-Claudian Đế Quốc La Mã — Đầy Đủ 5 Hoàng Đế Từ Augustus Đến Nero (27 TCN – 68 SCN)',
          shortTitle: 'Hoàng triều Julio-Claudian (La Mã)',
        };
      if (/flavian/i.test(t))
        return {
          key: 'ita-rome-flavian',
          title: 'Hoàng Triều Flavian Đế Quốc La Mã — Vespasian, Titus & Domitian (69 – 96 SCN)',
          shortTitle: 'Hoàng triều Flavian (La Mã)',
        };
      if (/nerva-antonine/i.test(t))
        return {
          key: 'ita-rome-nerva-antonine',
          title: 'Hoàng Triều Nerva-Antonine & "Ngũ Hiền Đế" Hoàng Kim Đế Quốc La Mã (96 – 192 SCN)',
          shortTitle: 'Hoàng triều Nerva-Antonine (La Mã)',
        };
      return {
        key: 'ita-rome-severan-late',
        title: 'Hoàng Triều Severan, Diocletian, Constantine Đại Đế & Cuối Đế Quốc Tây La Mã (193 – 476 SCN)',
        shortTitle: 'Hoàng triều Severan & Hậu kỳ La Mã',
      };
    }
    if (/nhà savoy|victor emmanuel|vittorio emanuele|umberto/i.test(`${groupName} ${comb}`)) {
      return {
        key: 'ita-house-of-savoy',
        title: 'Vương Triều Savoy — Đầy Đủ 4 Đời Quốc Vương Vương Quốc Ý Thống Nhất (1861 – 1946)',
        shortTitle: 'Vương triều Savoy (Vương quốc Ý)',
      };
    }
  }

  // 17. Spain (ESP) & Portugal (PRT)
  if (iso === 'ESP') {
    if (/al-andalus.*reconquista/i.test(groupName)) {
      if (/al-andalus/i.test(t))
        return {
          key: 'esp-umayyad-cordoba',
          title: 'Vương Triều Umayyad Xứ Córdoba — Tiểu Vương Quốc & Khalip Al-Andalus (756 – 1031)',
          shortTitle: 'Vương triều Umayyad Córdoba',
        };
      if (/nasrid/i.test(t))
        return {
          key: 'esp-nasrid-granada',
          title: 'Vương Triều Nasrid Tại Tiểu Vương Quốc Granada (Cung Điện Alhambra: 1230 – 1492)',
          shortTitle: 'Vương triều Nasrid (Granada)',
        };
      return {
        key: 'esp-reconquista-kings',
        title: 'Các Vương Quốc Cơ Đốc Reconquista: Asturias, León, Castile & Aragon (718 – 1479)',
        shortTitle: 'Các Vương quốc Reconquista',
      };
    }
    if (/quân chủ công giáo.*habsburg.*bourbon/i.test(groupName)) {
      if (/quân chủ công giáo/i.test(t))
        return {
          key: 'esp-trastamara-catholic',
          title: 'Vương Triều Trastámara — Quân Chủ Công Giáo Ferdinand II & Isabella I Thống Nhất Tây Ban Nha',
          shortTitle: 'Vương triều Trastámara (Ferdinand – Isabella)',
        };
      if (/habsburg/i.test(t))
        return {
          key: 'esp-habsburg',
          title: 'Vương Triều Habsburg Tây Ban Nha — Đầy Đủ 5 Đời Quốc Vương Từ Carlos I Đến Carlos II (1516 – 1700)',
          shortTitle: 'Vương triều Habsburg Tây Ban Nha',
        };
      return {
        key: 'esp-bourbon',
        title: 'Vương Triều Bourbon Tây Ban Nha — Đầy Đủ Từ Felipe V Năm 1700 Đến Quốc Vương Đương Nhiệm Felipe VI Năm 2026',
        shortTitle: 'Vương triều Bourbon Tây Ban Nha (1700–2026)',
      };
    }
    if (/bourbon|juan carlos|felipe vi/i.test(`${groupName} ${comb}`)) {
      return {
        key: 'esp-bourbon',
        title: 'Vương Triều Bourbon Tây Ban Nha — Đầy Đủ Từ Felipe V Năm 1700 Đến Quốc Vương Đương Nhiệm Felipe VI Năm 2026',
        shortTitle: 'Vương triều Bourbon Tây Ban Nha (1700–2026)',
      };
    }
  }

  if (iso === 'PRT' && /aviz.*habsburg.*braganza/i.test(groupName)) {
    if (/aviz/i.test(t))
      return {
        key: 'prt-aviz',
        title: 'Vương Triều Aviz — Đầy Đủ 9 Đời Quốc Vương Kỷ Nguyên Đại Hàng Hải Bồ Đào Nha (1385 – 1580)',
        shortTitle: 'Vương triều Aviz (Bồ Đào Nha)',
      };
    return {
      key: 'prt-braganza',
      title: 'Liên Minh Iberia & Vương Triều Braganza Khôi Phục Độc Lập Bồ Đào Nha (1581 / 1640 – 1910)',
      shortTitle: 'Vương triều Braganza (Bồ Đào Nha)',
    };
  }

  // 18. Morocco: Stitch modern Alaouite kings (Mohammed V, Hassan II, Mohammed VI) onto Alaouite dynasty
  if (iso === 'MAR' && /alaouite/i.test(groupName)) {
    return {
      key: 'mar-alaouite',
      title: 'Vương Triều Alaouite Vương Quốc Maroc — Đầy Đủ Từ Moulay Rashid (1666) Đến Quốc Vương Mohammed VI (2026)',
      shortTitle: 'Vương triều Alaouite (Maroc 1666–2026)',
    };
  }

  // 19. Ethiopia: Split Zagwe vs Solomonic & stitch modern Solomonic emperors (Menelik II -> Haile Selassie)
  if (iso === 'ETH') {
    if (/zagwe.*solomon/i.test(groupName)) {
      if (/mara takla|lalibela|zagwe/i.test(`${n} ${t} ${m.achievement}`) && idxInGroup < 4) {
        return {
          key: 'eth-zagwe',
          title: 'Vương Triều Zagwe — Quốc Vương Thánh Lalibela Tạc 11 Nhà Thờ Đá Nguyên Khối (TK 10 – 1270)',
          shortTitle: 'Vương triều Zagwe (Lalibela)',
        };
      }
      return {
        key: 'eth-solomonic',
        title: 'Hoàng Triều Solomon Đế Quốc Ethiopia — Từ Yekuno Amlak (1270), Menelik II Đến Hoàng Đế Haile Selassie (1974)',
        shortTitle: 'Hoàng triều Solomon (Ethiopia 1270–1974)',
      };
    }
    if (/vương triều solomon/i.test(groupName)) {
      return {
        key: 'eth-solomonic',
        title: 'Hoàng Triều Solomon Đế Quốc Ethiopia — Từ Yekuno Amlak (1270), Menelik II Đến Hoàng Đế Haile Selassie (1974)',
        shortTitle: 'Hoàng triều Solomon (Ethiopia 1270–1974)',
      };
    }
  }

  return null;
}

const EXPANDED_LINEAGE_TREE_IDS = new Set<string>([
  'dyn-chn-western-xia',
  'dyn-chn-liao-khitan',
  'dyn-chn-jin-jurchen',
  'dyn-chn-southern-ming',
  'dyn-vnm-phu-nam',
  'dyn-ind-sikh-empire',
  'dyn-esp-umayyad-cordoba',
  'dyn-esp-nasrid-granada',
]);

function lookupMonarchMeta(
  treeId: string,
  nodeId: string,
  countryIso: string,
  monarchName: string
): MonarchBloodlinePortraitMeta | undefined {
  if (!EXPANDED_LINEAGE_TREE_IDS.has(treeId)) {
    const direct = MONARCH_META_BY_NODE_KEY[`${treeId}::${nodeId}`];
    if (direct) return direct;
  }

  const normalizeKey = (s: string) =>
    s
      .replace(/#[0-9]+/g, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  const base = normalizeKey(monarchName.split('(')[0]);
  const fullWithParen = normalizeKey(monarchName.split('/')[0]);
  const isoUpper = countryIso.toUpperCase();
  const byFull =
    MONARCH_META_BY_ISO_NAME[`${isoUpper}::${base}`] ||
    MONARCH_META_BY_ISO_NAME[`${isoUpper}::${fullWithParen}`];
  if (byFull) return byFull;

  const words = base.split(' ');
  if (words.length >= 3) {
    const byShort3 =
      MONARCH_META_BY_ISO_NAME[`${isoUpper}::${words.slice(0, 3).join(' ')}`];
    if (byShort3) return byShort3;
  }
  return undefined;
}

function extractPatronymicFather(rawName: string): {
  givenNorm: string;
  fatherNorm: string | null;
  fatherDisplay: string | null;
} {
  const clean = rawName
    .split('(')[0]
    .replace(
      /^(quốc vương đương nhiệm|quốc vương đương vị|sultan đương nhiệm|sultan đương vị|tiểu vương đương nhiệm|tiểu vương đương vị|quốc vương|hoàng đế|sultan|khalip|caliph|emir|tiểu vương|sheikh|imam|vua)\s+/i,
      ''
    )
    .trim();
  const givenToken = clean.split(/\s+/)[0] || clean;
  const givenNorm = normalizeSearchVi(givenToken);

  const patMatch = clean.match(
    /\b(?:bin|ibn|bint|binti)\s+([A-ZÀ-Ỹa-zà-ỹ'-]+(?:\s+al-[A-ZÀ-Ỹa-zà-ỹ'-]+)?)/i
  );
  if (patMatch) {
    return {
      givenNorm,
      fatherNorm: normalizeSearchVi(patMatch[1]),
      fatherDisplay: patMatch[1],
    };
  }
  return { givenNorm, fatherNorm: null, fatherDisplay: null };
}

function enrichCuratedTreePortraits(
  tree: RoyalGenealogyTree
): RoyalGenealogyTree {
  return {
    ...tree,
    nodes: tree.nodes.map((n) => {
      const meta = lookupMonarchMeta(tree.id, n.id, tree.countryIso, n.name);
      return {
        ...n,
        portraitUrl: meta?.img || n.portraitUrl,
        biologicalParentLabel:
          n.biologicalParentLabel ||
          (n.parentNodeId
            ? tree.nodes.find((p) => p.id === n.parentNodeId)?.name
            : meta?.fn),
      };
    }),
  };
}

/**
 * Lọc CHÍNH XÁC các cuộc chiến gắn với riêng một Vương triều cụ thể (theo niên đại thực tế & chính thể tham chiến),
 * tuyệt đối không gộp toàn bộ lịch sử chiến tranh 4.000 năm của quốc gia vào một triều đại đơn lẻ!
 */
function resolveRelatedWarsForDynasty(
  tree: Pick<
    RoyalGenealogyTree,
    'id' | 'title' | 'shortTitle' | 'countryIso' | 'countryName' | 'periodDisplay' | 'nodes'
  >,
  countryWarIds: string[]
): string[] {
  // Compute dynasty year interval [dynStart, dynEnd]
  const nodeStarts: number[] = [];
  const nodeEnds: number[] = [];
  for (const n of tree.nodes) {
    const r = parsePeriodRangeVi(n.reignOrRolePeriod);
    if (r) {
      nodeStarts.push(r[0]);
      nodeEnds.push(r[1]);
    }
  }

  const periodRng = parsePeriodRangeVi(tree.periodDisplay);
  let dynStart: number | null = null;
  let dynEnd: number | null = null;

  if (periodRng && periodRng[1] - periodRng[0] <= 950) {
    // Authoritative reigning period of the dynasty (prevents pre-dynastic ancestor princes from pulling earlier wars!)
    dynStart = periodRng[0];
    dynEnd = periodRng[1];
  } else if (
    nodeStarts.length >= Math.max(1, Math.floor(tree.nodes.length * 0.4))
  ) {
    dynStart = Math.min(...nodeStarts);
    dynEnd = Math.max(...nodeEnds);
  } else if (periodRng) {
    dynStart = periodRng[0];
    dynEnd = periodRng[1];
  }

  if (dynStart === null || dynEnd === null) return [];

  const titleNorm = normalizeSearchVi(`${tree.title} ${tree.shortTitle}`);
  const countryNorm = normalizeSearchVi(tree.countryName);
  const iso = tree.countryIso.toUpperCase();
  const countryWarSet = new Set(countryWarIds);

  const matchedIds: string[] = [];

  for (const w of ALL_WARS) {
    const belNorm = normalizeSearchVi(
      `${w.name} ${w.belligerents.sideA.name} ${w.belligerents.sideB.name}`
    );

    const hasCountryLink =
      countryWarSet.has(w.id) ||
      (countryNorm.length >= 3 && belNorm.includes(countryNorm));
    if (!hasCountryLink) continue;

    // Strict chronological overlap with 2-year founding/transition buffer (e.g. Ngô Quyền Bạch Đằng 938 -> xưng vương 939; Lê Lợi 1418–1427 -> lên ngôi 1428)
    const bufferStart =
      (iso === 'VNM' && /nha hau le/.test(titleNorm) ? 10 : 2);
    if (w.startYear > dynEnd + 1 || w.endYear < dynStart - bufferStart) {
      continue;
    }

    // Fine-grained polity disambiguation when multiple dynasties/states co-existed in the same country!
    if (w.id === 'first-opium-war' && iso !== 'CHN' && iso !== 'GBR') {
      continue;
    }
    if (iso === 'CHN') {
      if (w.id === 'wu-yue-spring-autumn') {
        if (
          !/(dong chu|xuan thu|nuoc ngo|nuoc so|nuoc viet)/.test(titleNorm) ||
          /thap quoc/.test(titleNorm)
        )
          continue;
      } else if (w.id === 'qin-unification-wars') {
        if (
          !/(dong chu|chien quoc|nha tan|nuoc tan|nuoc han|nuoc trieu|nuoc nguy|nuoc so|nuoc yen|nuoc dien te)/.test(
            titleNorm
          )
        )
          continue;
      } else if (w.id === 'chu-han-contention') {
        if (!/(nha tan|tay han)/.test(titleNorm) || /tien tan/.test(titleNorm))
          continue;
      } else if (w.id === 'han-xiongnu-war') {
        if (!/(tay han|dong han)/.test(titleNorm)) continue;
      } else if (w.id === 'three-kingdoms-war') {
        if (!/(dong han|tao nguy|thuc han|dong ngo|tay tan)/.test(titleNorm))
          continue;
      } else if (w.id === 'battle-of-fei-river-383') {
        if (!/(dong tan|tien tan|thap luc quoc)/.test(titleNorm)) continue;
      } else if (w.id === 'battle-of-talas' || w.id === 'an-lushan-rebellion') {
        if (!/nha duong/.test(titleNorm) || /(hau duong|nam duong)/.test(titleNorm))
          continue;
      } else if (w.id === 'bach-dang-938') {
        if (!/(nam han)/.test(titleNorm)) continue;
      } else if (w.id === 'five-dynasties-ten-kingdoms-wars') {
        if (
          !/(ngu dai|thap quoc|hau luong|hau duong|hau tan|hau han|hau chu|bac tong)/.test(
            titleNorm
          ) ||
          /ngu ho/.test(titleNorm)
        )
          continue;
      } else if (w.id === 'song-dai-viet-war-1075') {
        if (!/bac tong/.test(titleNorm)) continue;
      } else if (w.id === 'mongol-conquests') {
        if (!/(tay ha|dai kim|nam tong|nha nguyen)/.test(titleNorm)) continue;
      } else if (w.id === 'dai-viet-mongol-wars') {
        if (!/nha nguyen/.test(titleNorm)) continue;
      } else if (
        w.id === 'jingnan-campaign' ||
        w.id === 'lam-son-uprising' ||
        w.id === 'imjin-war'
      ) {
        if (!/nha minh/.test(titleNorm) || /nam minh/.test(titleNorm)) continue;
      } else if (
        w.id === 'tay-son-qing-war' ||
        w.id === 'first-opium-war' ||
        w.id === 'taiping-rebellion'
      ) {
        if (!/nha thanh/.test(titleNorm)) continue;
      } else if (w.startYear >= 1912) {
        continue;
      }
    } else if (iso === 'VNM') {
      if (w.id === 'bach-dang-938') {
        if (!/(ho khuc|nha ngo)/.test(titleNorm)) continue;
      } else if (w.id === 'song-dai-viet-war-1075') {
        if (!/nha ly/.test(titleNorm) || /tien ly/.test(titleNorm)) continue;
      } else if (w.id === 'dai-viet-mongol-wars' || w.id === 'mongol-conquests') {
        if (!/nha tran/.test(titleNorm) || /hau tran/.test(titleNorm)) continue;
      } else if (w.id === 'lam-son-uprising') {
        if (!/hau le/.test(titleNorm) || /trung hung/.test(titleNorm)) continue;
      } else if (w.id === 'tay-son-qing-war') {
        if (!/(tay son|le trung hung)/.test(titleNorm)) continue;
      } else if (w.startYear >= 1945) {
        continue;
      }
    } else if (iso === 'JPN') {
      // Separate Shogunate wars from modern Meiji–Shōwa Imperial wars!
      if (w.id === 'mongol-conquests') {
        if (!/kamakura/.test(titleNorm)) continue;
      } else if (w.id === 'imjin-war') {
        if (!/(azuchi|momoyama)/.test(titleNorm)) continue;
      } else if (w.id === 'sengoku-jidai-sekigahara') {
        if (!/(muromachi|sengoku|azuchi|tokugawa)/.test(titleNorm)) continue;
      } else if (w.startYear >= 1868 && w.endYear <= 1945) {
        if (/mac phu/.test(titleNorm)) continue;
      }
    } else if (iso === 'GBR') {
      if (w.id === 'hundred-years-war') {
        if (!/(plantagenet|lancaster)/.test(titleNorm)) continue;
      } else if (w.id === 'norman-conquest') {
        if (!/(anglo-saxon|wessex|normandy)/.test(titleNorm)) continue;
      }
    } else if (iso === 'FRA') {
      if (w.id === 'hundred-years-war') {
        if (!/valois/.test(titleNorm)) continue;
      } else if (w.id === 'napoleonic-wars') {
        if (!/(bonaparte|bourbon)/.test(titleNorm)) continue;
      } else if (w.startYear > 1870) {
        // Third/Fourth/Fifth Republic wars do not attach to French royal houses
        continue;
      }
    } else if (
      (iso === 'RUS' && w.startYear > 1917) ||
      ((iso === 'DEU' || iso === 'AUT') && w.startYear > 1918) ||
      (iso === 'TUR' && w.startYear > 1922) ||
      (iso === 'ITA' && w.startYear > 1946) ||
      (iso === 'IND' && w.startYear > 1947) ||
      (iso === 'EGY' && w.startYear > 1953) ||
      (iso === 'IRQ' && w.startYear > 1958) ||
      (iso === 'ETH' && w.startYear > 1974) ||
      (iso === 'IRN' && w.startYear > 1979) ||
      (iso === 'USA' && !/hawaii/.test(belNorm))
    ) {
      continue;
    }

    matchedIds.push(w.id);
  }

  return matchedIds;
}

/**
 * Suy luận quan hệ HUYẾT THỐNG THỰC TẾ (Wikidata P22 Thân phụ, P25 Thân mẫu, P3373 Anh chị em + Tổ phụ 3 đời + Patronymic + Sử liệu)
 * theo đúng nguyên tắc phả hệ học:
 * - Cha / Mẹ truyền cho Con -> Con ở Thế hệ (Cha + 1).
 * - Anh / Chị truyền cho Em ruột (cùng Cha) -> XẾP NGANG HÀNG trên cùng 1 tầng Thế hệ, dưới cùng nhánh Cha!
 * - Anh họ truyền cho Em họ (con chú con bác cùng Ông nội) -> XẾP NGANG HÀNG trên cùng 1 tầng Thế hệ!
 * - Chú / Bác lên ngôi sau Cháu -> Chú ở đúng bậc Thế hệ huyết thống của Chú (cao hơn Cháu 1 bậc)!
 */
function buildGenerationalNodesFromMonarchs(
  treeId: string,
  countryIso: string,
  monarchs: Array<{
    name: string;
    reign: string;
    title: string;
    kinship?: string;
    achievement: string;
  }>
): GenealogyNodeRecord[] {
  const nodes: GenealogyNodeRecord[] = [];

  // Biological graph indexes for placed nodes
  const nodeByQid = new Map<string, GenealogyNodeRecord>();
  const nodesByFatherQid = new Map<string, GenealogyNodeRecord[]>();
  const nodesByGrandfatherQid = new Map<string, GenealogyNodeRecord[]>();
  const nodeByGivenPatronymic = new Map<string, GenealogyNodeRecord>();
  const nodesByPatronymicFather = new Map<string, GenealogyNodeRecord[]>();

  let currentGen = 1;

  for (let i = 0; i < monarchs.length; i++) {
    const m = monarchs[i];
    const nodeId = `${treeId}-n${i + 1}`;
    const meta = lookupMonarchMeta(treeId, nodeId, countryIso, m.name);
    const pat = extractPatronymicFather(m.name);

    const desc = `${m.kinship || ''} ${m.achievement || ''} ${m.title || ''}`;
    const nameTitle = `${m.name} ${m.title}`;

    const isFemale =
      Boolean(meta?.fem) ||
      (/(nữ hoàng|nữ vương|nữ đế|sultana|hoàng hậu|thái hậu|kandake|công chúa)/i.test(
        nameTitle
      ) &&
        !/(kết hôn hoàng hậu|cùng hoàng hậu|phu quân)/i.test(nameTitle));

    let mode: SuccessionMode = 'father-to-son';
    let parentNodeId: string | undefined =
      i > 0 ? nodes[i - 1].id : undefined;
    let biologicalParentLabel: string | undefined = meta?.fn || pat.fatherDisplay || undefined;
    let nodeGen = currentGen;
    let relationText = m.kinship || '';

    if (i === 0) {
      mode = isFemale ? 'female-sovereign' : 'founder';
      nodeGen = 1;
      currentGen = 1;
      parentNodeId = undefined;
      if (!relationText) {
        relationText = meta?.fn
          ? `Quân chủ khai sáng / mở đầu vương triều (Thân phụ: ${meta.fn})`
          : 'Quân chủ mở đầu / Khai lập triều đại';
      }
    } else {
      const prevNode = nodes[i - 1];
      let resolvedByBloodlineGraph = false;

      // 1. Direct biological child of a previously placed Monarch via Father QID (P22)
      if (meta?.f && nodeByQid.has(meta.f)) {
        const fatherNode = nodeByQid.get(meta.f)!;
        const priorSiblings = nodesByFatherQid.get(meta.f) || [];
        parentNodeId = fatherNode.id;
        biologicalParentLabel = fatherNode.name;
        nodeGen = fatherNode.generation + 1;
        currentGen = nodeGen;

        if (priorSiblings.length > 0) {
          mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
          if (!relationText) {
            relationText = `Con ruột của ${fatherNode.name} — Anh chị em ruột ngang hàng với ${priorSiblings[0].name}`;
          }
        } else {
          mode = isFemale ? 'female-sovereign' : 'father-to-son';
          if (!relationText) {
            relationText = `Con ruột kế thừa huyết thống từ ${fatherNode.name}`;
          }
        }
        resolvedByBloodlineGraph = true;
      }
      // 2. Direct biological child of a previously placed Female Sovereign via Mother QID (P25)
      else if (meta?.m && nodeByQid.has(meta.m)) {
        const motherNode = nodeByQid.get(meta.m)!;
        parentNodeId = motherNode.id;
        biologicalParentLabel = motherNode.name;
        nodeGen = motherNode.generation + 1;
        currentGen = nodeGen;
        const priorMaternalSibs = nodes.filter(
          (n) => n.parentNodeId === motherNode.id
        );
        mode = isFemale
          ? 'female-sovereign'
          : priorMaternalSibs.length > 0
          ? 'brother-or-kin'
          : 'father-to-son';
        if (!relationText) {
          relationText =
            priorMaternalSibs.length > 0
              ? `Con ruột của ${motherNode.name} — Anh chị em ruột ngang hàng với ${priorMaternalSibs[0].name}`
              : `Con ruột kế thừa ngai vàng từ mẫu hoàng ${motherNode.name}`;
        }
        resolvedByBloodlineGraph = true;
      }
      // 3. Biological sibling of an earlier Monarch sharing a non-reigning Father (P22 match or P3373 sibling QID match!)
      else if (
        (meta?.f && nodesByFatherQid.has(meta.f)) ||
        (meta?.sib && meta.sib.some((sq) => nodeByQid.has(sq)))
      ) {
        const olderSib =
          (meta?.f && nodesByFatherQid.get(meta.f)?.[0]) ||
          nodes.find((n) => {
            const nm = lookupMonarchMeta(treeId, n.id, countryIso, n.name);
            return nm?.q && meta?.sib?.includes(nm.q);
          })!;
        nodeGen = olderSib.generation; // EXACT SAME HORIZONTAL ROW!
        currentGen = nodeGen;
        parentNodeId = olderSib.parentNodeId;
        const sharedFatherName =
          meta?.fn || olderSib.biologicalParentLabel || 'Thân phụ hoàng tộc';
        biologicalParentLabel = sharedFatherName;
        if (!olderSib.biologicalParentLabel) {
          olderSib.biologicalParentLabel = sharedFatherName;
        }
        mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
        if (!relationText) {
          relationText = meta?.fn
            ? `Anh chị em ruột cùng cha (${meta.fn}) — Xếp ngang hàng với ${olderSib.name}`
            : `Anh chị em ruột kế vị ngang hàng với ${olderSib.name}`;
        }
        resolvedByBloodlineGraph = true;
      }
      // 4. Grandchild of a placed Monarch whose Father never reigned (P22 -> P22 Grandfather QID)
      else if (meta?.gf && nodeByQid.has(meta.gf)) {
        const grandNode = nodeByQid.get(meta.gf)!;
        parentNodeId = grandNode.id;
        nodeGen = grandNode.generation + 2;
        currentGen = nodeGen;
        const priorCousins = nodesByGrandfatherQid.get(meta.gf) || [];
        mode = isFemale
          ? 'female-sovereign'
          : priorCousins.length > 0
          ? 'brother-or-kin'
          : 'father-to-son';
        biologicalParentLabel = meta.fn
          ? `${meta.fn} (Con của ${grandNode.name})`
          : grandNode.name;
        if (!relationText) {
          relationText =
            priorCousins.length > 0
              ? `Con của ${meta.fn || 'hoàng thân'} — Anh em họ ngang thế hệ với ${priorCousins[0].name} (cùng ông nội ${grandNode.name})`
              : `Con của ${meta.fn || 'hoàng thái tử'} — Cháu nội trực hệ của ${grandNode.name}`;
        }
        resolvedByBloodlineGraph = true;
      }
      // 5. First Cousin sharing a non-reigning Paternal Grandfather with an earlier Monarch
      else if (meta?.gf && nodesByGrandfatherQid.has(meta.gf)) {
        const cousinNode = nodesByGrandfatherQid.get(meta.gf)![0];
        nodeGen = cousinNode.generation; // FIRST COUSINS ON SAME HORIZONTAL ROW!
        currentGen = nodeGen;
        parentNodeId = cousinNode.parentNodeId;
        mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
        if (!relationText) {
          relationText = `Anh em họ con chú con bác (cùng tổ phụ ${
            meta.gfn || 'hoàng tộc'
          }) — Ngang thế hệ với ${cousinNode.name}`;
        }
        resolvedByBloodlineGraph = true;
      }
      // 6. Great-Grandchild of a placed Monarch (3-hop P22)
      else if (meta?.ggf && nodeByQid.has(meta.ggf)) {
        const ggNode = nodeByQid.get(meta.ggf)!;
        parentNodeId = ggNode.id;
        nodeGen = ggNode.generation + 3;
        currentGen = nodeGen;
        mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
        if (!relationText) {
          relationText = `Chắt nội hậu duệ trực hệ của ${ggNode.name}${
            meta.fn ? ` (Con của ${meta.fn})` : ''
          }`;
        }
        resolvedByBloodlineGraph = true;
      }
      // 7. Arabic / Islamic Patronymic Graph ("bin <Father>" / "ibn <Father>")
      else if (pat.fatherNorm && pat.fatherNorm.length >= 3) {
        if (nodesByPatronymicFather.has(pat.fatherNorm)) {
          const olderSib = nodesByPatronymicFather.get(pat.fatherNorm)![0];
          nodeGen = olderSib.generation;
          currentGen = nodeGen;
          parentNodeId = olderSib.parentNodeId;
          biologicalParentLabel =
            pat.fatherDisplay || olderSib.biologicalParentLabel;
          if (!olderSib.biologicalParentLabel && pat.fatherDisplay) {
            olderSib.biologicalParentLabel = pat.fatherDisplay;
          }
          mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
          if (!relationText) {
            relationText = `Anh em ruột cùng thân phụ (${pat.fatherDisplay}) — Xếp ngang hàng với ${olderSib.name}`;
          }
          resolvedByBloodlineGraph = true;
        } else if (nodeByGivenPatronymic.has(pat.fatherNorm)) {
          const fatherNode = nodeByGivenPatronymic.get(pat.fatherNorm)!;
          parentNodeId = fatherNode.id;
          biologicalParentLabel = fatherNode.name;
          nodeGen = fatherNode.generation + 1;
          currentGen = nodeGen;
          mode = isFemale ? 'female-sovereign' : 'father-to-son';
          if (!relationText) {
            relationText = `Con ruột kế vị thân phụ ${fatherNode.name}`;
          }
          resolvedByBloodlineGraph = true;
        }
      }

      // 8. Textual Kinship Fallback for ancient/local dynasties without Wikidata QIDs
      if (!resolvedByBloodlineGraph) {
        const kinshipHead = (m.kinship || desc).trim();
        let matchedEarlierParent: GenealogyNodeRecord | undefined;
        let matchedIsSibling = false;

        if (
          /^(em trai|em ruột|em gái|em cùng cha|em út|anh trai|anh ruột|anh cùng cha|chị gái|chị ruột|hoàng đệ|hoàng huynh|anh em ruột|hoàng hậu đồng trị)/i.test(
            kinshipHead
          ) ||
          (!(m.kinship || '').trim() &&
            /(em trai|em ruột|em gái|em cùng cha|em út|anh trai|anh ruột|chị gái|chị ruột|hoàng đệ|hoàng huynh|anh em ruột)/i.test(
              desc
            ))
        ) {
          matchedIsSibling = true;
        }

        const isExplicitDirectChild =
          /^(con trai|con trưởng|trưởng nam|thứ trưởng nam|con thứ|con út|con đích xuất|con gái|trưởng nữ|con của)\b/i.test(
            kinshipHead
          );

        for (let j = i - 1; j >= Math.max(0, i - 10); j--) {
          const cand = nodes[j];
          const cleanCand = cand.name
            .replace(
              /^(quốc vương|hoàng đế|nữ hoàng|nữ vương|vua|sa hoàng|sultan|shah|thiên hoàng|pharaoh|khalip|thân vương|đại công tước|công tước|chúa\s+\S+)\s+/i,
              ''
            )
            .split('(')[0]
            .split('/')[0]
            .trim();
          const parenMatch = cand.name.match(/\(([^)/]+)/);
          const parenName = parenMatch ? parenMatch[1].trim() : '';

          if (
            (cleanCand.length >= 4 && kinshipHead.includes(cleanCand)) ||
            (parenName.length >= 4 && kinshipHead.includes(parenName)) ||
            (cleanCand.length >= 4 && desc.includes(cleanCand))
          ) {
            matchedEarlierParent = cand;
            break;
          }
        }

        if (matchedIsSibling) {
          mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
          const refSib = matchedEarlierParent || prevNode;
          nodeGen = refSib.generation;
          parentNodeId = refSib.parentNodeId;
          const sharedLbl =
            refSib.biologicalParentLabel ||
            (refSib.parentNodeId
              ? nodes.find((x) => x.id === refSib.parentNodeId)?.name
              : `Thân phụ của ${refSib.name}`);
          biologicalParentLabel = sharedLbl;
          if (!refSib.biologicalParentLabel && sharedLbl) {
            refSib.biologicalParentLabel = sharedLbl;
          }
          currentGen = nodeGen;
          if (!relationText) {
            relationText = `Anh chị em hoàng tộc ngang hàng kế vị ${refSib.name}`;
          }
        } else if (isExplicitDirectChild && matchedEarlierParent) {
          parentNodeId = matchedEarlierParent.id;
          biologicalParentLabel = matchedEarlierParent.name;
          nodeGen = matchedEarlierParent.generation + 1;
          currentGen = nodeGen;
          const priorSameGen = nodes.some((n) => n.generation === nodeGen);
          mode = isFemale
            ? 'female-sovereign'
            : priorSameGen
            ? 'brother-or-kin'
            : 'father-to-son';
        } else if (
          /(chú ruột|bác ruột|cậu ruột|anh họ|em họ|con chú|con bác|tông thất|tôn thất|dòng thứ|nhánh thứ|cháu họ)/i.test(
            desc
          )
        ) {
          mode = isFemale ? 'female-sovereign' : 'brother-or-kin';
          if (/(chú ruột|bác ruột)/i.test(desc) && !/(con của chú|gọi .* bằng chú|gọi .* bằng bác)/i.test(desc)) {
            // Uncle succeeding nephew -> 1 generation ABOVE nephew!
            nodeGen = Math.max(1, prevNode.generation - 1);
            const grandParent = prevNode.parentNodeId
              ? nodes.find((x) => x.id === prevNode.parentNodeId)?.parentNodeId
              : undefined;
            parentNodeId = grandParent || prevNode.parentNodeId;
          } else {
            // Cousin -> SAME generation row!
            nodeGen = prevNode.generation;
            parentNodeId = prevNode.parentNodeId;
          }
          currentGen = nodeGen;
          if (!relationText) {
            relationText = `Nhánh tông thất hoàng gia kế vị sau ${prevNode.name}`;
          }
        } else if (
          /(cướp ngôi|thoán ngôi|lật đổ|phế truất|chính biến|khởi binh đánh bại)/i.test(
            desc
          ) &&
          !/(bị phế truất|bị lật đổ|bị ép)/i.test(desc)
        ) {
          mode = isFemale ? 'female-sovereign' : 'coup-or-turmoil';
          parentNodeId = (matchedEarlierParent || prevNode).id;
          nodeGen = (matchedEarlierParent || prevNode).generation + 1;
          currentGen = nodeGen;
          if (!relationText) {
            relationText = `Lên nắm vương quyền qua biến cố chính trị sau triều ${prevNode.name}`;
          }
        } else {
          const targetParent = matchedEarlierParent || prevNode;
          parentNodeId = targetParent.id;
          nodeGen = targetParent.generation + 1;
          currentGen = nodeGen;

          if (isFemale) {
            mode = 'female-sovereign';
          } else if (
            i === monarchs.length - 1 &&
            /(thoái vị|nhường ngôi|cuối cùng)/i.test(`${desc} ${m.title}`)
          ) {
            mode = 'abdication-transition';
          } else if (/(thái thượng hoàng)/i.test(desc)) {
            mode = 'retired-emperor-or-prince';
          } else {
            mode = 'father-to-son';
          }

          if (!relationText) {
            if (
              /(con trưởng|trưởng nam|con trai|con thứ|con út|con của|hoàng tử)/i.test(
                desc
              )
            ) {
              relationText = `Con ruột kế thừa huyết thống từ ${targetParent.name}`;
            } else if (/(cháu nội|chắt nội|hoàng tôn|cháu ngoại)/i.test(desc)) {
              relationText = `Hoàng tôn / Hậu duệ trực hệ kế thừa từ ${targetParent.name}`;
            } else {
              relationText = `Đời kế vị tiếp theo nối ngôi sau ${targetParent.name}`;
            }
          }
        }
      }

      // Preserve abdication badge on final monarch if they ended the monarchy
      if (
        i === monarchs.length - 1 &&
        mode !== 'female-sovereign' &&
        mode !== 'brother-or-kin' &&
        /(thoái vị|nhường ngôi|chấm dứt chế độ)/i.test(`${desc} ${m.title}`)
      ) {
        mode = 'abdication-transition';
      }
    }

    const createdNode: GenealogyNodeRecord = {
      id: nodeId,
      generation: nodeGen,
      throneOrder: `Đời ${i + 1}`,
      name: m.name,
      personalOrTempleName: m.title,
      reignOrRolePeriod: m.reign || 'Thời kỳ lịch sử',
      parentNodeId,
      biologicalParentLabel,
      portraitUrl: meta?.img,
      relationToParent: relationText,
      successionMode: mode,
      highlights:
        m.achievement ||
        `${m.name} (${m.title}) nắm vương quyền giai đoạn ${m.reign}.`,
    };

    nodes.push(createdNode);

    // Update biological lookup maps
    if (meta?.q && !nodeByQid.has(meta.q)) {
      nodeByQid.set(meta.q, createdNode);
    }
    if (meta?.f) {
      const list = nodesByFatherQid.get(meta.f) || [];
      list.push(createdNode);
      nodesByFatherQid.set(meta.f, list);
    }
    if (meta?.gf) {
      const list = nodesByGrandfatherQid.get(meta.gf) || [];
      list.push(createdNode);
      nodesByGrandfatherQid.set(meta.gf, list);
    }
    if (pat.givenNorm && pat.givenNorm.length >= 3 && !nodeByGivenPatronymic.has(pat.givenNorm)) {
      nodeByGivenPatronymic.set(pat.givenNorm, createdNode);
    }
    if (pat.fatherNorm && pat.fatherNorm.length >= 3) {
      const list = nodesByPatronymicFather.get(pat.fatherNorm) || [];
      list.push(createdNode);
      nodesByPatronymicFather.set(pat.fatherNorm, list);
    }
  }

  // Order-preserving generation rank compaction: removes empty generation gaps while 100% preserving sibling equalities (genA === genB) and uncle/nephew inequalities (genA < genB)!
  const uniqueSortedGens = Array.from(
    new Set(nodes.map((n) => n.generation))
  ).sort((a, b) => a - b);
  const rankMap = new Map<number, number>();
  uniqueSortedGens.forEach((g, idx) => rankMap.set(g, idx + 1));
  for (const n of nodes) {
    n.generation = rankMap.get(n.generation) || n.generation;
  }

  return nodes;
}

/**
 * Nếu một mục bổ khuyết có dạng "Vua A & Vua B" hoặc "Vua A, Vua B & Vua C",
 * tự động tách thành từng ô riêng biệt (Mỗi Vua 1 Ô — Không gộp 2, 3 vua vào 1 ô!).
 */
function expandSingleMonarchPerBox(
  entries: SupplementalMonarchEntry[]
): SupplementalMonarchEntry[] {
  const out: SupplementalMonarchEntry[] = [];
  for (const e of entries) {
    // Remove trailing dynasty parenthetical from name before splitting if present
    let coreName = e.name.trim();
    let suffixNote = '';
    const trailingParen = coreName.match(/\s*(\((?:Vương quốc|Vương triều|Đế chế|Triều|Hồi quốc|Nhà)[^)]+\))$/i);
    if (trailingParen) {
      suffixNote = ` ${trailingParen[1]}`;
      coreName = coreName.slice(0, -trailingParen[0].length).trim();
    }

    const parts = coreName
      .split(/\s*(?:,|&|→)\s*/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);

    if (parts.length <= 1) {
      out.push(e);
    } else {
      parts.forEach((partName, idx) => {
        out.push({
          name: partName,
          reign: e.reign,
          title: `${e.title}${suffixNote}`,
          kinship:
            idx === 0
              ? e.kinship
              : `Kế tiếp trong mạch phả hệ sau ${parts[idx - 1]}${
                  e.kinship ? ` (${e.kinship})` : ''
                }`,
          highlights: e.highlights,
        });
      });
    }
  }
  return out;
}

/**
 * Danh sách khóa ánh xạ các cây phả hệ đa nhánh chuyên sâu trong ROYAL_GENEALOGIES
 * để thay thế đúng vị trí niên đại tương ứng mà không bị trùng lặp.
 */
function matchCuratedDeepTreeForGroup(
  iso: string,
  groupOrBucketTitle: string
): RoyalGenealogyTree | null {
  // Never match combined multi-house groups directly; let per-monarch bucket splitter split them first!
  if (
    /(normandy.*tudor|valois.*bourbon|azuchi-momoyama.*tokugawa)/i.test(
      groupOrBucketTitle
    )
  ) {
    return null;
  }

  if (iso === 'VNM') {
    if (/^nhà lý(\s|—|–|$)/i.test(groupOrBucketTitle))
      return ROYAL_GENEALOGIES.find((t) => t.id === 'ly-dynasty-vietnam') || null;
    if (/^nhà trần(\s|—|–|$)/i.test(groupOrBucketTitle))
      return ROYAL_GENEALOGIES.find((t) => t.id === 'tran-dynasty-vietnam') || null;
    if (/nhà hậu lê.*lê sơ/i.test(groupOrBucketTitle))
      return ROYAL_GENEALOGIES.find((t) => t.id === 'hau-le-so-vietnam') || null;
    if (/vương triều tây sơn/i.test(groupOrBucketTitle))
      return ROYAL_GENEALOGIES.find((t) => t.id === 'tay-son-dynasty-vietnam') || null;
    if (/^nhà nguyễn(\s|—|–|$)/i.test(groupOrBucketTitle))
      return ROYAL_GENEALOGIES.find((t) => t.id === 'nguyen-dynasty-vietnam') || null;
  }
  if (iso === 'CHN') {
    if (/^nhà đường(\s|&|—|–|$)/i.test(groupOrBucketTitle)) {
      return ROYAL_GENEALOGIES.find((t) => t.id === 'tang-dynasty-china') || null;
    }
    if (/^nhà minh(\s|—|–|$)/i.test(groupOrBucketTitle)) {
      return ROYAL_GENEALOGIES.find((t) => t.id === 'ming-dynasty-china') || null;
    }
    if (/^nhà thanh(\s|—|–|$)/i.test(groupOrBucketTitle)) {
      return ROYAL_GENEALOGIES.find((t) => t.id === 'qing-dynasty-china') || null;
    }
  }
  if (iso === 'GBR' && /^(nhà tudor|vương triều tudor)/i.test(groupOrBucketTitle)) {
    return ROYAL_GENEALOGIES.find((t) => t.id === 'british-tudor-to-windsor') || null;
  }
  if (iso === 'FRA' && /^vương triều bourbon$/i.test(groupOrBucketTitle)) {
    return ROYAL_GENEALOGIES.find((t) => t.id === 'france-bourbon-bonaparte') || null;
  }
  if (iso === 'JPN' && /^mạc phủ tokugawa$/i.test(groupOrBucketTitle)) {
    return ROYAL_GENEALOGIES.find((t) => t.id === 'tokugawa-shogunate-japan') || null;
  }
  return null;
}

function cleanShortDynastyTitle(fullTitle: string): string {
  const withoutFullNote = fullTitle
    .replace(/\s*\(Đầy Đủ[^)]*\)/gi, '')
    .replace(/\s*\(Mỗi Vua[^)]*\)/gi, '')
    .trim();
  // Split only on long em-dash " — ", preserving hyphenated terms like "Nam – Bắc Triều"
  const beforeEmDash = withoutFullNote.split(/\s+—\s+/)[0].trim();
  // Clean unclosed parenthesis if truncated
  let res =
    beforeEmDash.length > 60 ? `${beforeEmDash.slice(0, 58)}…` : beforeEmDash;
  if (res.includes('(') && !res.includes(')')) {
    res = res.split('(')[0].trim();
  }
  return res;
}

/**
 * Ánh xạ chuẩn xác 100% Kinh đô lịch sử (kèm lộ trình thiên đô nếu có) cho từng Vương triều / Quốc gia,
 * đồng thời loại bỏ hoàn toàn các vế chú thích phi địa danh sau dấu "•" hay "Trung tâm hành chính:".
 */
const EXACT_DYNASTY_CAPITAL_OVERRIDES: Record<string, string> = {
  // Việt Nam
  'dyn-vnm-phu-nam': 'Đặc Mục (Angkor Borei) & Đô thị cảng Óc Eo (An Giang)',
  'dyn-vnm-champa':
    'Simhapura (Trà Kiệu) → Indrapura (Đồng Dương) → Vijaya (Đồ Bàn) → Panduranga (Phan Rang)',
  'dyn-vnm-ho-khuc-tu-chu': 'Thành Đại La (Hà Nội)',
  'dyn-vnm-ho-duong-tu-chu': 'Thành Đại La (Hà Nội)',
  // Trung Quốc (các triều đại tách sub-bucket)
  'dyn-chn-western-han': 'Trường An (Tây An, Thiểm Tây)',
  'dyn-chn-xin-wang-mang': 'Trường An (Thường An – Tây An)',
  'dyn-chn-western-jin': 'Lạc Dương (Hà Nam) & Trường An (313–316)',
  'dyn-chn-eastern-jin': 'Kiến Khang (Nam Kinh, Giang Tô)',
  'dyn-chn-later-liang': 'Khai Phong (Đông Đô Biện Châu) & Lạc Dương (Tây Đô)',
  'dyn-chn-later-tang': 'Lạc Dương (Đông Đô, Hà Nam)',
  'dyn-chn-later-jin': 'Biện Kinh / Khai Phong (Hà Nam)',
  'dyn-chn-later-han': 'Biện Kinh / Khai Phong (Hà Nam)',
  'dyn-chn-later-zhou': 'Biện Kinh / Khai Phong (Hà Nam)',
  'dyn-chn-liao-khitan':
    'Thượng Kinh Lâm Hoàng Phủ (Nội Mông) • Trung Kinh • Yên Kinh & Balasagun (Tây Liêu)',
  'dyn-chn-western-xia': 'Hưng Khánh Phủ / Trung Hưng Phủ (Ngân Xuyên, Ninh Hạ)',
  'dyn-chn-jin-jurchen':
    'Thượng Kinh Hội Ninh (Cáp Nhĩ Tân) → Trung Đô Yên Kinh (Bắc Kinh, 1153) → Biện Kinh (Khai Phong, 1214)',
  'dyn-chn-southern-ming':
    'Nam Kinh (Hoằng Quang) → Phúc Châu (Long Vũ) → Triệu Khánh – Côn Minh (Vĩnh Lịch)',
  // Triều Tiên – Hàn Quốc
  'dyn-kor-gojoseon': 'Asadal → Wanggeom-seong (Bình Nhưỡng)',
  'dyn-kor-goguryeo': 'Jolbon → Gungnae-seong (Tập An) → Bình Nhưỡng (từ năm 427)',
  'dyn-kor-baekje': 'Wiryeseong (Hán Thành) → Ungjin (Gongju, 475) → Sabi (Buyeo, 538)',
  'dyn-kor-silla': 'Seorabeol / Kim Thành (Gyeongju)',
  // Nhật Bản
  'dyn-jpn-imperial-house-yamato':
    'Asuka → Heijō-kyō (Nara, 710) → Heian-kyō (Kyoto, 794–1868) → Tokyo (từ 1869)',
  'dyn-jpn-azuchi-momoyama': 'Thành Azuchi (Shiga) → Jurakudai (Kyoto) & Thành Osaka',
  // Đông Nam Á
  'dyn-tha-thonburi': 'Thonburi (Bờ Tây sông Chao Phraya)',
  'dyn-tha-chakri-dynasty': 'Rattanakosin / Krung Thep (Bangkok)',
  'dyn-khm-funan': 'Vyadhapura (Angkor Borei) & Thương cảng Óc Eo',
  'dyn-khm-chenla': 'Bhavapura & Isanapura (Sambor Prei Kuk)',
  'dyn-khm-post-angkor-norodom': 'Chaktomuk → Longvek → Oudong → Phnom Penh (từ 1866)',
  'dyn-mmr-pagan': 'Bagan (Pagan, lưu vực sông Irrawaddy)',
  'dyn-mmr-toungoo': 'Toungoo → Bago (Hanthawaddy / Pegu) → Inwa (Ava)',
  'dyn-mmr-konbaung': 'Shwebo → Inwa → Amarapura → Mandalay (1857–1885)',
  // Nam Á (Ấn Độ)
  'dyn-ind-early-magadha': 'Rajagriha (Vương Xá) → Pataliputra (Hoa Thị Thành / Patna)',
  'dyn-ind-maurya': 'Pataliputra (Patna, Bihar)',
  'dyn-ind-gupta': 'Pataliputra (Patna) & Ujjain (Phụ đô)',
  'dyn-ind-chola': 'Uraiyur → Thanjavur → Gangaikonda Cholapuram (Tamil Nadu)',
  'dyn-ind-delhi-sultanate': 'Delhi (Mehrauli – Siri – Tughlaqabad), Agra & Hampi (Vijayanagara)',
  'dyn-ind-mughal': 'Agra → Fatehpur Sikri → Lahore → Shahjahanabad (Old Delhi)',
  'dyn-ind-maratha': 'Raigad → Satara & Pune (Maharashtra)',
  'dyn-ind-sikh-empire': 'Gujranwala → Lahore (Punjab)',
  // Ba Tư / Iran
  'dyn-irn-media': 'Ecbatana (Hamadan)',
  'dyn-irn-achaemenid': 'Pasargadae • Susa (Hành chính) • Persepolis (Nghi lễ) • Babylon',
  'dyn-irn-parthia-arsacid': 'Nisa → Hecatompylos → Ctesiphon (Bên sông Tigris)',
  'dyn-irn-sasanian': 'Istakhr (Fars) & Ctesiphon (Lưỡng Hà)',
  'dyn-irn-medieval-renaissance': 'Bukhara (Samanid) • Shiraz / Baghdad (Buyid) • Isfahan / Rey (Đại Seljuk)',
  'dyn-irn-safavid': 'Tabriz (1501–1555) → Qazvin (1555–1598) → Isfahan (1598–1736)',
  'dyn-irn-afsharid': 'Mashhad (Khorasan)',
  'dyn-irn-zand': 'Shiraz (Tỉnh Fars)',
  'dyn-irn-qajar': 'Sari → Tehran (từ 1786)',
  'dyn-irn-pahlavi': 'Tehran (Cung điện Golestan & Niavaran)',
  // Ai Cập & Thế giới Ả Rập – Châu Phi
  'dyn-egy-old-kingdom': 'Thinīs → Memphis (Inbu-Hedj, Hạ Ai Cập)',
  'dyn-egy-middle-kingdom': 'Thebes (Waset) → Itjtawy (Faiyum)',
  'dyn-egy-new-kingdom': 'Thebes (Waset / Luxor) → Akhetaten (Amarna) → Pi-Ramesses',
  'dyn-egy-late-pharaohs': 'Tanis • Bubastis • Napata • Sais • Mendes',
  'dyn-egy-ptolemaic': 'Alexandria (Hải cảng Địa Trung Hải)',
  'dyn-egy-fatimid': 'Mahdia → Al-Mansuriya → Al-Qahirah (Cairo, từ năm 973)',
  'dyn-egy-ayyubid': 'Thành cổ Saladin tại Cairo & Damascus',
  'dyn-egy-mamluk': 'Al-Qahirah (Cairo)',
  'dyn-sau-modern-al-saud': 'Riyadh (Vùng Najd)',
  'dyn-mar-alaouite': 'Tafilalt → Meknes → Fes → Rabat (từ năm 1912)',
  'dyn-eth-zagwe': 'Roha / Lalibela (Quần thể nhà thờ đá nguyên khối)',
  'dyn-eth-solomonic': 'Tegulet → Gondar (1636–1855) → Entoto → Addis Ababa (từ 1886)',
  // Châu Âu (Anh, Pháp, Đức, Áo, Ý/La Mã, Tây Ban Nha, Bồ Đào Nha)
  'dyn-gbr-wessex': 'Winchester (Hampshire)',
  'dyn-gbr-danish-jelling': 'Winchester & London',
  'dyn-gbr-normandy': 'Winchester & Cung điện Westminster (London)',
  'dyn-gbr-plantagenet': 'Cung điện Westminster (London)',
  'dyn-gbr-lancaster': 'Cung điện Westminster (London)',
  'dyn-gbr-york': 'Cung điện Westminster (London)',
  'dyn-gbr-stuart': 'Edinburgh (trước 1603) → Cung điện Whitehall & St James (London)',
  'dyn-gbr-hanover': 'Cung điện St James & Cung điện Buckingham (London)',
  'dyn-gbr-windsor': 'Cung điện Buckingham & Lâu đài Windsor (London)',
  'dyn-fra-merovingian': 'Tournai → Soissons → Paris, Orléans, Reims & Metz',
  'dyn-fra-carolingian': 'Aachen (Aix-la-Chapelle) → Laon & Paris',
  'dyn-fra-direct-capet': 'Paris (Île de la Cité – Palais de la Cité)',
  'dyn-fra-valois': 'Paris (Louvre) & Các lâu đài Thung lũng sông Loire (Chinon, Blois, Amboise)',
  'dyn-deu-ottonian': 'Magdeburg • Quedlinburg • Aachen',
  'dyn-deu-salian': 'Speyer • Worms • Goslar',
  'dyn-deu-hohenstaufen': 'Aachen • Hagenau • Palermo (Sicily thời Frederick II)',
  'dyn-deu-luxembourg-habsburg-hre':
    'Praha (Nhà Luxembourg), München (Wittelsbach) & Viên / Regensburg (Nhà Habsburg)',
  'dyn-aut-babenberg': 'Melk → Klosterneuburg → Viên (Vienna, từ năm 1156)',
  'dyn-aut-habsburg-vienna': 'Cung điện Hofburg & Schönbrunn tại Viên (Vienna)',
  'dyn-ita-roman-kingdom-7kings': 'Kinh thành Rome (Bảy Ngọn Đồi Bên Sông Tiber)',
  'dyn-ita-rome-julio-claudian': 'Kinh thành Rome (Đồi Palatine)',
  'dyn-ita-rome-flavian': 'Kinh thành Rome',
  'dyn-ita-rome-nerva-antonine': 'Kinh thành Rome',
  'dyn-ita-rome-severan-late': 'Rome → Mediolanum (Milan, 286–402) → Ravenna (402–476)',
  'dyn-ita-house-of-savoy':
    'Torino (1861–1865) → Firenze (1865–1871) → Rome (Cung điện Quirinal, 1871–1946)',
  'dyn-esp-umayyad-cordoba': 'Córdoba (Madinat al-Zahra, Andalusia)',
  'dyn-esp-nasrid-granada': 'Granada (Cung điện Đỏ Alhambra)',
  'dyn-esp-reconquista-kings':
    'Oviedo → León → Burgos / Toledo (Castile) & Zaragoza / Barcelona (Aragon)',
  'dyn-esp-trastamara-catholic': 'Toledo, Valladolid, Sevilla & Granada',
  'dyn-esp-habsburg': 'Toledo & Valladolid → Madrid (từ năm 1561)',
  'dyn-esp-bourbon': 'Madrid (Hoàng cung Palacio Real de Madrid)',
  'dyn-prt-aviz': 'Lisbon (Cung điện Ribeira)',
  'dyn-prt-braganza': 'Lisbon → Rio de Janeiro (1808–1821) → Lisbon',
};

function resolveCleanHistoricalCapital(
  iso: string,
  treeId: string,
  title: string,
  rawCapital: string | undefined,
  fallbackCountryCapital: string
): string {
  if (EXACT_DYNASTY_CAPITAL_OVERRIDES[treeId]) {
    return EXACT_DYNASTY_CAPITAL_OVERRIDES[treeId];
  }

  // Title-based historical capital overrides for countries whose older eras differed from modern capitals
  const titleNorm = `${iso}:${title}`.toLowerCase();
  if (iso === 'AFG') {
    if (/bactria|kushan/i.test(title)) return 'Bactra (Balkh) → Kapisa & Purushapura';
    if (/ghaznavid|timurid/i.test(title)) return 'Ghazni & Herat';
    return 'Kandahar (1747–1776) → Kabul';
  }
  if (iso === 'TUR') {
    if (/ottoman/i.test(title))
      return 'Söğüt → Bursa (1326) → Edirne (1363) → Constantinople / Istanbul (1453–1922)';
    if (/seljuk|rum/i.test(title)) return 'Iznik (Nicaea) → Konya (Iconium)';
    if (/byzantine|đông la mã/i.test(title)) return 'Constantinople (Istanbul)';
    if (/hittite/i.test(title)) return 'Hattusa (Boğazkale, Anatolia)';
  }
  if (iso === 'RUS') {
    if (/kievan|rurik/i.test(title) && !/moskva/i.test(title))
      return 'Novgorod → Kiev → Vladimir → Moskva';
    if (/romanov|đế quốc nga/i.test(title))
      return 'Moskva (1613–1712) → Saint Petersburg (1712–1917)';
  }
  if (iso === 'KOR' && /joseon|đại hàn đế quốc/i.test(titleNorm) && !/cổ joseon/i.test(titleNorm)) {
    return 'Hanyang / Hanseong (Seoul)';
  }
  if (iso === 'KOR' && /cao ly|goryeo/i.test(titleNorm)) {
    return 'Gaegyeong (Kaesong) & Giang Hoa Đảo (1232–1270)';
  }
  if (iso === 'JPN' && /kamakura/i.test(titleNorm)) {
    return 'Kamakura (Kanagawa)';
  }
  if (iso === 'JPN' && /muromachi|ashikaga/i.test(titleNorm)) {
    return 'Muromachi – Heian-kyō (Kyoto)';
  }

  let cap = (rawCapital || fallbackCountryCapital || '').trim();
  cap = cap
    .replace(/^trung tâm hành chính:\s*/i, '')
    .replace(/^kinh đô\s+/i, '')
    .replace(/^hành tại\s+/i, '')
    .replace(/^đông kinh\s+biện lương/i, 'Đông Kinh Biện Lương')
    .replace(/\s*&\s*số 10 phố downing/gi, '')
    .trim();

  // Strip non-geographic commentary segments after " • "
  if (cap.includes('•')) {
    const segments = cap
      .split('•')
      .map((s) => s.trim())
      .filter(Boolean);
    const nonPlaceRe =
      /(mỗi vị|mỗi nguyên thủ|mỗi thủ tướng|khởi đầu|đỉnh cao|thiết lập|kỷ nguyên|khai sinh|mở thông|thái luân|kế thừa|cường quốc|hang đá|4 triều đại|53 năm|tiền giấy|la bàn|kết nối giao thương|lần đầu|phá tống|mở đầu|chế độ|đặt nền móng|thể chế|mở cõi|23 vị|phát minh|trung tâm học thuật|chữ giáp cốt|kế tục danh nghĩa|cai quản vùng)/i;
    const kept = segments.filter((seg, idx) => idx === 0 || !nonPlaceRe.test(seg));
    cap = kept.join(' • ').trim();
  }

  if (!cap || cap.toLowerCase() === (COUNTRY_BY_ID[iso]?.name || '').toLowerCase()) {
    return fallbackCountryCapital || cap || 'Kinh đô lịch sử';
  }
  return cap;
}

let cachedAllWorldTrees: RoyalGenealogyTree[] | null = null;

/**
 * Tổng hợp TOÀN BỘ 100% các Vương triều, Hoàng tộc, Hồi quốc, Hãn quốc, Mạc phủ, Phủ Chúa & Công quốc
 * của tất cả 242 Quốc gia & Vùng lãnh thổ trên thế giới (nếu có), tách riêng từng triều đại & mỗi vua 1 ô.
 */
export function getAllWorldGenealogyTrees(): RoyalGenealogyTree[] {
  if (cachedAllWorldTrees) return cachedAllWorldTrees;

  const finalTrees: RoyalGenealogyTree[] = [];
  const usedCuratedIds = new Set<string>();

  // Index supplemental specs by countryIso (including 39+ split individual Chinese houses/clans!)
  const supplementsByIso = new Map<string, typeof SUPPLEMENTAL_WORLD_DYNASTIES>();
  for (const sup of [
    ...SUPPLEMENTAL_WORLD_DYNASTIES,
    ...CHINA_INDIVIDUAL_HOUSES_SPECS,
    ...MONGOL_EMPIRE_AND_FOUR_KHANATES_SPECS,
  ]) {
    const arr = supplementsByIso.get(sup.countryIso) || [];
    arr.push(sup);
    supplementsByIso.set(sup.countryIso, arr);
  }

  for (const country of WORLD_COUNTRIES_HISTORY) {
    const iso = country.id;
    const regionCat = mapCountryToGenealogyRegion(country);
    const countryTrees: RoyalGenealogyTree[] = [];

    // Track stitchable buckets across milestones of the same country (e.g. Windsor, Chakri, Bourbon Spain, Orange-Nassau, Bernadotte, Hoàng thất Nhật Bản)
    const stitchedBuckets = new Map<
      string,
      {
        key: string;
        title: string;
        shortTitle: string;
        capital: string;
        periods: string[];
        monarchs: PeriodRulerRecord[];
        seenNames: Set<string>;
        orderHint: number;
      }
    >();

    // First check if this country has formal "Danh Sách Đầy Đủ..." royal house lists so we don't duplicate 1-2 preview monarchs from "Các Vương Triều / Quân Vương Sơ Kỳ"
    const royalNamesInFullLists = new Set<string>();
    for (const ms of country.timeline) {
      for (const d of ms.dynasties || []) {
        if (d.dynastyName.startsWith('Danh Sách Đầy Đủ')) {
          for (const m of d.monarchs) {
            if (isStrictlyDynasticMonarch(m, d.dynastyName, ms.stageCategory)) {
              royalNamesInFullLists.add(m.name.toLowerCase());
            }
          }
        }
      }
    }

    let groupCounter = 0;

    for (const ms of country.timeline) {
      const rawGroups =
        ms.dynasties && ms.dynasties.length > 0
          ? ms.dynasties.map((d) => ({
              dynastyName: d.dynastyName,
              periodDisplay: d.period || ms.period,
              capital: d.capitalOrNote || country.capital,
              monarchs: d.monarchs,
            }))
          : (ms.rulers || []).length > 0
          ? [
              {
                dynastyName: ms.eraOrDynastyName,
                periodDisplay: ms.period,
                capital: country.capital,
                monarchs: ms.rulers,
              },
            ]
          : [];

      for (const g of rawGroups) {
        groupCounter++;
        const isGenericPreviewGroup = g.dynastyName.startsWith(
          'Các Vương Triều / Quân Vương Sơ Kỳ'
        );

        // For China (CHN), skip combined multi-clan groups that are now 100% separated by individual house/clan in CHINA_INDIVIDUAL_HOUSES_SPECS!
        if (
          iso === 'CHN' &&
          /(thời xuân thu|chiến quốc.*nước tần.*nước sở|tề, triệu, ngụy, hàn & yên|ngũ hồ thập lục quốc|nam triều \(420 – 589\)|bắc triều \(386 – 581\)|thập quốc phương nam|đại liêu.*tây hạ.*đại kim|cuối minh đầu thanh)/i.test(
            g.dynastyName
          )
        ) {
          continue;
        }

        // If this country has dedicated Supplemental Dynasties (excluding additive-only countries CHN, USA, MEX, FRA, ARE, MYS, NZL),
        // skip prose-summary groups unless it's a formal "• Vương tộc" list so we don't duplicate summary kings!
        const hasSupplement = (supplementsByIso.get(iso)?.length || 0) > 0;
        const isAdditiveSupplementCountry =
          iso === 'CHN' ||
          iso === 'USA' ||
          iso === 'MEX' ||
          iso === 'FRA' ||
          iso === 'ARE' ||
          iso === 'MYS' ||
          iso === 'NZL';

        if (
          hasSupplement &&
          !isAdditiveSupplementCountry &&
          !g.dynastyName.startsWith('Danh Sách Đầy Đủ')
        ) {
          continue;
        }

        if (
          isGenericPreviewGroup &&
          (hasSupplement ||
            royalNamesInFullLists.size >= 5 ||
            ms.stageCategory === 'modern-20c' ||
            ms.stageCategory === 'contemporary-2026')
        ) {
          continue;
        }

        const validMonarchs = g.monarchs.filter((m) => {
          if (!isStrictlyDynasticMonarch(m, g.dynastyName, ms.stageCategory)) {
            return false;
          }
          if (
            isGenericPreviewGroup &&
            royalNamesInFullLists.has(m.name.toLowerCase())
          ) {
            return false;
          }
          return true;
        });

        if (validMonarchs.length === 0) continue;

        // Check if whole group matches a curated deep tree right away
        const directCurated = matchCuratedDeepTreeForGroup(iso, g.dynastyName);
        if (directCurated && !usedCuratedIds.has(directCurated.id)) {
          usedCuratedIds.add(directCurated.id);
          countryTrees.push(
            enrichCuratedTreePortraits({
              ...directCurated,
              countryName: country.name,
              flagUrl: country.flagUrl,
              subregion: country.subregion,
              regionCategory: regionCat,
              isDeepMultiBranch: true,
              chronologyOrder: parseHistoricalYear(directCurated.periodDisplay),
            })
          );
          continue;
        }

        // Otherwise check per-monarch sub-dynasty bucket splitting
        const unbucketed: PeriodRulerRecord[] = [];
        validMonarchs.forEach((m, idx) => {
          const b = classifySubDynastyBucket(iso, g.dynastyName, m, idx);
          if (b) {
            if (b.title === 'SKIP_REPLACED_BY_CHINA_SPLIT') {
              return;
            }
            // Check if bucket corresponds to a curated deep tree
            const bucketCurated = matchCuratedDeepTreeForGroup(iso, b.title);
            if (bucketCurated) {
              if (!usedCuratedIds.has(bucketCurated.id)) {
                usedCuratedIds.add(bucketCurated.id);
                countryTrees.push(
                  enrichCuratedTreePortraits({
                    ...bucketCurated,
                    countryName: country.name,
                    flagUrl: country.flagUrl,
                    subregion: country.subregion,
                    regionCategory: regionCat,
                    isDeepMultiBranch: true,
                    chronologyOrder: parseHistoricalYear(
                      bucketCurated.periodDisplay
                    ),
                  })
                );
              }
              return;
            }

            let entry = stitchedBuckets.get(b.key);
            if (!entry) {
              entry = {
                key: b.key,
                title: b.title,
                shortTitle: b.shortTitle,
                capital: g.capital || country.capital,
                periods: [],
                monarchs: [],
                seenNames: new Set(),
                orderHint: groupCounter,
              };
              stitchedBuckets.set(b.key, entry);
            }
            const normName = m.name
              .replace(/^quốc vương đương nhiệm\s+/i, '')
              .replace(/^thiên hoàng đương nhiệm\s+/i, '')
              .split('(')[0]
              .trim()
              .toLowerCase();
            if (!entry.seenNames.has(normName)) {
              entry.seenNames.add(normName);
              entry.monarchs.push(m);
            }
            if (g.periodDisplay && !entry.periods.includes(g.periodDisplay)) {
              entry.periods.push(g.periodDisplay);
            }
          } else {
            unbucketed.push(m);
          }
        });

        if (unbucketed.length > 0) {
          const firstReign = unbucketed[0]?.reign || '';
          const lastReign = unbucketed[unbucketed.length - 1]?.reign || '';
          const computedPeriod =
            g.periodDisplay ||
            (firstReign && lastReign && firstReign !== lastReign
              ? `${firstReign.split('–')[0].trim()} – ${
                  lastReign.split('–').pop()?.trim() || lastReign
                }`
              : firstReign || 'Thời kỳ Quân chủ');

          let cleanTitle = g.dynastyName;
          if (
            cleanTitle.startsWith('Danh Sách Đầy Đủ') ||
            cleanTitle.startsWith('Các Vương Triều / Quân Vương Sơ Kỳ')
          ) {
            cleanTitle = `Các Quốc Vương & Vương Triều ${country.name} (${computedPeriod})`;
          }

          if (
            hasSupplement &&
            unbucketed.length <= 2 &&
            isGenericPreviewGroup
          ) {
            continue;
          }

          const treeId = `dyn-${iso.toLowerCase()}-${groupCounter}`;

          const nodes = buildGenerationalNodesFromMonarchs(
            treeId,
            iso,
            unbucketed.map((m) => ({
              name: m.name,
              reign: m.reign,
              title: m.title,
              achievement: m.achievement,
            }))
          );

          const shortDyn = cleanShortDynastyTitle(cleanTitle);
          const cleanCap = resolveCleanHistoricalCapital(
            iso,
            treeId,
            cleanTitle,
            g.capital,
            country.capital
          );
          const draftTree: RoyalGenealogyTree = {
            id: treeId,
            title: cleanTitle,
            shortTitle: shortDyn,
            countryIso: iso,
            countryName: country.name,
            flagUrl: country.flagUrl,
            subregion: country.subregion,
            regionCategory: regionCat,
            periodDisplay: computedPeriod,
            chronologyOrder: parseHistoricalYear(firstReign || computedPeriod),
            capitalDisplay: cleanCap,
            accentHex: pickAccentHex(treeId),
            successionRuleSummary: `Phả hệ truyền thừa theo huyết thống (${nodes.length} vị quân chủ — anh em ruột cùng cha xếp ngang hàng) thuộc ${shortDyn} trong lịch sử ${country.name}.`,
            historicalOverview:
              ms.highlights || country.feudalDynastiesSummary,
            relatedWarIds: [],
            nodes,
          };
          draftTree.relatedWarIds = resolveRelatedWarsForDynasty(
            draftTree,
            country.relatedWarIds || []
          );
          countryTrees.push(draftTree);
        }
      }
    }

    // Complete monarch lineage overrides for stitched buckets that previously only had 2-3 summary monarchs
    const COMPLETE_BUCKET_MONARCHS: Record<
      string,
      Array<{
        name: string;
        reign: string;
        title: string;
        kinship?: string;
        achievement: string;
      }>
    > = {
      'dyn-vnm-phu-nam': [
        { name: 'Hỗn Điền (Kaundinya I)', reign: 'Thế kỷ 1 SCN', title: 'Quốc vương Khai quốc Vương quốc Phù Nam', kinship: 'Thủy tổ lập quốc Phù Nam kết duyên cùng Nữ vương bản địa Liễu Diệp', achievement: 'Mở đầu vương quyền Ấn hóa tại hạ lưu sông Cửu Long và cảng thị Óc Eo.' },
        { name: 'Nữ Vương Liễu Diệp (Soma)', reign: 'Thế kỷ 1 SCN', title: 'Nữ vương Bản địa Đồng Khai sáng Phù Nam', kinship: 'Hoàng hậu đồng trị của Quốc vương Hỗn Điền (xếp ngang hàng)', achievement: 'Biểu tượng mẫu hệ bản địa kết hợp văn minh hàng hải Ấn Độ Dương – Biển Đông.' },
        { name: 'Hỗn Bàn Huống', reign: 'Thế kỷ 2 SCN (~127 – 217)', title: 'Quốc vương Thống nhất 7 Ấp Thành Phù Nam', kinship: 'Hậu duệ trực hệ của Hỗn Điền & Nữ vương Liễu Diệp', achievement: 'Thu phục các tiểu ấp lân cận lập thành vương quốc liên bang rộng lớn và cử Đại tướng Phạm Sư Mạn phụ chính.' },
        { name: 'Đại Đế Phạm Sư Mạn (Sri Mara)', reign: '~220 – 230', title: 'Phù Nam Đại Vương Mở rộng Đế chế Hải thương', kinship: 'Đại tướng được quốc dân suy tôn nối ngôi sau Hỗn Bàn Đề', achievement: 'Đóng đại hạm đội thuyền buồm vượt vịnh Thái Lan mở rộng ảnh hưởng Phù Nam tới bán đảo Mã Lai.' },
        { name: 'Phạm Chuyên (Phạm Tầm)', reign: '~240 – 287', title: 'Quốc vương Mở Bang giao Sứ đoàn Ấn Độ & Đông Ngô', kinship: 'Cháu gọi Phạm Sư Mạn bằng cậu (tiếp nối sau Phạm Kim Sinh)', achievement: 'Đón hai sứ thần Khang Thái – Chu Ứng từ Đông Ngô sang chép sách "Phù Nam Dị Vật Chí" và cử sứ sang tận vương triều Murunda Ấn Độ.' },
        { name: 'Kiều Trần Như II (Kaundinya II)', reign: 'Đầu Thế kỷ 5 (~410 – 434)', title: 'Quốc vương Hoàn thiện Luật pháp & Chữ Phạn Phù Nam', kinship: 'Quốc vương cải cách thể chế Ấn hóa sâu rộng tại Đặc Mục', achievement: 'Đưa bộ máy hành chính, văn khắc chữ Phạn và đạo Bà-la-môn – Phật giáo Óc Eo vào thời kỳ hưng thịnh.' },
        { name: 'Kiều Trần Như Xà Da Bạt Ma (Kaundinya Jayavarman)', reign: '484 – 514', title: 'Quốc vương Thời Hoàng kim Thương cảng Óc Eo', kinship: 'Hậu duệ dòng Kiều Trần Như II', achievement: 'Cử cao tăng Nagasena và Man Đạt Đa La mang kinh văn Phật giáo sang Nam Tề – Lương; phát triển cực thịnh đô thị kênh đào Óc Eo.' },
        { name: 'Lưu Đà Bạt Ma (Rudravarman)', reign: '514 – ~550', title: 'Quốc vương Cuối thời Cực thịnh Thống nhất Phù Nam', kinship: 'Trưởng nam của Kaundinya Jayavarman', achievement: 'Sáu lần cử sứ bộ giao thương với nhà Lương và để lại bi ký Phạn ngữ Tháp Mười trước khi Chân Lạp trỗi dậy từ trung lưu Mekong.' },
      ],
      'dyn-ind-sikh-empire': [
        { name: 'Maharaja Ranjit Singh ("Sư tử Xứ Punjab")', reign: '1799 / 1801 – 1839', title: 'Hoàng đế Khai sáng Đế chế Sikh', kinship: 'Người thống nhất 12 liên minh Sikh Misls tại kinh đô Lahore', achievement: 'Xây dựng quân đội chính quy hiện đại Fauj-i-Khas, thống nhất toàn vùng Ngũ Hà từ sông Sutlej đến đèo Khyber và Kashmir.' },
        { name: 'Maharaja Kharak Singh', reign: '06 – 10/1839', title: 'Maharaja Đời thứ 2 Đế chế Sikh', kinship: 'Trưởng nam của Maharaja Ranjit Singh', achievement: 'Kế vị vua cha tại thành Lahore mùa hè năm 1839.' },
        { name: 'Maharaja Sher Singh', reign: '1841 – 1843', title: 'Maharaja Đời thứ 5 Đế chế Sikh', kinship: 'Em trai cùng cha với Kharak Singh (Con thứ Ranjit Singh — xếp ngang hàng)', achievement: 'Tái lập kỷ luật quân đoàn Khalsa tại Lahore trong giai đoạn biến động hậu Ranjit Singh.' },
        { name: 'Maharaja Duleep Singh', reign: '1843 – 1849', title: 'Maharaja Cuối cùng Của Đế chế Sikh', kinship: 'Con út của Maharaja Ranjit Singh (Em cùng cha với Kharak Singh & Sher Singh — xếp ngang hàng)', achievement: 'Lên ngôi lúc 5 tuổi dưới quyền nhiếp chính của Thái hậu Jind Kaur; sau hai cuộc Chiến tranh Anh – Sikh (1845–1849) đế chế bị Công ty Đông Ấn Anh sáp nhập.' },
        { name: 'Maharaja Nau Nihal Singh', reign: '10/1839 – 11/1840', title: 'Maharaja Đời thứ 3 Đế chế Sikh', kinship: 'Con trai duy nhất của Maharaja Kharak Singh (Cháu nội Ranjit Singh)', achievement: 'Ông hoàng trẻ tài năng chỉnh đốn tài chính và biên phòng Ladakh – Baltistan trước khi tử nạn đột ngột năm 1840.' },
      ],
      'dyn-esp-umayyad-cordoba': [
        { name: 'Abd al-Rahman I ("Chim Ưng Xứ Quraysh")', reign: '756 – 788', title: 'Emir Khai sáng Tiểu vương quốc Córdoba', kinship: 'Hoàng tôn nhà Umayyad Damascus vượt sa mạc dựng nghiệp tại Iberia', achievement: 'Thiết lập vương triều Umayyad độc lập tại Al-Andalus và khởi công Đại Thánh đường Mezquita de Córdoba năm 785.' },
        { name: 'Hisham I', reign: '788 – 796', title: 'Emir Đời thứ 2 Córdoba', kinship: 'Con trai của Abd al-Rahman I', achievement: 'Hoàn thành tháp giáo đường đầu tiên của Đại Thánh đường Córdoba và mở trường dạy tiếng Ả Rập.' },
        { name: 'Al-Hakam I', reign: '796 – 822', title: 'Emir Đời thứ 3 Córdoba', kinship: 'Con trai của Hisham I', achievement: 'Củng cố quân đội thường trực và lực lượng hải quân tuần tra Tây Địa Trung Hải.' },
        { name: 'Abd al-Rahman II', reign: '822 – 852', title: 'Emir Bảo trợ Khoa học & Âm nhạc Ziryab', kinship: 'Con trai của Al-Hakam I', achievement: 'Đánh lui thuyền chiến Viking tấn công Sevilla (844), mở rộng Đại Thánh đường Córdoba và bảo trợ nghệ thuật, thiên văn học.' },
        { name: 'Muhammad I', reign: '852 – 886', title: 'Emir Đời thứ 5 Córdoba', kinship: 'Con trai của Abd al-Rahman II', achievement: 'Xây dựng hệ thống pháo đài phòng thủ vùng biên giới Thượng (gồm thành lũy Madrid sơ khai – Mayrit).' },
        { name: 'Abdullah ibn Muhammad', reign: '888 – 912', title: 'Emir Đời thứ 7 Córdoba', kinship: 'Con trai của Muhammad I (kế vị anh ruột Al-Mundhir)', achievement: 'Ông nội trực tiếp truyền ngôi cho vị Khalip vĩ đại Abd al-Rahman III.' },
        { name: 'Abd al-Rahman III al-Nasir', reign: '912 – 961 (Xưng Khalip năm 929)', title: 'Đại Khalip Đầu tiên Của Đế chế Córdoba', kinship: 'Cháu nội của Emir Abdullah (Con Hoàng tử Muhammad)', achievement: 'Tuyên bố thành lập Đế chế Khalip Córdoba năm 929, xây cung thành hoàng gia Madinat al-Zahra biến Córdoba thành đô thị văn minh bậc nhất châu Âu thế kỷ 10.' },
        { name: 'Al-Hakam II al-Mustansir', reign: '961 – 976', title: 'Khalip Học giả Đời thứ 2 Córdoba', kinship: 'Trưởng nam của Khalip Abd al-Rahman III', achievement: 'Xây dựng Đại thư viện Hoàng gia Córdoba chứa hơn 400.000 cuốn sách chép tay về toán học, triết học Hy Lạp – Ả Rập, y học.' },
        { name: 'Hisham II al-Mu\'ayyad', reign: '976 – 1009 & 1010 – 1013', title: 'Khalip Đời thứ 3 Córdoba (Thời Tể tướng Almanzor)', kinship: 'Con trai của Khalip Al-Hakam II', achievement: 'Trị vì trên danh nghĩa trong khi Tể tướng Almanzor mở hơn 50 chiến dịch quân sự trước khi nội chiến Fitna dẫn tới thời kỳ phân liệt Taifa năm 1031.' },
      ],
      'dyn-esp-nasrid-granada': [
        { name: 'Muhammad I ibn al-Ahmar (al-Ghalib)', reign: '1232 / 1238 – 1273', title: 'Sultan Khai lập Vương quốc Granada & Khởi dựng Alhambra', kinship: 'Thủy tổ Vương triều Nasrid tại Granada', achievement: 'Định đô tại Granada năm 1238 và đặt nền móng xây dựng quần thể Cung điện Đỏ Alhambra cùng hệ thống dẫn nước từ núi Sierra Nevada.' },
        { name: 'Muhammad II al-Faqih', reign: '1273 – 1302', title: 'Sultan Đời thứ 2 Vương triều Nasrid', kinship: 'Con trai của Sultan Muhammad I', achievement: 'Cân bằng ngoại giao khéo léo giữa Vương quốc Castile và Vương triều Marinid Bắc Phi để bảo vệ nền độc lập Granada.' },
        { name: 'Ismail I', reign: '1314 – 1325', title: 'Sultan Đời thứ 5 Vương triều Nasrid', kinship: 'Cháu ngoại Muhammad II (nhánh tông thất Nasrid đồng tộc)', achievement: 'Đại thắng quân Castile tại trận Vega de Granada (1319) và sớm ứng dụng hỏa khí pháo binh công thành.' },
        { name: 'Yusuf I', reign: '1333 – 1354', title: 'Sultan Kiến tạo Cung Comares & Đại học Madrasah Granada', kinship: 'Con trai của Sultan Ismail I', achievement: 'Sáng lập Đại học Yusufiyya (1349) tại Granada và xây dựng Tháp Comares cùng Cổng Công Lý tráng lệ trong cung Alhambra.' },
        { name: 'Muhammad V al-Ghani Billah', reign: '1354 – 1359 & 1362 – 1391', title: 'Sultan Thời Hoàng kim Đỉnh cao Nghệ thuật Alhambra', kinship: 'Trưởng nam của Sultan Yusuf I', achievement: 'Kiến tạo kiệt tác Sân Sư Tử (Patio de los Leones) tại Alhambra và trọng dụng sử gia – học giả lỗi lạc Ibn al-Khatib.' },
        { name: 'Abu l-Hasan Ali (Muley Hacén)', reign: '1464 – 1482 & 1483 – 1485', title: 'Sultan Hậu kỳ Vương quốc Granada', kinship: 'Hậu duệ trực hệ dòng Muhammad V', achievement: 'Chỉ huy cuộc kháng cự quân sự giai đoạn đầu Chiến tranh Granada chống liên quân Ferdinand – Isabella.' },
        { name: 'Muhammad XII (Boabdil)', reign: '1482 – 1483 & 1487 – 02/01/1492', title: 'Sultan Cuối cùng Của Granada & Của Al-Andalus', kinship: 'Con trai của Sultan Abu l-Hasan Ali', achievement: 'Sau cuộc vây hãm kéo dài, ngày 02/01/1492 trao chìa khóa thành Granada để bảo toàn sinh mạng cư dân và bảo toàn nguyên vẹn cung điện Alhambra, khép lại gần 8 thế kỷ Hồi giáo Iberia.' },
      ],
    };

    // Materialize all stitched sub-dynasty buckets for this country
    for (const bucket of stitchedBuckets.values()) {
      if (bucket.monarchs.length === 0) continue;
      const treeId = `dyn-${bucket.key}`;
      const overrideList = COMPLETE_BUCKET_MONARCHS[treeId];
      const firstReign = overrideList
        ? overrideList[0]?.reign || ''
        : bucket.monarchs[0]?.reign || '';
      const lastReign = overrideList
        ? overrideList[overrideList.length - 1]?.reign || ''
        : bucket.monarchs[bucket.monarchs.length - 1]?.reign || '';
      const firstStartPart = firstReign.split(/[–-]/)[0].trim();
      const firstWithEra =
        /TCN/i.test(firstReign) && !/TCN/i.test(firstStartPart)
          ? `${firstStartPart} TCN`
          : firstStartPart;
      const periodStr =
        firstReign && lastReign
          ? `${firstWithEra} – ${
              lastReign.includes('2026')
                ? '12/2026'
                : lastReign.split(/[–-]/).pop()?.trim() || lastReign
            }`
          : bucket.periods[0] || 'Lịch sử Quân chủ';

      const nodes = buildGenerationalNodesFromMonarchs(
        treeId,
        iso,
        overrideList
          ? overrideList
          : bucket.monarchs.map((m) => ({
              name: m.name,
              reign: m.reign,
              title: m.title,
              achievement: m.achievement,
            }))
      );

      const cleanBucketCap = resolveCleanHistoricalCapital(
        iso,
        treeId,
        bucket.title,
        bucket.capital,
        country.capital
      );
      const bucketTree: RoyalGenealogyTree = {
        id: treeId,
        title: bucket.title,
        shortTitle: bucket.shortTitle,
        countryIso: iso,
        countryName: country.name,
        flagUrl: country.flagUrl,
        subregion: country.subregion,
        regionCategory: regionCat,
        periodDisplay: periodStr,
        chronologyOrder: parseHistoricalYear(firstWithEra || firstReign || periodStr),
        capitalDisplay: cleanBucketCap,
        accentHex: pickAccentHex(treeId),
        successionRuleSummary: `Phả hệ truyền thừa theo huyết thống gồm đầy đủ ${nodes.length} vị quân chủ & hoàng thân (xếp tầng cha – con & xếp ngang anh chị em cùng cha) của ${bucket.shortTitle} (${country.name}).`,
        historicalOverview: country.feudalDynastiesSummary,
        relatedWarIds: [],
        nodes,
      };
      bucketTree.relatedWarIds = resolveRelatedWarsForDynasty(
        bucketTree,
        country.relatedWarIds || []
      );
      countryTrees.push(bucketTree);
    }

    // Append any remaining curated deep trees belonging to this country (e.g. Bonaparte for FRA, Mongol Empire for MNG)
    for (const cur of ROYAL_GENEALOGIES) {
      if (cur.countryIso === iso && !usedCuratedIds.has(cur.id)) {
        usedCuratedIds.add(cur.id);
        countryTrees.push(
          enrichCuratedTreePortraits({
            ...cur,
            countryName: country.name,
            flagUrl: country.flagUrl,
            subregion: country.subregion,
            regionCategory: regionCat,
            isDeepMultiBranch: true,
            chronologyOrder: parseHistoricalYear(cur.periodDisplay),
          })
        );
      }
    }

    // Append supplemental dynasty trees for this country (expanding any multi-king item into 1-king-per-box!)
    const countrySupplements = supplementsByIso.get(iso) || [];
    for (const sup of countrySupplements) {
      const expandedMonarchs = expandSingleMonarchPerBox(sup.monarchs);
      const nodes = buildGenerationalNodesFromMonarchs(
        sup.id,
        iso,
        expandedMonarchs.map((m) => ({
          name: m.name,
          reign: m.reign,
          title: m.title,
          kinship: m.kinship,
          achievement: m.highlights,
        }))
      );

      const supTree: RoyalGenealogyTree = {
        id: sup.id,
        title: sup.title,
        shortTitle: sup.shortTitle,
        countryIso: iso,
        countryName: country.name,
        flagUrl: country.flagUrl,
        subregion: country.subregion,
        regionCategory: regionCat,
        periodDisplay: sup.periodDisplay,
        chronologyOrder: sup.startYear,
        capitalDisplay: sup.capitalDisplay,
        accentHex: pickAccentHex(sup.id),
        successionRuleSummary: sup.successionRule,
        historicalOverview: sup.overview,
        relatedWarIds: [],
        nodes,
      };
      supTree.relatedWarIds = resolveRelatedWarsForDynasty(
        supTree,
        country.relatedWarIds || []
      );
      countryTrees.push(supTree);
    }

    // Post-process period strings, exact chronology overrides, and unique dynasty-specific historical overviews (banning any A → B → C chains!)
    const rawOverviewCounts = new Map<string, number>();
    for (const t of countryTrees) {
      const key = (t.historicalOverview || '').trim();
      rawOverviewCounts.set(key, (rawOverviewCounts.get(key) || 0) + 1);
    }

    for (const t of countryTrees) {
      t.polityKind = 'dynasty';
      t.periodDisplay = normalizeDynastyPeriodString(t.id, t.periodDisplay);
      if (DYNASTY_CHRONOLOGY_ORDER_OVERRIDES[t.id] !== undefined) {
        t.chronologyOrder = DYNASTY_CHRONOLOGY_ORDER_OVERRIDES[t.id];
      }
      const rawOv = (t.historicalOverview || '').trim();
      t.historicalOverview = resolveSpecificDynastyOverview({
        treeId: t.id,
        countryIso: iso,
        countryName: country.name,
        title: t.title,
        shortTitle: t.shortTitle,
        periodDisplay: t.periodDisplay,
        capitalDisplay: t.capitalDisplay,
        candidateOverview: rawOv,
        countryFeudalChain: country.feudalDynastiesSummary,
        nodes: t.nodes,
        isSharedMilestoneText: (rawOverviewCounts.get(rawOv) || 0) > 1,
      });
    }

    // Sort this country's feudal/royal dynasties strictly chronologically
    countryTrees.sort(compareCountryDynastyOrder);

    // Append Post-Feudal / Modern & Contemporary Heads of State, Presidents, Chairmen, General Secretaries & Prime Ministers (up to 12/2026) right AFTER the feudal dynasties!
    const modernTrees = buildModernLeadershipTreesForCountry({
      country,
      regionCat,
      existingDynastyTrees: countryTrees,
      isStrictlyDynasticMonarchFn: isStrictlyDynasticMonarch,
      pickAccentHexFn: pickAccentHex,
      resolveWarsFn: resolveRelatedWarsForDynasty,
    });

    finalTrees.push(...countryTrees, ...modernTrees);
  }

  // Put Vietnam's complete sequence of dynasties first when viewing All World, followed by major Asian, European, African, American, Oceanian countries
  finalTrees.sort((a, b) => {
    if (a.countryIso === 'VNM' && b.countryIso !== 'VNM') return -1;
    if (b.countryIso === 'VNM' && a.countryIso !== 'VNM') return 1;
    if (a.countryIso === b.countryIso) {
      return compareCountryDynastyOrder(a, b);
    }
    return a.countryName.localeCompare(b.countryName, 'vi');
  });

  cachedAllWorldTrees = finalTrees;
  return finalTrees;
}

export function getGenealogyTreesForCountry(
  countryIso: string
): RoyalGenealogyTree[] {
  const upper = countryIso.toUpperCase();
  return getAllWorldGenealogyTrees().filter((t) => t.countryIso === upper);
}

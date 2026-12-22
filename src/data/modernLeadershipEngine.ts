import type {
  CountryHistoryRecord,
  PeriodRulerRecord,
} from './worldCountriesHistory';
import type {
  GenealogyNodeRecord,
  GenealogyRegionCategory,
  RoyalGenealogyTree,
  SuccessionMode,
} from './royalGenealogies';
import {
  MONARCH_META_BY_ISO_NAME,
} from './monarchBloodlinesAndPortraits';
import { normalizeDynastyPeriodString } from './dynastyHistoricalOverviews';
import { normalizeSearchVi, parsePeriodRangeVi } from '../utils/yearParser';

/**
 * Danh sách bổ sung đầy đủ các đời Tổng Bí thư Đảng Cộng sản Việt Nam giai đoạn 1930 – 1976
 * để kết hợp với danh sách 1976 – 12/2026 thành chuỗi Tổng Bí thư trọn vẹn không gián đoạn (1930 – 12/2026).
 */
const VNM_PRE_1976_GENERAL_SECRETARIES: PeriodRulerRecord[] = [
  {
    name: 'Tổng Bí thư Trần Phú',
    reign: '10/1930 – 04/1931',
    title: 'Tổng Bí thư Đầu tiên của Đảng Cộng sản Đông Dương',
    achievement:
      'Khởi thảo Luận cương Chính trị tháng 10/1930 và câu nói bất hủ "Hãy giữ vững chí khí chiến đấu!".',
  },
  {
    name: 'Tổng Bí thư Lê Hồng Phong',
    reign: '03/1935 – 07/1936',
    title: 'Tổng Bí thư Ban Chấp hành Trung ương Đảng (Đại hội I tại Ma Cao)',
    achievement:
      'Ủy viên Ban Chấp hành Quốc tế Cộng sản, khôi phục hệ thống tổ chức Đảng trên cả nước sau cao trào 1930–1931.',
  },
  {
    name: 'Tổng Bí thư Hà Huy Tập',
    reign: '07/1936 – 03/1938',
    title: 'Tổng Bí thư Lãnh đạo Cao trào Dân chủ 1936 – 1939',
    achievement:
      'Chỉ đạo chuyển hướng đấu tranh công khai, báo chí cách mạng và phong trào Đông Dương Đại hội.',
  },
  {
    name: 'Tổng Bí thư Nguyễn Văn Cừ',
    reign: '03/1938 – 01/1940',
    title: 'Tổng Bí thư Trẻ tuổi Nhất (26 tuổi) — Tác giả "Tự Chỉ Trích"',
    achievement:
      'Chủ trì Hội nghị Trung ương 6 (11/1939) chuyển hướng chiến lược đặt nhiệm vụ giải phóng dân tộc lên hàng đầu.',
  },
  {
    name: 'Tổng Bí thư Trường Chinh (Đặng Xuân Khu — Lần 1)',
    reign: '05/1941 – 10/1956',
    title: 'Tổng Bí thư Thời Tổng Khởi nghĩa Tháng Tám & Kháng chiến Chống Pháp',
    achievement:
      'Chắp bút Chỉ thị "Nhật – Pháp bắn nhau và hành động của chúng ta", Đề cương Văn hóa Việt Nam (1943) và "Kháng chiến nhất định thắng lợi".',
  },
  {
    name: 'Chủ tịch Hồ Chí Minh (Kiêm Tổng Bí thư)',
    reign: '10/1956 – 09/1960',
    title: 'Chủ tịch Đảng Kiêm Tổng Bí thư Ban Chấp hành Trung ương Đảng Lao động Việt Nam',
    achievement:
      'Trực tiếp kiêm nhiệm chức vụ Tổng Bí thư lãnh đạo khôi phục kinh tế miền Bắc và mở đường chi viện cách mạng miền Nam (Nghị quyết 15 năm 1959).',
  },
];

function cleanLeaderIdentityKey(name: string): string {
  return normalizeSearchVi(
    name
      .replace(
        /^(quốc vương đương nhiệm|thiên hoàng đương nhiệm|tổng thống đương nhiệm|thủ tướng đương nhiệm|tổng thống quốc phụ hiện đại|đại tướng|thượng tướng|thiếu tướng|thống chế|đô đốc|chủ tịch|tổng bí thư|thủ tướng|tổng thống|quốc vương|hoàng đế|nữ thủ tướng đầu tiên|nữ tổng thống|bác sĩ|hồng y|giáo hoàng)\s+/i,
        ''
      )
      .split('(')[0]
      .trim()
  );
}

function isPlaceholderLeaderEntry(m: PeriodRulerRecord): boolean {
  const n = (m.name || '').trim();
  if (!n || n.length < 3) return true;
  if (
    /^(bí thư thứ nhất|tổng thống|thủ tướng|toàn quyền|hội đồng quân sự|chính phủ lâm thời)$/i.test(
      n
    )
  ) {
    return true;
  }
  return false;
}

function classifyModernLeaderMode(
  idx: number,
  total: number,
  m: PeriodRulerRecord
): SuccessionMode {
  const comb = `${m.name} ${m.title}`;
  if (
    /(nữ tổng thống|nữ thủ tướng|bà\s|margaret thatcher|angela merkel|giorgia meloni|indira gandhi|droupadi murmu|park geun-hye|tsai ing-wen|jacinda ardern|corazon aquino|megawati|aung san suu kyi|benazir bhutto|sheikh hasina|dilma rousseff|cristina fernández|claudia sheinbaum|sanae takaichi)/i.test(
      comb
    )
  ) {
    return 'female-sovereign';
  }
  if (idx === 0 || /(lập quốc|sáng lập|đầu tiên|quốc phụ)/i.test(comb)) {
    return 'founder';
  }
  if (/(đương nhiệm|đương vị|12\/2026|–\s*2026)/i.test(`${m.reign} ${m.title}`)) {
    return 'retired-emperor-or-prince';
  }
  if (/(đảo chính|lâm thời|quân sự|bị ám sát)/i.test(`${comb} ${m.achievement}`)) {
    return 'coup-or-turmoil';
  }
  if (idx === total - 1 && !/2026|đương nhiệm/i.test(`${m.reign} ${m.title}`)) {
    return 'abdication-transition';
  }
  return 'father-to-son';
}

function lookupModernLeaderPortrait(
  iso: string,
  leaderName: string
): string | undefined {
  const clean = normalizeSearchVi(leaderName.split('(')[0]).trim();
  const stripped = cleanLeaderIdentityKey(leaderName);
  const isoUpper = iso.toUpperCase();
  const hit =
    MONARCH_META_BY_ISO_NAME[`${isoUpper}::${clean}`] ||
    MONARCH_META_BY_ISO_NAME[`${isoUpper}::${stripped}`];
  return hit?.img;
}

/**
 * Xây dựng các nút lãnh đạo tuần tự (xếp thành các hàng ngang 4 vị / giai đoạn theo đúng thứ tự nhiệm kỳ)
 * cho các chính thể cận – hiện đại (Tổng thống, Chủ tịch nước, Tổng Bí thư, Thủ tướng, Lãnh tụ...).
 */
function buildSequentialModernNodes(
  treeId: string,
  iso: string,
  leaders: PeriodRulerRecord[],
  rolePrefixLabel: string
): GenealogyNodeRecord[] {
  const ROW_SIZE = 4;
  return leaders.map((m, idx) => {
    const rowNum = Math.floor(idx / ROW_SIZE) + 1;
    const prevNodeId = idx > 0 ? `${treeId}-n${idx}` : undefined;
    let cleanReign = (m.reign || 'Thời kỳ Cận – Hiện đại')
      .replace(/\(Đương nhiệm\s*\/\s*Cuối kỳ\)/gi, '(Đương nhiệm đến 12/2026)')
      .trim();
    if (/^Từ\s+(\d{4})\s*\(Đương nhiệm/i.test(cleanReign)) {
      cleanReign = cleanReign.replace(
        /^Từ\s+(\d{4}).*$/i,
        '$1 – 12/2026 (Đương nhiệm)'
      );
    }

    const portraitFromName = lookupModernLeaderPortrait(iso, m.name);
    const prevLeaderName = idx > 0 ? leaders[idx - 1].name : null;

    return {
      id: `${treeId}-n${idx + 1}`,
      generation: rowNum,
      throneOrder: `${rolePrefixLabel} #${idx + 1}`,
      name: m.name,
      personalOrTempleName: m.title || 'Nguyên thủ / Lãnh đạo Quốc gia',
      reignOrRolePeriod: cleanReign,
      parentNodeId: prevNodeId,
      portraitUrl: portraitFromName,
      relationToParent: prevLeaderName
        ? `Kế nhiệm / Tiếp nối sau nhiệm kỳ của ${prevLeaderName}`
        : 'Lãnh tụ khai sáng / Nguyên thủ mở đầu giai đoạn chính thể',
      successionMode: classifyModernLeaderMode(idx, leaders.length, m),
      highlights:
        m.achievement ||
        `${m.name} (${m.title}) giữ trọng trách lãnh đạo quốc gia giai đoạn ${cleanReign}.`,
    };
  });
}

function inferRolePrefixLabel(title: string, leaders: PeriodRulerRecord[]): string {
  const sample = `${title} ${leaders
    .slice(0, 5)
    .map((l) => l.title)
    .join(' ')}`;
  if (/tổng bí thư/i.test(title)) return 'Tổng Bí thư';
  if (/chủ tịch nước/i.test(title)) return 'Chủ tịch nước';
  if (/thủ tướng/i.test(title) && !/tổng thống/i.test(title)) return 'Thủ tướng';
  if (/tổng thống/i.test(title) && !/thủ tướng/i.test(title)) return 'Tổng thống';
  if (/lãnh tụ|xô viết/i.test(title)) return 'Lãnh đạo';
  if (/tổng thống/i.test(sample) && !/thủ tướng|chủ tịch/i.test(sample)) {
    return 'Tổng thống';
  }
  return 'Nhiệm kỳ';
}

/**
 * Sinh các sơ đồ Kế nhiệm Nguyên thủ, Lãnh tụ, Tổng thống, Chủ tịch nước, Tổng Bí thư, Thủ tướng
 * thời Cận – Hiện đại (cập nhật tới 12/2026) nối tiếp ngay sau chuỗi Vương triều phong kiến cho TẤT CẢ 242 quốc gia.
 */
export function buildModernLeadershipTreesForCountry(params: {
  country: CountryHistoryRecord;
  regionCat: GenealogyRegionCategory;
  existingDynastyTrees: RoyalGenealogyTree[];
  isStrictlyDynasticMonarchFn: (
    m: PeriodRulerRecord,
    groupName: string,
    stage: CountryHistoryRecord['timeline'][number]['stageCategory']
  ) => boolean;
  pickAccentHexFn: (seed: string) => string;
  resolveWarsFn: (
    tree: RoyalGenealogyTree,
    countryWarIds: string[]
  ) => string[];
}): RoyalGenealogyTree[] {
  const {
    country,
    regionCat,
    existingDynastyTrees,
    isStrictlyDynasticMonarchFn,
    pickAccentHexFn,
    resolveWarsFn,
  } = params;

  const iso = country.id;
  const out: RoyalGenealogyTree[] = [];

  // Build set of monarch names already shown in royal/feudal dynasty trees of this country
  const placedMonarchKeys = new Set<string>();
  for (const dt of existingDynastyTrees) {
    for (const n of dt.nodes) {
      placedMonarchKeys.add(cleanLeaderIdentityKey(n.name));
      // Also grab parenthesized personal/regnal name
      const pMatch = n.name.match(/\(([^)]+)\)/);
      if (pMatch) {
        placedMonarchKeys.add(normalizeSearchVi(pMatch[1].split('—')[0].trim()));
      }
    }
  }

  // Base chronology anchor strictly AFTER all feudal/royal dynasties of this country
  const maxDynastyOrder = existingDynastyTrees.reduce(
    (mx, t) => Math.max(mx, t.chronologyOrder ?? 0),
    1900
  );
  const modernAnchorBase = Math.max(9000, maxDynastyOrder + 100);

  // =========================================================================
  // CASE A: VIỆT NAM — Tách riêng rõ ràng VNDCCH (1945–1976), Miền Nam (1949–1975),
  // Tổng Bí thư ĐCSVN (1930–12/2026), Chủ tịch nước (1976–12/2026) & Thủ tướng (1976–12/2026)
  // =========================================================================
  if (iso === 'VNM') {
    let subIdx = 0;
    for (const ms of country.timeline) {
      if (
        ms.stageCategory !== 'modern-20c' &&
        ms.stageCategory !== 'contemporary-2026'
      ) {
        continue;
      }
      for (const d of ms.dynasties || []) {
        subIdx++;
        const isGenSec = /tổng bí thư/i.test(d.dynastyName);
        const rawList = isGenSec
          ? [...VNM_PRE_1976_GENERAL_SECRETARIES, ...d.monarchs]
          : d.monarchs;
        const cleanLeaders = rawList.filter((m) => !isPlaceholderLeaderEntry(m));
        if (cleanLeaders.length === 0) continue;

        const treeId = isGenSec
          ? 'mod-vnm-general-secretaries'
          : /chủ tịch nước/i.test(d.dynastyName)
          ? 'mod-vnm-presidents'
          : /thủ tướng/i.test(d.dynastyName)
          ? 'mod-vnm-prime-ministers'
          : /phía nam vĩ tuyến 17/i.test(d.dynastyName)
          ? 'mod-vnm-south-1949-1975'
          : `mod-vnm-${subIdx}`;

        const shortTitle = isGenSec
          ? 'Tổng Bí thư ĐCSVN (1930 – 12/2026)'
          : /chủ tịch nước/i.test(d.dynastyName)
          ? 'Chủ tịch nước CHXHCN Việt Nam (1976 – 12/2026)'
          : /thủ tướng/i.test(d.dynastyName)
          ? 'Thủ tướng Chính phủ Việt Nam (1976 – 12/2026)'
          : /dân chủ cộng hòa/i.test(d.dynastyName)
          ? 'Việt Nam Dân chủ Cộng hòa & CPCMLTMN (1945–1976)'
          : 'Các Chính thể Miền Nam Thời Chia Cắt (1949–1975)';

        const fullTitle = isGenSec
          ? 'Đảng Cộng Sản Việt Nam — Đầy Đủ Toàn Bộ Các Đời Tổng Bí Thư Từ Trần Phú Đến Đại Tướng Tô Lâm (1930 – 12/2026)'
          : d.dynastyName;

        const periodDisplay = isGenSec
          ? '10/1930 – 12/2026'
          : d.period || ms.period;

        const capitalDisplay = /phía nam vĩ tuyến 17/i.test(d.dynastyName)
          ? 'Sài Gòn (1949 – 30/04/1975)'
          : /dân chủ cộng hòa/i.test(d.dynastyName)
          ? 'Thủ đô Hà Nội & Căn cứ địa Việt Bắc (1946–1954)'
          : 'Thủ đô Hà Nội';

        const overview = isGenSec
          ? 'Hệ thống kế nhiệm đầy đủ các đời Tổng Bí thư Ban Chấp hành Trung ương Đảng Cộng sản Việt Nam xuyên suốt từ Hội nghị thành lập năm 1930 (Tổng Bí thư đầu tiên Trần Phú), Cách mạng Tháng Tám, hai cuộc kháng chiến giải phóng dân tộc, công cuộc Đổi Mới 1986 đến kỷ nguyên vươn mình của dân tộc dưới sự lãnh đạo của Tổng Bí thư Tô Lâm (12/2026).'
          : /chủ tịch nước/i.test(d.dynastyName)
          ? 'Danh sách đầy đủ từng vị Chủ tịch nước Cộng hòa Xã hội Chủ nghĩa Việt Nam (Nguyên thủ quốc gia đại diện nước CHXHCN Việt Nam về đối nội và đối ngoại) từ ngày thống nhất đất nước về mặt nhà nước 02/07/1976 (Chủ tịch Tôn Đức Thắng) đến Chủ tịch nước đương nhiệm Lương Cường (12/2026).'
          : /thủ tướng/i.test(d.dynastyName)
          ? 'Danh sách đầy đủ các đời Thủ tướng Chính phủ (và Chủ tịch Hội đồng Bộ trưởng giai đoạn 1981–1992) đứng đầu cơ quan hành pháp cao nhất của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam từ Thủ tướng Phạm Văn Đồng đến Thủ tướng đương nhiệm Phạm Minh Chính (12/2026).'
          : /dân chủ cộng hòa/i.test(d.dynastyName)
          ? 'Giai đoạn mở đầu kỷ nguyên độc lập hiện đại của dân tộc Việt Nam từ ngày Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập 02/09/1945 tại Quảng trường Ba Đình khai sinh nước Việt Nam Dân chủ Cộng hòa, cùng Mặt trận Dân tộc Giải phóng và Chính phủ Cách mạng Lâm thời Cộng hòa Miền Nam Việt Nam tiến tới thống nhất non sông năm 1975–1976.'
          : 'Các chính thể tồn tại ở phía Nam vĩ tuyến 17 trong thời kỳ đất nước tạm thời chia cắt (Quốc gia Việt Nam 1949–1955 và Việt Nam Cộng hòa 1955–30/04/1975) trước ngày Chiến dịch Hồ Chí Minh toàn thắng thống nhất đất nước.';

        const roleLbl = inferRolePrefixLabel(fullTitle, cleanLeaders);
        const nodes = buildSequentialModernNodes(
          treeId,
          iso,
          cleanLeaders,
          roleLbl
        );

        const modTree: RoyalGenealogyTree = {
          id: treeId,
          title: fullTitle,
          shortTitle,
          countryIso: iso,
          countryName: country.name,
          flagUrl: country.flagUrl,
          subregion: country.subregion,
          regionCategory: regionCat,
          polityKind: 'modern-leadership',
          periodDisplay,
          chronologyOrder: modernAnchorBase + subIdx,
          capitalDisplay,
          accentHex: '#10b981',
          successionRuleSummary: `Trình tự kế nhiệm chính thể hiện đại (${nodes.length} vị lãnh đạo — cập nhật đến tháng 12/2026) thuộc ${shortTitle}.`,
          historicalOverview: overview,
          relatedWarIds: [],
          nodes,
        };
        modTree.relatedWarIds = resolveWarsFn(
          modTree,
          country.relatedWarIds || []
        );
        out.push(modTree);
      }
    }
    return out;
  }

  // =========================================================================
  // CASE B: HOA KỲ — Hợp nhất đầy đủ toàn bộ 47 Đời Tổng thống (1789 – 12/2026)
  // =========================================================================
  if (iso === 'USA') {
    const usPresidents: PeriodRulerRecord[] = [];
    for (const ms of country.timeline) {
      for (const d of ms.dynasties || []) {
        if (/hợp chúng quốc hoa kỳ/i.test(d.dynastyName)) {
          for (const m of d.monarchs) {
            if (!isPlaceholderLeaderEntry(m)) {
              usPresidents.push(m);
            }
          }
        }
      }
    }
    if (usPresidents.length > 0) {
      const treeId = 'mod-usa-all-presidents';
      const nodes = buildSequentialModernNodes(
        treeId,
        iso,
        usPresidents,
        'Tổng thống'
      );
      const usTree: RoyalGenealogyTree = {
        id: treeId,
        title:
          'Hợp Chúng Quốc Hoa Kỳ — Đầy Đủ Toàn Bộ Các Đời Tổng Thống Từ George Washington Đến Donald J. Trump (1789 – 12/2026)',
        shortTitle: 'Tổng thống Hoa Kỳ (1789 – 12/2026)',
        countryIso: iso,
        countryName: country.name,
        flagUrl: country.flagUrl,
        subregion: country.subregion,
        regionCategory: regionCat,
        polityKind: 'modern-leadership',
        periodDisplay: '30/04/1789 – 12/2026',
        chronologyOrder: modernAnchorBase + 1,
        capitalDisplay:
          'New York (1789–1790) → Philadelphia (1790–1800) → Washington, D.C. (Nhà Trắng, từ 1800)',
        accentHex: '#06b6d4',
        successionRuleSummary:
          'Chế độ Cộng hòa Tổng thống Liên bang theo Hiến pháp 1787: Tổng thống được bầu qua Đại cử tri đoàn theo nhiệm kỳ 4 năm (Tu chính án thứ 22 giới hạn tối đa 2 nhiệm kỳ; Grover Cleveland và Donald J. Trump là hai vị giữ 2 nhiệm kỳ không liên tiếp).',
        historicalOverview:
          'Chuỗi kế nhiệm hiến định liên tục hơn 237 năm của toàn bộ các đời Tổng thống Hợp chúng quốc Hoa Kỳ từ Tổng thống lập quốc George Washington tuyên thệ năm 1789, Abraham Lincoln bảo toàn Liên bang, Franklin D. Roosevelt trong Thế chiến II đến Tổng thống thứ 47 Donald J. Trump đương nhiệm (12/2026).',
        relatedWarIds: [],
        nodes,
      };
      usTree.relatedWarIds = resolveWarsFn(usTree, country.relatedWarIds || []);
      out.push(usTree);
    }
    return out;
  }

  // =========================================================================
  // CASE C: TRUNG QUỐC & NGA — Tách rõ các chế độ hiện đại lớn (Dân Quốc / CHND Trung Hoa; Lâm thời / Liên Xô / Liên bang Nga)
  // =========================================================================
  if (iso === 'CHN' || iso === 'RUS') {
    let subIdx = 0;
    const prcLeaders: PeriodRulerRecord[] = [];
    for (const ms of country.timeline) {
      if (
        ms.stageCategory !== 'modern-20c' &&
        ms.stageCategory !== 'contemporary-2026'
      ) {
        continue;
      }
      for (const d of ms.dynasties || []) {
        if (iso === 'CHN' && /(cộng hòa nhân dân|chnd trung hoa)/i.test(d.dynastyName)) {
          for (const m of d.monarchs) {
            if (!isPlaceholderLeaderEntry(m)) prcLeaders.push(m);
          }
          continue;
        }
        const nonMonarchs = d.monarchs.filter(
          (m) =>
            !isPlaceholderLeaderEntry(m) &&
            !isStrictlyDynasticMonarchFn(m, d.dynastyName, ms.stageCategory)
        );
        if (nonMonarchs.length === 0) continue;
        subIdx++;
        const treeId = `mod-${iso.toLowerCase()}-${subIdx}`;
        const shortTitle =
          iso === 'CHN' && /trung hoa dân quốc/i.test(d.dynastyName)
            ? 'Trung Hoa Dân Quốc Tại Đại Lục (1912–1949)'
            : iso === 'CHN' && /quân phiệt/i.test(d.dynastyName)
            ? 'Thời Quân Phiệt Bắc Dương Dân Quốc (1916–1928)'
            : iso === 'RUS' && /liên xô/i.test(d.dynastyName)
            ? 'Liên bang Xô Viết / Liên Xô (1917 – 1991)'
            : iso === 'RUS' && /liên bang nga/i.test(d.dynastyName)
            ? 'Tổng thống Liên bang Nga (1991 – 12/2026)'
            : 'Chính phủ Lâm thời & Nội chiến Nga (1917–1922)';

        const capDisplay =
          iso === 'CHN' && /trung hoa dân quốc/i.test(d.dynastyName)
            ? 'Nam Kinh (1912) → Bắc Kinh (1912–1928) → Nam Kinh (1928–1949, Trùng Khánh 1937–1945)'
            : iso === 'CHN'
            ? 'Bắc Kinh & Các trấn quân phiệt Bắc Dương'
            : iso === 'RUS' && /lâm thời/i.test(d.dynastyName)
            ? 'Petrograd (Saint Petersburg) & Omsk'
            : 'Điện Kremlin, Thủ đô Moskva';

        const overview =
          iso === 'CHN' && /trung hoa dân quốc/i.test(d.dynastyName)
            ? 'Chính thể Cộng hòa đầu tiên tại châu Á ra đời ngày 01/01/1912 sau Cách mạng Tân Hợi lật đổ nhà Thanh do Quốc phụ Tôn Trung Sơn làm Đại Tổng thống Lâm thời, trải qua chính phủ Bắc Dương tại Bắc Kinh và Chính phủ Quốc dân Nam Kinh của Tưởng Giới Thạch trải qua Kháng chiến chống Nhật tới năm 1949.'
            : iso === 'CHN'
            ? 'Giai đoạn phân liệt quân sự thời đầu Dân Quốc (1916–1928) sau khi Viên Thế Khải qua đời, khi các tập đoàn quân phiệt Trực hệ (Ngô Bội Phú), Hoàn hệ (Đoàn Kỳ Thụy), Phụng hệ (Trương Tác Lâm – Trương Học Lương) thay nhau kiểm soát chính quyền Bắc Kinh trước Chiến dịch Bắc phạt.'
            : iso === 'RUS' && /liên xô/i.test(d.dynastyName)
            ? 'Siêu cường Xã hội Chủ nghĩa đầu tiên trên thế giới ra đời từ Cách mạng Tháng Mười Nga năm 1917 dưới sự lãnh đạo của V.I. Lenin, trải qua công nghiệp hóa và chiến thắng Phát xít trong Thế chiến II, kỷ nguyên chinh phục vũ trụ Sputnik – Gagarin qua 8 thế hệ lãnh đạo tối cao tại Điện Kremlin tới tháng 12/1991.'
            : iso === 'RUS' && /liên bang nga/i.test(d.dynastyName)
            ? 'Hệ thống Nguyên thủ Quốc gia (Tổng thống Liên bang Nga) thời kỳ hậu Xô Viết từ năm 1991 đến tháng 12/2026 tại Điện Kremlin (Moskva): từ Tổng thống đầu tiên Boris Yeltsin qua các nhiệm kỳ của Vladimir Putin và Dmitry Medvedev.'
            : 'Giai đoạn chuyển giao đầy biến động năm 1917–1922 sau Cách mạng Tháng Hai lật đổ Sa hoàng Nicholas II, từ Chính phủ Lâm thời Petrograd (Lvov, Kerensky) đến cuộc Nội chiến Nga giữa Hồng quân Bolshevik và các thống soái Bạch vệ.';

        const roleLbl = inferRolePrefixLabel(d.dynastyName, nonMonarchs);
        const nodes = buildSequentialModernNodes(
          treeId,
          iso,
          nonMonarchs,
          roleLbl
        );

        const orderOffset =
          iso === 'CHN' && /trung hoa dân quốc/i.test(d.dynastyName)
            ? 1
            : iso === 'CHN' && /quân phiệt/i.test(d.dynastyName)
            ? 2
            : subIdx;

        const modTree: RoyalGenealogyTree = {
          id: treeId,
          title: d.dynastyName,
          shortTitle,
          countryIso: iso,
          countryName: country.name,
          flagUrl: country.flagUrl,
          subregion: country.subregion,
          regionCategory: regionCat,
          polityKind: 'modern-leadership',
          periodDisplay: normalizeDynastyPeriodString(
            treeId,
            d.period || ms.period
          ),
          chronologyOrder: modernAnchorBase + orderOffset,
          capitalDisplay: capDisplay,
          accentHex: '#10b981',
          successionRuleSummary: `Trình tự kế nhiệm lãnh đạo chính thể hiện đại (${nodes.length} vị) thuộc ${shortTitle}.`,
          historicalOverview: overview,
          relatedWarIds: [],
          nodes,
        };
        modTree.relatedWarIds = resolveWarsFn(
          modTree,
          country.relatedWarIds || []
        );
        out.push(modTree);
      }
    }

    if (iso === 'CHN' && prcLeaders.length > 0) {
      const treeId = 'mod-chn-prc-leaders';
      const nodes = buildSequentialModernNodes(
        treeId,
        iso,
        prcLeaders,
        'Lãnh đạo'
      );
      const prcTree: RoyalGenealogyTree = {
        id: treeId,
        title:
          'Cộng Hòa Nhân Dân Trung Hoa — Đầy Đủ Thế Hệ Lãnh Tụ, Tổng Bí Thư, Chủ Tịch Nước & Thủ Tướng (1949 – 12/2026)',
        shortTitle: 'CHND Trung Hoa — Lãnh đạo & Chủ tịch (1949 – 12/2026)',
        countryIso: iso,
        countryName: country.name,
        flagUrl: country.flagUrl,
        subregion: country.subregion,
        regionCategory: regionCat,
        polityKind: 'modern-leadership',
        periodDisplay: '01/10/1949 – 12/2026',
        chronologyOrder: modernAnchorBase + 10,
        capitalDisplay: 'Thủ đô Bắc Kinh (Trung Nam Hải & Đại lễ đường Nhân dân)',
        accentHex: '#ef4444',
        successionRuleSummary:
          'Năm thế hệ lãnh đạo trung ương của Cộng hòa Nhân dân Trung Hoa và Đảng Cộng sản Trung Quốc từ ngày lập quốc 01/10/1949 (Mao Trạch Đông → Đặng Tiểu Bình → Giang Trạch Dân → Hồ Cẩm Đào → Tập Cận Bình đến tháng 12/2026).',
        historicalOverview:
          'Toàn bộ các nhà lãnh đạo tối cao, Chủ tịch nước, Tổng Bí thư và Thủ tướng Quốc vụ viện nước Cộng hòa Nhân dân Trung Hoa từ lễ tuyên bố lập quốc trên Thiên An Môn ngày 01/10/1949 của Chủ tịch Mao Trạch Đông – Thủ tướng Chu Ân Lai, bước ngoặt Cải cách Mở cửa 1978 của Đặng Tiểu Bình đưa Trung Quốc thành nền kinh tế lớn thứ hai thế giới đến thời kỳ Chủ tịch – Tổng Bí thư Tập Cận Bình (12/2026).',
        relatedWarIds: [],
        nodes,
      };
      prcTree.relatedWarIds = resolveWarsFn(
        prcTree,
        country.relatedWarIds || []
      );
      out.push(prcTree);
    }

    return out;
  }

  // =========================================================================
  // CASE D: TOÀN BỘ 239 QUỐC GIA & VÙNG LÃNH THỔ CÒN LẠI TRÊN THẾ GIỚI (ĐẾN 12/2026)
  // =========================================================================
  // Thu thập toàn bộ các Tổng thống, Chủ tịch, Tổng Bí thư, Thủ tướng, Lãnh tụ lập quốc, Toàn quyền
  // chưa nằm trong cây Vương triều quân chủ, ưu tiên danh sách đầy đủ theo thế thứ thời gian + nguyên thủ đương nhiệm 12/2026!
  const fullListLeaders: PeriodRulerRecord[] = [];
  const namedModernLeaders: PeriodRulerRecord[] = [];
  const previewModernLeaders: PeriodRulerRecord[] = [];

  for (const ms of country.timeline) {
    const isModernStage =
      ms.stageCategory === 'early-modern' ||
      ms.stageCategory === 'modern-20c' ||
      ms.stageCategory === 'contemporary-2026';

    // For pure republics (0 royal dynasties), also scan older stages if they have republican/independence leaders
    if (!isModernStage && existingDynastyTrees.length > 0) continue;

    const groups =
      ms.dynasties && ms.dynasties.length > 0
        ? ms.dynasties
        : (ms.rulers || []).length > 0
        ? [
            {
              dynastyName: ms.eraOrDynastyName,
              period: ms.period,
              capitalOrNote: country.capital,
              monarchs: ms.rulers,
            },
          ]
        : [];

    for (const g of groups) {
      const isFullChronoList = g.dynastyName.startsWith('Danh Sách Đầy Đủ');
      const isGenericPreview = g.dynastyName.startsWith(
        'Các Vương Triều / Quân Vương Sơ Kỳ'
      );

      for (const m of g.monarchs) {
        if (isPlaceholderLeaderEntry(m)) continue;
        const idKey = cleanLeaderIdentityKey(m.name);
        if (placedMonarchKeys.has(idKey)) continue;
        if (isStrictlyDynasticMonarchFn(m, g.dynastyName, ms.stageCategory)) {
          continue;
        }

        if (isFullChronoList) {
          fullListLeaders.push(m);
        } else if (isGenericPreview) {
          previewModernLeaders.push(m);
        } else {
          namedModernLeaders.push(m);
        }
      }
    }
  }

  // Merge smartly:
  // If country has rich namedModernLeaders (e.g. FRA, GBR, DEU, JPN, KOR, PRK, IND, EGY, TUR, IRN) AND fullListLeaders is empty -> use namedModernLeaders
  // If country uses fullListLeaders (e.g. BRA, ARG, POL, CUB, MNG, SGP, CHE...) -> start with early founding preview leaders (if earlier than fullList[0]), then fullListLeaders, then any contemporary 2026 leaders from named/preview not yet in fullList!
  const merged: PeriodRulerRecord[] = [];
  const seenKeys = new Set<string>();

  const pushUniqueOrNonConsecutive = (
    m: PeriodRulerRecord,
    allowNonConsecutive = false
  ) => {
    const k = cleanLeaderIdentityKey(m.name);
    if (!k) return;
    const prevKey =
      merged.length > 0
        ? cleanLeaderIdentityKey(merged[merged.length - 1].name)
        : '';
    if (k === prevKey) return;
    if (seenKeys.has(k) && !allowNonConsecutive) return;
    seenKeys.add(k);
    merged.push(m);
  };

  if (fullListLeaders.length > 0) {
    const firstFullYr =
      parsePeriodRangeVi(fullListLeaders[0].reign)?.[0] ?? 9999;

    // Prepend any independence/founding leader whose reign started strictly earlier than fullList[0]
    for (const pm of [...namedModernLeaders, ...previewModernLeaders]) {
      const yr = parsePeriodRangeVi(pm.reign)?.[0];
      if (yr !== undefined && yr < firstFullYr && yr >= 1750) {
        pushUniqueOrNonConsecutive(pm, false);
      }
    }

    // Add full chronological sequence (allowing genuine non-consecutive terms inside Danh Sách Đầy Đủ, like Lula da Silva 2003-2010 & 2023-2026)
    for (const fm of fullListLeaders) {
      pushUniqueOrNonConsecutive(fm, true);
    }

    // Append any contemporary 2020-2026 incumbent Prime Minister / President from named/preview groups not yet present
    for (const cm of [...namedModernLeaders, ...previewModernLeaders]) {
      if (/(202[0-6]|đương nhiệm|đương vị)/i.test(`${cm.reign} ${cm.name} ${cm.title}`)) {
        pushUniqueOrNonConsecutive(cm, false);
      }
    }
  } else {
    for (const nm of namedModernLeaders) {
      pushUniqueOrNonConsecutive(nm, true);
    }
    for (const pm of previewModernLeaders) {
      pushUniqueOrNonConsecutive(pm, false);
    }
  }

  // Fallback for micro-monarchies / special territories (e.g. Vatican, Brunei, Saudi Arabia, Oman, Eswatini)
  // whose contemporary sovereigns up to 12/2026 were grouped in royal dynasties: include their modern/contemporary milestone leaders so all 242/242 countries have a modern-era leadership sequence up to 12/2026!
  if (merged.length === 0) {
    const modernMilestones =
      country.timeline.length > 1
        ? country.timeline.slice(-1)
        : country.timeline;
    for (const ms of modernMilestones) {
      const list =
        ms.dynasties && ms.dynasties.length > 0
          ? ms.dynasties.flatMap((d) => d.monarchs)
          : ms.rulers || [];
      for (const m of list) {
        if (!isPlaceholderLeaderEntry(m)) {
          pushUniqueOrNonConsecutive(m, false);
        }
      }
    }
  }

  if (merged.length === 0) {
    return out;
  }

  const treeId = `mod-${iso.toLowerCase()}-contemporary-leaders`;
  const firstReign = merged[0]?.reign || '';
  const firstYrMatch = firstReign.match(/\d{4}/);
  const startLabel = firstYrMatch ? firstYrMatch[0] : firstReign.split(/[–-]/)[0].trim() || 'Cận đại';
  const periodDisplay = `${startLabel} – 12/2026`;

  // Detect accurate institutional terminology for this country's modern leadership title
  const titlesBlob = merged.map((m) => `${m.name} ${m.title}`).join(' ');
  const hasPresident = /tổng thống/i.test(titlesBlob);
  const hasPM = /thủ tướng/i.test(titlesBlob);
  const hasGenSec = /(tổng bí thư|bí thư thứ nhất|chủ tịch quốc vụ|lãnh tụ tối cao)/i.test(
    titlesBlob
  );
  const hasGovernor = /(toàn quyền|thống đốc|cao ủy)/i.test(titlesBlob);

  let shortTitle = `Lãnh đạo Hiện đại ${country.name} (${startLabel} – 12/2026)`;
  let fullTitle = `Chính Thể Cận – Hiện Đại ${country.name} — Đầy Đủ Nguyên Thủ & Người Đứng Đầu (${startLabel} – 12/2026)`;

  if (hasGenSec && hasPresident) {
    shortTitle = `Lãnh tụ, Tổng Bí thư & Chủ tịch ${country.name} (→ 12/2026)`;
    fullTitle = `${country.name} Thời Hiện Đại — Đầy Đủ Lãnh Tụ, Tổng Bí Thư, Chủ Tịch & Thủ Tướng (${periodDisplay})`;
  } else if (hasGenSec) {
    shortTitle = `Lãnh tụ & Tổng Bí thư ${country.name} (→ 12/2026)`;
    fullTitle = `${country.name} Thời Hiện Đại — Đầy Đủ Các Đời Lãnh Tụ Tối Cao & Người Đứng Đầu Nhà Nước (${periodDisplay})`;
  } else if (hasPresident && hasPM) {
    shortTitle = `Tổng thống & Thủ tướng ${country.name} (→ 12/2026)`;
    fullTitle = `${country.name} Thời Cận – Hiện Đại — Đầy Đủ Các Đời Tổng Thống, Thủ Tướng & Nguyên Thủ Quốc Gia (${periodDisplay})`;
  } else if (hasPresident) {
    shortTitle = `Các Đời Tổng thống ${country.name} (${startLabel} – 12/2026)`;
    fullTitle = `Cộng Hòa ${country.name} — Đầy Đủ Toàn Bộ Các Đời Tổng Thống & Nguyên Thủ Quốc Gia (${periodDisplay})`;
  } else if (hasPM && existingDynastyTrees.length > 0) {
    shortTitle = `Thủ tướng Chính phủ ${country.name} (→ 12/2026)`;
    fullTitle = `${country.name} Quân Chủ Lập Hiến Hiện Đại — Đầy Đủ Các Đời Thủ Tướng & Người Đứng Đầu Chính Phủ (${periodDisplay})`;
  } else if (hasGovernor) {
    shortTitle = `Thống đốc / Người đứng đầu ${country.name} (→ 12/2026)`;
    fullTitle = `Chính Quyền Hành Chính Cận – Hiện Đại ${country.name} — Các Đời Thống Đốc, Thủ Hiến & Lãnh Đạo (${periodDisplay})`;
  }

  const roleLbl = inferRolePrefixLabel(fullTitle, merged);
  const nodes = buildSequentialModernNodes(treeId, iso, merged, roleLbl);

  const firstLeader = merged[0];
  const lastLeader = merged[merged.length - 1];
  const overview = `Hệ thống kế nhiệm lãnh đạo thời kỳ cận – hiện đại của ${country.name} tại thủ đô ${country.capital} (giai đoạn ${periodDisplay}, gồm đầy đủ ${nodes.length} vị nguyên thủ / người đứng đầu chính phủ): khởi đầu từ ${firstLeader.name} (${firstLeader.title}) và cập nhật liên tục đến lãnh đạo đương nhiệm ${lastLeader.name} tính tới tháng 12/2026.`;

  const modTree: RoyalGenealogyTree = {
    id: treeId,
    title: fullTitle,
    shortTitle,
    countryIso: iso,
    countryName: country.name,
    flagUrl: country.flagUrl,
    subregion: country.subregion,
    regionCategory: regionCat,
    polityKind: 'modern-leadership',
    periodDisplay,
    chronologyOrder: modernAnchorBase + 1,
    capitalDisplay: `Thủ đô ${country.capital}`,
    accentHex: pickAccentHexFn(treeId),
    successionRuleSummary:
      existingDynastyTrees.length > 0
        ? `Chính thể kế nhiệm sau thời kỳ vương triều quân chủ tại ${country.name}: chuyển giao quyền lực hành pháp / nguyên thủ theo hiến định qua ${nodes.length} nhiệm kỳ lãnh đạo (dữ liệu cập nhật đến 12/2026).`
        : `Chính thể Cộng hòa / Dân cử hiện đại của ${country.name}: chuyển giao quyền lực nguyên thủ & người đứng đầu chính phủ theo nhiệm kỳ hiến định qua ${nodes.length} nhà lãnh đạo (cập nhật đến 12/2026).`,
    historicalOverview: overview,
    relatedWarIds: [],
    nodes,
  };
  modTree.relatedWarIds = resolveWarsFn(modTree, country.relatedWarIds || []);
  out.push(modTree);

  return out;
}

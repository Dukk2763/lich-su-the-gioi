import type {
  CountryHistoryRecord,
  CountryStageCategory,
  CountryTimelineMilestone,
  DynastyMonarchGroup,
  PeriodRulerRecord,
} from '../data/worldCountriesHistory';

export type PolityArchetype =
  | 'monarchy'
  | 'presidential'
  | 'parliamentary-pm'
  | 'modern-state'
  | 'colonial-governor'
  | 'indigenous-tribal'
  | 'papacy'
  | 'shogunate-military';

export interface PolityGroupTerminology {
  kind: PolityArchetype;
  isRoyal: boolean;
  institutionShort: string;
  leaderNoun: string;
  countBadge: string;
  sectionHeading: string;
  longestBadge: string;
  actionVerb: string;
}

export interface MilestoneTerminology {
  dominantKind: PolityArchetype;
  hasRoyal: boolean;
  milestoneChip: string;
  expandStatusText: (isExpanded: boolean) => string;
  sectionHeading: string;
  toggleFramesLabel: (allCollapsed: boolean, frameCount: number) => string;
}

export interface CountryMacroTerminology {
  hasMonarchy: boolean;
  hasModernNonMonarchy: boolean;
  dominantKind: PolityArchetype;
  topRulerBadge: (totalRulers: number) => string;
  lineageBannerTitle: string;
  cardLineageLabel: string;
  timelineHeading: (periodCount: number, totalRulers: number) => string;
  timelineSubtitle: string;
  barChartButtonLabel: string;
  collapseAllFramesLabel: (allCollapsed: boolean) => string;
  comparePolityLabel: string;
  compareLeaderLabel: string;
  audioLineageIntro: string;
}

const ROYAL_TITLE_RE =
  /\b(hoàng đế|quốc vương|nữ vương|nữ hoàng|thiên hoàng|thiên tử|pharaoh|sa hoàng|sultan|khalip|caliph|emir|tiểu vương|shah|đại hãn|khả hãn|thiền vu|thân vương|đại công tước|công tước|bá tước|hùng vương|quân chủ|quân vương)\b|(^|\s)(vua|vương)(\s|$)/i;

const ROYAL_DYNASTY_NAME_RE =
  /\b(vương triều|hoàng triều|hoàng thất|hoàng tộc|vương quốc|đế chế|đế quốc|tiểu vương quốc|hồi quốc|hãn quốc|công quốc|đại công quốc|thân vương quốc|nhà hạ|nhà thương|nhà chu|nhà tần|nhà hán|nhà tùy|nhà đường|nhà tống|nhà nguyên|nhà minh|nhà thanh|nhà ngô|nhà đinh|nhà tiền lê|nhà lý|nhà trần|nhà hồ|nhà hậu lê|nhà mạc|nhà tây sơn|nhà nguyễn|nhà triệu|nhà tiền lý)\b/i;

const PRESIDENT_RE = /\b(tổng thống|president|presidency)\b/i;
const PM_COUNCIL_RE =
  /\b(thủ tướng|prime minister|chancellor|ủy viên hội đồng liên bang|federal council|nội các|premier)\b/i;
const PAPACY_RE = /\b(giáo hoàng|pope|tòa thánh|giáo triều)\b/i;
const SHOGUN_LORD_RE =
  /\b(mạc phủ|shogun|chinh di đại tướng quân|chúa trịnh|chúa nguyễn|phủ chúa)\b/i;
const COLONIAL_GOV_RE =
  /\b(thống đốc|toàn quyền|governor|cao ủy|phó vương|đô hộ|thái thú|tiết độ sứ|khâm sứ|thống sứ|thuộc địa|bảo hộ)\b/i;
const INDIGENOUS_RE =
  /\b(thủ lĩnh|tù trưởng|bộ lạc|bộ tộc|thổ dân|bản địa|first nations|inuit|aboriginal|maori|trưởng lão|iroquois|cahokia)\b/i;
const MODERN_LEADER_RE =
  /\b(nguyên thủ|chủ tịch|tổng bí thư|lãnh tụ|quốc phụ|nhà cầm quyền cận đại|người đứng đầu nhà nước hiện đại|chính phủ lâm thời)\b/i;

export function isIndividualRulerRoyal(ruler: {
  name: string;
  title: string;
}): boolean {
  const combined = `${ruler.title} ${ruler.name}`;
  if (
    PRESIDENT_RE.test(combined) ||
    PM_COUNCIL_RE.test(combined) ||
    INDIGENOUS_RE.test(ruler.title) ||
    COLONIAL_GOV_RE.test(ruler.title)
  ) {
    return false;
  }
  if (/quân vương\s*\/\s*(thủ lĩnh|nguyên thủ)/i.test(ruler.title)) {
    // Generic fallback placeholder: only count as royal if name carries explicit royal title
    return ROYAL_TITLE_RE.test(ruler.name);
  }
  return ROYAL_TITLE_RE.test(combined);
}

export function classifyPolityGroup(
  groupName: string,
  stageCategory: CountryStageCategory,
  rulers: PeriodRulerRecord[],
  entityType: CountryHistoryRecord['entityType'] = 'sovereign',
  countryId = ''
): PolityGroupTerminology {
  const count = rulers.length;

  if (
    countryId === 'VAT' ||
    PAPACY_RE.test(groupName) ||
    rulers.some((r) => PAPACY_RE.test(r.title))
  ) {
    return {
      kind: 'papacy',
      isRoyal: false,
      institutionShort: 'Triều đại Giáo hoàng',
      leaderNoun: 'Giáo hoàng',
      countBadge: `Đầy đủ ${count} đời Giáo hoàng`,
      sectionHeading: `Tông Truyền & Thế Thứ Các Đời Giáo Hoàng (${count} Đời Giáo Hoàng)`,
      longestBadge: '✝️ Tại vị lâu nhất',
      actionVerb: 'tại vị',
    };
  }

  if (
    SHOGUN_LORD_RE.test(groupName) ||
    (count > 0 &&
      rulers.filter((r) => SHOGUN_LORD_RE.test(`${r.title} ${r.name}`)).length >=
        Math.ceil(count / 2))
  ) {
    return {
      kind: 'shogunate-military',
      isRoyal: false,
      institutionShort: 'Chính quyền Mạc phủ / Phủ Chúa',
      leaderNoun: 'Chúa / Tướng quân',
      countBadge: `Đầy đủ ${count} đời cầm quyền`,
      sectionHeading: `Thế Thứ Đầy Đủ Các Đời Chúa & Tướng Quân Cầm Quyền (${count} Đời Chấp Chính)`,
      longestBadge: '⚔️ Cầm quyền lâu nhất',
      actionVerb: 'cầm quyền',
    };
  }

  let royalCount = 0;
  let presCount = 0;
  let pmCount = 0;
  let colCount = 0;
  let indCount = 0;
  let modCount = 0;

  for (const r of rulers) {
    const combined = `${r.title} ${r.name}`;
    if (PRESIDENT_RE.test(combined)) presCount++;
    else if (PM_COUNCIL_RE.test(combined)) pmCount++;
    else if (isIndividualRulerRoyal(r)) royalCount++;
    else if (COLONIAL_GOV_RE.test(combined)) colCount++;
    else if (INDIGENOUS_RE.test(combined)) indCount++;
    else if (MODERN_LEADER_RE.test(combined)) modCount++;
  }

  // 1. Presidential Republic group
  if (presCount > 0 && presCount >= royalCount && presCount >= pmCount) {
    const purePres = presCount >= Math.ceil(count * 0.65);
    return {
      kind: 'presidential',
      isRoyal: false,
      institutionShort: 'Chế độ Tổng thống',
      leaderNoun: purePres ? 'Tổng thống' : 'Tổng thống & Lãnh đạo',
      countBadge: purePres
        ? `Đầy đủ ${count} đời Tổng thống`
        : `Đầy đủ ${count} vị Tổng thống & Lãnh đạo`,
      sectionHeading: purePres
        ? `Danh Sách Đầy Đủ Các Đời Tổng Thống Theo Trình Tự Lịch Sử (${count} Đời Tại Nhiệm)`
        : `Danh Sách Các Đời Tổng Thống & Nguyên Thủ Quốc Gia (${count} Vị Lãnh Đạo)`,
      longestBadge: '🏛️ Tại nhiệm lâu nhất',
      actionVerb: 'tại nhiệm',
    };
  }

  // 2. Parliamentary Prime Minister / Federal Council group
  if (pmCount > 0 && pmCount > royalCount) {
    const isSwiss = countryId === 'CHE';
    return {
      kind: 'parliamentary-pm',
      isRoyal: false,
      institutionShort: isSwiss
        ? 'Hội đồng Liên bang'
        : 'Chính phủ Nghị viện / Liên bang',
      leaderNoun: isSwiss
        ? 'Ủy viên Hội đồng Liên bang'
        : 'Thủ tướng & Lãnh đạo',
      countBadge: isSwiss
        ? `Đầy đủ ${count} vị Ủy viên Liên bang`
        : `Đầy đủ ${count} vị Thủ tướng & Lãnh đạo`,
      sectionHeading: isSwiss
        ? `Danh Sách Các Ủy Viên Hội Đồng Liên Bang Thụy Sĩ (${count} Vị Tại Nhiệm)`
        : `Danh Sách Các Đời Thủ Tướng & Người Đứng Đầu Chính Phủ (${count} Vị Cầm Quyền)`,
      longestBadge: '🏛️ Tại nhiệm lâu nhất',
      actionVerb: 'cầm quyền',
    };
  }

  // 3. Genuine Royal Dynasty / Monarchy group
  const nameLooksRoyal =
    ROYAL_DYNASTY_NAME_RE.test(groupName) &&
    !/\b(cộng hòa|liên bang tự trị|thuộc địa|bản địa|thổ dân|hiện đại)\b/i.test(
      groupName
    );

  if (
    royalCount > 0 &&
    royalCount >= Math.max(colCount, indCount, modCount)
  ) {
    const isEmperor = rulers.some((r) =>
      /\b(hoàng đế|thiên hoàng)\b/i.test(`${r.title} ${r.name}`)
    );
    const isThienHoang =
      countryId === 'JPN' &&
      rulers.some((r) => /thiên hoàng/i.test(`${r.title} ${r.name}`));
    const noun = isThienHoang
      ? 'Thiên hoàng'
      : isEmperor
      ? 'Vua / Hoàng đế'
      : 'Vua / Quốc vương';

    return {
      kind: 'monarchy',
      isRoyal: true,
      institutionShort: isThienHoang ? 'Hoàng triều' : 'Vương triều',
      leaderNoun: noun,
      countBadge: `Đầy đủ ${count} đời ${isThienHoang ? 'Thiên hoàng' : 'Vua'}`,
      sectionHeading: `Thế Thứ Đầy Đủ Vương Triều — Từ Vị ${
        isThienHoang ? 'Thiên Hoàng' : 'Vua'
      } Đầu Đến Vị Cuối (${count} Đời Trị Vì)`,
      longestBadge: '👑 Trị vì lâu nhất',
      actionVerb: 'trị vì',
    };
  }

  if (
    nameLooksRoyal &&
    stageCategory !== 'contemporary-2026' &&
    indCount === 0 &&
    colCount === 0
  ) {
    return {
      kind: 'monarchy',
      isRoyal: true,
      institutionShort: 'Vương triều',
      leaderNoun: 'Vua / Quân chủ',
      countBadge: `Đầy đủ ${count} đời trị vì`,
      sectionHeading: `Thế Thứ Đầy Đủ Vương Triều — Từ Đời Đầu Đến Đời Cuối (${count} Đời Trị Vì)`,
      longestBadge: '👑 Trị vì lâu nhất',
      actionVerb: 'trị vì',
    };
  }

  // 4. Colonial / Overseas Territory / Governorate administration
  if (
    colCount > 0 ||
    COLONIAL_GOV_RE.test(groupName) ||
    (entityType === 'territory' && stageCategory !== 'prehistory-ancient')
  ) {
    return {
      kind: 'colonial-governor',
      isRoyal: false,
      institutionShort: 'Chính quyền Quản trị',
      leaderNoun: 'Thống đốc / Nhà quản trị',
      countBadge: `${count} vị Quản trị & Lãnh đạo`,
      sectionHeading: `Danh Sách Các Đời Thống Đốc, Toàn Quyền & Nhân Vật Quản Trị (${count} Nhân Vật)`,
      longestBadge: '🏛️ Tại nhiệm lâu nhất',
      actionVerb: 'cai quản',
    };
  }

  // 5. Indigenous / Pre-state Tribal Confederation / Ancient settlement
  if (
    indCount > 0 ||
    INDIGENOUS_RE.test(groupName) ||
    stageCategory === 'prehistory-ancient'
  ) {
    return {
      kind: 'indigenous-tribal',
      isRoyal: false,
      institutionShort: 'Cộng đồng & Liên minh Bản địa',
      leaderNoun: 'Thủ lĩnh / Đại diện',
      countBadge: `${count} vị Thủ lĩnh & Đại diện`,
      sectionHeading: `Danh Sách Các Vị Thủ Lĩnh, Tù Trưởng & Đại Diện Lịch Sử (${count} Nhân Vật)`,
      longestBadge: '🪶 Lãnh đạo lâu nhất',
      actionVerb: 'lãnh đạo',
    };
  }

  // 6. Modern State / Republic / Contemporary Leadership
  return {
    kind: 'modern-state',
    isRoyal: false,
    institutionShort: 'Thể chế Nhà nước Hiện đại',
    leaderNoun: 'Nguyên thủ & Lãnh đạo',
    countBadge: `Đầy đủ ${count} vị Nguyên thủ & Lãnh đạo`,
    sectionHeading: `Danh Sách Các Đời Nguyên Thủ & Người Đứng Đầu Nhà Nước (${count} Vị Lãnh Đạo)`,
    longestBadge: '🏛️ Cầm quyền lâu nhất',
    actionVerb: 'lãnh đạo',
  };
}

export function classifyMilestoneTerminology(
  item: CountryTimelineMilestone,
  country: CountryHistoryRecord
): MilestoneTerminology {
  const groups: DynastyMonarchGroup[] =
    item.dynasties && item.dynasties.length > 0
      ? item.dynasties
      : [
          {
            dynastyName: item.eraOrDynastyName,
            period: item.period,
            monarchs: item.rulers,
          },
        ];

  const classified = groups.map((g) =>
    classifyPolityGroup(
      g.dynastyName,
      item.stageCategory,
      g.monarchs,
      country.entityType,
      country.id
    )
  );

  const totalRulers = groups.reduce((s, g) => s + g.monarchs.length, 0);
  const hasRoyal = classified.some((c) => c.isRoyal);
  const allRoyal = classified.every((c) => c.isRoyal);

  if (classified.length === 1) {
    const single = classified[0];
    return {
      dominantKind: single.kind,
      hasRoyal: single.isRoyal,
      milestoneChip: single.isRoyal
        ? `1 ${single.institutionShort} • ${totalRulers} Đời trị vì`
        : `${single.institutionShort} • ${single.countBadge.replace(/^Đầy đủ\s+/i, '')}`,
      expandStatusText: (isExpanded) =>
        isExpanded
          ? `Đang hiển thị đầy đủ diễn biến & ${totalRulers} ${
              single.isRoyal
                ? `đời ${single.leaderNoun} trị vì`
                : `vị ${single.leaderNoun} ${single.actionVerb}`
            }`
          : `Nhấn để xem chi tiết sự kiện & danh sách ${totalRulers} ${
              single.isRoyal ? `đời ${single.leaderNoun}` : `vị ${single.leaderNoun}`
            }`,
      sectionHeading: single.sectionHeading,
      toggleFramesLabel: (allCollapsed, frameCount) =>
        allCollapsed
          ? `Mở cả ${frameCount} khung ${single.institutionShort.toLowerCase()}`
          : `Thu gọn ${frameCount} khung ${single.institutionShort.toLowerCase()}`,
    };
  }

  if (allRoyal) {
    return {
      dominantKind: 'monarchy',
      hasRoyal: true,
      milestoneChip: `${groups.length} Vương triều • ${totalRulers} Đời Vua trị vì`,
      expandStatusText: (isExpanded) =>
        isExpanded
          ? `Đang hiển thị đầy đủ diễn biến & ${totalRulers} đời Vua / Quân chủ trị vì`
          : `Nhấn để xem chi tiết sự kiện & đầy đủ ${totalRulers} đời Vua / Quân chủ`,
      sectionHeading: `Thế Thứ Đầy Đủ Từng Vương Triều — Từ Vị Vua Đầu Đến Vị Vua Cuối (${totalRulers} Đời Trị Vì)`,
      toggleFramesLabel: (allCollapsed, frameCount) =>
        allCollapsed
          ? `Mở cả ${frameCount} khung vương triều`
          : `Thu gọn ${frameCount} khung vương triều`,
    };
  }

  if (!hasRoyal) {
    const firstNonRoyal = classified[0];
    return {
      dominantKind: firstNonRoyal.kind,
      hasRoyal: false,
      milestoneChip: `${groups.length} Giai đoạn thể chế • ${totalRulers} Vị lãnh đạo`,
      expandStatusText: (isExpanded) =>
        isExpanded
          ? `Đang hiển thị đầy đủ diễn biến & ${totalRulers} vị ${firstNonRoyal.leaderNoun}`
          : `Nhấn để xem chi tiết sự kiện & danh sách ${totalRulers} vị ${firstNonRoyal.leaderNoun}`,
      sectionHeading: `Danh Sách Đầy Đủ Các Đời ${firstNonRoyal.leaderNoun} Qua Từng Giai Đoạn (${totalRulers} Nhân Vật)`,
      toggleFramesLabel: (allCollapsed, frameCount) =>
        allCollapsed
          ? `Mở cả ${frameCount} khung lãnh đạo`
          : `Thu gọn ${frameCount} khung lãnh đạo`,
    };
  }

  // Mixed royal + non-royal within the same milestone
  return {
    dominantKind: 'monarchy',
    hasRoyal: true,
    milestoneChip: `${groups.length} Triều đại / Thể chế • ${totalRulers} Đời trị vì & lãnh đạo`,
    expandStatusText: (isExpanded) =>
      isExpanded
        ? `Đang hiển thị đầy đủ diễn biến & ${totalRulers} đời Quân chủ / Lãnh đạo`
        : `Nhấn để xem chi tiết sự kiện & đầy đủ ${totalRulers} đời Quân chủ / Lãnh đạo`,
    sectionHeading: `Thế Thứ Các Vương Triều & Danh Sách Lãnh Đạo Trong Thời Kỳ Này (${totalRulers} Nhân Vật)`,
    toggleFramesLabel: (allCollapsed, frameCount) =>
      allCollapsed
        ? `Mở cả ${frameCount} khung triều đại / thể chế`
        : `Thu gọn ${frameCount} khung triều đại / thể chế`,
  };
}

export function classifyCountryTerminology(
  country: CountryHistoryRecord
): CountryMacroTerminology {
  if (country.id === 'VAT') {
    return {
      hasMonarchy: false,
      hasModernNonMonarchy: false,
      dominantKind: 'papacy',
      topRulerBadge: (n) => `${n} Đời Giáo hoàng thống kê`,
      lineageBannerTitle:
        'Tông Truyền Giáo Triều, Lãnh Địa Giáo Hoàng & Thành Quốc Vatican',
      cardLineageLabel: 'GIÁO TRIỀU & CÁC THỜI KỲ TÔNG TRUYỀN:',
      timelineHeading: (p, r) =>
        `Biên Niên Sử & Thế Thứ Đầy Đủ Các Đời Giáo Hoàng (${p} Thời Kỳ • ${r} Đức Giáo Hoàng)`,
      timelineSubtitle:
        'Liệt kê tuần tự từ Thánh Phêrô qua các thời kỳ Giáo triều đến Đức Giáo hoàng đương nhiệm',
      barChartButtonLabel: 'Biểu đồ năm tại vị',
      collapseAllFramesLabel: (c) =>
        c ? 'Mở tất cả khung Giáo triều' : 'Thu gọn tất cả khung Giáo triều',
      comparePolityLabel: 'Thời kỳ Giáo triều',
      compareLeaderLabel: 'Đời Giáo hoàng',
      audioLineageIntro: 'Trục lịch sử Giáo triều và Tòa Thánh',
    };
  }

  const allGroups: PolityGroupTerminology[] = [];
  for (const m of country.timeline) {
    if (m.dynasties && m.dynasties.length > 0) {
      for (const d of m.dynasties) {
        allGroups.push(
          classifyPolityGroup(
            d.dynastyName,
            m.stageCategory,
            d.monarchs,
            country.entityType,
            country.id
          )
        );
      }
    } else if (m.rulers.length > 0) {
      allGroups.push(
        classifyPolityGroup(
          m.eraOrDynastyName,
          m.stageCategory,
          m.rulers,
          country.entityType,
          country.id
        )
      );
    }
  }

  const hasMonarchy = allGroups.some((g) => g.isRoyal);
  const hasPresidential = allGroups.some((g) => g.kind === 'presidential');
  const hasParliamentary = allGroups.some((g) => g.kind === 'parliamentary-pm');
  const hasModernNonMonarchy = allGroups.some(
    (g) =>
      g.kind === 'presidential' ||
      g.kind === 'parliamentary-pm' ||
      g.kind === 'modern-state'
  );

  // Case 1: Countries WITHOUT any historical feudal monarchy (e.g. USA, Canada, Australia, New Zealand, Switzerland, Singapore, Argentina, territories...)
  if (!hasMonarchy) {
    if (country.entityType === 'territory' && !hasPresidential) {
      return {
        hasMonarchy: false,
        hasModernNonMonarchy: true,
        dominantKind: 'colonial-governor',
        topRulerBadge: (n) => `${n} Thống đốc & Lãnh đạo lịch sử`,
        lineageBannerTitle:
          'Tiến Trình Lịch Sử Bản Địa, Quản Trị Hành Chính & Thể Chế Lãnh Thổ',
        cardLineageLabel: 'TIẾN TRÌNH QUẢN TRỊ & THỜI KỲ LỊCH SỬ:',
        timelineHeading: (p, r) =>
          `Biên Niên Sử & Danh Sách Thống Đốc, Người Đứng Đầu Qua Các Thời Kỳ (${p} Thời Kỳ • ${r} Nhân Vật)`,
        timelineSubtitle:
          'Liệt kê tuần tự từ cư dân bản địa / người khai phá đến các đời thống đốc, toàn quyền và lãnh đạo tự trị hiện hành',
        barChartButtonLabel: 'Biểu đồ năm tại nhiệm',
        collapseAllFramesLabel: (c) =>
          c ? 'Mở tất cả khung Lãnh đạo' : 'Thu gọn tất cả khung Lãnh đạo',
        comparePolityLabel: 'Giai đoạn Quản trị',
        compareLeaderLabel: 'Thống đốc & Lãnh đạo',
        audioLineageIntro: 'Tiến trình quản trị và thể chế lãnh thổ',
      };
    }

    if (hasPresidential) {
      return {
        hasMonarchy: false,
        hasModernNonMonarchy: true,
        dominantKind: 'presidential',
        topRulerBadge: (n) => `${n} Tổng thống & Lãnh đạo lịch sử`,
        lineageBannerTitle:
          'Tiến Trình Văn Minh Bản Địa, Độc Lập Dân Tộc & Thể Chế Cộng Hòa Tổng Thống',
        cardLineageLabel: 'TIẾN TRÌNH THỂ CHẾ & THỜI KỲ CỘNG HÒA:',
        timelineHeading: (p, r) =>
          `Biên Niên Sử & Danh Sách Đầy Đủ Các Đời Tổng Thống, Thủ Lĩnh Lịch Sử (${p} Thời Kỳ • ${r} Nhân Vật)`,
        timelineSubtitle:
          'Liệt kê tuần tự từ các thủ lĩnh bản địa, nhà sáng lập độc lập đến đầy đủ từng đời Tổng thống theo trình tự nhiệm kỳ',
        barChartButtonLabel: 'Biểu đồ năm tại nhiệm',
        collapseAllFramesLabel: (c) =>
          c
            ? 'Mở tất cả khung Tổng thống / Lãnh đạo'
            : 'Thu gọn tất cả khung Tổng thống / Lãnh đạo',
        comparePolityLabel: 'Thời kỳ Thể chế',
        compareLeaderLabel: 'Tổng thống & Lãnh đạo',
        audioLineageIntro: 'Tiến trình phát triển thể chế và các đời Tổng thống',
      };
    }

    if (hasParliamentary) {
      const isSwiss = country.id === 'CHE';
      return {
        hasMonarchy: false,
        hasModernNonMonarchy: true,
        dominantKind: 'parliamentary-pm',
        topRulerBadge: (n) =>
          isSwiss
            ? `${n} Ủy viên Liên bang & Lãnh đạo`
            : `${n} Thủ tướng & Lãnh đạo lịch sử`,
        lineageBannerTitle:
          'Tiến Trình Lịch Sử Bản Địa, Liên Bang Hóa & Thể Chế Dân Chủ Nghị Viện',
        cardLineageLabel: 'TIẾN TRÌNH THỂ CHẾ & CHÍNH PHỦ LIÊN BANG:',
        timelineHeading: (p, r) =>
          isSwiss
            ? `Biên Niên Sử & Danh Sách Hội Đồng Liên Bang, Lãnh Đạo Lịch Sử (${p} Thời Kỳ • ${r} Nhân Vật)`
            : `Biên Niên Sử & Danh Sách Các Đời Thủ Tướng, Lãnh Đạo Lịch Sử (${p} Thời Kỳ • ${r} Nhân Vật)`,
        timelineSubtitle:
          'Liệt kê tuần tự từ các cộng đồng bản địa, thời kỳ hình thành liên bang đến đầy đủ các đời Thủ tướng và người đứng đầu chính phủ',
        barChartButtonLabel: 'Biểu đồ năm cầm quyền',
        collapseAllFramesLabel: (c) =>
          c
            ? 'Mở tất cả khung Chính phủ / Lãnh đạo'
            : 'Thu gọn tất cả khung Chính phủ / Lãnh đạo',
        comparePolityLabel: 'Thời kỳ Thể chế',
        compareLeaderLabel: isSwiss
          ? 'Ủy viên & Lãnh đạo'
          : 'Thủ tướng & Lãnh đạo',
        audioLineageIntro: 'Tiến trình phát triển thể chế và chính phủ liên bang',
      };
    }

    return {
      hasMonarchy: false,
      hasModernNonMonarchy: true,
      dominantKind: 'modern-state',
      topRulerBadge: (n) => `${n} Nguyên thủ & Lãnh đạo lịch sử`,
      lineageBannerTitle:
        'Tiến Trình Lịch Sử Hình Thành Dân Tộc & Các Thời Kỳ Thể Chế Nhà Nước',
      cardLineageLabel: 'TIẾN TRÌNH THỂ CHẾ & THỜI KỲ LỊCH SỬ:',
      timelineHeading: (p, r) =>
        `Biên Niên Sử & Danh Sách Nguyên Thủ, Người Đứng Đầu Qua Các Thời Kỳ (${p} Thời Kỳ • ${r} Nhân Vật)`,
      timelineSubtitle:
        'Liệt kê tuần tự các thế hệ thủ lĩnh, nhà kiến quốc và nguyên thủ lãnh đạo đất nước qua từng giai đoạn lịch sử',
      barChartButtonLabel: 'Biểu đồ năm cầm quyền',
      collapseAllFramesLabel: (c) =>
        c ? 'Mở tất cả khung Lãnh đạo' : 'Thu gọn tất cả khung Lãnh đạo',
      comparePolityLabel: 'Thời kỳ Thể chế',
      compareLeaderLabel: 'Nguyên thủ & Lãnh đạo',
      audioLineageIntro: 'Tiến trình phát triển thể chế và lãnh đạo quốc gia',
    };
  }

  // Case 2: Historical Monarchy -> Modern Republic / Socialist State (e.g. Vietnam, China, France, Russia, Germany, Korea, Brazil, Egypt, Iran...)
  if (hasMonarchy && hasModernNonMonarchy) {
    return {
      hasMonarchy: true,
      hasModernNonMonarchy: true,
      dominantKind: 'monarchy',
      topRulerBadge: (n) =>
        hasPresidential
          ? `${n} Đời Vua & Tổng thống / Nguyên thủ`
          : `${n} Đời Vua & Nguyên thủ lãnh đạo`,
      lineageBannerTitle:
        'Trục Kế Thừa Vương Triều Cổ – Phong Kiến & Thể Chế Nhà Nước Cận – Hiện Đại',
      cardLineageLabel: 'VƯƠNG TRIỀU & THỂ CHẾ QUA CÁC THỜI KỲ:',
      timelineHeading: (p, r) =>
        `Biên Niên Sử, Thế Thứ Các Vương Triều & Nguyên Thủ Lãnh Đạo (${p} Thời Kỳ • ${r} Nhân Vật)`,
      timelineSubtitle:
        'Linh hoạt theo tiến trình lịch sử: liệt kê đầy đủ từ vị vua đầu đến vị vua cuối mỗi triều đại phong kiến và các đời Tổng thống / Nguyên thủ thời cận – hiện đại',
      barChartButtonLabel: 'Biểu đồ năm trị vì / cầm quyền',
      collapseAllFramesLabel: (c) =>
        c
          ? 'Mở tất cả khung Triều đại / Lãnh đạo'
          : 'Thu gọn tất cả khung Triều đại / Lãnh đạo',
      comparePolityLabel: 'Vương triều & Thể chế',
      compareLeaderLabel: hasPresidential
        ? 'Vua & Tổng thống'
        : 'Đời Vua & Lãnh đạo',
      audioLineageIntro: 'Trục kế thừa các vương triều và thể chế nhà nước',
    };
  }

  // Case 3: Continuing Constitutional / Absolute Monarchy (e.g. Japan, UK, Thailand, Spain, Sweden, Denmark, Saudi Arabia, Bhutan...)
  return {
    hasMonarchy: true,
    hasModernNonMonarchy: false,
    dominantKind: 'monarchy',
    topRulerBadge: (n) =>
      country.id === 'JPN'
        ? `${n} Đời Thiên hoàng & Tướng quân`
        : `${n} Đời Vua / Quân chủ thống kê`,
    lineageBannerTitle:
      'Trục Kế Thừa Các Vương Triều, Hoàng Tộc & Thể Chế Quân Chủ Qua Các Thời Kỳ',
    cardLineageLabel: 'CÁC VƯƠNG TRIỀU & HOÀNG TỘC LỊCH SỬ:',
    timelineHeading: (p, r) =>
      `Biên Niên Sử & Thế Thứ Đầy Đủ Các Vương Triều / Quân Chủ (${p} Thời Kỳ • ${r} Nhân Vật Trị Vì)`,
    timelineSubtitle:
      'Liệt kê tuần tự từ vị quân chủ đầu triều đại đến vị quân chủ cuối triều đại và hoàng tộc đang trị vì hiện hành',
    barChartButtonLabel: 'Biểu đồ năm trị vì',
    collapseAllFramesLabel: (c) =>
      c ? 'Mở tất cả khung Vương triều' : 'Thu gọn tất cả khung Vương triều',
    comparePolityLabel: 'Vương triều / Hoàng tộc',
    compareLeaderLabel: 'Đời Quân chủ trị vì',
    audioLineageIntro: 'Trục kế thừa các vương triều và hoàng tộc',
  };
}

export function classifyActiveRulersHeadingAtYear(
  activeRulers: { name: string; title: string; dynastyName: string }[],
  yearLabel: string
): string {
  if (activeRulers.length === 0) {
    return `NGƯỜI ĐỨNG ĐẦU / LÃNH ĐẠO (${yearLabel}):`;
  }

  const combined = activeRulers
    .map((r) => `${r.title} ${r.name} ${r.dynastyName}`)
    .join(' ');

  if (PAPACY_RE.test(combined)) {
    return `GIÁO HOÀNG ĐANG TẠI VỊ (${yearLabel}):`;
  }
  if (PRESIDENT_RE.test(combined) && !ROYAL_TITLE_RE.test(combined)) {
    return `TỔNG THỐNG ĐANG TẠI NHIỆM (${yearLabel}):`;
  }
  if (PM_COUNCIL_RE.test(combined) && !ROYAL_TITLE_RE.test(combined)) {
    return `THỦ TƯỚNG / LÃNH ĐẠO CẦM QUYỀN (${yearLabel}):`;
  }
  if (
    activeRulers.some((r) => isIndividualRulerRoyal(r)) ||
    ROYAL_DYNASTY_NAME_RE.test(combined)
  ) {
    if (SHOGUN_LORD_RE.test(combined)) {
      return `VUA / CHÚA & TƯỚNG QUÂN ĐƯƠNG VỊ (${yearLabel}):`;
    }
    return `VUA / QUÂN CHỦ ĐANG TRỊ VÌ (${yearLabel}):`;
  }
  if (COLONIAL_GOV_RE.test(combined)) {
    return `THỐNG ĐỐC / NGƯỜI ĐỨNG ĐẦU QUẢN TRỊ (${yearLabel}):`;
  }
  if (INDIGENOUS_RE.test(combined)) {
    return `THỦ LĨNH / ĐẠI DIỆN BẢN ĐỊA (${yearLabel}):`;
  }
  return `NGUYÊN THỦ / LÃNH ĐẠO ĐƯƠNG NHIỆM (${yearLabel}):`;
}

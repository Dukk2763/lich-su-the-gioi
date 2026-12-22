/**
 * Utilities for parsing Vietnamese historical period/reign strings into numeric [startYear, endYear]
 * (negative numbers = TCN / BCE, positive numbers = SCN / CE, up to 2026) and accent-insensitive text search.
 */

export function normalizeSearchVi(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatYearVi(year: number): string {
  if (year < 0) {
    return `${Math.abs(year).toLocaleString('vi-VN')} TCN`;
  }
  if (year === 0) return '1 SCN';
  return `Năm ${year}`;
}

function parseSingleYearToken(
  fragment: string,
  fallbackIsBce: boolean
): number | null {
  const str = fragment.trim();
  if (!str) return null;

  if (/\b(nay|hiện tại|đương nhiệm|hiện hành)\b/i.test(str)) {
    return 2026;
  }

  const isExplicitBce = /\bTCN\b/i.test(str);
  const isExplicitCe = /\bSCN\b/i.test(str);

  // "X triệu năm" / "X.X triệu TCN"
  const millionMatch = str.match(/(\d+(?:[.,]\d+)?)\s*triệu/i);
  if (millionMatch) {
    const val = parseFloat(millionMatch[1].replace(',', '.'));
    return -Math.round(val * 1_000_000);
  }

  // Century notation: "TK 7 TCN", "Thế kỷ 15", "TK 19"
  const centuryMatch = str.match(/(?:TK|Thế\s*kỷ)\s*(\d{1,2})/i);
  if (centuryMatch) {
    const c = parseInt(centuryMatch[1], 10);
    const bce = isExplicitBce || (!isExplicitCe && fallbackIsBce);
    return bce ? -(c * 100 - 50) : (c - 1) * 100 + 50;
  }

  // Tight calendar date without spaces around slash: DD/MM/YYYY or MM/YYYY (where MM in 1..12)
  const calMatches = [
    ...str.matchAll(/\b(?:(\d{1,2})\/)?(\d{1,2})\/(\d{3,4})\b/g),
  ];
  for (const cm of calMatches) {
    const d = cm[1] ? parseInt(cm[1], 10) : 1;
    const m = parseInt(cm[2], 10);
    const yr = parseInt(cm[3], 10);
    if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      const bce = isExplicitBce || (!isExplicitCe && fallbackIsBce);
      return bce ? -yr : yr;
    }
  }

  // Alternative years separated by "/" (e.g. "~2333 TCN / 57 TCN", "1954 / 1956")
  if (str.includes('/')) {
    const segments = str
      .split('/')
      .map((x) => x.trim())
      .filter(Boolean);
    const parsedSegs = segments
      .map((seg) =>
        parseSingleYearToken(
          seg,
          isExplicitBce || (!isExplicitCe && fallbackIsBce)
        )
      )
      .filter((v): v is number => v !== null);
    if (parsedSegs.length > 0) return parsedSegs[0];
  }

  // Standalone integer year (with optional dot thousands like 3.300.000 or 10.000 or 1288)
  const numTokens = str.match(/\d{1,3}(?:\.\d{3})+|\d{1,6}/g);
  if (!numTokens || numTokens.length === 0) return null;

  let chosenRaw = numTokens[0];
  for (const tok of numTokens) {
    const clean = parseInt(tok.replace(/\./g, ''), 10);
    if (clean >= 100) {
      chosenRaw = tok;
      break;
    }
  }
  const num = parseInt(chosenRaw.replace(/\./g, ''), 10);
  if (Number.isNaN(num)) return null;

  const bce = isExplicitBce || (!isExplicitCe && fallbackIsBce);
  return bce ? -num : num;
}

/**
 * Parses a Vietnamese historical period/reign string accurately, including intra-year day/month ranges:
 * - "09 – 10/1782" -> [1782, 1782] (NOT [9, 1782]!)
 * - "07 – 11/1883 (4 tháng)" -> [1883, 1883]
 * - "21/04 – 28/04/1975" -> [1975, 1975]
 * - "06 – 07/710 (17 ngày)" -> [710, 710]
 * - "01 – 14/10/1066" -> [1066, 1066]
 * - "537 – 496 TCN" -> [-537, -496]
 * - "202 TCN – 220 SCN" -> [-202, 220]
 * - "Từ 2021 (Đương nhiệm)" -> [2021, 2026]
 */
export function parsePeriodRangeVi(periodStr: string): [number, number] | null {
  if (!periodStr) return null;

  // Check ongoing keywords BEFORE stripping parenthetical notes like "(Đương nhiệm)"
  const hasOngoingInRaw = /\b(nay|hiện tại|đương nhiệm|hiện hành)\b/i.test(
    periodStr
  );

  const cleaned = periodStr
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[—–−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

  const parts = cleaned
    .split(/\s+-\s+|(?<=\d|\bTCN|\bSCN)\s*-\s*(?=~|\d|TK|Thế|Nay|Hiện)/i)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    const leftRaw = parts[0];
    const rightRaw = parts[parts.length - 1];
    const rightHasBce = /\bTCN\b/i.test(rightRaw);
    const rightHasCe = /\bSCN\b/i.test(rightRaw);
    const leftHasBce = /\bTCN\b/i.test(leftRaw);
    const leftHasCe = /\bSCN\b/i.test(leftRaw);

    // Intra-year month/day range: right has MM/YYYY or DD/MM/YYYY, while left is only DD, MM, or DD/MM without a year
    const rightCal = rightRaw.match(/\b(?:(\d{1,2})\/)?(\d{1,2})\/(\d{3,4})\b/);
    if (
      rightCal &&
      !leftHasBce &&
      !leftHasCe &&
      /^(?:~?\d{1,2}|\d{1,2}\/\d{1,2})$/.test(leftRaw)
    ) {
      const m = parseInt(rightCal[2], 10);
      if (m >= 1 && m <= 12) {
        const yr = parseInt(rightCal[3], 10) * (rightHasBce ? -1 : 1);
        return [yr, yr];
      }
    }

    let leftFallbackBce = false;
    if (!leftHasBce && !leftHasCe && rightHasBce && !rightHasCe) {
      leftFallbackBce = true;
    }

    const start = parseSingleYearToken(leftRaw, leftFallbackBce);

    // If right side lists alternative end years like "1697 / 1832", take the latest valid year
    let end: number | null = null;
    if (rightRaw.includes(' / ')) {
      const segs = rightRaw
        .split(' / ')
        .map((s) => parseSingleYearToken(s, rightHasBce))
        .filter((v): v is number => v !== null);
      end = segs.length > 0 ? Math.max(...segs) : null;
    } else {
      end = parseSingleYearToken(rightRaw, rightHasBce);
    }

    if (
      hasOngoingInRaw &&
      /\b(nay|hiện tại|đương nhiệm)\b/i.test(rightRaw)
    ) {
      end = 2026;
    }

    if (start !== null && end !== null) {
      if (start > end && end < 0 && start > 0 && !leftHasCe) {
        return [-start, end];
      }
      return start <= end ? [start, end] : [end, start];
    }
    if (start !== null) return [start, hasOngoingInRaw ? 2026 : start];
    if (end !== null) return [end, end];
    return null;
  }

  const single = parseSingleYearToken(cleaned, /\bTCN\b/i.test(cleaned));
  if (single !== null) {
    if (hasOngoingInRaw || /^\s*Từ\s+/i.test(cleaned)) {
      return [single, 2026];
    }
    return [single, single];
  }
  return null;
}

/**
 * Extracts a tighter personal reign range from a monarch's name/note if their `reign` field
 * was stored as a multi-century dynasty macro-period (e.g. "Vua Zahir Shah (1933–1973)" with reign "1839 – 1973").
 */
export function resolveMonarchPersonalSpan(
  reignStr: string,
  nameStr: string,
  achievementStr?: string
): { start: number; end: number; isMacroPeriod: boolean } | null {
  const base = parsePeriodRangeVi(reignStr);
  if (!base) return null;

  const baseSpan = base[1] - base[0];
  if (baseSpan <= 105) {
    return { start: base[0], end: base[1], isMacroPeriod: false };
  }

  // Try extracting parenthetical years from name or achievement, e.g. "(1747–1772)" or "(trị vì 514–496 TCN)"
  for (const text of [nameStr, achievementStr || '']) {
    const parenMatches = text.matchAll(/\(([^)]*\d{2,4}[^)]*)\)/g);
    for (const pm of parenMatches) {
      const candidate = parsePeriodRangeVi(pm[1]);
      if (
        candidate &&
        candidate[1] - candidate[0] <= 105 &&
        candidate[0] >= base[0] - 20 &&
        candidate[1] <= base[1] + 20
      ) {
        return {
          start: candidate[0],
          end: candidate[1],
          isMacroPeriod: false,
        };
      }
    }
  }

  return { start: base[0], end: base[1], isMacroPeriod: true };
}

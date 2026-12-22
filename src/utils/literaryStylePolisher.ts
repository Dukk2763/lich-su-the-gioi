/**
 * Vietnamese Classical & Literary Style Polisher
 * ----------------------------------------------
 * Cleans Wikisource metadata/footnote noise and upgrades literal machine-translated
 * phrases into natural, idiomatic Vietnamese classical/literary prose.
 */

const LITERARY_TERM_REPLACEMENTS: Array<[RegExp, string]> = [
  // Classical Chinese / Liêu Trai / Historical titles & terms
  [/vị thần thành phố/gi, 'thần Thành Hoàng'],
  [/thần thành phố/gi, 'thần Thành Hoàng'],
  [/kiểm tra vị thần thành phố/gi, 'Khảo Thành Hoàng (Thi Làm Thần Thành Hoàng)'],
  [/bài kiểm tra thành phố/gi, 'khoa thi Thành Hoàng'],
  [/Song Gong/g, 'Tống công'],
  [/Bồ Tùng Linh/g, 'Bồ Tùng Linh'],
  [/học sinh nghèo/gi, 'hàn sĩ'],
  [/nhân viên văn phòng/gi, 'lại dịch'],
  [/quan chức cầm chứng chỉ/gi, 'viên lại cầm công văn'],
  [/chứng chỉ chính thức/gi, 'công văn'],
  [/học giả/gi, 'thư sinh'],
  [/linh hồn cáo/gi, 'hồ tiên'],
  [/con cáo tinh/gi, 'hồ ly tinh'],
  [/người phụ nữ đẹp/gi, 'giai nhân'],
  [/đạo sĩ núi Lao/gi, 'đạo sĩ núi Lao Sơn'],
  [/vẽ bức tường/gi, 'Họa Bích'],
  [/vẽ da/gi, 'Họa Bì'],
  [/trồng lê/gi, 'Chủng Lê'],
  // Tây Du Ký / Phong Thần / Thủy Hử / Hồng Lâu Mộng
  [/Vua Khỉ/gi, 'Mỹ Hầu Vương'],
  [/Khỉ Đá/gi, 'Thạch Hầu'],
  [/Núi Hoa Quả/gi, 'Hoa Quả Sơn'],
  [/Động Thủy Liêm/gi, 'Thủy Liêm Động'],
  [/Tôn Ngộ Không/gi, 'Tôn Ngộ Không'],
  [/Đường Tam Tạng/gi, 'Đường Tam Tạng'],
  [/Đường Tăng/gi, 'Đường Tăng'],
  [/Trư Bát Giới/gi, 'Trư Bát Giới'],
  [/Sa Tăng/gi, 'Sa Tăng'],
  [/Ngọc Hoàng/gi, 'Ngọc Hoàng Thượng Đế'],
  [/Bồ Tát Quan Âm/gi, 'Quan Thế Âm Bồ Tát'],
  [/Lương Sơn Bạc/gi, 'Lương Sơn Bạc'],
  [/Tống Giang/gi, 'Tống Giang'],
  [/Lâm Xung/gi, 'Lâm Xung'],
  [/Võ Tòng/gi, 'Võ Tòng'],
  [/Lỗ Trí Thâm/gi, 'Lỗ Trí Thâm'],
  [/Giả Bảo Ngọc/gi, 'Giả Bảo Ngọc'],
  [/Lâm Đại Ngọc/gi, 'Lâm Đại Ngọc'],
  [/Tiết Bảo Thoa/gi, 'Tiết Bảo Thoa'],
  [/Khương Tử Nha/gi, 'Khương Tử Nha'],
  [/Trụ Vương/gi, 'Trụ Vương'],
  [/Đát Kỷ/gi, 'Đát Kỷ'],
  [/Na Tra/gi, 'Na Tra'],
  // Punctuation & spacing polish
  [/\s+([,.;:!?])/g, '$1'],
  [/([,.;:!?])([^\s"”’)\]])/g, '$1 $2'],
  [/“\s+/g, '“'],
  [/\s+”/g, '”'],
];

/**
 * Strips Wikisource header/navigation boilerplate and footnote brackets `[1]`
 * from raw Chinese/English/Vietnamese source text before display or translation.
 */
export function stripWikisourceBoilerplate(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/←\s*[^\n]+/g, '')
    .replace(/[^\n]*→\s*$/gm, '')
    .replace(/姊妹计划\s*[:：][^\n]*/g, '')
    .replace(/本作品收錄於《[^》]+》/g, '')
    .replace(/\[\s*编辑\s*\]|\[\s*編輯\s*\]|\[\s*sửa\s*\]/gi, '')
    .replace(/\[\d+\]/g, '')
    .replace(/&#91;\s*\d+\s*&#93;/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Polishes Vietnamese translated text to match classical/literary Vietnamese tone.
 */
export function polishVietnameseLiteraryStyle(text: string): string {
  if (!text) return '';
  let out = text
    .replace(/\r\n/g, '\n')
    .replace(/\[\d+\]/g, '')
    .replace(/^\s*(←|→|Dự án chị em|Kế hoạch chị em|Mục lục)\b.*$/gim, '');

  for (const [pattern, replacement] of LITERARY_TERM_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }

  return out
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

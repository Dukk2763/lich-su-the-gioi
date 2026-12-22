import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../server/data/preseededLiteratureChapters.json');
const UA = 'ChronosWorldHistoryEncyclopedia/1.0 (local educational reader; contact: local@chronos.dev)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cleanParsedHtmlToText(html) {
  let s = String(html || '');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<div[^>]*class="[^"]*ws-noexport[^"]*"[\s\S]*?<\/div>/gi, '');
  s = s.replace(/<table[^>]*id="headerContainer"[\s\S]*?<\/table>/gi, '');
  s = s.replace(/<sup[^>]*class="reference"[\s\S]*?<\/sup>/gi, '');
  s = s.replace(/<ol[^>]*class="references"[\s\S]*?<\/ol>/gi, '');
  s = s.replace(/<span[^>]*class="[^"]*mw-editsection[^"]*"[\s\S]*?<\/span>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(?:p|div|h1|h2|h3|h4|li|tr|blockquote|dd)>/gi, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = s
    .replace(/&#160;|&nbsp;/g, ' ')
    .replace(/&#32;/g, ' ')
    .replace(/&#8203;/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));

  const lines = s
    .split(/\r?\n/)
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .filter((l) => {
      if (!l) return true;
      if (/^←.*→$/.test(l)) return false;
      if (/^\d{3,6}$/.test(l)) return false;
      if (l.startsWith('các dự án wiki khác')) return false;
      return true;
    });

  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchParsedPage(title) {
  const url = `https://vi.wikisource.org/w/api.php?action=parse&page=${encodeURIComponent(
    title
  )}&prop=text&redirects=1&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${title}`);
  const data = await res.json();
  return cleanParsedHtmlToText(data?.parse?.text?.['*'] || '');
}

const TARGETS = [
  {
    work_id: 'cung-oan-ngam-khuc',
    chapter_no: 1,
    chapter_title: 'Toàn văn Cung Oán Ngâm Khúc (356 câu Song thất lục bát — Ôn Như Hầu Nguyễn Gia Thiều)',
    page: 'Cung oán ngâm khúc (bản phổ biến)',
  },
  {
    work_id: 'bich-cau-ky-ngo',
    chapter_no: 1,
    chapter_title: 'Phần I: Tú Uyên du xuân hồ Bích Câu & Gặp gỡ mỹ nhân trong bức tranh tố nữ',
    page: 'Bích Câu kỳ ngộ/I',
  },
  {
    work_id: 'bich-cau-ky-ngo',
    chapter_no: 2,
    chapter_title: 'Phần II: Tiên nữ Giáng Kiều bước ra khỏi bức tranh & Duyên cầm sắt chốn thư phòng',
    page: 'Bích Câu kỳ ngộ/II',
  },
  {
    work_id: 'bich-cau-ky-ngo',
    chapter_no: 3,
    chapter_title: 'Phần III: Cơn say lầm lỡ, Giáng Kiều bay về cõi tiên & Nỗi hối hận của Tú Uyên',
    page: 'Bích Câu kỳ ngộ/III',
  },
  {
    work_id: 'bich-cau-ky-ngo',
    chapter_no: 4,
    chapter_title: 'Phần IV: Tái hợp duyên tiên, sinh quý tử Trân Nhi & Cùng cưỡi hạc bay lên trời',
    page: 'Bích Câu kỳ ngộ/IV',
  },
  {
    work_id: 'hoa-tien-truyen',
    chapter_no: 1,
    chapter_title: 'Phần I: Lương Phương Châu gặp gỡ Dương Dao Tiên & Lời thơ trên tờ giấy Hoa tiên',
    page: 'Hoa tiên/I',
  },
  {
    work_id: 'hoa-tien-truyen',
    chapter_no: 2,
    chapter_title: 'Phần II: Thề nguyền dưới trăng & Biến cố chia ly vì mệnh cha hứa hôn',
    page: 'Hoa tiên/II',
  },
  {
    work_id: 'hoa-tien-truyen',
    chapter_no: 3,
    chapter_title: 'Phần III: Phương Châu đỗ cao xuất chính bị vây tại biên ải & Nỗi lòng chung thủy của Dao Tiên',
    page: 'Hoa tiên/III',
  },
  {
    work_id: 'hoa-tien-truyen',
    chapter_no: 4,
    chapter_title: 'Phần IV: Giải vây thắng trận khải hoàn & Sắc chỉ nhà vua tác hợp lương duyên',
    page: 'Hoa tiên/IV',
  },
  {
    work_id: 'nhi-do-mai',
    chapter_no: 1,
    chapter_title: 'Phần I: Trung thần Mai Bá Cao bị gian thần Lư Kỷ bức hại & Cây mai rụng hết hoa',
    page: 'Nhị độ mai/I',
  },
  {
    work_id: 'nhi-do-mai',
    chapter_no: 2,
    chapter_title: 'Phần II: Mai Lương Ngọc lánh nạn lưu lạc & Đêm cầu nguyện khiến hoa mai nở lại lần hai',
    page: 'Nhị độ mai/II',
  },
  {
    work_id: 'nhi-do-mai',
    chapter_no: 3,
    chapter_title: 'Phần III: Trần Hạnh Nguyên hy sinh đi cống Hồ & Tình nghĩa son sắt vượt gian nguy',
    page: 'Nhị độ mai/III',
  },
  {
    work_id: 'nhi-do-mai',
    chapter_no: 4,
    chapter_title: 'Phần IV: Khoa thi đỗ Trạng nguyên, trừ gian thần Lư Kỷ & Đại đoàn viên trung hiếu',
    page: 'Nhị độ mai/IV',
  },
  {
    work_id: 'vu-trung-tuy-but',
    chapter_no: 1,
    chapter_title: 'Chương I — Vũ Trung Tùy Bút (Phạm Đình Hổ)',
    page: 'Vũ trung tùy bút/Chương I',
  },
  {
    work_id: 'nam-hai-di-nhan-liet-truyen',
    chapter_no: 1,
    chapter_title: 'Mục 1 — Nam Hải Dị Nhân Liệt Truyện (Phan Kế Bính)',
    page: 'Nam Hải dị nhân liệt truyện/1',
  },
  {
    work_id: 'chua-tau-kim-quy',
    chapter_no: 1,
    chapter_title: 'Phần 1 • Chương I — Chúa Tàu Kim Quy (Hồ Biểu Chánh)',
    page: 'Chúa tàu Kim Quy/Phần 1/Chương I',
  },
  {
    work_id: 'giot-mau-chung-tinh',
    chapter_no: 1,
    chapter_title: 'Hồi thứ nhứt — Giọt Máu Chung Tình (Tân Dân Tử)',
    page: 'Giọt máu chung tình/Hồi thứ nhứt',
  },
  {
    work_id: 'gia-long-tau-quoc',
    chapter_no: 1,
    chapter_title: 'Hồi thứ nhứt — Gia Long Tẩu Quốc (Tân Dân Tử)',
    page: 'Gia Long tẩu quốc/Hồi thứ nhứt',
  },
  {
    work_id: 'song-mai-voi-thu-do',
    chapter_no: 1,
    chapter_title: 'Chương 1 — Sống Mãi Với Thủ Đô (Nguyễn Huy Tưởng)',
    page: 'Sống mãi với Thủ Đô/Chương 1',
  },
];

async function run() {
  const existing = fs.existsSync(OUT_FILE)
    ? JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'))
    : [];
  const byId = new Map(existing.map((r) => [r.id, r]));

  for (const t of TARGETS) {
    const id = `${t.work_id}::${t.chapter_no}`;
    if (byId.has(id) && byId.get(id).content.length > 200) {
      console.log('Already preseeded:', id);
      continue;
    }
    console.log('Harvesting:', t.page);
    const content = await fetchParsedPage(t.page);
    console.log(` -> ${id}: ${content.length} chars`);
    byId.set(id, {
      id,
      work_id: t.work_id,
      chapter_no: t.chapter_no,
      chapter_title: t.chapter_title,
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Bản số hóa toàn văn)',
      source_url: `https://vi.wikisource.org/wiki/${encodeURIComponent(t.page)}`,
      content,
    });
    await sleep(380);
  }

  const merged = Array.from(byId.values());
  fs.writeFileSync(OUT_FILE, JSON.stringify(merged, null, 2), 'utf8');
  console.log('Total pre-seeded chapters saved:', merged.length);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

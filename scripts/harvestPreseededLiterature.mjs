import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../server/data/preseededLiteratureChapters.json');
const UA = 'ChronosWorldHistoryEncyclopedia/1.0 (local educational reader; contact: local@chronos.dev)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function cleanMediaWikiText(raw) {
  let s = String(raw || '');
  // Remove HTML comments & noinclude
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<noinclude[\s\S]*?<\/noinclude>/gi, '');
  s = s.replace(/<ref[^>]*\/>/gi, '');
  // Convert inline <ref>...</ref> to subtle parenthetical note or strip if noisy
  s = s.replace(/<ref[^>]*>([\s\S]*?)<\/ref>/gi, (_, note) => {
    const cleanNote = note
      .replace(/''+/g, '')
      .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    return cleanNote && cleanNote.length < 120 ? ` [Chú thích: ${cleanNote}]` : '';
  });

  // Remove header templates {{chất lượng vk...}}, {{đầu đề ... }}, {{cuối trang...}}
  // Handle nested simple templates iteratively
  s = s.replace(/\{\{(?:[Cc]hất lượng vk|[Tt]ương tự|[Cc]uối trang|[Rr]eflist)[^}]*\}\}/g, '');
  s = s.replace(/\{\{đầu đề[\s\S]*?\n\}\}/gi, '');
  s = s.replace(/\{\{số\|\d+\}\}/gi, '');
  s = s.replace(/\{\{nowrap\|([^}]*)\}\}/gi, '$1');

  // Unwrap {{giữa| ... }} or {{center| ... }}
  s = s.replace(/\{\{(?:giữa|center)\|([\s\S]*?)\}\}/gi, '\n$1\n');

  // Remove remaining unknown single-line templates
  s = s.replace(/\{\{[^{}\n]+\}\}/g, '');

  // Preserve <poem> blocks with line breaks
  s = s.replace(/<\/?poem[^>]*>/gi, '\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');

  // Convert wiki links [[target|label]] -> label, [[label]] -> label
  s = s.replace(/\[\[:?(?:[a-z]+:)*[^|\]]+\|([^\]]+)\]\]/gi, '$1');
  s = s.replace(/\[\[:?(?:[a-z]+:)*([^\]]+)\]\]/gi, '$1');

  // Strip bold/italic wiki ticks
  s = s.replace(/'''([^']+)'''/g, '$1');
  s = s.replace(/''([^']+)''/g, '$1');

  // Strip remaining HTML tags
  s = s.replace(/<[^>]+>/g, '');

  // Normalize lines
  const lines = s
    .split(/\r?\n/)
    .map((ln) => ln.replace(/\t+/g, '  ').replace(/[ \u00a0]+$/g, ''))
    .filter((ln, idx, arr) => !(ln === '' && arr[idx - 1] === ''));

  return lines.join('\n').trim();
}

export function cleanParsedHtmlToText(html) {
  let s = String(html || '');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '');
  // Remove Wikisource navigation header boxes (ws-noexport / headerContainer)
  s = s.replace(/<div[^>]*class="[^"]*ws-noexport[^"]*"[\s\S]*?<\/div>/gi, '');
  s = s.replace(/<table[^>]*id="headerContainer"[\s\S]*?<\/table>/gi, '');
  s = s.replace(/<sup[^>]*class="reference"[\s\S]*?<\/sup>/gi, '');
  s = s.replace(/<ol[^>]*class="references"[\s\S]*?<\/ol>/gi, '');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(?:p|div|h1|h2|h3|h4|li|tr|blockquote)>/gi, '\n\n');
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

async function fetchBatchRevisions(titles) {
  const url = `https://vi.wikisource.org/w/api.php?action=query&prop=revisions&rvslots=main&rvprop=content&titles=${encodeURIComponent(
    titles.join('|')
  )}&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const out = new Map();
  for (const p of Object.values(data?.query?.pages || {})) {
    if (!p.missing) {
      out.set(p.title, p.revisions?.[0]?.slots?.main?.['*'] || '');
    }
  }
  return out;
}

async function fetchParsedPage(title) {
  const url = `https://vi.wikisource.org/w/api.php?action=parse&page=${encodeURIComponent(
    title
  )}&prop=text&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${title}`);
  const data = await res.json();
  return cleanParsedHtmlToText(data?.parse?.text?.['*'] || '');
}

function extractTamQuocTitle(cleanText, chNo) {
  const lines = cleanText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  // First few lines usually have "HỒI THỨ ..." followed by 2 couplet lines
  let idx = lines.findIndex((l) => /^HỒI\s+/i.test(l));
  if (idx !== -1 && lines[idx + 1] && lines[idx + 2]) {
    const c1 = lines[idx + 1].replace(/[.;,]$/, '');
    const c2 = lines[idx + 2].replace(/[.;,]$/, '');
    if (c1.length < 95 && c2.length < 95) {
      return `Hồi ${chNo}: ${c1} • ${c2}`;
    }
  }
  return `Hồi ${chNo}`;
}

async function main() {
  const records = [];

  // 1. ALL 120 HỒI OF TAM QUỐC DIỄN NGHĨA (3 batch requests of 40!)
  console.log('Harvesting full 120 Hồi of Tam Quốc Diễn Nghĩa...');
  const tqTitles = Array.from(
    { length: 120 },
    (_, i) => `Tam quốc diễn nghĩa (Phan Kế Bính dịch, Bùi Kỷ hiệu đính)/Hồi ${i + 1}`
  );
  const tqMap = new Map();
  for (let i = 0; i < tqTitles.length; i += 40) {
    const batch = tqTitles.slice(i, i + 40);
    const part = await fetchBatchRevisions(batch);
    for (const [k, v] of part.entries()) tqMap.set(k, v);
    await sleep(600);
  }
  for (let no = 1; no <= 120; no++) {
    const wikiTitle = `Tam quốc diễn nghĩa (Phan Kế Bính dịch, Bùi Kỷ hiệu đính)/Hồi ${no}`;
    const raw = tqMap.get(wikiTitle) || '';
    const content = cleanMediaWikiText(raw);
    const chTitle = extractTamQuocTitle(content, no);
    records.push({
      id: `tam-quoc-dien-nghia::${no}`,
      work_id: 'tam-quoc-dien-nghia',
      chapter_no: no,
      chapter_title: chTitle,
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Phan Kế Bính dịch, Bùi Kỷ hiệu đính)',
      source_url: `https://vi.wikisource.org/wiki/${encodeURIComponent(wikiTitle)}`,
      content,
    });
  }
  console.log('Tam Quốc harvested:', records.length, 'chapters');

  // 2. FULL TRUYỆN KIỀU (3.254 câu thơ -> chia 8 đoạn theo mạch cốt truyện)
  console.log('Harvesting full Truyện Kiều (3.254 câu)...');
  const kieuBatch = await fetchBatchRevisions([
    'Truyện Kiều',
    'Chinh phụ ngâm (Đoàn Thị Điểm dịch)',
    'Lục Vân Tiên (bản Quốc ngữ 2082 câu)/I',
    'Lục Vân Tiên (bản Quốc ngữ 2082 câu)/II',
    'Lục Vân Tiên (bản Quốc ngữ 2082 câu)/III',
    'Lục Vân Tiên (bản Quốc ngữ 2082 câu)/IV',
    'Đông Chu liệt quốc/Hồi 1',
    'Đông Chu liệt quốc/Hồi 2',
    'Đông Chu liệt quốc/Hồi 3',
    'Đông Chu liệt quốc/Hồi 4',
    'Đông Chu liệt quốc/Hồi 5',
  ]);
  await sleep(600);

  const kieuClean = cleanMediaWikiText(kieuBatch.get('Truyện Kiều') || '');
  const kieuLines = kieuClean.split('\n').filter((l) => l.trim().length > 0);
  const kieuSectionTitles = [
    'Đoạn 1 (Câu 1 – 408): Gia thế họ Vương, Tiết Thanh Minh gặp Đạm Tiên & Kim Trọng',
    'Đoạn 2 (Câu 409 – 816): Đêm thề nguyền Kim – Kiều & Cơn gia biến bán mình chuộc cha',
    'Đoạn 3 (Câu 817 – 1224): Mã Giám Sinh, Lầu Ngưng Bích & Rơi vào bẫy Tú Bà – Sở Khanh',
    'Đoạn 4 (Câu 1225 – 1632): Thúc Sinh chuộc Kiều & Cơn ghen cay nghiệt của Hoạn Thư',
    'Đoạn 5 (Câu 1633 – 2040): Trốn khỏi nhà Hoạn Thư, Bạc Bà – Bạc Hạnh & Lần thứ hai vào lầu xanh',
    'Đoạn 6 (Câu 2041 – 2448): Gặp anh hùng Từ Hải ("Trai anh hùng, gái thuyền quyên") & Báo ân báo oán',
    'Đoạn 7 (Câu 2449 – 2856): Hồ Tôn Hiến bội ước, Từ Hải chết đứng & Kiều trầm mình sông Tiền Đường',
    'Đoạn 8 (Câu 2857 – 3254): Vãi Giác Duyên cứu mạng & Đại đoàn viên tái hợp Kim – Kiều',
  ];
  const chunkLen = Math.ceil(kieuLines.length / 8);
  for (let i = 0; i < 8; i++) {
    const slice = kieuLines.slice(i * chunkLen, (i + 1) * chunkLen).join('\n');
    records.push({
      id: `truyen-kieu::${i + 1}`,
      work_id: 'truyen-kieu',
      chapter_no: i + 1,
      chapter_title: kieuSectionTitles[i],
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Nguyên tác Quốc âm Nguyễn Du — 3.254 câu)',
      source_url: 'https://vi.wikisource.org/wiki/Truy%E1%BB%87n_Ki%E1%BB%81u',
      content: slice,
    });
  }

  // 3. FULL CHINH PHỤ NGÂM (extract pure Quốc ngữ right column of the Nôm|Quốc ngữ table!)
  const cpnRaw = kieuBatch.get('Chinh phụ ngâm (Đoàn Thị Điểm dịch)') || '';
  let cpnQuocNgu = cpnRaw;
  const tableSplit = cpnRaw.split(/\|\s*<poem>/i);
  // In `{| ! Chữ Nôm ! Tiếng Việt |- | <poem>NOM</poem> | <poem>QUOC NGU</poem> |}`
  if (tableSplit.length >= 3) {
    cpnQuocNgu = '<poem>' + tableSplit.slice(2).join('\n');
  }
  cpnQuocNgu = cleanMediaWikiText(cpnQuocNgu)
    .replace(/\|\}/g, '')
    .trim();
  records.push({
    id: 'chinh-phu-ngam::1',
    work_id: 'chinh-phu-ngam',
    chapter_no: 1,
    chapter_title: 'Toàn văn Chinh Phụ Ngâm Khúc (412 câu Song thất lục bát Quốc âm)',
    language: 'vi',
    source_name: 'Wikisource Tiếng Việt (Đặng Trần Côn • Bản diễn Nôm Đoàn Thị Điểm / Phan Huy Ích)',
    source_url: 'https://vi.wikisource.org/wiki/Chinh_ph%E1%BB%A5_ng%C3%A2m_(%C4%90o%C3%A0n_Th%E1%BB%8B_%C4%90i%E1%BB%83m_d%E1%BB%8Bch)',
    content: cpnQuocNgu,
  });

  // 4. FULL LỤC VÂN TIÊN (4 Phần, 2.082 câu)
  const lvtParts = ['I', 'II', 'III', 'IV'];
  const lvtTitles = [
    'Phần I: Lục Vân Tiên từ giã tôn sư xuống núi & Đánh cướp Phong Lai cứu Kiều Nguyệt Nga',
    'Phần II: Vân Tiên mù mắt bị Trịnh Hâm hãm hại & Nguyệt Nga ôm bức tượng chồng nhảy sông',
    'Phần III: Phật bà cứu Nguyệt Nga cống Phiên bang & Vân Tiên được Tiên ông chữa sáng mắt đỗ Trạng nguyên',
    'Phần IV: Trạng nguyên Vân Tiên cầm quân đánh dẹp giặc Ô Qua & Tái hợp Nguyệt Nga trong hang rừng',
  ];
  lvtParts.forEach((pt, idx) => {
    const raw = kieuBatch.get(`Lục Vân Tiên (bản Quốc ngữ 2082 câu)/${pt}`) || '';
    records.push({
      id: `luc-van-tien::${idx + 1}`,
      work_id: 'luc-van-tien',
      chapter_no: idx + 1,
      chapter_title: lvtTitles[idx],
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Nguyễn Đình Chiểu — Bản Quốc ngữ 2.082 câu)',
      source_url: `https://vi.wikisource.org/wiki/L%E1%BB%A5c_V%C3%A2n_Ti%C3%AAn_(b%E1%BA%A3n_Qu%E1%BB%91c_ng%E1%BB%AF_2082_c%C3%A2u)/${pt}`,
      content: cleanMediaWikiText(raw),
    });
  });

  // 5. ĐÔNG CHU LIỆT QUỐC HỒI 1..5 TIẾNG VIỆT
  for (let h = 1; h <= 5; h++) {
    const raw = kieuBatch.get(`Đông Chu liệt quốc/Hồi ${h}`) || '';
    const content = cleanMediaWikiText(raw);
    records.push({
      id: `dong-chu-liet-quoc::${h}`,
      work_id: 'dong-chu-liet-quoc',
      chapter_no: h,
      chapter_title: `Hồi ${h} (Bản dịch Tiếng Việt Wikisource)`,
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Phùng Mộng Long — Bản dịch Việt ngữ)',
      source_url: `https://vi.wikisource.org/wiki/%C4%90%C3%B4ng_Chu_li%E1%BB%87t_qu%E1%BB%91c/H%E1%BB%93i_${h}`,
      content,
    });
  }

  // 6. FULL CHÍ PHÈO + CHAPTER 1 OF PROOFREAD VIETNAMESE CLASSICS
  const parsedTargets = [
    {
      work_id: 'chi-pheo',
      chapter_no: 1,
      chapter_title: 'Toàn văn: Chí Phèo (Đôi Lứa Xứng Đôi — Nam Cao, 1941)',
      page: 'Đôi lứa xứng đôi (tập truyện ngắn)/Đôi lứa xứng đôi',
    },
    {
      work_id: 'hoang-le-nhat-thong-chi',
      chapter_no: 1,
      chapter_title: 'Hồi thứ I: Chúa Trịnh Sâm say đắm Đặng Thị Huệ & Biến cố phế lập Thế tử',
      page: 'Hoàng Lê nhất thống chí/I',
    },
    {
      work_id: 'hoang-le-nhat-thong-chi',
      chapter_no: 14,
      chapter_title: 'Hồi thứ XIV: Bắc Bình Vương Nguyễn Huệ lên ngôi Hoàng đế Quang Trung, thần tốc đại phá 29 vạn quân Thanh',
      page: 'Hoàng Lê nhất thống chí/XIV',
    },
    {
      work_id: 'truyen-ky-man-luc',
      chapter_no: 1,
      chapter_title: 'Truyện 1: Câu chuyện ở đền Hạng Vương',
      page: 'Truyền kỳ mạn lục/1',
    },
    {
      work_id: 'truyen-ky-man-luc',
      chapter_no: 16,
      chapter_title: 'Truyện 16: Chuyện người con gái Nam Xương (Vũ Thị Thiết)',
      page: 'Truyền kỳ mạn lục/16',
    },
    {
      work_id: 'tat-den',
      chapter_no: 1,
      chapter_title: 'Chương I: Sưu thuế thúc trống đình làng Đông Xá',
      page: 'Tắt đèn/I',
    },
    {
      work_id: 'hung-dao-vuong',
      chapter_no: 1,
      chapter_title: 'Hồi thứ 1: Khởi phát cuộc kháng chiến chống đại quân Nguyên Mông',
      page: 'Hưng Đạo vương/Hồi 1',
    },
    {
      work_id: 'leu-chong',
      chapter_no: 1,
      chapter_title: 'Chương 1: Cảnh trường thi Hương & Nỗi niềm sĩ tử',
      page: 'Lều chõng/Chương 1',
    },
    {
      work_id: 'tieng-goi-cua-rung-tham',
      chapter_no: 1,
      chapter_title: 'Phần mở đầu (Chương II bản dịch Wikisource): Chú chó Buck rời miền nắng ấm phương Nam vào vùng tuyết Klondike',
      page: 'Tiếng gọi của rừng thẳm/II',
    },
    {
      work_id: 'tuyen-tap-lo-tan',
      chapter_no: 1,
      chapter_title: 'Truyện 1: Nhật Ký Người Điên (Lỗ Tấn — 1918)',
      page: 'Tuyển tập tiểu thuyết Lỗ Tấn/Nhật ký người điên',
    },
    {
      work_id: 'tuyen-tap-lo-tan',
      chapter_no: 2,
      chapter_title: 'Truyện 2: Thuốc (Chiếc bánh bao tẩm máu — Lỗ Tấn)',
      page: 'Tuyển tập tiểu thuyết Lỗ Tấn/Thuốc',
    },
  ];

  for (const pt of parsedTargets) {
    console.log('Fetching parsed Vietnamese page:', pt.page);
    const content = await fetchParsedPage(pt.page);
    records.push({
      id: `${pt.work_id}::${pt.chapter_no}`,
      work_id: pt.work_id,
      chapter_no: pt.chapter_no,
      chapter_title: pt.chapter_title,
      language: 'vi',
      source_name: 'Wikisource Tiếng Việt (Bản số hóa hiệu đính toàn văn)',
      source_url: `https://vi.wikisource.org/wiki/${encodeURIComponent(pt.page)}`,
      content,
    });
    await sleep(450);
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(records, null, 2), 'utf8');
  const totalChars = records.reduce((s, r) => s + r.content.length, 0);
  console.log(
    `Saved ${records.length} pre-seeded full chapters (${(totalChars / 1024 / 1024).toFixed(2)} MB clean text) to ${OUT_FILE}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

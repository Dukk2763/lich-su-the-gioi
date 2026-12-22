/**
 * Batch Pre-Translator for World Literature Books (Classical Literary Vietnamese)
 * -------------------------------------------------------------------------------
 * Usage:
 *   npx tsx scripts/pretranslate-books.mts --mode=priority
 *   npx tsx scripts/pretranslate-books.mts --mode=all
 *   npx tsx scripts/pretranslate-books.mts --work=lieu-trai-chi-di --limit=13
 *
 * Features:
 * - Resumable: preserves existing hand-polished or already-translated chapters in public/books/<id>.json
 * - Cleans Wikisource navigation/footnotes & Gutenberg header/footer boilerplate
 * - Translates via Google Clients5 (fast, no key) with automatic retry & chunking
 * - Polishes output with classical Vietnamese literary terminology
 * - Automatically updates public/books/manifest.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { WORLD_LITERATURE_WORKS, type LiteraryWorkRecord } from '../src/data/worldLiterature.ts';
import {
  polishVietnameseLiteraryStyle,
  stripWikisourceBoilerplate,
} from '../src/utils/literaryStylePolisher.ts';

const BOOKS_DIR = path.resolve(process.cwd(), 'public', 'books');
fs.mkdirSync(BOOKS_DIR, { recursive: true });

interface BundledBook {
  workId: string;
  sourceName: string;
  language: string;
  chapters: Record<string, { title: string; content: string }>;
}

const UA = 'ChronosHistoryApp/1.0 (https://dukk2763.github.io/lich-su-the-gioi)';

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeLang(lang: string): string {
  const l = (lang || 'auto').toLowerCase();
  if (l.startsWith('zh')) return 'zh-CN';
  if (l.startsWith('en')) return 'en';
  if (l.startsWith('fr')) return 'fr';
  if (l.startsWith('ja')) return 'ja';
  return 'auto';
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<table[^>]*class="[^"]*(toc|navbox|headertemplate|footertemplate)[^"]*"[\s\S]*?<\/table>/gi, '')
    .replace(/<sup[^>]*class="[^"]*reference[^"]*"[\s\S]*?<\/sup>/gi, '')
    .replace(/<span[^>]*class="[^"]*mw-editsection[^"]*"[\s\S]*?<\/span>/gi, '')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|tr|br)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchWikisourceText(lang: string, pageTitle: string): Promise<string> {
  const host = `${lang || 'zh'}.wikisource.org`;
  const url = `https://${host}/w/api.php?action=parse&format=json&prop=text&redirects=1&page=${encodeURIComponent(
    pageTitle
  )}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Wikisource HTTP ${res.status}`);
  const j: any = await res.json();
  if (j?.error) throw new Error(j.error.info || 'Wikisource error');
  const html: string = j?.parse?.text?.['*'] || '';
  return stripWikisourceBoilerplate(stripHtmlTags(html));
}

async function fetchGutenbergChapters(
  gutenbergId: number,
  maxChapters: number
): Promise<Array<{ title: string; content: string }>> {
  const candidates = [
    `https://www.gutenberg.org/cache/epub/${gutenbergId}/pg${gutenbergId}.txt`,
    `https://www.gutenberg.org/files/${gutenbergId}/${gutenbergId}-0.txt`,
    `https://www.gutenberg.org/files/${gutenbergId}/${gutenbergId}.txt`,
  ];

  let raw = '';
  for (const url of candidates) {
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(15000),
      });
      if (r.ok) {
        const text = await r.text();
        if (text.length > 500) {
          raw = text;
          break;
        }
      }
    } catch {
      // try next mirror
    }
  }
  if (!raw) throw new Error(`Could not download Gutenberg #${gutenbergId}`);

  // Strip Gutenberg START / END boilerplate
  const startMatch = raw.match(/\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  const endMatch = raw.match(/\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i);
  let body = raw
    .slice(startMatch ? (startMatch.index || 0) + startMatch[0].length : 0, endMatch ? endMatch.index : undefined)
    .replace(/\r\n/g, '\n')
    .trim();

  // Split by chapter headings or into clean ~4,500-char reading chapters
  const headingRe = /\n{2,}((?:CHAPTER|BOOK|PART|ACT|STORY|TALE|FABLE|CANTO|LETTER)\s+[IVXLCDM\d]+[^\n]{0,80})\n{2,}/gi;
  const matches = [...body.matchAll(headingRe)];
  const chapters: Array<{ title: string; content: string }> = [];

  if (matches.length >= 2) {
    for (let i = 0; i < Math.min(matches.length, maxChapters); i += 1) {
      const start = (matches[i].index || 0) + matches[i][0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index || body.length : body.length;
      const slice = body.slice(start, end).trim();
      if (slice.length < 180) continue;
      // Keep each pre-translated chapter concise & readable (up to 9,000 source chars)
      const trimmed = slice.length > 9000 ? slice.slice(0, 9000).replace(/\s+\S*$/, '') : slice;
      chapters.push({
        title: matches[i][1].trim(),
        content: trimmed.replace(/\n(?!\n)/g, ' ').replace(/\n{3,}/g, '\n\n'),
      });
    }
  }

  if (chapters.length === 0) {
    // Fallback: slice into readable 4,500-char sections
    const paras = body
      .split(/\n{2,}/)
      .map((p) => p.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim())
      .filter((p) => p.length > 40);
    let buf: string[] = [];
    let len = 0;
    let idx = 1;
    for (const p of paras) {
      if (chapters.length >= maxChapters) break;
      buf.push(p);
      len += p.length;
      if (len >= 4200) {
        chapters.push({
          title: `Phần ${idx}`,
          content: buf.join('\n\n'),
        });
        idx += 1;
        buf = [];
        len = 0;
      }
    }
    if (buf.length > 0 && chapters.length < maxChapters) {
      chapters.push({ title: `Phần ${idx}`, content: buf.join('\n\n') });
    }
  }

  return chapters;
}

async function translateChunk(text: string, sl: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return '';

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(
        sl
      )}&tl=vi&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: any = await res.json();
      if (Array.isArray(data)) {
        if (typeof data[0] === 'string') return data.join('').trim();
        if (Array.isArray(data[0])) {
          return data.map((x: any) => (Array.isArray(x) ? x[0] || '' : '')).join('').trim();
        }
      }
      throw new Error('Bad format');
    } catch {
      await sleep(500 * (attempt + 1));
    }
  }
  throw new Error('Translation failed after 3 attempts');
}

function batchParagraphs(content: string, maxChars = 1100): string[] {
  const paras = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const batches: string[] = [];
  let cur: string[] = [];
  let len = 0;

  for (const p of paras) {
    if (p.length > maxChars) {
      if (cur.length) {
        batches.push(cur.join('\n\n'));
        cur = [];
        len = 0;
      }
      const sentences = p.match(/[^.!?。！？\n]+[.!?。！？\n]*\s*/g) || [p];
      let sub = '';
      for (const s of sentences) {
        if (sub.length + s.length > maxChars && sub.trim()) {
          batches.push(sub.trim());
          sub = s;
        } else {
          sub += s;
        }
      }
      if (sub.trim()) batches.push(sub.trim());
      continue;
    }
    if (len + p.length + 2 > maxChars && cur.length) {
      batches.push(cur.join('\n\n'));
      cur = [p];
      len = p.length;
    } else {
      cur.push(p);
      len += p.length + 2;
    }
  }
  if (cur.length) batches.push(cur.join('\n\n'));
  return batches;
}

async function translateFullText(
  title: string,
  content: string,
  lang: string,
  maxSourceChars = 11000
): Promise<{ title: string; content: string }> {
  const sl = normalizeLang(lang);
  const clipped =
    content.length > maxSourceChars
      ? content.slice(0, maxSourceChars).replace(/\n[^\n]*$/, '')
      : content;

  let viTitle = title;
  // Translate title only if it contains non-Vietnamese CJK or looks English
  if (/[\u4e00-\u9fff]/.test(title) || /^(CHAPTER|BOOK|PART|ACT|STORY|TALE|FABLE|CANTO|LETTER)\b/i.test(title)) {
    try {
      viTitle = polishVietnameseLiteraryStyle(await translateChunk(title, sl));
    } catch {
      viTitle = title;
    }
  }

  const batches = batchParagraphs(clipped, 1100);
  const out: string[] = [];
  // Translate 3 chunks concurrently for fast throughput
  for (let i = 0; i < batches.length; i += 3) {
    const slice = batches.slice(i, i + 3);
    const translated = await Promise.all(slice.map((b) => translateChunk(b, sl)));
    out.push(...translated);
    if (i + 3 < batches.length) await sleep(120);
  }

  return {
    title: viTitle,
    content: polishVietnameseLiteraryStyle(out.join('\n\n')),
  };
}

function loadBook(workId: string): BundledBook {
  const fp = path.join(BOOKS_DIR, `${workId}.json`);
  if (fs.existsSync(fp)) {
    try {
      return JSON.parse(fs.readFileSync(fp, 'utf8')) as BundledBook;
    } catch {
      // fallthrough
    }
  }
  return {
    workId,
    sourceName: 'Bản Việt Hóa Chuẩn Văn Phong (Tích hợp sẵn)',
    language: 'vi',
    chapters: {},
  };
}

function saveBook(book: BundledBook) {
  const fp = path.join(BOOKS_DIR, `${book.workId}.json`);
  fs.writeFileSync(fp, JSON.stringify(book, null, 2), 'utf8');
}

function rebuildManifest() {
  const files = fs
    .readdirSync(BOOKS_DIR)
    .filter((f) => f.endsWith('.json') && f !== 'manifest.json')
    .sort();
  const manifest: Record<string, { chapters: number }> = {};
  for (const f of files) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(BOOKS_DIR, f), 'utf8')) as BundledBook;
      manifest[data.workId] = { chapters: Object.keys(data.chapters || {}).length };
    } catch {
      // skip invalid
    }
  }
  fs.writeFileSync(
    path.join(BOOKS_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );
  return manifest;
}

async function processWork(work: LiteraryWorkRecord, maxChapters: number) {
  const book = loadBook(work.id);
  const cfg = work.sourceConfig;

  if (cfg.kind === 'wikisource-pages' && Array.isArray(cfg.pages)) {
    const limit = Math.min(cfg.pages.length, maxChapters);
    let added = 0;
    for (let i = 0; i < limit; i += 1) {
      const chKey = String(i + 1);
      if (book.chapters[chKey]?.content?.length > 150) continue; // already translated / hand-crafted

      const p = cfg.pages[i];
      try {
        const raw = await fetchWikisourceText(p.lang || cfg.lang || 'zh', p.page);
        if (raw.length < 40) continue;
        const tr = await translateFullText(p.title, raw, p.lang || cfg.lang || 'zh', 10000);
        book.chapters[chKey] = tr;
        added += 1;
        saveBook(book);
        console.log(`  [OK] ${work.id} #${chKey} (${tr.content.length} chars)`);
      } catch (e: any) {
        console.log(`  [ERR] ${work.id} #${chKey}: ${e.message}`);
      }
      await sleep(180);
    }
    console.log(`=> ${work.id}: ${Object.keys(book.chapters).length}/${cfg.pages.length} chapters ready (+${added} new)`);
    return;
  }

  if (cfg.kind === 'gutenberg' && cfg.gutenbergId) {
    const existingCount = Object.keys(book.chapters).length;
    if (existingCount >= maxChapters) {
      console.log(`=> ${work.id}: already has ${existingCount} chapters`);
      return;
    }
    try {
      const rawChapters = await fetchGutenbergChapters(cfg.gutenbergId, maxChapters);
      let added = 0;
      for (let i = 0; i < rawChapters.length; i += 1) {
        const chKey = String(i + 1);
        if (book.chapters[chKey]?.content?.length > 150) continue;
        const tr = await translateFullText(
          rawChapters[i].title,
          rawChapters[i].content,
          cfg.lang || 'en',
          7500
        );
        book.chapters[chKey] = tr;
        added += 1;
        saveBook(book);
        console.log(`  [OK] ${work.id} #${chKey} (${tr.content.length} chars)`);
      }
      console.log(`=> ${work.id}: ${Object.keys(book.chapters).length} chapters ready (+${added} new)`);
    } catch (e: any) {
      console.log(`  [ERR] ${work.id} (Gutenberg #${cfg.gutenbergId}): ${e.message}`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const workArg = args.find((a) => a.startsWith('--work='))?.split('=')[1];
  const limitArg = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] || 0);
  const mode = args.find((a) => a.startsWith('--mode='))?.split('=')[1] || 'priority';

  if (workArg) {
    const w = WORLD_LITERATURE_WORKS.find((x) => x.id === workArg);
    if (!w) {
      console.error('Work not found:', workArg);
      process.exit(1);
    }
    await processWork(w, limitArg || 200);
    rebuildManifest();
    return;
  }

  const nonVi = WORLD_LITERATURE_WORKS.filter((w) => w.sourceConfig.lang !== 'vi');

  if (mode === 'all') {
    for (const w of nonVi) {
      const lim = w.sourceConfig.kind === 'wikisource-pages' ? 200 : 12;
      await processWork(w, lim);
    }
  } else {
    // Priority Wave:
    // 1) 100% of shorter Wikisource works (lieu-trai-chi-di 13/13, truyen-genji 9/9, duong-gia-tuong, tay-han, son-hai-kinh)
    // 2) First 10 chapters of all 9 major Chinese 80-120 chapter epics
    // 3) First 4 chapters of top 20 world classics & fairy tales from Gutenberg
    const fullWsIds = new Set([
      'lieu-trai-chi-di',
      'truyen-genji',
      'duong-gia-tuong-dien-nghia',
      'tay-han-dien-nghia',
      'son-hai-kinh-than-thoai',
    ]);
    const topGutenbergIds = new Set([
      'nghin-le-mot-dem',
      'truyen-co-tich-grimm',
      'truyen-co-tich-andersen',
      'ngu-ngon-aesop',
      'truyen-co-tich-charles-perrault',
      'than-thoai-hy-lap-hesiod-ovid',
      'than-thoai-bac-au-edda',
      'sherlock-holmes',
      'don-quixote',
      'nhung-nguoi-khon-kho',
      'ba-nguoi-linh-ngu-lam',
      'hai-van-dam-duoi-day-bien',
      'dao-giau-vang',
      'alice-o-xu-so-dieu-ky',
      'ba-tuoc-dracula',
      'frankenstein-mary-shelley',
      'robinson-crusoe',
      'co-may-thoi-gian-wells',
      'chien-tranh-va-hoa-binh',
      'toi-ac-va-hinh-phat',
    ]);

    for (const w of nonVi) {
      if (fullWsIds.has(w.id)) {
        await processWork(w, 200);
      } else if (w.sourceConfig.kind === 'wikisource-pages') {
        await processWork(w, 10);
      } else if (topGutenbergIds.has(w.id)) {
        await processWork(w, 4);
      }
    }
  }

  const manifest = rebuildManifest();
  console.log('\n=== MANIFEST UPDATED ===');
  console.log(`Total pre-translated Vietnamese books: ${Object.keys(manifest).length}`);
  const totalCh = Object.values(manifest).reduce((s, v) => s + v.chapters, 0);
  console.log(`Total pre-translated Vietnamese chapters: ${totalCh}`);
}

main();

import type { LiteraryWorkRecord } from '../data/worldLiterature';
import { stripWikisourceBoilerplate } from './literaryStylePolisher';

export interface BundledVietnameseBook {
  workId: string;
  sourceName: string;
  language: string;
  chapters: Record<string, { title: string; content: string }>;
}

const bundledBookCache = new Map<string, BundledVietnameseBook | null>();
let bundledManifestPromise: Promise<Record<string, { chapters: number }>> | null = null;

function getBooksBaseUrl(): string {
  const base =
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env
      ?.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}books/`;
}

async function getBundledManifest(): Promise<Record<string, { chapters: number }>> {
  if (!bundledManifestPromise) {
    bundledManifestPromise = (async () => {
      try {
        const res = await fetch(`${getBooksBaseUrl()}manifest.json`);
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) return {};
        return (await res.json()) as Record<string, { chapters: number }>;
      } catch {
        return {};
      }
    })();
  }
  return bundledManifestPromise;
}

export async function loadBundledVietnameseBook(
  workId: string
): Promise<BundledVietnameseBook | null> {
  if (bundledBookCache.has(workId)) {
    return bundledBookCache.get(workId) || null;
  }
  const manifest = await getBundledManifest();
  if (!manifest[workId]) {
    bundledBookCache.set(workId, null);
    return null;
  }
  try {
    const url = `${getBooksBaseUrl()}${workId}.json`;
    const res = await fetch(url);
    const ct = res.headers.get('content-type') || '';
    if (!res.ok || !ct.includes('application/json')) {
      bundledBookCache.set(workId, null);
      return null;
    }
    const data = (await res.json()) as BundledVietnameseBook;
    bundledBookCache.set(workId, data);
    return data;
  } catch {
    bundledBookCache.set(workId, null);
    return null;
  }
}

export interface ClientTocEntry {
  chapter_no: number;
  chapter_title: string;
  language: string;
  source_name: string;
}

export interface ClientChapterPayload {
  id: string;
  work_id: string;
  chapter_no: number;
  chapter_title: string;
  language: string;
  source_name: string;
  source_url: string;
  content: string;
}

export interface ClientChapterResponse {
  chapter: ClientChapterPayload;
  toc: ClientTocEntry[];
  fromCache: boolean;
}

export interface ClientExternalHit {
  source: 'vi-wikisource' | 'gutenberg';
  sourceLabel: string;
  externalId: string;
  title: string;
  language: string;
  author?: string;
  snippet?: string;
  url: string;
}

function cleanWikisourceHtmlToText(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const removeSelectors = [
    'script',
    'style',
    '.mw-editsection',
    '.ws-noexport',
    '.noprint',
    '.navbox',
    '.metadata',
    '.header_notes',
    '.headertemplate',
    '.footertemplate',
    'table.toc',
    '#toc',
    'sup.reference',
  ];
  for (const sel of removeSelectors) {
    doc.querySelectorAll(sel).forEach((el) => el.remove());
  }

  const root =
    doc.querySelector('.mw-parser-output') || doc.body || doc.documentElement;
  const blocks: string[] = [];
  const walker = root.querySelectorAll('p, div.poem, blockquote, li, h2, h3, h4');

  if (walker.length > 0) {
    walker.forEach((el) => {
      // Skip nested elements already captured by a parent poem/blockquote
      if (el.closest('.poem') && !el.classList.contains('poem')) return;
      const text = (el.textContent || '')
        .replace(/\u00a0/g, ' ')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      if (text.length >= 2) {
        blocks.push(text);
      }
    });
  }

  if (blocks.length === 0) {
    const raw = (root.textContent || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return raw;
  }

  return blocks.join('\n\n');
}

async function fetchWikisourcePageDirect(
  lang: string,
  pageTitle: string
): Promise<{ text: string; url: string }> {
  const host = `${lang || 'vi'}.wikisource.org`;
  const apiUrl = `https://${host}/w/api.php?action=parse&format=json&origin=*&prop=text&redirects=1&page=${encodeURIComponent(
    pageTitle
  )}`;
  const res = await fetch(apiUrl);
  if (!res.ok) {
    throw new Error(`Wikisource trả về mã lỗi ${res.status}`);
  }
  const json = await res.json();
  if (json?.error) {
    throw new Error(json.error.info || 'Không tìm thấy trang trên Wikisource.');
  }
  const html: string = json?.parse?.text?.['*'] || '';
  const text = stripWikisourceBoilerplate(cleanWikisourceHtmlToText(html));
  const url = `https://${host}/wiki/${encodeURIComponent(
    pageTitle.replace(/ /g, '_')
  )}`;
  return { text, url };
}

function buildFallbackSynopsisContent(work: LiteraryWorkRecord): string {
  const parts = [
    `${work.title} (${work.originalTitle})`,
    `Tác giả: ${work.author} (${work.authorLifespan}) • Thời kỳ: ${work.publishedPeriod}`,
    `Bối cảnh lịch sử:\n${work.historicalContext}`,
    `Nội dung & Chủ đề cốt lõi:\n${work.plotAndThemesSummary}`,
    work.famousVietnameseExcerpt
      ? `Trích đoạn / Tâm điểm nghệ thuật:\n${work.famousVietnameseExcerpt}`
      : '',
    `Giá trị & Ảnh hưởng lịch sử:\n${work.literaryAndHistoricalImpact}`,
  ].filter(Boolean);

  if (work.sourceConfig.kind === 'gutenberg' && work.sourceConfig.gutenbergId) {
    parts.push(
      `Lưu ý: Phiên bản web tĩnh (GitHub Pages) không chạy máy chủ proxy Project Gutenberg cục bộ. Bạn có thể đọc toàn văn tiếng gốc trực tiếp tại Project Gutenberg (#${work.sourceConfig.gutenbergId}): https://www.gutenberg.org/ebooks/${work.sourceConfig.gutenbergId}`
    );
  }
  return parts.join('\n\n');
}

/**
 * Directly fetches a catalog work chapter from browser-accessible CORS APIs
 * (Wikimedia Wikisource `origin=*` API) when the local Node/PostgreSQL backend
 * is unavailable (e.g. on GitHub Pages static deployment).
 */
export async function fetchCatalogChapterDirect(
  work: LiteraryWorkRecord,
  chapterNo: number
): Promise<ClientChapterResponse> {
  const cfg = work.sourceConfig;
  const bundled = await loadBundledVietnameseBook(work.id);

  // Build TOC (enriching with bundled Vietnamese chapter titles when available)
  const buildTocWithBundled = (): ClientTocEntry[] => {
    if (cfg.kind === 'wikisource-pages' && Array.isArray(cfg.pages) && cfg.pages.length > 0) {
      return cfg.pages.map((p, idx) => {
        const chNum = idx + 1;
        const bundledCh = bundled?.chapters?.[String(chNum)];
        return {
          chapter_no: chNum,
          chapter_title: bundledCh ? bundledCh.title : p.title,
          language: bundledCh ? 'vi' : p.lang || cfg.lang || 'vi',
          source_name: bundledCh
            ? bundled.sourceName
            : `${(p.lang || cfg.lang || 'vi').toUpperCase()} Wikisource`,
        };
      });
    }
    if (bundled) {
      return Object.keys(bundled.chapters)
        .map(Number)
        .sort((a, b) => a - b)
        .map((num) => ({
          chapter_no: num,
          chapter_title: bundled.chapters[String(num)].title,
          language: 'vi',
          source_name: bundled.sourceName,
        }));
    }
    return [];
  };

  // Priority #1: Instant 0ms pre-translated Vietnamese literary edition
  const bundledChapter = bundled?.chapters?.[String(chapterNo)];
  if (bundled && bundledChapter) {
    const toc = buildTocWithBundled();
    return {
      chapter: {
        id: `${work.id}::ch-${chapterNo}`,
        work_id: work.id,
        chapter_no: chapterNo,
        chapter_title: bundledChapter.title,
        language: 'vi',
        source_name: bundled.sourceName,
        source_url:
          cfg.kind === 'wikisource-pages' && cfg.pages?.[chapterNo - 1]
            ? `https://${cfg.pages[chapterNo - 1].lang || cfg.lang || 'zh'}.wikisource.org/wiki/${encodeURIComponent(
                cfg.pages[chapterNo - 1].page.replace(/ /g, '_')
              )}`
            : 'https://vi.wikisource.org',
        content: bundledChapter.content,
      },
      toc,
      fromCache: true,
    };
  }

  if (cfg.kind === 'wikisource-pages' && Array.isArray(cfg.pages) && cfg.pages.length > 0) {
    const safeIdx = Math.min(Math.max(1, chapterNo), cfg.pages.length) - 1;
    const target = cfg.pages[safeIdx];
    const lang = target.lang || cfg.lang || 'vi';

    const toc = buildTocWithBundled();

    try {
      const { text, url } = await fetchWikisourcePageDirect(lang, target.page);
      const finalContent =
        text && text.length >= 60 ? text : buildFallbackSynopsisContent(work);
      return {
        chapter: {
          id: `${work.id}::ch-${safeIdx + 1}`,
          work_id: work.id,
          chapter_no: safeIdx + 1,
          chapter_title: target.title,
          language: lang,
          source_name: `${lang.toUpperCase()} Wikisource (Trực tiếp)`,
          source_url: url,
          content: finalContent,
        },
        toc,
        fromCache: false,
      };
    } catch {
      return {
        chapter: {
          id: `${work.id}::ch-${safeIdx + 1}`,
          work_id: work.id,
          chapter_no: safeIdx + 1,
          chapter_title: target.title,
          language: 'vi',
          source_name: 'Tóm lược & Trích yếu Tích hợp',
          source_url: `https://${lang}.wikisource.org/wiki/${encodeURIComponent(
            target.page.replace(/ /g, '_')
          )}`,
          content: buildFallbackSynopsisContent(work),
        },
        toc,
        fromCache: false,
      };
    }
  }

  // Gutenberg or other works on static hosting: return rich Vietnamese dossier + official Gutenberg link
  const gutenbergId = cfg.gutenbergId;
  const sourceUrl = gutenbergId
    ? `https://www.gutenberg.org/ebooks/${gutenbergId}`
    : 'https://vi.wikisource.org';

  return {
    chapter: {
      id: `${work.id}::ch-1`,
      work_id: work.id,
      chapter_no: 1,
      chapter_title: `${work.shortName} — Tóm lược & Trích đoạn Kinh điển`,
      language: 'vi',
      source_name: gutenbergId
        ? `Project Gutenberg #${gutenbergId} (Tóm lược Tiếng Việt)`
        : 'Kho Tư Liệu Văn Học',
      source_url: sourceUrl,
      content: buildFallbackSynopsisContent(work),
    },
    toc: [
      {
        chapter_no: 1,
        chapter_title: `${work.shortName} — Tóm lược & Trích đoạn`,
        language: 'vi',
        source_name: 'Tư liệu tích hợp',
      },
    ],
    fromCache: false,
  };
}

export async function fetchExternalBookChapterDirect(
  hit: ClientExternalHit
): Promise<ClientChapterResponse> {
  if (hit.source === 'vi-wikisource') {
    const { text, url } = await fetchWikisourcePageDirect('vi', hit.externalId);
    return {
      chapter: {
        id: `ext-vi-${hit.externalId}`,
        work_id: `ext-vi-${hit.externalId}`,
        chapter_no: 1,
        chapter_title: hit.title,
        language: 'vi',
        source_name: 'VI Wikisource (Trực tiếp)',
        source_url: url,
        content: text || 'Không có nội dung văn bản trên trang này.',
      },
      toc: [
        {
          chapter_no: 1,
          chapter_title: hit.title,
          language: 'vi',
          source_name: 'VI Wikisource',
        },
      ],
      fromCache: false,
    };
  }

  const url = `https://www.gutenberg.org/ebooks/${encodeURIComponent(
    hit.externalId
  )}`;
  return {
    chapter: {
      id: `ext-gb-${hit.externalId}`,
      work_id: `ext-gb-${hit.externalId}`,
      chapter_no: 1,
      chapter_title: hit.title,
      language: 'en',
      source_name: 'Project Gutenberg',
      source_url: url,
      content: `${hit.title}${hit.author ? ` — ${hit.author}` : ''}\n\nBạn có thể đọc toàn văn tác phẩm này trực tiếp tại Project Gutenberg:\n${url}`,
    },
    toc: [
      {
        chapter_no: 1,
        chapter_title: hit.title,
        language: 'en',
        source_name: 'Project Gutenberg',
      },
    ],
    fromCache: false,
  };
}

export async function searchExternalLiteratureDirect(query: string): Promise<{
  viWikisource: ClientExternalHit[];
  gutenberg: ClientExternalHit[];
}> {
  const [viRes, gbRes] = await Promise.allSettled([
    fetch(
      `https://vi.wikisource.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=8&srsearch=${encodeURIComponent(
        query
      )}`
    ).then((r) => r.json()),
    fetch(
      `https://gutendex.com/books/?search=${encodeURIComponent(query)}`
    ).then((r) => r.json()),
  ]);

  const viWikisource: ClientExternalHit[] =
    viRes.status === 'fulfilled' && Array.isArray(viRes.value?.query?.search)
      ? viRes.value.query.search.map((s: any) => ({
          source: 'vi-wikisource',
          sourceLabel: 'Wikisource Tiếng Việt',
          externalId: String(s.title),
          title: String(s.title),
          language: 'vi',
          snippet: String(s.snippet || '').replace(/<[^>]+>/g, ''),
          url: `https://vi.wikisource.org/wiki/${encodeURIComponent(
            String(s.title).replace(/ /g, '_')
          )}`,
        }))
      : [];

  const gutenberg: ClientExternalHit[] =
    gbRes.status === 'fulfilled' && Array.isArray(gbRes.value?.results)
      ? gbRes.value.results.slice(0, 8).map((b: any) => ({
          source: 'gutenberg',
          sourceLabel: 'Project Gutenberg',
          externalId: String(b.id),
          title: String(b.title),
          language: Array.isArray(b.languages) && b.languages[0] ? String(b.languages[0]) : 'en',
          author: Array.isArray(b.authors)
            ? b.authors.map((a: any) => a.name).join(', ')
            : undefined,
          url: `https://www.gutenberg.org/ebooks/${b.id}`,
        }))
      : [];

  return { viWikisource, gutenberg };
}

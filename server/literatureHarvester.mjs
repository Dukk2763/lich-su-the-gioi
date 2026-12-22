import { getPool, ensureReady, SCHEMA_NAME } from './worldHistoryDb.mjs';

const UA =
  'ChronosWorldHistoryEncyclopedia/1.0 (local educational reader; contact: local@chronos.dev)';

function stripMediaWikiRaw(raw) {
  let s = String(raw || '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<noinclude[\s\S]*?<\/noinclude>/gi, '');
  s = s.replace(/<ref[^>]*\/>/gi, '');
  s = s.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  s = s.replace(/\{\{(?:[Cc]hất lượng vk|[Tt]ương tự|[Cc]uối trang|[Rr]eflist|[Hh]eader)[^}]*\}\}/g, '');
  s = s.replace(/\{\{đầu đề[\s\S]*?\n\}\}/gi, '');
  s = s.replace(/\{\{(?:giữa|center)\|([\s\S]*?)\}\}/gi, '\n$1\n');
  s = s.replace(/\{\{[^{}\n]+\}\}/g, '');
  s = s.replace(/<\/?poem[^>]*>/gi, '\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/\[\[:?(?:[a-z]+:)*[^|\]]+\|([^\]]+)\]\]/gi, '$1');
  s = s.replace(/\[\[:?(?:[a-z]+:)*([^\]]+)\]\]/gi, '$1');
  s = s.replace(/'''([^']+)'''/g, '$1');
  s = s.replace(/''([^']+)''/g, '$1');
  s = s.replace(/<[^>]+>/g, '');
  return s
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function stripParsedHtml(html) {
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

/**
 * Fetch and clean a Wikisource page from any language subdomain ('vi', 'zh', 'en', 'fr')
 */
export async function fetchWikisourcePageText(lang, pageTitle) {
  const host = `https://${lang}.wikisource.org`;
  const parseUrl = `${host}/w/api.php?action=parse&page=${encodeURIComponent(
    pageTitle
  )}&prop=text|displaytitle&redirects=1&format=json`;
  const res = await fetch(parseUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    throw new Error(`Wikisource (${lang}) trả về mã HTTP ${res.status}`);
  }
  const data = await res.json();
  if (data?.error) {
    throw new Error(data.error.info || `Không tìm thấy trang "${pageTitle}"`);
  }
  const html = data?.parse?.text?.['*'] || '';
  let text = stripParsedHtml(html);

  // Fallback to raw revision if parsed text was empty
  if (text.length < 60) {
    const revUrl = `${host}/w/api.php?action=query&prop=revisions&rvslots=main&rvprop=content&redirects=1&titles=${encodeURIComponent(
      pageTitle
    )}&format=json`;
    const rRes = await fetch(revUrl, { headers: { 'User-Agent': UA } });
    const rData = await rRes.json();
    const p = Object.values(rData?.query?.pages || {})[0];
    text = stripMediaWikiRaw(p?.revisions?.[0]?.slots?.main?.['*'] || '');
  }

  return {
    text,
    sourceUrl: `${host}/wiki/${encodeURIComponent(pageTitle)}`,
    sourceName:
      lang === 'vi'
        ? 'Wikisource Tiếng Việt'
        : lang === 'zh'
        ? 'Wikisource Hán Văn Cổ Điển (維基文庫)'
        : lang === 'fr'
        ? 'Wikisource Pháp Văn'
        : 'Wikisource Quốc Tế',
  };
}

/**
 * Fetch a full Project Gutenberg book, strip boilerplate, split into chapters, and return array of chapters
 */
export async function fetchAndSplitGutenbergBook(gutenbergId) {
  const urls = [
    `https://www.gutenberg.org/cache/epub/${gutenbergId}/pg${gutenbergId}.txt`,
    `https://www.gutenberg.org/files/${gutenbergId}/${gutenbergId}-0.txt`,
    `https://www.gutenberg.org/files/${gutenbergId}/${gutenbergId}.txt`,
  ];

  let raw = '';
  let usedUrl = urls[0];
  for (const u of urls) {
    try {
      const res = await fetch(u, { headers: { 'User-Agent': UA } });
      if (res.ok) {
        const txt = await res.text();
        if (txt && txt.length > 1500) {
          raw = txt;
          usedUrl = u;
          break;
        }
      }
    } catch {
      // try next mirror URL
    }
  }

  if (!raw) {
    throw new Error(
      `Không tải được văn bản gốc Project Gutenberg #${gutenbergId}`
    );
  }

  // Normalize CRLF
  raw = raw.replace(/\r\n/g, '\n');

  // Strip Project Gutenberg header and footer markers
  const startMatch = raw.match(
    /\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\*\*\*/i
  );
  if (startMatch && startMatch.index !== undefined) {
    raw = raw.slice(startMatch.index + startMatch[0].length);
  }
  const endMatch = raw.match(
    /\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK/i
  );
  if (endMatch && endMatch.index !== undefined) {
    raw = raw.slice(0, endMatch.index);
  }
  raw = raw.trim();

  // Detect real chapter / book / canto / act / story headings (skipping compact TOC lines near top)
  const headingRegex =
    /\n{2,}[ \t]*((?:CHAPTER|BOOK|CANTO|ACT|SCENE|STORY|ADVENTURE|VOLUME|PART|LETTER|STAVE)\s+(?:[IVXLCDM]+|\d+|[A-Z]+)(?:[.:—\- ][^\n]{0,90})?)\n/gi;

  const matches = [];
  let m;
  while ((m = headingRegex.exec(raw)) !== null) {
    matches.push({ index: m.index, heading: m[1].replace(/\s+/g, ' ').trim() });
  }

  // Filter out dense Table-of-Contents lines (where next heading is < 650 chars away)
  const realHeadings = matches.filter((item, idx) => {
    const nextIdx = idx + 1 < matches.length ? matches[idx + 1].index : raw.length;
    return nextIdx - item.index >= 900;
  });

  const chapters = [];
  if (realHeadings.length >= 3 && realHeadings.length <= 450) {
    for (let i = 0; i < realHeadings.length; i++) {
      const start = realHeadings[i].index;
      const end =
        i + 1 < realHeadings.length ? realHeadings[i + 1].index : raw.length;
      const body = raw.slice(start, end).trim();
      // Grab optional subtitle line immediately after heading
      const firstLines = body.split('\n').map((l) => l.trim()).filter(Boolean);
      let title = realHeadings[i].heading;
      if (
        firstLines[1] &&
        firstLines[1].length < 85 &&
        firstLines[1] !== title &&
        !/^[a-z]/.test(firstLines[1])
      ) {
        title = `${title} — ${firstLines[1]}`;
      }
      chapters.push({
        chapterNo: i + 1,
        title: title.slice(0, 140),
        content: body,
      });
    }
  } else {
    // Cleanly chunk into ~18,000-character reading sections at paragraph boundaries
    const paras = raw.split(/\n{2,}/);
    let buf = [];
    let len = 0;
    let chNo = 1;
    for (const p of paras) {
      buf.push(p);
      len += p.length;
      if (len >= 18000) {
        chapters.push({
          chapterNo: chNo,
          title: `Phần ${chNo}`,
          content: buf.join('\n\n').trim(),
        });
        chNo++;
        buf = [];
        len = 0;
      }
    }
    if (buf.length > 0) {
      chapters.push({
        chapterNo: chNo,
        title: `Phần ${chNo}`,
        content: buf.join('\n\n').trim(),
      });
    }
  }

  return {
    chapters,
    sourceUrl: `https://www.gutenberg.org/ebooks/${gutenbergId}`,
    rawMirrorUrl: usedUrl,
    sourceName: `Project Gutenberg Digital Library (EBook #${gutenbergId})`,
  };
}

/**
 * Retrieve chapter list + specific chapter content for any catalog work or external work,
 * automatically persisting fetched chapters into PostgreSQL `world_history.public.literature_chapters`!
 */
export async function getOrHarvestWorkChapter({
  workId,
  chapterNo = 1,
  workMeta = null,
}) {
  await ensureReady();
  const pool = getPool();

  // 1. Look up work definition from `literature_works` if not supplied
  let meta = workMeta;
  if (!meta) {
    const wRes = await pool.query(
      `SELECT * FROM ${SCHEMA_NAME}.literature_works WHERE id = $1 LIMIT 1`,
      [workId]
    );
    meta = wRes.rows[0] || null;
  }

  const sourceConfig = meta?.source_config || meta?.sourceConfig || {};

  // 2. Check existing chapters in PostgreSQL
  const listRes = await pool.query(
    `SELECT chapter_no, chapter_title, language, source_name
     FROM ${SCHEMA_NAME}.literature_chapters
     WHERE work_id = $1
     ORDER BY chapter_no ASC`,
    [workId]
  );

  // Merge DB TOC with full declared pages list (so partially pre-seeded works still show 100% full TOC!)
  const buildMergedToc = (dbRows) => {
    if (
      sourceConfig.kind === 'wikisource-pages' &&
      Array.isArray(sourceConfig.pages) &&
      sourceConfig.pages.length > dbRows.length
    ) {
      const dbMap = new Map(dbRows.map((r) => [Number(r.chapter_no), r]));
      return sourceConfig.pages.map((p, idx) => {
        const no = idx + 1;
        const existing = dbMap.get(no);
        return (
          existing || {
            chapter_no: no,
            chapter_title: p.title || `Chương ${no}`,
            language: p.lang || sourceConfig.lang || 'vi',
            source_name:
              (p.lang || sourceConfig.lang) === 'zh'
                ? 'Wikisource Hán Văn Cổ Điển'
                : 'Wikisource Tiếng Việt',
          }
        );
      });
    }
    return dbRows;
  };

  const hitRes = await pool.query(
    `SELECT *
     FROM ${SCHEMA_NAME}.literature_chapters
     WHERE work_id = $1 AND chapter_no = $2
     LIMIT 1`,
    [workId, Number(chapterNo)]
  );

  if (
    hitRes.rows.length > 0 &&
    String(hitRes.rows[0].content || '').length > 80
  ) {
    return {
      chapter: hitRes.rows[0],
      toc: buildMergedToc(listRes.rows),
      fromCache: true,
    };
  }

  if (!meta) {
    throw new Error(`Không tìm thấy thông tin tác phẩm "${workId}"`);
  }

  // Case A: Wikisource subpage list (vi, zh, en, fr)
  if (
    sourceConfig.kind === 'wikisource-pages' &&
    Array.isArray(sourceConfig.pages)
  ) {
    const idx = Math.max(
      0,
      Math.min(sourceConfig.pages.length - 1, Number(chapterNo) - 1)
    );
    const spec = sourceConfig.pages[idx];
    const lang = spec.lang || sourceConfig.lang || 'vi';
    const fetched = await fetchWikisourcePageText(lang, spec.page);
    const record = {
      id: `${workId}::${idx + 1}`,
      work_id: workId,
      chapter_no: idx + 1,
      chapter_title: spec.title || `Chương ${idx + 1}`,
      language: lang,
      source_name: fetched.sourceName,
      source_url: fetched.sourceUrl,
      content: fetched.text,
    };

    await pool.query(
      `INSERT INTO ${SCHEMA_NAME}.literature_chapters
       (id, work_id, chapter_no, chapter_title, language, source_name, source_url, content, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
       ON CONFLICT (id) DO UPDATE SET
         chapter_title = EXCLUDED.chapter_title,
         content = EXCLUDED.content,
         source_name = EXCLUDED.source_name,
         source_url = EXCLUDED.source_url,
         updated_at = NOW()`,
      [
        record.id,
        record.work_id,
        record.chapter_no,
        record.chapter_title,
        record.language,
        record.source_name,
        record.source_url,
        record.content,
      ]
    );

    const fullToc = sourceConfig.pages.map((p, i) => ({
      chapter_no: i + 1,
      chapter_title: p.title || `Chương ${i + 1}`,
      language: p.lang || sourceConfig.lang || 'vi',
      source_name: fetched.sourceName,
    }));

    return {
      chapter: record,
      toc: fullToc,
      fromCache: false,
    };
  }

  // Case B: Project Gutenberg Full Book (harvests & caches ALL chapters in 1 transaction!)
  if (sourceConfig.kind === 'gutenberg' && sourceConfig.gutenbergId) {
    const parsedBook = await fetchAndSplitGutenbergBook(
      sourceConfig.gutenbergId
    );
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      for (const ch of parsedBook.chapters) {
        await client.query(
          `INSERT INTO ${SCHEMA_NAME}.literature_chapters
           (id, work_id, chapter_no, chapter_title, language, source_name, source_url, content, updated_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
           ON CONFLICT (id) DO UPDATE SET
             chapter_title = EXCLUDED.chapter_title,
             content = EXCLUDED.content,
             source_name = EXCLUDED.source_name,
             source_url = EXCLUDED.source_url,
             updated_at = NOW()`,
          [
            `${workId}::${ch.chapterNo}`,
            workId,
            ch.chapterNo,
            ch.title,
            sourceConfig.lang || 'en',
            parsedBook.sourceName,
            parsedBook.sourceUrl,
            ch.content,
          ]
        );
      }
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }

    const targetNo = Math.max(
      1,
      Math.min(parsedBook.chapters.length, Number(chapterNo) || 1)
    );
    const chosen = parsedBook.chapters[targetNo - 1];
    return {
      chapter: {
        id: `${workId}::${chosen.chapterNo}`,
        work_id: workId,
        chapter_no: chosen.chapterNo,
        chapter_title: chosen.title,
        language: sourceConfig.lang || 'en',
        source_name: parsedBook.sourceName,
        source_url: parsedBook.sourceUrl,
        content: chosen.content,
      },
      toc: parsedBook.chapters.map((c) => ({
        chapter_no: c.chapterNo,
        chapter_title: c.title,
        language: sourceConfig.lang || 'en',
        source_name: parsedBook.sourceName,
      })),
      fromCache: false,
    };
  }

  throw new Error(`Chưa có cấu hình nguồn đọc trực tuyến cho "${workId}"`);
}

/**
 * Multi-source live search across Wikisource Tiếng Việt + Project Gutenberg (Gutendex 70,000+ books)
 */
export async function searchMultiSourceLiterature(queryStr) {
  const q = String(queryStr || '').trim();
  if (!q) return { viWikisource: [], gutenberg: [] };

  const [viRes, gutRes] = await Promise.allSettled([
    (async () => {
      const url = `https://vi.wikisource.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        q
      )}&srlimit=12&format=json`;
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      const d = await r.json();
      return (d?.query?.search || [])
        .filter((s) => !s.title.startsWith('Mục lục:'))
        .map((s) => ({
          source: 'vi-wikisource',
          sourceLabel: 'Wikisource Tiếng Việt',
          externalId: s.title,
          title: s.title,
          snippet: String(s.snippet || '').replace(/<[^>]+>/g, ''),
          language: 'vi',
          url: `https://vi.wikisource.org/wiki/${encodeURIComponent(s.title)}`,
        }));
    })(),
    (async () => {
      try {
        const url = `https://gutendex.com/books/?search=${encodeURIComponent(q)}`;
        const r = await fetch(url, {
          headers: { 'User-Agent': UA },
          signal: AbortSignal.timeout(4500),
        });
        const ct = r.headers.get('content-type') || '';
        if (r.ok && ct.includes('json')) {
          const d = await r.json();
          const list = (d?.results || []).slice(0, 12).map((b) => ({
            source: 'gutenberg',
            sourceLabel: `Project Gutenberg #${b.id}`,
            externalId: String(b.id),
            title: b.title,
            author:
              (b.authors || []).map((a) => a.name).join('; ') || 'Khuyết danh',
            language: (b.languages || ['en'])[0],
            downloadCount: b.download_count || 0,
            coverUrl: b.formats?.['image/jpeg'] || '',
            url: `https://www.gutenberg.org/ebooks/${b.id}`,
          }));
          if (list.length > 0) return list;
        }
      } catch {
        // Fallback directly to official Gutenberg OPDS/HTML quick search below
      }

      // Fast direct fallback via Gutenberg HTML search when Gutendex mirror is slow
      const fbUrl = `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(
        q
      )}&submit_search=Go`;
      const fbRes = await fetch(fbUrl, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(6000),
      });
      const html = await fbRes.text();
      const hits = [];
      const itemRe =
        /<li class="booklink">[\s\S]*?<a class="link" href="\/ebooks\/(\d+)"[^>]*>[\s\S]*?<span class="title">([^<]+)<\/span>(?:[\s\S]*?<span class="subtitle">([^<]+)<\/span>)?[\s\S]*?<\/li>/gi;
      let m;
      while ((m = itemRe.exec(html)) !== null && hits.length < 12) {
        const id = m[1];
        hits.push({
          source: 'gutenberg',
          sourceLabel: `Project Gutenberg #${id}`,
          externalId: id,
          title: m[2].trim(),
          author: (m[3] || 'Project Gutenberg').trim(),
          language: 'en',
          url: `https://www.gutenberg.org/ebooks/${id}`,
        });
      }
      return hits;
    })(),
  ]);

  return {
    viWikisource: viRes.status === 'fulfilled' ? viRes.value : [],
    gutenberg: gutRes.status === 'fulfilled' ? gutRes.value : [],
  };
}

/**
 * Open and read ANY external book/page found via Multi-Source Live Search!
 * Supports both Wikisource Tiếng Việt (including automatic subpage TOC discovery!) and Project Gutenberg #ID.
 */
export async function readExternalMultiSourceBook({
  source,
  externalId,
  chapterNo = 1,
}) {
  if (source === 'gutenberg') {
    const workId = `ext-gutenberg-${externalId}`;
    return getOrHarvestWorkChapter({
      workId,
      chapterNo,
      workMeta: {
        id: workId,
        sourceConfig: {
          kind: 'gutenberg',
          gutenbergId: Number(externalId),
          lang: 'en',
        },
      },
    });
  }

  if (source === 'vi-wikisource') {
    // Check if this page has subpages (e.g. "Ngọn cỏ gió đùa" -> "/I", "/II"...)
    const baseTitle = String(externalId).split('/')[0];
    const subUrl = `https://vi.wikisource.org/w/api.php?action=query&list=allpages&apprefix=${encodeURIComponent(
      baseTitle + '/'
    )}&aplimit=150&format=json`;
    const subRes = await fetch(subUrl, { headers: { 'User-Agent': UA } });
    const subData = await subRes.json();
    const subPages = (subData?.query?.allpages || []).map((p) => p.title);

    const pagesSpec =
      subPages.length >= 2
        ? subPages.map((p) => ({
            page: p,
            title: p.slice(baseTitle.length + 1),
            lang: 'vi',
          }))
        : [{ page: String(externalId), title: String(externalId), lang: 'vi' }];

    const safeSlug = Buffer.from(baseTitle).toString('base64url').slice(0, 36);
    const workId = `ext-viws-${safeSlug}`;

    return getOrHarvestWorkChapter({
      workId,
      chapterNo,
      workMeta: {
        id: workId,
        sourceConfig: {
          kind: 'wikisource-pages',
          lang: 'vi',
          pages: pagesSpec,
        },
      },
    });
  }

  throw new Error(`Nguồn không hợp lệ: ${source}`);
}

const TTS_MEMORY_CACHE = new Map();
const MAX_TTS_CACHE_ITEMS = 400;

/**
 * Synthesize natural speech MP3 buffer for Audiobook Story Narration (`vi`, `en`, `zh`, `fr`)
 * with LRU in-memory caching so rewinding/replaying sentences is instantaneous.
 */
export async function synthesizeLiteratureSpeechMp3({ lang = 'vi', text = '' }) {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);
  if (!clean) {
    throw new Error('Không có nội dung văn bản để đọc');
  }

  const tl =
    lang === 'zh'
      ? 'zh-CN'
      : lang === 'fr'
      ? 'fr'
      : lang === 'en'
      ? 'en'
      : 'vi';

  const cacheKey = `${tl}::${clean}`;
  if (TTS_MEMORY_CACHE.has(cacheKey)) {
    return TTS_MEMORY_CACHE.get(cacheKey);
  }

  const ttsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
    tl
  )}&q=${encodeURIComponent(clean)}`;

  const res = await fetch(ttsUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      Referer: 'https://translate.google.com/',
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Dịch vụ giọng đọc TTS trả về mã HTTP ${res.status}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 256) {
    throw new Error('Luồng âm thanh TTS rỗng');
  }

  if (TTS_MEMORY_CACHE.size >= MAX_TTS_CACHE_ITEMS) {
    const oldestKey = TTS_MEMORY_CACHE.keys().next().value;
    if (oldestKey) TTS_MEMORY_CACHE.delete(oldestKey);
  }
  TTS_MEMORY_CACHE.set(cacheKey, buf);
  return buf;
}

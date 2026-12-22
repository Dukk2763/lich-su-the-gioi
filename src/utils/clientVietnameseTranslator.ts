/**
 * Client-side Vietnamese Auto-Translation Engine for Non-Vietnamese Literature Chapters
 * ------------------------------------------------------------------------------------
 * Translates Classical Chinese (zh), English (en), French (fr), Japanese (ja), etc.
 * chapters into readable Vietnamese directly in the browser (works on both localhost
 * and static GitHub Pages) with persistent localStorage caching for 0ms repeat opens.
 */

import {
  polishVietnameseLiteraryStyle,
  stripWikisourceBoilerplate,
} from './literaryStylePolisher';

export interface TranslatedChapterResult {
  title: string;
  content: string;
  provider: string;
}

const CACHE_INDEX_KEY = 'chronos_vi_trans_index_v1';
const CACHE_ITEM_PREFIX = 'chronos_vi_trans_item_v1::';
const MAX_CACHED_CHAPTERS = 40;

function normalizeSourceLang(lang: string): string {
  const lower = (lang || 'auto').toLowerCase();
  if (lower.startsWith('zh')) return 'zh-CN';
  if (lower.startsWith('en')) return 'en';
  if (lower.startsWith('fr')) return 'fr';
  if (lower.startsWith('ja')) return 'ja';
  if (lower.startsWith('ru')) return 'ru';
  if (lower.startsWith('de')) return 'de';
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('it')) return 'it';
  return 'auto';
}

export function getCachedVietnameseTranslation(
  cacheKey: string
): TranslatedChapterResult | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_ITEM_PREFIX + cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TranslatedChapterResult;
    if (parsed && typeof parsed.content === 'string' && parsed.content.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function saveCachedVietnameseTranslation(
  cacheKey: string,
  value: TranslatedChapterResult
): void {
  if (typeof window === 'undefined') return;
  try {
    const idxRaw = window.localStorage.getItem(CACHE_INDEX_KEY);
    const idx: string[] = idxRaw ? JSON.parse(idxRaw) : [];
    const filtered = idx.filter((k) => k !== cacheKey);
    filtered.push(cacheKey);

    while (filtered.length > MAX_CACHED_CHAPTERS) {
      const oldest = filtered.shift();
      if (oldest) {
        window.localStorage.removeItem(CACHE_ITEM_PREFIX + oldest);
      }
    }

    window.localStorage.setItem(CACHE_ITEM_PREFIX + cacheKey, JSON.stringify(value));
    window.localStorage.setItem(CACHE_INDEX_KEY, JSON.stringify(filtered));
  } catch {
    // Ignore localStorage quota exceeded
  }
}

async function translateSingleChunkClients5(
  text: string,
  sl: string,
  signal?: AbortSignal
): Promise<string> {
  const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(
    sl
  )}&tl=vi&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Clients5 HTTP ${res.status}`);
  }
  const data = await res.json();
  // Response can be ["translated"] or [["translated", "orig"]]
  if (Array.isArray(data)) {
    if (typeof data[0] === 'string') {
      return data.join('');
    }
    if (Array.isArray(data[0])) {
      return data
        .map((item: unknown) =>
          Array.isArray(item) && typeof item[0] === 'string' ? item[0] : ''
        )
        .join('');
    }
  }
  throw new Error('Unexpected Clients5 translation format');
}

async function translateSingleChunkGtx(
  text: string,
  sl: string,
  signal?: AbortSignal
): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
    sl
  )}&tl=vi&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`GTX HTTP ${res.status}`);
  }
  const data = await res.json();
  if (Array.isArray(data?.[0])) {
    return (data[0] as unknown[])
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
      .join('');
  }
  throw new Error('Unexpected GTX translation format');
}

async function translateSingleChunk(
  text: string,
  sl: string,
  signal?: AbortSignal
): Promise<{ text: string; provider: string }> {
  const trimmed = text.trim();
  if (!trimmed) return { text: '', provider: 'none' };

  try {
    const out = await translateSingleChunkClients5(trimmed, sl, signal);
    if (out.trim()) return { text: out.trim(), provider: 'Google Dịch Tự Động' };
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  const outGtx = await translateSingleChunkGtx(trimmed, sl, signal);
  return { text: outGtx.trim(), provider: 'Google Dịch (GTX)' };
}

/**
 * Splits chapter text into paragraph-preserving batches of <= ~950 characters
 * so GET query strings stay well below URL limits and paragraph structure stays 1:1.
 */
function buildParagraphBatches(content: string, maxChars = 950): string[][] {
  const paragraphs = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const batches: string[][] = [];
  let current: string[] = [];
  let currentLen = 0;

  for (const para of paragraphs) {
    // If a single paragraph is huge, split it by sentence boundaries so URL never overflows
    if (para.length > maxChars) {
      if (current.length > 0) {
        batches.push(current);
        current = [];
        currentLen = 0;
      }
      const sentences = para.match(/[^.!?。！？\n]+[.!?。！？\n]*\s*/g) || [para];
      let subBuf = '';
      for (const s of sentences) {
        if (subBuf.length + s.length > maxChars && subBuf.trim()) {
          batches.push([subBuf.trim()]);
          subBuf = s;
        } else {
          subBuf += s;
        }
      }
      if (subBuf.trim()) batches.push([subBuf.trim()]);
      continue;
    }

    const projected = currentLen + (current.length > 0 ? 2 : 0) + para.length;
    if (projected > maxChars && current.length > 0) {
      batches.push(current);
      current = [para];
      currentLen = para.length;
    } else {
      current.push(para);
      currentLen = projected;
    }
  }

  if (current.length > 0) {
    batches.push(current);
  }
  return batches;
}

export async function translateChapterToVietnamese(params: {
  cacheKey: string;
  sourceLang: string;
  title: string;
  content: string;
  signal?: AbortSignal;
  onProgress?: (done: number, total: number) => void;
}): Promise<TranslatedChapterResult> {
  const cached = getCachedVietnameseTranslation(params.cacheKey);
  if (cached) {
    params.onProgress?.(1, 1);
    return cached;
  }

  const sl = normalizeSourceLang(params.sourceLang);
  const cleanedSource = stripWikisourceBoilerplate(params.content);
  const batches = buildParagraphBatches(cleanedSource, 950);
  const totalSteps = batches.length + 1; // +1 for title
  let completed = 0;
  let usedProvider = 'Google Dịch Tự Động';

  params.onProgress?.(0, totalSteps);

  // Translate chapter title (only if it looks non-Vietnamese or contains CJK / English)
  let translatedTitle = params.title;
  try {
    const titleRes = await translateSingleChunk(params.title, sl, params.signal);
    if (titleRes.text) {
      translatedTitle = titleRes.text;
      usedProvider = titleRes.provider;
    }
  } catch (err) {
    if (params.signal?.aborted) throw err;
  }
  completed += 1;
  params.onProgress?.(completed, totalSteps);

  const translatedBlocks: string[] = [];

  for (let i = 0; i < batches.length; i += 1) {
    if (params.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    const joined = batches[i].join('\n\n');
    const res = await translateSingleChunk(joined, sl, params.signal);
    usedProvider = res.provider;
    translatedBlocks.push(res.text);
    completed += 1;
    params.onProgress?.(completed, totalSteps);
  }

  const result: TranslatedChapterResult = {
    title: polishVietnameseLiteraryStyle(translatedTitle),
    content: polishVietnameseLiteraryStyle(translatedBlocks.join('\n\n')),
    provider: usedProvider,
  };

  saveCachedVietnameseTranslation(params.cacheKey, result);
  return result;
}

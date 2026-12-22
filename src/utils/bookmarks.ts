import { useCallback, useEffect, useState } from 'react';

export type BookmarkEntityType =
  | 'country'
  | 'war'
  | 'commander'
  | 'wonder'
  | 'achievement'
  | 'literature'
  | 'genealogy'
  | 'treaty'
  | 'document'
  | 'army'
  | 'military-art';

export interface BookmarkEntry {
  key: string; // `${type}:${id}`
  type: BookmarkEntityType;
  id: string;
  title: string;
  subtitle: string;
  savedAt: number;
  note?: string;
  noteUpdatedAt?: number;
}

const STORAGE_KEY = 'chronos_strategos_bookmarks_v1';
const THESIS_STORAGE_KEY = 'chronos_strategos_notebook_thesis_v1';
const CHANGE_EVENT = 'chronos-bookmarks-updated';

export function readBookmarks(): BookmarkEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function pushBookmarksToPostgres(entries: BookmarkEntry[]) {
  if (typeof window === 'undefined') return;
  if (
    window.location.protocol !== 'http:' &&
    window.location.protocol !== 'https:'
  ) {
    return;
  }
  fetch('/api/db/bookmarks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: entries.map((e) => ({
        kind: e.type,
        id: e.id,
        title: e.title,
        subtitle: e.subtitle,
        note: e.note || '',
        savedAt: e.savedAt,
      })),
    }),
  }).catch(() => {});
}

let hydratedFromPgOnce = false;
function hydrateBookmarksFromPostgresOnce() {
  if (hydratedFromPgOnce || typeof window === 'undefined') return;
  if (
    window.location.protocol !== 'http:' &&
    window.location.protocol !== 'https:'
  ) {
    return;
  }
  hydratedFromPgOnce = true;
  fetch('/api/db/bookmarks')
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => {
      if (!json || !json.ok || !Array.isArray(json.items)) return;
      const local = readBookmarks();
      if (json.items.length === 0 && local.length > 0) {
        pushBookmarksToPostgres(local);
        return;
      }
      if (json.items.length > 0) {
        const mapped: BookmarkEntry[] = json.items.map((it: any) => ({
          key: `${it.kind}:${it.id}`,
          type: it.kind as BookmarkEntityType,
          id: String(it.id),
          title: String(it.title || it.id),
          subtitle: String(it.subtitle || ''),
          note: it.note ? String(it.note) : undefined,
          savedAt: Number(it.savedAt) || Date.now(),
        }));
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
        window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
      }
    })
    .catch(() => {});
}

function writeBookmarks(entries: BookmarkEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
    pushBookmarksToPostgres(entries);
  } catch {
    // Ignore storage quota errors
  }
}

export function readNotebookThesis(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(THESIS_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function writeNotebookThesis(content: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THESIS_STORAGE_KEY, content);
  } catch {
    // Ignore storage quota errors
  }
}

export function toggleBookmarkEntry(
  item: Omit<BookmarkEntry, 'key' | 'savedAt'>
): boolean {
  const key = `${item.type}:${item.id}`;
  const current = readBookmarks();
  const exists = current.some((b) => b.key === key);
  if (exists) {
    writeBookmarks(current.filter((b) => b.key !== key));
    return false;
  }
  const next: BookmarkEntry = {
    ...item,
    key,
    savedAt: Date.now(),
  };
  writeBookmarks([next, ...current]);
  return true;
}

export function updateBookmarkEntryNote(key: string, note: string) {
  const current = readBookmarks();
  const next = current.map((b) =>
    b.key === key
      ? {
          ...b,
          note,
          noteUpdatedAt: Date.now(),
        }
      : b
  );
  writeBookmarks(next);
}

export function removeBookmarkKey(key: string) {
  const current = readBookmarks();
  writeBookmarks(current.filter((b) => b.key !== key));
}

export function clearAllBookmarks() {
  writeBookmarks([]);
}

export function buildStudyNotebookMarkdown(
  bookmarks: BookmarkEntry[],
  generalThesis: string
): string {
  const dateStr = new Date().toLocaleString('vi-VN');
  const lines: string[] = [
    '# SỔ TAY NGHIÊN CỨU LỊCH SỬ CÁ NHÂN — CHRONOS & STRATEGOS',
    `> Xuất từ Bách khoa Lịch sử & Bản đồ Chiến sự Thế giới • Thời điểm xuất: ${dateStr}`,
    '',
  ];

  if (generalThesis.trim()) {
    lines.push('## I. Ghi chú Tổng hợp & Đề cương Nghiên cứu');
    lines.push('');
    lines.push(generalThesis.trim());
    lines.push('');
  }

  lines.push(`## II. Danh mục Hồ sơ Đã lưu & Nhận xét Cá nhân (${bookmarks.length} mục)`);
  lines.push('');

  if (bookmarks.length === 0) {
    lines.push('_Chưa có hồ sơ nào được ghim trong danh sách._');
  } else {
    const typeLabel: Record<BookmarkEntityType, string> = {
      country: 'Quốc gia & Lãnh thổ',
      war: 'Chiến dịch Quân sự',
      commander: 'Danh tướng & Chỉ huy',
      wonder: 'Kỳ quan Thế giới',
      achievement: 'Thành tựu Nhân loại',
      literature: 'Văn học Kinh điển',
      genealogy: 'Phả hệ Vương triều',
      treaty: 'Hòa ước & Địa chính trị',
      document: 'Văn kiện Lịch sử',
      army: 'Đội quân Huyền thoại',
      'military-art': 'Binh pháp & Trận đồ',
    };

    bookmarks.forEach((b, idx) => {
      lines.push(`### ${idx + 1}. [${typeLabel[b.type] || b.type}] ${b.title}`);
      lines.push(`- **Thông tin tóm tắt:** ${b.subtitle}`);
      lines.push(
        `- **Ghi chú cá nhân:** ${
          b.note && b.note.trim() ? b.note.trim() : '_(Chưa thêm ghi chú riêng)_'
        }`
      );
      lines.push('');
    });
  }

  return lines.join('\n');
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() =>
    readBookmarks()
  );

  useEffect(() => {
    hydrateBookmarksFromPostgresOnce();
    const sync = () => setBookmarks(readBookmarks());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const isBookmarked = useCallback(
    (type: BookmarkEntityType, id: string) => {
      const key = `${type}:${id}`;
      return bookmarks.some((b) => b.key === key);
    },
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    (item: Omit<BookmarkEntry, 'key' | 'savedAt'>) => toggleBookmarkEntry(item),
    []
  );

  const updateNote = useCallback(
    (key: string, note: string) => updateBookmarkEntryNote(key, note),
    []
  );

  return {
    bookmarks,
    isBookmarked,
    toggleBookmark,
    updateBookmarkNote: updateNote,
    removeBookmark: removeBookmarkKey,
    clearBookmarks: clearAllBookmarks,
  };
}

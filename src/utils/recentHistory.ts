import { useCallback, useEffect, useState } from 'react';

export type RecentEntityType =
  | 'country'
  | 'war'
  | 'commander'
  | 'literature'
  | 'genealogy'
  | 'module';

export interface RecentViewEntry {
  key: string;
  type: RecentEntityType;
  id: string;
  title: string;
  subtitle?: string;
  path: string;
  viewedAt: number;
}

const STORAGE_KEY = 'chronos_recent_views_v1';
const CHANGE_EVENT = 'chronos-recent-views-updated';
const MAX_RECENT_ITEMS = 18;

export function readRecentViews(): RecentViewEntry[] {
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

export function recordRecentView(
  entry: Omit<RecentViewEntry, 'key' | 'viewedAt'>
): void {
  if (typeof window === 'undefined') return;
  const key = `${entry.type}:${entry.id}`;
  const existing = readRecentViews().filter((item) => item.key !== key);
  const next: RecentViewEntry[] = [
    { ...entry, key, viewedAt: Date.now() },
    ...existing,
  ].slice(0, MAX_RECENT_ITEMS);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function clearRecentViews(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  } catch {
    // ignore
  }
}

export function useRecentViews() {
  const [recentViews, setRecentViews] = useState<RecentViewEntry[]>(() =>
    readRecentViews()
  );

  useEffect(() => {
    const sync = () => setRecentViews(readRecentViews());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const clearAll = useCallback(() => {
    clearRecentViews();
  }, []);

  return { recentViews, clearAll };
}

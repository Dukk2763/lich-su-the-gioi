import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Layers } from 'lucide-react';

export function useProgressiveSlice<T>(
  items: T[],
  pageSize: number,
  mustIncludeId?: string | null,
  getId?: (item: T) => string
) {
  const [visibleCount, setVisibleCount] = useState<number>(pageSize);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Reset to initial page size when filtered list changes, while ensuring any deep-linked / jumped item is mounted
  useEffect(() => {
    let minRequired = pageSize;
    if (mustIncludeId && getId) {
      const idx = items.findIndex((it) => getId(it) === mustIncludeId);
      if (idx >= 0) {
        minRequired = Math.max(pageSize, idx + 4);
      }
    }
    setVisibleCount(minRequired);
  }, [items, pageSize, mustIncludeId, getId]);

  const ensureItemVisible = useCallback(
    (targetId: string) => {
      if (!getId) return;
      const idx = items.findIndex((it) => getId(it) === targetId);
      if (idx >= 0) {
        setVisibleCount((prev) => Math.max(prev, idx + 4));
      }
    },
    [items, getId]
  );

  const hasMore = visibleCount < items.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(items.length, prev + pageSize));
  }, [items.length, pageSize]);

  const showAllNow = useCallback(() => {
    setVisibleCount(items.length);
  }, [items.length]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) => Math.min(items.length, prev + pageSize));
        }
      },
      { rootMargin: '850px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, items.length, pageSize]);

  const visibleItems = useMemo(
    () => (hasMore ? items.slice(0, visibleCount) : items),
    [items, hasMore, visibleCount]
  );

  return {
    visibleItems,
    visibleCount: visibleItems.length,
    totalCount: items.length,
    remainingCount: Math.max(0, items.length - visibleItems.length),
    hasMore,
    pageSize,
    sentinelRef,
    loadMore,
    showAllNow,
    ensureItemVisible,
  };
}

interface ProgressiveListFooterProps {
  hasMore: boolean;
  visibleCount: number;
  totalCount: number;
  remainingCount: number;
  pageSize: number;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  onLoadMore: () => void;
  onShowAll: () => void;
  unitLabel?: string;
}

export const ProgressiveListFooter: React.FC<ProgressiveListFooterProps> = ({
  hasMore,
  visibleCount,
  totalCount,
  remainingCount,
  pageSize,
  sentinelRef,
  onLoadMore,
  onShowAll,
  unitLabel = 'hồ sơ',
}) => {
  if (!hasMore) return null;
  const nextStep = Math.min(pageSize, remainingCount);

  return (
    <div
      ref={sentinelRef}
      className="no-print rounded-2xl border border-slate-800 bg-slate-950/85 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="text-xs text-slate-300">
        Đang hiển thị{' '}
        <strong className="font-mono-num text-amber-300">{visibleCount}</strong> /{' '}
        <strong className="font-mono-num text-white">{totalCount}</strong>{' '}
        {unitLabel} • Tự động mở thêm khi cuộn xuống
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onLoadMore}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer transition"
        >
          <ChevronDown className="w-3.5 h-3.5" />
          <span>Xem thêm +{nextStep} {unitLabel}</span>
        </button>
        {remainingCount > nextStep && (
          <button
            type="button"
            onClick={onShowAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold cursor-pointer transition"
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>Mở toàn bộ {totalCount} {unitLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};

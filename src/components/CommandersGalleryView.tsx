import React, { useDeferredValue, useMemo, useState } from 'react';
import { EraId, WarRecord } from '../types/history';
import { CommanderProfile, HISTORICAL_COMMANDERS } from '../data/commanders';
import { HISTORICAL_ERAS } from '../data/eras';
import { ALL_WARS } from '../data/wars';
import { FLAG_REGISTRY } from '../data/warFlags';
import { MediaItem } from '../data/mediaCatalog';
import {
  ProgressiveListFooter,
  useProgressiveSlice,
} from './ProgressiveListSentinel';
import {
  Shield,
  Search,
  Swords,
  Sparkles,
  ZoomIn,
  CheckCircle2,
  BookOpen,
  Award,
} from 'lucide-react';

interface CommandersGalleryViewProps {
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

type PortraitFilter = 'all' | 'with-portrait' | 'text-only';

// Pre-computed O(1) lookup tables & lowercase search haystacks (computed once per module load)
const ERA_BY_ID = Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e]));
const WAR_BY_ID = Object.fromEntries(ALL_WARS.map((w) => [w.id, w]));
const COMMANDER_HAYSTACK_BY_ID: Record<string, string> = Object.fromEntries(
  HISTORICAL_COMMANDERS.map((c) => [
    c.id,
    [
      c.name,
      c.originalOrAltName,
      c.title,
      c.allegiance,
      c.tacticalSignature,
      c.careerHighlight,
      c.biography,
      c.campaignsAndDeeds.join(' '),
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

export const CommandersGalleryView: React.FC<CommandersGalleryViewProps> = ({
  onSelectWar,
  onSelectCommander,
  onOpenLightbox,
}) => {
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [portraitFilter, setPortraitFilter] = useState<PortraitFilter>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const picturedCount = useMemo(
    () => HISTORICAL_COMMANDERS.filter((c) => Boolean(c.portraitUrl)).length,
    []
  );
  const unpicturedCount = HISTORICAL_COMMANDERS.length - picturedCount;

  const filteredCommanders = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return HISTORICAL_COMMANDERS.filter((c) => {
      if (eraFilter !== 'all' && c.eraId !== eraFilter) return false;
      if (portraitFilter === 'with-portrait' && !c.portraitUrl) return false;
      if (portraitFilter === 'text-only' && c.portraitUrl) return false;
      if (q && !(COMMANDER_HAYSTACK_BY_ID[c.id] || '').includes(q)) return false;
      return true;
    });
  }, [eraFilter, portraitFilter, deferredQuery]);

  const progressive = useProgressiveSlice(filteredCommanders, 36);

  return (
    <div className="space-y-6">
      {/* Editorial Section Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
            <Shield className="w-3.5 h-3.5" />
            Hồ sơ Tướng lĩnh Quân sự
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-400 font-mono-num">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400/80" />
            {HISTORICAL_COMMANDERS.length} tiểu sử • {picturedCount} chân dung xác thực
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-stone-100">
          Danh Tướng, Thống Chế & Thống Soái Thế Giới (1457 TCN – 12/2026)
        </h2>
        <p className="text-sm text-stone-400 mt-2 max-w-4xl leading-relaxed">
          Toàn bộ {HISTORICAL_COMMANDERS.length} tướng lĩnh và thống chế đều có tiểu sử chi tiết và tổng hợp chiến công. Những chỉ huy còn tư liệu chân dung ({picturedCount} vị) hiển thị kèm họa hình/ảnh chụp xác thực; các nhân vật còn lại ({unpicturedCount} vị) trình bày dạng hồ sơ văn bản.
        </p>

        {/* Portrait Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPortraitFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              portraitFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            Tất cả Tướng lĩnh ({HISTORICAL_COMMANDERS.length})
          </button>
          <button
            type="button"
            onClick={() => setPortraitFilter('with-portrait')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              portraitFilter === 'with-portrait'
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            Có chân dung người xác thực ({picturedCount})
          </button>
          <button
            type="button"
            onClick={() => setPortraitFilter('text-only')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              portraitFilter === 'text-only'
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            Hồ sơ văn bản không ảnh ({unpicturedCount})
          </button>
        </div>

        <div className="mt-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tướng lĩnh, chiến công, quốc gia/đế chế (Trần Hưng Đạo, Phạm Ngũ Lão, Khalid ibn al-Walid, Quang Trung, Võ Nguyên Giáp, Napoleon, Zhukov...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
            className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:outline-none focus:border-amber-400"
          >
            <option value="all">
              Tất cả Kỷ nguyên ({HISTORICAL_COMMANDERS.length} tướng lĩnh)
            </option>
            {HISTORICAL_ERAS.map((era) => {
              const count = HISTORICAL_COMMANDERS.filter((c) => c.eraId === era.id).length;
              return (
                <option key={era.id} value={era.id}>
                  {era.order}. {era.shortName} ({count})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Đang hiển thị <strong className="text-white">{filteredCommanders.length}</strong> /{' '}
          {HISTORICAL_COMMANDERS.length} hồ sơ tướng lĩnh & thống chế (Nhấp vào thẻ để đọc tiểu sử & chiến công)
        </span>
        {(eraFilter !== 'all' || portraitFilter !== 'all' || query) && (
          <button
            type="button"
            onClick={() => {
              setEraFilter('all');
              setPortraitFilter('all');
              setQuery('');
            }}
            className="text-amber-400 hover:underline font-medium"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>

      {/* Commander Cards Grid (Progressive Infinite Scroll — 36 cards/batch for 60fps smoothness) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {progressive.visibleItems.map((cmd) => {
          const era = ERA_BY_ID[cmd.eraId];
          const flag = FLAG_REGISTRY[cmd.flagCode];
          const linkedWars = cmd.relatedWarIds
            .map((id) => WAR_BY_ID[id])
            .filter(Boolean) as WarRecord[];

          return (
            <div
              key={cmd.id}
              onClick={() => onSelectCommander(cmd)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCommander(cmd);
                }
              }}
              className="cv-compact-card rounded-2xl border border-slate-800 hover:border-amber-500/60 bg-gradient-to-b from-[#13192a] to-[#0b0f19] overflow-hidden shadow-xl flex flex-col justify-between transition cursor-pointer group"
            >
              <div>
                {/* Header: Either Authentic Human Portrait OR Clean Typographic Dossier Header (Zero fake images) */}
                {cmd.portraitUrl ? (
                  <div className="relative h-64 bg-slate-950 overflow-hidden">
                    <img
                      src={cmd.portraitUrl}
                      alt={cmd.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-black/20 to-black/35" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLightbox(
                          [
                            {
                              url: cmd.portraitUrl!,
                              title: `${cmd.name} (${cmd.lifespan}) — ${cmd.title}`,
                              caption: `${cmd.careerHighlight} • Dấu ấn chiến thuật: ${cmd.tacticalSignature}`,
                              source: cmd.portraitSource || 'Tư liệu Lịch sử & Bảo tàng',
                            },
                          ],
                          0
                        );
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/75 hover:bg-amber-500 text-slate-200 hover:text-slate-950 border border-slate-700/80 transition"
                      title="Phóng to chân dung"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>

                    {era && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/85 text-amber-300 border border-amber-500/35">
                        {era.shortName}
                      </span>
                    )}

                    <div className="absolute bottom-3 left-4 right-4 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono-num text-amber-300 font-semibold">
                        {flag && (
                          <img
                            src={flag.url}
                            alt={flag.countryName}
                            title={flag.countryName}
                            className="w-6 h-4 rounded-[2px] object-cover border border-white/30 shadow-sm shrink-0"
                          />
                        )}
                        <span className="truncate">
                          {cmd.lifespan} • {flag ? flag.countryName : cmd.allegiance}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-white group-hover:text-amber-200 leading-snug">
                        {cmd.name}
                      </h3>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 pb-4 border-b border-slate-800/80 bg-gradient-to-br from-[#171f33] to-[#0f1422] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      {era && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-900 text-amber-300 border border-amber-500/30">
                          {era.shortName}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-900/90 text-slate-400 border border-slate-800">
                        Hồ sơ văn bản (Không điền ảnh phi nhân vật)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono-num text-amber-300 font-semibold">
                      {flag && (
                        <img
                          src={flag.url}
                          alt={flag.countryName}
                          title={flag.countryName}
                          className="w-6 h-4 rounded-[2px] object-cover border border-white/30 shadow-sm shrink-0"
                        />
                      )}
                      <span className="truncate">
                        {cmd.lifespan} • {flag ? flag.countryName : cmd.allegiance}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white group-hover:text-amber-200 leading-snug">
                      {cmd.name}
                    </h3>
                  </div>
                )}

                {/* Content */}
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="text-xs text-sky-300 font-semibold">{cmd.title}</div>

                  <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-3 text-xs">
                    <div className="font-bold uppercase text-amber-400 mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Dấu ấn Nghệ thuật Quân sự
                    </div>
                    <p className="text-slate-200 leading-relaxed line-clamp-2">
                      {cmd.tacticalSignature}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {cmd.biography}
                  </p>

                  <div className="pt-1 flex items-center justify-between text-xs font-bold text-amber-300 group-hover:text-amber-200">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      Đọc Tiểu sử & {cmd.campaignsAndDeeds.length} Chiến công
                    </span>
                    <Award className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Linked Wars Footer */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="px-4 sm:px-5 pb-4 pt-3 border-t border-slate-800/80 space-y-1.5 cursor-default"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Mở Hồ sơ & Bản đồ Chiến dịch tham chiến:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {linkedWars.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onSelectWar(w)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-semibold transition cursor-pointer"
                    >
                      <Swords className="w-3 h-3" />
                      <span className="truncate max-w-[230px]">{w.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ProgressiveListFooter
        hasMore={progressive.hasMore}
        visibleCount={progressive.visibleCount}
        totalCount={progressive.totalCount}
        remainingCount={progressive.remainingCount}
        pageSize={progressive.pageSize}
        sentinelRef={progressive.sentinelRef}
        onLoadMore={progressive.loadMore}
        onShowAll={progressive.showAllNow}
        unitLabel="hồ sơ tướng lĩnh"
      />
    </div>
  );
};

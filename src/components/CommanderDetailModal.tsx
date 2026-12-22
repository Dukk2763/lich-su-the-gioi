import React, { useEffect, useRef } from 'react';
import { CommanderProfile } from '../data/commanders';
import { FLAG_REGISTRY } from '../data/warFlags';
import { HISTORICAL_ERAS } from '../data/eras';
import { ALL_WARS } from '../data/wars';
import { WarRecord } from '../types/history';
import { MediaItem } from '../data/mediaCatalog';
import {
  X,
  Shield,
  BookOpen,
  Award,
  Sparkles,
  Swords,
  ZoomIn,
  Flag,
  Star,
  Printer,
} from 'lucide-react';
import { useBookmarks } from '../utils/bookmarks';
import { AudioGuideButton } from './AudioGuideButton';
import { exportHistoricalCardPng } from '../utils/exportHistoricalCardPng';

interface CommanderDetailModalProps {
  commander: CommanderProfile;
  onClose: () => void;
  onSelectWar: (war: WarRecord) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

export const CommanderDetailModal: React.FC<CommanderDetailModalProps> = ({
  commander,
  onClose,
  onSelectWar,
  onOpenLightbox,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const savedCommander = isBookmarked('commander', commander.id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const flag = FLAG_REGISTRY[commander.flagCode];
  const era = HISTORICAL_ERAS.find((e) => e.id === commander.eraId);
  const linkedWars = commander.relatedWarIds
    .map((id) => ALL_WARS.find((w) => w.id === id))
    .filter(Boolean) as WarRecord[];

  const zoomPortrait = () => {
    if (!commander.portraitUrl) return;
    onOpenLightbox(
      [
        {
          url: commander.portraitUrl,
          title: `${commander.name} (${commander.lifespan}) — ${commander.title}`,
          caption: commander.careerHighlight,
          source: commander.portraitSource || 'Tư liệu Lịch sử & Bảo tàng',
        },
      ],
      0
    );
  };

  return (
    <div
      ref={scrollRef}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[58] flex items-start justify-center bg-black/80 backdrop-blur-md overflow-y-auto p-2 sm:p-6 cursor-pointer"
      title="Nhấp ra ngoài khung để đóng tiểu sử"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        title=""
        className="relative w-full max-w-4xl my-4 sm:my-8 rounded-2xl border border-amber-500/40 bg-[#0b101d] shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden cursor-default"
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#101728]/95 backdrop-blur-md border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/35">
              <Shield className="w-3.5 h-3.5" />
              Hồ Sơ Tiểu Sử & Chiến Công Tướng Lĩnh
            </span>
            {era && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-200 border border-slate-700">
                {era.shortName}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <AudioGuideButton
              compact
              text={`${commander.name}. ${commander.title}, phụng sự ${commander.allegiance}, niên đại ${commander.lifespan}. Đỉnh cao sự nghiệp: ${commander.careerHighlight}. Nghệ thuật chiến thuật: ${commander.tacticalSignature}. Tiểu sử: ${commander.biography}`}
            />
            <button
              type="button"
              onClick={() =>
                exportHistoricalCardPng({
                  filename: `danh-tuong-${commander.id}.png`,
                  eyebrow: `Hồ Sơ Danh Tướng • ${commander.allegiance}`,
                  title: commander.name,
                  subtitle: `${commander.title} (${commander.lifespan})`,
                  stats: [
                    { label: 'Phụng sự', value: commander.allegiance },
                    { label: 'Niên đại', value: commander.lifespan },
                    { label: 'Dấu ấn chiến thuật', value: commander.tacticalSignature },
                  ],
                  summary: commander.careerHighlight || commander.biography,
                })
              }
              title="Lưu thẻ ảnh tóm tắt (.png) để chia sẻ"
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1c1b18] hover:bg-amber-500/20 text-amber-300 border border-stone-700 text-xs font-semibold transition cursor-pointer"
            >
              <span>Thẻ PNG</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              title="In hoặc Lưu tiểu sử ra PDF"
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-sky-500/20 text-sky-300 border border-sky-500/35 text-xs font-semibold transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xuất PDF</span>
            </button>
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  type: 'commander',
                  id: commander.id,
                  title: commander.name,
                  subtitle: `${commander.title} • ${commander.allegiance}`,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition text-xs font-semibold cursor-pointer ${
                savedCommander
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800/90 hover:bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}
              title="Lưu danh tướng vào Tủ hồ sơ cá nhân"
            >
              <Star className={`w-3.5 h-3.5 ${savedCommander ? 'fill-slate-950' : ''}`} />
              {savedCommander ? 'Đã lưu' : 'Lưu tiểu sử'}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-700 transition text-xs font-semibold cursor-pointer"
            >
              <X className="w-4 h-4" />
              Đóng tiểu sử
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Top Identity Hero (With Portrait if available, or Pure Typographic Banner if no human portrait exists) */}
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            {commander.portraitUrl && (
              <div
                onClick={zoomPortrait}
                className="relative w-40 h-48 sm:w-48 sm:h-56 rounded-2xl overflow-hidden border-2 border-amber-500/45 bg-slate-950 shrink-0 group cursor-zoom-in shadow-xl"
              >
                <img
                  src={commander.portraitUrl}
                  alt={commander.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-950/80 text-amber-300 border border-slate-700 group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
            )}

            <div className="flex-1 space-y-2.5">
              {/* Country / Empire Flag Badge */}
              <div className="flex flex-wrap items-center gap-2">
                {flag && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(
                        [
                          {
                            url: flag.url,
                            title: `${flag.name} (${flag.countryName})`,
                            caption: `Quốc kỳ / Kỳ hiệu lịch sử của ${flag.countryName} gắn với ${commander.name}.`,
                            source: 'Lưu trữ Kỳ hiệu Lịch sử & Quân sự',
                          },
                        ],
                        0
                      )
                    }
                    title={`Nhấp để phóng to cờ ${flag.countryName}`}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/90 hover:border-amber-400 text-xs font-semibold text-amber-200 transition cursor-zoom-in"
                  >
                    <img
                      src={flag.url}
                      alt={flag.countryName}
                      className="w-6 h-4 rounded-[2px] object-cover border border-white/25 shadow-sm"
                    />
                    <span>{flag.countryName}</span>
                    <ZoomIn className="w-3 h-3 opacity-80" />
                  </button>
                )}
                <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono-num text-sky-300 font-semibold">
                  {commander.lifespan}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {commander.name}
              </h2>
              <div className="text-xs sm:text-sm text-slate-400 italic">
                Tên gốc / Danh hiệu: {commander.originalOrAltName}
              </div>

              <div className="text-sm font-bold text-amber-300">
                {commander.title}
              </div>

              <div className="text-xs text-slate-300 flex items-center gap-1.5 pt-0.5">
                <Flag className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>
                  Phục vụ Quốc gia / Đế chế:{' '}
                  <strong className="text-white">{commander.allegiance}</strong>
                </span>
              </div>

              {commander.portraitSource && commander.portraitUrl && (
                <div className="text-[11px] text-slate-400 pt-1">
                  Nguồn chân dung: {commander.portraitSource}
                </div>
              )}
              {!commander.portraitUrl && (
                <div className="inline-block text-[11px] text-slate-400 bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1">
                  Ghi chú bảo tàng: Nhân vật không còn tư liệu họa hình/tượng người xác thực nên giữ nguyên hồ sơ văn bản.
                </div>
              )}
            </div>
          </div>

          {/* Detailed Biography */}
          <div className="rounded-2xl bg-[#111829] border border-slate-800 p-5 space-y-2.5">
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Tiểu Sử Chi Tiết & Bối Cảnh Lịch Sử
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
              {commander.biography}
            </p>
          </div>

          {/* Compiled Military Deeds & Campaigns */}
          <div className="rounded-2xl bg-gradient-to-b from-amber-950/20 to-[#111829] border border-amber-500/30 p-5 space-y-3">
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Award className="w-4 h-4" />
              Tổng Hợp Chiến Công, Chiến Dịch & Dấu Mốc Quân Sự
            </h3>
            <ul className="space-y-2.5">
              {commander.campaignsAndDeeds.map((deed, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-slate-100 leading-relaxed bg-slate-950/60 border border-slate-800/80 rounded-xl p-3"
                >
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{deed}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tactical Signature */}
          <div className="rounded-2xl bg-sky-950/20 border border-sky-500/30 p-5 space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Học Thuyết Chỉ Huy & Nghệ Thuật Quân Sự Đặc Trưng
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              {commander.tacticalSignature}
            </p>
          </div>

          {/* Linked Wars */}
          {linkedWars.length > 0 && (
            <div className="rounded-2xl bg-[#111829] border border-slate-800 p-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                <Swords className="w-4 h-4" />
                Hồ Sơ Chiến Tranh Liên Quan (Nhấp để mở Bản đồ Chiến sự)
              </h3>
              <div className="flex flex-wrap gap-2">
                {linkedWars.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectWar(w);
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs sm:text-sm font-semibold transition"
                  >
                    <Swords className="w-3.5 h-3.5" />
                    <span>{w.name}</span>
                    <span className="text-[11px] opacity-80">({w.dateDisplay.slice(0, 18)})</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { MediaItem } from '../data/mediaCatalog';
import { X, ChevronLeft, ChevronRight, Camera, Sun, Moon } from 'lucide-react';

interface ImageLightboxModalProps {
  items: MediaItem[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (newIdx: number) => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const item = items[currentIndex];
  const isCoatOfArms = Boolean(item?.url?.includes('/country-emblems/'));
  const isVectorOrHeraldry = Boolean(
    item?.url?.endsWith('.svg') ||
      item?.url?.includes('/country-flags/') ||
      item?.url?.includes('/country-emblems/') ||
      item?.url?.includes('/flags/')
  );

  const [lightBackdrop, setLightBackdrop] = useState<boolean>(isCoatOfArms);

  useEffect(() => {
    setLightBackdrop(Boolean(item?.url?.includes('/country-emblems/')));
  }, [currentIndex, item?.url]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6 cursor-pointer"
      title="Nhấp ra ngoài khung hoặc phím ESC để đóng"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        title=""
        className="relative w-full max-w-5xl rounded-2xl border border-amber-500/40 bg-[#0b0f19] overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.95)] cursor-default"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#101624] border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold">
            <Camera className="w-4 h-4" />
            <span>Tư Liệu Ảnh, Quốc Kỳ & Quốc Huy Phóng To</span>
            {items.length > 1 && (
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-mono-num">
                {currentIndex + 1} / {items.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isVectorOrHeraldry && (
              <button
                type="button"
                onClick={() => setLightBackdrop((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
                title="Đổi nền sáng / tối để quan sát rõ chi tiết Quốc kỳ & Quốc huy"
              >
                {lightBackdrop ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-amber-300" />
                    <span>Nền tối</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span>Nền sáng</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white text-xs font-semibold transition cursor-pointer"
            >
              <X className="w-4 h-4" />
              Đóng ảnh
            </button>
          </div>
        </div>

        {/* Image Stage */}
        <div
          className={`relative flex items-center justify-center min-h-[320px] sm:min-h-[420px] max-h-[70vh] p-6 transition-colors ${
            lightBackdrop
              ? 'bg-gradient-to-b from-slate-100 via-white to-slate-200'
              : 'bg-black/85'
          }`}
        >
          <img
            src={item.url}
            alt={item.title}
            className={
              isVectorOrHeraldry
                ? 'h-[44vh] sm:h-[56vh] w-auto max-w-[90%] object-contain select-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)]'
                : 'max-h-[66vh] w-auto max-w-full object-contain select-none'
            }
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((currentIndex - 1 + items.length) % items.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/85 hover:bg-amber-500 text-white hover:text-slate-950 border border-slate-700 transition shadow-xl cursor-pointer"
                title="Ảnh trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/85 hover:bg-amber-500 text-white hover:text-slate-950 border border-slate-700 transition shadow-xl cursor-pointer"
                title="Ảnh kế tiếp"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Museum Attribution */}
        <div className="p-4 sm:p-5 bg-[#0f1523] border-t border-slate-800 space-y-1.5">
          <h4 className="text-base sm:text-lg font-extrabold text-white">
            {item.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {item.caption}
          </p>
          <div className="text-[11px] text-amber-400/90 font-medium pt-1">
            Nguồn lưu trữ / Bảo tàng: {item.source}
          </div>
        </div>
      </div>
    </div>
  );
};

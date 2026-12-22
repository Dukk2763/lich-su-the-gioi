import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DOCUMENT_CATEGORY_META,
  DocumentTraditionCategory,
  IMMORTAL_DOCUMENTS,
  ImmortalDocumentRecord,
} from '../data/immortalDocuments';
import { ALL_WARS } from '../data/wars';
import { WarRecord } from '../types/history';
import { pushUrlPath } from '../utils/router';
import { AudioGuideButton } from './AudioGuideButton';
import {
  ArrowDownCircle,
  BookOpen,
  CheckCircle2,
  Feather,
  Globe,
  Landmark,
  Quote,
  ScrollText,
  Sparkles,
  Swords,
} from 'lucide-react';

interface HistoricalDocumentsViewProps {
  initialDocumentId?: string | null;
  onSelectCountryId: (countryIso: string) => void;
  onSelectWar: (war: WarRecord) => void;
}

export const HistoricalDocumentsView: React.FC<
  HistoricalDocumentsViewProps
> = ({ initialDocumentId = null, onSelectCountryId, onSelectWar }) => {
  const [catFilter, setCatFilter] = useState<
    DocumentTraditionCategory | 'all'
  >('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialDocumentId);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialDocumentId) {
      setCatFilter('all');
      setHighlightedId(initialDocumentId);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setHighlightedId(null), 3600);
    }
  }, [initialDocumentId]);

  const visibleDocs = useMemo(
    () =>
      IMMORTAL_DOCUMENTS.filter(
        (d) => catFilter === 'all' || d.category === catFilter
      ),
    [catFilter]
  );

  const scrollToDocument = (doc: ImmortalDocumentRecord) => {
    const needsReset = catFilter !== 'all' && doc.category !== catFilter;
    if (needsReset) {
      setCatFilter('all');
    }

    setHighlightedId(doc.id);
    pushUrlPath(`/van-kien-lich-su/${doc.id}`);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    window.setTimeout(
      () => {
        document
          .getElementById(`historical-doc-${doc.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      needsReset ? 90 : 10
    );

    timerRef.current = window.setTimeout(() => setHighlightedId(null), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#231910] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <ScrollText className="w-3.5 h-3.5 shrink-0" />
              <span>Những Áng Thiên Cổ Hùng Văn, Pháp Điển & Tuyên Ngôn Định Hình Nhân Loại</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Kho Văn Kiện, Chiếu Chỉ, Hịch & Tuyên Ngôn Lịch Sử Bất Hủ
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Đọc và <strong className="text-emerald-300">nghe thuyết minh tiếng Việt</strong> những
              văn bản xoay chuyển vận mệnh dân tộc và thế giới: từ Bộ luật Hammurabi (~1750 TCN),{' '}
              <strong className="text-amber-300">
                Chiếu Dời Đô (1010), Nam Quốc Sơn Hà (1077), Hịch Tướng Sĩ (1285), Bình Ngô Đại Cáo (1428),
                Lời hiểu dụ của Hoàng đế Quang Trung (1788)
              </strong>
              , Đại Hiến chương Magna Carta, Tuyên ngôn 1776 & 1789, đến{' '}
              <strong className="text-amber-300">
                Tuyên ngôn Độc lập 02/09/1945 & Lời kêu gọi Toàn quốc Kháng chiến 1946
              </strong>
              .
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/85 border border-amber-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-amber-300">
                {IMMORTAL_DOCUMENTS.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Văn kiện gốc kinh điển
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-rose-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-rose-300">
                7
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Chiếu, Hịch & Tuyên ngôn VN
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-sky-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-sky-300">
                7
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Pháp điển & Tuyên ngôn QT
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-300">
                100%
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Có giọng đọc nguyên văn
              </div>
            </div>
          </div>
        </div>

        {/* Symmetrical 4-Column Category Filter */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              catFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            Tất cả Văn kiện ({IMMORTAL_DOCUMENTS.length})
          </button>
          {(
            Object.keys(DOCUMENT_CATEGORY_META) as DocumentTraditionCategory[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer truncate ${
                catFilter === cat
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
              title={DOCUMENT_CATEGORY_META[cat].label}
            >
              {DOCUMENT_CATEGORY_META[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Jump Index */}
      <div className="rounded-3xl border border-slate-800 bg-[#0c111e] p-4 sm:p-5 shadow-xl space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
          <Feather className="w-4 h-4" />
          Mục Lục Tra Cứu Nhanh 14 Văn Kiện Lịch Sử ({IMMORTAL_DOCUMENTS.length} bản):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {IMMORTAL_DOCUMENTS.map((doc, idx) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => scrollToDocument(doc)}
              className="group text-left rounded-xl bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 p-2.5 transition cursor-pointer flex items-center justify-between gap-2 min-w-0"
            >
              <div className="min-w-0">
                <div className="text-[10px] font-mono-num font-bold text-amber-300 truncate">
                  #{idx + 1} • {doc.dateDisplay.slice(0, 24)}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-amber-200 leading-snug line-clamp-2 mt-0.5">
                  {doc.title.split('—')[0].trim()}
                </div>
              </div>
              <ArrowDownCircle className="w-4 h-4 text-slate-500 group-hover:text-amber-300 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Document Dossier Cards */}
      <div className="space-y-6">
        {visibleDocs.map((doc, idx) => {
          const catMeta = DOCUMENT_CATEGORY_META[doc.category];
          const isHighlighted = highlightedId === doc.id;
          const relWar = doc.relatedWarId
            ? ALL_WARS.find((w) => w.id === doc.relatedWarId) || null
            : null;

          return (
            <article
              key={doc.id}
              id={`historical-doc-${doc.id}`}
              className={`scroll-mt-20 rounded-3xl border bg-gradient-to-br from-[#141828] to-[#0a0d17] p-5 sm:p-7 shadow-2xl space-y-5 transition-all duration-500 ${
                isHighlighted
                  ? 'border-amber-400 ring-2 ring-amber-400/45'
                  : 'border-slate-800'
              }`}
            >
              {/* Top Meta & Dual Audio Guide */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold font-mono-num">
                    #{idx + 1}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold border ${catMeta.badgeClass}`}
                  >
                    {catMeta.label}
                  </span>
                  <span className="font-mono-num text-xs font-bold text-amber-300">
                    📅 {doc.dateDisplay}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <AudioGuideButton
                    compact
                    label="Nghe đọc trích đoạn"
                    text={`${doc.title}. Tác giả: ${doc.authorOrIssuer}. Trích đoạn bất hủ: ${doc.immortalExcerpts.join(' ')}`}
                  />
                  <AudioGuideButton
                    compact
                    label="Nghe phân tích"
                    text={`Phân tích văn kiện ${doc.title}, ban bố ${doc.dateDisplay} tại ${doc.placeOfProclamation}. Bối cảnh lịch sử: ${doc.historicalBackground} Tư tưởng cốt lõi: ${doc.coreIdeasAndPhilosophy.join(' ')} Giá trị trường tồn: ${doc.enduringLegacy}`}
                  />
                </div>
              </div>

              {/* Title & Provenance */}
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
                  {doc.title}
                </h3>
                <div className="text-xs sm:text-sm text-amber-300/90 font-semibold italic">
                  {doc.originalTitleOrSubtitle}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-0.5">
                  <div className="text-slate-400 font-semibold">Tác giả / Người ban bố</div>
                  <div className="text-white font-bold leading-snug">
                    {doc.authorOrIssuer}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-0.5">
                  <div className="text-slate-400 font-semibold">Địa điểm công bố lịch sử</div>
                  <div className="text-sky-300 font-bold leading-snug">
                    📍 {doc.placeOfProclamation}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-0.5">
                  <div className="text-slate-400 font-semibold">Chất liệu gốc & Lưu trữ hiện nay</div>
                  <div className="text-emerald-300 font-bold leading-snug">
                    🏛 {doc.originalMediumAndArchive}
                  </div>
                </div>
              </div>

              {/* Museum Inscription / Parchment Plaque of Verbatim Excerpts */}
              <div className="rounded-2xl border border-amber-500/45 bg-gradient-to-br from-amber-950/35 via-[#13111c] to-slate-950 p-5 sm:p-6 space-y-3 shadow-inner">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                  <Quote className="w-4 h-4 text-amber-400" />
                  Trích Đoạn Nguyên Văn / Bản Dịch Lịch Sử Bất Hủ
                </div>
                <div className="space-y-3">
                  {doc.immortalExcerpts.map((quote, qIdx) => (
                    <blockquote
                      key={qIdx}
                      className="border-l-3 border-amber-400 pl-4 py-1 text-sm sm:text-base font-serif-display text-amber-100 leading-relaxed whitespace-pre-line"
                    >
                      {quote}
                    </blockquote>
                  ))}
                </div>
              </div>

              {/* Background, Core Philosophy & Legacy */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-sky-300 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    Hoàn Cảnh Ra Đời
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {doc.historicalBackground}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-4 sm:p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Tư Tưởng Pháp Quyền & Quân Sự Cốt Lõi
                  </div>
                  <ul className="space-y-1.5 text-slate-200">
                    {doc.coreIdeasAndPhilosophy.map((idea, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{idea}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Legacy Footer & Cross-Links */}
              <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-amber-300">Giá trị trường tồn: </strong>
                    {doc.enduringLegacy}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectCountryId(doc.countryIso)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    Biên niên sử {doc.countryIso} →
                  </button>
                  {relWar && (
                    <button
                      type="button"
                      onClick={() => onSelectWar(relWar)}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      {relWar.name}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

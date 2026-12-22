import React, { useEffect, useMemo, useState } from 'react';
import { CulturalMilestone, EraId } from '../types/history';
import { CULTURAL_MILESTONES } from '../data/culture';
import { HISTORICAL_ERAS } from '../data/eras';
import { CULTURE_MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import {
  BookOpen,
  Sparkles,
  MapPin,
  Users,
  Award,
  Search,
  ZoomIn,
  Camera,
} from 'lucide-react';

interface CultureViewProps {
  initialCultureId?: string | null;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

const DOMAIN_META: Record<
  CulturalMilestone['domain'],
  { label: string; badge: string }
> = {
  'writing-knowledge': {
    label: 'Chữ viết, In ấn & Lưu trữ Tri thức',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  'philosophy-science': {
    label: 'Triết học & Cách mạng Khoa học',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  'art-literature': {
    label: 'Mỹ thuật, Văn học & Phục hưng',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
  },
  'trade-society': {
    label: 'Nông nghiệp, Pháp luật & Giao thương',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  'digital-ai': {
    label: 'Kỷ nguyên Số, Vũ trụ & AI (Đến 12/2026)',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
  },
};

export const CultureView: React.FC<CultureViewProps> = ({
  initialCultureId = null,
  onOpenLightbox,
}) => {
  const [domainFilter, setDomainFilter] = useState<
    CulturalMilestone['domain'] | 'all'
  >('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialCultureId) {
      setDomainFilter('all');
      setEraFilter('all');
      setQuery('');
    }
  }, [initialCultureId]);

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CULTURAL_MILESTONES.filter((item) => {
      if (domainFilter !== 'all' && item.domain !== domainFilter) return false;
      if (eraFilter !== 'all' && item.eraId !== eraFilter) return false;
      if (q) {
        const text = [
          item.title,
          item.subtitle,
          item.summary,
          ...item.keyFigures,
          ...item.coreBreakthroughs,
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [domainFilter, eraFilter, query]);

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-[#0e1f1c] via-[#0e1422] to-[#0a0d16] p-6 sm:p-8 shadow-2xl">
        <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Tiến Trình Văn Hóa – Tri Thức – Hiện Vật Bảo Tàng
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
          Lịch Sử Văn Hóa Thế Giới: Từ Bích Họa Hang Động Đến Kỷ Nguyên AI 12/2026
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-4xl leading-relaxed">
          Theo dõi hành trình tiến hóa trí tuệ của loài người qua chữ viết, pháp điển, triết học
          Trục tâm, Con đường Tơ lụa, Thời Hoàng kim Hồi giáo, Tứ đại phát minh Đông Á, Phục Hưng,
          Khai sáng, Công nghiệp hóa cho đến Trí tuệ Nhân tạo Tác nhân (Agentic AI) năm 2025–2026.
        </p>

        <div className="mt-6 flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo chủ đề (Chữ hình nêm, Con đường Tơ lụa, Gutenberg, Newton, Agentic AI...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
            />
          </div>

          <select
            value={domainFilter}
            onChange={(e) =>
              setDomainFilter(
                e.target.value as CulturalMilestone['domain'] | 'all'
              )
            }
            className="rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-emerald-400"
          >
            <option value="all">Tất cả Lĩnh vực Văn hóa</option>
            {(Object.keys(DOMAIN_META) as CulturalMilestone['domain'][]).map(
              (k) => (
                <option key={k} value={k}>
                  {DOMAIN_META[k].label}
                </option>
              )
            )}
          </select>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
            className="rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-emerald-400"
          >
            <option value="all">Tất cả 8 Kỷ nguyên</option>
            {HISTORICAL_ERAS.map((era) => (
              <option key={era.id} value={era.id}>
                {era.order}. {era.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cultural Milestones List with Museum Illustrations */}
      <div className="space-y-6">
        {visibleItems.map((item) => {
          const dMeta = DOMAIN_META[item.domain];
          const era = HISTORICAL_ERAS.find((e) => e.id === item.eraId);
          const media = CULTURE_MEDIA_CATALOG[item.id];

          return (
            <div
              key={item.id}
              id={`culture-milestone-${item.id}`}
              className="scroll-mt-20 rounded-2xl border border-slate-800 bg-gradient-to-br from-[#111726] to-[#0b0f19] p-5 sm:p-7 shadow-xl space-y-5 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold border ${dMeta.badge}`}
                  >
                    {dMeta.label}
                  </span>
                  {era && (
                    <span className="px-2.5 py-0.5 rounded-md text-xs bg-slate-800 text-slate-300 border border-slate-700">
                      {era.shortName}
                    </span>
                  )}
                </div>
                <span className="font-mono-num text-xs sm:text-sm font-bold text-amber-300">
                  {item.dateDisplay}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Illustrative Museum Image */}
                {media && (
                  <div
                    onClick={() => onOpenLightbox([media], 0)}
                    className="lg:col-span-5 group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-400/60 bg-slate-950 transition"
                  >
                    <div className="relative h-60 overflow-hidden bg-black">
                      <img
                        src={media.url}
                        alt={media.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 text-emerald-300 group-hover:bg-amber-500 group-hover:text-slate-950 border border-slate-700 text-[11px] font-bold transition">
                        <Camera className="w-3.5 h-3.5" />
                        Phóng to
                        <ZoomIn className="w-3 h-3" />
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <div className="text-xs font-bold text-white leading-snug">
                        {media.title}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {media.caption}
                      </p>
                      <div className="text-[11px] text-emerald-400 font-medium">
                        Nguồn: {media.source}
                      </div>
                    </div>
                  </div>
                )}

                {/* Text & Facts */}
                <div className={`${media ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-emerald-300/90 font-medium mt-1">
                      {item.subtitle}
                    </p>
                    <div className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>
                        Không gian trung tâm: {item.originLocation.name} ({item.region})
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {item.quantitativeFacts.map((fact, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-slate-950/80 border border-emerald-500/25 p-3"
                      >
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-400">
                          {fact.label}
                        </div>
                        <div className="text-xs font-semibold text-white mt-1 leading-snug">
                          {fact.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed">{item.summary}</p>
                </div>
              </div>

              {/* Breakthroughs & Key Figures */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 rounded-xl bg-slate-950/60 border border-slate-800 p-4">
                  <div className="text-xs font-bold uppercase text-amber-300 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Thành tựu & Đột phá Cốt lõi
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {item.coreBreakthroughs.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4">
                    <div className="text-xs font-bold uppercase text-sky-300 mb-1.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Nhân vật & Chủ thể Tiêu biểu
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.keyFigures.join(' • ')}
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/30 p-4">
                    <div className="text-xs font-bold uppercase text-emerald-300 mb-1 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      Di sản Lâu dài
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {item.lastingLegacy}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

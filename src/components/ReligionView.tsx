import React, { useEffect, useRef, useState } from 'react';
import { ReligionTradition } from '../types/history';
import { RELIGION_TRADITIONS } from '../data/religions';
import { RELIGION_MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import { pushUrlPath } from '../utils/router';
import {
  Sparkles,
  BookOpen,
  Users,
  Swords,
  Landmark,
  GitBranch,
  MapPin,
  Camera,
  ZoomIn,
  ArrowDownCircle,
} from 'lucide-react';

interface ReligionViewProps {
  initialReligionId?: string | null;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

const CATEGORY_LABELS: Record<ReligionTradition['category'], string> = {
  'primal-animist': 'Tín ngưỡng Nguyên thủy & Vật linh',
  'polytheism-ancient': 'Tôn giáo Nhà nước Cổ đại & Hỏa giáo',
  dharmic: 'Các Tôn giáo Ấn Độ (Ấn Độ giáo, Phật giáo, Sikh)',
  'east-asian':
    'Triết lý – Tín ngưỡng Đông Á & Bản địa (Nho, Đạo, Thần đạo, Thờ Tổ tiên)',
  abrahamic: 'Các Tôn giáo Độc thần Áp-ra-ham (Do Thái, Kitô giáo, Hồi giáo)',
  'modern-ethics': 'Thế tục hóa, Liên tôn & Đạo đức AI 2026',
};

const DEMOGRAPHICS_2026: {
  label: string;
  value: string;
  pct: number;
  color: string;
  targetId: string;
}[] = [
  {
    label: 'Kitô giáo (Công giáo, Tin Lành, Chính thống)',
    value: '2,64 tỷ',
    pct: 31.8,
    color: '#3b82f6',
    targetId: 'christianity',
  },
  {
    label: 'Hồi giáo (Sunni, Shia...)',
    value: '2,02 tỷ',
    pct: 24.3,
    color: '#10b981',
    targetId: 'islam',
  },
  {
    label: 'Ấn Độ giáo (Hinduism)',
    value: '1,22 tỷ',
    pct: 14.7,
    color: '#f97316',
    targetId: 'hinduism-sanatana-dharma',
  },
  {
    label: 'Không tôn giáo tổ chức / Nhân bản Thế tục',
    value: '1,22 tỷ',
    pct: 14.7,
    color: '#64748b',
    targetId: 'religion-ai-ethics-2026',
  },
  {
    label: 'Phật giáo (chính thức; >1 tỷ ảnh hưởng văn hóa)',
    value: '535 triệu',
    pct: 6.5,
    color: '#eab308',
    targetId: 'buddhism',
  },
  {
    label: 'Tín ngưỡng Dân gian, Thờ Tổ tiên & Thần đạo Shinto',
    value: '~380 triệu',
    pct: 4.6,
    color: '#a855f7',
    targetId: 'shinto-vietnamese-ancestor-veneration',
  },
  {
    label: 'Đạo giáo, Nho giáo & Triết lý Tín ngưỡng Đông Á',
    value: '~200 triệu',
    pct: 2.4,
    color: '#06b6d4',
    targetId: 'confucianism-taoism-east-asia',
  },
  {
    label: 'Đạo Sikh (~30M), Do Thái giáo (~15,8M) & Tôn giáo khác',
    value: '~85 triệu',
    pct: 1.0,
    color: '#ec4899',
    targetId: 'sikhism',
  },
];

export const ReligionView: React.FC<ReligionViewProps> = ({
  initialReligionId = null,
  onOpenLightbox,
}) => {
  const [catFilter, setCatFilter] = useState<
    ReligionTradition['category'] | 'all'
  >('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialReligionId);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialReligionId) {
      setCatFilter('all');
      setHighlightedId(initialReligionId);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedId((prev) => (prev === initialReligionId ? null : prev));
      }, 3600);
    }
  }, [initialReligionId]);

  const scrollToReligion = (targetId: string) => {
    pushUrlPath(`/ton-giao/${targetId}`, true);
    const target = RELIGION_TRADITIONS.find((r) => r.id === targetId);
    const needsFilterReset =
      target && catFilter !== 'all' && target.category !== catFilter;

    if (needsFilterReset) {
      setCatFilter('all');
    }

    setHighlightedId(targetId);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === targetId ? null : prev));
    }, 3600);

    window.setTimeout(
      () => {
        const el = document.getElementById(`religion-section-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      needsFilterReset ? 60 : 10
    );
  };

  const visibleTraditions = RELIGION_TRADITIONS.filter(
    (r) => catFilter === 'all' || r.category === catFilter
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-purple-500/30 bg-gradient-to-br from-[#1b1029] via-[#101424] to-[#090d16] p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Lịch Sử Tín Ngưỡng, Tôn Giáo & Thánh Tích Minh Họa
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Từ Mộ Táng Thời Đồ Đá Đến Bản Đồ Tôn Giáo & Đạo Đức AI 12/2026
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2.5 leading-relaxed">
              Khám phá cội nguồn tâm linh 100.000 năm của loài người: thuyết Vật linh, Thờ Mẫu,
              Đa thần cổ đại, sự khai sinh của Ấn Độ giáo, Do Thái giáo, Hỏa giáo, Phật giáo,
              Nho – Đạo, Kitô giáo, Hồi giáo, Đạo Sikh, Tín ngưỡng Thờ cúng Tổ tiên Việt Nam cho tới
              thông điệp <em>Magnifica Humanitas</em> của{' '}
              <strong className="text-amber-300">Giáo hoàng Leo XIV vào năm 2025–2026</strong>.
            </p>
          </div>

          <select
            value={catFilter}
            onChange={(e) =>
              setCatFilter(e.target.value as ReligionTradition['category'] | 'all')
            }
            className="rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm text-purple-200 font-semibold focus:outline-none focus:border-purple-400 self-start"
          >
            <option value="all">Tất cả Hệ phái Tín ngưỡng & Tôn giáo</option>
            {(Object.keys(CATEGORY_LABELS) as ReligionTradition['category'][]).map(
              (cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      {/* Global Religious Demographics Chart (2026) — Interactive Click-to-Scroll */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-purple-300 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Cơ Cấu Tín Đồ Tôn Giáo Toàn Cầu (Ước tính Nhân khẩu học 12/2026 • ~8,3 Tỷ Người)
            </h3>
            <p className="text-xs text-slate-400">
              Tổng hợp theo xu hướng nhân khẩu Pew Research & World Religion Database đến năm 2026
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/35 text-[11px] font-bold text-purple-200 self-start">
            <ArrowDownCircle className="w-3.5 h-3.5 text-amber-300" />
            Nhấn vào từng ô cơ cấu để lướt xuống hồ sơ tôn giáo
          </span>
        </div>

        {/* Clickable Stacked Proportion Bar */}
        <div className="w-full h-5 rounded-full overflow-hidden flex border border-slate-800 mb-4">
          {DEMOGRAPHICS_2026.map((d) => (
            <button
              key={d.label}
              type="button"
              onClick={() => scrollToReligion(d.targetId)}
              style={{ width: `${d.pct}%`, backgroundColor: d.color }}
              title={`Nhấn để xem chi tiết — ${d.label}: ${d.value} (${d.pct}%)`}
              className="h-full hover:brightness-125 transition cursor-pointer focus:outline-none"
            />
          ))}
        </div>

        {/* Clickable Demographic Boxes (Symmetrical 4 × 2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {DEMOGRAPHICS_2026.map((d) => {
            const isTargetHighlighted = highlightedId === d.targetId;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => scrollToReligion(d.targetId)}
                className={`group text-left rounded-xl bg-slate-950/85 hover:bg-purple-950/35 border p-3 flex items-start justify-between gap-2.5 transition cursor-pointer ${
                  isTargetHighlighted
                    ? 'border-amber-400 ring-2 ring-amber-400/30'
                    : 'border-slate-800/90 hover:border-purple-400/70'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full mt-0.5 shrink-0 ring-2 ring-white/15"
                    style={{ backgroundColor: d.color }}
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-white font-mono-num group-hover:text-amber-300 transition">
                      {d.value} ({d.pct}%)
                    </div>
                    <div className="text-slate-300 group-hover:text-white mt-0.5 leading-snug">
                      {d.label}
                    </div>
                    <div className="text-[10px] font-semibold text-purple-300/80 group-hover:text-amber-300 mt-1.5 inline-flex items-center gap-1">
                      Xem chi tiết ↓
                    </div>
                  </div>
                </div>
                <ArrowDownCircle className="w-4 h-4 text-slate-500 group-hover:text-amber-300 group-hover:translate-y-0.5 transition shrink-0 mt-0.5" />
              </button>
            );
          })}
        </div>

        {/* Historical & Ancient Religions Quick-Scroll Strip */}
        <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-400 font-semibold mr-1">
            Tôn giáo Cổ đại & Lịch sử khác:
          </span>
          {[
            { id: 'judaism', label: 'Do Thái giáo (~15,8M)' },
            { id: 'zoroastrianism', label: 'Hỏa giáo Ba Tư (Zoroastrianism)' },
            {
              id: 'ancient-polytheism-egypt-mesopotamia',
              label: 'Đa thần Cổ đại (Ai Cập – Lưỡng Hà – Hy-La)',
            },
            {
              id: 'paleolithic-animism-shamanism',
              label: 'Vật linh & Shaman Thời Đồ Đá',
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToReligion(item.id)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-purple-500/20 border border-slate-800 hover:border-purple-400/60 text-slate-300 hover:text-amber-200 font-medium transition cursor-pointer"
            >
              {item.label} ↓
            </button>
          ))}
        </div>
      </div>

      {/* Religion Tradition Dossier Cards with Sacred Site Photos */}
      <div className="space-y-6">
        {visibleTraditions.map((rel) => {
          const media = RELIGION_MEDIA_CATALOG[rel.id];
          const isHighlighted = highlightedId === rel.id;

          return (
            <div
              key={rel.id}
              id={`religion-section-${rel.id}`}
              className={`scroll-mt-24 rounded-2xl border bg-gradient-to-br from-[#121627] to-[#0a0d16] p-5 sm:p-7 shadow-xl space-y-5 transition-all duration-500 ${
                isHighlighted
                  ? 'border-amber-400 ring-2 ring-amber-400/40'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-300 border border-purple-500/35">
                  {CATEGORY_LABELS[rel.category]}
                </span>
                <span className="text-xs font-mono-num font-bold text-amber-300">
                  Khởi nguồn: {rel.foundedDisplay}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Sacred Heritage Image */}
                {media && (
                  <div
                    onClick={() => onOpenLightbox([media], 0)}
                    className="lg:col-span-5 group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-400/60 bg-slate-950 transition"
                  >
                    <div className="relative h-60 overflow-hidden bg-black">
                      <img
                        src={media.url}
                        alt={media.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 text-purple-300 group-hover:bg-amber-500 group-hover:text-slate-950 border border-slate-700 text-[11px] font-bold transition">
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
                      <div className="text-[11px] text-purple-300 font-medium">
                        Nguồn: {media.source}
                      </div>
                    </div>
                  </div>
                )}

                <div className={`${media ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      {rel.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-purple-200/80 italic mt-0.5">
                      {rel.originalTerm}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        Thánh địa phát tích: {rel.origin.place}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                        <Users className="w-3.5 h-3.5" />
                        Quy mô (2026): {rel.adherents2026}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                      <div className="text-xs font-bold uppercase text-sky-400 mb-1">
                        Đấng Sáng Lập / Tiên Tri / Hiền Triết
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        {rel.foundersOrProphets.join(' • ')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                      <div className="text-xs font-bold uppercase text-amber-400 mb-1 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        Kinh Điển Thiêng Liêng
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        {rel.sacredTexts.join(' • ')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-purple-950/20 border border-purple-500/25 p-4">
                    <div className="text-xs font-bold uppercase text-purple-300 mb-2">
                      Giáo Lý, Vũ Trụ Quan & Đạo Đức Cốt Lõi
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {rel.coreBeliefs.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Branches / Historical Schisms */}
              <div>
                <div className="text-xs font-bold uppercase text-slate-300 mb-2.5 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-amber-400" />
                  Các Hệ Phái & Phân Nhánh Lịch Sử
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {rel.branches.map((br) => (
                    <div
                      key={br.name}
                      className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 text-xs"
                    >
                      <div className="font-bold text-white">{br.name}</div>
                      <div className="font-mono-num text-[11px] text-amber-300 mt-0.5 mb-1.5">
                        {br.period}
                      </div>
                      <p className="text-slate-300 leading-relaxed">{br.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sacred Architecture & War/Geopolitics Nexus */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
                  <div className="text-xs font-bold uppercase text-sky-300 mb-1.5 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5" />
                    Biểu Tượng & Không Gian Kiến Trúc Thánh Thiêng
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {rel.sacredArchitectureAndSymbols}
                  </p>
                </div>

                <div className="rounded-xl bg-rose-950/20 border border-rose-500/25 p-4">
                  <div className="text-xs font-bold uppercase text-rose-300 mb-1.5 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5" />
                    Giao Thoa Với Lịch Sử Đế Chế, Chiến Tranh & Hòa Bình
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {rel.historicalAndWarConnection}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

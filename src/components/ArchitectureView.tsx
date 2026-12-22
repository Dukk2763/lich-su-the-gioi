import React, { useEffect, useRef, useState } from 'react';
import { EraId } from '../types/history';
import { ARCHITECTURAL_WONDERS } from '../data/architecture';
import { HISTORICAL_ERAS } from '../data/eras';
import { WONDER_MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import { pushUrlPath } from '../utils/router';
import {
  Landmark,
  Ruler,
  Hammer,
  Layers,
  Sparkles,
  MapPin,
  Clock,
  ZoomIn,
  Camera,
  ArrowDownCircle,
  Compass,
} from 'lucide-react';

interface ArchitectureViewProps {
  initialArchitectureId?: string | null;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

const HEIGHT_COMPARISON: {
  name: string;
  meters: number;
  color: string;
  targetId: string;
}[] = [
  {
    name: 'Göbekli Tepe (~9600 TCN)',
    meters: 5.5,
    color: '#d97706',
    targetId: 'gobekli-tepe',
  },
  {
    name: 'Đại Ziggurat Ur (~2100 TCN)',
    meters: 30,
    color: '#eab308',
    targetId: 'great-ziggurat-of-ur',
  },
  {
    name: 'Pantheon / Colosseum (80–126)',
    meters: 48.5,
    color: '#10b981',
    targetId: 'colosseum-pantheon-rome',
  },
  {
    name: 'Hagia Sophia (537)',
    meters: 55.6,
    color: '#8b5cf6',
    targetId: 'hagia-sophia-constantinople',
  },
  {
    name: 'Angkor Wat (~1150)',
    meters: 65,
    color: '#a855f7',
    targetId: 'angkor-wat',
  },
  {
    name: 'Taj Mahal (1653)',
    meters: 73,
    color: '#06b6d4',
    targetId: 'taj-mahal-agra',
  },
  {
    name: 'Nhà thờ Đức Bà Paris (Trùng tu 12/2024)',
    meters: 96,
    color: '#3b82f6',
    targetId: 'notre-dame-gothic-2024',
  },
  {
    name: 'Đại Kim tự tháp Giza (~2560 TCN)',
    meters: 146.6,
    color: '#f59e0b',
    targetId: 'great-pyramid-giza',
  },
  {
    name: 'Sagrada Família (Đỉnh tháp 02/2026)',
    meters: 172.5,
    color: '#ec4899',
    targetId: 'gem-2025-sagrada-familia-2026',
  },
  {
    name: 'Tháp Eiffel (Hiện tại)',
    meters: 330,
    color: '#f97316',
    targetId: 'eiffel-tower-paris',
  },
  {
    name: 'Burj Khalifa (Dubai, 2010–2026)',
    meters: 828,
    color: '#38bdf8',
    targetId: 'burj-khalifa-dubai',
  },
];

export const ArchitectureView: React.FC<ArchitectureViewProps> = ({
  initialArchitectureId = null,
  onOpenLightbox,
}) => {
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialArchitectureId);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialArchitectureId) {
      setEraFilter('all');
      setHighlightedId(initialArchitectureId);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedId((prev) => (prev === initialArchitectureId ? null : prev));
      }, 3600);
    }
  }, [initialArchitectureId]);

  const scrollToWonder = (targetId: string) => {
    pushUrlPath(`/kien-truc/${targetId}`, true);
    const target = ARCHITECTURAL_WONDERS.find((w) => w.id === targetId);
    const needsFilterReset =
      target && eraFilter !== 'all' && target.eraId !== eraFilter;

    if (needsFilterReset) {
      setEraFilter('all');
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
        const el = document.getElementById(`architecture-wonder-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      needsFilterReset ? 60 : 10
    );
  };

  const visibleWonders = ARCHITECTURAL_WONDERS.filter(
    (w) => eraFilter === 'all' || w.eraId === eraFilter
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-[#0d1b2a] via-[#0e1422] to-[#090d16] p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-3">
              <Landmark className="w-3.5 h-3.5" />
              Lịch Sử Kiến Trúc, Ảnh Thực Tế & Kỹ Thuật Kết Cấu
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Tuyệt Tác Kiến Trúc Nhân Loại (9.600 TCN – 12/2026)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2.5 leading-relaxed">
              Từ những trụ đá chữ T nặng 20 tấn tại <em>Göbekli Tepe</em> thời Đồ Đá,{' '}
              <em>Đại Kim tự tháp Giza</em>, mái vòm bê tông La Mã <em>Pantheon</em>,{' '}
              <em>Hagia Sophia</em>, <em>Angkor Wat</em>, <em>Nhà thờ Đức Bà Paris (12/2024)</em>,{' '}
              <em>Tử Cấm Thành</em> đến <em>Bảo tàng Đại Ai Cập (11/2025)</em> và{' '}
              <strong className="text-amber-300">
                Sagrada Família đạt đỉnh 172,5 m vào tháng 02/2026
              </strong>
              .
            </p>
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
            className="rounded-xl bg-slate-950 border border-slate-700 px-4 py-2.5 text-xs sm:text-sm text-sky-200 font-semibold focus:outline-none focus:border-sky-400 self-start"
          >
            <option value="all">
              Tất cả 8 Kỷ nguyên ({ARCHITECTURAL_WONDERS.length} kỳ quan)
            </option>
            {HISTORICAL_ERAS.map((era) => (
              <option key={era.id} value={era.id}>
                {era.order}. {era.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick-Jump Directory to All Architectural Masterpieces */}
      <div className="rounded-2xl border border-sky-500/30 bg-[#0d121f] p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-sky-300 flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" />
              Danh Mục Mở Nhanh {ARCHITECTURAL_WONDERS.length} Tuyệt Tác Kiến Trúc Nhân Loại
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Nhấp vào bất kỳ công trình nào bên dưới để cuộn thẳng xuống hồ sơ kỹ thuật, bản vẽ kết cấu và bộ ảnh thực tế
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/35 text-[11px] font-bold text-sky-200 self-start">
            <ArrowDownCircle className="w-3.5 h-3.5 text-amber-300" />
            Ấn nhanh để lướt đến công trình
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ARCHITECTURAL_WONDERS.map((w, index) => {
            const thumb = WONDER_MEDIA_CATALOG[w.id]?.[0]?.url;
            const isActive = highlightedId === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => scrollToWonder(w.id)}
                className={`group text-left rounded-xl bg-slate-950/85 hover:bg-sky-950/35 border p-2.5 flex items-center gap-3 transition cursor-pointer ${
                  isActive
                    ? 'border-amber-400 ring-2 ring-amber-400/35'
                    : 'border-slate-800/90 hover:border-sky-400/70'
                }`}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={w.name}
                    loading="lazy"
                    className="w-12 h-12 rounded-lg object-cover border border-slate-700 group-hover:border-amber-400/60 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-sky-300 shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono-num font-bold text-amber-300">
                      #{index + 1} • {w.dateDisplay}
                    </span>
                    <ArrowDownCircle className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 group-hover:translate-y-0.5 transition shrink-0" />
                  </div>
                  <div className="text-xs font-bold text-white group-hover:text-sky-200 line-clamp-1 mt-0.5">
                    {w.name}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {w.location.country}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Height Evolution Chart (Also Clickable to Jump!) */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
          <h3 className="text-base sm:text-lg font-bold text-sky-300 flex items-center gap-2">
            <Ruler className="w-5 h-5" />
            Đối Chiếu Chiều Cao Các Cột Mốc Kiến Trúc Lịch Sử (Đơn vị: Mét)
          </h3>
          <span className="text-[11px] text-sky-300/90 font-semibold">
            Nhấn vào thanh chiều cao để xem chi tiết công trình ↓
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Đại Kim tự tháp Giza (146,6 m) giữ kỷ lục cao nhất thế giới suốt 3.800 năm; tháng 02/2026
          Sagrada Família (172,5 m) trở thành nhà thờ cao nhất hành tinh, trong khi Burj Khalifa vươn
          tới 828 m.
        </p>

        <div className="space-y-2">
          {HEIGHT_COMPARISON.map((item) => {
            const pct = Math.max(2.5, (item.meters / 828) * 100);
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => scrollToWonder(item.targetId)}
                className="w-full group flex items-center gap-3 px-2 py-1 rounded-lg hover:bg-slate-900/90 transition cursor-pointer text-left"
                title={`Nhấn để cuộn đến ${item.name}`}
              >
                <div className="w-52 sm:w-72 text-xs font-medium text-slate-200 group-hover:text-amber-300 truncate shrink-0 transition">
                  {item.name}
                </div>
                <div className="flex-1 h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-800 group-hover:border-sky-500/50 transition">
                  <div
                    className="h-full rounded-full group-hover:brightness-115 transition"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <div className="w-16 text-right font-mono-num text-xs font-bold text-amber-300 shrink-0">
                  {item.meters} m
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Dossier Cards with Photo Galleries */}
      <div className="grid grid-cols-1 gap-7">
        {visibleWonders.map((w) => {
          const era = HISTORICAL_ERAS.find((e) => e.id === w.eraId);
          const photos = WONDER_MEDIA_CATALOG[w.id] || [];
          const isHighlighted = highlightedId === w.id;

          return (
            <div
              key={w.id}
              id={`architecture-wonder-${w.id}`}
              className={`scroll-mt-24 rounded-2xl border bg-gradient-to-br from-[#111726] to-[#0a0e18] p-5 sm:p-7 shadow-xl space-y-5 transition-all duration-500 ${
                isHighlighted
                  ? 'border-amber-400 ring-2 ring-amber-400/40'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-500/35">
                    {w.style}
                  </span>
                  {era && (
                    <span className="px-2.5 py-0.5 rounded-md text-xs bg-slate-800 text-amber-300 border border-slate-700">
                      {era.shortName}
                    </span>
                  )}
                </div>
                <span className="font-mono-num text-xs sm:text-sm font-bold text-amber-300">
                  {w.dateDisplay}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {w.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 italic mt-0.5">
                  {w.originalName} • Văn minh: {w.civilization}
                </p>
                <div className="text-xs text-sky-300 mt-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {w.location.place}, {w.location.country} (Tọa độ:{' '}
                    {w.location.lat.toFixed(3)}°, {w.location.lng.toFixed(3)}°)
                  </span>
                </div>
              </div>

              {/* Architectural Wonder Photo Showcase */}
              {photos.length > 0 && (
                <div
                  className={`grid gap-4 ${
                    photos.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {photos.map((ph, idx) => (
                    <div
                      key={ph.url}
                      onClick={() => onOpenLightbox(photos, idx)}
                      className="group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-800 hover:border-sky-400/60 bg-slate-950 flex flex-col justify-between transition"
                    >
                      <div className="relative h-64 sm:h-72 overflow-hidden bg-black">
                        <img
                          src={ph.url}
                          alt={ph.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 text-sky-300 group-hover:bg-amber-500 group-hover:text-slate-950 border border-slate-700 text-[11px] font-bold transition">
                          <Camera className="w-3.5 h-3.5" />
                          Phóng to
                          <ZoomIn className="w-3 h-3" />
                        </span>
                      </div>
                      <div className="p-3.5 space-y-1">
                        <div className="text-xs sm:text-sm font-bold text-white">
                          {ph.title}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {ph.caption}
                        </p>
                        <div className="text-[11px] text-sky-400 font-medium">
                          Nguồn: {ph.source}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 6 Engineering Specification Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-sky-400 mb-1 flex items-center gap-1">
                    <Ruler className="w-3.5 h-3.5" /> Chiều cao / Đỉnh tháp
                  </div>
                  <div className="text-slate-100 leading-relaxed">{w.specs.height}</div>
                </div>

                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-amber-400 mb-1 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" /> Quy mô Diện tích & Khối lượng
                  </div>
                  <div className="text-slate-100 leading-relaxed">
                    {w.specs.dimensionsOrArea}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-emerald-400 mb-1 flex items-center gap-1">
                    <Hammer className="w-3.5 h-3.5" /> Vật liệu Chế tác
                  </div>
                  <div className="text-slate-100 leading-relaxed">{w.specs.materials}</div>
                </div>

                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-purple-400 mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Thời gian Thi công
                  </div>
                  <div className="text-slate-200 leading-relaxed">
                    {w.specs.constructionTime}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-rose-400 mb-1">
                    Kiến trúc sư & Nhân lực
                  </div>
                  <div className="text-slate-200 leading-relaxed">{w.specs.workforce}</div>
                </div>

                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5">
                  <div className="font-bold uppercase text-cyan-400 mb-1">
                    Hiện trạng Bảo tồn (2026)
                  </div>
                  <div className="text-slate-200 leading-relaxed">
                    {w.specs.currentStatus}
                  </div>
                </div>
              </div>

              {/* Structural Breakthroughs */}
              <div className="rounded-xl bg-sky-950/20 border border-sky-500/25 p-4">
                <div className="text-xs font-bold uppercase text-sky-300 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Đột Phá Kết Cấu & Giải Pháp Kỹ Thuật
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                  {w.structuralInnovations.map((inn, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                      <span>{inn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4">
                  <div className="text-xs font-bold uppercase text-amber-300 mb-1">
                    Bối Cảnh Văn Hóa – Tín Ngưỡng – Quyền Lực
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {w.culturalReligiousContext}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4">
                  <div className="text-xs font-bold uppercase text-emerald-300 mb-1">
                    Tổng Đánh Giá Giá Trị Lịch Sử
                  </div>
                  <p className="text-slate-200 leading-relaxed">{w.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

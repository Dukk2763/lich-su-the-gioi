import React, { useEffect, useMemo, useState } from 'react';
import {
  ACHIEVEMENT_DOMAINS,
  AchievementDomainId,
  HUMAN_ACHIEVEMENTS,
  HumanAchievementRecord,
} from '../data/humanAchievements';
import { HISTORICAL_ERAS } from '../data/eras';
import { EraId } from '../types/history';
import { MediaItem } from '../data/mediaCatalog';
import {
  Cpu,
  Flame,
  Lightbulb,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  UserCheck,
  X,
  ZoomIn,
  Calendar,
  CheckCircle2,
  Layers,
} from 'lucide-react';

interface HumanAchievementsViewProps {
  initialAchievementId?: string | null;
  onAchievementSelectChange?: (id: string | null) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
  onDetailModalChange?: (isOpen: boolean) => void;
}

export const HumanAchievementsView: React.FC<HumanAchievementsViewProps> = ({
  initialAchievementId = null,
  onAchievementSelectChange,
  onOpenLightbox,
  onDetailModalChange,
}) => {
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [domainFilter, setDomainFilter] = useState<AchievementDomainId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<HumanAchievementRecord | null>(
    () =>
      initialAchievementId
        ? HUMAN_ACHIEVEMENTS.find((a) => a.id === initialAchievementId) || null
        : null
  );

  useEffect(() => {
    if (initialAchievementId) {
      setSelectedItem(
        HUMAN_ACHIEVEMENTS.find((a) => a.id === initialAchievementId) || null
      );
    } else {
      setSelectedItem(null);
    }
  }, [initialAchievementId]);

  const updateSelectedItem = (item: HumanAchievementRecord | null) => {
    setSelectedItem(item);
    onAchievementSelectChange?.(item ? item.id : null);
  };

  useEffect(() => {
    onDetailModalChange?.(Boolean(selectedItem));
    return () => {
      onDetailModalChange?.(false);
    };
  }, [selectedItem, onDetailModalChange]);

  const eraMap = useMemo(
    () => Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e])),
    []
  );

  const filteredAchievements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HUMAN_ACHIEVEMENTS.filter((item) => {
      if (eraFilter !== 'all' && item.eraId !== eraFilter) return false;
      if (domainFilter !== 'all' && item.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.civilizationOrOrigin.toLowerCase().includes(q) ||
        item.pioneers.some((p) => p.toLowerCase().includes(q)) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [eraFilter, domainFilter, searchQuery]);

  const openImageZoom = (item: HumanAchievementRecord, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onOpenLightbox(
      [
        {
          url: item.imageUrl,
          title: `${item.title} (${item.dateDisplay})`,
          caption: item.summary,
          source: item.imageSource,
        },
      ],
      0
    );
  };

  return (
    <div className="space-y-7">
      {/* Hero Banner — Full-Width Symmetrical Editorial Layout */}
      <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0e1e2e] via-[#101626] to-[#090d16] p-6 sm:p-8 shadow-2xl">
        <div className="space-y-4">
          <div className="max-w-5xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Biên Niên Sử Đột Phá Khoa Học, Công Nghệ & Trí Tuệ Loài Người
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Thành Tựu Nhân Loại: Từ Rìu Đá & Ngọn Lửa Đến Hạt Nhân, Vũ Trụ & AI (3,3 Triệu TCN – 12/2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Hành trình tiến hóa vĩ đại của trí tuệ con người qua{' '}
              <strong className="text-amber-300">{HUMAN_ACHIEVEMENTS.length} cột mốc phát minh nền tảng</strong>:
              từ ghè đẽo công cụ đá Lomekwi, thuần hóa lửa, nông nghiệp lúa nước, bánh xe, chữ viết, luyện đồng – sắt,
              chữ số 0, giấy – in ấn, động cơ hơi nước, điện xoay chiều, kháng sinh Penicillin, giải mã DNA đến đổ bộ Mặt Trăng,
              Internet, kính viễn vọng James Webb và kỷ nguyên Trí tuệ Nhân tạo 2026.
            </p>
          </div>

          {/* 3 Full-Width Symmetrical Summary KPI Pills */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/80 border border-cyan-500/30 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-cyan-300">
                {HUMAN_ACHIEVEMENTS.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Đại thành tựu
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-amber-500/30 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-amber-300">
                7
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Lĩnh vực trụ cột
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 px-3.5 py-2.5">
              <div className="text-lg font-extrabold font-mono-num text-emerald-300">
                3,3M
              </div>
              <div className="text-[11px] font-semibold text-slate-300">
                Năm tiến hóa
              </div>
            </div>
          </div>
        </div>

        {/* Search + Era & Domain Filters */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm phát minh, nhà khoa học, nền văn minh (vd: Lửa, Giấy, Newton, Einstein, DNA, Internet, AI...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700/90 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="md:col-span-6">
              <select
                value={eraFilter}
                onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700/90 text-xs sm:text-sm text-amber-200 font-semibold focus:outline-none focus:border-amber-400"
              >
                <option value="all">Tất cả 8 Đại Kỷ Nguyên (3,3 triệu TCN – 12/2026)</option>
                {HISTORICAL_ERAS.map((era) => (
                  <option key={era.id} value={era.id}>
                    {era.order}. {era.name} ({era.periodDisplay})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Domain Pill Bar */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 inline-flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              Lĩnh vực:
            </span>
            <button
              type="button"
              onClick={() => setDomainFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                domainFilter === 'all'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              Tất cả ({HUMAN_ACHIEVEMENTS.length})
            </button>
            {Object.entries(ACHIEVEMENT_DOMAINS).map(([id, meta]) => {
              const count = HUMAN_ACHIEVEMENTS.filter((a) => a.domain === id).length;
              const active = domainFilter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDomainFilter(id as AchievementDomainId)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow'
                      : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {meta.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chronological Achievements Grid */}
      {filteredAchievements.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-200">
            Không tìm thấy thành tựu phù hợp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setEraFilter('all');
              setDomainFilter('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
          {filteredAchievements.map((item, idx) => {
            const domainMeta = ACHIEVEMENT_DOMAINS[item.domain];
            const era = eraMap[item.eraId];
            return (
              <div
                key={item.id}
                onClick={() => updateSelectedItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    updateSelectedItem(item);
                  }
                }}
                className="group rounded-2xl border border-slate-800 hover:border-cyan-400/70 bg-gradient-to-b from-[#111829] to-[#0b0f1b] overflow-hidden shadow-xl transition flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-48 bg-slate-950 overflow-hidden border-b border-slate-800/80">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1b] via-transparent to-black/30" />

                    <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-950/90 border border-amber-400/50 text-[11px] font-mono-num font-extrabold text-amber-300">
                        #{idx + 1} • {item.dateDisplay}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => openImageZoom(item, e)}
                      title="Phóng to ảnh minh họa"
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-950/85 text-cyan-300 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 transition cursor-zoom-in"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${domainMeta.badgeClass}`}
                      >
                        {domainMeta.label}
                      </span>
                      {era && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-950/85 border border-slate-700 text-[10px] font-semibold text-slate-200">
                          {era.shortName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-cyan-200 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-cyan-300/90 font-medium mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="break-words">{item.civilizationOrOrigin}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {item.metrics.slice(0, 2).map((mt, mIdx) => (
                        <div
                          key={mIdx}
                          className="rounded-xl bg-slate-950/85 border border-slate-800/90 p-2.5"
                        >
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">
                            {mt.label}
                          </div>
                          <div className="text-xs font-extrabold font-mono-num text-amber-300 mt-0.5">
                            {mt.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-4 sm:px-5 py-3 border-t border-slate-800/80 bg-slate-950/50 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-400 truncate">
                    <strong className="text-slate-200">Khai mở:</strong>{' '}
                    {item.pioneers[0]}
                  </span>
                  <span className="shrink-0 font-bold text-cyan-300 group-hover:text-amber-300 transition">
                    Xem hồ sơ →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Achievement Detail Modal */}
      {selectedItem && (
        <div
          onClick={() => updateSelectedItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-cyan-500/40 bg-[#0c1220] text-slate-100 shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 bg-[#0f1628]/95 backdrop-blur-md border-b border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                    ACHIEVEMENT_DOMAINS[selectedItem.domain].badgeClass
                  }`}
                >
                  {ACHIEVEMENT_DOMAINS[selectedItem.domain].label}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-amber-500/40 text-xs font-mono-num font-bold text-amber-300">
                  {selectedItem.dateDisplay}
                </span>
              </div>

              <button
                type="button"
                onClick={() => updateSelectedItem(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-xs font-bold text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
                Đóng
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div
                  onClick={(e) => openImageZoom(selectedItem, e)}
                  className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-400 bg-slate-950 cursor-zoom-in group"
                >
                  <div className="relative h-60 bg-black overflow-hidden">
                    <img
                      src={selectedItem.imageUrl}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/85 text-cyan-300 border border-slate-700 text-[11px] font-bold inline-flex items-center gap-1">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Phóng to ảnh
                    </span>
                  </div>
                  <div className="p-3 text-[11px] text-slate-400">
                    Nguồn tư liệu: {selectedItem.imageSource}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {selectedItem.title}
                  </h2>
                  <p className="text-sm font-semibold text-cyan-300">
                    {selectedItem.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <strong>Nôi phát tích:</strong> {selectedItem.civilizationOrOrigin}
                    </span>
                    {eraMap[selectedItem.eraId] && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        <strong>Kỷ nguyên:</strong> {eraMap[selectedItem.eraId].name}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {selectedItem.summary}
                  </p>

                  <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-1.5">
                      <UserCheck className="w-3.5 h-3.5" />
                      Nhà Phát Minh / Hiền Triết / Cộng Đồng Khai Mở
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedItem.pioneers.map((p, pIdx) => (
                        <span
                          key={pIdx}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-100"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantitative Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedItem.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-slate-950/90 border border-cyan-500/25 p-4"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                      {m.label}
                    </div>
                    <div className="text-sm sm:text-base font-extrabold font-mono-num text-amber-300 mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Breakthroughs */}
              <div className="rounded-2xl bg-[#11192c] border border-slate-800 p-5 space-y-3">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Cơ Chế Đột Phá Khoa Học – Kỹ Thuật Cốt Lõi
                </h4>
                <ul className="space-y-2.5">
                  {selectedItem.keyBreakthroughs.map((kb, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{kb}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Civilizational Impact */}
              <div className="rounded-2xl bg-gradient-to-r from-amber-950/35 via-cyan-950/25 to-slate-950 border border-amber-500/35 p-5 space-y-1.5">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Tầm Vóc & Tác Động Lịch Sử Tới Thế Giới Hiện Đại (2026)
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedItem.historicalImpact}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

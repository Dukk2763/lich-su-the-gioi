import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MILITARY_DOMAIN_META,
  MilitaryDomain,
  WEAPONS_AND_DOCTRINES,
  WeaponDoctrineRecord,
} from '../data/weaponsAndTactics';
import { ALL_WARS } from '../data/wars';
import { HISTORICAL_ERAS } from '../data/eras';
import { MediaItem } from '../data/mediaCatalog';
import { EraId, WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import { pushUrlPath } from '../utils/router';
import {
  ArrowDownCircle,
  Crosshair,
  Shield,
  ShieldAlert,
  Sparkles,
  Swords,
  Users,
  ZoomIn,
  Compass,
} from 'lucide-react';

interface WeaponsTacticsViewProps {
  initialWeaponId?: string | null;
  onSelectWar: (war: WarRecord) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

export const WeaponsTacticsView: React.FC<WeaponsTacticsViewProps> = ({
  initialWeaponId = null,
  onSelectWar,
  onOpenLightbox,
}) => {
  const [domainFilter, setDomainFilter] = useState<MilitaryDomain | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialWeaponId);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialWeaponId) {
      setDomainFilter('all');
      setEraFilter('all');
      setHighlightedId(initialWeaponId);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setHighlightedId((prev) => (prev === initialWeaponId ? null : prev));
      }, 3600);
    }
  }, [initialWeaponId]);

  const eraMap = useMemo(
    () => Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e])),
    []
  );

  const visibleItems = useMemo(
    () =>
      WEAPONS_AND_DOCTRINES.filter(
        (item) =>
          (domainFilter === 'all' || item.domain === domainFilter) &&
          (eraFilter === 'all' || item.eraId === eraFilter)
      ),
    [domainFilter, eraFilter]
  );

  const scrollToWeapon = (target: WeaponDoctrineRecord) => {
    const needsReset =
      (domainFilter !== 'all' && target.domain !== domainFilter) ||
      (eraFilter !== 'all' && target.eraId !== eraFilter);

    if (needsReset) {
      setDomainFilter('all');
      setEraFilter('all');
    }

    pushUrlPath(`/vu-khi-chien-thuat/${target.id}`, true);
    setHighlightedId(target.id);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === target.id ? null : prev));
    }, 3600);

    window.setTimeout(
      () => {
        document
          .getElementById(`weapon-doctrine-${target.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      needsReset ? 60 : 10
    );
  };

  return (
    <div className="space-y-7">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-rose-500/35 bg-gradient-to-br from-[#241219] via-[#101625] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-3">
              <Shield className="w-3.5 h-3.5" />
              Tiến Hóa Công Nghệ Quân Sự & Nghệ Thuật Tác Chiến
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Bách Khoa Vũ Khí, Binh Chủng & Học Thuyết Quân Sự (70.000 TCN – 12/2026)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Từ mũi lao phóng thời Đồ Đá, chiến xa Đồ Đồng, Nỏ liên châu Cổ Loa, đội hình Phalanx – Lê dương La Mã,
              trận địa cọc ngầm Bạch Đằng, Súng Thần Cơ Hồ Nguyên Trừng, kỵ cung Mông Cổ đến tàu sân bay,
              hạt nhân, thế trận phòng không nhân dân Việt Nam và tác chiến bầy đàn UAV/Drone – AI năm 2026.
            </p>
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
            className="rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm text-amber-200 font-semibold focus:outline-none self-start"
          >
            <option value="all">
              Tất cả 8 Kỷ nguyên ({WEAPONS_AND_DOCTRINES.length} chuyên đề)
            </option>
            {HISTORICAL_ERAS.map((era) => (
              <option key={era.id} value={era.id}>
                {era.order}. {era.shortName}
              </option>
            ))}
          </select>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDomainFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              domainFilter === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-300'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            Tất cả Nhóm Binh Chủng ({WEAPONS_AND_DOCTRINES.length})
          </button>
          {(Object.keys(MILITARY_DOMAIN_META) as MilitaryDomain[]).map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                domainFilter === dom
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-400/50'
              }`}
            >
              {MILITARY_DOMAIN_META[dom].label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick-Jump Directory to All 16 Weapon & Tactical Dossiers */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-5 space-y-3.5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-amber-300 flex items-center gap-2">
            <Compass className="w-4.5 h-4.5" />
            Danh Mục Ấn Nhanh {WEAPONS_AND_DOCTRINES.length} Vũ Khí & Học Thuyết Chiến Thuật
          </h3>
          <span className="text-[11px] text-slate-400">
            Nhấn vào mục bất kỳ để cuộn mượt tới phân tích kỹ thuật chi tiết ↓
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {WEAPONS_AND_DOCTRINES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToWeapon(item)}
              className={`group text-left rounded-xl bg-slate-950/85 hover:bg-rose-950/30 border p-2.5 flex items-center gap-2.5 transition cursor-pointer ${
                highlightedId === item.id
                  ? 'border-amber-400 ring-2 ring-amber-400/35'
                  : 'border-slate-800 hover:border-rose-400/60'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                className="w-11 h-11 rounded-lg object-cover border border-slate-700 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono-num text-amber-300 font-bold truncate">
                    #{idx + 1} • {item.periodDisplay.slice(0, 18)}
                  </span>
                  <ArrowDownCircle className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 shrink-0" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-amber-200 leading-snug line-clamp-2 mt-0.5">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Dossier List */}
      <div className="space-y-6">
        {visibleItems.map((item, idx) => {
          const domMeta = MILITARY_DOMAIN_META[item.domain];
          const era = eraMap[item.eraId];
          const isHighlighted = highlightedId === item.id;

          return (
            <article
              key={item.id}
              id={`weapon-doctrine-${item.id}`}
              className={`scroll-mt-24 rounded-3xl border bg-gradient-to-br from-[#121728] to-[#0a0e18] p-5 sm:p-7 shadow-xl space-y-5 transition-all duration-500 ${
                isHighlighted
                  ? 'border-amber-400 ring-2 ring-amber-400/40'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold font-mono-num">
                    #{idx + 1}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold border ${domMeta.badgeClass}`}
                  >
                    {domMeta.label}
                  </span>
                  {era && (
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-300">
                      {era.shortName}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-xs font-bold text-amber-300">
                    {item.periodDisplay}
                  </span>
                  <AudioGuideButton
                    compact
                    text={`${item.title}. ${item.subtitle}. Niên đại: ${item.periodDisplay}. ${item.summary}. ${item.tacticalBreakthroughs.join(' ')}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Photo Card */}
                <div
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          url: item.imageUrl,
                          title: item.title,
                          caption: item.summary,
                          source: item.imageSource,
                        },
                      ],
                      0
                    )
                  }
                  className="lg:col-span-5 group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400/60 bg-slate-950 transition"
                >
                  <div className="relative h-60 overflow-hidden bg-black">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/85 text-amber-300 group-hover:bg-amber-500 group-hover:text-slate-950 border border-slate-700 text-[11px] font-bold transition">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Phóng to
                    </span>
                  </div>
                  <div className="p-3 text-[11px] text-slate-400">
                    Tư liệu minh họa: {item.imageSource}
                  </div>
                </div>

                {/* Analysis Body */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-0.5">
                      {item.subtitle}
                    </p>
                    <div className="text-xs text-sky-300 mt-1">
                      Trung tâm phát triển & ứng dụng: <strong>{item.originCivilizations}</strong>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* 3 Tactical Specs */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                    <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1">
                      <div className="font-bold uppercase text-sky-400 flex items-center gap-1 text-[11px]">
                        <Crosshair className="w-3.5 h-3.5" /> Tầm bắn / Cơ động
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        {item.specs.rangeOrSpeed}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1">
                      <div className="font-bold uppercase text-amber-400 flex items-center gap-1 text-[11px]">
                        <Users className="w-3.5 h-3.5" /> Binh chủng nòng cốt
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        {item.specs.coreUnit}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1">
                      <div className="font-bold uppercase text-rose-400 flex items-center gap-1 text-[11px]">
                        <ShieldAlert className="w-3.5 h-3.5" /> Khắc chế chiến thuật
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        {item.specs.counterMeasure}
                      </p>
                    </div>
                  </div>

                  {/* Breakthroughs */}
                  <div className="rounded-2xl bg-rose-950/20 border border-rose-500/25 p-3.5 space-y-1.5">
                    <div className="text-xs font-bold uppercase text-rose-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Bước Ngoặt Làm Thay Đổi Cục Diện Chiến Trường
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                      {item.tacticalBreakthroughs.map((bt, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                          <span>{bt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Related Wars Links */}
                  {item.relatedWarIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-xs font-bold text-amber-300 mr-1">
                        Xem chiến dịch thực chiến:
                      </span>
                      {item.relatedWarIds.map((wid) => {
                        const w = ALL_WARS.find((x) => x.id === wid);
                        if (!w) return null;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => onSelectWar(w)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-semibold transition cursor-pointer"
                          >
                            <Swords className="w-3 h-3" />
                            <span>{w.name}</span>
                          </button>
                        );
                      })}
                    </div>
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

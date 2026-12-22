import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ECONOMIC_DOMAIN_META,
  ECONOMIC_HISTORY_RECORDS,
  EconomicDomain,
  EconomicMilestoneRecord,
} from '../data/economicAndMonetaryHistory';
import { ALL_WARS } from '../data/wars';
import { HISTORICAL_ERAS } from '../data/eras';
import { EraId, WarRecord } from '../types/history';
import { pushUrlPath } from '../utils/router';
import { AudioGuideButton } from './AudioGuideButton';
import {
  ArrowDownCircle,
  Banknote,
  Coins,
  Globe,
  Landmark,
  Lightbulb,
  Sparkles,
  Swords,
  TrendingUp,
} from 'lucide-react';

interface EconomicHistoryViewProps {
  initialEconomyId?: string | null;
  onSelectCountryId: (countryIso: string) => void;
  onSelectWar: (war: WarRecord) => void;
}

const MONETARY_STAGES = [
  { step: '01', period: '~9000 TCN', title: 'Hàng đổi hàng & Vỏ ốc' },
  { step: '02', period: '~3200 TCN', title: 'Sổ nợ Đất sét & Bạc nén' },
  { step: '03', period: '~600 TCN', title: 'Tiền xu Kim loại Đúc' },
  { step: '04', period: '970 – 1396', title: 'Tiền đồng & Tiền giấy Cổ' },
  { step: '05', period: '1494 – 1602', title: 'Ngân hàng & Cổ phiếu VOC' },
  { step: '06', period: '1870 – 1944', title: 'Bản vị Vàng & Bretton Woods' },
  { step: '07', period: 'Từ 1971', title: 'Tiền pháp định (Fiat)' },
  { step: '08', period: '2008 – 2026', title: 'Thanh toán QR, CBDC & AI' },
];

export const EconomicHistoryView: React.FC<EconomicHistoryViewProps> = ({
  initialEconomyId = null,
  onSelectCountryId,
  onSelectWar,
}) => {
  const [domainFilter, setDomainFilter] = useState<EconomicDomain | 'all'>('all');
  const [eraFilter, setEraFilter] = useState<EraId | 'all'>('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialEconomyId);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (initialEconomyId) {
      setDomainFilter('all');
      setEraFilter('all');
      setHighlightedId(initialEconomyId);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setHighlightedId(null), 3600);
    }
  }, [initialEconomyId]);

  const eraMap = useMemo(
    () => Object.fromEntries(HISTORICAL_ERAS.map((e) => [e.id, e])),
    []
  );

  const visibleRecords = useMemo(
    () =>
      ECONOMIC_HISTORY_RECORDS.filter(
        (item) =>
          (domainFilter === 'all' || item.domain === domainFilter) &&
          (eraFilter === 'all' || item.eraId === eraFilter)
      ),
    [domainFilter, eraFilter]
  );

  const scrollToMilestone = (target: EconomicMilestoneRecord) => {
    const needsReset =
      (domainFilter !== 'all' && target.domain !== domainFilter) ||
      (eraFilter !== 'all' && target.eraId !== eraFilter);

    if (needsReset) {
      setDomainFilter('all');
      setEraFilter('all');
    }

    setHighlightedId(target.id);
    pushUrlPath(`/kinh-te-tien-te/${target.id}`);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    window.setTimeout(
      () => {
        document
          .getElementById(`economic-milestone-${target.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      needsReset ? 90 : 10
    );

    timerRef.current = window.setTimeout(() => setHighlightedId(null), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-[#0f241d] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Coins className="w-3.5 h-3.5 shrink-0" />
              <span>Huyết Mạch Tài Chính Nuôi Sống Các Đế Chế & Động Lực Của Văn Minh</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Lịch Sử Tiền Tệ, Thể Chế Kinh Tế & Các Cơn Chấn Động Tài Chính Thế Giới
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Từ vỏ ốc tiền tệ và sổ kế toán đất sét Sumer, đồng tiền đúc Lydia, đồng{' '}
              <strong className="text-amber-300">Thái Bình Hưng Bảo (970)</strong> & tiền giấy{' '}
              <strong className="text-amber-300">Thông Bảo Hội Sao của Hồ Quý Ly (1396)</strong>,
              sàn cổ phiếu VOC 1602, Bong bóng Hoa Tulip, Đại Suy Thoái 1929,{' '}
              <strong className="text-emerald-300">40 năm Đổi Mới kinh tế Việt Nam (1986–2026)</strong>{' '}
              đến địa kinh tế bán dẫn và tiền số năm 2026.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-slate-950/85 border border-emerald-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-300">
                {ECONOMIC_HISTORY_RECORDS.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Bước ngoặt kinh tế – tiền tệ
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-amber-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-amber-300">
                11K
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Năm tiến hóa của đồng tiền
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-rose-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-rose-300">
                4
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Đại khủng hoảng & bong bóng
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950/85 border border-sky-500/30 p-3.5">
              <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-sky-300">
                3
              </div>
              <div className="text-[11px] font-semibold text-slate-300 mt-0.5">
                Dấu ấn tiền tệ – Đổi Mới VN
              </div>
            </div>
          </div>
        </div>

        {/* 8-Stage Visual Monetary Evolution Ribbon */}
        <div className="pt-4 border-t border-slate-800/80 space-y-2">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            Trục Tiến Hóa 8 Hình Thái Tiền Tệ Trong Lịch Sử Nhân Loại:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
            {MONETARY_STAGES.map((st) => (
              <div
                key={st.step}
                className="rounded-xl bg-slate-950/90 border border-slate-800 p-2.5 space-y-0.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono-num">
                  <span className="text-emerald-400 font-extrabold">#{st.step}</span>
                  <span className="text-amber-300 font-semibold">{st.period}</span>
                </div>
                <div className="text-[11.5px] font-bold text-white leading-snug">
                  {st.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 flex-1">
            <button
              type="button"
              onClick={() => setDomainFilter('all')}
              className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                domainFilter === 'all'
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              Tất cả ({ECONOMIC_HISTORY_RECORDS.length})
            </button>
            {(Object.keys(ECONOMIC_DOMAIN_META) as EconomicDomain[]).map(
              (dom) => (
                <button
                  key={dom}
                  type="button"
                  onClick={() => setDomainFilter(dom)}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer truncate ${
                    domainFilter === dom
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-amber-400/50'
                  }`}
                  title={ECONOMIC_DOMAIN_META[dom].label}
                >
                  {ECONOMIC_DOMAIN_META[dom].label}
                </button>
              )
            )}
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraId | 'all')}
            aria-label="Lọc theo kỷ nguyên"
            className="rounded-xl bg-slate-950 border border-slate-700 hover:border-amber-400/60 px-3.5 py-2 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 cursor-pointer shrink-0"
          >
            <option value="all">Hiển thị Tất cả Kỷ nguyên</option>
            {HISTORICAL_ERAS.map((era) => (
              <option key={era.id} value={era.id}>
                {era.order}. {era.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Jump Index */}
      <div className="rounded-3xl border border-slate-800 bg-[#0c111e] p-4 sm:p-5 shadow-xl space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
          <Banknote className="w-4 h-4" />
          Nhảy Nhanh Tới Từng Cột Mốc Kinh Tế – Tài Chính ({ECONOMIC_HISTORY_RECORDS.length} hồ sơ):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {ECONOMIC_HISTORY_RECORDS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToMilestone(item)}
              className="group text-left rounded-xl bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 p-2.5 transition cursor-pointer flex items-center justify-between gap-2 min-w-0"
            >
              <div className="min-w-0">
                <div className="text-[10px] font-mono-num font-bold text-amber-300 truncate">
                  #{idx + 1} • {item.periodDisplay.slice(0, 22)}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-amber-200 leading-snug line-clamp-2 mt-0.5">
                  {item.title.split('—')[0].trim()}
                </div>
              </div>
              <ArrowDownCircle className="w-4 h-4 text-slate-500 group-hover:text-amber-300 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Milestone Cards */}
      <div className="space-y-5">
        {visibleRecords.map((item, idx) => {
          const domMeta = ECONOMIC_DOMAIN_META[item.domain];
          const era = eraMap[item.eraId];
          const isHighlighted = highlightedId === item.id;
          const relWar = item.relatedWarId
            ? ALL_WARS.find((w) => w.id === item.relatedWarId) || null
            : null;

          return (
            <article
              key={item.id}
              id={`economic-milestone-${item.id}`}
              className={`scroll-mt-20 rounded-3xl border bg-gradient-to-br from-[#121829] to-[#0a0e18] p-5 sm:p-7 shadow-xl space-y-5 transition-all duration-500 ${
                isHighlighted
                  ? 'border-amber-400 ring-2 ring-amber-400/45'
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

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num text-xs font-bold text-amber-300">
                    {item.periodDisplay}
                  </span>
                  <AudioGuideButton
                    compact
                    text={`${item.title}. Niên đại: ${item.periodDisplay}. Không gian khởi phát: ${item.originRegion}. Công cụ tiền tệ và tài chính: ${item.monetaryFormOrInstrument}. Cơ chế và đổi mới: ${item.mechanismAndInnovation} Tác động lịch sử: ${item.historicalAndSocialImpact}`}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  {item.title}
                </h3>
                <div className="text-xs sm:text-sm text-slate-400 italic mt-0.5">
                  {item.englishSubtitle} • 📍 {item.originRegion}
                </div>
              </div>

              {/* 2 Quantitative Instrument Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                <div className="rounded-2xl bg-slate-950/90 border border-amber-500/30 p-4 space-y-1">
                  <div className="text-[11px] font-extrabold uppercase text-amber-300 flex items-center gap-1.5">
                    <Coins className="w-4 h-4" />
                    Hình Thái Tiền Tệ / Định Chế Tài Chính
                  </div>
                  <div className="font-bold text-white leading-relaxed">
                    {item.monetaryFormOrInstrument}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950/90 border border-emerald-500/30 p-4 space-y-1">
                  <div className="text-[11px] font-extrabold uppercase text-emerald-300 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" />
                    Số Liệu Quy Mô & Kỷ Lục Định Lượng
                  </div>
                  <div className="font-bold text-emerald-200 leading-relaxed">
                    {item.scaleOrQuantitativeMetric}
                  </div>
                </div>
              </div>

              {/* 2 Detailed Explanation Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 sm:p-5 space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-sky-300 flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" />
                    Cơ Chế Vận Hành & Phát Minh Kinh Tế
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {item.mechanismAndInnovation}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 sm:p-5 space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-purple-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Tác Động Xã Hội, Quân Sự & Tiến Trình Văn Minh
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {item.historicalAndSocialImpact}
                  </p>
                </div>
              </div>

              {/* Lessons & Cross-Links */}
              <div className="rounded-2xl bg-slate-950/85 border border-slate-800/90 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 text-xs text-slate-200 flex-1">
                  {item.keyLessonsOrFacts.map((fact, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 leading-relaxed">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {item.relatedCountryIsos.map((iso) => (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => onSelectCountryId(iso)}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 text-xs font-bold text-amber-300 transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" /> {iso}
                    </button>
                  ))}
                  {relWar && (
                    <button
                      type="button"
                      onClick={() => onSelectWar(relWar)}
                      className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/35 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <Swords className="w-3 h-3" /> {relWar.name}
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

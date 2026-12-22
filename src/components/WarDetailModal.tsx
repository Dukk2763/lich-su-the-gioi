import React, { useState, useEffect, useRef } from 'react';
import { WarRecord } from '../types/history';
import { WAR_SCALE_META } from '../data/wars';
import { HISTORICAL_ERAS } from '../data/eras';
import { WAR_MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import {
  CommanderProfile,
  HISTORICAL_COMMANDERS,
  resolveSideCommanders,
} from '../data/commanders';
import {
  FLAG_REGISTRY,
  FlagItem,
  getFlagsForWarSide,
} from '../data/warFlags';
import { TacticalWarMap } from './TacticalWarMap';
import { TACTICAL_BATTLE_SCENARIOS } from '../data/tacticalBattleScenarios';
import {
  X,
  Swords,
  Users,
  Skull,
  Clock,
  ShieldAlert,
  Coins,
  Flame,
  Target,
  Award,
  Globe,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Camera,
  ZoomIn,
  Shield,
  Flag,
  BookOpen,
  Star,
  Printer,
} from 'lucide-react';
import { useBookmarks } from '../utils/bookmarks';
import { AudioGuideButton } from './AudioGuideButton';
import { exportHistoricalCardPng } from '../utils/exportHistoricalCardPng';

interface WarDetailModalProps {
  war: WarRecord;
  initialBattleIdx?: number | null;
  onClose: () => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onNavigateWar?: (direction: 'prev' | 'next') => void;
  onOpenTacticalScenario?: (scenarioId: string) => void;
}

export const WarDetailModal: React.FC<WarDetailModalProps> = ({
  war,
  initialBattleIdx = null,
  onClose,
  onOpenLightbox,
  onSelectCommander,
  onNavigateWar,
  onOpenTacticalScenario,
}) => {
  const [selectedBattleIdx, setSelectedBattleIdx] = useState<number | null>(
    initialBattleIdx
  );
  const [battleFocusTick, setBattleFocusTick] = useState(0);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const tacticalMapSectionRef = useRef<HTMLDivElement | null>(null);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const savedWar = isBookmarked('war', war.id);

  const handleJumpToBattleOnMap = (idx: number) => {
    setSelectedBattleIdx(idx);
    setBattleFocusTick((t) => t + 1);
    tacticalMapSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  useEffect(() => {
    if (
      typeof initialBattleIdx === 'number' &&
      initialBattleIdx >= 0 &&
      initialBattleIdx < war.keyBattles.length
    ) {
      setSelectedBattleIdx(initialBattleIdx);
      setBattleFocusTick((t) => t + 1);
      const timers = [80, 260, 520].map((delay) =>
        window.setTimeout(() => {
          document
            .getElementById(`war-battle-card-${initialBattleIdx}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, delay)
      );
      return () => timers.forEach((t) => window.clearTimeout(t));
    }
    setSelectedBattleIdx(null);
    modalScrollRef.current?.scrollTo({ top: 0 });
  }, [war.id, initialBattleIdx, war.keyBattles.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const scaleMeta = WAR_SCALE_META[war.scale];
  const era = HISTORICAL_ERAS.find((e) => e.id === war.eraId);
  const warPhotos = WAR_MEDIA_CATALOG[war.id] || [];

  const sideAFlags = getFlagsForWarSide(war.id, 'sideA');
  const sideBFlags = getFlagsForWarSide(war.id, 'sideB');

  const sideAResolved = resolveSideCommanders(
    war.id,
    war.belligerents.sideA.commanders
  );
  const sideBResolved = resolveSideCommanders(
    war.id,
    war.belligerents.sideB.commanders
  );

  const openCommanderPortraitZoom = (
    e: React.MouseEvent,
    cmd: CommanderProfile
  ) => {
    e.stopPropagation();
    if (!cmd.portraitUrl) return;
    onOpenLightbox(
      [
        {
          url: cmd.portraitUrl,
          title: `${cmd.name} (${cmd.lifespan}) — ${cmd.title}`,
          caption: `${cmd.careerHighlight} • Nghệ thuật quân sự: ${cmd.tacticalSignature}`,
          source: cmd.portraitSource || 'Tư liệu Lịch sử & Bảo tàng',
        },
      ],
      0
    );
  };

  const openFlagLightbox = (flag: FlagItem) => {
    onOpenLightbox(
      [
        {
          url: flag.url,
          title: `${flag.countryName} — ${flag.name}`,
          caption: `Quốc kỳ / Kỳ hiệu lịch sử của ${flag.countryName} tham chiến trong: ${war.name} (${war.dateDisplay}).`,
          source: 'Kho lưu trữ Quốc kỳ & Kỳ hiệu Quân sự Lịch sử',
        },
      ],
      0
    );
  };

  const sideA = war.belligerents.sideA;
  const sideB = war.belligerents.sideB;
  const hasEquipmentRow = Boolean(sideA.equipmentLosses || sideB.equipmentLosses);

  const renderHeaderBox = (
    isA: boolean,
    sideData: typeof sideA,
    resolved: ReturnType<typeof resolveSideCommanders>
  ) => (
    <div
      className={`h-full rounded-2xl border p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-b ${
        isA
          ? 'from-sky-950/45 to-[#111726] border-sky-500/40'
          : 'from-rose-950/45 to-[#111726] border-rose-500/40'
      }`}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-md font-bold text-xs uppercase tracking-wider ${
              isA
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            }`}
          >
            {isA ? 'PHE A' : 'PHE B'} • {sideData.badge}
          </span>
          <span className="text-[11px] text-slate-400">
            {resolved.withPortrait.length} chân dung • {sideData.commanders.length} chỉ huy
          </span>
        </div>
        <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
          {sideData.name}
        </h4>
      </div>
    </div>
  );

  const renderFlagsBox = (isA: boolean, flags: FlagItem[]) => (
    <div
      className={`h-full rounded-2xl bg-slate-950/85 border p-4 space-y-2.5 flex flex-col ${
        isA ? 'border-sky-500/30' : 'border-rose-500/30'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
            isA ? 'text-sky-300' : 'text-rose-300'
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          Quốc kỳ / Kỳ hiệu Quốc gia & Đế chế ({flags.length})
        </div>
        <span
          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
            isA ? 'bg-sky-500/15 text-sky-300' : 'bg-rose-500/15 text-rose-300'
          }`}
        >
          {isA ? 'Phe A' : 'Phe B'}
        </span>
      </div>

      {flags.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {flags.map((fl) => (
            <button
              key={fl.code}
              type="button"
              onClick={() => openFlagLightbox(fl)}
              title={`${fl.countryName} (${fl.name}) — Nhấp để phóng to cờ`}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/95 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/60 transition text-left group"
            >
              <img
                src={fl.url}
                alt={fl.countryName}
                className="w-7 h-5 rounded-[3px] object-cover border border-white/20 shadow-sm shrink-0 bg-slate-950"
              />
              <span className="text-xs font-semibold text-slate-100 group-hover:text-amber-200 leading-snug">
                {fl.countryName}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="text-xs text-slate-500 italic">
          Thời kỳ tiền kỳ hiệu nhà nước (chưa có quốc kỳ chuẩn hóa).
        </div>
      )}
    </div>
  );

  const renderCommandersBox = (
    isA: boolean,
    resolved: ReturnType<typeof resolveSideCommanders>
  ) => (
    <div
      className={`h-full min-w-0 rounded-2xl bg-slate-950/80 border p-2.5 sm:p-4 space-y-2.5 sm:space-y-3 flex flex-col ${
        isA ? 'border-sky-500/30' : 'border-rose-500/30'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
            isA ? 'text-sky-400' : 'text-rose-400'
          }`}
        >
          <Shield className="w-3.5 h-3.5 text-amber-400" />
          Tướng lĩnh, Thống chế & Lãnh đạo Chỉ huy (Nhấp xem tiểu sử)
        </span>
        <span
          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${
            isA ? 'bg-sky-500/15 text-sky-300' : 'bg-rose-500/15 text-rose-300'
          }`}
        >
          {isA ? 'Phe A' : 'Phe B'}
        </span>
      </div>

      {/* Commanders with authentic human portrait */}
      {resolved.withPortrait.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {resolved.withPortrait.map(({ label, profile: cmd }) => {
            const cmdFlag = FLAG_REGISTRY[cmd.flagCode];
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
                title={`Nhấp để xem tiểu sử chi tiết & chiến công của ${cmd.name}`}
                className={`text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/90 border cursor-pointer ${
                  isA
                    ? 'border-sky-500/30 hover:border-amber-400 hover:bg-slate-900'
                    : 'border-rose-500/30 hover:border-amber-400 hover:bg-slate-900'
                } transition group`}
              >
                <div className="relative shrink-0">
                  <img
                    src={cmd.portraitUrl}
                    alt={cmd.name}
                    loading="lazy"
                    className={`w-13 h-13 rounded-lg object-cover object-top border ${
                      isA ? 'border-sky-400/50' : 'border-rose-400/50'
                    }`}
                  />
                  {cmd.portraitUrl && (
                    <button
                      type="button"
                      onClick={(e) => openCommanderPortraitZoom(e, cmd)}
                      title="Phóng to ảnh chân dung"
                      className="absolute -top-1.5 -left-1.5 p-1 rounded-full bg-slate-950/90 text-amber-300 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 opacity-0 group-hover:opacity-100 transition shadow"
                    >
                      <ZoomIn className="w-2.5 h-2.5" />
                    </button>
                  )}
                  {cmdFlag && (
                    <img
                      src={cmdFlag.url}
                      alt={cmdFlag.countryName}
                      title={cmdFlag.countryName}
                      className="absolute -bottom-1 -right-1 w-5 h-3.5 rounded-[2px] object-cover border border-slate-950 shadow"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-extrabold text-white group-hover:text-amber-300 truncate">
                    {cmd.name}
                  </div>
                  <div
                    className={`text-[10px] font-mono-num truncate ${
                      isA ? 'text-sky-300' : 'text-rose-300'
                    }`}
                  >
                    {cmd.lifespan}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate" title={label}>
                    {cmd.title}
                  </div>
                  <div className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
                    {cmd.careerHighlight}
                  </div>
                  <div className="text-[10px] text-amber-400 font-bold flex items-center gap-1 mt-0.5">
                    <BookOpen className="w-2.5 h-2.5" />
                    <span>Xem tiểu sử & {cmd.campaignsAndDeeds.length} chiến công →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Commanders with no surviving human portrait: clickable text buttons opening full biography & military deeds (ZERO non-human images) */}
      {resolved.withoutPortrait.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {resolved.withPortrait.length > 0
              ? 'Chỉ huy khác (Không còn chân dung người xác thực — Nhấp vào tên để xem tiểu sử & chiến công):'
              : 'Chỉ huy tham chiến (Không còn chân dung người xác thực — Nhấp vào tên để xem tiểu sử & chiến công):'}
          </div>
          <div className="flex flex-wrap gap-2">
            {resolved.withoutPortrait.map(({ label, profile }) => {
              const cmdFlag = profile ? FLAG_REGISTRY[profile.flagCode] : undefined;
              if (profile) {
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => onSelectCommander(profile)}
                    title={`Nhấp để mở tiểu sử chi tiết & chiến công của ${profile.name}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-500/15 text-slate-100 hover:text-amber-200 border ${
                      isA
                        ? 'border-sky-500/35 hover:border-amber-400'
                        : 'border-rose-500/35 hover:border-amber-400'
                    } text-xs font-semibold transition cursor-pointer group`}
                  >
                    {cmdFlag && (
                      <img
                        src={cmdFlag.url}
                        alt={cmdFlag.countryName}
                        title={cmdFlag.countryName}
                        className="w-4 h-3 rounded-[2px] object-cover border border-white/25 shrink-0"
                      />
                    )}
                    <span>{profile.name}</span>
                    <BookOpen className="w-3 h-3 text-amber-400 opacity-85 group-hover:scale-110 transition shrink-0" />
                  </button>
                );
              }
              return (
                <span
                  key={label}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 border border-slate-700/80 text-xs font-medium"
                >
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderStatRowBox = (
    isA: boolean,
    label: string,
    labelColorClass: string,
    valueText: string
  ) => (
    <div
      className={`h-full min-w-0 rounded-2xl bg-[#101625] border p-2.5 sm:p-4 flex flex-col justify-between ${
        isA ? 'border-sky-500/25' : 'border-rose-500/25'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
          <span className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider ${labelColorClass}`}>
            {label}
          </span>
          <span
            className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
              isA ? 'bg-sky-500/15 text-sky-300' : 'bg-rose-500/15 text-rose-300'
            }`}
          >
            {isA ? 'Phe A' : 'Phe B'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium break-words">
          {valueText}
        </p>
      </div>
    </div>
  );

  return (
    <div
      ref={modalScrollRef}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md overflow-y-auto p-2 sm:p-6 cursor-pointer"
      title="Nhấp ra ngoài khung để đóng hồ sơ"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        title=""
        className="relative w-full max-w-6xl my-2 sm:my-6 rounded-2xl border border-amber-500/35 bg-[#0b0f19] shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden cursor-default"
      >
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#0f1523]/95 backdrop-blur-md border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold border ${scaleMeta.badgeClass}`}
            >
              {scaleMeta.label}
            </span>
            {era && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-amber-300 border border-slate-700">
                {era.shortName}
              </span>
            )}
            {war.status === 'ongoing-2026' && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-600/25 text-red-300 border border-red-500/50 animate-pulse">
                ● Đang tiếp diễn (12/2026)
              </span>
            )}
            {war.status === 'ceasefire-fragile' && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-600/25 text-amber-300 border border-amber-500/50">
                ● Ngừng bắn / Điểm nóng 2026
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {onNavigateWar && (
              <div className="no-print hidden sm:flex items-center gap-1 mr-0.5">
                <button
                  type="button"
                  onClick={() => onNavigateWar('prev')}
                  className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                  title="Cuộc chiến trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateWar('next')}
                  className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                  title="Cuộc chiến kế tiếp"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <AudioGuideButton
              compact
              text={`${war.name}. Thời gian: ${war.dateDisplay}. Chiến trường: ${war.region}. Các bên tham chiến: ${war.belligerents.sideA.name} đối đầu ${war.belligerents.sideB.name}. Tổng quân số huy động: ${war.stats.totalTroopsMobilized}. Thiệt hại nhân mạng: ${war.stats.totalDeathsEstimate}. Nguyên nhân: ${war.causes}. Kết cục: ${war.outcome}. Tác động lịch sử: ${war.historicalImpact}`}
            />
            <button
              type="button"
              onClick={() =>
                exportHistoricalCardPng({
                  filename: `chien-dich-${war.id}.png`,
                  eyebrow: `Hồ Sơ Chiến Sự • ${war.region}`,
                  title: war.name,
                  subtitle: `${war.dateDisplay} • ${war.belligerents.sideA.name} vs ${war.belligerents.sideB.name}`,
                  stats: [
                    { label: 'Quân số huy động', value: war.stats.totalTroopsMobilized },
                    { label: 'Thương vong ước tính', value: war.stats.totalDeathsEstimate },
                    { label: 'Thời lượng', value: war.durationDisplay },
                  ],
                  summary: `${war.outcome} ${war.historicalImpact}`,
                })
              }
              title="Lưu thẻ ảnh tóm tắt chiến dịch (.png)"
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1c1b18] hover:bg-amber-500/20 text-amber-300 border border-stone-700 text-xs font-semibold transition cursor-pointer"
            >
              <span>Thẻ PNG</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              title="In hoặc Lưu hồ sơ chiến dịch ra PDF"
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-sky-500/20 text-sky-300 border border-sky-500/35 text-xs font-semibold transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xuất PDF</span>
            </button>
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  type: 'war',
                  id: war.id,
                  title: war.name,
                  subtitle: `${war.dateDisplay} • ${war.region}`,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition text-xs font-semibold cursor-pointer ${
                savedWar
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800/90 hover:bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}
              title="Lưu chiến dịch vào Tủ hồ sơ cá nhân"
            >
              <Star className={`w-3.5 h-3.5 ${savedWar ? 'fill-slate-950' : ''}`} />
              {savedWar ? 'Đã lưu' : 'Lưu hồ sơ'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-700 transition text-xs font-semibold cursor-pointer"
            >
              <X className="w-4 h-4" />
              Đóng hồ sơ
            </button>
          </div>
        </div>

        {/* Main Body */}
        <div className="p-4 sm:p-7 space-y-7">
          {/* Title, Date & Top Flag Matchup Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono-num uppercase tracking-widest text-amber-400 mb-1">
                {war.dateDisplay} • {war.region}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {war.name}
              </h2>
              <p className="text-sm text-slate-400 italic mt-1">{war.englishName}</p>
            </div>

            {/* Quick Flag Matchup Pill */}
            {(sideAFlags.length > 0 || sideBFlags.length > 0) && (
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 self-start shrink-0">
                <div className="flex items-center gap-1.5">
                  {sideAFlags.map((fl) => (
                    <img
                      key={`top-a-${fl.code}`}
                      src={fl.url}
                      alt={fl.countryName}
                      title={`Phe A: ${fl.countryName}`}
                      onClick={() => openFlagLightbox(fl)}
                      className="w-8 h-5 rounded-[3px] object-cover border border-sky-400/50 shadow cursor-zoom-in hover:scale-110 transition"
                    />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-amber-400 px-1">
                  VS
                </span>
                <div className="flex items-center gap-1.5">
                  {sideBFlags.map((fl) => (
                    <img
                      key={`top-b-${fl.code}`}
                      src={fl.url}
                      alt={fl.countryName}
                      title={`Phe B: ${fl.countryName}`}
                      onClick={() => openFlagLightbox(fl)}
                      className="w-8 h-5 rounded-[3px] object-cover border border-rose-400/50 shadow cursor-zoom-in hover:scale-110 transition"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Historical Archival Photo Gallery for this War */}
          {warPhotos.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Tư Liệu Ảnh Bảo Tàng & Chiến Trường Minh Họa (Nhấp vào ảnh để phóng to)
                </h3>
                <span className="text-xs text-slate-400">
                  {warPhotos.length} tư liệu ảnh xác thực
                </span>
              </div>

              <div
                className={`grid gap-4 ${
                  warPhotos.length === 1
                    ? 'grid-cols-1'
                    : warPhotos.length === 2
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-3'
                }`}
              >
                {warPhotos.map((photo, idx) => (
                  <div
                    key={photo.url}
                    onClick={() => onOpenLightbox(warPhotos, idx)}
                    className="group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400/60 bg-[#101624] flex flex-col justify-between transition"
                  >
                    <div className="relative h-56 sm:h-64 bg-black overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/75 text-amber-300 border border-slate-700 opacity-90 group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                        {photo.title}
                      </div>
                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {photo.caption}
                      </p>
                      <div className="text-[11px] text-amber-400/90 font-medium">
                        Nguồn: {photo.source}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6 Quantitative Military KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div className="rounded-xl bg-[#121827] border border-rose-500/30 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 uppercase tracking-wider">
                <Skull className="w-4 h-4" />
                Tổng thương vong / Thiệt mạng
              </div>
              <div className="text-base sm:text-lg font-bold text-white mt-1.5 leading-snug">
                {war.stats.totalDeathsEstimate}
              </div>
            </div>

            <div className="rounded-xl bg-[#121827] border border-sky-500/30 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider">
                <Users className="w-4 h-4" />
                Tổng quân lực huy động
              </div>
              <div className="text-base sm:text-lg font-bold text-white mt-1.5 leading-snug">
                {war.stats.totalTroopsMobilized}
              </div>
            </div>

            <div className="rounded-xl bg-[#121827] border border-amber-500/30 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                Thời lượng chiến sự
              </div>
              <div className="text-base sm:text-lg font-bold text-white mt-1.5 leading-snug">
                {war.durationDisplay}
              </div>
            </div>

            <div className="rounded-xl bg-[#121827] border border-orange-500/25 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                Cường độ thương vong trung bình
              </div>
              <div className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                {war.stats.dailyDeathRateEstimate}
              </div>
            </div>

            <div className="rounded-xl bg-[#121827] border border-purple-500/25 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                Tổn thất dân thường & Xã hội
              </div>
              <div className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                {war.stats.civilianToll}
              </div>
            </div>

            <div className="rounded-xl bg-[#121827] border border-emerald-500/25 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                <Coins className="w-4 h-4" />
                Chi phí kinh tế, Bom đạn & Vật chất
              </div>
              <div className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                {war.stats.materialAndEconomicCost}
              </div>
            </div>
          </div>

          {/* Interactive Tactical Campaign Map + Multi-Phase Wargame Scenario Launcher */}
          <div ref={tacticalMapSectionRef} className="scroll-mt-4 space-y-3">
            {onOpenTacticalScenario &&
              TACTICAL_BATTLE_SCENARIOS.filter((s) => s.relatedWarId === war.id)
                .length > 0 && (
                <div className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-slate-900 border border-amber-400/45 p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-amber-100">
                    <strong className="text-amber-300">
                      🎬 Sa bàn tái hiện diễn tiến từng pha:{' '}
                    </strong>
                    Chiến dịch này có mô phỏng chuyển động quân sự theo từng giai đoạn trên sa bàn chuyên sâu!
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {TACTICAL_BATTLE_SCENARIOS.filter(
                      (s) => s.relatedWarId === war.id
                    ).map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenTacticalScenario(sc.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer shadow"
                      >
                        ▶ Mở Sa bàn: {sc.shortTitle} →
                      </button>
                    ))}
                  </div>
                </div>
              )}

            <TacticalWarMap
              war={war}
              selectedBattleIdx={selectedBattleIdx}
              focusTick={battleFocusTick}
              onSelectBattle={setSelectedBattleIdx}
            />
          </div>

          {/* Horizontally Aligned Row-by-Row Two-Sided Belligerents Comparison */}
          <div className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                <Swords className="w-5 h-5" />
                Đối Chiếu Ngang Hàng Hai Phe: Quốc Kỳ, Tướng Lĩnh & Lực Lượng
              </h3>
              <span className="text-xs text-slate-400">
                Các hạng mục của Phe A & Phe B được căn ngang từng hàng để đối chiếu trực tiếp
              </span>
            </div>

            {/* Row 1: Side Headers — Always Side-by-Side (2 Parallel Columns) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
              {renderHeaderBox(true, sideA, sideAResolved)}
              {renderHeaderBox(false, sideB, sideBResolved)}
            </div>

            {/* Row 2: Flags with Country/Empire Name */}
            {(sideAFlags.length > 0 || sideBFlags.length > 0) && (
              <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
                {renderFlagsBox(true, sideAFlags)}
                {renderFlagsBox(false, sideBFlags)}
              </div>
            )}

            {/* Row 3: Commanders & Marshals (Clickable Biography & Deeds for 100% Commanders) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
              {renderCommandersBox(true, sideAResolved)}
              {renderCommandersBox(false, sideBResolved)}
            </div>

            {/* Row 4: Troop Strength & Equipment Deployed */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
              {renderStatRowBox(
                true,
                'Quân số & Trang bị triển khai',
                'text-sky-400',
                sideA.troopStrength
              )}
              {renderStatRowBox(
                false,
                'Quân số & Trang bị triển khai',
                'text-rose-400',
                sideB.troopStrength
              )}
            </div>

            {/* Row 5: Human Casualties */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
              {renderStatRowBox(
                true,
                'Thương vong nhân lực',
                'text-rose-400',
                sideA.casualties
              )}
              {renderStatRowBox(
                false,
                'Thương vong nhân lực',
                'text-rose-400',
                sideB.casualties
              )}
            </div>

            {/* Row 6: Equipment & Territorial Losses */}
            {hasEquipmentRow && (
              <div className="grid grid-cols-2 gap-2 sm:gap-4 items-stretch">
                {renderStatRowBox(
                  true,
                  'Tổn thất khí tài / Lãnh thổ',
                  'text-amber-400',
                  sideA.equipmentLosses ||
                    'Không có thống kê tổn thất khí tài tách biệt'
                )}
                {renderStatRowBox(
                  false,
                  'Tổn thất khí tài / Lãnh thổ',
                  'text-amber-400',
                  sideB.equipmentLosses ||
                    'Không có thống kê tổn thất khí tài tách biệt'
                )}
              </div>
            )}
          </div>

          {/* Causes & Weapons/Tactics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#111726] border border-slate-800 p-5">
              <h3 className="text-base font-bold text-amber-300 mb-2.5 flex items-center gap-2">
                <Flame className="w-4 h-4" />
                Nguyên Nhân Bùng Nổ Chiến Tranh
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">{war.causes}</p>
            </div>

            <div className="rounded-2xl bg-[#111726] border border-slate-800 p-5">
              <h3 className="text-base font-bold text-cyan-300 mb-2.5 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Vũ Khí, Công Nghệ Quân Sự & Chiến Thuật Đột Phá
              </h3>
              <ul className="space-y-2 text-sm text-slate-200">
                {war.weaponsAndTactics.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Course of War Phases */}
          <div className="rounded-2xl bg-[#111726] border border-slate-800 p-5">
            <h3 className="text-lg font-bold text-amber-300 mb-4">
              Diễn Biến Chiến Lược Qua Các Giai Đoạn
            </h3>
            <div className="space-y-4">
              {war.phases.map((phase, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-amber-500/40 pb-2 last:pb-0"
                >
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="text-base font-bold text-white">{phase.phaseTitle}</h4>
                    <span className="text-xs font-mono-num px-2 py-0.5 rounded bg-slate-800 text-amber-300">
                      {phase.period}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Battles Cards */}
          <div>
            <h3 className="text-lg font-bold text-rose-300 mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Hồ Sơ Các Trận Đánh Then Chốt (Nhấp định vị bản đồ & xem tướng chỉ huy trận đánh)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {war.keyBattles.map((battle, idx) => {
                const battleText = `${battle.name} ${battle.combatants} ${battle.summary}`.toLowerCase();
                const battleCommanders = HISTORICAL_COMMANDERS.filter(
                  (c) =>
                    c.relatedWarIds.includes(war.id) &&
                    c.matchKeywords.some((kw) =>
                      battleText.includes(kw.toLowerCase())
                    )
                );

                return (
                  <div
                    key={battle.name}
                    id={`war-battle-card-${idx}`}
                    onClick={() => handleJumpToBattleOnMap(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleJumpToBattleOnMap(idx);
                      }
                    }}
                    className={`text-left rounded-xl p-4 border transition cursor-pointer group ${
                      selectedBattleIdx === idx
                        ? 'bg-amber-500/20 border-amber-300 ring-2 ring-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.3)]'
                        : 'bg-[#111726] border-slate-800 hover:border-rose-500/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400">
                        <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[11px]">
                          {idx + 1}
                        </span>
                        {battle.date}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[11px]">
                        <span className="font-mono-num text-slate-400">
                          {battle.lat.toFixed(2)}°,{' '}
                          {((((battle.lng + 180) % 360) + 360) % 360 - 180).toFixed(2)}°
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/35 text-rose-300 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-amber-400 font-bold transition">
                          Xem trên map ↑
                        </span>
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-white mb-1.5">
                      {battle.name}
                    </h4>
                    <div className="text-xs text-sky-300 mb-1">
                      <strong>Lực lượng:</strong> {battle.combatants}
                    </div>
                    <div className="text-xs text-rose-300 mb-2">
                      <strong>Thống kê tổn thất:</strong> {battle.casualties}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {battle.summary}
                    </p>

                    {battleCommanders.length > 0 && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 pt-2.5 border-t border-slate-800/90 space-y-1.5 cursor-default"
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          Tướng chỉ huy trực tiếp trong trận (Nhấp xem tiểu sử & chiến công):
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {battleCommanders.map((cmd) => (
                            <button
                              key={cmd.id}
                              type="button"
                              onClick={() => onSelectCommander(cmd)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 text-amber-200 border border-amber-500/35 hover:border-amber-400 text-[11px] font-semibold transition cursor-pointer"
                            >
                              {cmd.portraitUrl && (
                                <img
                                  src={cmd.portraitUrl}
                                  alt={cmd.name}
                                  className="w-4 h-4 rounded-full object-cover object-top"
                                />
                              )}
                              <span>{cmd.name}</span>
                              <BookOpen className="w-2.5 h-2.5 text-amber-400" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Outcome & Geopolitical Impact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-5">
              <h3 className="text-base font-bold text-emerald-300 mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Kết Cục Quân Sự & Hiệp Ước
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">{war.outcome}</p>
            </div>

            <div className="rounded-2xl bg-amber-950/20 border border-amber-500/30 p-5">
              <h3 className="text-base font-bold text-amber-300 mb-2 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Hệ Quả Địa Chính Trị & Lịch Sử Nhân Loại
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {war.historicalImpact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  CURATED_HISTORICAL_JOURNEYS,
  CuratedJourneyRecord,
} from '../data/curatedJourneys';
import { ALL_WARS } from '../data/wars';
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';
import { formatTextForVietnameseSpeech } from '../utils/vietnameseSpeech';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Compass,
  ExternalLink,
  Globe,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Swords,
  BookMarked,
} from 'lucide-react';

interface HistoricalJourneysViewProps {
  initialJourneyId?: string | null;
  onJourneyChange?: (journeyId: string) => void;
  onSelectCountryId: (countryIso: string) => void;
  onSelectWar: (war: WarRecord) => void;
  onNavigatePath: (path: string) => void;
}

const PROGRESS_STORAGE_KEY = 'chronos_strategos_journeys_progress_v1';

function readCompletedStops(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompletedStops(set: Set<string>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // ignore storage errors
  }
}

export const HistoricalJourneysView: React.FC<HistoricalJourneysViewProps> = ({
  initialJourneyId = null,
  onJourneyChange,
  onSelectCountryId,
  onSelectWar,
  onNavigatePath,
}) => {
  const [selectedJourneyId, setSelectedJourneyId] = useState<string>(
    initialJourneyId || CURATED_HISTORICAL_JOURNEYS[0].id
  );
  const [activeStopIdx, setActiveStopIdx] = useState<number>(0);
  const [completedSet, setCompletedSet] = useState<Set<string>>(() =>
    readCompletedStops()
  );

  useEffect(() => {
    if (
      initialJourneyId &&
      CURATED_HISTORICAL_JOURNEYS.some((j) => j.id === initialJourneyId)
    ) {
      setSelectedJourneyId(initialJourneyId);
      setActiveStopIdx(0);
    }
  }, [initialJourneyId]);

  const activeJourney: CuratedJourneyRecord = useMemo(
    () =>
      CURATED_HISTORICAL_JOURNEYS.find((j) => j.id === selectedJourneyId) ||
      CURATED_HISTORICAL_JOURNEYS[0],
    [selectedJourneyId]
  );

  const activeStop =
    activeJourney.stops[activeStopIdx] || activeJourney.stops[0];

  // Auto-play Museum Guided Tour with Vietnamese Narration
  const [isAutoTourPlaying, setIsAutoTourPlaying] = useState(false);

  useEffect(() => {
    if (!isAutoTourPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    let cancelled = false;
    const script = `Chặng ${activeStop.chapterOrder}: ${activeStop.title}. Thời kỳ ${activeStop.periodDisplay}. ${activeStop.narrative} Đúc kết lịch sử: ${activeStop.keyTakeaway}`;
    const chunks = formatTextForVietnameseSpeech(script);

    const advanceNext = () => {
      if (cancelled) return;
      if (activeStopIdx < activeJourney.stops.length - 1) {
        setActiveStopIdx((idx) => idx + 1);
      } else {
        setIsAutoTourPlaying(false);
      }
    };

    if (typeof window !== 'undefined' && 'speechSynthesis' in window && chunks.length > 0) {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const viVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('vi')) || null;

      let idx = 0;
      const speakNextChunk = () => {
        if (cancelled) return;
        if (idx >= chunks.length) {
          window.setTimeout(advanceNext, 1200);
          return;
        }
        const utter = new SpeechSynthesisUtterance(chunks[idx++]);
        utter.lang = 'vi-VN';
        utter.rate = 1.0;
        if (viVoice) utter.voice = viVoice;
        utter.onend = speakNextChunk;
        utter.onerror = () => setIsAutoTourPlaying(false);
        window.speechSynthesis.speak(utter);
      };
      speakNextChunk();
    } else {
      const timer = window.setTimeout(advanceNext, 7000);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    return () => {
      cancelled = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isAutoTourPlaying, activeStop, activeStopIdx, activeJourney.stops.length]);

  const totalStopsAll = useMemo(
    () =>
      CURATED_HISTORICAL_JOURNEYS.reduce((s, j) => s + j.stops.length, 0),
    []
  );

  const totalCompletedAll = useMemo(() => {
    let n = 0;
    for (const j of CURATED_HISTORICAL_JOURNEYS) {
      for (const st of j.stops) {
        if (completedSet.has(st.id)) n++;
      }
    }
    return n;
  }, [completedSet]);

  const activeJourneyCompleted = useMemo(
    () =>
      activeJourney.stops.filter((st) => completedSet.has(st.id)).length,
    [activeJourney, completedSet]
  );

  const toggleStopComplete = (stopId: string) => {
    setCompletedSet((prev) => {
      const next = new Set(prev);
      if (next.has(stopId)) next.delete(stopId);
      else next.add(stopId);
      saveCompletedStops(next);
      return next;
    });
  };

  const markCurrentAndAdvance = () => {
    setCompletedSet((prev) => {
      const next = new Set(prev);
      next.add(activeStop.id);
      saveCompletedStops(next);
      return next;
    });
    if (activeStopIdx < activeJourney.stops.length - 1) {
      setActiveStopIdx(activeStopIdx + 1);
    }
  };

  const resetAllProgress = () => {
    const empty = new Set<string>();
    setCompletedSet(empty);
    saveCompletedStops(empty);
  };

  const linkedWar = useMemo(
    () =>
      activeStop?.linkedWarId
        ? ALL_WARS.find((w) => w.id === activeStop.linkedWarId) || null
        : null,
    [activeStop]
  );

  return (
    <div className="space-y-6">
      {/* Hero & Global Progress Banner */}
      <div className="rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#1f172b] via-[#101625] to-[#090d16] p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Lộ Trình Khám Phá Có Dẫn Dắt • Học Lịch Sử Qua Chuỗi Nhân Quả</span>
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-white leading-tight">
              Hành Trình Lịch Sử Theo Chủ Đề (6 Lộ Trình Chuyên Đề)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Thay vì đọc rời rạc từng sự kiện, hãy theo chân các lộ trình chuyên đề được biên soạn theo mạch nhân quả
              từ chặng đầu đến chặng cuối — tích hợp đánh dấu tiến độ học tập, thuyết minh giọng đọc tiếng Việt và liên kết
              mở thẳng vào <strong className="text-amber-300">Sổ tay Ghi chú Nghiên cứu (/tu-ho-so)</strong>.
            </p>
          </div>

          {/* Overall Progress Card */}
          <div className="lg:col-span-4 rounded-2xl bg-slate-950/90 border border-amber-500/35 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold text-amber-300 flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                Tiến độ khám phá của bạn
              </span>
              <span className="font-mono-num font-extrabold text-white">
                {totalCompletedAll} / {totalStopsAll} chặng
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                style={{
                  width: `${Math.round(
                    (totalCompletedAll / Math.max(1, totalStopsAll)) * 100
                  )}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePath('/tu-ho-so')}
                className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-[11px] font-extrabold transition cursor-pointer inline-flex items-center gap-1"
              >
                <BookMarked className="w-3.5 h-3.5" />
                Mở Sổ tay Ghi chú
              </button>
              {totalCompletedAll > 0 && (
                <button
                  type="button"
                  onClick={resetAllProgress}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-800 text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Đặt lại tiến độ
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 6 Journey Selector Cards (Symmetrical 3 × 2 Grid) */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {CURATED_HISTORICAL_JOURNEYS.map((j) => {
            const isSelected = j.id === activeJourney.id;
            const doneCount = j.stops.filter((st) =>
              completedSet.has(st.id)
            ).length;
            const pct = Math.round((doneCount / j.stops.length) * 100);

            return (
              <button
                key={j.id}
                type="button"
                onClick={() => {
                  setSelectedJourneyId(j.id);
                  setActiveStopIdx(0);
                  onJourneyChange?.(j.id);
                }}
                className={`text-left rounded-2xl p-4 border transition cursor-pointer flex flex-col justify-between gap-2.5 min-w-0 ${
                  isSelected
                    ? 'bg-gradient-to-br from-amber-500/25 via-slate-900 to-slate-950 border-amber-400 ring-2 ring-amber-400/40 shadow-lg'
                    : 'bg-slate-900/85 hover:bg-slate-900 border-slate-800 hover:border-amber-500/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10.5px]">
                    <span
                      className="px-2 py-0.5 rounded-full font-extrabold text-slate-950 truncate"
                      style={{ backgroundColor: j.accentHex }}
                    >
                      {j.themeBadge}
                    </span>
                    <span className="font-mono-num text-slate-300 inline-flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3 text-amber-400" />~{j.estimatedMinutes} phút
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-white leading-snug pt-0.5">
                    {j.title}
                  </div>
                  <p className="text-[11.5px] text-slate-400 line-clamp-2 leading-relaxed">
                    {j.subtitle}
                  </p>
                </div>

                <div className="space-y-1 pt-1 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-[10.5px] font-mono-num">
                    <span className="text-amber-300 font-bold">
                      {j.stops.length} chặng lịch sử
                    </span>
                    <span className="text-emerald-300 font-bold">
                      Hoàn thành: {doneCount}/{j.stops.length} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Journey Interactive Reader: Left Chapter Rail + Right Guided Dossier */}
      <div id="active-dossier-workspace" className="scroll-mt-4 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 4 Cols: Chapter Rail */}
        <div className="xl:col-span-4 rounded-3xl border border-slate-800 bg-[#0c111e] p-4 sm:p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Lộ Trình {activeJourney.stops.length} Chặng
            </div>
            <span className="text-xs font-mono-num font-bold text-emerald-300">
              {activeJourneyCompleted}/{activeJourney.stops.length} đã đọc
            </span>
          </div>

          <div className="space-y-2">
            {activeJourney.stops.map((st, idx) => {
              const isCurrent = idx === activeStopIdx;
              const isDone = completedSet.has(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStopIdx(idx)}
                  className={`w-full text-left rounded-xl p-3 border transition cursor-pointer flex items-start gap-2.5 ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-extrabold shadow'
                      : isDone
                      ? 'bg-emerald-950/25 border-emerald-500/40 text-slate-100 hover:border-emerald-400'
                      : 'bg-slate-950/85 border-slate-800 text-slate-200 hover:border-amber-400/50'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          isCurrent ? 'text-slate-950' : 'text-emerald-400'
                        }`}
                      />
                    ) : (
                      <Circle
                        className={`w-4 h-4 ${
                          isCurrent ? 'text-slate-950' : 'text-slate-500'
                        }`}
                      />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[10px] font-mono-num font-bold ${
                        isCurrent ? 'text-slate-900' : 'text-amber-300'
                      }`}
                    >
                      CHẶNG {st.chapterOrder} • {st.periodDisplay}
                    </div>
                    <div className="text-xs font-extrabold leading-snug break-words mt-0.5">
                      {st.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 8 Cols: Active Chapter Story & Interactive Deep Links */}
        <div className="xl:col-span-8 rounded-3xl border border-amber-500/40 bg-gradient-to-br from-[#131a2d] to-[#0a0f1a] p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold text-slate-950 font-mono-num"
                style={{ backgroundColor: activeJourney.accentHex }}
              >
                Chặng {activeStop.chapterOrder} / {activeJourney.stops.length}
              </span>
              <span className="text-xs font-mono-num font-bold text-amber-300">
                📅 {activeStop.periodDisplay}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoTourPlaying((p) => !p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  isAutoTourPlaying
                    ? 'bg-amber-500 text-stone-950 border-amber-400'
                    : 'bg-[#1c1b18] hover:bg-amber-500/15 text-amber-300 border-stone-700'
                }`}
                title="Chế độ Hướng dẫn viên Bảo tàng: Tự động thuyết minh tiếng Việt và chuyển chặng kế tiếp"
              >
                {isAutoTourPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Dừng Tour thuyết minh</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Tour tự động (Thuyết minh)</span>
                  </>
                )}
              </button>
              <AudioGuideButton
                compact
                text={`Chặng ${activeStop.chapterOrder}: ${activeStop.title}. Thời kỳ: ${activeStop.periodDisplay}. ${activeStop.narrative} Đúc kết lịch sử: ${activeStop.keyTakeaway}`}
              />
              <button
                type="button"
                onClick={() => toggleStopComplete(activeStop.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  completedSet.has(activeStop.id)
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 hover:bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {completedSet.has(activeStop.id)
                  ? 'Đã hoàn thành chặng này'
                  : 'Đánh dấu hoàn thành'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
              {activeStop.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeStop.narrative}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-950/30 border border-amber-500/40 p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Đúc Kết Nhân Quả & Bài Học Lịch Sử Của Chặng Này
            </div>
            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed font-medium">
              {activeStop.keyTakeaway}
            </p>
          </div>

          {/* Direct Deep-Dive Dossier Links */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {activeStop.linkedCountryIso && (
              <button
                type="button"
                onClick={() => onSelectCountryId(activeStop.linkedCountryIso!)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                Mở Biên niên sử {activeStop.linkedCountryIso} →
              </button>
            )}
            {linkedWar && (
              <button
                type="button"
                onClick={() => onSelectWar(linkedWar)}
                className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <Swords className="w-3.5 h-3.5" />
                Mở Bản đồ Chiến sự: {linkedWar.name} →
              </button>
            )}
            {activeStop.linkedModulePath && (
              <button
                type="button"
                onClick={() => onNavigatePath(activeStop.linkedModulePath!)}
                className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-500/40 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {activeStop.linkedModuleLabel || 'Mở chuyên mục liên quan'} →
              </button>
            )}
          </div>

          {/* Bottom Stepper Navigation */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeStopIdx === 0}
              onClick={() => setActiveStopIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              Chặng trước
            </button>

            <button
              type="button"
              onClick={markCurrentAndAdvance}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1.5 shadow-lg"
            >
              <span>
                {activeStopIdx < activeJourney.stops.length - 1
                  ? 'Hoàn thành & Sang chặng tiếp theo'
                  : 'Hoàn thành trọn vẹn Hành trình này!'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

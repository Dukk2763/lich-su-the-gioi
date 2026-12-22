import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  GraduationCap,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { WORLD_WONDERS } from '../data/worldWonders';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import type { WarRecord } from '../types/history';
import type { CommanderProfile } from '../data/commanders';
import {
  getCachedCommanders,
  getCachedWars,
  loadAllWars,
  loadCommanders,
  useIdleDataset,
} from '../utils/lazyData';

type FlashcardTopic = 'all' | 'vietnam' | 'wars' | 'commanders' | 'wonders' | 'achievements';

interface FlashcardItem {
  id: string;
  topic: Exclude<FlashcardTopic, 'all'>;
  categoryLabel: string;
  frontPrompt: string;
  frontHint: string;
  backAnswer: string;
  backDetail: string;
}

const MASTERY_STORAGE_KEY = 'chronos_flashcards_mastered_v1';
const STREAK_STORAGE_KEY = 'chronos_flashcards_streak_v1';

const EMPTY_WARS: WarRecord[] = [];
const EMPTY_COMMANDERS: CommanderProfile[] = [];

function readMastered(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MASTERY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const HistoricalFlashcardsView: React.FC = () => {
  const wars = useIdleDataset(getCachedWars, loadAllWars, EMPTY_WARS);
  const commanders = useIdleDataset(
    getCachedCommanders,
    loadCommanders,
    EMPTY_COMMANDERS
  );

  const [topic, setTopic] = useState<FlashcardTopic>('all');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => readMastered());
  const [streak, setStreak] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return Number(window.localStorage.getItem(STREAK_STORAGE_KEY) || 0);
  });

  const deck = useMemo<FlashcardItem[]>(() => {
    const items: FlashcardItem[] = [];

    for (const w of wars) {
      const isVn = /việt|bạch đằng|điện biên|tây sơn|lam sơn|đại việt/i.test(
        `${w.name} ${w.region}`
      );
      items.push({
        id: `war:${w.id}`,
        topic: isVn ? 'vietnam' : 'wars',
        categoryLabel: isVn ? 'Lịch sử Việt Nam' : 'Chiến dịch Quân sự',
        frontPrompt: w.name,
        frontHint: `${w.region} • Phe A vs Phe B`,
        backAnswer: `${w.dateDisplay} — ${w.outcome}`,
        backDetail: w.historicalImpact,
      });
    }

    for (const c of commanders.slice(0, 120)) {
      const isVn = /việt|đại việt|tây sơn|nhà trần|nhà lý|nhà lê/i.test(
        `${c.allegiance} ${c.name}`
      );
      items.push({
        id: `cmd:${c.id}`,
        topic: isVn ? 'vietnam' : 'commanders',
        categoryLabel: isVn ? 'Danh tướng Việt Nam' : 'Danh tướng Thế giới',
        frontPrompt: `${c.name} (${c.lifespan})`,
        frontHint: `${c.title} • ${c.allegiance}`,
        backAnswer: c.tacticalSignature,
        backDetail: c.careerHighlight,
      });
    }

    for (const wd of WORLD_WONDERS) {
      items.push({
        id: `wonder:${wd.id}`,
        topic: 'wonders',
        categoryLabel: 'Kỳ quan Thế giới',
        frontPrompt: wd.name,
        frontHint: `${wd.locationDisplay} • ${wd.builderOrOrigin}`,
        backAnswer: `Xây dựng / Niên đại: ${wd.dateBuiltOrAge}`,
        backDetail: wd.summary,
      });
    }

    for (const ach of HUMAN_ACHIEVEMENTS) {
      items.push({
        id: `ach:${ach.id}`,
        topic: 'achievements',
        categoryLabel: 'Thành tựu Nhân loại',
        frontPrompt: ach.title,
        frontHint: `${ach.civilizationOrOrigin} • ${ach.subtitle}`,
        backAnswer: `${ach.dateDisplay} — ${ach.pioneers.join(', ')}`,
        backDetail: ach.historicalImpact,
      });
    }

    const filtered =
      topic === 'all' ? items : items.filter((i) => i.topic === topic);

    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    let s = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [wars, commanders, topic, shuffleSeed]);

  const currentCard = deck[cardIdx % Math.max(1, deck.length)] || null;
  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

  const markMastered = (known: boolean) => {
    if (!currentCard) return;
    setMasteredIds((prev) => {
      const next = known
        ? Array.from(new Set([...prev, currentCard.id]))
        : prev.filter((id) => id !== currentCard.id);
      try {
        window.localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    const nextStreak = known ? streak + 1 : 0;
    setStreak(nextStreak);
    try {
      window.localStorage.setItem(STREAK_STORAGE_KEY, String(nextStreak));
    } catch {
      // ignore
    }
    setFlipped(false);
    setCardIdx((i) => (i + 1) % Math.max(1, deck.length));
  };

  const TOPICS: { id: FlashcardTopic; label: string }[] = [
    { id: 'all', label: 'Tất cả chuyên đề' },
    { id: 'vietnam', label: 'Lịch sử Việt Nam' },
    { id: 'wars', label: 'Chiến dịch Quân sự' },
    { id: 'commanders', label: 'Danh tướng' },
    { id: 'wonders', label: 'Kỳ quan Thế giới' },
    { id: 'achievements', label: 'Thành tựu Nhân loại' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-stone-800 bg-[#151412] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Chế độ Học & Ôn thi Lịch sử</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100">
              Flashcards Lật Thẻ Ôn Tập Theo Chuyên Đề
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs">
            <div className="px-3 py-1.5 rounded-lg bg-[#11100f] border border-stone-800 inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-stone-400">Chuỗi đúng:</span>
              <strong className="font-mono-num text-amber-300">{streak}</strong>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-[#11100f] border border-stone-800 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-stone-400">Đã thuộc:</span>
              <strong className="font-mono-num text-emerald-300">
                {masteredIds.length}
              </strong>
            </div>
          </div>
        </div>

        {/* Topic Filter + Shuffle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800/80">
          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTopic(t.id);
                  setCardIdx(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  topic === t.id
                    ? 'bg-amber-500/15 text-amber-200 border-amber-500/45'
                    : 'bg-[#1b1a17] text-stone-400 border-stone-800 hover:text-stone-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCardIdx(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1b1a17] hover:bg-[#25231e] border border-stone-800 text-xs font-semibold text-stone-300 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            Trộn thẻ
          </button>
        </div>
      </div>

      {/* Interactive Flip Card */}
      {!currentCard ? (
        <div className="max-w-2xl mx-auto rounded-xl border border-stone-800 bg-[#151412] p-10 text-center text-sm text-stone-400">
          Đang chuẩn bị bộ thẻ ôn tập...
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-stone-400 px-1">
            <span>
              Thẻ <strong className="font-mono-num text-stone-100">{(cardIdx % deck.length) + 1}</strong> / {deck.length}
            </span>
            <span>Nhấp vào thẻ để lật xem đáp án</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full text-left rounded-xl border border-stone-700 hover:border-amber-500/50 bg-[#151412] p-6 sm:p-8 min-h-[270px] flex flex-col justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                {currentCard.categoryLabel} • {flipped ? 'Mặt sau (Đáp án)' : 'Mặt trước (Gợi nhớ)'}
              </span>
              {isMastered && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đã thuộc
                </span>
              )}
            </div>

            {!flipped ? (
              <div className="my-6 space-y-2 text-center">
                <div className="font-serif-display text-2xl sm:text-3xl font-bold text-stone-100 leading-snug">
                  {currentCard.frontPrompt}
                </div>
                <div className="text-sm text-stone-400">
                  {currentCard.frontHint}
                </div>
              </div>
            ) : (
              <div className="my-5 space-y-3">
                <div className="text-base sm:text-lg font-bold text-amber-300 leading-snug">
                  {currentCard.backAnswer}
                </div>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {currentCard.backDetail}
                </p>
              </div>
            )}

            <div className="text-center text-[11px] text-stone-500 pt-3 border-t border-stone-800/80">
              {flipped ? 'Nhấn để quay lại mặt trước' : 'Nhấn để lật xem niên đại & ý nghĩa lịch sử'}
            </div>
          </button>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + deck.length) % deck.length);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191815] hover:bg-[#23211c] border border-stone-800 text-xs font-semibold text-stone-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Thẻ trước
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => markMastered(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191815] hover:bg-rose-950/50 border border-stone-700 hover:border-rose-500/50 text-xs font-semibold text-stone-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
                Ôn lại sau
              </button>
              <button
                type="button"
                onClick={() => markMastered(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Đã thuộc (+1)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % deck.length);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#191815] hover:bg-[#23211c] border border-stone-800 text-xs font-semibold text-stone-200 cursor-pointer"
            >
              Thẻ sau <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

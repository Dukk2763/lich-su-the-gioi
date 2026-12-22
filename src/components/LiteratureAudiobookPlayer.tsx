import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  formatTextForVietnameseSpeech,
  getNaturalPauseMs,
  pickBestVietnameseVoice,
} from '../utils/vietnameseSpeech';
import {
  Headphones,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Square,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';

export interface LiteratureAudiobookPlayerProps {
  workKey: string;
  chapterNo: number;
  totalChapters: number;
  chapterTitle: string;
  language: string;
  paragraphs: string[];
  vietnameseGuideParagraphs?: string[];
  autoStartSignal: number;
  requestedJumpParagraph: { idx: number; token: number } | null;
  autoScroll: boolean;
  onToggleAutoScroll: () => void;
  onActiveParagraphChange: (idx: number | null) => void;
  onRequestNextChapter: () => void;
  onSwitchToGuideMode?: () => void;
}

type AudioEngineMode = 'cloud-mp3' | 'browser-tts';
type SleepTimerOption = 'off' | '15' | '30' | '60' | 'chapter';

const AUDIO_POS_STORAGE_KEY = 'chronos_literature_audio_pos_v1';
const SPEED_OPTIONS = [0.75, 1.0, 1.15, 1.25, 1.5, 1.75, 2.0];

function loadSavedParagraphPos(workKey: string, chapterNo: number): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(AUDIO_POS_STORAGE_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw);
    const entry = map?.[`${workKey}::${chapterNo}`];
    return typeof entry === 'number' && entry >= 0 ? entry : 0;
  } catch {
    return 0;
  }
}

function saveParagraphPos(workKey: string, chapterNo: number, pIdx: number) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(AUDIO_POS_STORAGE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[`${workKey}::${chapterNo}`] = pIdx;
    window.localStorage.setItem(AUDIO_POS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota
  }
}

/**
 * Split a single paragraph into <= 185-char natural spoken sentence chunks
 */
function splitParagraphIntoSpeechChunks(text: string, lang: string): string[] {
  const trimmed = String(text || '').trim();
  if (!trimmed) return [];

  if (lang === 'vi') {
    const clauses = formatTextForVietnameseSpeech(trimmed);
    const packed: string[] = [];
    let buf = '';
    for (const cl of clauses) {
      if (!cl) continue;
      if (cl.length > 185) {
        if (buf) {
          packed.push(buf);
          buf = '';
        }
        const words = cl.split(/\s+/);
        let sub = '';
        for (const w of words) {
          if (sub && sub.length + 1 + w.length > 180) {
            packed.push(sub);
            sub = w;
          } else {
            sub = sub ? `${sub} ${w}` : w;
          }
        }
        if (sub) packed.push(sub);
      } else if (buf && buf.length + 1 + cl.length <= 180) {
        const sep = /[,.;:!?…]$/.test(buf) ? ' ' : ', ';
        buf = `${buf}${sep}${cl}`;
      } else {
        if (buf) packed.push(buf);
        buf = cl;
      }
    }
    if (buf) packed.push(buf);
    return packed;
  }

  // Non-Vietnamese ('en' | 'zh' | 'fr') sentence splitter
  const clean = trimmed.replace(/\s+/g, ' ');
  const parts = clean
    .split(/(?<=[.!?。！？；;])\s*/)
    .map((x) => x.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let buf = '';
  const maxLen = lang === 'zh' ? 95 : 185;

  for (const pt of parts) {
    if (pt.length > maxLen) {
      if (buf) {
        chunks.push(buf);
        buf = '';
      }
      if (lang === 'zh') {
        for (let i = 0; i < pt.length; i += maxLen) {
          chunks.push(pt.slice(i, i + maxLen));
        }
      } else {
        const words = pt.split(/\s+/);
        let sub = '';
        for (const w of words) {
          if (sub && sub.length + 1 + w.length > maxLen) {
            chunks.push(sub);
            sub = w;
          } else {
            sub = sub ? `${sub} ${w}` : w;
          }
        }
        if (sub) chunks.push(sub);
      }
    } else if (buf && buf.length + 1 + pt.length <= maxLen) {
      buf = `${buf} ${pt}`;
    } else {
      if (buf) chunks.push(buf);
      buf = pt;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

export const LiteratureAudiobookPlayer: React.FC<LiteratureAudiobookPlayerProps> = ({
  workKey,
  chapterNo,
  totalChapters,
  chapterTitle,
  language,
  paragraphs,
  vietnameseGuideParagraphs,
  autoStartSignal,
  requestedJumpParagraph,
  autoScroll,
  onToggleAutoScroll,
  onActiveParagraphChange,
  onRequestNextChapter,
  onSwitchToGuideMode,
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');
  const [narrateVietnameseGuide, setNarrateVietnameseGuide] = useState(false);
  const [engine, setEngine] = useState<AudioEngineMode>('cloud-mp3');
  const [speed, setSpeed] = useState<number>(1.0);
  const [volume, setVolume] = useState<number>(1.0);
  const [muted, setMuted] = useState<boolean>(false);
  const [autoNextChapter, setAutoNextChapter] = useState<boolean>(true);
  const [sleepOption, setSleepOption] = useState<SleepTimerOption>('off');
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [currentParaIdx, setCurrentParaIdx] = useState<number>(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [showMobileControls, setShowMobileControls] = useState<boolean>(false);

  const sessionRef = useRef<number>(0);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const inflightFetchRef = useRef<Map<string, Promise<string>>>(new Map());
  const speedRef = useRef<number>(speed);
  const volumeRef = useRef<number>(volume);
  const mutedRef = useRef<boolean>(muted);
  const autoNextRef = useRef<boolean>(autoNextChapter);
  const sleepOptionRef = useRef<SleepTimerOption>(sleepOption);
  const pendingAutoAdvancePlayRef = useRef<boolean>(false);
  const lastHandledAutoSignalRef = useRef<number>(0);
  const lastHandledJumpTokenRef = useRef<number>(0);

  speedRef.current = speed;
  volumeRef.current = volume;
  mutedRef.current = muted;
  autoNextRef.current = autoNextChapter;
  sleepOptionRef.current = sleepOption;

  const effectiveLang = narrateVietnameseGuide ? 'vi' : language || 'vi';
  const activeParagraphs = useMemo(() => {
    if (
      narrateVietnameseGuide &&
      vietnameseGuideParagraphs &&
      vietnameseGuideParagraphs.length > 0
    ) {
      return vietnameseGuideParagraphs;
    }
    return paragraphs;
  }, [narrateVietnameseGuide, vietnameseGuideParagraphs, paragraphs]);

  // Pre-include chapter title in paragraph 0's spoken stream
  const getParagraphSpokenText = useCallback(
    (idx: number): string => {
      const body = activeParagraphs[idx] || '';
      if (idx === 0 && chapterTitle && !narrateVietnameseGuide) {
        return `${chapterTitle}. ${body}`;
      }
      return body;
    },
    [activeParagraphs, chapterTitle, narrateVietnameseGuide]
  );

  // Load browser voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const updateVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, []);

  const matchingVoices = useMemo(() => {
    const prefix = effectiveLang.toLowerCase().slice(0, 2);
    const matched = voices.filter((v) =>
      v.lang.toLowerCase().startsWith(prefix)
    );
    return matched.length > 0 ? matched : voices;
  }, [voices, effectiveLang]);

  // Live speed & volume update on HTMLAudioElement
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.playbackRate = speed;
      audioElRef.current.volume = muted ? 0 : volume;
    }
  }, [speed, volume, muted]);

  const stopAllAudio = useCallback(
    (clearHighlight = true) => {
      sessionRef.current += 1;
      if (audioElRef.current) {
        audioElRef.current.onended = null;
        audioElRef.current.onerror = null;
        audioElRef.current.pause();
        audioElRef.current.removeAttribute('src');
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setStatus('idle');
      if (clearHighlight) {
        onActiveParagraphChange(null);
      }
    },
    [onActiveParagraphChange]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      sessionRef.current += 1;
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      for (const url of blobCacheRef.current.values()) {
        URL.revokeObjectURL(url);
      }
      blobCacheRef.current.clear();
    };
  }, []);

  // Sleep Timer countdown
  useEffect(() => {
    if (sleepOption === 'off' || sleepOption === 'chapter') {
      setSleepRemainingSec(null);
      return;
    }
    const mins = Number(sleepOption);
    setSleepRemainingSec(mins * 60);
  }, [sleepOption]);

  useEffect(() => {
    if (sleepRemainingSec === null || status !== 'playing') return;
    if (sleepRemainingSec <= 0) {
      stopAllAudio(false);
      setSleepOption('off');
      setSleepRemainingSec(null);
      return;
    }
    const t = window.setTimeout(() => {
      setSleepRemainingSec((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [sleepRemainingSec, status, stopAllAudio]);

  // Fetch & cache MP3 Blob URL for a sentence chunk
  const getChunkAudioUrl = useCallback(
    async (lang: string, chunkText: string): Promise<string> => {
      const key = `${lang}::${chunkText}`;
      const cached = blobCacheRef.current.get(key);
      if (cached) return cached;

      const existingPromise = inflightFetchRef.current.get(key);
      if (existingPromise) return existingPromise;

      const promise = (async () => {
        const res = await fetch(
          `/api/db/literature/tts?lang=${encodeURIComponent(
            lang
          )}&text=${encodeURIComponent(chunkText)}`
        );
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('audio')) {
          throw new Error(`TTS unavailable (${res.status} ${contentType})`);
        }
        const blob = await res.blob();
        if (blob.size < 128) {
          throw new Error('TTS empty audio');
        }
        const objUrl = URL.createObjectURL(blob);
        if (blobCacheRef.current.size >= 70) {
          const oldestKey = blobCacheRef.current.keys().next().value;
          if (oldestKey) {
            const oldUrl = blobCacheRef.current.get(oldestKey);
            if (oldUrl) URL.revokeObjectURL(oldUrl);
            blobCacheRef.current.delete(oldestKey);
          }
        }
        blobCacheRef.current.set(key, objUrl);
        inflightFetchRef.current.delete(key);
        return objUrl;
      })().catch((err) => {
        inflightFetchRef.current.delete(key);
        throw err;
      });

      inflightFetchRef.current.set(key, promise);
      return promise;
    },
    []
  );

  const speakWithBrowserFallback = useCallback(
    (startIdx: number, session: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setStatus('idle');
        return;
      }
      window.speechSynthesis.cancel();

      const chosenVoice =
        matchingVoices.find((v) => v.voiceURI === selectedVoiceURI) ||
        matchingVoices[0];

      const playParagraph = (pIdx: number) => {
        if (sessionRef.current !== session) return;
        if (pIdx >= activeParagraphs.length) {
          setStatus('idle');
          onActiveParagraphChange(null);
          if (
            autoNextRef.current &&
            sleepOptionRef.current !== 'chapter' &&
            !narrateVietnameseGuide &&
            (totalChapters === 0 || chapterNo < totalChapters)
          ) {
            pendingAutoAdvancePlayRef.current = true;
            onRequestNextChapter();
          }
          return;
        }

        setCurrentParaIdx(pIdx);
        saveParagraphPos(workKey, chapterNo, pIdx);
        if (!narrateVietnameseGuide) {
          onActiveParagraphChange(pIdx);
        }

        const chunks = splitParagraphIntoSpeechChunks(
          getParagraphSpokenText(pIdx),
          effectiveLang
        );
        if (chunks.length === 0) {
          playParagraph(pIdx + 1);
          return;
        }

        let cIdx = 0;
        const bestVoice =
          chosenVoice ||
          (effectiveLang === 'vi' ? pickBestVietnameseVoice(voices) : null);

        const nextChunk = () => {
          if (sessionRef.current !== session) return;
          if (cIdx >= chunks.length) {
            const paraPause = Math.round(420 / Math.max(0.7, speedRef.current));
            window.setTimeout(() => {
              if (sessionRef.current === session) {
                playParagraph(pIdx + 1);
              }
            }, paraPause);
            return;
          }
          const currentText = chunks[cIdx];
          const utter = new SpeechSynthesisUtterance(currentText);
          utter.lang =
            effectiveLang === 'zh'
              ? 'zh-CN'
              : effectiveLang === 'fr'
              ? 'fr-FR'
              : effectiveLang === 'en'
              ? 'en-US'
              : 'vi-VN';
          utter.rate = speedRef.current;
          utter.volume = mutedRef.current ? 0 : volumeRef.current;
          if (bestVoice) utter.voice = bestVoice;
          utter.onend = () => {
            if (sessionRef.current !== session) return;
            const pauseMs = getNaturalPauseMs(currentText, speedRef.current);
            window.setTimeout(() => {
              if (sessionRef.current !== session) return;
              cIdx += 1;
              nextChunk();
            }, pauseMs);
          };
          utter.onerror = (ev) => {
            if (sessionRef.current !== session) return;
            if (ev.error === 'canceled' || ev.error === 'interrupted') return;
            cIdx += 1;
            nextChunk();
          };
          setStatus('playing');
          window.speechSynthesis.speak(utter);
        };

        nextChunk();
      };

      playParagraph(startIdx);
    },
    [
      activeParagraphs.length,
      chapterNo,
      effectiveLang,
      getParagraphSpokenText,
      matchingVoices,
      narrateVietnameseGuide,
      onActiveParagraphChange,
      onRequestNextChapter,
      selectedVoiceURI,
      totalChapters,
      workKey,
    ]
  );

  const startNarrationFrom = useCallback(
    async (startIdx: number) => {
      if (activeParagraphs.length === 0) return;
      const safeStart = Math.max(
        0,
        Math.min(activeParagraphs.length - 1, startIdx)
      );

      sessionRef.current += 1;
      const session = sessionRef.current;

      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      if (engine === 'browser-tts') {
        speakWithBrowserFallback(safeStart, session);
        return;
      }

      if (!audioElRef.current) {
        audioElRef.current = new Audio();
      }

      const playParagraphCloud = async (pIdx: number) => {
        if (sessionRef.current !== session) return;
        if (pIdx >= activeParagraphs.length) {
          setStatus('idle');
          onActiveParagraphChange(null);
          if (
            autoNextRef.current &&
            sleepOptionRef.current !== 'chapter' &&
            !narrateVietnameseGuide &&
            (totalChapters === 0 || chapterNo < totalChapters)
          ) {
            pendingAutoAdvancePlayRef.current = true;
            onRequestNextChapter();
          }
          return;
        }

        setCurrentParaIdx(pIdx);
        saveParagraphPos(workKey, chapterNo, pIdx);
        if (!narrateVietnameseGuide) {
          onActiveParagraphChange(pIdx);
        }

        const chunks = splitParagraphIntoSpeechChunks(
          getParagraphSpokenText(pIdx),
          effectiveLang
        );
        if (chunks.length === 0) {
          playParagraphCloud(pIdx + 1);
          return;
        }

        // Pre-compute next paragraph's first chunk so cross-paragraph transition is also 0ms
        const nextParaFirstChunk =
          pIdx + 1 < activeParagraphs.length
            ? splitParagraphIntoSpeechChunks(
                getParagraphSpokenText(pIdx + 1),
                effectiveLang
              )[0]
            : null;

        const playChunkIdx = async (cIdx: number) => {
          if (sessionRef.current !== session) return;
          if (cIdx >= chunks.length) {
            const paraPause = Math.round(420 / Math.max(0.7, speedRef.current));
            window.setTimeout(() => {
              if (sessionRef.current === session) {
                playParagraphCloud(pIdx + 1);
              }
            }, paraPause);
            return;
          }

          try {
            if (cIdx === 0 && pIdx === safeStart) {
              setStatus('loading');
            }

            const blobUrl = await getChunkAudioUrl(effectiveLang, chunks[cIdx]);
            if (sessionRef.current !== session) return;

            // Preload next chunk in background while this chunk speaks!
            if (cIdx + 1 < chunks.length) {
              getChunkAudioUrl(effectiveLang, chunks[cIdx + 1]).catch(() => {});
            } else if (nextParaFirstChunk) {
              getChunkAudioUrl(effectiveLang, nextParaFirstChunk).catch(() => {});
            }

            const audio = audioElRef.current!;
            audio.src = blobUrl;
            audio.playbackRate = speedRef.current;
            audio.volume = mutedRef.current ? 0 : volumeRef.current;

            audio.onended = () => {
              if (sessionRef.current !== session) return;
              const pauseMs = getNaturalPauseMs(chunks[cIdx], speedRef.current);
              window.setTimeout(() => {
                if (sessionRef.current === session) {
                  playChunkIdx(cIdx + 1);
                }
              }, pauseMs);
            };
            audio.onerror = () => {
              if (sessionRef.current !== session) return;
              playChunkIdx(cIdx + 1);
            };

            await audio.play();
            if (sessionRef.current === session) {
              setStatus('playing');
            }
          } catch {
            // Seamless fallback to Web Speech API if offline
            if (sessionRef.current === session) {
              speakWithBrowserFallback(pIdx, session);
            }
          }
        };

        playChunkIdx(0);
      };

      playParagraphCloud(safeStart);
    },
    [
      activeParagraphs,
      chapterNo,
      effectiveLang,
      engine,
      getChunkAudioUrl,
      getParagraphSpokenText,
      narrateVietnameseGuide,
      onActiveParagraphChange,
      onRequestNextChapter,
      speakWithBrowserFallback,
      totalChapters,
      workKey,
    ]
  );

  // When work or chapter changes: reset paragraph position (or auto-play if advancing chapters / launched via "Nghe Đọc Truyện")
  useEffect(() => {
    stopAllAudio(true);
    setNarrateVietnameseGuide(false);
    const savedPos = loadSavedParagraphPos(workKey, chapterNo);
    const initialIdx =
      savedPos < paragraphs.length && !pendingAutoAdvancePlayRef.current
        ? savedPos
        : 0;
    setCurrentParaIdx(initialIdx);

    if (pendingAutoAdvancePlayRef.current && paragraphs.length > 0) {
      pendingAutoAdvancePlayRef.current = false;
      window.setTimeout(() => {
        startNarrationFrom(0);
      }, 160);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workKey, chapterNo, paragraphs.length]);

  // Handle explicit autoStartSignal from "🎧 Nghe Đọc Truyện" buttons
  useEffect(() => {
    if (
      autoStartSignal > 0 &&
      autoStartSignal !== lastHandledAutoSignalRef.current &&
      activeParagraphs.length > 0
    ) {
      lastHandledAutoSignalRef.current = autoStartSignal;
      const savedPos = loadSavedParagraphPos(workKey, chapterNo);
      const startAt = savedPos < activeParagraphs.length ? savedPos : 0;
      startNarrationFrom(startAt);
    }
  }, [autoStartSignal, activeParagraphs.length, workKey, chapterNo, startNarrationFrom]);

  // Handle click on any paragraph's "🔊 Nghe từ đoạn này" button
  useEffect(() => {
    if (
      requestedJumpParagraph &&
      requestedJumpParagraph.token !== lastHandledJumpTokenRef.current
    ) {
      lastHandledJumpTokenRef.current = requestedJumpParagraph.token;
      setNarrateVietnameseGuide(false);
      startNarrationFrom(requestedJumpParagraph.idx);
    }
  }, [requestedJumpParagraph, startNarrationFrom]);

  const handlePlayPause = () => {
    if (status === 'playing') {
      if (engine === 'cloud-mp3' && audioElRef.current) {
        audioElRef.current.pause();
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
      setStatus('paused');
    } else if (status === 'paused') {
      if (engine === 'cloud-mp3' && audioElRef.current && audioElRef.current.src) {
        audioElRef.current.playbackRate = speed;
        audioElRef.current.play().catch(() => startNarrationFrom(currentParaIdx));
        setStatus('playing');
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        setStatus('playing');
      } else {
        startNarrationFrom(currentParaIdx);
      }
    } else {
      startNarrationFrom(currentParaIdx);
    }
  };

  const handleStepParagraph = (delta: number) => {
    if (activeParagraphs.length === 0) return;
    const next = Math.max(
      0,
      Math.min(activeParagraphs.length - 1, currentParaIdx + delta)
    );
    setCurrentParaIdx(next);
    if (status === 'playing' || status === 'loading') {
      startNarrationFrom(next);
    } else {
      onActiveParagraphChange(next);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const progressPct =
    activeParagraphs.length > 0
      ? Math.round(((currentParaIdx + 1) / activeParagraphs.length) * 100)
      : 0;

  return (
    <div className="px-4 sm:px-6 py-2.5 bg-gradient-to-r from-[#131d33] via-[#10182b] to-[#161c2e] border-b border-amber-500/30 shrink-0 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Audiobook Brand & Transport Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
            <Headphones className="w-3.5 h-3.5 shrink-0" />
            <span>Đài Nghe Đọc Truyện</span>
          </span>

          <button
            type="button"
            disabled={activeParagraphs.length === 0 || currentParaIdx <= 0}
            onClick={() => handleStepParagraph(-1)}
            title="Lùi về đoạn văn trước"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 disabled:opacity-35 cursor-pointer transition"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={activeParagraphs.length === 0}
            onClick={handlePlayPause}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-extrabold text-xs border shadow cursor-pointer transition ${
              status === 'playing'
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-200'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-emerald-300'
            }`}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Đang tải giọng đọc...</span>
              </>
            ) : status === 'playing' ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Tạm dừng</span>
              </>
            ) : status === 'paused' ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Nghe tiếp (Đoạn {currentParaIdx + 1})</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {currentParaIdx > 0
                    ? `Nghe tiếp từ Đoạn ${currentParaIdx + 1}`
                    : 'Bắt đầu Nghe Đọc Chương Này'}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={
              activeParagraphs.length === 0 ||
              currentParaIdx >= activeParagraphs.length - 1
            }
            onClick={() => handleStepParagraph(1)}
            title="Chuyển sang đoạn văn kế tiếp"
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 disabled:opacity-35 cursor-pointer transition"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {status !== 'idle' && (
            <button
              type="button"
              onClick={() => stopAllAudio(true)}
              title="Dừng hẳn đọc truyện"
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-600 text-rose-300 hover:text-white border border-slate-700 cursor-pointer transition"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          )}

          {/* Paragraph Progress Pill */}
          <span className="text-[11px] font-mono-num font-bold text-emerald-300 bg-slate-950/90 border border-slate-800 px-2 py-1 rounded-lg whitespace-nowrap">
            {Math.min(currentParaIdx + 1, Math.max(activeParagraphs.length, 1))}/
            {activeParagraphs.length} ({progressPct}%)
          </span>

          {/* Mobile Compact Settings Toggle */}
          <button
            type="button"
            onClick={() => setShowMobileControls((v) => !v)}
            className={`sm:hidden inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
              showMobileControls
                ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
            title="Mở/ẩn tùy chỉnh tốc độ, giọng đọc và hẹn giờ"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{showMobileControls ? 'Ẩn' : 'Cài đặt'}</span>
          </button>

          {/* For foreign-language chapters, 1-click toggle to listen to Vietnamese Guide */}
          {language !== 'vi' &&
            vietnameseGuideParagraphs &&
            vietnameseGuideParagraphs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  stopAllAudio(true);
                  const nextMode = !narrateVietnameseGuide;
                  setNarrateVietnameseGuide(nextMode);
                  if (nextMode && onSwitchToGuideMode) {
                    onSwitchToGuideMode();
                  }
                  window.setTimeout(() => {
                    startNarrationFrom(0);
                  }, 80);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer transition ${
                  narrateVietnameseGuide
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/15'
                }`}
              >
                {narrateVietnameseGuide
                  ? 'Đang nghe: Dẫn đọc Tiếng Việt'
                  : 'Nghe Dẫn đọc Tiếng Việt'}
              </button>
            )}
        </div>

        {/* Right: Speed, Engine/Voice, Auto-Next-Chapter, Auto-Scroll & Sleep Timer (Collapsible on mobile!) */}
        <div
          className={`audiobook-compact ${
            showMobileControls ? 'flex' : 'hidden sm:flex'
          } flex-wrap items-center gap-1.5 text-[11px]`}
        >
          {/* Playback Speed */}
          <label className="inline-flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-slate-200 font-bold">
            <span className="text-slate-400">Tốc độ:</span>
            <select
              aria-label="Tốc độ đọc truyện"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="bg-transparent text-amber-300 font-mono-num font-extrabold focus:outline-none cursor-pointer"
            >
              {SPEED_OPTIONS.map((sp) => (
                <option key={sp} value={sp} className="bg-slate-950 text-white">
                  {sp}x
                </option>
              ))}
            </select>
          </label>

          {/* Voice Engine Selector */}
          <select
            aria-label="Nguồn giọng đọc"
            value={engine}
            onChange={(e) => {
              const nextEng = e.target.value as AudioEngineMode;
              const wasPlaying = status === 'playing';
              stopAllAudio(false);
              setEngine(nextEng);
              if (wasPlaying) {
                window.setTimeout(() => startNarrationFrom(currentParaIdx), 60);
              }
            }}
            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-sky-300 font-bold focus:outline-none cursor-pointer"
          >
            <option value="cloud-mp3" className="bg-slate-950 text-white">
              Giọng chuẩn MP3 ({effectiveLang.toUpperCase()})
            </option>
            <option value="browser-tts" className="bg-slate-950 text-white">
              Giọng máy ({matchingVoices.length} giọng)
            </option>
          </select>

          {engine === 'browser-tts' && matchingVoices.length > 0 && (
            <select
              aria-label="Chọn giọng máy"
              value={selectedVoiceURI}
              onChange={(e) => setSelectedVoiceURI(e.target.value)}
              className="max-w-[145px] bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-slate-200 truncate focus:outline-none cursor-pointer"
            >
              {matchingVoices.map((v) => (
                <option
                  key={v.voiceURI}
                  value={v.voiceURI}
                  className="bg-slate-950 text-white"
                >
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          )}

          {/* Auto-scroll Karaoke Toggle */}
          <button
            type="button"
            onClick={onToggleAutoScroll}
            className={`px-2 py-1 rounded-lg font-bold border cursor-pointer transition ${
              autoScroll
                ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                : 'bg-slate-900 text-slate-400 border-slate-700'
            }`}
            title="Tự động cuộn trang sách theo đoạn văn đang đọc"
          >
            {autoScroll ? 'Tự cuộn: Bật' : 'Tự cuộn: Tắt'}
          </button>

          {/* Auto-Advance Next Chapter Toggle */}
          <button
            type="button"
            onClick={() => setAutoNextChapter((v) => !v)}
            className={`px-2 py-1 rounded-lg font-bold border cursor-pointer transition ${
              autoNextChapter
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-slate-900 text-slate-400 border-slate-700'
            }`}
            title="Tự động mở và đọc tiếp chương/hồi sau khi đọc xong chương hiện tại"
          >
            {autoNextChapter ? 'Tự qua hồi: Bật' : 'Tự qua hồi: Tắt'}
          </button>

          {/* Sleep Timer */}
          <label className="inline-flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-slate-200 font-bold">
            <Timer className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            <select
              aria-label="Hẹn giờ tắt đọc truyện"
              value={sleepOption}
              onChange={(e) => setSleepOption(e.target.value as SleepTimerOption)}
              className="bg-transparent text-violet-300 font-bold focus:outline-none cursor-pointer"
            >
              <option value="off" className="bg-slate-950 text-white">
                Hẹn tắt: Không
              </option>
              <option value="15" className="bg-slate-950 text-white">
                Hẹn tắt: 15 phút
              </option>
              <option value="30" className="bg-slate-950 text-white">
                Hẹn tắt: 30 phút
              </option>
              <option value="60" className="bg-slate-950 text-white">
                Hẹn tắt: 60 phút
              </option>
              <option value="chapter" className="bg-slate-950 text-white">
                Dừng hết chương
              </option>
            </select>
            {sleepRemainingSec !== null && (
              <span className="font-mono-num text-amber-300 ml-1">
                ({formatTimer(sleepRemainingSec)})
              </span>
            )}
          </label>

          {/* Mute / Volume */}
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            title={muted ? 'Bật âm thanh' : 'Tắt tiếng tạm thời'}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </button>
          <input
            type="range"
            aria-label="Âm lượng đọc truyện"
            min={0.1}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            className="w-14 accent-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Interactive Paragraph Scrubber Bar */}
      {activeParagraphs.length > 1 && (
        <div className="flex items-center gap-2.5 text-[11px]">
          <input
            type="range"
            aria-label="Thanh tua nhanh đến đoạn văn"
            min={0}
            max={activeParagraphs.length - 1}
            value={Math.min(currentParaIdx, activeParagraphs.length - 1)}
            onChange={(e) => {
              const idx = Number(e.target.value);
              setCurrentParaIdx(idx);
              if (status === 'playing' || status === 'loading') {
                startNarrationFrom(idx);
              } else {
                onActiveParagraphChange(idx);
              }
            }}
            className="flex-1 h-1.5 accent-amber-400 cursor-pointer"
          />
          <span className="text-slate-400 hidden sm:inline">
            Mẹo: Nhấp biểu tượng 🔊 đầu đoạn văn bất kỳ trong trang sách để nghe ngay từ đoạn đó
          </span>
        </div>
      )}
    </div>
  );
};

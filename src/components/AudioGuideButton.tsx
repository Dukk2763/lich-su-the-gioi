import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { formatTextForVietnameseSpeech } from '../utils/vietnameseSpeech';

interface AudioGuideButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
}

export const AudioGuideButton: React.FC<AudioGuideButtonProps> = ({
  text,
  label = 'Nghe thuyết minh',
  compact = false,
}) => {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [supported, setSupported] = useState(true);
  const sessionIdRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    return () => {
      sessionIdRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, []);

  // Stop speaking if the target dossier text changes
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      sessionIdRef.current += 1;
      window.speechSynthesis.cancel();
      setStatus('idle');
    }
  }, [text]);

  if (!supported) return null;

  const pickVietnameseVoice = (): SpeechSynthesisVoice | undefined => {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith('vi')) ||
      voices.find((v) => v.name.toLowerCase().includes('vietnam'))
    );
  };

  const startSpeaking = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    sessionIdRef.current += 1;
    const currentSession = sessionIdRef.current;
    window.speechSynthesis.cancel();

    const segments = formatTextForVietnameseSpeech(text);
    if (segments.length === 0) return;

    const viVoice = pickVietnameseVoice();
    let idx = 0;

    const speakNext = () => {
      if (sessionIdRef.current !== currentSession) return;
      if (idx >= segments.length) {
        setStatus('idle');
        return;
      }

      const utter = new SpeechSynthesisUtterance(segments[idx]);
      utter.lang = 'vi-VN';
      utter.rate = 1.02;
      if (viVoice) {
        utter.voice = viVoice;
      }

      utter.onend = () => {
        if (sessionIdRef.current !== currentSession) return;
        idx += 1;
        speakNext();
      };

      utter.onerror = (ev) => {
        if (sessionIdRef.current !== currentSession) return;
        if (ev.error === 'canceled' || ev.error === 'interrupted') {
          return;
        }
        setStatus('idle');
      };

      window.speechSynthesis.speak(utter);
    };

    setStatus('playing');
    speakNext();
  };

  const handleTogglePause = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    } else {
      startSpeaking();
    }
  };

  const handleStop = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    sessionIdRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  if (status === 'idle') {
    return (
      <button
        type="button"
        onClick={startSpeaking}
        title="Nghe thuyết minh tự động bằng giọng đọc tiếng Việt"
        className={`no-print inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 transition font-semibold cursor-pointer ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        }`}
      >
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <div className="no-print inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 px-2 py-1 text-xs">
      <button
        type="button"
        onClick={handleTogglePause}
        className="inline-flex items-center gap-1 text-emerald-200 hover:text-white font-bold cursor-pointer px-1"
        title={status === 'playing' ? 'Tạm dừng đọc' : 'Đọc tiếp'}
      >
        {status === 'playing' ? (
          <>
            <Pause className="w-3.5 h-3.5 text-amber-300" />
            <span>Tạm dừng</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 text-emerald-300" />
            <span>Tiếp tục</span>
          </>
        )}
      </button>
      <button
        type="button"
        onClick={handleStop}
        className="p-1 rounded hover:bg-rose-500/30 text-rose-300 hover:text-white cursor-pointer"
        title="Dừng thuyết minh"
      >
        <Square className="w-3 h-3 fill-current" />
      </button>
    </div>
  );
};

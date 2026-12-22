import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyRound,
  Eye,
  Search,
  Lock,
  Unlock,
  ShieldAlert,
  Sparkles,
  Swords,
  Globe2,
  RotateCcw,
  Users,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import {
  ESPIONAGE_AND_STRATAGEMS,
  ESPIONAGE_CATEGORY_META,
  EspionageCategory,
  EspionageDossier,
} from '../data/espionageAndStratagems';
import { ALL_WARS } from '../data/wars';
import {
  getCachedCountries,
  loadCountries,
  useIdleDataset,
  type CountriesDataBundle,
} from '../utils/lazyData';

const EMPTY_COUNTRIES_BUNDLE: CountriesDataBundle = { list: [], byId: {} };
import { WarRecord } from '../types/history';
import { AudioGuideButton } from './AudioGuideButton';

interface EspionageStratagemsViewProps {
  initialEntryId?: string | null;
  onEntryUrlChange?: (entryId: string) => void;
  onSelectCountryId: (iso: string) => void;
  onSelectWar: (war: WarRecord) => void;
}

type CipherEngineMode = 'caesar' | 'vigenere' | 'enigma';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Authentic historical Wehrmacht Enigma I rotor wirings & Reflector UKW-B
const ENIGMA_ROTORS = [
  'EKMFLGDQVZNTOWYHXUSPAIBRCJ', // Rotor I (1930)
  'AJDKSIRUXBLHWTMCQGZNPYFVOE', // Rotor II (1930)
  'BDFHJLCPRTXVZNYEIWGAKMUSQO', // Rotor III (1930)
];
const ENIGMA_REFLECTOR_B = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';

function normalizeViAsciiUpper(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase();
}

function runCaesarCipher(text: string, shift: number, decrypt: boolean): string {
  const s = decrypt ? (26 - (shift % 26)) % 26 : shift % 26;
  const clean = normalizeViAsciiUpper(text);
  let out = '';
  for (const ch of clean) {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) {
      out += ch;
    } else {
      out += ALPHABET[(idx + s) % 26];
    }
  }
  return out;
}

function runVigenereCipher(text: string, rawKey: string, decrypt: boolean): string {
  const cleanKey = normalizeViAsciiUpper(rawKey).replace(/[^A-Z]/g, '') || 'BACHDANG';
  const cleanText = normalizeViAsciiUpper(text);
  let out = '';
  let kIdx = 0;
  for (const ch of cleanText) {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) {
      out += ch;
    } else {
      const shift = ALPHABET.indexOf(cleanKey[kIdx % cleanKey.length]);
      const mapped = decrypt ? (idx - shift + 26) % 26 : (idx + shift) % 26;
      out += ALPHABET[mapped];
      kIdx += 1;
    }
  }
  return out;
}

function passThroughRotorForward(cIdx: number, wiring: string, pos: number): number {
  const shiftedIn = (cIdx + pos) % 26;
  const wiredChar = wiring[shiftedIn];
  const wiredIdx = ALPHABET.indexOf(wiredChar);
  return (wiredIdx - pos + 26) % 26;
}

function passThroughRotorBackward(cIdx: number, wiring: string, pos: number): number {
  const shiftedIn = (cIdx + pos) % 26;
  const targetChar = ALPHABET[shiftedIn];
  const invIdx = wiring.indexOf(targetChar);
  return (invIdx - pos + 26) % 26;
}

/**
 * Genuine reciprocal 3-Rotor + Reflector B Enigma simulator:
 * typing the output back with the same initial 3-letter rotor setting recovers the exact plaintext!
 */
function runEnigmaThreeRotor(text: string, initialWindow: [number, number, number]): string {
  const clean = normalizeViAsciiUpper(text);
  let [p1, p2, p3] = initialWindow;
  let out = '';
  for (const ch of clean) {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) {
      out += ch;
      continue;
    }
    // Step fast rotor p3 every keypress, middle p2 at notch V(21), slow p1 at notch E(4)
    p3 = (p3 + 1) % 26;
    if (p3 === 22) {
      p2 = (p2 + 1) % 26;
      if (p2 === 5) {
        p1 = (p1 + 1) % 26;
      }
    }

    let signal = idx;
    // Forward through Rotors III -> II -> I
    signal = passThroughRotorForward(signal, ENIGMA_ROTORS[2], p3);
    signal = passThroughRotorForward(signal, ENIGMA_ROTORS[1], p2);
    signal = passThroughRotorForward(signal, ENIGMA_ROTORS[0], p1);
    // Reflector UKW-B (guarantees self-inverse reciprocity & no letter encrypts to itself!)
    signal = ALPHABET.indexOf(ENIGMA_REFLECTOR_B[signal]);
    // Backward through Rotors I -> II -> III
    signal = passThroughRotorBackward(signal, ENIGMA_ROTORS[0], p1);
    signal = passThroughRotorBackward(signal, ENIGMA_ROTORS[1], p2);
    signal = passThroughRotorBackward(signal, ENIGMA_ROTORS[2], p3);

    out += ALPHABET[signal];
  }
  return out;
}

export const EspionageStratagemsView: React.FC<EspionageStratagemsViewProps> = ({
  initialEntryId,
  onEntryUrlChange,
  onSelectCountryId,
  onSelectWar,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | EspionageCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    () =>
      (initialEntryId &&
        ESPIONAGE_AND_STRATAGEMS.some((d) => d.id === initialEntryId) &&
        initialEntryId) ||
      'bach-dang-tidal-trap'
  );

  // Live Interactive Cipher Lab State
  const [cipherEngine, setCipherEngine] = useState<CipherEngineMode>('enigma');
  const [cipherAction, setCipherAction] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [cipherInput, setCipherInput] = useState(
    'DAI QUAN MAI PHUC CUA SONG BACH DANG CHO THUY TRIEU RUT'
  );
  const [caesarShift, setCaesarShift] = useState<number>(3);
  const [vigenereKey, setVigenereKey] = useState<string>('BACHDANG');
  const [rotorA, setRotorA] = useState<number>(22); // W
  const [rotorB, setRotorB] = useState<number>(23); // X
  const [rotorC, setRotorC] = useState<number>(10); // K

  useEffect(() => {
    if (
      initialEntryId &&
      ESPIONAGE_AND_STRATAGEMS.some((d) => d.id === initialEntryId)
    ) {
      setCategoryFilter('all');
      setSearchQuery('');
      setSelectedId(initialEntryId);
    }
  }, [initialEntryId]);

  const filteredDossiers = useMemo(() => {
    const q = normalizeViAsciiUpper(searchQuery.trim());
    return ESPIONAGE_AND_STRATAGEMS.filter((d) => {
      if (categoryFilter !== 'all' && d.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = normalizeViAsciiUpper(
        `${d.title} ${d.codenameOrStratagem} ${d.keyFigures.join(' ')} ${d.historicalContext} ${d.mechanismAndExecution}`
      );
      return hay.includes(q);
    });
  }, [categoryFilter, searchQuery]);

  const selectedDossier: EspionageDossier = useMemo(
    () =>
      ESPIONAGE_AND_STRATAGEMS.find((d) => d.id === selectedId) ||
      ESPIONAGE_AND_STRATAGEMS[0],
    [selectedId]
  );

  const cipherOutput = useMemo(() => {
    if (cipherEngine === 'caesar') {
      return runCaesarCipher(cipherInput, caesarShift, cipherAction === 'decrypt');
    }
    if (cipherEngine === 'vigenere') {
      return runVigenereCipher(cipherInput, vigenereKey, cipherAction === 'decrypt');
    }
    // Enigma is inherently reciprocal (encrypting and decrypting with the same rotor window is identical)
    return runEnigmaThreeRotor(cipherInput, [rotorA, rotorB, rotorC]);
  }, [
    cipherEngine,
    cipherAction,
    cipherInput,
    caesarShift,
    vigenereKey,
    rotorA,
    rotorB,
    rotorC,
  ]);

  const countriesBundle = useIdleDataset(
    getCachedCountries,
    loadCountries,
    EMPTY_COUNTRIES_BUNDLE
  );

  const linkedCountry = useMemo(
    () =>
      countriesBundle.list.find(
        (c) => c.id.toUpperCase() === selectedDossier.countryIso.toUpperCase()
      ) || null,
    [countriesBundle.list, selectedDossier.countryIso]
  );

  const linkedWars = useMemo(
    () => ALL_WARS.filter((w) => selectedDossier.relatedWarIds.includes(w.id)),
    [selectedDossier.relatedWarIds]
  );

  const speechText = useMemo(
    () =>
      `${selectedDossier.title}. Thời kỳ: ${selectedDossier.periodDisplay}. Mật danh và nguyên lý mưu lược: ${selectedDossier.codenameOrStratagem}. Bối cảnh lịch sử: ${selectedDossier.historicalContext} Cơ chế triển khai: ${selectedDossier.mechanismAndExecution} Tác động xoay chuyển chiến cuộc: ${selectedDossier.decisiveImpact} Bài học quân sự: ${selectedDossier.militaryLesson}`,
    [selectedDossier]
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 p-6 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Eye className="h-3.5 w-3.5" />
              Cuộc Chiến Thầm Lặng Đằng Sau Các Bước Ngoặt Lịch Sử
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Hồ Sơ Tình Báo, Mật Mã, Phản Gián & Mưu Lược Quân Sự
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Giải mật <strong className="text-cyan-300">{ESPIONAGE_AND_STRATAGEMS.length} chiến dịch tình báo, nghi binh và phá mã kinh điển</strong>{' '}
              từ bãi cọc Bạch Đằng, tâm công Nguyễn Trãi, hành quân thần tốc Quang Trung, mạng lưới điệp viên Phạm Xuân Ẩn – Vũ Ngọc Nhạ đến Ngựa gỗ Troy, Liên hoàn kế Xích Bích, Alan Turing phá máy Enigma, mật mã JN-25 Midway và Đạo quân ma ngày D-Day.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-cyan-400">
                {ESPIONAGE_AND_STRATAGEMS.length}
              </div>
              <div className="text-[11px] text-slate-400">Hồ sơ giải mật</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-rose-400">6</div>
              <div className="text-[11px] text-slate-400">Tuyệt kỹ Việt Nam</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-amber-400">3</div>
              <div className="text-[11px] text-slate-400">Cỗ máy mật mã sống</div>
            </div>
          </div>
        </div>
      </div>

      {/* LIVE INTERACTIVE HISTORICAL CIPHER & CODEBREAKING SIMULATOR */}
      <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-amber-300">
              <Cpu className="h-4 w-4 text-amber-400" />
              🔐 Phòng Thử Nghiệm Mật Mã Quân Sự Tương Tác (Live Cipher & Enigma Lab)
            </div>
            <p className="mt-0.5 text-xs text-slate-400">
              Tự tay mã hóa và giải mã bức điện chiến trường bằng 3 cơ chế mật mã lịch sử có thật: Dịch vòng Julius Caesar (58 TCN), Mật mã từ khóa Vigenère (TK 16) và Cỗ máy 3 bánh xe Rotor + Gương phản xạ UKW-B của Enigma Thế chiến II.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'caesar', label: '1. Mật mã Julius Caesar (58 TCN)' },
                { id: 'vigenere', label: '2. Mật mã Đa bảng Vigenère (TK 16)' },
                { id: 'enigma', label: '3. Máy 3-Rotor Quân đội Enigma (1939)' },
              ] as { id: CipherEngineMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setCipherEngine(m.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  cipherEngine === m.id
                    ? 'border-amber-400 bg-amber-500 text-slate-950'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4 lg:col-span-4">
            {cipherEngine !== 'enigma' ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCipherAction('encrypt')}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border py-1.5 text-xs font-bold ${
                    cipherAction === 'encrypt'
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" /> Mã hóa bức điện
                </button>
                <button
                  type="button"
                  onClick={() => setCipherAction('decrypt')}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border py-1.5 text-xs font-bold ${
                    cipherAction === 'decrypt'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Unlock className="h-3.5 w-3.5" /> Giải mã bức điện
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                ⚡ <strong>Đặc tính Gương phản xạ Enigma (UKW-B):</strong> Mã hóa và Giải mã đối xứng tuyệt đối! Nhấn <strong>"Đưa bản mã ngược vào máy"</strong> với cùng 3 chữ cái Rotor để khôi phục nguyên văn bức điện gốc.
              </div>
            )}

            {cipherEngine === 'caesar' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">Độ dịch khóa k:</span>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono font-bold text-amber-300">
                    k = {caesarShift} {caesarShift === 3 ? '(Chuẩn Julius Caesar)' : ''}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={caesarShift}
                  onChange={(e) => setCaesarShift(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
                <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-2 font-mono text-[10px] text-slate-300">
                  <div>GỐC: {ALPHABET.split('').join(' ')}</div>
                  <div className="text-amber-300">
                    MÃ :{' '}
                    {ALPHABET.split('')
                      .map((_, i) => ALPHABET[(i + caesarShift) % 26])
                      .join(' ')}
                  </div>
                </div>
              </div>
            )}

            {cipherEngine === 'vigenere' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-200">
                  Từ khóa bí mật (Secret Keyword):
                </label>
                <input
                  type="text"
                  value={vigenereKey}
                  onChange={(e) => setVigenereKey(e.target.value)}
                  placeholder="Ví dụ: BACHDANG, THANG LONG..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs font-bold uppercase text-amber-300 focus:border-amber-400 focus:outline-none"
                />
                <p className="text-[11px] text-slate-400">
                  Mỗi chữ cái trong từ khóa dịch bảng chữ cái đi một độ lệch khác nhau, phá vỡ phép đếm tần suất đơn giản suốt 300 năm (TK 16–19).
                </p>
              </div>
            )}

            {cipherEngine === 'enigma' && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-200">
                  Cửa sổ Khóa Ngày 3 Bánh Xe Rotor (I – II – III):
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Rotor I', val: rotorA, setter: setRotorA },
                    { label: 'Rotor II', val: rotorB, setter: setRotorB },
                    { label: 'Rotor III', val: rotorC, setter: setRotorC },
                  ].map((r) => (
                    <div
                      key={r.label}
                      className="rounded-lg border border-slate-700 bg-slate-950 p-2 text-center"
                    >
                      <div className="text-[10px] text-slate-400">{r.label}</div>
                      <select
                        aria-label={r.label}
                        value={r.val}
                        onChange={(e) => r.setter(Number(e.target.value))}
                        className="mt-1 w-full rounded bg-slate-900 py-1 text-center font-mono text-sm font-black text-amber-300 focus:outline-none"
                      >
                        {ALPHABET.split('').map((letter, idx) => (
                          <option key={letter} value={idx}>
                            {letter} ({idx + 1})
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  Mỗi phím gõ tự động nhích bánh xe Rotor làm mạch điện thay đổi liên tục; chữ <code className="text-amber-300">A</code> gõ 5 lần liên tiếp sẽ cho ra 5 chữ cái hoàn toàn khác nhau và không bao giờ tự biến thành <code className="text-rose-300">A</code>!
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setCipherInput(cipherOutput);
                  if (cipherEngine !== 'enigma') {
                    setCipherAction((prev) => (prev === 'encrypt' ? 'decrypt' : 'encrypt'));
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {cipherEngine === 'enigma'
                  ? 'Đưa bản mã ngược vào máy để giải mã'
                  : 'Đảo bản mã sang ô nhập để kiểm chứng'}
              </button>
            </div>
          </div>

          {/* Input & Output Terminals */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  📝 Bức Điện Đầu Vào (Nhập Tiếng Việt hoặc Tiếng Anh)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCipherInput('WETTERBERICHT NORMANDIE TAN CONG LUC BINH MINH')
                  }
                  className="text-[11px] font-semibold text-amber-400 hover:underline"
                >
                  Mẫu điện D-Day
                </button>
              </div>
              <textarea
                rows={5}
                value={cipherInput}
                onChange={(e) => setCipherInput(e.target.value)}
                className="flex-1 resize-none rounded-lg border border-slate-800 bg-slate-900/90 p-3 font-mono text-xs leading-relaxed text-slate-100 focus:border-amber-400 focus:outline-none"
                placeholder="Nhập mật lệnh quân sự cần mã hóa..."
              />
            </div>

            <div className="flex flex-col rounded-xl border border-cyan-500/35 bg-slate-950/95 p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <KeyRound className="h-3.5 w-3.5" />
                  Kết Quả Bức Điện Điện Báo Ra
                </span>
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                  {cipherEngine === 'enigma'
                    ? `ROTOR ${ALPHABET[rotorA]}-${ALPHABET[rotorB]}-${ALPHABET[rotorC]}`
                    : cipherAction === 'encrypt'
                    ? 'CIPHERTEXT'
                    : 'PLAINTEXT'}
                </span>
              </div>
              <div className="flex-1 rounded-lg border border-cyan-500/20 bg-cyan-950/20 p-3 font-mono text-xs font-bold leading-relaxed tracking-wider text-amber-300 break-words">
                {cipherOutput || '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              categoryFilter === 'all'
                ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
            }`}
          >
            Tất cả hồ sơ ({ESPIONAGE_AND_STRATAGEMS.length})
          </button>
          {(Object.keys(ESPIONAGE_CATEGORY_META) as EspionageCategory[]).map((cat) => {
            const meta = ESPIONAGE_CATEGORY_META[cat];
            const count = ESPIONAGE_AND_STRATAGEMS.filter((d) => d.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-700 bg-slate-950/70 text-slate-300 hover:border-slate-500'
                }`}
              >
                {meta.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm Enigma, Phạm Xuân Ẩn, Bạch Đằng, Xích Bích, Midway..."
            className="w-72 rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Dossier Split View */}
      <div id="active-dossier-workspace" className="scroll-mt-4 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 5 cols: Dossier Selector List */}
        <div className="space-y-2.5 xl:col-span-5">
          {filteredDossiers.map((dossier) => {
            const active = dossier.id === selectedDossier.id;
            const meta = ESPIONAGE_CATEGORY_META[dossier.category];
            return (
              <button
                key={dossier.id}
                type="button"
                onClick={() => {
                  setSelectedId(dossier.id);
                  onEntryUrlChange?.(dossier.id);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-lg'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-600'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                  <span className="text-[11px] font-semibold text-amber-300">
                    {dossier.periodDisplay}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-black text-white">{dossier.title}</div>
                <div className="mt-1 text-xs text-cyan-300/90">
                  🎯 {dossier.codenameOrStratagem}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 7 cols: Full Declassified Dossier */}
        <div className="xl:col-span-7">
          <div className="space-y-4 rounded-2xl border border-cyan-500/35 bg-slate-900/95 p-6 shadow-2xl xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:overscroll-contain xl:pb-12">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-bold ${
                  ESPIONAGE_CATEGORY_META[selectedDossier.category].badgeClass
                }`}
              >
                {ESPIONAGE_CATEGORY_META[selectedDossier.category].label}
              </span>
              <AudioGuideButton text={speechText} label="Thuyết minh hồ sơ mật" compact />
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {selectedDossier.periodDisplay}
              </div>
              <h3 className="mt-1 text-2xl font-black leading-snug text-white">
                {selectedDossier.title}
              </h3>
              <div className="mt-2 rounded-xl border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-2 text-xs font-semibold text-cyan-200">
                🔑 Nguyên lý / Mật danh: {selectedDossier.codenameOrStratagem}
              </div>
            </div>

            {/* Key Figures */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Users className="h-3.5 w-3.5" />
                Nhân Vật Chủ Chốt & Bộ Óc Chỉ Huy
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedDossier.keyFigures.map((person, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-200"
                  >
                    {person}
                  </span>
                ))}
              </div>
            </div>

            {/* Historical Context */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                <ShieldAlert className="h-4 w-4 text-amber-400" />
                1. Bối Cảnh Chiến Lược & Bài Toán Sống Còn
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {selectedDossier.historicalContext}
              </p>
            </div>

            {/* Mechanism & Execution */}
            <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/15 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <KeyRound className="h-4 w-4" />
                2. Cơ Chế Mật Mã, Nghi Binh & Tổ Chức Thực Thi
              </div>
              <p className="text-sm leading-relaxed text-slate-100">
                {selectedDossier.mechanismAndExecution}
              </p>
            </div>

            {/* Decisive Impact */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                3. Tác Động Xoay Chuyển Cục Diện Chiến Tranh
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {selectedDossier.decisiveImpact}
              </p>
            </div>

            {/* Military Lesson */}
            <div className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-4 w-4" />
                4. Đúc Kết Binh Pháp & Khoa Học Tình Báo
              </div>
              <p className="text-sm leading-relaxed text-amber-100/95">
                {selectedDossier.militaryLesson}
              </p>
            </div>

            {/* Cross-links */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
              {linkedCountry && (
                <button
                  type="button"
                  onClick={() => onSelectCountryId(linkedCountry.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  Lịch sử {linkedCountry.name}
                </button>
              )}
              {linkedWars.map((war) => (
                <button
                  key={war.id}
                  type="button"
                  onClick={() => onSelectWar(war)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 transition hover:bg-rose-500/25"
                >
                  <Swords className="h-3.5 w-3.5" />
                  Hồ sơ chiến dịch: {war.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

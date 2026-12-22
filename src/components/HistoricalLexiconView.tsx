import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  Crown,
  Landmark,
  Shield,
  Sparkles,
  Swords,
  Globe2,
  Table2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  HISTORICAL_LEXICON,
  IMPERIAL_NAMING_COMPARISON_ROWS,
  LEXICON_CATEGORY_META,
  LexiconCategory,
  HistoricalLexiconEntry,
} from '../data/historicalLexicon';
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

interface HistoricalLexiconViewProps {
  initialTermId?: string | null;
  onTermUrlChange?: (termId: string) => void;
  onSelectCountryId: (iso: string) => void;
  onSelectWar: (war: WarRecord) => void;
}

function normalizeVi(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export const HistoricalLexiconView: React.FC<HistoricalLexiconViewProps> = ({
  initialTermId,
  onTermUrlChange,
  onSelectCountryId,
  onSelectWar,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | LexiconCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNamingTable, setShowNamingTable] = useState(true);
  const [selectedId, setSelectedId] = useState<string>(
    () =>
      (initialTermId &&
        HISTORICAL_LEXICON.some((e) => e.id === initialTermId) &&
        initialTermId) ||
      'mieu-hieu'
  );

  useEffect(() => {
    if (
      initialTermId &&
      HISTORICAL_LEXICON.some((e) => e.id === initialTermId)
    ) {
      setCategoryFilter('all');
      setSearchQuery('');
      setSelectedId(initialTermId);
    }
  }, [initialTermId]);

  const filteredEntries = useMemo(() => {
    const q = normalizeVi(searchQuery.trim());
    return HISTORICAL_LEXICON.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = normalizeVi(
        `${entry.term} ${entry.hanVietOrOrigin} ${entry.coreDefinition} ${entry.hierarchyOrComparison} ${entry.concreteExamples.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [categoryFilter, searchQuery]);

  const selectedEntry: HistoricalLexiconEntry = useMemo(
    () =>
      HISTORICAL_LEXICON.find((e) => e.id === selectedId) || HISTORICAL_LEXICON[0],
    [selectedId]
  );

  const countriesBundle = useIdleDataset(
    getCachedCountries,
    loadCountries,
    EMPTY_COUNTRIES_BUNDLE
  );

  const linkedCountries = useMemo(
    () =>
      countriesBundle.list.filter((c) =>
        selectedEntry.relatedCountryIsos.includes(c.id)
      ),
    [countriesBundle.list, selectedEntry.relatedCountryIsos]
  );

  const linkedWars = useMemo(
    () => ALL_WARS.filter((w) => selectedEntry.relatedWarIds.includes(w.id)),
    [selectedEntry.relatedWarIds]
  );

  const speechText = useMemo(
    () =>
      `Khái niệm ${selectedEntry.term}. Phạm vi lịch sử: ${selectedEntry.eraScope}. Định nghĩa cốt lõi: ${selectedEntry.coreDefinition} Phân cấp và đối sánh: ${selectedEntry.hierarchyOrComparison} Ví dụ lịch sử tiêu biểu: ${selectedEntry.concreteExamples.join(' ')}`,
    [selectedEntry]
  );

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-violet-950/30 p-6 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
              <BookOpen className="h-3.5 w-3.5" />
              Cẩm Nang Giải Mã Thuật Ngữ Triều Chính, Quân Sự & Văn Minh
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Từ Điển Quan Chế, Tước Hiệu Đế Vương & Học Thuyết Quân Sự
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Giải nghĩa hệ thống <strong className="text-amber-300">{HISTORICAL_LEXICON.length} định chế, danh xưng và học thuyết cốt lõi</strong>:
              vì sao có vua gọi bằng <em>Miếu hiệu</em> (Lý Thái Tổ, Lê Thánh Tông) nhưng có vua gọi bằng <em>Niên hiệu</em> (Quang Trung, Minh Mạng, Càn Long); sự khác nhau giữa <em>Khalip – Sultan – Shah</em>, <em>Caesar – Tsar – Kaiser</em>, <em>Tam tỉnh Lục bộ</em>, <em>Ngụ binh ư nông</em>, <em>Phalanx vs Legion</em> và các học thuyết địa chiến lược hiện đại.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-amber-400">
                {HISTORICAL_LEXICON.length}
              </div>
              <div className="text-[11px] text-slate-400">Chuyên mục học thuật</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-violet-400">5</div>
              <div className="text-[11px] text-slate-400">Trụ cột định chế</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5">
              <div className="text-xl font-black text-emerald-400">
                {IMPERIAL_NAMING_COMPARISON_ROWS.length}
              </div>
              <div className="text-[11px] text-slate-400">Mẫu giải mã đế hiệu</div>
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Master Table: Miếu hiệu vs Thụy hiệu vs Niên hiệu vs Tên húy */}
      <div className="rounded-2xl border border-amber-500/35 bg-slate-900/95 p-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Table2 className="h-5 w-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-amber-300">
                Bảng Đối Chiếu Trực Quan: Tên Húy • Miếu Hiệu • Thụy Hiệu • Niên Hiệu Đế Vương Đông Á
              </h3>
              <p className="text-xs text-slate-400">
                Giải đáp trọn vẹn câu hỏi vì sao vua Lý – Trần – Lê gọi bằng Tổ/Tông, còn vua Tây Sơn – Nguyễn – Minh – Thanh gọi bằng Niên hiệu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowNamingTable((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/20"
          >
            {showNamingTable ? (
              <>
                Thu gọn bảng <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Mở bảng đối chiếu <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {showNamingTable && (
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full min-w-[920px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <th className="p-3">Danh xưng quen thuộc</th>
                  <th className="p-3">Tên húy (Tên thật)</th>
                  <th className="p-3">Miếu hiệu (Tổ / Tông)</th>
                  <th className="p-3">Thụy hiệu</th>
                  <th className="p-3">Niên hiệu trị vì</th>
                  <th className="p-3">Quy tắc sử học gọi tên</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-900/70 text-slate-200">
                {IMPERIAL_NAMING_COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50">
                    <td className="p-3 align-top">
                      <div className="font-black text-white">{row.commonName}</div>
                      <div className="mt-0.5 text-[11px] text-amber-400">
                        {row.dynastyAndCountry}
                      </div>
                    </td>
                    <td className="p-3 align-top font-semibold text-rose-200">
                      {row.personalName}
                    </td>
                    <td className="p-3 align-top font-bold text-amber-300">
                      {row.templeName}
                    </td>
                    <td className="max-w-[200px] p-3 align-top text-slate-300">
                      {row.posthumousName}
                    </td>
                    <td className="p-3 align-top font-semibold text-cyan-300">
                      {row.eraNames}
                    </td>
                    <td className="max-w-[260px] p-3 align-top text-[11px] leading-relaxed text-slate-300">
                      {row.whyCalledThatWay}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Category Filter Pills & Instant Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              categoryFilter === 'all'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
            }`}
          >
            Tất cả mục từ ({HISTORICAL_LEXICON.length})
          </button>
          {(Object.keys(LEXICON_CATEGORY_META) as LexiconCategory[]).map((cat) => {
            const meta = LEXICON_CATEGORY_META[cat];
            const count = HISTORICAL_LEXICON.filter((e) => e.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? 'border-amber-400 bg-amber-500/20 text-amber-200'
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
            placeholder="Tra cứu: Miếu hiệu, Lục bộ, Shogun, Phalanx, Bát Kỳ..."
            className="w-72 rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Encyclopedia Split Layout */}
      <div id="active-dossier-workspace" className="scroll-mt-4 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left 5 cols: Term List */}
        <div className="space-y-2 xl:col-span-5">
          {filteredEntries.map((entry) => {
            const active = entry.id === selectedEntry.id;
            const meta = LEXICON_CATEGORY_META[entry.category];
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  setSelectedId(entry.id);
                  onTermUrlChange?.(entry.id);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-amber-400 bg-amber-500/15 shadow-lg'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-600'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-black text-white">{entry.term}</div>
                <div className="mt-0.5 truncate text-[11px] text-amber-300/90">
                  {entry.hanVietOrOrigin}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 7 cols: Full Entry Reader */}
        <div className="xl:col-span-7">
          <div className="space-y-4 rounded-2xl border border-amber-500/35 bg-slate-900/95 p-6 shadow-2xl xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:overscroll-contain xl:pb-12">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-bold ${
                  LEXICON_CATEGORY_META[selectedEntry.category].badgeClass
                }`}
              >
                {LEXICON_CATEGORY_META[selectedEntry.category].label}
              </span>
              <AudioGuideButton text={speechText} label="Thuyết minh mục từ" compact />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white">{selectedEntry.term}</h3>
              <div className="mt-1 text-xs font-semibold text-amber-300">
                Từ nguyên & Chữ gốc: {selectedEntry.hanVietOrOrigin}
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300">
                <Landmark className="h-3.5 w-3.5 text-amber-400" />
                Không gian – Thời gian áp dụng: {selectedEntry.eraScope}
              </div>
            </div>

            {/* Core Definition */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Crown className="h-4 w-4" />
                Định Nghĩa & Bản Chất Lịch Sử
              </div>
              <p className="text-sm leading-relaxed text-slate-100">
                {selectedEntry.coreDefinition}
              </p>
            </div>

            {/* Hierarchy & Comparison */}
            <div className="rounded-xl border border-violet-500/25 bg-violet-950/15 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
                <Shield className="h-4 w-4" />
                Cơ Cấu Phân Cấp, Quy Chế Vận Hành & Đối Sánh Quốc Tế
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {selectedEntry.hierarchyOrComparison}
              </p>
            </div>

            {/* Concrete Examples */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-4 w-4" />
                Dẫn Chứng & Điển Tích Lịch Sử Tiêu Biểu
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
                {selectedEntry.concreteExamples.map((ex, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 text-emerald-400">▸</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cross-links */}
            {(linkedCountries.length > 0 || linkedWars.length > 0) && (
              <div className="space-y-2.5 border-t border-slate-800 pt-3">
                {linkedCountries.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 flex items-center gap-1 text-xs font-bold text-slate-400">
                      <Globe2 className="h-3.5 w-3.5 text-amber-400" />
                      Quốc gia tiêu biểu:
                    </span>
                    {linkedCountries.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onSelectCountryId(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-500/20"
                      >
                        <img
                          src={c.flagUrl}
                          alt={c.name}
                          className="h-3.5 w-5 rounded-sm object-cover"
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}

                {linkedWars.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 flex items-center gap-1 text-xs font-bold text-slate-400">
                      <Swords className="h-3.5 w-3.5 text-rose-400" />
                      Chiến dịch minh họa:
                    </span>
                    {linkedWars.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onSelectWar(w)}
                        className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
                      >
                        ⚔️ {w.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

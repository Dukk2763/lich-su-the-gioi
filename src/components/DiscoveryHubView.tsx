import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_WARS } from '../data/wars';
import {
  CommanderProfile,
  HISTORICAL_COMMANDERS,
} from '../data/commanders';
import {
  COUNTRY_BY_ID,
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { WORLD_WONDERS } from '../data/worldWonders';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import { WarRecord } from '../types/history';
import {
  BookmarkEntry,
  buildStudyNotebookMarkdown,
  readNotebookThesis,
  useBookmarks,
  writeNotebookThesis,
} from '../utils/bookmarks';
import { useRecentViews } from '../utils/recentHistory';
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Compass,
  Download,
  FileEdit,
  Flame,
  HelpCircle,
  Printer,
  RefreshCw,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trash2,
  Trophy,
  XCircle,
  Globe,
  ArrowRight,
} from 'lucide-react';

export type DiscoverySubTab = 'on-this-day' | 'quiz' | 'bookmarks';

interface DiscoveryHubViewProps {
  initialSubTab?: DiscoverySubTab;
  onSubTabChange?: (sub: DiscoverySubTab) => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onNavigateTab: (tab: 'wonders' | 'achievements' | 'journeys') => void;
}

interface CuratedAnniversary {
  day: number;
  month: number;
  yearDisplay: string;
  title: string;
  detail: string;
  warId?: string;
  countryIso?: string;
}

const CURATED_ANNIVERSARIES: CuratedAnniversary[] = [
  {
    day: 16,
    month: 12,
    yearDisplay: '16/12/755',
    title: 'An Lộc Sơn khởi binh từ Phạm Dương — Mở màn Đại loạn An Sử',
    detail:
      'Tiết độ sứ 3 trấn An Lộc Sơn phát 15 vạn quân nam hạ đánh Lạc Dương và Trường An, mở đầu cuộc nội chiến đẫm máu làm suy yếu vĩnh viễn Nhà Đường.',
    warId: 'an-lushan-rebellion',
    countryIso: 'CHN',
  },
  {
    day: 16,
    month: 12,
    yearDisplay: '16/12/1598',
    title: 'Đại Hải chiến Noryang — Đô đốc Yi Sun-sin hy sinh giữa giờ toàn thắng',
    detail:
      'Liên quân thủy binh Joseon – Minh tiêu diệt hơn 200 chiến thuyền Nhật Bản trong trận đánh cuối cùng của Chiến tranh Imjin; Đô đốc Yi Sun-sin trúng đạn và dặn "Đừng báo tin ta mất, cứ đánh trống trận tiếp tục!".',
    countryIso: 'KOR',
  },
  {
    day: 16,
    month: 12,
    yearDisplay: '16/12/1773',
    title: 'Sự kiện Tiệc Trà Boston (Boston Tea Party)',
    detail:
      'Những người yêu nước thuộc địa Bắc Mỹ đổ 342 thùng trà của Công ty Đông Ấn Anh xuống cảng Boston phản đối thuế áp đặt, châm ngòi trực tiếp cho Chiến tranh Cách mạng Mỹ.',
    warId: 'american-revolutionary-war',
    countryIso: 'USA',
  },
  {
    day: 16,
    month: 12,
    yearDisplay: '16/12/1944',
    title: 'Mở màn Chiến dịch Ardennes (Battle of the Bulge) trong Thế chiến II',
    detail:
      'Quân đội Đức mở cuộc tổng phản công thiết giáp lớn cuối cùng ở Mặt trận phía Tây xuyên qua rừng rậm Ardennes (Bỉ – Luxembourg) giữa mùa đông tuyết trắng.',
    warId: 'world-war-ii',
    countryIso: 'BEL',
  },
  {
    day: 7,
    month: 12,
    yearDisplay: '07/12/1941',
    title: 'Hải quân Đế quốc Nhật Bản bất ngờ tập kích Trân Châu Cảng',
    detail:
      '353 máy bay xuất phát từ 6 tàu sân bay của Đô đốc Nagumo tấn công căn cứ Hạm đội Thái Bình Dương Hoa Kỳ tại Hawaii, kéo Mỹ chính thức bước vào Thế chiến II.',
    warId: 'pearl-harbor-pacific-opening',
    countryIso: 'USA',
  },
  {
    day: 19,
    month: 12,
    yearDisplay: '19/12/1946',
    title: 'Ngày Toàn Quốc Kháng Chiến của Dân tộc Việt Nam',
    detail:
      'Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc Kháng chiến với ý chí bất hủ: "Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ!".',
    countryIso: 'VNM',
  },
  {
    day: 18,
    month: 12,
    yearDisplay: '18–29/12/1972',
    title: 'Chiến thắng "Hà Nội – Điện Biên Phủ Trên Không"',
    detail:
      'Quân và dân miền Bắc Việt Nam đánh bại cuộc tập kích đường không chiến lược B-52 (Chiến dịch Linebacker II), buộc Hoa Kỳ ký Hiệp định Paris tháng 01/1973.',
    warId: 'vietnam-war',
    countryIso: 'VNM',
  },
  {
    day: 30,
    month: 1,
    yearDisplay: 'Mùa Xuân 1789 (Mồng 5 Tết Kỷ Dậu)',
    title: 'Hoàng đế Quang Trung đại phá 29 vạn quân Thanh tại Ngọc Hồi – Đống Đa',
    detail:
      'Cuộc hành quân thần tốc từ Phú Xuân ra Thăng Long tiêu diệt toàn bộ đạo quân viễn chinh Tôn Sĩ Nghị chỉ trong 5 ngày Tết.',
    countryIso: 'VNM',
  },
  {
    day: 15,
    month: 3,
    yearDisplay: '15/03/44 TCN',
    title: 'Julius Caesar bị ám sát tại Viện Nguyên lão La Mã (Ides of March)',
    detail:
      'Bước ngoặt chấm dứt nền Cộng hòa La Mã và mở đường cho Augustus lập nên Đế chế La Mã.',
    warId: 'julius-caesar-wars',
    countryIso: 'ITA',
  },
  {
    day: 9,
    month: 4,
    yearDisplay: '09/04/1288',
    title: 'Đại chiến sông Bạch Đằng lần thứ ba — Hưng Đạo Đại Vương toàn thắng quân Nguyên',
    detail:
      'Quân dân nhà Trần dùng trận địa cọc ngầm lợi dụng thủy triều bắt sống Ô Mã Nhi, Phàn Tiếp, đập tan hoàn toàn mộng xâm lược Đại Việt của Hốt Tất Liệt.',
    warId: 'dai-viet-mongol-wars',
    countryIso: 'VNM',
  },
  {
    day: 30,
    month: 4,
    yearDisplay: '30/04/1975',
    title: 'Chiến dịch Hồ Chí Minh toàn thắng — Thống nhất đất nước Việt Nam',
    detail:
      'Kết thúc thắng lợi cuộc kháng chiến trường kỳ, non sông Việt Nam thu về một mối từ Bắc chí Nam.',
    warId: 'vietnam-war',
    countryIso: 'VNM',
  },
  {
    day: 7,
    month: 5,
    yearDisplay: '07/05/1954',
    title: 'Chiến thắng Điện Biên Phủ "Lừng lẫy năm châu, chấn động địa cầu"',
    detail:
      'Quân đội Nhân dân Việt Nam dưới sự chỉ huy của Đại tướng Võ Nguyên Giáp hạ tập đoàn cứ điểm Điện Biên Phủ sau 56 ngày đêm khoét núi ngủ hầm.',
    countryIso: 'VNM',
  },
  {
    day: 29,
    month: 5,
    yearDisplay: '29/05/1453',
    title: 'Thất thủ thành Constantinople — Kết thúc hơn 1.000 năm Đế quốc Đông La Mã',
    detail:
      'Quân đoàn Ottoman của Sultan Mehmed II vượt tường thành Theodosius, khép lại thời Trung Cổ châu Âu.',
    warId: 'fall-of-constantinople',
    countryIso: 'TUR',
  },
  {
    day: 6,
    month: 6,
    yearDisplay: '06/06/1944',
    title: 'Cuộc đổ bộ D-Day Normandy (Chiến dịch Overlord)',
    detail:
      'Cuộc đổ bộ đường biển lớn nhất lịch sử nhân loại với hơn 156.000 quân Đồng minh mở mặt trận thứ hai giải phóng Tây Âu.',
    warId: 'world-war-ii',
    countryIso: 'FRA',
  },
  {
    day: 18,
    month: 6,
    yearDisplay: '18/06/1815',
    title: 'Trận quyết chiến Waterloo — Chấm dứt triều đại Trăm Ngày của Napoleon',
    detail:
      'Liên quân Anh – Phổ do Công tước Wellington và Thống chế Blücher chỉ huy đánh bại Hoàng đế Napoleon Bonaparte tại Bỉ.',
    warId: 'napoleonic-wars',
    countryIso: 'FRA',
  },
  {
    day: 14,
    month: 7,
    yearDisplay: '14/07/1789',
    title: 'Quần chúng Paris phá ngục Bastille — Bùng nổ Đại Cách mạng Pháp',
    detail:
      'Sự kiện lật đổ chế độ quân chủ chuyên chế Bourbon và khai sinh Bản Tuyên ngôn Nhân quyền và Dân quyền.',
    countryIso: 'FRA',
  },
  {
    day: 20,
    month: 7,
    yearDisplay: '20/07/1969',
    title: 'Tàu Apollo 11 hạ cánh — Con người lần đầu đặt chân lên Mặt Trăng',
    detail:
      'Neil Armstrong và Buzz Aldrin bước đi trên Biển Tĩnh Lặng, mở ra kỷ nguyên chinh phục không gian sâu của nhân loại.',
    countryIso: 'USA',
  },
  {
    day: 2,
    month: 8,
    yearDisplay: '02/08/216 TCN',
    title: 'Trận bao vây tiêu diệt kinh điển Cannae của danh tướng Hannibal',
    detail:
      'Hannibal Barca dùng thế trận gọng kìm lõm bao vây tiêu diệt hơn 50.000–70.000 quân La Mã chỉ trong một buổi chiều.',
    warId: 'second-punic-war',
    countryIso: 'ITA',
  },
  {
    day: 2,
    month: 9,
    yearDisplay: '02/09/1945',
    title: 'Quốc khánh Việt Nam & Lễ ký Văn kiện Đầu hàng kết thúc Thế chiến II',
    detail:
      'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình khai sinh nước Việt Nam Dân chủ Cộng hòa; cùng ngày Nhật Bản ký văn kiện đầu hàng trên thiết giáp hạm USS Missouri.',
    warId: 'world-war-ii',
    countryIso: 'VNM',
  },
  {
    day: 21,
    month: 10,
    yearDisplay: '21/10/1600',
    title: 'Đại chiến Sekigahara — Khai mở Mạc phủ Tokugawa Nhật Bản',
    detail:
      'Tokugawa Ieyasu đánh bại Tây Quân của Ishida Mitsunari, khép lại hơn một thế kỷ Chiến Quốc Nhật Bản.',
    warId: 'sengoku-jidai-sekigahara',
    countryIso: 'JPN',
  },
  {
    day: 18,
    month: 11,
    yearDisplay: 'Tháng 11/938',
    title: 'Ngô Quyền đại phá thủy quân Nam Hán trên sông Bạch Đằng',
    detail:
      'Chấm dứt hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ lâu dài cho dân tộc Việt Nam.',
    warId: 'bach-dang-938',
    countryIso: 'VNM',
  },
];

type QuizCategory = 'all' | 'heraldry' | 'commanders' | 'wars-wonders';

interface QuizQuestion {
  id: string;
  categoryLabel: string;
  prompt: string;
  hintSubtext: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  onInspectSource?: () => void;
  sourceButtonLabel?: string;
}

function pickRandomDistinct<T>(pool: T[], count: number, excludeIdx: number): T[] {
  const indices: number[] = [];
  let guard = 0;
  while (indices.length < count && guard < 400) {
    guard++;
    const r = Math.floor(Math.random() * pool.length);
    if (r !== excludeIdx && !indices.includes(r)) {
      indices.push(r);
    }
  }
  return indices.map((i) => pool[i]);
}

function shuffleWithAnswer(
  correct: string,
  distractors: string[]
): { options: string[]; correctIndex: number } {
  const arr = [correct, ...distractors.slice(0, 3)];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return { options: arr, correctIndex: arr.indexOf(correct) };
}

export const DiscoveryHubView: React.FC<DiscoveryHubViewProps> = ({
  initialSubTab = 'on-this-day',
  onSubTabChange,
  onSelectCountry,
  onSelectWar,
  onSelectCommander,
  onNavigateTab,
}) => {
  const [subTab, setSubTab] = useState<DiscoverySubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const switchSubTab = (next: DiscoverySubTab) => {
    setSubTab(next);
    onSubTabChange?.(next);
  };

  // =========================================================================
  // 1. ON THIS DAY STATE
  // =========================================================================
  const now = useMemo(() => new Date(), []);
  const [selectedDay, setSelectedDay] = useState<number>(now.getDate());
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth() + 1);

  const matchedHistoricalEvents = useMemo(() => {
    const exactDayEvents: {
      badge: string;
      yearText: string;
      title: string;
      detail: string;
      onOpen?: () => void;
      openLabel?: string;
    }[] = [];

    const sameMonthEvents: {
      badge: string;
      yearText: string;
      title: string;
      detail: string;
      onOpen?: () => void;
      openLabel?: string;
    }[] = [];

    // 1. Curated Anniversaries
    for (const ev of CURATED_ANNIVERSARIES) {
      const war = ev.warId ? ALL_WARS.find((w) => w.id === ev.warId) : undefined;
      const country = ev.countryIso ? COUNTRY_BY_ID[ev.countryIso] : undefined;
      const onOpen = war
        ? () => onSelectWar(war)
        : country
        ? () => onSelectCountry(country)
        : undefined;
      const openLabel = war
        ? `Mở chiến dịch: ${war.name}`
        : country
        ? `Mở lịch sử ${country.name}`
        : undefined;

      if (ev.day === selectedDay && ev.month === selectedMonth) {
        exactDayEvents.push({
          badge: `Đúng ngày ${String(selectedDay).padStart(2, '0')}/${String(
            selectedMonth
          ).padStart(2, '0')}`,
          yearText: ev.yearDisplay,
          title: ev.title,
          detail: ev.detail,
          onOpen,
          openLabel,
        });
      } else if (ev.month === selectedMonth) {
        sameMonthEvents.push({
          badge: `Sự kiện lớn Tháng ${selectedMonth}`,
          yearText: ev.yearDisplay,
          title: ev.title,
          detail: ev.detail,
          onOpen,
          openLabel,
        });
      }
    }

    // 2. Scan all Battle dates across ALL_WARS (matching dd/mm/yyyy or mm/yyyy)
    for (const w of ALL_WARS) {
      for (const b of w.keyBattles) {
        const dmy = b.date.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
        if (dmy) {
          const d = parseInt(dmy[1], 10);
          const m = parseInt(dmy[2], 10);
          if (d === selectedDay && m === selectedMonth) {
            exactDayEvents.push({
              badge: `Trận đánh ngày ${String(d).padStart(2, '0')}/${String(
                m
              ).padStart(2, '0')}`,
              yearText: b.date,
              title: `${b.name} (${w.name})`,
              detail: `${b.combatants} — ${b.summary}`,
              onOpen: () => onSelectWar(w),
              openLabel: 'Xem bản đồ trận đánh',
            });
          } else if (m === selectedMonth) {
            sameMonthEvents.push({
              badge: `Chiến sự Tháng ${m}`,
              yearText: b.date,
              title: `${b.name} (${w.name})`,
              detail: `${b.combatants} — ${b.summary}`,
              onOpen: () => onSelectWar(w),
              openLabel: 'Xem bản đồ trận đánh',
            });
          }
          continue;
        }

        const my = b.date.match(/\b(\d{1,2})\/(\d{3,4})\b/);
        if (my && parseInt(my[1], 10) === selectedMonth) {
          sameMonthEvents.push({
            badge: `Chiến sự Tháng ${selectedMonth}`,
            yearText: b.date,
            title: `${b.name} (${w.name})`,
            detail: `${b.combatants} — ${b.summary}`,
            onOpen: () => onSelectWar(w),
            openLabel: 'Xem bản đồ trận đánh',
          });
        }
      }
    }

    return {
      exactDayEvents,
      sameMonthEvents: sameMonthEvents.slice(0, 12),
    };
  }, [selectedDay, selectedMonth, onSelectWar, onSelectCountry]);

  // =========================================================================
  // 2. INTERACTIVE HISTORY & MILITARY QUIZ STATE
  // =========================================================================
  const [quizCat, setQuizCat] = useState<QuizCategory>('all');
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return parseInt(
      window.localStorage.getItem('chronos_quiz_best_streak') || '0',
      10
    );
  });
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  const buildNextQuestion = useCallback(
    (cat: QuizCategory): QuizQuestion => {
      const modes: Exclude<QuizCategory, 'all'>[] =
        cat === 'all'
          ? ['heraldry', 'commanders', 'wars-wonders']
          : [cat];
      const chosenMode = modes[Math.floor(Math.random() * modes.length)];

      if (chosenMode === 'heraldry') {
        const idx = Math.floor(Math.random() * WORLD_COUNTRIES_HISTORY.length);
        const target = WORLD_COUNTRIES_HISTORY[idx];
        const distractors = pickRandomDistinct(
          WORLD_COUNTRIES_HISTORY,
          3,
          idx
        ).map((c) => c.name);
        const { options, correctIndex } = shuffleWithAnswer(
          target.name,
          distractors
        );
        return {
          id: `q-heraldry-${target.id}-${Date.now()}`,
          categoryLabel: 'Quốc Kỳ & Quốc Huy Thế Giới',
          prompt:
            'Quốc kỳ và Quốc huy chính thức dưới đây thuộc về quốc gia / vùng lãnh thổ nào?',
          hintSubtext: `Gợi ý khu vực: ${target.subregion} • Thủ đô / Trung tâm: ${target.capital}`,
          imageUrl: target.flagUrl,
          secondaryImageUrl: target.coatOfArmsUrl,
          options,
          correctIndex,
          explanation: `${target.name} (${target.officialOrFullName}) có thủ đô tại ${target.capital}, thuộc khu vực ${target.subregion}.`,
          onInspectSource: () => onSelectCountry(target),
          sourceButtonLabel: `Mở biên niên sử ${target.name}`,
        };
      }

      if (chosenMode === 'commanders') {
        const idx = Math.floor(Math.random() * HISTORICAL_COMMANDERS.length);
        const target = HISTORICAL_COMMANDERS[idx];
        const distractors = pickRandomDistinct(
          HISTORICAL_COMMANDERS,
          3,
          idx
        ).map((c) => c.name);
        const { options, correctIndex } = shuffleWithAnswer(
          target.name,
          distractors
        );
        return {
          id: `q-cmd-${target.id}-${Date.now()}`,
          categoryLabel: 'Danh Tướng & Nghệ Thuật Quân Sự',
          prompt: `Vị tướng lĩnh / thống chế nào gắn liền với dấu ấn chiến thuật: "${target.tacticalSignature}"?`,
          hintSubtext: `Phụng sự: ${target.allegiance} (${target.lifespan})`,
          imageUrl: target.portraitUrl,
          options,
          correctIndex,
          explanation: `${target.name} (${target.title} — ${target.allegiance}): ${target.careerHighlight}`,
          onInspectSource: () => onSelectCommander(target),
          sourceButtonLabel: `Xem tiểu sử ${target.name}`,
        };
      }

      // wars-wonders (50% War, 25% Wonder, 25% Achievement)
      const roll = Math.random();
      if (roll < 0.55) {
        const idx = Math.floor(Math.random() * ALL_WARS.length);
        const target = ALL_WARS[idx];
        const distractors = pickRandomDistinct(ALL_WARS, 3, idx).map(
          (w) => w.name
        );
        const sampleBattle =
          target.keyBattles[0]?.name || target.region;
        const { options, correctIndex } = shuffleWithAnswer(
          target.name,
          distractors
        );
        return {
          id: `q-war-${target.id}-${Date.now()}`,
          categoryLabel: 'Chiến Dịch Quân Sự & Trận Đánh',
          prompt: `Cuộc xung đột nào diễn ra trong giai đoạn (${target.dateDisplay}) giữa "${target.belligerents.sideA.badge}" và "${target.belligerents.sideB.badge}", gắn với trận "${sampleBattle}"?`,
          hintSubtext: `Chiến trường: ${target.region} • Quân số huy động: ${target.stats.totalTroopsMobilized}`,
          options,
          correctIndex,
          explanation: `${target.name} (${target.dateDisplay}): ${target.outcome}`,
          onInspectSource: () => onSelectWar(target),
          sourceButtonLabel: 'Mở Bản đồ Chiến sự',
        };
      }

      if (roll < 0.8) {
        const idx = Math.floor(Math.random() * WORLD_WONDERS.length);
        const target = WORLD_WONDERS[idx];
        const distractors = pickRandomDistinct(WORLD_WONDERS, 3, idx).map(
          (w) => w.name
        );
        const { options, correctIndex } = shuffleWithAnswer(
          target.name,
          distractors
        );
        return {
          id: `q-wonder-${target.id}-${Date.now()}`,
          categoryLabel: 'Các Kỳ Quan Thế Giới',
          prompt: `Kỳ quan thế giới nào tọa lạc tại "${target.country}" và được ghi nhận với đặc trưng: "${target.summary.slice(0, 145)}..."?`,
          hintSubtext: `Niên đại / Tuổi địa chất: ${target.dateBuiltOrAge}`,
          imageUrl: target.imageUrl,
          options,
          correctIndex,
          explanation: `${target.name} (${target.locationDisplay}) — ${target.unescoInfo}.`,
          onInspectSource: () => onNavigateTab('wonders'),
          sourceButtonLabel: 'Mở trang Các Kỳ Quan Thế Giới',
        };
      }

      const idx = Math.floor(Math.random() * HUMAN_ACHIEVEMENTS.length);
      const target = HUMAN_ACHIEVEMENTS[idx];
      const distractors = pickRandomDistinct(HUMAN_ACHIEVEMENTS, 3, idx).map(
        (a) => a.title
      );
      const { options, correctIndex } = shuffleWithAnswer(
        target.title,
        distractors
      );
      return {
        id: `q-ach-${target.id}-${Date.now()}`,
        categoryLabel: 'Thành Tựu Khoa Học & Văn Minh',
        prompt: `Thành tựu nhân loại nào ra đời vào khoảng (${target.dateDisplay}), gắn với "${target.pioneers.slice(0, 2).join(', ')}"?`,
        hintSubtext: `Nguồn gốc: ${target.civilizationOrOrigin}`,
        options,
        correctIndex,
        explanation: `${target.title}: ${target.summary}`,
        onInspectSource: () => onNavigateTab('achievements'),
        sourceButtonLabel: 'Mở trang Thành Tựu Nhân Loại',
      };
    },
    [onSelectCountry, onSelectCommander, onSelectWar, onNavigateTab]
  );

  const [question, setQuestion] = useState<QuizQuestion>(() =>
    buildNextQuestion('all')
  );

  const handleSelectQuizCat = (cat: QuizCategory) => {
    setQuizCat(cat);
    setPickedOption(null);
    setQuestion(buildNextQuestion(cat));
  };

  const handleAnswer = (optIdx: number) => {
    if (pickedOption !== null) return;
    setPickedOption(optIdx);
    setAnsweredCount((c) => c + 1);

    if (optIdx === question.correctIndex) {
      setScore((s) => s + 1);
      setStreak((prev) => {
        const next = prev + 1;
        if (next > bestStreak) {
          setBestStreak(next);
          try {
            window.localStorage.setItem(
              'chronos_quiz_best_streak',
              String(next)
            );
          } catch {
            // ignore
          }
        }
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    setPickedOption(null);
    setQuestion(buildNextQuestion(quizCat));
  };

  // =========================================================================
  // 3. BOOKMARKS HUB & PERSONAL STUDY NOTEBOOK STATE
  // =========================================================================
  const { bookmarks, removeBookmark, clearBookmarks, updateBookmarkNote } =
    useBookmarks();
  const { recentViews, clearAll: clearRecentViews } = useRecentViews();
  const literatureProgressCount = useMemo(() => {
    if (typeof window === 'undefined') return 0;
    try {
      const raw = window.localStorage.getItem('chronos_literature_reading_progress_v1');
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? Object.keys(parsed).length : 0;
    } catch {
      return 0;
    }
  }, [subTab]);
  const [notebookThesis, setNotebookThesis] = useState<string>(() =>
    readNotebookThesis()
  );

  const handleExportMarkdown = () => {
    const md = buildStudyNotebookMarkdown(bookmarks, notebookThesis);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-tay-lich-su-chronos-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openBookmarkItem = (b: BookmarkEntry) => {
    if (b.type === 'country') {
      const c = COUNTRY_BY_ID[b.id];
      if (c) onSelectCountry(c);
    } else if (b.type === 'war') {
      const w = ALL_WARS.find((x) => x.id === b.id);
      if (w) onSelectWar(w);
    } else if (b.type === 'commander') {
      const cmd = HISTORICAL_COMMANDERS.find((x) => x.id === b.id);
      if (cmd) onSelectCommander(cmd);
    } else if (b.type === 'wonder') {
      onNavigateTab('wonders');
    } else if (b.type === 'achievement') {
      onNavigateTab('achievements');
    }
  };

  return (
    <div className="space-y-7">
      {/* Top Banner + 3 Full-Width Symmetrical Sub-Tabs */}
      <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-[#0e221d] via-[#101625] to-[#090d16] p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="max-w-5xl">
          <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            Trung Tâm Khám Phá, Học Tập & Tủ Lưu Trữ Cá Nhân
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Ngày Này Năm Xưa • Đấu Trường Trắc Nghiệm • Tủ Hồ Sơ Đã Lưu
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Tra cứu các trận đánh và biến cố xảy ra đúng ngày hôm nay trong lịch sử, thử thách kiến thức
            qua câu hỏi sinh tự động từ kho dữ liệu xác thực, và quản lý tủ hồ sơ nghiên cứu của riêng bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => switchSubTab('on-this-day')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              subTab === 'on-this-day'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            Ngày Này Năm Xưa
          </button>

          <button
            type="button"
            onClick={() => switchSubTab('quiz')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              subTab === 'quiz'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Đố Vui Lịch Sử
          </button>

          <button
            type="button"
            onClick={() => switchSubTab('bookmarks')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer inline-flex items-center justify-center gap-2 ${
              subTab === 'bookmarks'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Star className="w-4 h-4" />
            Tủ Đã Lưu ({bookmarks.length})
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: ON THIS DAY IN HISTORY                                         */}
      {/* ===================================================================== */}
      {subTab === 'on-this-day' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase text-amber-300">
                Chọn Ngày & Tháng:
              </span>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(parseInt(e.target.value, 10))}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white"
              >
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    Ngày {d}
                  </option>
                ))}
              </select>

              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value, 10))}
                className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    Tháng {m}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setSelectedDay(now.getDate());
                  setSelectedMonth(now.getMonth() + 1);
                }}
                className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-bold text-emerald-200 cursor-pointer"
              >
                Hôm nay ({String(now.getDate()).padStart(2, '0')}/
                {String(now.getMonth() + 1).padStart(2, '0')})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-semibold">Ngày nổi bật:</span>
              {[
                { d: 16, m: 12, label: '16/12' },
                { d: 9, m: 4, label: '09/04 (Bạch Đằng)' },
                { d: 30, m: 4, label: '30/04' },
                { d: 7, m: 5, label: '07/05 (Điện Biên Phủ)' },
                { d: 6, m: 6, label: '06/06 (D-Day)' },
                { d: 2, m: 9, label: '02/09' },
                { d: 7, m: 12, label: '07/12 (Trân Châu Cảng)' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setSelectedDay(p.d);
                    setSelectedMonth(p.m);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400 text-slate-200 font-mono-num font-semibold transition cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Exact Day Matches */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-400" />
              Sự Kiện & Trận Đánh Đúng Ngày{' '}
              {String(selectedDay).padStart(2, '0')}/
              {String(selectedMonth).padStart(2, '0')} Trong Lịch Sử
            </h3>

            {matchedHistoricalEvents.exactDayEvents.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-300">
                Chưa có trận đánh ghi ngày chính xác{' '}
                <strong>
                  {String(selectedDay).padStart(2, '0')}/
                  {String(selectedMonth).padStart(2, '0')}
                </strong>{' '}
                — hãy xem các chiến dịch & cột mốc lớn diễn ra ngay trong{' '}
                <strong className="text-amber-300">Tháng {selectedMonth}</strong> ở bên dưới!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedHistoricalEvents.exactDayEvents.map((ev, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-amber-500/45 bg-gradient-to-br from-amber-950/35 to-[#0b101d] p-5 flex flex-col justify-between gap-3 shadow-lg"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold">
                          {ev.badge}
                        </span>
                        <span className="font-mono-num text-xs font-bold text-amber-300">
                          {ev.yearText}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                        {ev.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {ev.detail}
                      </p>
                    </div>

                    {ev.onOpen && (
                      <div>
                        <button
                          type="button"
                          onClick={ev.onOpen}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-400/50 text-xs font-extrabold transition cursor-pointer"
                        >
                          <span>{ev.openLabel || 'Xem hồ sơ'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Same Month Milestones */}
          {matchedHistoricalEvents.sameMonthEvents.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-sm sm:text-base font-extrabold text-sky-300 uppercase tracking-wider">
                Các Trận Đánh & Biến Cố Tiêu Biểu Khác Trong Tháng {selectedMonth}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {matchedHistoricalEvents.sameMonthEvents.map((ev, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-800 bg-[#0d1322] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[10px] font-bold">
                          {ev.badge}
                        </span>
                        <span className="text-[11px] font-mono-num text-amber-300 font-bold">
                          {ev.yearText}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-white leading-snug">
                        {ev.title}
                      </div>
                      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                        {ev.detail}
                      </p>
                    </div>
                    {ev.onOpen && (
                      <button
                        type="button"
                        onClick={ev.onOpen}
                        className="self-start text-xs font-bold text-amber-300 hover:underline cursor-pointer"
                      >
                        {ev.openLabel} →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: INTERACTIVE HISTORY & MILITARY QUIZ                            */}
      {/* ===================================================================== */}
      {subTab === 'quiz' && (
        <div className="space-y-5">
          {/* Scoreboard + Mode Filter */}
          <div className="rounded-2xl border border-slate-800 bg-[#0d121f] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tổng hợp Toàn diện' },
                  { id: 'heraldry', label: 'Quốc kỳ & Quốc huy' },
                  { id: 'commanders', label: 'Danh tướng & Chiến thuật' },
                  { id: 'wars-wonders', label: 'Chiến dịch & Kỳ quan' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectQuizCat(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    quizCat === c.id
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-500/40 text-emerald-300 font-mono-num">
                Đúng: {score}/{answeredCount}{' '}
                {answeredCount > 0
                  ? `(${Math.round((score / answeredCount) * 100)}%)`
                  : ''}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-300 font-mono-num">
                🔥 Chuỗi liên tiếp: {streak}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-purple-500/40 text-purple-300 font-mono-num">
                🏆 Kỷ lục: {bestStreak}
              </span>
            </div>
          </div>

          {/* Question Arena Card */}
          <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-b from-[#131b30] to-[#0a0f1c] p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold">
                <HelpCircle className="w-3.5 h-3.5" />
                {question.categoryLabel}
              </span>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Đổi câu hỏi khác
              </button>
            </div>

            {question.imageUrl && (
              <div className="flex flex-wrap items-center justify-center gap-5 py-2">
                <img
                  src={question.imageUrl}
                  alt="Hình gợi ý câu hỏi"
                  className="max-h-44 rounded-2xl object-contain bg-slate-950 border border-slate-700 p-2 shadow-lg"
                />
                {question.secondaryImageUrl && (
                  <div className="h-36 w-36 rounded-2xl bg-white/95 p-3 flex items-center justify-center shadow-lg">
                    <img
                      src={question.secondaryImageUrl}
                      alt="Quốc huy đối chiếu"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug">
                {question.prompt}
              </h3>
              <p className="text-xs sm:text-sm text-sky-300 font-medium">
                {question.hintSubtext}
              </p>
            </div>

            {/* 4 Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {question.options.map((opt, idx) => {
                const isAnswered = pickedOption !== null;
                const isCorrect = idx === question.correctIndex;
                const isChosen = idx === pickedOption;

                let btnStyle =
                  'bg-slate-950/90 hover:bg-slate-900 border-slate-700/90 hover:border-amber-400 text-slate-100';
                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle =
                      'bg-emerald-500/20 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/30';
                  } else if (isChosen) {
                    btnStyle =
                      'bg-rose-500/20 border-rose-400 text-rose-200';
                  } else {
                    btnStyle =
                      'bg-slate-950/50 border-slate-800 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleAnswer(idx)}
                    className={`text-left rounded-2xl border p-4 flex items-center justify-between gap-3 font-bold text-sm transition cursor-pointer ${btnStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono-num flex items-center justify-center shrink-0 text-amber-300">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {isAnswered && isChosen && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation & Next Action */}
            {pickedOption !== null && (
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                  pickedOption === question.correctIndex
                    ? 'bg-emerald-950/35 border-emerald-500/45'
                    : 'bg-rose-950/35 border-rose-500/45'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    {pickedOption === question.correctIndex
                      ? 'Chính xác tuyệt đối!'
                      : `Chưa chính xác — Đáp án đúng là: ${
                          question.options[question.correctIndex]
                        }`}
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                  >
                    Câu hỏi tiếp theo →
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {question.explanation}
                </p>

                {question.onInspectSource && (
                  <button
                    type="button"
                    onClick={question.onInspectSource}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline cursor-pointer"
                  >
                    {question.sourceButtonLabel || 'Mở hồ sơ gốc'} →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: PERSONAL SAVED BOOKMARKS & RESEARCH NOTEBOOK                   */}
      {/* ===================================================================== */}
      {subTab === 'bookmarks' && (
        <div className="rounded-3xl border border-slate-800 bg-[#0d121f] p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
                <span>
                  Tủ Hồ Sơ & Sổ Tay Ghi Chú Nghiên Cứu Cá Nhân ({bookmarks.length} mục đã lưu)
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Viết ghi chú phân tích riêng cho từng Quốc gia, Chiến dịch, Danh tướng đã lưu và tải trọn bộ Sổ tay nghiên cứu về máy dưới dạng Markdown (.md) hoặc PDF.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateTab('journeys')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-xs font-extrabold transition cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                6 Hành trình chuyên đề →
              </button>
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-200 hover:text-slate-950 border border-emerald-500/40 text-xs font-extrabold transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Tải Sổ tay (.md)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-500/40 text-xs font-extrabold transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Xuất PDF
              </button>
              {bookmarks.length > 0 && (
                <button
                  type="button"
                  onClick={clearBookmarks}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 text-xs font-bold transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Xóa danh sách
                </button>
              )}
            </div>
          </div>

          {/* Exploration & Reading Progress Summary + Recently Viewed */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
              <div className="text-lg font-bold font-mono-num text-amber-300">
                {bookmarks.length}
              </div>
              <div className="text-[11px] text-stone-400">Hồ sơ đã lưu trong tủ</div>
            </div>
            <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
              <div className="text-lg font-bold font-mono-num text-stone-100">
                {recentViews.length}
              </div>
              <div className="text-[11px] text-stone-400">Hồ sơ vừa xem gần đây</div>
            </div>
            <div className="rounded-lg border border-stone-800 bg-[#11100f] px-3.5 py-2.5">
              <div className="text-lg font-bold font-mono-num text-stone-100">
                {literatureProgressCount}
              </div>
              <div className="text-[11px] text-stone-400">Tác phẩm văn học đang đọc dở</div>
            </div>
          </div>

          {recentViews.length > 0 && (
            <div className="rounded-xl bg-[#11100f] border border-stone-800 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-stone-300">
                  Vừa xem gần đây ({recentViews.length})
                </span>
                <button
                  type="button"
                  onClick={clearRecentViews}
                  className="text-[11px] text-stone-500 hover:text-stone-200 cursor-pointer"
                >
                  Xóa lịch sử xem
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recentViews.slice(0, 12).map((rv) => (
                  <a
                    key={rv.key}
                    href={rv.path}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#191815] hover:bg-amber-500/15 border border-stone-800 hover:border-amber-500/45 text-xs text-stone-200 hover:text-amber-200 transition-colors"
                    title={rv.subtitle || rv.title}
                  >
                    <span className="truncate max-w-[200px]">{rv.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* General Research Thesis / Scratchpad */}
          <div className="rounded-2xl bg-slate-950/90 border border-amber-500/35 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FileEdit className="w-4 h-4" />
                Sổ Tay Đề Cương & Ghi Chú Tổng Hợp Chung (Tự động lưu trên trình duyệt)
              </span>
              <span className="text-[11px] text-emerald-300 font-semibold">
                ● Đã đồng bộ tự động
              </span>
            </div>
            <textarea
              rows={3}
              value={notebookThesis}
              onChange={(e) => {
                setNotebookThesis(e.target.value);
                writeNotebookThesis(e.target.value);
              }}
              placeholder="Nhập đề cương bài tiểu luận, câu hỏi nghiên cứu hoặc nhận xét so sánh xuyên thời đại của bạn tại đây..."
              className="w-full rounded-xl bg-slate-900/90 border border-slate-800 focus:border-amber-400 p-3 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none leading-relaxed"
            />
          </div>

          {bookmarks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-10 text-center space-y-3">
              <Star className="w-9 h-9 text-amber-400/70 mx-auto" />
              <div className="text-sm font-bold text-slate-200">
                Danh sách hồ sơ ghim hiện đang trống
              </div>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Khi đang xem chi tiết một Quốc gia, Chiến dịch Quân sự hoặc Tiểu sử Danh tướng, hãy nhấn nút{' '}
                <strong className="text-amber-300">★ Lưu hồ sơ</strong> ở góc trên cùng để ghim vào đây và viết ghi chú nghiên cứu riêng cho từng mục.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarks.map((b) => (
                <div
                  key={b.key}
                  className="rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-amber-400/50 p-4 flex flex-col justify-between gap-3 transition"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-extrabold uppercase">
                        {b.type === 'country' && (
                          <>
                            <Globe className="w-3 h-3" /> Quốc gia
                          </>
                        )}
                        {b.type === 'war' && (
                          <>
                            <Swords className="w-3 h-3" /> Chiến dịch
                          </>
                        )}
                        {b.type === 'commander' && (
                          <>
                            <Shield className="w-3 h-3" /> Danh tướng
                          </>
                        )}
                        {b.type !== 'country' &&
                          b.type !== 'war' &&
                          b.type !== 'commander' && <>★ Đã lưu</>}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeBookmark(b.key)}
                        title="Bỏ lưu mục này"
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-sm font-extrabold text-white leading-snug">
                      {b.title}
                    </div>
                    <div className="text-xs text-slate-400 line-clamp-2">
                      {b.subtitle}
                    </div>

                    {/* Personal Research Note Input per Bookmark */}
                    <div className="pt-1 space-y-1">
                      <label className="text-[10.5px] font-bold text-amber-300/90 flex items-center gap-1">
                        <FileEdit className="w-3 h-3" />
                        Ghi chú nghiên cứu riêng:
                      </label>
                      <textarea
                        rows={2}
                        value={b.note || ''}
                        onChange={(e) =>
                          updateBookmarkNote(b.key, e.target.value)
                        }
                        placeholder="Ghi chú luận điểm, năm tháng quan trọng hoặc nhận xét về hồ sơ này..."
                        className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-amber-400 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none leading-relaxed"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookmarkItem(b)}
                    className="self-start inline-flex items-center gap-1 text-xs font-extrabold text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    <span>Mở hồ sơ gốc</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

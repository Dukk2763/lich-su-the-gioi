import React, {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ALL_WARS } from '../data/wars';
import {
  CommanderProfile,
  HISTORICAL_COMMANDERS,
} from '../data/commanders';
import {
  CountryHistoryRecord,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { WORLD_WONDERS } from '../data/worldWonders';
import { HUMAN_ACHIEVEMENTS } from '../data/humanAchievements';
import { ARCHITECTURAL_WONDERS } from '../data/architecture';
import { CULTURAL_MILESTONES } from '../data/culture';
import { RELIGION_TRADITIONS } from '../data/religions';
import { getAllWorldGenealogyTrees } from '../data/worldDynastiesEngine';
import { HISTORICAL_TREATIES } from '../data/historicalTreaties';
import { HISTORICAL_CATACLYSMS } from '../data/pandemicsAndClimate';
import { ECONOMIC_HISTORY_RECORDS } from '../data/economicAndMonetaryHistory';
import { IMMORTAL_DOCUMENTS } from '../data/immortalDocuments';
import { CURATED_HISTORICAL_JOURNEYS } from '../data/curatedJourneys';
import { TACTICAL_BATTLE_SCENARIOS } from '../data/tacticalBattleScenarios';
import { HISTORICAL_CAPITALS } from '../data/historicalCapitals';
import { ESPIONAGE_AND_STRATAGEMS } from '../data/espionageAndStratagems';
import { HISTORICAL_LEXICON } from '../data/historicalLexicon';
import { WEAPONS_AND_DOCTRINES } from '../data/weaponsAndTactics';
import { FAMOUS_ARMIES } from '../data/famousArmies';
import { BATTLE_FORMATIONS } from '../data/battleFormations';
import { MILITARY_TREATISES } from '../data/militaryTreatises';
import { WORLD_LITERATURE_WORKS } from '../data/worldLiterature';
import { FLAG_REGISTRY } from '../data/warFlags';
import { HISTORICAL_EMPIRES } from '../data/historicalEmpires';
import { HISTORICAL_ROUTES } from '../data/tradeAndExplorationRoutes';
import { HISTORICAL_ERAS } from '../data/eras';
import { WarRecord } from '../types/history';
import { normalizeSearchVi } from '../utils/yearParser';
import { useRecentViews } from '../utils/recentHistory';
import {
  Activity,
  BookOpen,
  Coins,
  Compass,
  Crown,
  Crosshair,
  FileSignature,
  Gem,
  GitBranch,
  Globe,
  Landmark,
  Lightbulb,
  ScrollText,
  Search,
  Shield,
  Ship,
  Sparkles,
  Swords,
  UserCheck,
  X,
  ArrowRight,
  Calendar,
} from 'lucide-react';

export type OmniResultCategory =
  | 'all'
  | 'country'
  | 'ruler'
  | 'war'
  | 'battle'
  | 'commander'
  | 'army'
  | 'military-art'
  | 'genealogy'
  | 'weapon'
  | 'empire'
  | 'trade-route'
  | 'era'
  | 'treaty'
  | 'cataclysm'
  | 'economy'
  | 'document'
  | 'literature'
  | 'journey'
  | 'tactical-replay'
  | 'capital'
  | 'espionage'
  | 'lexicon'
  | 'wonder'
  | 'achievement'
  | 'architecture'
  | 'culture'
  | 'religion';

interface SearchResultItem {
  uid: string;
  category: Exclude<OmniResultCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  thumbUrl?: string;
  normTitle: string;
  normFull: string;
  onActivate: () => void;
}

interface GlobalOmniSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCountry: (country: CountryHistoryRecord) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onJumpToTab: (
    tab:
      | 'wonders'
      | 'achievements'
      | 'architecture'
      | 'culture'
      | 'religion'
      | 'genealogy'
      | 'treaties'
      | 'cataclysms'
      | 'economy'
      | 'documents'
      | 'journeys'
  ) => void;
  onNavigatePath?: (path: string) => void;
}

const CATEGORY_TABS: { id: OmniResultCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'ruler', label: 'Vua, Tổng thống & Nguyên thủ' },
  { id: 'commander', label: 'Danh tướng' },
  { id: 'army', label: 'Đội quân Huyền thoại' },
  { id: 'military-art', label: 'Binh pháp & Trận đồ' },
  { id: 'literature', label: 'Văn học Kinh điển' },
  { id: 'country', label: 'Quốc gia' },
  { id: 'war', label: 'Chiến dịch' },
  { id: 'battle', label: 'Trận đánh' },
  { id: 'tactical-replay', label: 'Sa bàn Diễn tiến' },
  { id: 'capital', label: 'Cố đô & Thiên đô' },
  { id: 'espionage', label: 'Tình báo & Mật mã' },
  { id: 'lexicon', label: 'Từ điển Quan chế' },
  { id: 'genealogy', label: 'Phả hệ & Sơ đồ Lãnh đạo' },
  { id: 'weapon', label: 'Vũ khí & Chiến thuật' },
  { id: 'empire', label: 'Đại Đế chế (Atlas)' },
  { id: 'trade-route', label: 'Giao thương & Hàng hải' },
  { id: 'era', label: 'Kỷ nguyên' },
  { id: 'treaty', label: 'Hòa ước & Hiệp ước' },
  { id: 'document', label: 'Chiếu, Hịch & Văn kiện' },
  { id: 'economy', label: 'Tiền tệ & Kinh tế' },
  { id: 'cataclysm', label: 'Đại dịch & Khí hậu' },
  { id: 'journey', label: 'Hành trình Chuyên đề' },
  { id: 'wonder', label: 'Kỳ quan' },
  { id: 'achievement', label: 'Thành tựu' },
  { id: 'architecture', label: 'Kiến trúc' },
  { id: 'religion', label: 'Tôn giáo' },
  { id: 'culture', label: 'Văn hóa' },
];

// Singleton module-level cache so re-opening Ctrl+K takes 0.0ms instead of re-indexing 15,000+ records
let latestOmniNavigateHandler:
  | ((path: string, fallback: () => void) => void)
  | null = null;
let CACHED_OMNI_INDEX_ITEMS: SearchResultItem[] | null = null;

export const GlobalOmniSearchModal: React.FC<GlobalOmniSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectCountry,
  onSelectWar,
  onSelectCommander,
  onJumpToTab,
  onNavigatePath,
}) => {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const { recentViews, clearAll: clearRecent } = useRecentViews();
  const [category, setCategory] = useState<OmniResultCategory>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  latestOmniNavigateHandler = (path: string, fallback: () => void) => {
    if (onNavigatePath) {
      onNavigatePath(path);
    } else {
      fallback();
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  // Build unified index once per browser session (0ms on all subsequent opens!)
  const indexItems = useMemo<SearchResultItem[]>(() => {
    if (CACHED_OMNI_INDEX_ITEMS) return CACHED_OMNI_INDEX_ITEMS;
    const items: SearchResultItem[] = [];

    const goPath = (path: string, fallback: () => void) => {
      latestOmniNavigateHandler?.(path, fallback);
    };

    // 1. Countries (242) + All Sequential Monarchs/Leaders (6,488+)
    for (const c of WORLD_COUNTRIES_HISTORY) {
      items.push({
        uid: `country:${c.id}`,
        category: 'country',
        categoryLabel: 'Quốc gia & Lãnh thổ',
        title: `${c.name} (${c.englishName})`,
        subtitle: `Thủ đô: ${c.capital} • ${c.subregion}`,
        badge: c.id,
        thumbUrl: c.flagUrl,
        normTitle: normalizeSearchVi(`${c.name} ${c.englishName} ${c.id}`),
        normFull: normalizeSearchVi(
          `${c.name} ${c.officialOrFullName} ${c.englishName} ${c.capital} ${c.subregion} ${c.feudalDynastiesSummary}`
        ),
        onActivate: () =>
          goPath(`/quoc-gia/${c.id}`, () => onSelectCountry(c)),
      });

      c.timeline.forEach((ms, mIdx) => {
        if (ms.dynasties && ms.dynasties.length > 0) {
          ms.dynasties.forEach((dyn, dIdx) => {
            dyn.monarchs.forEach((m, rIdx) => {
              items.push({
                uid: `ruler:${c.id}:${mIdx}:${dIdx}:${rIdx}`,
                category: 'ruler',
                categoryLabel: 'Hồ sơ Vua / Nguyên thủ (Quốc gia)',
                title: m.name,
                subtitle: `${c.name} • ${dyn.dynastyName} • ${m.title}`,
                badge: m.reign,
                thumbUrl: c.flagUrl,
                normTitle: normalizeSearchVi(m.name),
                normFull: normalizeSearchVi(
                  `${m.name} ${m.title} ${dyn.dynastyName} ${c.name} ${m.reign} ${m.achievement}`
                ),
                onActivate: () =>
                  goPath(
                    `/quoc-gia/${c.id}?moc=${mIdx}&trieu=${dIdx}&vua=${rIdx}`,
                    () => onSelectCountry(c)
                  ),
              });
            });
          });
        } else {
          ms.rulers.forEach((m, rIdx) => {
            items.push({
              uid: `ruler:${c.id}:${mIdx}:plain:${rIdx}`,
              category: 'ruler',
              categoryLabel: 'Hồ sơ Vua / Nguyên thủ (Quốc gia)',
              title: m.name,
              subtitle: `${c.name} • ${ms.eraOrDynastyName} • ${m.title}`,
              badge: m.reign,
              thumbUrl: c.flagUrl,
              normTitle: normalizeSearchVi(m.name),
              normFull: normalizeSearchVi(
                `${m.name} ${m.title} ${ms.eraOrDynastyName} ${c.name} ${m.reign} ${m.achievement}`
              ),
              onActivate: () =>
                goPath(
                  `/quoc-gia/${c.id}?moc=${mIdx}&trieu=plain&vua=${rIdx}`,
                  () => onSelectCountry(c)
                ),
            });
          });
        }
      });
    }

    // 2. Wars (67) + Key Battles (precision jump directly to exact battle card & map pin)
    for (const w of ALL_WARS) {
      items.push({
        uid: `war:${w.id}`,
        category: 'war',
        categoryLabel: 'Chiến dịch Quân sự',
        title: w.name,
        subtitle: `${w.belligerents.sideA.name} vs ${w.belligerents.sideB.name}`,
        badge: w.dateDisplay,
        normTitle: normalizeSearchVi(`${w.name} ${w.englishName}`),
        normFull: normalizeSearchVi(
          `${w.name} ${w.englishName} ${w.dateDisplay} ${w.region} ${w.belligerents.sideA.name} ${w.belligerents.sideB.name} ${w.outcome}`
        ),
        onActivate: () =>
          goPath(`/chien-tranh/${w.id}`, () => onSelectWar(w)),
      });

      w.keyBattles.forEach((b, bIdx) => {
        items.push({
          uid: `battle:${w.id}:${bIdx}`,
          category: 'battle',
          categoryLabel: 'Trận đánh Lịch sử (Trỏ bản đồ)',
          title: b.name,
          subtitle: `Thuộc: ${w.name} • ${b.combatants}`,
          badge: b.date,
          normTitle: normalizeSearchVi(b.name),
          normFull: normalizeSearchVi(
            `${b.name} ${b.date} ${b.combatants} ${b.summary} ${w.name}`
          ),
          onActivate: () =>
            goPath(`/chien-tranh/${w.id}?tran=${bIdx}`, () => onSelectWar(w)),
        });
      });
    }

    // 3. Commanders (831)
    for (const cmd of HISTORICAL_COMMANDERS) {
      items.push({
        uid: `cmd:${cmd.id}`,
        category: 'commander',
        categoryLabel: 'Danh tướng & Chỉ huy',
        title: cmd.name,
        subtitle: `${cmd.title} • ${cmd.allegiance}`,
        badge: cmd.lifespan,
        thumbUrl: cmd.portraitUrl,
        normTitle: normalizeSearchVi(`${cmd.name} ${cmd.originalOrAltName}`),
        normFull: normalizeSearchVi(
          `${cmd.name} ${cmd.originalOrAltName} ${cmd.title} ${cmd.allegiance} ${cmd.careerHighlight} ${cmd.tacticalSignature}`
        ),
        onActivate: () =>
          goPath(`/danh-tuong/${cmd.id}`, () => onSelectCommander(cmd)),
      });
    }

    // 4. World Wonders (30 — opens specific wonder dossier modal & map pin)
    for (const ww of WORLD_WONDERS) {
      items.push({
        uid: `wonder:${ww.id}`,
        category: 'wonder',
        categoryLabel: 'Kỳ quan Thế giới',
        title: ww.name,
        subtitle: `${ww.country} • ${ww.locationDisplay}`,
        badge: ww.dateBuiltOrAge.slice(0, 26),
        thumbUrl: ww.imageUrl,
        normTitle: normalizeSearchVi(`${ww.name} ${ww.nativeOrEnglishName}`),
        normFull: normalizeSearchVi(
          `${ww.name} ${ww.nativeOrEnglishName} ${ww.country} ${ww.summary}`
        ),
        onActivate: () =>
          goPath(`/ky-quan/${ww.id}`, () => onJumpToTab('wonders')),
      });
    }

    // 5. Human Achievements (20 — opens specific achievement dossier modal)
    for (const ach of HUMAN_ACHIEVEMENTS) {
      items.push({
        uid: `ach:${ach.id}`,
        category: 'achievement',
        categoryLabel: 'Thành tựu Nhân loại',
        title: ach.title,
        subtitle: `${ach.civilizationOrOrigin} • ${ach.pioneers.slice(0, 2).join(', ')}`,
        badge: ach.dateDisplay,
        thumbUrl: ach.imageUrl,
        normTitle: normalizeSearchVi(ach.title),
        normFull: normalizeSearchVi(
          `${ach.title} ${ach.subtitle} ${ach.civilizationOrOrigin} ${ach.pioneers.join(' ')} ${ach.summary}`
        ),
        onActivate: () =>
          goPath(`/thanh-tuu/${ach.id}`, () => onJumpToTab('achievements')),
      });
    }

    // 6. Architectural Masterpieces (16)
    for (const arch of ARCHITECTURAL_WONDERS) {
      items.push({
        uid: `arch:${arch.id}`,
        category: 'architecture',
        categoryLabel: 'Tuyệt tác Kiến trúc',
        title: arch.name,
        subtitle: `${arch.location.place}, ${arch.location.country} • ${arch.style}`,
        badge: arch.dateDisplay,
        normTitle: normalizeSearchVi(`${arch.name} ${arch.originalName}`),
        normFull: normalizeSearchVi(
          `${arch.name} ${arch.originalName} ${arch.location.country} ${arch.style} ${arch.description}`
        ),
        onActivate: () =>
          goPath(`/kien-truc/${arch.id}`, () => onJumpToTab('architecture')),
      });
    }

    // 7. Cultural Milestones (13)
    for (const cul of CULTURAL_MILESTONES) {
      items.push({
        uid: `cul:${cul.id}`,
        category: 'culture',
        categoryLabel: 'Lịch sử Văn hóa',
        title: cul.title,
        subtitle: `${cul.region} • ${cul.keyFigures.slice(0, 2).join(', ')}`,
        badge: cul.dateDisplay,
        normTitle: normalizeSearchVi(cul.title),
        normFull: normalizeSearchVi(
          `${cul.title} ${cul.region} ${cul.keyFigures.join(' ')} ${cul.summary}`
        ),
        onActivate: () =>
          goPath(`/van-hoa/${cul.id}`, () => onJumpToTab('culture')),
      });
    }

    // 8. Religions (12)
    for (const rel of RELIGION_TRADITIONS) {
      items.push({
        uid: `rel:${rel.id}`,
        category: 'religion',
        categoryLabel: 'Tín ngưỡng & Tôn giáo',
        title: rel.name,
        subtitle: `Phát tích: ${rel.origin.place} • Quy mô: ${rel.adherents2026}`,
        badge: rel.foundedDisplay,
        normTitle: normalizeSearchVi(`${rel.name} ${rel.originalTerm}`),
        normFull: normalizeSearchVi(
          `${rel.name} ${rel.originalTerm} ${rel.foundersOrProphets.join(' ')} ${rel.sacredTexts.join(' ')}`
        ),
        onActivate: () =>
          goPath(`/ton-giao/${rel.id}`, () => onJumpToTab('religion')),
      });
    }

    // 9. Global Royal Dynasties & Modern Leadership Trees (743 trees + every individual monarch/leader node!)
    for (const gen of getAllWorldGenealogyTrees()) {
      const isModern = gen.polityKind === 'modern-leadership';
      items.push({
        uid: `gen:${gen.id}`,
        category: 'genealogy',
        categoryLabel: isModern
          ? 'Sơ đồ Lãnh đạo Hiện đại'
          : 'Phả hệ Vương triều',
        title: `${gen.shortTitle} (${gen.countryName})`,
        subtitle: `${gen.title} • ${gen.nodes.length} vị`,
        badge: gen.periodDisplay,
        thumbUrl: gen.flagUrl,
        normTitle: normalizeSearchVi(
          `${gen.shortTitle} ${gen.title} ${gen.countryName}`
        ),
        normFull: normalizeSearchVi(
          `${gen.title} ${gen.shortTitle} ${gen.countryName} ${
            gen.capitalDisplay || ''
          } ${gen.nodes.map((n) => n.name).join(' ')}`
        ),
        onActivate: () =>
          goPath(
            `/pha-he-ke-vi/${gen.id}?quoc-gia=${gen.countryIso}`,
            () => onJumpToTab('genealogy')
          ),
      });

      for (const node of gen.nodes) {
        items.push({
          uid: `gen-node:${gen.id}:${node.id}`,
          category: 'genealogy',
          categoryLabel: isModern
            ? 'Nguyên thủ trong Sơ đồ Hiện đại'
            : 'Vua / Nhân vật trong Phả hệ',
          title: `${node.name} — ${gen.shortTitle}`,
          subtitle: `${gen.countryName} • ${
            node.throneOrder || 'Nhân vật'
          } • ${node.relationToParent}`,
          badge: node.reignOrRolePeriod,
          thumbUrl: node.portraitUrl || gen.flagUrl,
          normTitle: normalizeSearchVi(
            `${node.name} ${node.personalOrTempleName}`
          ),
          normFull: normalizeSearchVi(
            `${node.name} ${node.personalOrTempleName} ${
              node.throneOrder || ''
            } ${node.eraNames || ''} ${gen.shortTitle} ${gen.countryName} ${
              node.reignOrRolePeriod
            }`
          ),
          onActivate: () =>
            goPath(
              `/pha-he-ke-vi/${gen.id}?quoc-gia=${gen.countryIso}&nhan-vat=${node.id}`,
              () => onJumpToTab('genealogy')
            ),
        });
      }
    }

    // 9A2. Famous Armies & Elite Forces (28)
    for (const ar of FAMOUS_ARMIES) {
      items.push({
        uid: `army:${ar.id}`,
        category: 'army',
        categoryLabel: 'Đội quân Huyền thoại & Tinh nhuệ',
        title: ar.name,
        subtitle: `${ar.polityName} • ${ar.peakStrength}`,
        badge: ar.activePeriod,
        thumbUrl: ar.imageUrl,
        normTitle: normalizeSearchVi(`${ar.name} ${ar.originalName} ${ar.mottoOrNickname}`),
        normFull: normalizeSearchVi(
          `${ar.name} ${ar.originalName} ${ar.mottoOrNickname} ${ar.polityName} ${ar.unitStructure} ${ar.tacticalDoctrine} ${ar.signatureWeapons.join(' ')}`
        ),
        onActivate: () =>
          goPath(`/doi-quan-huyen-thoai/${ar.id}`, () => {}),
      });
    }

    // 9B. Weapons & Military Doctrines (16)
    for (const wp of WEAPONS_AND_DOCTRINES) {
      items.push({
        uid: `weapon:${wp.id}`,
        category: 'weapon',
        categoryLabel: 'Vũ khí & Học thuyết Chiến thuật',
        title: wp.title,
        subtitle: `${wp.originCivilizations} • ${wp.specs.coreUnit}`,
        badge: wp.periodDisplay,
        thumbUrl: wp.imageUrl,
        normTitle: normalizeSearchVi(`${wp.title} ${wp.subtitle}`),
        normFull: normalizeSearchVi(
          `${wp.title} ${wp.subtitle} ${wp.originCivilizations} ${wp.summary} ${wp.specs.counterMeasure}`
        ),
        onActivate: () =>
          goPath(`/vu-khi-chien-thuat/${wp.id}`, () => {}),
      });
    }

    // 9C. Great Historical Empires on Global Atlas (12)
    for (const emp of HISTORICAL_EMPIRES) {
      items.push({
        uid: `empire:${emp.id}`,
        category: 'empire',
        categoryLabel: 'Lãnh thổ Đại Đế chế (Atlas)',
        title: emp.name,
        subtitle: `Kinh đô: ${emp.capital.name} • Đỉnh cao: ${emp.peakAreaDisplay}`,
        badge: emp.periodDisplay,
        normTitle: normalizeSearchVi(`${emp.name} ${emp.nativeName}`),
        normFull: normalizeSearchVi(
          `${emp.name} ${emp.nativeName} ${emp.capital.name} ${emp.periodDisplay} ${emp.summary}`
        ),
        onActivate: () =>
          goPath(`/atlas-de-che/${emp.id}`, () => {}),
      });
    }

    // 9D. Trade, Maritime & Migration Routes (10)
    for (const rt of HISTORICAL_ROUTES) {
      items.push({
        uid: `route:${rt.id}`,
        category: 'trade-route',
        categoryLabel: 'Tuyến Giao thương & Hàng hải',
        title: rt.name,
        subtitle: `${rt.pioneersOrPowers} • ${rt.distanceDisplay}`,
        badge: rt.periodDisplay,
        normTitle: normalizeSearchVi(`${rt.name} ${rt.englishName}`),
        normFull: normalizeSearchVi(
          `${rt.name} ${rt.englishName} ${rt.pioneersOrPowers} ${rt.exchangedGoodsAndIdeas.join(' ')} ${rt.historicalImpact}`
        ),
        onActivate: () =>
          goPath(`/giao-thuong-tham-hiem/${rt.id}`, () => {}),
      });
    }

    // 9E. 8 Macro Historical Eras
    for (const era of HISTORICAL_ERAS) {
      items.push({
        uid: `era:${era.id}`,
        category: 'era',
        categoryLabel: 'Đại Kỷ nguyên Nhân loại',
        title: `Kỷ nguyên 0${era.order}: ${era.name}`,
        subtitle: era.subtitle,
        badge: era.periodDisplay,
        normTitle: normalizeSearchVi(`${era.name} ${era.shortName}`),
        normFull: normalizeSearchVi(
          `${era.name} ${era.shortName} ${era.periodDisplay} ${era.subtitle} ${era.summary}`
        ),
        onActivate: () =>
          goPath(`/ky-nguyen/${era.id}`, () => {}),
      });
    }

    // 10. Historical Treaties & Demarcations (16)
    for (const tr of HISTORICAL_TREATIES) {
      items.push({
        uid: `treaty:${tr.id}`,
        category: 'treaty',
        categoryLabel: 'Hòa ước & Địa chính trị',
        title: tr.name,
        subtitle: `${tr.signingLocation.name} • ${tr.signatories.slice(0, 3).join(', ')}`,
        badge: tr.signedDateDisplay,
        normTitle: normalizeSearchVi(`${tr.name} ${tr.englishOrOriginalName}`),
        normFull: normalizeSearchVi(
          `${tr.name} ${tr.englishOrOriginalName} ${tr.signingLocation.name} ${tr.signatories.join(' ')} ${tr.territorialAndGeopoliticalShift}`
        ),
        onActivate: () =>
          goPath(`/hiep-uoc-lich-su/${tr.id}`, () => onJumpToTab('treaties')),
      });
    }

    // 11. Pandemics, Cataclysms & Climate Shifts (14)
    for (const cat of HISTORICAL_CATACLYSMS) {
      items.push({
        uid: `cat:${cat.id}`,
        category: 'cataclysm',
        categoryLabel: 'Đại dịch & Khí hậu Lịch sử',
        title: cat.name,
        subtitle: `${cat.epicenter.name} • ${cat.casualtiesOrScaleEstimate}`,
        badge: cat.periodDisplay,
        normTitle: normalizeSearchVi(`${cat.name} ${cat.englishOrScientificName}`),
        normFull: normalizeSearchVi(
          `${cat.name} ${cat.englishOrScientificName} ${cat.causalAgentOrMechanism} ${cat.affectedRegionsDisplay} ${cat.historicalTurningPoint}`
        ),
        onActivate: () =>
          goPath(`/dai-dich-khi-hau/${cat.id}`, () => onJumpToTab('cataclysms')),
      });
    }

    // 12. Monetary & Economic History Milestones (16)
    for (const eco of ECONOMIC_HISTORY_RECORDS) {
      items.push({
        uid: `eco:${eco.id}`,
        category: 'economy',
        categoryLabel: 'Lịch sử Tiền tệ & Kinh tế',
        title: eco.title,
        subtitle: `${eco.originRegion} • ${eco.monetaryFormOrInstrument}`,
        badge: eco.periodDisplay,
        normTitle: normalizeSearchVi(`${eco.title} ${eco.englishSubtitle}`),
        normFull: normalizeSearchVi(
          `${eco.title} ${eco.englishSubtitle} ${eco.originRegion} ${eco.monetaryFormOrInstrument} ${eco.mechanismAndInnovation}`
        ),
        onActivate: () =>
          goPath(`/kinh-te-tien-te/${eco.id}`, () => onJumpToTab('economy')),
      });
    }

    // 13. Immortal Primary Documents, Edicts & Proclamations (14)
    for (const doc of IMMORTAL_DOCUMENTS) {
      items.push({
        uid: `doc:${doc.id}`,
        category: 'document',
        categoryLabel: 'Chiếu, Hịch & Tuyên ngôn',
        title: doc.title,
        subtitle: `${doc.authorOrIssuer} • ${doc.placeOfProclamation}`,
        badge: doc.dateDisplay,
        normTitle: normalizeSearchVi(`${doc.title} ${doc.originalTitleOrSubtitle}`),
        normFull: normalizeSearchVi(
          `${doc.title} ${doc.originalTitleOrSubtitle} ${doc.authorOrIssuer} ${doc.placeOfProclamation} ${doc.immortalExcerpts.join(' ')}`
        ),
        onActivate: () =>
          goPath(`/van-kien-lich-su/${doc.id}`, () => onJumpToTab('documents')),
      });
    }

    // 14. Curated Historical Journeys (6)
    for (const jn of CURATED_HISTORICAL_JOURNEYS) {
      items.push({
        uid: `journey:${jn.id}`,
        category: 'journey',
        categoryLabel: 'Hành trình Lịch sử Chuyên đề',
        title: jn.title,
        subtitle: `${jn.themeBadge} • ${jn.stops.length} chặng (~${jn.estimatedMinutes} phút)`,
        badge: `${jn.stops.length} chặng`,
        normTitle: normalizeSearchVi(`${jn.title} ${jn.subtitle}`),
        normFull: normalizeSearchVi(
          `${jn.title} ${jn.subtitle} ${jn.overview} ${jn.stops.map((s) => s.title).join(' ')}`
        ),
        onActivate: () =>
          goPath(`/hanh-trinh-lich-su/${jn.id}`, () => onJumpToTab('journeys')),
      });
    }

    // 15. Tactical Multi-Phase Battle Replay Scenarios (12)
    for (const sc of TACTICAL_BATTLE_SCENARIOS) {
      items.push({
        uid: `replay:${sc.id}`,
        category: 'tactical-replay',
        categoryLabel: 'Sa bàn Tái hiện Trận đánh',
        title: sc.title,
        subtitle: `${sc.sideAName} vs ${sc.sideBName} • ${sc.phases.length} pha chiến thuật`,
        badge: sc.dateDisplay,
        normTitle: normalizeSearchVi(`${sc.title} ${sc.shortTitle}`),
        normFull: normalizeSearchVi(
          `${sc.title} ${sc.shortTitle} ${sc.dateDisplay} ${sc.sideAName} ${sc.sideACommander} ${sc.sideBName} ${sc.sideBCommander} ${sc.decisiveFactor}`
        ),
        onActivate: () =>
          goPath(`/sa-ban-tran-danh/${sc.id}`, () => {}),
      });
    }

    // 16. Historical Capitals & Imperial Cities (25)
    for (const cap of HISTORICAL_CAPITALS) {
      items.push({
        uid: `capital:${cap.id}`,
        category: 'capital',
        categoryLabel: 'Cố đô & Kinh đô Lịch sử',
        title: cap.name,
        subtitle: `${cap.modernLocation} • ${cap.ancientNames}`,
        badge: cap.activePeriod,
        normTitle: normalizeSearchVi(`${cap.name} ${cap.ancientNames}`),
        normFull: normalizeSearchVi(
          `${cap.name} ${cap.ancientNames} ${cap.modernLocation} ${cap.dynastiesHosted.join(' ')} ${cap.urbanAndDefenseArchitecture}`
        ),
        onActivate: () =>
          goPath(`/co-do-lich-su/${cap.id}`, () => {}),
      });
    }

    // 17. Espionage, Cryptography & Military Stratagems (19)
    for (const esp of ESPIONAGE_AND_STRATAGEMS) {
      items.push({
        uid: `esp:${esp.id}`,
        category: 'espionage',
        categoryLabel: 'Tình báo, Mật mã & Mưu lược',
        title: esp.title,
        subtitle: esp.codenameOrStratagem,
        badge: esp.periodDisplay,
        normTitle: normalizeSearchVi(`${esp.title} ${esp.codenameOrStratagem}`),
        normFull: normalizeSearchVi(
          `${esp.title} ${esp.codenameOrStratagem} ${esp.keyFigures.join(' ')} ${esp.mechanismAndExecution}`
        ),
        onActivate: () =>
          goPath(`/tinh-bao-muu-luoc/${esp.id}`, () => {}),
      });
    }

    // 18. Historical Lexicon: Titles, Court Institutions & Doctrines (28)
    for (const lx of HISTORICAL_LEXICON) {
      items.push({
        uid: `lexicon:${lx.id}`,
        category: 'lexicon',
        categoryLabel: 'Từ điển Quan chế & Học thuyết',
        title: lx.term,
        subtitle: `${lx.hanVietOrOrigin} • ${lx.eraScope}`,
        badge: 'Từ điển',
        normTitle: normalizeSearchVi(`${lx.term} ${lx.hanVietOrOrigin}`),
        normFull: normalizeSearchVi(
          `${lx.term} ${lx.hanVietOrOrigin} ${lx.coreDefinition} ${lx.hierarchyOrComparison}`
        ),
        onActivate: () =>
          goPath(`/tu-dien-lich-su/${lx.id}`, () => {}),
      });
    }

    // 19. Battle Formations & 3-Phase Tactical Arrays (24)
    for (const fm of BATTLE_FORMATIONS) {
      const fl = FLAG_REGISTRY[fm.flagCode];
      items.push({
        uid: `formation:${fm.id}`,
        category: 'military-art',
        categoryLabel: 'Chiến thuật Bày trận & Trận đồ',
        title: fm.name,
        subtitle: `${fm.originAndStrategists} • ${fm.idealTerrain}`,
        badge: fm.activePeriod,
        thumbUrl: fl?.url,
        normTitle: normalizeSearchVi(
          `${fm.name} ${fm.shortName} ${fm.originalOrAltName}`
        ),
        normFull: normalizeSearchVi(
          `${fm.name} ${fm.shortName} ${fm.originalOrAltName} ${fm.originAndStrategists} ${fm.corePrinciple} ${fm.formationStructure} ${fm.weaknessesAndCounters}`
        ),
        onActivate: () =>
          goPath(`/binh-phap-tran-do/${fm.id}`, () => {}),
      });
    }

    // 20. Immortal Military Treatises / Arts of War (24)
    for (const tr of MILITARY_TREATISES) {
      const fl = FLAG_REGISTRY[tr.flagCode];
      items.push({
        uid: `treatise:${tr.id}`,
        category: 'military-art',
        categoryLabel: 'Bộ Binh pháp & Lý luận Quân sự',
        title: tr.title,
        subtitle: `${tr.author} • ${tr.polityOrCivilization}`,
        badge: tr.composedPeriod,
        thumbUrl: fl?.url,
        normTitle: normalizeSearchVi(
          `${tr.title} ${tr.shortName} ${tr.originalTitle} ${tr.author}`
        ),
        normFull: normalizeSearchVi(
          `${tr.title} ${tr.shortName} ${tr.originalTitle} ${tr.author} ${tr.polityOrCivilization} ${tr.immortalMaxim} ${tr.corePhilosophy} ${tr.structureAndChapters}`
        ),
        onActivate: () =>
          goPath(`/binh-phap-tran-do/${tr.id}`, () => {}),
      });
    }

    // 21. World Literature & Classic Novels (40 Masterpieces with Full-Text Reader)
    for (const lit of WORLD_LITERATURE_WORKS) {
      items.push({
        uid: `literature:${lit.id}`,
        category: 'literature',
        categoryLabel: 'Văn học & Tiểu thuyết Kinh điển',
        title: lit.title,
        subtitle: `${lit.author} • ${lit.countryOrCivilization} (${lit.publishedPeriod})`,
        badge: `${lit.chapterCountDisplay}`,
        thumbUrl: lit.coverUrl,
        normTitle: normalizeSearchVi(
          `${lit.shortName} ${lit.title} ${lit.originalTitle} ${lit.author}`
        ),
        normFull: normalizeSearchVi(
          `${lit.shortName} ${lit.title} ${lit.originalTitle} ${lit.author} ${lit.countryOrCivilization} ${lit.genre} ${lit.historicalContext} ${lit.plotAndThemesSummary} ${lit.literaryAndHistoricalImpact}`
        ),
        onActivate: () =>
          goPath(`/van-hoc-kinh-dien/${lit.id}`, () => {}),
      });
    }

    CACHED_OMNI_INDEX_ITEMS = items;
    return items;
  }, []);

  const results = useMemo(() => {
    const qNorm = normalizeSearchVi(deferredQuery);
    const pool =
      category === 'all'
        ? indexItems
        : indexItems.filter((it) => it.category === category);

    if (!qNorm) {
      // Curated showcase when search input is empty
      const curatedUids = [
        'country:VNM',
        'literature:tam-quoc-dien-nghia',
        'literature:truyen-kieu',
        'cmd:tran-hung-dao',
        'gen:mng-golden-horde-jochi',
        'war:han-xiongnu-war',
        'war:jingnan-campaign',
        'war:pearl-harbor-pacific-opening',
        'wonder:wonder-ha-long-bay',
        'ach:ach-stone-tools-fire',
        'arch:gem-2025-sagrada-familia-2026',
      ];
      if (category !== 'all') return pool.slice(0, 35);
      const picks = pool.filter(
        (p) =>
          curatedUids.includes(p.uid) ||
          p.title.includes('Trần Hưng Đạo') ||
          p.title.includes('Tần Thủy Hoàng') ||
          p.title.includes('Lê Thánh Tông') ||
          p.title.includes('Hoắc Khứ Bệnh')
      );
      return picks.slice(0, 24);
    }

    const tokens = qNorm.split(' ').filter(Boolean);
    const scored: { item: SearchResultItem; score: number }[] = [];

    for (const it of pool) {
      let matchedAll = true;
      for (const tok of tokens) {
        if (!it.normFull.includes(tok)) {
          matchedAll = false;
          break;
        }
      }
      if (!matchedAll) continue;

      let score = 10;
      if (it.normTitle === qNorm) score += 120;
      else if (it.normTitle.startsWith(qNorm)) score += 80;
      else if (it.normTitle.includes(qNorm)) score += 50;

      // Slight priority boost for primary top-level records
      if (it.category === 'country' || it.category === 'war' || it.category === 'commander') {
        score += 8;
      }

      scored.push({ item: it, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 45).map((s) => s.item);
  }, [deferredQuery, category, indexItems]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, category]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) =>
          results.length > 0 ? (prev + 1) % results.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        results[activeIdx].onActivate();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, results, activeIdx, onClose]);

  if (!isOpen) return null;

  const renderCategoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'country':
        return <Globe className="w-4 h-4 text-amber-400" />;
      case 'ruler':
        return <Crown className="w-4 h-4 text-yellow-300" />;
      case 'war':
        return <Swords className="w-4 h-4 text-rose-400" />;
      case 'battle':
        return <Crosshair className="w-4 h-4 text-orange-400" />;
      case 'commander':
        return <Shield className="w-4 h-4 text-sky-400" />;
      case 'wonder':
        return <Gem className="w-4 h-4 text-violet-400" />;
      case 'achievement':
        return <Lightbulb className="w-4 h-4 text-cyan-400" />;
      case 'architecture':
        return <Landmark className="w-4 h-4 text-blue-400" />;
      case 'culture':
        return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 'religion':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'genealogy':
        return <GitBranch className="w-4 h-4 text-amber-300" />;
      case 'weapon':
        return <Swords className="w-4 h-4 text-rose-300" />;
      case 'empire':
        return <Crown className="w-4 h-4 text-amber-400" />;
      case 'trade-route':
        return <Ship className="w-4 h-4 text-cyan-300" />;
      case 'era':
        return <Calendar className="w-4 h-4 text-emerald-300" />;
      case 'treaty':
        return <FileSignature className="w-4 h-4 text-teal-400" />;
      case 'cataclysm':
        return <Activity className="w-4 h-4 text-rose-400" />;
      case 'economy':
        return <Coins className="w-4 h-4 text-yellow-400" />;
      case 'document':
        return <ScrollText className="w-4 h-4 text-orange-300" />;
      case 'journey':
        return <Compass className="w-4 h-4 text-emerald-300" />;
      case 'tactical-replay':
        return <Crosshair className="w-4 h-4 text-rose-400" />;
      case 'capital':
        return <Landmark className="w-4 h-4 text-amber-300" />;
      case 'espionage':
        return <Shield className="w-4 h-4 text-cyan-300" />;
      case 'army':
        return <Shield className="w-4 h-4 text-amber-400" />;
      case 'military-art':
        return <Compass className="w-4 h-4 text-emerald-400" />;
      case 'literature':
        return <BookOpen className="w-4 h-4 text-amber-300" />;
      case 'lexicon':
        return <BookOpen className="w-4 h-4 text-violet-300" />;
      default:
        return <UserCheck className="w-4 h-4 text-slate-300" />;
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-8 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl mt-2 sm:mt-6 rounded-xl border border-stone-700/90 bg-[#151412] shadow-2xl overflow-hidden"
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-stone-800 bg-[#181715] flex items-center gap-3">
          <Search className="w-4 h-4 text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm quốc gia, chiến dịch, danh tướng, vua chúa, tác phẩm văn học (hỗ trợ không dấu)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-stone-100 placeholder:text-stone-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-2 py-1 rounded-md bg-stone-800 text-xs text-stone-300 hover:text-white cursor-pointer"
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
            title="Đóng (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="px-4 py-2.5 bg-[#121110] border-b border-stone-800 flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                category === tab.id
                  ? 'bg-amber-500/15 text-amber-200 border-amber-500/45'
                  : 'bg-[#191815] text-stone-400 border-stone-800 hover:border-stone-700 hover:text-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {!query && recentViews.length > 0 && (
            <div className="mb-3 pb-3 border-b border-stone-800 space-y-1.5">
              <div className="px-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Vừa xem gần đây ({recentViews.length})
                </span>
                <button
                  type="button"
                  onClick={clearRecent}
                  className="text-[11px] text-stone-500 hover:text-stone-300 cursor-pointer"
                >
                  Xóa lịch sử
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 px-1">
                {recentViews.slice(0, 8).map((rv) => (
                  <button
                    key={rv.key}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigatePath?.(rv.path);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1a1916] hover:bg-amber-500/15 border border-stone-800 hover:border-amber-500/45 text-xs text-stone-200 hover:text-amber-200 transition-colors cursor-pointer max-w-[240px]"
                    title={rv.subtitle || rv.title}
                  >
                    <span className="truncate font-medium">{rv.title}</span>
                    <ArrowRight className="w-3 h-3 text-stone-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!query && (
            <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
              Gợi ý tra cứu nhanh ({indexItems.length.toLocaleString('vi-VN')} mục dữ liệu được lập chỉ mục)
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">
              Không tìm thấy kết quả khớp với "{query}". Hãy thử từ khóa ngắn hơn hoặc chuyển bộ lọc sang "Tất cả".
            </div>
          ) : (
            results.map((res, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={res.uid}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={res.onActivate}
                  className={`w-full text-left rounded-2xl p-3 flex items-center justify-between gap-3 border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400/60'
                      : 'bg-slate-950/60 border-slate-800/70 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {res.thumbUrl ? (
                      <img
                        src={res.thumbUrl}
                        alt={res.title}
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-10 rounded-xl object-cover border border-slate-700 shrink-0 bg-slate-900"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                        {renderCategoryIcon(res.category)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                          {renderCategoryIcon(res.category)}
                          {res.categoryLabel}
                        </span>
                        <span className="text-sm font-extrabold text-white truncate">
                          {res.title}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 truncate mt-0.5">
                        {res.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono-num text-amber-300 max-w-[170px] truncate">
                      {res.badge}
                    </span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Hint */}
        <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>
            Phím tắt: <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">↑</kbd>{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">↓</kbd> di chuyển •{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">Enter</kbd> mở hồ sơ •{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">Esc</kbd> đóng
          </span>
          <span className="text-amber-300/90 font-semibold">
            Tìm & trỏ thẳng tới đúng vị trí dữ liệu trên 242 Quốc gia • 748 Phả hệ & Sơ đồ Lãnh đạo • 831 Danh tướng • 67 Chiến dịch
          </span>
        </div>
      </div>
    </div>
  );
};

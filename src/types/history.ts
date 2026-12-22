export type EraId =
  | 'stone-age'
  | 'bronze-river'
  | 'classical'
  | 'medieval'
  | 'early-modern'
  | 'industrial-19c'
  | 'twentieth-century'
  | 'twenty-first-century';

export type WarScale = 'micro' | 'regional' | 'major' | 'world';

export interface EraTimelineEvent {
  yearDisplay: string;
  yearNumeric: number;
  category: 'war' | 'culture' | 'architecture' | 'religion' | 'politics';
  title: string;
  detail: string;
}

export interface HistoricalEra {
  id: EraId;
  order: number;
  name: string;
  shortName: string;
  subtitle: string;
  periodDisplay: string;
  startYear: number;
  endYear: number;
  accentHex: string;
  worldPopulation: string;
  dominantTech: string;
  militaryParadigm: string;
  summary: string;
  subPeriods: {
    name: string;
    range: string;
    highlights: string;
  }[];
  timelineEvents: EraTimelineEvent[];
}

export interface BattlePoint {
  name: string;
  date: string;
  lat: number;
  lng: number;
  combatants: string;
  casualties: string;
  summary: string;
}

export interface TheaterZone {
  name: string;
  lat: number;
  lng: number;
  radiusKm: number;
  side: 'A' | 'B' | 'contested';
  description: string;
}

export interface TacticalMovement {
  label: string;
  from: [number, number];
  waypoints?: [number, number][];
  to: [number, number];
  side: 'A' | 'B';
  year?: string;
}

export interface FrontlinePath {
  label: string;
  coordinates: [number, number][];
  color?: string;
}

export interface WarBelligerent {
  name: string;
  badge: string;
  commanders: string[];
  troopStrength: string;
  casualties: string;
  equipmentLosses?: string;
}

export interface WarRecord {
  id: string;
  name: string;
  englishName: string;
  eraId: EraId;
  scale: WarScale;
  region: string;
  startYear: number;
  endYear: number;
  dateDisplay: string;
  durationDisplay: string;
  durationDays: number;
  status: 'concluded' | 'ongoing-2026' | 'ceasefire-fragile';
  belligerents: {
    sideA: WarBelligerent;
    sideB: WarBelligerent;
  };
  stats: {
    totalTroopsMobilized: string;
    troopsNumeric: number;
    totalDeathsEstimate: string;
    deathsNumeric: number;
    civilianToll: string;
    materialAndEconomicCost: string;
    dailyDeathRateEstimate: string;
  };
  weaponsAndTactics: string[];
  causes: string;
  phases: {
    phaseTitle: string;
    period: string;
    description: string;
  }[];
  outcome: string;
  historicalImpact: string;
  keyBattles: BattlePoint[];
  mapConfig: {
    center: [number, number];
    zoom: number;
    theaters: TheaterZone[];
    movements: TacticalMovement[];
    frontline?: FrontlinePath;
  };
}

export interface CulturalMilestone {
  id: string;
  title: string;
  subtitle: string;
  eraId: EraId;
  dateDisplay: string;
  yearNumeric: number;
  region: string;
  domain:
    | 'writing-knowledge'
    | 'philosophy-science'
    | 'art-literature'
    | 'trade-society'
    | 'digital-ai';
  originLocation: {
    name: string;
    lat: number;
    lng: number;
  };
  keyFigures: string[];
  coreBreakthroughs: string[];
  quantitativeFacts: { label: string; value: string }[];
  summary: string;
  lastingLegacy: string;
}

export interface ArchitecturalWonder {
  id: string;
  name: string;
  originalName: string;
  eraId: EraId;
  dateDisplay: string;
  yearNumeric: number;
  civilization: string;
  style: string;
  location: {
    place: string;
    country: string;
    lat: number;
    lng: number;
  };
  specs: {
    height: string;
    dimensionsOrArea: string;
    materials: string;
    constructionTime: string;
    workforce: string;
    currentStatus: string;
  };
  structuralInnovations: string[];
  culturalReligiousContext: string;
  description: string;
}

export interface ReligionTradition {
  id: string;
  name: string;
  originalTerm: string;
  eraId: EraId;
  foundedDisplay: string;
  yearNumeric: number;
  category:
    | 'primal-animist'
    | 'polytheism-ancient'
    | 'dharmic'
    | 'east-asian'
    | 'abrahamic'
    | 'modern-ethics';
  origin: {
    place: string;
    lat: number;
    lng: number;
  };
  foundersOrProphets: string[];
  sacredTexts: string[];
  adherents2026: string;
  adherentsNumeric: number;
  branches: {
    name: string;
    period: string;
    note: string;
  }[];
  coreBeliefs: string[];
  sacredArchitectureAndSymbols: string;
  historicalAndWarConnection: string;
}

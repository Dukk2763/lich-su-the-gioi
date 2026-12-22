import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  closePool,
  ensureReady,
  getDatabaseStatus,
  getPool,
  invalidateChronosCache,
  SCHEMA_NAME,
} from '../server/worldHistoryDb.mjs';

import { HISTORICAL_ERAS } from '../src/data/eras';
import { ALL_WARS } from '../src/data/wars';
import { FLAG_REGISTRY, getFlagsForWarSide } from '../src/data/warFlags';
import { HISTORICAL_COMMANDERS } from '../src/data/commanders';
import { WORLD_COUNTRIES_HISTORY } from '../src/data/worldCountriesHistory';
import { getAllWorldGenealogyTrees } from '../src/data/worldDynastiesEngine';
import { TACTICAL_BATTLE_SCENARIOS } from '../src/data/tacticalBattleScenarios';
import {
  CAPITAL_MIGRATION_CHAINS,
  HISTORICAL_CAPITALS,
} from '../src/data/historicalCapitals';
import { WEAPONS_AND_DOCTRINES } from '../src/data/weaponsAndTactics';
import { FAMOUS_ARMIES } from '../src/data/famousArmies';
import { MILITARY_TREATISES } from '../src/data/militaryTreatises';
import { BATTLE_FORMATIONS } from '../src/data/battleFormations';
import { WORLD_LITERATURE_WORKS } from '../src/data/worldLiterature';
import { HISTORICAL_EMPIRES } from '../src/data/historicalEmpires';
import { HISTORICAL_ROUTES } from '../src/data/tradeAndExplorationRoutes';
import { WORLD_WONDERS } from '../src/data/worldWonders';
import { HUMAN_ACHIEVEMENTS } from '../src/data/humanAchievements';
import { ARCHITECTURAL_WONDERS } from '../src/data/architecture';
import { CULTURAL_MILESTONES } from '../src/data/culture';
import { RELIGION_TRADITIONS } from '../src/data/religions';
import { HISTORICAL_TREATIES } from '../src/data/historicalTreaties';
import { HISTORICAL_CATACLYSMS } from '../src/data/pandemicsAndClimate';
import { ECONOMIC_HISTORY_RECORDS } from '../src/data/economicAndMonetaryHistory';
import { IMMORTAL_DOCUMENTS } from '../src/data/immortalDocuments';
import { CURATED_HISTORICAL_JOURNEYS } from '../src/data/curatedJourneys';
import { ESPIONAGE_AND_STRATAGEMS } from '../src/data/espionageAndStratagems';
import { HISTORICAL_LEXICON } from '../src/data/historicalLexicon';
import {
  CULTURE_MEDIA_CATALOG,
  RELIGION_MEDIA_CATALOG,
  WAR_MEDIA_CATALOG,
  WONDER_MEDIA_CATALOG,
} from '../src/data/mediaCatalog';

async function batchUpsert(
  client: any,
  table: string,
  columns: string[],
  rows: Record<string, any>[],
  jsonCols = new Set<string>(),
  overwrite = true
): Promise<number> {
  if (!rows.length) return 0;
  const colList = columns.join(', ');
  const chunkSize = Math.max(1, Math.floor(3800 / columns.length));
  let total = 0;

  const updateClause = overwrite
    ? 'ON CONFLICT (id) DO UPDATE SET ' +
      columns
        .filter((c) => c !== 'id')
        .map((c) => `${c} = EXCLUDED.${c}`)
        .concat(['updated_at = NOW()'])
        .join(', ')
    : 'ON CONFLICT (id) DO NOTHING';

  for (let start = 0; start < rows.length; start += chunkSize) {
    const chunk = rows.slice(start, start + chunkSize);
    const values: any[] = [];
    const valueGroups = chunk.map((row, rIdx) => {
      const base = rIdx * columns.length;
      const placeholders = columns.map((col, cIdx) => {
        const val = row[col];
        if (jsonCols.has(col)) {
          values.push(JSON.stringify(val ?? null));
          return `$${base + cIdx + 1}::jsonb`;
        }
        values.push(val ?? '');
        return `$${base + cIdx + 1}`;
      });
      return `(${placeholders.join(', ')})`;
    });
    const sql = `INSERT INTO ${SCHEMA_NAME}.${table} (${colList}) VALUES ${valueGroups.join(
      ', '
    )} ${updateClause}`;
    await client.query(sql, values);
    total += chunk.length;
  }
  return total;
}

export async function seedAllWorldHistory({ overwrite = true } = {}) {
  const startedAt = Date.now();
  await ensureReady();
  const pool = getPool();
  if (!pool) {
    throw new Error('Không tìm thấy cấu hình kết nối PostgreSQL.');
  }

  const client = await pool.connect();
  const summary: Record<string, number> = {};

  try {
    await client.query('BEGIN');
    await client.query(`SET LOCAL search_path TO ${SCHEMA_NAME}`);

    // 1. Historical Eras (8)
    const eraRows = HISTORICAL_ERAS.map((e) => ({
      id: e.id,
      order_no: e.order,
      name: e.name,
      short_name: e.shortName,
      subtitle: e.subtitle,
      period_display: e.periodDisplay,
      start_year: e.startYear,
      end_year: e.endYear,
      accent_hex: e.accentHex,
      world_population: e.worldPopulation,
      dominant_tech: e.dominantTech,
      military_paradigm: e.militaryParadigm,
      summary: e.summary,
      sub_periods: e.subPeriods,
      timeline_events: e.timelineEvents,
    }));
    summary.historical_eras = await batchUpsert(
      client,
      'historical_eras',
      [
        'id',
        'order_no',
        'name',
        'short_name',
        'subtitle',
        'period_display',
        'start_year',
        'end_year',
        'accent_hex',
        'world_population',
        'dominant_tech',
        'military_paradigm',
        'summary',
        'sub_periods',
        'timeline_events',
      ],
      eraRows,
      new Set(['sub_periods', 'timeline_events']),
      overwrite
    );

    // 2. Wars (100) + 3. War Battles (295+)
    const warRows = ALL_WARS.map((w) => ({
      id: w.id,
      name: w.name,
      english_name: w.englishName,
      era_id: w.eraId,
      scale: w.scale,
      region: w.region,
      start_year: w.startYear,
      end_year: w.endYear,
      date_display: w.dateDisplay,
      duration_display: w.durationDisplay,
      duration_days: w.durationDays || 0,
      status: w.status,
      side_a_name: w.belligerents.sideA.name,
      side_b_name: w.belligerents.sideB.name,
      troops_numeric: Math.round(w.stats.troopsNumeric || 0),
      deaths_numeric: Math.round(w.stats.deathsNumeric || 0),
      total_troops_mobilized: w.stats.totalTroopsMobilized,
      total_deaths_estimate: w.stats.totalDeathsEstimate,
      outcome: w.outcome,
      historical_impact: w.historicalImpact,
      causes: w.causes,
      belligerents: w.belligerents,
      stats: w.stats,
      weapons_and_tactics: w.weaponsAndTactics,
      phases: w.phases,
      key_battles: w.keyBattles,
      map_config: w.mapConfig,
      flags: {
        sideA: getFlagsForWarSide(w.id, 'sideA'),
        sideB: getFlagsForWarSide(w.id, 'sideB'),
      },
    }));
    summary.wars = await batchUpsert(
      client,
      'wars',
      [
        'id',
        'name',
        'english_name',
        'era_id',
        'scale',
        'region',
        'start_year',
        'end_year',
        'date_display',
        'duration_display',
        'duration_days',
        'status',
        'side_a_name',
        'side_b_name',
        'troops_numeric',
        'deaths_numeric',
        'total_troops_mobilized',
        'total_deaths_estimate',
        'outcome',
        'historical_impact',
        'causes',
        'belligerents',
        'stats',
        'weapons_and_tactics',
        'phases',
        'key_battles',
        'map_config',
        'flags',
      ],
      warRows,
      new Set([
        'belligerents',
        'stats',
        'weapons_and_tactics',
        'phases',
        'key_battles',
        'map_config',
        'flags',
      ]),
      overwrite
    );

    const battleRows: Record<string, any>[] = [];
    ALL_WARS.forEach((w) => {
      w.keyBattles.forEach((b, idx) => {
        battleRows.push({
          id: `${w.id}::b${idx + 1}`,
          war_id: w.id,
          war_name: w.name,
          battle_index: idx,
          name: b.name,
          battle_date: b.date,
          lat: b.lat,
          lng: b.lng,
          combatants: b.combatants,
          casualties: b.casualties,
          summary: b.summary,
        });
      });
    });
    summary.war_battles = await batchUpsert(
      client,
      'war_battles',
      [
        'id',
        'war_id',
        'war_name',
        'battle_index',
        'name',
        'battle_date',
        'lat',
        'lng',
        'combatants',
        'casualties',
        'summary',
      ],
      battleRows,
      new Set(),
      overwrite
    );

    // 5B. Famous Armies & Elite Forces (28)
    const armyRows = FAMOUS_ARMIES.map((a) => ({
      id: a.id,
      name: a.name,
      original_name: a.originalName,
      motto_or_nickname: a.mottoOrNickname,
      polity_name: a.polityName,
      flag_code: a.flagCode,
      era_id: a.eraId,
      category: a.category,
      active_period: a.activePeriod,
      start_year: a.startYear,
      end_year: a.endYear,
      peak_strength: a.peakStrength,
      unit_structure: a.unitStructure,
      recruitment_and_training: a.recruitmentAndTraining,
      tactical_doctrine: a.tacticalDoctrine,
      achilles_heel_or_decline: a.achillesHeelOrDecline,
      historical_legacy: a.historicalLegacy,
      image_url: a.imageUrl,
      image_caption: a.imageCaption,
      image_source: a.imageSource,
      combat_ratings: a.combatRatings,
      signature_weapons: a.signatureWeapons,
      greatest_victories: a.greatestVictories,
      related_war_ids: a.relatedWarIds,
      related_commander_ids: a.relatedCommanderIds,
    }));
    summary.famous_armies = await batchUpsert(
      client,
      'famous_armies',
      [
        'id',
        'name',
        'original_name',
        'motto_or_nickname',
        'polity_name',
        'flag_code',
        'era_id',
        'category',
        'active_period',
        'start_year',
        'end_year',
        'peak_strength',
        'unit_structure',
        'recruitment_and_training',
        'tactical_doctrine',
        'achilles_heel_or_decline',
        'historical_legacy',
        'image_url',
        'image_caption',
        'image_source',
        'combat_ratings',
        'signature_weapons',
        'greatest_victories',
        'related_war_ids',
        'related_commander_ids',
      ],
      armyRows,
      new Set([
        'combat_ratings',
        'signature_weapons',
        'greatest_victories',
        'related_war_ids',
        'related_commander_ids',
      ]),
      overwrite
    );

    // 4. War Flags
    const flagRows = Object.values(FLAG_REGISTRY).map((f) => ({
      id: f.code,
      country_name: f.countryName,
      name: f.name,
      url: f.url,
    }));
    summary.war_flags = await batchUpsert(
      client,
      'war_flags',
      ['id', 'country_name', 'name', 'url'],
      flagRows,
      new Set(),
      overwrite
    );

    // 5. Commanders (1,075+)
    const cmdRows = HISTORICAL_COMMANDERS.map((c) => ({
      id: c.id,
      name: c.name,
      original_or_alt_name: c.originalOrAltName || '',
      title: c.title || '',
      lifespan: c.lifespan || '',
      allegiance: c.allegiance || '',
      flag_code: c.flagCode || '',
      era_id: c.eraId || '',
      portrait_url: c.portraitUrl || '',
      portrait_source: c.portraitSource || '',
      tactical_signature: c.tacticalSignature || '',
      career_highlight: c.careerHighlight || '',
      biography: c.biography || '',
      related_war_ids: c.relatedWarIds || [],
      match_keywords: c.matchKeywords || [],
      campaigns_and_deeds: c.campaignsAndDeeds || [],
    }));
    summary.commanders = await batchUpsert(
      client,
      'commanders',
      [
        'id',
        'name',
        'original_or_alt_name',
        'title',
        'lifespan',
        'allegiance',
        'flag_code',
        'era_id',
        'portrait_url',
        'portrait_source',
        'tactical_signature',
        'career_highlight',
        'biography',
        'related_war_ids',
        'match_keywords',
        'campaigns_and_deeds',
      ],
      cmdRows,
      new Set(['related_war_ids', 'match_keywords', 'campaigns_and_deeds']),
      overwrite
    );

    // 6. Countries (242) + 7. Country Rulers (~6,500+)
    const countryRows: Record<string, any>[] = [];
    const rulerRows: Record<string, any>[] = [];

    for (const c of WORLD_COUNTRIES_HISTORY) {
      let cRulerCount = 0;
      c.timeline.forEach((ms, mIdx) => {
        if (ms.dynasties && ms.dynasties.length > 0) {
          ms.dynasties.forEach((dyn, dIdx) => {
            dyn.monarchs.forEach((r, rIdx) => {
              cRulerCount += 1;
              rulerRows.push({
                id: `${c.id}::m${mIdx}::d${dIdx}::r${rIdx}`,
                country_id: c.id,
                country_name: c.name,
                milestone_idx: mIdx,
                stage_category: ms.stageCategory,
                dynasty_idx: dIdx,
                dynasty_or_era_name: dyn.dynastyName,
                ruler_idx: rIdx,
                name: r.name,
                reign: r.reign,
                title: r.title,
                achievement: r.achievement,
              });
            });
          });
        } else {
          (ms.rulers || []).forEach((r, rIdx) => {
            cRulerCount += 1;
            rulerRows.push({
              id: `${c.id}::m${mIdx}::plain::r${rIdx}`,
              country_id: c.id,
              country_name: c.name,
              milestone_idx: mIdx,
              stage_category: ms.stageCategory,
              dynasty_idx: -1,
              dynasty_or_era_name: ms.eraOrDynastyName,
              ruler_idx: rIdx,
              name: r.name,
              reign: r.reign,
              title: r.title,
              achievement: r.achievement,
            });
          });
        }
      });

      countryRows.push({
        id: c.id,
        geo_match_en: c.geoMatchEn,
        name: c.name,
        official_or_full_name: c.officialOrFullName,
        english_name: c.englishName,
        entity_type: c.entityType,
        continent_id: c.continentId,
        subregion: c.subregion,
        capital: c.capital,
        lat: c.lat,
        lng: c.lng,
        flag_url: c.flagUrl,
        coat_of_arms_url: c.coatOfArmsUrl,
        historical_flag_code: c.historicalFlagCode || '',
        overview: c.overview,
        feudal_dynasties_summary: c.feudalDynastiesSummary,
        milestone_count: c.timeline.length,
        ruler_count: cRulerCount,
        timeline: c.timeline,
        related_war_ids: c.relatedWarIds,
        related_commander_ids: c.relatedCommanderIds,
      });
    }

    summary.countries = await batchUpsert(
      client,
      'countries',
      [
        'id',
        'geo_match_en',
        'name',
        'official_or_full_name',
        'english_name',
        'entity_type',
        'continent_id',
        'subregion',
        'capital',
        'lat',
        'lng',
        'flag_url',
        'coat_of_arms_url',
        'historical_flag_code',
        'overview',
        'feudal_dynasties_summary',
        'milestone_count',
        'ruler_count',
        'timeline',
        'related_war_ids',
        'related_commander_ids',
      ],
      countryRows,
      new Set(['timeline', 'related_war_ids', 'related_commander_ids']),
      overwrite
    );

    summary.country_rulers = await batchUpsert(
      client,
      'country_rulers',
      [
        'id',
        'country_id',
        'country_name',
        'milestone_idx',
        'stage_category',
        'dynasty_idx',
        'dynasty_or_era_name',
        'ruler_idx',
        'name',
        'reign',
        'title',
        'achievement',
      ],
      rulerRows,
      new Set(),
      overwrite
    );

    // 8. Genealogy Trees (748) + 9. Genealogy Nodes (6,455+)
    const allTrees = getAllWorldGenealogyTrees();
    const treeRows: Record<string, any>[] = [];
    const nodeRows: Record<string, any>[] = [];

    allTrees.forEach((t, tIdx) => {
      treeRows.push({
        id: t.id,
        country_iso: t.countryIso,
        country_name: t.countryName,
        polity_kind: t.polityKind || 'dynasty',
        region_category: t.regionCategory,
        chronology_order: Math.round(t.chronologyOrder ?? tIdx),
        short_title: t.shortTitle,
        title: t.title,
        period_display: t.periodDisplay,
        capital_display: t.capitalDisplay || '',
        flag_url: t.flagUrl || '',
        subregion: t.subregion || '',
        accent_hex: t.accentHex,
        is_deep_multi_branch: Boolean(t.isDeepMultiBranch),
        node_count: t.nodes.length,
        succession_rule_summary: t.successionRuleSummary,
        historical_overview: t.historicalOverview,
        related_war_ids: t.relatedWarIds,
        nodes: t.nodes,
      });

      t.nodes.forEach((n, nIdx) => {
        nodeRows.push({
          id: `${t.id}::${n.id}`,
          tree_id: t.id,
          node_id: n.id,
          country_iso: t.countryIso,
          tree_short_title: t.shortTitle,
          polity_kind: t.polityKind || 'dynasty',
          generation: n.generation,
          sort_order: nIdx,
          throne_order: n.throneOrder || '',
          name: n.name,
          personal_or_temple_name: n.personalOrTempleName || '',
          era_names: n.eraNames || '',
          reign_or_role_period: n.reignOrRolePeriod,
          parent_node_id: n.parentNodeId || '',
          biological_parent_label: n.biologicalParentLabel || '',
          portrait_url: n.portraitUrl || '',
          relation_to_parent: n.relationToParent || '',
          succession_mode: n.successionMode,
          highlights: n.highlights || '',
        });
      });
    });

    summary.genealogy_trees = await batchUpsert(
      client,
      'genealogy_trees',
      [
        'id',
        'country_iso',
        'country_name',
        'polity_kind',
        'region_category',
        'chronology_order',
        'short_title',
        'title',
        'period_display',
        'capital_display',
        'flag_url',
        'subregion',
        'accent_hex',
        'is_deep_multi_branch',
        'node_count',
        'succession_rule_summary',
        'historical_overview',
        'related_war_ids',
        'nodes',
      ],
      treeRows,
      new Set(['related_war_ids', 'nodes']),
      overwrite
    );

    summary.genealogy_nodes = await batchUpsert(
      client,
      'genealogy_nodes',
      [
        'id',
        'tree_id',
        'node_id',
        'country_iso',
        'tree_short_title',
        'polity_kind',
        'generation',
        'sort_order',
        'throne_order',
        'name',
        'personal_or_temple_name',
        'era_names',
        'reign_or_role_period',
        'parent_node_id',
        'biological_parent_label',
        'portrait_url',
        'relation_to_parent',
        'succession_mode',
        'highlights',
      ],
      nodeRows,
      new Set(),
      overwrite
    );

    // 10. Tactical Scenarios (36)
    const scenarioRows = TACTICAL_BATTLE_SCENARIOS.map((s) => ({
      id: s.id,
      title: s.title,
      short_title: s.shortTitle,
      war_id: s.relatedWarId,
      date_display: s.dateDisplay,
      year_numeric: s.yearNumeric,
      terrain_type: s.theaterRegion,
      side_a_name: s.sideAName,
      side_a_commander: s.sideACommander,
      side_a_strength: s.phases[0]?.sideAStrengthLabel || '',
      side_b_name: s.sideBName,
      side_b_commander: s.sideBCommander,
      side_b_strength: s.phases[0]?.sideBStrengthLabel || '',
      decisive_factor: s.decisiveFactor,
      outcome_summary: s.phases[s.phases.length - 1]?.tacticalSummary || '',
      phase_count: s.phases.length,
      map_center: s.defaultCenter,
      map_zoom: s.defaultZoom,
      phases: s.phases,
    }));
    summary.tactical_scenarios = await batchUpsert(
      client,
      'tactical_scenarios',
      [
        'id',
        'title',
        'short_title',
        'war_id',
        'date_display',
        'year_numeric',
        'terrain_type',
        'side_a_name',
        'side_a_commander',
        'side_a_strength',
        'side_b_name',
        'side_b_commander',
        'side_b_strength',
        'decisive_factor',
        'outcome_summary',
        'phase_count',
        'map_center',
        'map_zoom',
        'phases',
      ],
      scenarioRows,
      new Set(['map_center', 'phases']),
      overwrite
    );

    // 11. Historical Capitals (89) + 12. Capital Migration Chains (23)
    const capitalRows = HISTORICAL_CAPITALS.map((c) => ({
      id: c.id,
      name: c.name,
      ancient_names: c.ancientNames,
      country_iso: c.countryIso,
      modern_location: c.modernLocation,
      region_category: c.regionCategory,
      lat: c.lat,
      lng: c.lng,
      active_period: c.activePeriod,
      start_year: c.yearStart,
      peak_population: c.peakPopulation,
      strategic_geography: c.strategicGeography,
      urban_and_defense_architecture: c.urbanAndDefenseArchitecture,
      why_chosen_and_relocated: c.whyChosenAndRelocated,
      unesco_or_heritage_status: c.heritageToday,
      dynasties_hosted: c.dynastiesHosted,
      related_war_ids: c.relatedWarIds,
    }));
    summary.historical_capitals = await batchUpsert(
      client,
      'historical_capitals',
      [
        'id',
        'name',
        'ancient_names',
        'country_iso',
        'modern_location',
        'region_category',
        'lat',
        'lng',
        'active_period',
        'start_year',
        'peak_population',
        'strategic_geography',
        'urban_and_defense_architecture',
        'why_chosen_and_relocated',
        'unesco_or_heritage_status',
        'dynasties_hosted',
        'related_war_ids',
      ],
      capitalRows,
      new Set(['dynasties_hosted', 'related_war_ids']),
      overwrite
    );

    const chainRows = CAPITAL_MIGRATION_CHAINS.map((ch) => ({
      id: ch.id,
      title: ch.title,
      civilization: ch.civilization,
      country_iso: ch.countryIso,
      color: ch.color,
      summary: ch.summary,
      waypoint_count: ch.waypoints.length,
      waypoints: ch.waypoints,
    }));
    summary.capital_migration_chains = await batchUpsert(
      client,
      'capital_migration_chains',
      [
        'id',
        'title',
        'civilization',
        'country_iso',
        'color',
        'summary',
        'waypoint_count',
        'waypoints',
      ],
      chainRows,
      new Set(['waypoints']),
      overwrite
    );

    // 13. Weapons & Doctrines (16)
    const weaponRows = WEAPONS_AND_DOCTRINES.map((wp) => ({
      id: wp.id,
      title: wp.title,
      subtitle: wp.subtitle,
      era_id: wp.eraId,
      domain: wp.domain,
      period_display: wp.periodDisplay,
      origin_civilizations: wp.originCivilizations,
      image_url: wp.imageUrl,
      image_source: wp.imageSource,
      summary: wp.summary,
      specs: wp.specs,
      tactical_breakthroughs: wp.tacticalBreakthroughs,
      related_war_ids: wp.relatedWarIds,
    }));
    summary.weapons_doctrines = await batchUpsert(
      client,
      'weapons_doctrines',
      [
        'id',
        'title',
        'subtitle',
        'era_id',
        'domain',
        'period_display',
        'origin_civilizations',
        'image_url',
        'image_source',
        'summary',
        'specs',
        'tactical_breakthroughs',
        'related_war_ids',
      ],
      weaponRows,
      new Set(['specs', 'tactical_breakthroughs', 'related_war_ids']),
      overwrite
    );

    // 14. Historical Empires (12)
    const empireRows = HISTORICAL_EMPIRES.map((emp) => ({
      id: emp.id,
      name: emp.name,
      native_name: emp.nativeName,
      period_display: emp.periodDisplay,
      peak_year_display: emp.peakYearDisplay,
      peak_area_display: emp.peakAreaDisplay,
      world_land_share: emp.worldLandShare,
      peak_population: emp.peakPopulation,
      color_hex: emp.colorHex,
      core_country_iso: emp.coreCountryIso,
      capital_name: emp.capital.name,
      summary: emp.summary,
      governance_and_military: emp.governanceAndMilitary,
      fall_and_legacy: emp.fallAndLegacy,
      territory_iso_codes: emp.territoryIsoCodes,
      capital: emp.capital,
      key_cities: emp.keyCities,
      map_view: emp.mapView,
      supreme_rulers: emp.supremeRulers,
      related_war_ids: emp.relatedWarIds,
    }));
    summary.historical_empires = await batchUpsert(
      client,
      'historical_empires',
      [
        'id',
        'name',
        'native_name',
        'period_display',
        'peak_year_display',
        'peak_area_display',
        'world_land_share',
        'peak_population',
        'color_hex',
        'core_country_iso',
        'capital_name',
        'summary',
        'governance_and_military',
        'fall_and_legacy',
        'territory_iso_codes',
        'capital',
        'key_cities',
        'map_view',
        'supreme_rulers',
        'related_war_ids',
      ],
      empireRows,
      new Set([
        'territory_iso_codes',
        'capital',
        'key_cities',
        'map_view',
        'supreme_rulers',
        'related_war_ids',
      ]),
      overwrite
    );

    // 15. Trade Routes (10)
    const routeRows = HISTORICAL_ROUTES.map((r) => ({
      id: r.id,
      name: r.name,
      english_name: r.englishName,
      category: r.category,
      period_display: r.periodDisplay,
      pioneers_or_powers: r.pioneersOrPowers,
      distance_display: r.distanceDisplay,
      color_hex: r.colorHex,
      summary: r.summary,
      historical_impact: r.historicalImpact,
      map_view: r.mapView,
      path_coordinates: r.pathCoordinates,
      stops: r.stops,
      exchanged_goods_and_ideas: r.exchangedGoodsAndIdeas,
    }));
    summary.trade_routes = await batchUpsert(
      client,
      'trade_routes',
      [
        'id',
        'name',
        'english_name',
        'category',
        'period_display',
        'pioneers_or_powers',
        'distance_display',
        'color_hex',
        'summary',
        'historical_impact',
        'map_view',
        'path_coordinates',
        'stops',
        'exchanged_goods_and_ideas',
      ],
      routeRows,
      new Set([
        'map_view',
        'path_coordinates',
        'stops',
        'exchanged_goods_and_ideas',
      ]),
      overwrite
    );

    // 16. World Wonders (30)
    const wonderRows = WORLD_WONDERS.map((w) => ({
      id: w.id,
      name: w.name,
      native_or_english_name: w.nativeOrEnglishName,
      category_id: w.category,
      preservation_status: w.status,
      country: w.country,
      location_display: w.locationDisplay,
      lat: w.coordinates[0],
      lng: w.coordinates[1],
      date_built_or_age: w.dateBuiltOrAge,
      year_numeric: w.sortYear,
      builders_or_geology: w.builderOrOrigin,
      dimensions_or_scale: w.dimensionsAndScale,
      image_url: w.imageUrl,
      summary: w.summary,
      data: w,
    }));
    summary.world_wonders = await batchUpsert(
      client,
      'world_wonders',
      [
        'id',
        'name',
        'native_or_english_name',
        'category_id',
        'preservation_status',
        'country',
        'location_display',
        'lat',
        'lng',
        'date_built_or_age',
        'year_numeric',
        'builders_or_geology',
        'dimensions_or_scale',
        'image_url',
        'summary',
        'data',
      ],
      wonderRows,
      new Set(['data']),
      overwrite
    );

    // 17. Human Achievements (20)
    const achRows = HUMAN_ACHIEVEMENTS.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.subtitle,
      era_id: a.eraId,
      domain: a.domain,
      date_display: a.dateDisplay,
      year_numeric: a.yearNumeric,
      civilization_or_origin: a.civilizationOrOrigin,
      image_url: a.imageUrl,
      summary: a.summary,
      pioneers: a.pioneers,
      data: a,
    }));
    summary.human_achievements = await batchUpsert(
      client,
      'human_achievements',
      [
        'id',
        'title',
        'subtitle',
        'era_id',
        'domain',
        'date_display',
        'year_numeric',
        'civilization_or_origin',
        'image_url',
        'summary',
        'pioneers',
        'data',
      ],
      achRows,
      new Set(['pioneers', 'data']),
      overwrite
    );

    // 18. Architectural Wonders (16)
    const archRows = ARCHITECTURAL_WONDERS.map((a) => ({
      id: a.id,
      name: a.name,
      original_name: a.originalName,
      era_id: a.eraId,
      date_display: a.dateDisplay,
      year_numeric: a.yearNumeric,
      country: a.location.country,
      place: a.location.place,
      style: a.style,
      dimensions: `${a.specs.height} • ${a.specs.dimensionsOrArea}`,
      current_status: a.specs.currentStatus,
      description: a.description,
      data: a,
    }));
    summary.architectural_wonders = await batchUpsert(
      client,
      'architectural_wonders',
      [
        'id',
        'name',
        'original_name',
        'era_id',
        'date_display',
        'year_numeric',
        'country',
        'place',
        'style',
        'dimensions',
        'current_status',
        'description',
        'data',
      ],
      archRows,
      new Set(['data']),
      overwrite
    );

    // 19. Cultural Milestones (13)
    const cultureRows = CULTURAL_MILESTONES.map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: c.subtitle,
      era_id: c.eraId,
      domain: c.domain,
      date_display: c.dateDisplay,
      year_numeric: c.yearNumeric,
      region: c.region,
      summary: c.summary,
      key_figures: c.keyFigures,
      core_breakthroughs: c.coreBreakthroughs,
      lasting_legacy: c.lastingLegacy,
    }));
    summary.cultural_milestones = await batchUpsert(
      client,
      'cultural_milestones',
      [
        'id',
        'title',
        'subtitle',
        'era_id',
        'domain',
        'date_display',
        'year_numeric',
        'region',
        'summary',
        'key_figures',
        'core_breakthroughs',
        'lasting_legacy',
      ],
      cultureRows,
      new Set(['key_figures', 'core_breakthroughs']),
      overwrite
    );

    // 20. Religions (12)
    const relRows = RELIGION_TRADITIONS.map((r) => ({
      id: r.id,
      name: r.name,
      original_term: r.originalTerm,
      category: r.category,
      era_id: r.eraId,
      founded_display: r.foundedDisplay,
      year_numeric: r.yearNumeric,
      origin_place: r.origin.place,
      adherents_2026: r.adherents2026,
      historical_impact: r.historicalAndWarConnection,
      data: r,
    }));
    summary.religions = await batchUpsert(
      client,
      'religions',
      [
        'id',
        'name',
        'original_term',
        'category',
        'era_id',
        'founded_display',
        'year_numeric',
        'origin_place',
        'adherents_2026',
        'historical_impact',
        'data',
      ],
      relRows,
      new Set(['data']),
      overwrite
    );

    // 21. Treaties (16)
    const treatyRows = HISTORICAL_TREATIES.map((t) => ({
      id: t.id,
      name: t.name,
      english_or_original_name: t.englishOrOriginalName,
      category: t.category,
      signed_date_display: t.signedDateDisplay,
      year_numeric: t.yearNumeric,
      signing_location_name: t.signingLocation.name,
      territorial_and_geopolitical_shift: t.territorialAndGeopoliticalShift,
      signatories: t.signatories,
      data: t,
    }));
    summary.historical_treaties = await batchUpsert(
      client,
      'historical_treaties',
      [
        'id',
        'name',
        'english_or_original_name',
        'category',
        'signed_date_display',
        'year_numeric',
        'signing_location_name',
        'territorial_and_geopolitical_shift',
        'signatories',
        'data',
      ],
      treatyRows,
      new Set(['signatories', 'data']),
      overwrite
    );

    // 22. Cataclysms (14)
    const catRows = HISTORICAL_CATACLYSMS.map((c) => ({
      id: c.id,
      name: c.name,
      english_or_scientific_name: c.englishOrScientificName,
      category: c.category,
      period_display: c.periodDisplay,
      year_numeric: c.yearNumeric,
      epicenter_name: c.epicenter.name,
      casualties_or_scale_estimate: c.casualtiesOrScaleEstimate,
      historical_turning_point: c.historicalTurningPoint,
      data: c,
    }));
    summary.historical_cataclysms = await batchUpsert(
      client,
      'historical_cataclysms',
      [
        'id',
        'name',
        'english_or_scientific_name',
        'category',
        'period_display',
        'year_numeric',
        'epicenter_name',
        'casualties_or_scale_estimate',
        'historical_turning_point',
        'data',
      ],
      catRows,
      new Set(['data']),
      overwrite
    );

    // 23. Economic Milestones (16)
    const ecoRows = ECONOMIC_HISTORY_RECORDS.map((e) => ({
      id: e.id,
      title: e.title,
      english_subtitle: e.englishSubtitle,
      domain: e.domain,
      era_id: e.eraId,
      period_display: e.periodDisplay,
      year_numeric: e.yearNumeric,
      origin_region: e.originRegion,
      monetary_form_or_instrument: e.monetaryFormOrInstrument,
      mechanism_and_innovation: e.mechanismAndInnovation,
      data: e,
    }));
    summary.economic_milestones = await batchUpsert(
      client,
      'economic_milestones',
      [
        'id',
        'title',
        'english_subtitle',
        'domain',
        'era_id',
        'period_display',
        'year_numeric',
        'origin_region',
        'monetary_form_or_instrument',
        'mechanism_and_innovation',
        'data',
      ],
      ecoRows,
      new Set(['data']),
      overwrite
    );

    // 24. Immortal Documents (14)
    const docRows = IMMORTAL_DOCUMENTS.map((d) => ({
      id: d.id,
      title: d.title,
      original_title_or_subtitle: d.originalTitleOrSubtitle,
      category: d.category,
      date_display: d.dateDisplay,
      year_numeric: d.yearNumeric,
      author_or_issuer: d.authorOrIssuer,
      place_of_proclamation: d.placeOfProclamation,
      immortal_excerpts: d.immortalExcerpts,
      data: d,
    }));
    summary.immortal_documents = await batchUpsert(
      client,
      'immortal_documents',
      [
        'id',
        'title',
        'original_title_or_subtitle',
        'category',
        'date_display',
        'year_numeric',
        'author_or_issuer',
        'place_of_proclamation',
        'immortal_excerpts',
        'data',
      ],
      docRows,
      new Set(['immortal_excerpts', 'data']),
      overwrite
    );

    // 25. Curated Journeys (6)
    const journeyRows = CURATED_HISTORICAL_JOURNEYS.map((j) => ({
      id: j.id,
      title: j.title,
      subtitle: j.subtitle,
      theme_badge: j.themeBadge,
      estimated_minutes: j.estimatedMinutes,
      stop_count: j.stops.length,
      overview: j.overview,
      stops: j.stops,
    }));
    summary.curated_journeys = await batchUpsert(
      client,
      'curated_journeys',
      [
        'id',
        'title',
        'subtitle',
        'theme_badge',
        'estimated_minutes',
        'stop_count',
        'overview',
        'stops',
      ],
      journeyRows,
      new Set(['stops']),
      overwrite
    );

    // 26. Espionage & Stratagems (20)
    const espRows = ESPIONAGE_AND_STRATAGEMS.map((e) => ({
      id: e.id,
      title: e.title,
      codename_or_stratagem: e.codenameOrStratagem,
      category: e.category,
      period_display: e.periodDisplay,
      year_numeric: e.year,
      orchestrating_side: e.countryIso,
      target_side: e.keyFigures.join(', '),
      mechanism_and_execution: e.mechanismAndExecution,
      strategic_outcome: e.decisiveImpact,
      data: e,
    }));
    summary.espionage_stratagems = await batchUpsert(
      client,
      'espionage_stratagems',
      [
        'id',
        'title',
        'codename_or_stratagem',
        'category',
        'period_display',
        'year_numeric',
        'orchestrating_side',
        'target_side',
        'mechanism_and_execution',
        'strategic_outcome',
        'data',
      ],
      espRows,
      new Set(['data']),
      overwrite
    );

    // 27. Historical Lexicon (34)
    const lexRows = HISTORICAL_LEXICON.map((lx) => ({
      id: lx.id,
      term: lx.term,
      han_viet_or_origin: lx.hanVietOrOrigin,
      category: lx.category,
      era_scope: lx.eraScope,
      core_definition: lx.coreDefinition,
      hierarchy_or_comparison: lx.hierarchyOrComparison,
      historical_examples: lx.concreteExamples,
      data: lx,
    }));
    summary.historical_lexicon = await batchUpsert(
      client,
      'historical_lexicon',
      [
        'id',
        'term',
        'han_viet_or_origin',
        'category',
        'era_scope',
        'core_definition',
        'hierarchy_or_comparison',
        'historical_examples',
        'data',
      ],
      lexRows,
      new Set(['historical_examples', 'data']),
      overwrite
    );

    // 28. Media Catalog
    const mediaRows: Record<string, any>[] = [];
    const pushCatalog = (colType: string, catMap: Record<string, any>) => {
      for (const [targetId, rawVal] of Object.entries(catMap || {})) {
        const arr = Array.isArray(rawVal)
          ? rawVal
          : rawVal && typeof rawVal === 'object'
          ? [rawVal]
          : [];
        arr.forEach((m: any, idx: number) => {
          if (!m || !m.url) return;
          mediaRows.push({
            id: `${colType}::${targetId}::${idx}`,
            collection_type: colType,
            target_id: targetId,
            item_index: idx,
            title: m.title || targetId,
            url: m.url,
            caption: m.caption || '',
            source: m.source || '',
          });
        });
      }
    };
    pushCatalog('war', WAR_MEDIA_CATALOG);
    pushCatalog('wonder', WONDER_MEDIA_CATALOG);
    pushCatalog('culture', CULTURE_MEDIA_CATALOG);
    pushCatalog('religion', RELIGION_MEDIA_CATALOG);

    summary.media_catalog = await batchUpsert(
      client,
      'media_catalog',
      [
        'id',
        'collection_type',
        'target_id',
        'item_index',
        'title',
        'url',
        'caption',
        'source',
      ],
      mediaRows,
      new Set(),
      overwrite
    );

    // 31. Military Treatises / Arts of War (24)
    const treatiseRows = MILITARY_TREATISES.map((tr) => ({
      id: tr.id,
      short_name: tr.shortName,
      title: tr.title,
      original_title: tr.originalTitle,
      author: tr.author,
      polity_or_civilization: tr.polityOrCivilization,
      flag_code: tr.flagCode,
      era_id: tr.eraId,
      tradition: tr.tradition,
      composed_period: tr.composedPeriod,
      year_numeric: tr.yearNumeric,
      structure_and_chapters: tr.structureAndChapters,
      immortal_maxim: tr.immortalMaxim,
      core_philosophy: tr.corePhilosophy,
      historical_influence: tr.historicalInfluence,
      strategic_pillars: tr.strategicPillars,
      battlefield_applications: tr.battlefieldApplications,
      related_war_ids: tr.relatedWarIds,
      related_commander_ids: tr.relatedCommanderIds,
    }));
    summary.military_treatises = await batchUpsert(
      client,
      'military_treatises',
      [
        'id',
        'short_name',
        'title',
        'original_title',
        'author',
        'polity_or_civilization',
        'flag_code',
        'era_id',
        'tradition',
        'composed_period',
        'year_numeric',
        'structure_and_chapters',
        'immortal_maxim',
        'core_philosophy',
        'historical_influence',
        'strategic_pillars',
        'battlefield_applications',
        'related_war_ids',
        'related_commander_ids',
      ],
      treatiseRows,
      new Set([
        'strategic_pillars',
        'battlefield_applications',
        'related_war_ids',
        'related_commander_ids',
      ]),
      overwrite
    );

    // 32. Battle Formations & 3-Phase Tactical Arrays (24)
    const formationRows = BATTLE_FORMATIONS.map((fm) => ({
      id: fm.id,
      short_name: fm.shortName,
      name: fm.name,
      original_or_alt_name: fm.originalOrAltName,
      category: fm.category,
      era_id: fm.eraId,
      flag_code: fm.flagCode,
      origin_and_strategists: fm.originAndStrategists,
      active_period: fm.activePeriod,
      start_year: fm.startYear,
      terrain_preset: fm.terrainPreset,
      ideal_terrain: fm.idealTerrain,
      core_principle: fm.corePrinciple,
      formation_structure: fm.formationStructure,
      weaknesses_and_counters: fm.weaknessesAndCounters,
      strengths: fm.strengths,
      famous_battles_applied: fm.famousBattlesApplied,
      phases: fm.phases,
      related_war_ids: fm.relatedWarIds,
      related_commander_ids: fm.relatedCommanderIds,
    }));
    summary.battle_formations = await batchUpsert(
      client,
      'battle_formations',
      [
        'id',
        'short_name',
        'name',
        'original_or_alt_name',
        'category',
        'era_id',
        'flag_code',
        'origin_and_strategists',
        'active_period',
        'start_year',
        'terrain_preset',
        'ideal_terrain',
        'core_principle',
        'formation_structure',
        'weaknesses_and_counters',
        'strengths',
        'famous_battles_applied',
        'phases',
        'related_war_ids',
        'related_commander_ids',
      ],
      formationRows,
      new Set([
        'strengths',
        'famous_battles_applied',
        'phases',
        'related_war_ids',
        'related_commander_ids',
      ]),
      overwrite
    );

    // 33. World Literary Masterpieces & Classic Novels (40)
    const litWorkRows = WORLD_LITERATURE_WORKS.map((w) => ({
      id: w.id,
      short_name: w.shortName,
      title: w.title,
      original_title: w.originalTitle,
      author: w.author,
      author_lifespan: w.authorLifespan,
      country_or_civilization: w.countryOrCivilization,
      country_iso: w.countryIso,
      flag_code: w.flagCode,
      era_id: w.eraId,
      region_group: w.regionGroup,
      genre: w.genre,
      published_period: w.publishedPeriod,
      year_numeric: w.yearNumeric,
      chapter_count_display: w.chapterCountDisplay,
      full_text_language_badge: w.fullTextLanguageBadge,
      is_full_vietnamese_preseeded: Boolean(w.isFullVietnamesePreseeded),
      cover_url: w.coverUrl,
      cover_caption: w.coverCaption,
      historical_context: w.historicalContext,
      plot_and_themes_summary: w.plotAndThemesSummary,
      famous_vietnamese_excerpt: w.famousVietnameseExcerpt,
      literary_and_historical_impact: w.literaryAndHistoricalImpact,
      data_sources: w.dataSources,
      source_config: w.sourceConfig,
      related_war_ids: w.relatedWarIds,
      related_commander_ids: w.relatedCommanderIds,
    }));
    summary.literature_works = await batchUpsert(
      client,
      'literature_works',
      [
        'id',
        'short_name',
        'title',
        'original_title',
        'author',
        'author_lifespan',
        'country_or_civilization',
        'country_iso',
        'flag_code',
        'era_id',
        'region_group',
        'genre',
        'published_period',
        'year_numeric',
        'chapter_count_display',
        'full_text_language_badge',
        'is_full_vietnamese_preseeded',
        'cover_url',
        'cover_caption',
        'historical_context',
        'plot_and_themes_summary',
        'famous_vietnamese_excerpt',
        'literary_and_historical_impact',
        'data_sources',
        'source_config',
        'related_war_ids',
        'related_commander_ids',
      ],
      litWorkRows,
      new Set([
        'data_sources',
        'source_config',
        'related_war_ids',
        'related_commander_ids',
      ]),
      overwrite
    );

    // 34. Pre-seeded Full-Text Chapters (Tam Quốc 120 hồi, Truyện Kiều 3.254 câu, Lục Vân Tiên, Chinh Phụ Ngâm, Chí Phèo...)
    const __seedDir = path.dirname(fileURLToPath(import.meta.url));
    const preseedFile = path.resolve(
      __seedDir,
      '../server/data/preseededLiteratureChapters.json'
    );
    if (fs.existsSync(preseedFile)) {
      const preseedChapters = JSON.parse(fs.readFileSync(preseedFile, 'utf8'));
      // Batch in small chunks of 15 because each chapter has ~20-50KB full text
      let seededChaps = 0;
      for (let i = 0; i < preseedChapters.length; i += 15) {
        const slice = preseedChapters.slice(i, i + 15);
        seededChaps += await batchUpsert(
          client,
          'literature_chapters',
          [
            'id',
            'work_id',
            'chapter_no',
            'chapter_title',
            'language',
            'source_name',
            'source_url',
            'content',
          ],
          slice,
          new Set(),
          overwrite
        );
      }
      summary.literature_chapters = seededChaps;
    }

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }

  await invalidateChronosCache();
  const status = await getDatabaseStatus();
  return {
    ok: true,
    schema: SCHEMA_NAME,
    elapsedMs: Date.now() - startedAt,
    seeded: summary,
    status,
  };
}

// Run when invoked directly via CLI (`npm run db:seed`)
const isMain =
  process.argv[1] &&
  process.argv[1].replace(/\\/g, '/').endsWith('seedWorldHistoryDb.ts');

if (isMain) {
  seedAllWorldHistory({ overwrite: true })
    .then(async (res) => {
      console.log(
        JSON.stringify(
          {
            ok: res.ok,
            host: res.status.host,
            database: res.status.database,
            databaseSize: res.status.databaseSize,
            schema: res.schema,
            clusterDatabases: res.status.clusterDatabases,
            totalTables: res.status.totalTables,
            totalRows: res.status.totalRows,
            elapsedMs: res.elapsedMs,
            counts: res.status.counts,
          },
          null,
          2
        )
      );
      await closePool();
    })
    .catch(async (err) => {
      console.error('Lỗi khi nạp dữ liệu vào PostgreSQL:', err);
      await closePool();
      process.exitCode = 1;
    });
}

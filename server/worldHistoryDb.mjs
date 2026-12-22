import pg from 'pg';
import { createClient as createRedisClient } from 'redis';
import {
  autoConfigureLocalPostgres,
  CHRONOS_PG_DATABASE,
  CHRONOS_PG_SCHEMA,
  ensureWorldHistoryDatabaseExists,
} from './localPostgres.mjs';

const { Pool } = pg;

export const DATABASE_NAME = CHRONOS_PG_DATABASE;
export const SCHEMA_NAME = CHRONOS_PG_SCHEMA;

export const WORLD_HISTORY_DDL = `
CREATE SCHEMA IF NOT EXISTS ${SCHEMA_NAME};
SET search_path TO ${SCHEMA_NAME};

-- 1. 8 Đại Kỷ nguyên Lịch sử Nhân loại
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_eras (
  id TEXT PRIMARY KEY,
  order_no INTEGER NOT NULL,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  start_year INTEGER NOT NULL DEFAULT 0,
  end_year INTEGER NOT NULL DEFAULT 0,
  accent_hex TEXT NOT NULL DEFAULT '#f59e0b',
  world_population TEXT NOT NULL DEFAULT '',
  dominant_tech TEXT NOT NULL DEFAULT '',
  military_paradigm TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  sub_periods JSONB NOT NULL DEFAULT '[]'::jsonb,
  timeline_events JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_eras_order ON ${SCHEMA_NAME}.historical_eras(order_no ASC);

-- 2. Chiến dịch Quân sự & Số liệu Chiến tranh (100 chiến dịch)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.wars (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  english_name TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  scale TEXT NOT NULL DEFAULT 'major',
  region TEXT NOT NULL DEFAULT '',
  start_year INTEGER NOT NULL DEFAULT 0,
  end_year INTEGER NOT NULL DEFAULT 0,
  date_display TEXT NOT NULL DEFAULT '',
  duration_display TEXT NOT NULL DEFAULT '',
  duration_days DOUBLE PRECISION NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'concluded',
  side_a_name TEXT NOT NULL DEFAULT '',
  side_b_name TEXT NOT NULL DEFAULT '',
  troops_numeric BIGINT NOT NULL DEFAULT 0,
  deaths_numeric BIGINT NOT NULL DEFAULT 0,
  total_troops_mobilized TEXT NOT NULL DEFAULT '',
  total_deaths_estimate TEXT NOT NULL DEFAULT '',
  outcome TEXT NOT NULL DEFAULT '',
  historical_impact TEXT NOT NULL DEFAULT '',
  causes TEXT NOT NULL DEFAULT '',
  belligerents JSONB NOT NULL DEFAULT '{}'::jsonb,
  stats JSONB NOT NULL DEFAULT '{}'::jsonb,
  weapons_and_tactics JSONB NOT NULL DEFAULT '[]'::jsonb,
  phases JSONB NOT NULL DEFAULT '[]'::jsonb,
  key_battles JSONB NOT NULL DEFAULT '[]'::jsonb,
  map_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  flags JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_wars_era ON ${SCHEMA_NAME}.wars(era_id, start_year ASC);
CREATE INDEX IF NOT EXISTS idx_wh_wars_scale ON ${SCHEMA_NAME}.wars(scale, deaths_numeric DESC);
CREATE INDEX IF NOT EXISTS idx_wh_wars_years ON ${SCHEMA_NAME}.wars(start_year ASC, end_year ASC);
ALTER TABLE ${SCHEMA_NAME}.wars ALTER COLUMN duration_days TYPE DOUBLE PRECISION;

-- 3. Các Trận đánh Then chốt định vị Tọa độ Bản đồ (tách bảng chuẩn hóa từ wars)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.war_battles (
  id TEXT PRIMARY KEY,
  war_id TEXT NOT NULL,
  war_name TEXT NOT NULL DEFAULT '',
  battle_index INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  battle_date TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lng DOUBLE PRECISION NOT NULL DEFAULT 0,
  combatants TEXT NOT NULL DEFAULT '',
  casualties TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_battles_war ON ${SCHEMA_NAME}.war_battles(war_id, battle_index ASC);

-- 4. Kho Quốc kỳ, Đế kỳ & Quân kỳ Tham chiến
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.war_flags (
  id TEXT PRIMARY KEY,
  country_name TEXT NOT NULL,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Danh tướng, Thống chế & Đô đốc Quân sự Thế giới (1.070+ nhân vật)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.commanders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  original_or_alt_name TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  lifespan TEXT NOT NULL DEFAULT '',
  allegiance TEXT NOT NULL DEFAULT '',
  flag_code TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  portrait_url TEXT NOT NULL DEFAULT '',
  portrait_source TEXT NOT NULL DEFAULT '',
  tactical_signature TEXT NOT NULL DEFAULT '',
  career_highlight TEXT NOT NULL DEFAULT '',
  biography TEXT NOT NULL DEFAULT '',
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  match_keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  campaigns_and_deeds JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_cmd_era ON ${SCHEMA_NAME}.commanders(era_id, name ASC);
CREATE INDEX IF NOT EXISTS idx_wh_cmd_flag ON ${SCHEMA_NAME}.commanders(flag_code);

-- 6. Biên niên sử 242 Quốc gia & Vùng Lãnh thổ
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.countries (
  id TEXT PRIMARY KEY,
  geo_match_en TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  official_or_full_name TEXT NOT NULL DEFAULT '',
  english_name TEXT NOT NULL DEFAULT '',
  entity_type TEXT NOT NULL DEFAULT 'sovereign',
  continent_id TEXT NOT NULL DEFAULT '',
  subregion TEXT NOT NULL DEFAULT '',
  capital TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lng DOUBLE PRECISION NOT NULL DEFAULT 0,
  flag_url TEXT NOT NULL DEFAULT '',
  coat_of_arms_url TEXT NOT NULL DEFAULT '',
  historical_flag_code TEXT NOT NULL DEFAULT '',
  overview TEXT NOT NULL DEFAULT '',
  feudal_dynasties_summary TEXT NOT NULL DEFAULT '',
  milestone_count INTEGER NOT NULL DEFAULT 0,
  ruler_count INTEGER NOT NULL DEFAULT 0,
  timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_commander_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_countries_continent ON ${SCHEMA_NAME}.countries(continent_id, name ASC);

-- 7. Toàn bộ Vua, Hoàng đế, Tổng thống, Chủ tịch nước, Tổng Bí thư & Thủ tướng (6.500+ dòng chuẩn hóa)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.country_rulers (
  id TEXT PRIMARY KEY,
  country_id TEXT NOT NULL,
  country_name TEXT NOT NULL DEFAULT '',
  milestone_idx INTEGER NOT NULL DEFAULT 0,
  stage_category TEXT NOT NULL DEFAULT '',
  dynasty_idx INTEGER NOT NULL DEFAULT -1,
  dynasty_or_era_name TEXT NOT NULL DEFAULT '',
  ruler_idx INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  reign TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  achievement TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_rulers_country ON ${SCHEMA_NAME}.country_rulers(country_id, milestone_idx ASC, dynasty_idx ASC, ruler_idx ASC);
CREATE INDEX IF NOT EXISTS idx_wh_rulers_name ON ${SCHEMA_NAME}.country_rulers(name);

-- 8. Cây Phả hệ Vương triều & Sơ đồ Kế nhiệm Lãnh đạo Cận – Hiện đại đến 12/2026 (748 sơ đồ)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.genealogy_trees (
  id TEXT PRIMARY KEY,
  country_iso TEXT NOT NULL,
  country_name TEXT NOT NULL DEFAULT '',
  polity_kind TEXT NOT NULL DEFAULT 'dynasty',
  region_category TEXT NOT NULL DEFAULT 'asia',
  chronology_order INTEGER NOT NULL DEFAULT 0,
  short_title TEXT NOT NULL,
  title TEXT NOT NULL,
  period_display TEXT NOT NULL DEFAULT '',
  capital_display TEXT NOT NULL DEFAULT '',
  flag_url TEXT NOT NULL DEFAULT '',
  subregion TEXT NOT NULL DEFAULT '',
  accent_hex TEXT NOT NULL DEFAULT '#f59e0b',
  is_deep_multi_branch BOOLEAN NOT NULL DEFAULT FALSE,
  node_count INTEGER NOT NULL DEFAULT 0,
  succession_rule_summary TEXT NOT NULL DEFAULT '',
  historical_overview TEXT NOT NULL DEFAULT '',
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  nodes JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_gentrees_country ON ${SCHEMA_NAME}.genealogy_trees(country_iso, chronology_order ASC);
CREATE INDEX IF NOT EXISTS idx_wh_gentrees_kind ON ${SCHEMA_NAME}.genealogy_trees(polity_kind, region_category);

-- 9. Nhân vật trong 748 Sơ đồ Phả hệ & Lãnh đạo (6.455+ nhân vật chuẩn hóa)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.genealogy_nodes (
  id TEXT PRIMARY KEY,
  tree_id TEXT NOT NULL,
  node_id TEXT NOT NULL,
  country_iso TEXT NOT NULL DEFAULT '',
  tree_short_title TEXT NOT NULL DEFAULT '',
  polity_kind TEXT NOT NULL DEFAULT 'dynasty',
  generation INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  throne_order TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  personal_or_temple_name TEXT NOT NULL DEFAULT '',
  era_names TEXT NOT NULL DEFAULT '',
  reign_or_role_period TEXT NOT NULL DEFAULT '',
  parent_node_id TEXT NOT NULL DEFAULT '',
  biological_parent_label TEXT NOT NULL DEFAULT '',
  portrait_url TEXT NOT NULL DEFAULT '',
  relation_to_parent TEXT NOT NULL DEFAULT '',
  succession_mode TEXT NOT NULL DEFAULT 'founder',
  highlights TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_gennodes_tree ON ${SCHEMA_NAME}.genealogy_nodes(tree_id, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_wh_gennodes_country ON ${SCHEMA_NAME}.genealogy_nodes(country_iso);

-- 10. Sa bàn Tái hiện Diễn tiến Trận đánh Theo Từng Pha (36 sa bàn)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.tactical_scenarios (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL DEFAULT '',
  war_id TEXT NOT NULL DEFAULT '',
  date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  terrain_type TEXT NOT NULL DEFAULT '',
  side_a_name TEXT NOT NULL DEFAULT '',
  side_a_commander TEXT NOT NULL DEFAULT '',
  side_a_strength TEXT NOT NULL DEFAULT '',
  side_b_name TEXT NOT NULL DEFAULT '',
  side_b_commander TEXT NOT NULL DEFAULT '',
  side_b_strength TEXT NOT NULL DEFAULT '',
  decisive_factor TEXT NOT NULL DEFAULT '',
  outcome_summary TEXT NOT NULL DEFAULT '',
  phase_count INTEGER NOT NULL DEFAULT 0,
  map_center JSONB NOT NULL DEFAULT '[]'::jsonb,
  map_zoom INTEGER NOT NULL DEFAULT 10,
  phases JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_scenarios_year ON ${SCHEMA_NAME}.tactical_scenarios(year_numeric ASC);

-- 11. Hồ sơ Cố đô & Kinh đô Đế chế Lịch sử (89 cố đô)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_capitals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  ancient_names TEXT NOT NULL DEFAULT '',
  country_iso TEXT NOT NULL DEFAULT '',
  modern_location TEXT NOT NULL DEFAULT '',
  region_category TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lng DOUBLE PRECISION NOT NULL DEFAULT 0,
  active_period TEXT NOT NULL DEFAULT '',
  start_year INTEGER NOT NULL DEFAULT 0,
  peak_population TEXT NOT NULL DEFAULT '',
  strategic_geography TEXT NOT NULL DEFAULT '',
  urban_and_defense_architecture TEXT NOT NULL DEFAULT '',
  why_chosen_and_relocated TEXT NOT NULL DEFAULT '',
  unesco_or_heritage_status TEXT NOT NULL DEFAULT '',
  dynasties_hosted JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_capitals_country ON ${SCHEMA_NAME}.historical_capitals(country_iso, start_year ASC);

-- 12. Các Tuyến Hành trình Thiên đô Chiến lược (23 tuyến)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.capital_migration_chains (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  civilization TEXT NOT NULL DEFAULT '',
  country_iso TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '#f59e0b',
  summary TEXT NOT NULL DEFAULT '',
  waypoint_count INTEGER NOT NULL DEFAULT 0,
  waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Bách khoa Vũ khí, Binh chủng & Học thuyết Chiến thuật
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.weapons_doctrines (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  domain TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  origin_civilizations TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  image_source TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  specs JSONB NOT NULL DEFAULT '{}'::jsonb,
  tactical_breakthroughs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. 12 Đại Đế chế trên Bản đồ Atlas Toàn cầu
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_empires (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  native_name TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  peak_year_display TEXT NOT NULL DEFAULT '',
  peak_area_display TEXT NOT NULL DEFAULT '',
  world_land_share TEXT NOT NULL DEFAULT '',
  peak_population TEXT NOT NULL DEFAULT '',
  color_hex TEXT NOT NULL DEFAULT '#f59e0b',
  core_country_iso TEXT NOT NULL DEFAULT '',
  capital_name TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  governance_and_military TEXT NOT NULL DEFAULT '',
  fall_and_legacy TEXT NOT NULL DEFAULT '',
  territory_iso_codes JSONB NOT NULL DEFAULT '[]'::jsonb,
  capital JSONB NOT NULL DEFAULT '{}'::jsonb,
  key_cities JSONB NOT NULL DEFAULT '[]'::jsonb,
  map_view JSONB NOT NULL DEFAULT '{}'::jsonb,
  supreme_rulers JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Các Tuyến Giao thương, Hàng hải & Di cư
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.trade_routes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  english_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  pioneers_or_powers TEXT NOT NULL DEFAULT '',
  distance_display TEXT NOT NULL DEFAULT '',
  color_hex TEXT NOT NULL DEFAULT '#f59e0b',
  summary TEXT NOT NULL DEFAULT '',
  historical_impact TEXT NOT NULL DEFAULT '',
  map_view JSONB NOT NULL DEFAULT '{}'::jsonb,
  path_coordinates JSONB NOT NULL DEFAULT '[]'::jsonb,
  stops JSONB NOT NULL DEFAULT '[]'::jsonb,
  exchanged_goods_and_ideas JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Các Kỳ quan Thế giới (30 kỳ quan)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.world_wonders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  native_or_english_name TEXT NOT NULL DEFAULT '',
  category_id TEXT NOT NULL DEFAULT '',
  preservation_status TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT '',
  location_display TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION NOT NULL DEFAULT 0,
  lng DOUBLE PRECISION NOT NULL DEFAULT 0,
  date_built_or_age TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  builders_or_geology TEXT NOT NULL DEFAULT '',
  dimensions_or_scale TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Thành tựu Nhân loại (3,3M TCN – 12/2026)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.human_achievements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  domain TEXT NOT NULL DEFAULT '',
  date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  civilization_or_origin TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  pioneers JSONB NOT NULL DEFAULT '[]'::jsonb,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Tuyệt tác Kiến trúc Nhân loại
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.architectural_wonders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  original_name TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  country TEXT NOT NULL DEFAULT '',
  place TEXT NOT NULL DEFAULT '',
  style TEXT NOT NULL DEFAULT '',
  dimensions TEXT NOT NULL DEFAULT '',
  current_status TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Lịch sử Văn hóa & Tri thức
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.cultural_milestones (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  domain TEXT NOT NULL DEFAULT '',
  date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  region TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  key_figures JSONB NOT NULL DEFAULT '[]'::jsonb,
  core_breakthroughs JSONB NOT NULL DEFAULT '[]'::jsonb,
  lasting_legacy TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. Tín ngưỡng & Tôn giáo Thế giới
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.religions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  original_term TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  founded_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  origin_place TEXT NOT NULL DEFAULT '',
  adherents_2026 TEXT NOT NULL DEFAULT '',
  historical_impact TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 21. Hòa ước, Hiệp ước & Đường Phân chia Địa chính trị
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_treaties (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  english_or_original_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  signed_date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  signing_location_name TEXT NOT NULL DEFAULT '',
  territorial_and_geopolitical_shift TEXT NOT NULL DEFAULT '',
  signatories JSONB NOT NULL DEFAULT '[]'::jsonb,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 22. Đại dịch, Thảm họa Tự nhiên & Biến đổi Khí hậu
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_cataclysms (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  english_or_scientific_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  epicenter_name TEXT NOT NULL DEFAULT '',
  casualties_or_scale_estimate TEXT NOT NULL DEFAULT '',
  historical_turning_point TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 23. Lịch sử Tiền tệ, Kinh tế & Chấn động Tài chính
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.economic_milestones (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  english_subtitle TEXT NOT NULL DEFAULT '',
  domain TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  origin_region TEXT NOT NULL DEFAULT '',
  monetary_form_or_instrument TEXT NOT NULL DEFAULT '',
  mechanism_and_innovation TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 24. Kho Văn kiện, Chiếu, Hịch & Tuyên ngôn Bất hủ
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.immortal_documents (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  original_title_or_subtitle TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  date_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  author_or_issuer TEXT NOT NULL DEFAULT '',
  place_of_proclamation TEXT NOT NULL DEFAULT '',
  immortal_excerpts JSONB NOT NULL DEFAULT '[]'::jsonb,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 25. Hành trình Lịch sử Chuyên đề (Guided Journeys)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.curated_journeys (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  theme_badge TEXT NOT NULL DEFAULT '',
  estimated_minutes INTEGER NOT NULL DEFAULT 10,
  stop_count INTEGER NOT NULL DEFAULT 0,
  overview TEXT NOT NULL DEFAULT '',
  stops JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 26. Hồ sơ Tình báo, Mật mã & Mưu lược Quân sự
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.espionage_stratagems (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  codename_or_stratagem TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  period_display TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  orchestrating_side TEXT NOT NULL DEFAULT '',
  target_side TEXT NOT NULL DEFAULT '',
  mechanism_and_execution TEXT NOT NULL DEFAULT '',
  strategic_outcome TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 27. Từ điển Quan chế, Tước hiệu & Học thuyết Quân sự
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.historical_lexicon (
  id TEXT PRIMARY KEY,
  term TEXT NOT NULL,
  han_viet_or_origin TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  era_scope TEXT NOT NULL DEFAULT '',
  core_definition TEXT NOT NULL DEFAULT '',
  hierarchy_or_comparison TEXT NOT NULL DEFAULT '',
  historical_examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 28. Kho Tư liệu Ảnh Bảo tàng & Minh họa Lịch sử
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.media_catalog (
  id TEXT PRIMARY KEY,
  collection_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  item_index INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_media_target ON ${SCHEMA_NAME}.media_catalog(collection_type, target_id);

-- 29. Tủ Hồ sơ Đã lưu & Sổ tay Ghi chú Nghiên cứu (Đồng bộ PostgreSQL trực tiếp)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.user_bookmarks (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  target_id TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  saved_at BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_bookmarks_saved ON ${SCHEMA_NAME}.user_bookmarks(saved_at DESC);

-- 30. Các Đội quân Huyền thoại & Lực lượng Tinh nhuệ Lịch sử Thế giới (1550 TCN – 12/2026)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.famous_armies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  original_name TEXT NOT NULL DEFAULT '',
  motto_or_nickname TEXT NOT NULL DEFAULT '',
  polity_name TEXT NOT NULL DEFAULT '',
  flag_code TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  active_period TEXT NOT NULL DEFAULT '',
  start_year INTEGER NOT NULL DEFAULT 0,
  end_year INTEGER NOT NULL DEFAULT 0,
  peak_strength TEXT NOT NULL DEFAULT '',
  unit_structure TEXT NOT NULL DEFAULT '',
  recruitment_and_training TEXT NOT NULL DEFAULT '',
  tactical_doctrine TEXT NOT NULL DEFAULT '',
  achilles_heel_or_decline TEXT NOT NULL DEFAULT '',
  historical_legacy TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  image_caption TEXT NOT NULL DEFAULT '',
  image_source TEXT NOT NULL DEFAULT '',
  combat_ratings JSONB NOT NULL DEFAULT '{}'::jsonb,
  signature_weapons JSONB NOT NULL DEFAULT '[]'::jsonb,
  greatest_victories JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_commander_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_armies_year ON ${SCHEMA_NAME}.famous_armies(start_year ASC);

-- 31. Tàng kinh các Các Bộ Binh pháp & Lý luận Quân sự Bất hủ (Cổ đại – 12/2026)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.military_treatises (
  id TEXT PRIMARY KEY,
  short_name TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  original_title TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  polity_or_civilization TEXT NOT NULL DEFAULT '',
  flag_code TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  tradition TEXT NOT NULL DEFAULT '',
  composed_period TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  structure_and_chapters TEXT NOT NULL DEFAULT '',
  immortal_maxim TEXT NOT NULL DEFAULT '',
  core_philosophy TEXT NOT NULL DEFAULT '',
  historical_influence TEXT NOT NULL DEFAULT '',
  strategic_pillars JSONB NOT NULL DEFAULT '[]'::jsonb,
  battlefield_applications JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_commander_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_treatises_year ON ${SCHEMA_NAME}.military_treatises(year_numeric ASC);

-- 32. Sa bàn Chiến thuật Bày trận & Trận đồ 3 Pha Kinh điển (Cổ đại – 12/2026)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.battle_formations (
  id TEXT PRIMARY KEY,
  short_name TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  original_or_alt_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  flag_code TEXT NOT NULL DEFAULT '',
  origin_and_strategists TEXT NOT NULL DEFAULT '',
  active_period TEXT NOT NULL DEFAULT '',
  start_year INTEGER NOT NULL DEFAULT 0,
  terrain_preset TEXT NOT NULL DEFAULT 'plain',
  ideal_terrain TEXT NOT NULL DEFAULT '',
  core_principle TEXT NOT NULL DEFAULT '',
  formation_structure TEXT NOT NULL DEFAULT '',
  weaknesses_and_counters TEXT NOT NULL DEFAULT '',
  strengths JSONB NOT NULL DEFAULT '[]'::jsonb,
  famous_battles_applied JSONB NOT NULL DEFAULT '[]'::jsonb,
  phases JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_commander_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_formations_year ON ${SCHEMA_NAME}.battle_formations(start_year ASC);

-- 33. Thư viện Kiệt tác Văn học & Tiểu thuyết Kinh điển Thế giới (Đọc trực tiếp trên Web)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.literature_works (
  id TEXT PRIMARY KEY,
  short_name TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  original_title TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  author_lifespan TEXT NOT NULL DEFAULT '',
  country_or_civilization TEXT NOT NULL DEFAULT '',
  country_iso TEXT NOT NULL DEFAULT '',
  flag_code TEXT NOT NULL DEFAULT '',
  era_id TEXT NOT NULL DEFAULT '',
  region_group TEXT NOT NULL DEFAULT '',
  genre TEXT NOT NULL DEFAULT '',
  published_period TEXT NOT NULL DEFAULT '',
  year_numeric INTEGER NOT NULL DEFAULT 0,
  chapter_count_display TEXT NOT NULL DEFAULT '',
  full_text_language_badge TEXT NOT NULL DEFAULT '',
  is_full_vietnamese_preseeded BOOLEAN NOT NULL DEFAULT FALSE,
  cover_url TEXT NOT NULL DEFAULT '',
  cover_caption TEXT NOT NULL DEFAULT '',
  historical_context TEXT NOT NULL DEFAULT '',
  plot_and_themes_summary TEXT NOT NULL DEFAULT '',
  famous_vietnamese_excerpt TEXT NOT NULL DEFAULT '',
  literary_and_historical_impact TEXT NOT NULL DEFAULT '',
  data_sources JSONB NOT NULL DEFAULT '[]'::jsonb,
  source_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  related_war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_commander_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_litworks_year ON ${SCHEMA_NAME}.literature_works(year_numeric ASC);

-- 34. Kho Toàn văn Chương / Hồi Tiểu thuyết Kinh điển (Tam Quốc 120 hồi, Truyện Kiều, Gutenberg & Wikisource Cache)
CREATE TABLE IF NOT EXISTS ${SCHEMA_NAME}.literature_chapters (
  id TEXT PRIMARY KEY,
  work_id TEXT NOT NULL,
  chapter_no INTEGER NOT NULL DEFAULT 1,
  chapter_title TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT 'vi',
  source_name TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wh_litchap_work ON ${SCHEMA_NAME}.literature_chapters(work_id, chapter_no ASC);
`;

export const TABLE_SPECS = {
  wars: {
    id: 'wars',
    label: 'Chiến dịch Quân sự & Số liệu',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'name', 'date_display', 'scale', 'troops_numeric', 'deaths_numeric'],
    searchColumns: ['id', 'name', 'english_name', 'region', 'side_a_name', 'side_b_name', 'outcome'],
    filterColumn: 'scale',
    filterOptions: ['micro', 'regional', 'major', 'world'],
    orderBy: 'start_year ASC, id ASC',
    jsonColumns: ['belligerents', 'stats', 'weapons_and_tactics', 'phases', 'key_battles', 'map_config', 'flags'],
  },
  war_battles: {
    id: 'war_battles',
    label: 'Trận đánh Định vị Bản đồ',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'name', 'battle_date', 'war_name', 'lat', 'lng'],
    searchColumns: ['id', 'name', 'war_name', 'combatants', 'summary'],
    orderBy: 'war_id ASC, battle_index ASC',
    jsonColumns: [],
  },
  commanders: {
    id: 'commanders',
    label: 'Danh tướng & Thống chế',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'name', 'title', 'lifespan', 'allegiance', 'era_id'],
    searchColumns: ['id', 'name', 'original_or_alt_name', 'title', 'allegiance', 'career_highlight'],
    filterColumn: 'era_id',
    filterOptions: ['stone-age', 'bronze-river', 'classical', 'medieval', 'early-modern', 'industrial-19c', 'twentieth-century', 'twenty-first-century'],
    orderBy: 'name ASC',
    jsonColumns: ['related_war_ids', 'match_keywords', 'campaigns_and_deeds'],
  },
  famous_armies: {
    id: 'famous_armies',
    label: 'Các Đội quân Huyền thoại & Tinh nhuệ',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'name', 'polity_name', 'active_period', 'category', 'era_id'],
    searchColumns: ['id', 'name', 'original_name', 'motto_or_nickname', 'polity_name', 'tactical_doctrine'],
    filterColumn: 'category',
    filterOptions: ['heavy-infantry', 'cavalry-chariot', 'ranged-firepower', 'naval-amphibious', 'combined-modern', 'special-elite'],
    orderBy: 'start_year ASC, id ASC',
    jsonColumns: ['combat_ratings', 'signature_weapons', 'greatest_victories', 'related_war_ids', 'related_commander_ids'],
  },
  battle_formations: {
    id: 'battle_formations',
    label: 'Chiến thuật Bày trận & Trận đồ 3 Pha',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'short_name', 'origin_and_strategists', 'active_period', 'category', 'terrain_preset'],
    searchColumns: ['id', 'name', 'short_name', 'original_or_alt_name', 'origin_and_strategists', 'core_principle'],
    filterColumn: 'category',
    filterOptions: ['vietnam-art', 'eastern-arrays', 'western-classical', 'modern-multidomain'],
    orderBy: 'start_year ASC, id ASC',
    jsonColumns: ['strengths', 'famous_battles_applied', 'phases', 'related_war_ids', 'related_commander_ids'],
  },
  military_treatises: {
    id: 'military_treatises',
    label: 'Các Bộ Binh pháp & Lý luận Quân sự',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'short_name', 'author', 'composed_period', 'tradition', 'polity_or_civilization'],
    searchColumns: ['id', 'title', 'short_name', 'original_title', 'author', 'immortal_maxim', 'core_philosophy'],
    filterColumn: 'tradition',
    filterOptions: ['vietnam', 'east-asia', 'south-west-asia', 'western-modern'],
    orderBy: 'year_numeric ASC, id ASC',
    jsonColumns: ['strategic_pillars', 'battlefield_applications', 'related_war_ids', 'related_commander_ids'],
  },
  literature_works: {
    id: 'literature_works',
    label: 'Tác phẩm Văn học & Tiểu thuyết Kinh điển',
    group: '3. Văn minh, Văn hóa, Kinh tế & Tư liệu',
    listColumns: ['id', 'short_name', 'author', 'country_or_civilization', 'published_period', 'chapter_count_display'],
    searchColumns: ['id', 'title', 'short_name', 'original_title', 'author', 'plot_and_themes_summary'],
    filterColumn: 'region_group',
    filterOptions: ['vietnam', 'east-south-asia', 'classical-renaissance-europe', 'modern-eurasia-americas'],
    orderBy: 'year_numeric ASC, id ASC',
    jsonColumns: ['data_sources', 'source_config', 'related_war_ids', 'related_commander_ids'],
  },
  literature_chapters: {
    id: 'literature_chapters',
    label: 'Toàn văn Chương / Hồi Văn học Kinh điển',
    group: '3. Văn minh, Văn hóa, Kinh tế & Tư liệu',
    listColumns: ['id', 'work_id', 'chapter_no', 'chapter_title', 'language', 'source_name'],
    searchColumns: ['id', 'work_id', 'chapter_title', 'source_name', 'content'],
    filterColumn: 'language',
    filterOptions: ['vi', 'en', 'zh', 'fr'],
    orderBy: 'work_id ASC, chapter_no ASC',
    jsonColumns: [],
  },
  tactical_scenarios: {
    id: 'tactical_scenarios',
    label: 'Sa bàn Diễn tiến Trận đánh',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'short_title', 'date_display', 'side_a_name', 'side_b_name', 'phase_count'],
    searchColumns: ['id', 'title', 'short_title', 'side_a_commander', 'side_b_commander', 'decisive_factor'],
    orderBy: 'year_numeric ASC, id ASC',
    jsonColumns: ['map_center', 'phases'],
  },
  weapons_doctrines: {
    id: 'weapons_doctrines',
    label: 'Vũ khí, Binh chủng & Chiến thuật',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'title', 'period_display', 'domain', 'origin_civilizations'],
    searchColumns: ['id', 'title', 'subtitle', 'origin_civilizations', 'summary'],
    orderBy: 'id ASC',
    jsonColumns: ['specs', 'tactical_breakthroughs', 'related_war_ids'],
  },
  espionage_stratagems: {
    id: 'espionage_stratagems',
    label: 'Tình báo, Mật mã & Mưu lược',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'title', 'period_display', 'category', 'orchestrating_side'],
    searchColumns: ['id', 'title', 'codename_or_stratagem', 'mechanism_and_execution'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['data'],
  },
  war_flags: {
    id: 'war_flags',
    label: 'Kho Quốc kỳ & Quân kỳ Lịch sử',
    group: '1. Quân sự, Trận đánh & Danh tướng',
    listColumns: ['id', 'country_name', 'name', 'url'],
    searchColumns: ['id', 'country_name', 'name'],
    orderBy: 'id ASC',
    jsonColumns: [],
  },
  countries: {
    id: 'countries',
    label: 'Biên niên sử 242 Quốc gia & Lãnh thổ',
    group: '2. Quốc gia, Vua/Nguyên thủ & Phả hệ',
    listColumns: ['id', 'name', 'capital', 'continent_id', 'subregion', 'ruler_count'],
    searchColumns: ['id', 'name', 'english_name', 'official_or_full_name', 'capital', 'subregion'],
    filterColumn: 'continent_id',
    filterOptions: ['asia', 'europe', 'africa', 'americas', 'oceania'],
    orderBy: 'name ASC',
    jsonColumns: ['timeline', 'related_war_ids', 'related_commander_ids'],
  },
  country_rulers: {
    id: 'country_rulers',
    label: 'Vua, Tổng thống, Chủ tịch & Tổng Bí thư',
    group: '2. Quốc gia, Vua/Nguyên thủ & Phả hệ',
    listColumns: ['id', 'name', 'reign', 'country_name', 'dynasty_or_era_name', 'title'],
    searchColumns: ['id', 'name', 'country_name', 'dynasty_or_era_name', 'title', 'achievement'],
    orderBy: 'country_id ASC, milestone_idx ASC, dynasty_idx ASC, ruler_idx ASC',
    jsonColumns: [],
  },
  genealogy_trees: {
    id: 'genealogy_trees',
    label: '748 Phả hệ Vương triều & Sơ đồ Lãnh đạo (→ 12/2026)',
    group: '2. Quốc gia, Vua/Nguyên thủ & Phả hệ',
    listColumns: ['id', 'short_title', 'country_name', 'polity_kind', 'period_display', 'node_count'],
    searchColumns: ['id', 'short_title', 'title', 'country_name', 'capital_display', 'historical_overview'],
    filterColumn: 'polity_kind',
    filterOptions: ['dynasty', 'modern-leadership'],
    orderBy: 'country_iso ASC, chronology_order ASC',
    jsonColumns: ['related_war_ids', 'nodes'],
  },
  genealogy_nodes: {
    id: 'genealogy_nodes',
    label: 'Nhân vật trong Sơ đồ Phả hệ & Lãnh đạo',
    group: '2. Quốc gia, Vua/Nguyên thủ & Phả hệ',
    listColumns: ['id', 'name', 'reign_or_role_period', 'tree_short_title', 'throne_order', 'generation'],
    searchColumns: ['id', 'name', 'personal_or_temple_name', 'tree_short_title', 'highlights'],
    filterColumn: 'polity_kind',
    filterOptions: ['dynasty', 'modern-leadership'],
    orderBy: 'tree_id ASC, sort_order ASC',
    jsonColumns: [],
  },
  historical_capitals: {
    id: 'historical_capitals',
    label: 'Cố đô & Kinh đô Thế giới',
    group: '3. Địa lý Lịch sử, Đế chế & Giao thương',
    listColumns: ['id', 'name', 'country_iso', 'active_period', 'modern_location'],
    searchColumns: ['id', 'name', 'ancient_names', 'modern_location', 'strategic_geography'],
    orderBy: 'start_year ASC, id ASC',
    jsonColumns: ['dynasties_hosted', 'related_war_ids'],
  },
  capital_migration_chains: {
    id: 'capital_migration_chains',
    label: '23 Tuyến Hành trình Thiên đô',
    group: '3. Địa lý Lịch sử, Đế chế & Giao thương',
    listColumns: ['id', 'title', 'civilization', 'country_iso', 'waypoint_count'],
    searchColumns: ['id', 'title', 'civilization', 'summary'],
    orderBy: 'id ASC',
    jsonColumns: ['waypoints'],
  },
  historical_empires: {
    id: 'historical_empires',
    label: '12 Đại Đế chế (Atlas)',
    group: '3. Địa lý Lịch sử, Đế chế & Giao thương',
    listColumns: ['id', 'name', 'period_display', 'peak_area_display', 'capital_name'],
    searchColumns: ['id', 'name', 'native_name', 'capital_name', 'summary'],
    orderBy: 'id ASC',
    jsonColumns: ['territory_iso_codes', 'capital', 'key_cities', 'map_view', 'supreme_rulers', 'related_war_ids'],
  },
  trade_routes: {
    id: 'trade_routes',
    label: 'Tuyến Giao thương, Hàng hải & Di cư',
    group: '3. Địa lý Lịch sử, Đế chế & Giao thương',
    listColumns: ['id', 'name', 'category', 'period_display', 'distance_display'],
    searchColumns: ['id', 'name', 'english_name', 'pioneers_or_powers', 'summary'],
    orderBy: 'id ASC',
    jsonColumns: ['map_view', 'path_coordinates', 'stops', 'exchanged_goods_and_ideas'],
  },
  historical_treaties: {
    id: 'historical_treaties',
    label: 'Hòa ước & Đường Phân chia Địa chính trị',
    group: '3. Địa lý Lịch sử, Đế chế & Giao thương',
    listColumns: ['id', 'name', 'signed_date_display', 'signing_location_name', 'category'],
    searchColumns: ['id', 'name', 'english_or_original_name', 'signing_location_name', 'territorial_and_geopolitical_shift'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['signatories', 'data'],
  },
  historical_eras: {
    id: 'historical_eras',
    label: '8 Đại Kỷ nguyên Nhân loại',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'order_no', 'name', 'period_display', 'world_population'],
    searchColumns: ['id', 'name', 'short_name', 'summary'],
    orderBy: 'order_no ASC',
    jsonColumns: ['sub_periods', 'timeline_events'],
  },
  world_wonders: {
    id: 'world_wonders',
    label: '30 Kỳ quan Thế giới',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'name', 'country', 'category_id', 'date_built_or_age'],
    searchColumns: ['id', 'name', 'native_or_english_name', 'country', 'summary'],
    orderBy: 'year_numeric ASC, id ASC',
    jsonColumns: ['data'],
  },
  human_achievements: {
    id: 'human_achievements',
    label: 'Thành tựu Khoa học – Công nghệ Nhân loại',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'title', 'date_display', 'domain', 'civilization_or_origin'],
    searchColumns: ['id', 'title', 'subtitle', 'civilization_or_origin', 'summary'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['pioneers', 'data'],
  },
  architectural_wonders: {
    id: 'architectural_wonders',
    label: 'Tuyệt tác Kiến trúc Nhân loại',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'name', 'date_display', 'country', 'style'],
    searchColumns: ['id', 'name', 'original_name', 'country', 'style', 'description'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['data'],
  },
  cultural_milestones: {
    id: 'cultural_milestones',
    label: 'Lịch sử Văn hóa & Tri thức',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'title', 'date_display', 'domain', 'region'],
    searchColumns: ['id', 'title', 'subtitle', 'region', 'summary'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['key_figures', 'core_breakthroughs'],
  },
  religions: {
    id: 'religions',
    label: 'Tín ngưỡng & Tôn giáo Thế giới',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'name', 'founded_display', 'origin_place', 'adherents_2026'],
    searchColumns: ['id', 'name', 'original_term', 'origin_place', 'historical_impact'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['data'],
  },
  historical_cataclysms: {
    id: 'historical_cataclysms',
    label: 'Đại dịch, Thảm họa & Khí hậu',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'name', 'period_display', 'category', 'casualties_or_scale_estimate'],
    searchColumns: ['id', 'name', 'english_or_scientific_name', 'epicenter_name', 'historical_turning_point'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['data'],
  },
  economic_milestones: {
    id: 'economic_milestones',
    label: 'Lịch sử Tiền tệ & Kinh tế',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'title', 'period_display', 'domain', 'origin_region'],
    searchColumns: ['id', 'title', 'english_subtitle', 'origin_region', 'mechanism_and_innovation'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['data'],
  },
  immortal_documents: {
    id: 'immortal_documents',
    label: 'Văn kiện, Chiếu, Hịch & Tuyên ngôn',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'title', 'date_display', 'author_or_issuer', 'place_of_proclamation'],
    searchColumns: ['id', 'title', 'original_title_or_subtitle', 'author_or_issuer', 'place_of_proclamation'],
    orderBy: 'year_numeric ASC',
    jsonColumns: ['immortal_excerpts', 'data'],
  },
  curated_journeys: {
    id: 'curated_journeys',
    label: 'Hành trình Lịch sử Chuyên đề',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'title', 'theme_badge', 'stop_count', 'estimated_minutes'],
    searchColumns: ['id', 'title', 'subtitle', 'overview'],
    orderBy: 'id ASC',
    jsonColumns: ['stops'],
  },
  historical_lexicon: {
    id: 'historical_lexicon',
    label: 'Từ điển Quan chế & Học thuyết',
    group: '4. Văn minh, Kỳ quan, Kinh tế & Tư liệu',
    listColumns: ['id', 'term', 'han_viet_or_origin', 'category', 'era_scope'],
    searchColumns: ['id', 'term', 'han_viet_or_origin', 'core_definition'],
    orderBy: 'id ASC',
    jsonColumns: ['historical_examples', 'data'],
  },
  media_catalog: {
    id: 'media_catalog',
    label: 'Tư liệu Ảnh Bảo tàng & Minh họa',
    group: '5. Kho Ảnh Tư liệu & Tủ Hồ sơ Người dùng',
    listColumns: ['id', 'collection_type', 'target_id', 'title', 'source'],
    searchColumns: ['id', 'target_id', 'title', 'caption', 'source'],
    filterColumn: 'collection_type',
    filterOptions: ['war', 'wonder', 'culture', 'religion'],
    orderBy: 'collection_type ASC, target_id ASC, item_index ASC',
    jsonColumns: [],
  },
  user_bookmarks: {
    id: 'user_bookmarks',
    label: 'Tủ Hồ sơ Đã lưu & Ghi chú Nghiên cứu',
    group: '5. Kho Ảnh Tư liệu & Tủ Hồ sơ Người dùng',
    listColumns: ['id', 'kind', 'title', 'subtitle', 'note'],
    searchColumns: ['id', 'title', 'subtitle', 'note'],
    filterColumn: 'kind',
    filterOptions: ['country', 'war', 'commander'],
    orderBy: 'saved_at DESC',
    jsonColumns: [],
  },
};

let pool = null;
let poolUrl = '';
let initPromise = null;
let redisClient = null;
let redisConnecting = null;

export function isConfigured() {
  autoConfigureLocalPostgres();
  return Boolean(process.env.CHRONOS_DATABASE_URL);
}

export function getPool() {
  if (!isConfigured()) return null;
  const targetUrl = process.env.CHRONOS_DATABASE_URL || '';
  if (pool && poolUrl && poolUrl !== targetUrl) {
    const oldPool = pool;
    pool = null;
    initPromise = null;
    oldPool.end().catch(() => {});
  }
  if (!pool) {
    poolUrl = targetUrl;
    pool = new Pool({
      connectionString: targetUrl,
      options: `-c search_path=${SCHEMA_NAME}`,
      max: 14,
      connectionTimeoutMillis: 4500,
      idleTimeoutMillis: 30000,
    });
    pool.on('error', () => {});
  }
  return pool;
}

async function getRedis() {
  autoConfigureLocalPostgres();
  if (!process.env.CHRONOS_REDIS_URL) return null;
  if (redisClient?.isOpen) return redisClient;
  if (!redisConnecting) {
    redisConnecting = (async () => {
      try {
        const c = createRedisClient({
          url: process.env.CHRONOS_REDIS_URL,
          socket: { reconnectStrategy: (n) => (n < 3 ? 300 : false) },
        });
        c.on('error', () => {});
        await c.connect();
        redisClient = c;
        return c;
      } catch {
        return null;
      } finally {
        redisConnecting = null;
      }
    })();
  }
  return redisConnecting;
}

export async function invalidateChronosCache(prefix = 'chronos:') {
  const r = await getRedis();
  if (!r) return;
  try {
    const keys = await r.keys(`${prefix}*`);
    if (keys.length > 0) await r.del(keys);
  } catch {
    // ignore cache flush errors
  }
}

export async function rememberCache(key, ttlSec, loader) {
  const fullKey = `chronos:${key}`;
  const r = await getRedis();
  if (r) {
    try {
      const hit = await r.get(fullKey);
      if (hit) return JSON.parse(hit);
    } catch {
      // ignore
    }
  }
  const fresh = await loader();
  if (r && fresh !== undefined) {
    try {
      await r.setEx(fullKey, ttlSec, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }
  return fresh;
}

export async function ensureReady() {
  if (!isConfigured()) return false;
  if (!initPromise) {
    initPromise = (async () => {
      await ensureWorldHistoryDatabaseExists();
      const p = getPool();
      await p.query(WORLD_HISTORY_DDL);
      return true;
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export async function query(sql, params = []) {
  await ensureReady();
  return getPool().query(sql, params);
}

export async function getTablesOverview() {
  await ensureReady();
  const entries = Object.values(TABLE_SPECS);
  const unionParts = entries.map(
    (sp) =>
      `SELECT '${sp.id}' AS table_id, COUNT(*)::int AS row_count FROM ${SCHEMA_NAME}.${sp.id}`
  );
  const { rows } = await query(unionParts.join(' UNION ALL '));
  const countMap = Object.fromEntries(
    rows.map((r) => [r.table_id, Number(r.row_count) || 0])
  );

  return entries.map((sp) => ({
    id: sp.id,
    qualifiedName: `${SCHEMA_NAME}.${sp.id}`,
    label: sp.label,
    group: sp.group,
    count: countMap[sp.id] || 0,
    listColumns: sp.listColumns,
    searchColumns: sp.searchColumns,
    filterColumn: sp.filterColumn || null,
    filterOptions: sp.filterOptions || [],
    jsonColumns: sp.jsonColumns || [],
  }));
}

export async function getDatabaseStatus() {
  const cfg = autoConfigureLocalPostgres();
  if (!cfg.configured) {
    return {
      enabled: false,
      connected: false,
      database: DATABASE_NAME,
      schema: SCHEMA_NAME,
    };
  }

  await ensureReady();
  const [verRes, sizeRes, clusterDbsRes, tables, rClient] =
    await Promise.all([
      query('SHOW server_version'),
      query(
        `SELECT pg_size_pretty(pg_database_size(current_database())) AS db_size, current_database() AS db_name`
      ),
      query(
        `SELECT datname,
                pg_catalog.pg_get_userbyid(datdba) AS owner,
                pg_size_pretty(pg_database_size(datname)) AS size
         FROM pg_database
         WHERE datistemplate = false AND datname IN ('world_history', 'footballheritage')
         ORDER BY CASE WHEN datname = 'world_history' THEN 0 ELSE 1 END`
      ),
      getTablesOverview(),
      getRedis(),
    ]);

  let redisKeys = 0;
  if (rClient) {
    try {
      const k = await rClient.keys('chronos:*');
      redisKeys = k.length;
    } catch {
      // ignore
    }
  }

  const totalRows = tables.reduce((s, t) => s + t.count, 0);
  const counts = Object.fromEntries(tables.map((t) => [t.id, t.count]));

  return {
    enabled: true,
    connected: true,
    host: cfg.hostDisplay,
    database: sizeRes.rows[0]?.db_name || cfg.databaseDisplay,
    databaseSize: sizeRes.rows[0]?.db_size || '',
    serverVersion: verRes.rows[0]?.server_version || 'PostgreSQL',
    schema: SCHEMA_NAME,
    clusterDatabases: clusterDbsRes.rows.map((r) => ({
      database: r.datname,
      owner: r.owner,
      size: r.size,
      projectNote:
        r.datname === 'world_history'
          ? 'Project Đại Biên Niên Sử Thế Giới (CHRONOS & STRATEGOS — 30 bảng độc lập)'
          : 'Project Lịch sử áo bóng đá (FootballHeritage — giữ nguyên độc lập)',
    })),
    redis: {
      connected: Boolean(rClient?.isOpen),
      namespace: 'chronos:*',
      activeKeys: redisKeys,
    },
    totalTables: tables.length,
    totalRows,
    tables,
    counts,
  };
}

export async function listTableRows(
  tableId,
  { page = 1, limit = 25, q = '', filter = '' } = {}
) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error(`Bảng không tồn tại trong schema ${SCHEMA_NAME}: ${tableId}`);

  const pgNum = Math.max(1, parseInt(String(page), 10) || 1);
  const lim = Math.max(1, Math.min(200, parseInt(String(limit), 10) || 25));
  const offset = (pgNum - 1) * lim;

  const conds = [];
  const args = [];

  if (filter && filter !== 'ALL' && spec.filterColumn) {
    args.push(String(filter));
    conds.push(`${spec.filterColumn} = $${args.length}`);
  }

  if (q && String(q).trim()) {
    args.push(`%${String(q).trim()}%`);
    const searchClauses = spec.searchColumns.map(
      (col) => `CAST(${col} AS TEXT) ILIKE $${args.length}`
    );
    conds.push(`(${searchClauses.join(' OR ')})`);
  }

  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const selectCols = Array.from(
    new Set(['id', ...spec.listColumns, 'updated_at'])
  ).join(', ');

  const [countRes, rowsRes] = await Promise.all([
    query(
      `SELECT COUNT(*)::int AS total FROM ${SCHEMA_NAME}.${spec.id} ${where}`,
      args
    ),
    query(
      `SELECT ${selectCols} FROM ${SCHEMA_NAME}.${spec.id} ${where} ORDER BY ${spec.orderBy} LIMIT $${
        args.length + 1
      } OFFSET $${args.length + 2}`,
      [...args, lim, offset]
    ),
  ]);

  return {
    schema: SCHEMA_NAME,
    table: spec.id,
    label: spec.label,
    page: pgNum,
    limit: lim,
    total: countRes.rows[0]?.total || 0,
    columns: spec.listColumns,
    filterColumn: spec.filterColumn || null,
    filterOptions: spec.filterOptions || [],
    items: rowsRes.rows,
  };
}

export async function getTableRowById(tableId, rowId) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const { rows } = await query(
    `SELECT * FROM ${SCHEMA_NAME}.${spec.id} WHERE id = $1`,
    [String(rowId)]
  );
  return rows[0] || null;
}

export async function upsertTableRow(tableId, payload) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  if (!payload || typeof payload !== 'object' || !payload.id) {
    throw new Error('Bản ghi bắt buộc phải có trường khóa chính "id"');
  }

  // Get actual valid column names of this table from information_schema
  const colMeta = await query(
    `SELECT column_name, data_type
     FROM information_schema.columns
     WHERE table_schema = $1 AND table_name = $2`,
    [SCHEMA_NAME, spec.id]
  );
  const validTypes = new Map(
    colMeta.rows.map((r) => [r.column_name, r.data_type])
  );

  const keys = Object.keys(payload).filter(
    (k) => validTypes.has(k) && k !== 'updated_at'
  );
  if (!keys.includes('id')) keys.unshift('id');

  const colsSql = keys.join(', ');
  const values = [];
  const placeholders = keys.map((k, idx) => {
    const dt = validTypes.get(k);
    const rawVal = payload[k];
    if (dt === 'jsonb') {
      const jsonStr =
        typeof rawVal === 'string' ? rawVal : JSON.stringify(rawVal ?? {});
      values.push(jsonStr);
      return `$${idx + 1}::jsonb`;
    }
    values.push(rawVal);
    return `$${idx + 1}`;
  });

  const updates = keys
    .filter((k) => k !== 'id')
    .map((k) => `${k} = EXCLUDED.${k}`);
  if (validTypes.has('updated_at')) {
    updates.push('updated_at = NOW()');
  }

  const sql = updates.length
    ? `INSERT INTO ${SCHEMA_NAME}.${spec.id} (${colsSql}) VALUES (${placeholders.join(
        ', '
      )}) ON CONFLICT (id) DO UPDATE SET ${updates.join(', ')} RETURNING *`
    : `INSERT INTO ${SCHEMA_NAME}.${spec.id} (${colsSql}) VALUES (${placeholders.join(
        ', '
      )}) ON CONFLICT (id) DO NOTHING RETURNING *`;

  const { rows } = await query(sql, values);
  await invalidateChronosCache();
  return rows[0] || payload;
}

export async function deleteTableRow(tableId, rowId) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const { rowCount } = await query(
    `DELETE FROM ${SCHEMA_NAME}.${spec.id} WHERE id = $1`,
    [String(rowId)]
  );
  await invalidateChronosCache();
  return (rowCount || 0) > 0;
}

// Bookmarks & Research Notes live PostgreSQL sync
export async function listUserBookmarks() {
  const { rows } = await query(
    `SELECT id, kind, target_id, title, subtitle, note, saved_at
     FROM ${SCHEMA_NAME}.user_bookmarks
     ORDER BY saved_at DESC`
  );
  return rows.map((r) => ({
    kind: r.kind,
    id: r.target_id,
    title: r.title,
    subtitle: r.subtitle,
    note: r.note || '',
    savedAt: Number(r.saved_at) || Date.now(),
  }));
}

export async function syncUserBookmarksBatch(items) {
  if (!Array.isArray(items)) return [];
  await ensureReady();
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    await client.query(`SET LOCAL search_path TO ${SCHEMA_NAME}`);
    await client.query(`DELETE FROM ${SCHEMA_NAME}.user_bookmarks`);
    for (const b of items) {
      if (!b || !b.kind || !b.id) continue;
      const pk = `${b.kind}:${b.id}`;
      await client.query(
        `INSERT INTO ${SCHEMA_NAME}.user_bookmarks (id, kind, target_id, title, subtitle, note, saved_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           subtitle = EXCLUDED.subtitle,
           note = EXCLUDED.note,
           saved_at = EXCLUDED.saved_at,
           updated_at = NOW()`,
        [
          pk,
          String(b.kind),
          String(b.id),
          String(b.title || b.id),
          String(b.subtitle || ''),
          String(b.note || ''),
          Number(b.savedAt) || Date.now(),
        ]
      );
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
  return listUserBookmarks();
}

export async function closePool() {
  if (redisClient?.isOpen) {
    try {
      await redisClient.quit();
    } catch {}
    redisClient = null;
  }
  if (pool) {
    const p = pool;
    pool = null;
    initPromise = null;
    try {
      await p.end();
    } catch {}
  }
}

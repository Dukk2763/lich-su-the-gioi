import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function worldHistoryPostgresPlugin(): Plugin {
  const apiUrl =
    new URL('./server/worldHistoryApi.mjs', import.meta.url).href +
    '?db=world_history_v7';
  return {
    name: 'world-history-postgres-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/db')) {
          return next();
        }
        const method = String(req.method || 'GET').toUpperCase();
        const isAdminOnly =
          req.url.startsWith('/api/db/reseed') ||
          req.url.startsWith('/api/db/status') ||
          req.url.startsWith('/api/db/tables') ||
          (req.url.startsWith('/api/db/table/') && method !== 'GET');
        if (isAdminOnly) {
          res.statusCode = 403;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Endpoint quản trị chỉ được phép truy cập từ Web Admin (port 5174).',
            })
          );
          return;
        }
        try {
          const { handleWorldHistoryApi } = await import(apiUrl);
          const handled = await handleWorldHistoryApi(req, res);
          if (!handled) next();
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            })
          );
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/db')) {
          return next();
        }
        const method = String(req.method || 'GET').toUpperCase();
        const isAdminOnly =
          req.url.startsWith('/api/db/reseed') ||
          req.url.startsWith('/api/db/status') ||
          req.url.startsWith('/api/db/tables') ||
          (req.url.startsWith('/api/db/table/') && method !== 'GET');
        if (isAdminOnly) {
          res.statusCode = 403;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Endpoint quản trị chỉ được phép truy cập từ Web Admin (port 5174).',
            })
          );
          return;
        }
        const { handleWorldHistoryApi } = await import(apiUrl);
        const handled = await handleWorldHistoryApi(req, res);
        if (!handled) next();
      });
    },
  };
}

const IS_GH_PAGES = process.env.GITHUB_PAGES === 'true';
const GH_PAGES_BASE = '/lich-su-the-gioi/';

function githubPagesSpaPlugin(): Plugin {
  return {
    name: 'github-pages-spa-assets',
    apply: 'build',
    generateBundle(_options, bundle) {
      if (!IS_GH_PAGES) return;
      const prefix = GH_PAGES_BASE.replace(/\/+$/, '');
      for (const item of Object.values(bundle)) {
        if (item.type === 'chunk') {
          item.code = item.code
            .replace(/(['"`])\/images\//g, `$1${prefix}/images/`)
            .replace(/(['"`])\/data\//g, `$1${prefix}/data/`);
        }
      }
      const indexAsset = bundle['index.html'];
      if (indexAsset && indexAsset.type === 'asset') {
        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: indexAsset.source,
        });
      }
    },
  };
}

export default defineConfig({
  base: IS_GH_PAGES ? GH_PAGES_BASE : '/',
  plugins: [react(), tailwindcss(), worldHistoryPostgresPlugin(), githubPagesSpaPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    chunkSizeWarningLimit: 6500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('leaflet')) return 'vendor-leaflet';
            return 'vendor-react';
          }
          // Tiny flag registry used by App header & cards (keep separate from 3.1MB commanders chunk!)
          if (id.includes('src/data/warFlags')) {
            return 'data-war-flags';
          }
          // Pure leaf portrait & bloodline metadata (no imports -> prevents circular chunks!)
          if (id.includes('src/data/monarchBloodlinesAndPortraits')) {
            return 'data-monarch-portraits';
          }
          if (id.includes('src/data/worldCountriesHistory')) {
            return 'data-world-countries';
          }
          if (id.includes('src/data/wars/')) {
            return 'data-wars';
          }
          if (
            id.includes('src/data/commanders') ||
            id.includes('src/data/extraCommandersWave2')
          ) {
            return 'data-commanders';
          }
          if (
            id.includes('src/data/worldLiterature') ||
            id.includes('src/data/extraWorldLiterature') ||
            id.includes('src/data/extraWorldLiteratureWave2') ||
            id.includes('src/data/extraWorldLiteratureWave3')
          ) {
            return 'data-literature';
          }
          if (
            id.includes('src/data/famousArmies') ||
            id.includes('src/data/extraFamousArmies') ||
            id.includes('src/data/militaryTreatises') ||
            id.includes('src/data/battleFormations') ||
            id.includes('src/data/extraBattleFormations') ||
            id.includes('src/data/weaponsAndTactics')
          ) {
            return 'data-military-art';
          }
          if (
            id.includes('src/data/tacticalBattleScenarios') ||
            id.includes('src/data/extraTacticalScenariosPart1') ||
            id.includes('src/data/extraTacticalScenariosPart2') ||
            id.includes('src/data/historicalCapitals') ||
            id.includes('src/data/worldHistoricalCapitalsSupplement') ||
            id.includes('src/data/worldHistoricalCapitalsWave2') ||
            id.includes('src/data/historicalEmpires') ||
            id.includes('src/data/tradeAndExplorationRoutes')
          ) {
            return 'data-maps-capitals';
          }
          if (
            id.includes('src/data/worldWonders') ||
            id.includes('src/data/humanAchievements')
          ) {
            return 'data-wonders-achievements';
          }
          if (
            id.includes('src/data/royalGenealogies') ||
            id.includes('src/data/worldDynastiesSupplement') ||
            id.includes('src/data/chinaSplitDynasties') ||
            id.includes('src/data/mongolKhanatesAndModernSpecs') ||
            id.includes('src/data/modernLeadershipEngine') ||
            id.includes('src/data/dynastyHistoricalOverviews') ||
            id.includes('src/data/worldDynastiesEngine')
          ) {
            return 'data-genealogy';
          }
          if (
            id.includes('src/data/historicalTreaties') ||
            id.includes('src/data/pandemicsAndClimate') ||
            id.includes('src/data/economicAndMonetaryHistory') ||
            id.includes('src/data/immortalDocuments') ||
            id.includes('src/data/curatedJourneys') ||
            id.includes('src/data/espionageAndStratagems') ||
            id.includes('src/data/historicalLexicon')
          ) {
            return 'data-thematic-archives';
          }
        },
      },
    },
  },
});

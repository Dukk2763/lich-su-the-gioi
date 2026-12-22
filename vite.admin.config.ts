import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

function adminPostgresPlugin(): Plugin {
  const apiUrl =
    new URL('./server/worldHistoryApi.mjs', import.meta.url).href +
    '?db=world_history_admin';
  return {
    name: 'world-history-admin-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();
        if (req.url === '/' || req.url.startsWith('/?')) {
          req.url = '/admin.html';
          return next();
        }
        if (!req.url.startsWith('/api/db')) {
          return next();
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
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), adminPostgresPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5174,
    strictPort: true,
    open: false,
  },
  build: {
    outDir: 'dist-admin',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        admin: path.resolve(__dirname, 'admin.html'),
      },
    },
  },
});

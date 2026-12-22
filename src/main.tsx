import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import './index.css';
import App from './App.tsx';
import { ModuleErrorBoundary } from './components/ModuleErrorBoundary';

// Global resilient image error handler: prevents broken-image icons across all 89+ <img> tags
if (typeof window !== 'undefined') {
  window.addEventListener(
    'error',
    (event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement && !target.dataset.safeImgHandled) {
        target.dataset.safeImgHandled = '1';
        target.classList.add('img-fallback-hidden');
      }
    },
    true
  );

  // Register offline/cache Service Worker in production builds
  const metaEnv = (import.meta as ImportMeta & { env?: { PROD?: boolean; BASE_URL?: string } }).env;
  const isProd = Boolean(metaEnv?.PROD);
  const baseUrl = metaEnv?.BASE_URL || '/';
  if (isProd && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(`${baseUrl}sw.js`).catch(() => {});
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ModuleErrorBoundary moduleLabel="ứng dụng">
      <App />
    </ModuleErrorBoundary>
  </StrictMode>
);

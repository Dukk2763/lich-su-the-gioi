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
  const isProd = Boolean((import.meta as ImportMeta & { env?: { PROD?: boolean } }).env?.PROD);
  if (isProd && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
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

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ModuleErrorBoundary } from './components/ModuleErrorBoundary';
import { AdminPortalView } from './components/AdminPortalView';

const PUBLIC_SITE_ORIGIN =
  (import.meta as ImportMeta & { env?: { VITE_PUBLIC_ORIGIN?: string } }).env
    ?.VITE_PUBLIC_ORIGIN || 'http://localhost:5173';

function openOnPublicSite(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  window.open(`${PUBLIC_SITE_ORIGIN}${clean}`, '_blank', 'noopener,noreferrer');
}

createRoot(document.getElementById('admin-root')!).render(
  <StrictMode>
    <ModuleErrorBoundary moduleLabel="Trang Quản Trị (Admin Console)">
      <AdminPortalView
        onExitAdmin={() => openOnPublicSite('/chien-tranh')}
        onNavigatePath={openOnPublicSite}
      />
    </ModuleErrorBoundary>
  </StrictMode>
);

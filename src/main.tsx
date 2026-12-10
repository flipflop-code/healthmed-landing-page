import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes, { RoutePageMap } from './AppRoutes.tsx';
import './index.css';

function normalizePathname(pathname: string): string {
  const rawPath = pathname.split('?')[0].split('#')[0];
  return (rawPath !== '/' ? rawPath.replace(/\/+$/, '') : '/') || '/';
}

async function loadInitialPages(pathname: string): Promise<Partial<RoutePageMap>> {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    const mod = await import('./pages/Home');
    return { Home: mod.default };
  }

  if (normalized === '/contact') {
    const mod = await import('./pages/Contact');
    return { Contact: mod.default };
  }

  if (normalized === '/insights' || normalized === '/blog') {
    const mod = await import('./pages/Insights');
    return { Insights: mod.default };
  }

  if (/^\/(?:insights|blog)\/[^/]+$/.test(normalized)) {
    const mod = await import('./pages/BlogDetails');
    return { BlogDetails: mod.default };
  }

  if (normalized === '/hospital-management-software') {
    const mod = await import('./pages/HospitalManagementSoftware');
    return { HospitalManagementSoftware: mod.default };
  }

  if (normalized === '/clinical-management-software') {
    const mod = await import('./pages/ClinicalManagementSoftware');
    return { ClinicalManagementSoftware: mod.default };
  }

  if (normalized === '/lab-management-software') {
    const mod = await import('./pages/LabManagementSoftware');
    return { LabManagementSoftware: mod.default };
  }

  const mod = await import('./pages/NotFound');
  return { NotFound: mod.default };
}

async function mount() {
  const container = document.getElementById('root')!;
  const initialPages = await loadInitialPages(window.location.pathname);

  const app = (
    <StrictMode>
      <BrowserRouter>
        <AppRoutes initialPages={initialPages} />
      </BrowserRouter>
    </StrictMode>
  );

  if (container.hasChildNodes()) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}

void mount();


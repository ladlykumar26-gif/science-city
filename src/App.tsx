/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AdminPanel } from './components/admin/AdminPanel';
import { LoadingScreen } from './components/LoadingScreen';
import { PublicSite } from './components/PublicSite';
import { CmsProvider, useCms } from './context/CmsContext';
import type { PageId } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'attractions',
  'gallery',
  'visitor-info',
  'contact',
  'admin',
];

function readInitialPage(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function AppShell() {
  const { cms } = useCms();
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageId>(readInitialPage);

  const handleLoadingDone = useCallback(() => {
    setLoading(false);
  }, []);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: page === 'admin' ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    if (currentPage === 'admin') {
      document.title = `Admin Portal – ${cms.brandName}`;
    } else if (currentPage === 'home') {
      document.title = cms.seo.siteTitle;
    } else {
      const label =
        currentPage.charAt(0).toUpperCase() +
        currentPage.slice(1).replace('-', ' ');
      document.title = `${label} – ${cms.brandName}`;
    }
  }, [currentPage, cms.brandName, cms.seo.siteTitle]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readInitialPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (currentPage === 'admin') {
    return <AdminPanel onBackToSite={() => navigate('home')} />;
  }

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingDone} />}
      <PublicSite currentPage={currentPage} onNavigate={navigate} />
    </>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <AppShell />
    </CmsProvider>
  );
}

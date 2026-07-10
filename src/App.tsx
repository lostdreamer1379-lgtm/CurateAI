import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AppLayout from '@layouts/AppLayout';
import RouteFallback from '@components/shared/RouteFallback';
import { ROUTES } from '@constants/routes';

const HomePage = lazy(() => import('@pages/HomePage'));
const LibraryPage = lazy(() => import('@pages/LibraryPage'));

export default function App() {
  const location = useLocation();

  return (
    <AppLayout>
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.LIBRARY} element={<LibraryPage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </AppLayout>
  );
}

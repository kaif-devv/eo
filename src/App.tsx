import { Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Box } from '@mui/material';

import { HashScroll } from './components/common/HashScroll';
import { SiteLayout } from './components/layout/SiteLayout';
import { ReservationProvider } from './contexts/ReservationContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })),
);
const MenuPage = lazy(() =>
  import('./pages/MenuPage').then((module) => ({ default: module.MenuPage })),
);

export default function App() {
  return (
    <ReservationProvider>
      <HashScroll />
      <SiteLayout>
        <Suspense
          fallback={
            <Box sx={{ minHeight: '70vh', bgcolor: 'background.default' }} />
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </SiteLayout>
    </ReservationProvider>
  );
}

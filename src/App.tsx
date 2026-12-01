import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { BranchProvider } from './context/BranchContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { BranchesPage } from './pages/BranchesPage';
import { ZamalekBranchPage } from './pages/ZamalekBranchPage';
import { MountainViewBranchPage } from './pages/MountainViewBranchPage';
import { MenuPage } from './pages/MenuPage';
import { SpecialMomentsPage } from './pages/SpecialMomentsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BranchProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#392A46]">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/our-story" element={<OurStoryPage />} />
                <Route path="/branches" element={<BranchesPage />} />
                <Route path="/branches/zamalek" element={<ZamalekBranchPage />} />
                <Route path="/branches/mountain-view" element={<MountainViewBranchPage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/special-moments" element={<SpecialMomentsPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/reservations" element={<ReservationsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </BranchProvider>
    </LanguageProvider>
  );
};

export default App;

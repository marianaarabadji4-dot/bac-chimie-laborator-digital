/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { Home } from './pages/Home';
import { Grade10 } from './pages/Grade10';
import { Grade11 } from './pages/Grade11';
import { Grade12 } from './pages/Grade12';
import { LessonPage } from './pages/Lesson';
import { InorganicChemistry } from './pages/InorganicChemistry';
import { OrganicChemistry } from './pages/OrganicChemistry';
import { AssessmentsPage } from './pages/Assessments';
import { LaboratoryPage } from './pages/Laboratory';
import { GamesPage } from './pages/Games';
import { PeriodicTablePage } from './pages/PeriodicTablePage';
import { FormulaLibraryPage } from './pages/FormulaLibrary';
import { GlossaryPage } from './pages/Glossary';
import { SynthesisPage } from './pages/Synthesis';
import { TextbooksPage } from './pages/TextbooksPage';
import { AnceResourcesPage } from './pages/AnceResourcesPage';
import { ResourcesPage } from './pages/Resources';
import { MultimediaLibraryPage } from './pages/MultimediaLibraryPage';
import { ProgressPage } from './pages/Progress';
import { TeachersPage } from './pages/Teachers';
import { AboutPage } from './pages/About';
import { ImpactEducationalPage } from './pages/ImpactEducational';
import { PrivacyPage } from './pages/Privacy';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F1F5F9] dark:bg-[#081B32] text-slate-900 dark:text-slate-100 transition-colors">
      <ScrollToTop />

      <div className="no-print">
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="no-print">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />
        </div>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clasa-10" element={<Grade10 />} />
            <Route path="/clasa-11" element={<Grade11 />} />
            <Route path="/clasa-12" element={<Grade12 />} />
            <Route path="/lectie/:lessonId" element={<LessonPage />} />
            <Route path="/lectii/:lessonId" element={<LessonPage />} />
            <Route path="/chimie-anorganica" element={<InorganicChemistry />} />
            <Route path="/chimie-organica" element={<OrganicChemistry />} />
            <Route path="/evaluari" element={<AssessmentsPage />} />
            <Route path="/laborator" element={<LaboratoryPage />} />
            <Route path="/jocuri" element={<GamesPage />} />
            <Route path="/tabel-periodic" element={<PeriodicTablePage />} />
            <Route path="/formule" element={<FormulaLibraryPage />} />
            <Route path="/dictionar" element={<GlossaryPage />} />
            <Route path="/fise-sinteza" element={<SynthesisPage />} />
            <Route path="/manuale" element={<TextbooksPage />} />
            <Route path="/resurse-ance" element={<AnceResourcesPage />} />
            <Route path="/resurse" element={<ResourcesPage />} />
            <Route path="/biblioteca-multimedia" element={<MultimediaLibraryPage />} />
            <Route path="/progres" element={<ProgressPage />} />
            <Route path="/profesori" element={<TeachersPage />} />
            <Route path="/despre" element={<AboutPage />} />
            <Route path="/impact-educational" element={<ImpactEducationalPage />} />
            <Route path="/siguranta-digitala" element={<PrivacyPage />} />
            <Route path="/drepturi-de-autor" element={<PrivacyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <div className="no-print">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Hash navigation avoids 404 errors when opening lessons directly on GitHub Pages.
  const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

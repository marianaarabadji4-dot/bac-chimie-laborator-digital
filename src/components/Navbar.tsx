import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Moon, Sun, TrendingUp } from 'lucide-react';
import { SearchBar } from './SearchBar';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Acasă',
  '/clasa-10': 'Clasa a X-a',
  '/clasa-11': 'Clasa a XI-a',
  '/clasa-12': 'Clasa a XII-a',
  '/chimie-anorganica': 'Chimia anorganică',
  '/chimie-organica': 'Chimia organică',
  '/evaluari': 'Evaluări sumative',
  '/laborator': 'Laborator virtual',
  '/jocuri': 'Jocuri educaționale',
  '/tabel-periodic': 'Tabel periodic interactiv',
  '/formule': 'Biblioteca formulelor chimice',
  '/dictionar': 'Dicționar chimic',
  '/fise-sinteza': 'Fișe de sinteză',
  '/biblioteca-multimedia': 'Biblioteca multimedia',
  '/manuale': 'Manuale digitale',
  '/resurse-ance': 'Resurse oficiale BAC – ANCE',
  '/resurse': 'Manuale și resurse oficiale',
  '/progres': 'Progresul meu',
  '/profesori': 'Resurse pentru profesori',
  '/despre': 'Despre proiect și autor',
  '/impact-educational': 'Impactul educațional',
  '/siguranta-digitala': 'Bibliografie, siguranță digitală și drepturi de autor',
  '/drepturi-de-autor': 'Drepturi de autor',
};

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenMobileMenu,
}) => {
  const location = useLocation();
  const isLesson =
    location.pathname.startsWith('/lectie/') || location.pathname.startsWith('/lectii/');
  const currentTitle = isLesson
    ? 'Lecție interactivă'
    : ROUTE_TITLES[location.pathname] ?? 'LabBAC CHIMIE';

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#081B32]/95 backdrop-blur border-b border-slate-200 dark:border-[#1E436B] px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Deschide meniul de navigare"
          className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#12365A]"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
          <Link to="/" className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap">
            LabBAC CHIMIE
          </Link>
          {location.pathname !== '/' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-medium text-slate-900 dark:text-white truncate">
                {currentTitle}
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="flex-1 max-w-md hidden md:block">
        <SearchBar />
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Comută la modul luminos' : 'Comută la modul întunecat'}
          className="p-2.5 rounded-lg border border-slate-200 dark:border-[#1E436B] bg-slate-50 dark:bg-[#0F2744] text-slate-700 dark:text-slate-200 hover:border-[#087E88] dark:hover:border-[#4CE5CE] transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <Link
          to="/progres"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
        >
          <TrendingUp className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Progresul meu</span>
        </Link>
      </div>
    </header>
  );
};

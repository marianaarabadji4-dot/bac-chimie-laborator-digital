import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Atom,
  Award,
  BookOpen,
  BookMarked,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  FlaskConical,
  FolderOpen,
  Gamepad2,
  Globe,
  GraduationCap,
  Home,
  Info,
  Layers,
  Library,
  ShieldCheck,
  Table2,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { AtomLogo } from './AtomLogo';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_GROUPS = [
  {
    label: 'Start',
    items: [
      { to: '/', label: 'Acasă · Ghid rapid', icon: Home },
    ],
  },
  {
    label: 'Elevi · Studiu pe clase',
    items: [
      { to: '/clasa-10', label: 'Clasa a X-a (Anorganică)', icon: GraduationCap },
      { to: '/clasa-11', label: 'Clasa a XI-a (Organică)', icon: GraduationCap },
      { to: '/clasa-12', label: 'Clasa a XII-a (Biomolecule & BAC)', icon: GraduationCap },
      { to: '/chimie-anorganica', label: 'Sinteză anorganică', icon: Atom },
      { to: '/chimie-organica', label: 'Sinteză organică', icon: Layers },
    ],
  },
  {
    label: 'Elevi · Exersare & Progres',
    items: [
      { to: '/evaluari', label: 'Evaluări sumative', icon: ClipboardCheck },
      { to: '/jocuri', label: '14 Jocuri educaționale', icon: Gamepad2 },
      { to: '/laborator', label: 'Laborator virtual', icon: FlaskConical },
      { to: '/progres', label: 'Progresul meu', icon: TrendingUp },
    ],
  },
  {
    label: 'Instrumente & Resurse BAC',
    items: [
      { to: '/tabel-periodic', label: 'Tabel periodic (118)', icon: Table2 },
      { to: '/formule', label: 'Biblioteca formulelor', icon: Calculator },
      { to: '/dictionar', label: 'Dicționar chimic', icon: BookMarked },
      { to: '/fise-sinteza', label: 'Fișe de sinteză', icon: FileSpreadsheet },
      { to: '/resurse', label: 'Platforme & Cursuri video', icon: Globe },
      { to: '/manuale', label: 'Manuale digitale', icon: Library },
      { to: '/resurse-ance', label: 'Resurse oficiale BAC – ANCE', icon: FileCheck2 },
    ],
  },
  {
    label: 'Profesor · Administrare & Forum',
    items: [
      { to: '/profesori', label: 'Panoul profesorului', icon: Users },
      { to: '/biblioteca-multimedia', label: 'Biblioteca multimedia', icon: FolderOpen },
      { to: '/despre', label: 'Despre proiect și autor', icon: Info },
      { to: '/impact-educational', label: 'Impactul educațional', icon: Award },
      { to: '/siguranta-digitala', label: 'Siguranță și drepturi de autor', icon: ShieldCheck },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0B203B] border-r border-slate-200 dark:border-[#1E436B]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-[#1E436B] shrink-0">
        <NavLink
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <AtomLogo className="w-8 h-8" />
          <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
            LabBAC CHIMIE
          </span>
        </NavLink>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Închide meniul"
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6" aria-label="Meniu principal">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              {group.label}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#087E88]/15 dark:bg-[#4CE5CE]/15 text-[#087E88] dark:text-[#4CE5CE] font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12365A]/70 hover:text-slate-900 dark:hover:text-white'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-[#1E436B] text-xs text-slate-500 dark:text-slate-400 shrink-0">
        <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
          <BookOpen className="w-3.5 h-3.5 text-[#087E88] dark:text-[#4CE5CE]" aria-hidden="true" />
          <span>Curriculum RM · BAC</span>
        </div>
        <p className="mt-1">IPLT „Luceafărul”, Vulcănești</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};

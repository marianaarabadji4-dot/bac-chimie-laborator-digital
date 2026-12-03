import React from 'react';
import { Link } from 'react-router-dom';
import { AtomLogo } from './AtomLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-[#1E436B] bg-white dark:bg-[#061528]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <AtomLogo className="w-7 h-7" />
              <span className="font-display font-bold text-base text-slate-900 dark:text-white">
                LabBAC CHIMIE
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Laboratorul digital al cunoașterii. Învață. Explorează. Aplică. Reușește.
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Autor: Arabadji Mariana · Profesor de biologie și chimie · IPLT „Luceafărul”, orașul Vulcănești, Republica Moldova.
            </p>
          </div>

          <div className="text-xs space-y-2">
            <h4 className="font-display font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Navigare rapidă
            </h4>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/clasa-10" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Clasa a X-a · Chimia generală și anorganică
                </Link>
              </li>
              <li>
                <Link to="/clasa-11" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Clasa a XI-a · Chimia organică
                </Link>
              </li>
              <li>
                <Link to="/clasa-12" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Clasa a XII-a · Biomolecule, polimeri și BAC
                </Link>
              </li>
              <li>
                <Link to="/biblioteca-multimedia" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Biblioteca multimedia și materiale
                </Link>
              </li>
              <li>
                <Link to="/manuale" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Manuale digitale (EduResurse / Educație Online)
                </Link>
              </li>
              <li>
                <Link to="/resurse-ance" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Resurse oficiale BAC – ANCE
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-xs space-y-2">
            <h4 className="font-display font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Etică, impact și protecția datelor
            </h4>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/despre" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Despre proiect și autor
                </Link>
              </li>
              <li>
                <Link to="/impact-educational" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Impactul educațional (Forum 2026)
                </Link>
              </li>
              <li>
                <Link to="/profesori" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Resurse pentru profesori
                </Link>
              </li>
              <li>
                <Link to="/siguranta-digitala" className="hover:text-[#087E88] dark:hover:text-[#4CE5CE]">
                  Bibliografie, siguranță digitală și drepturi de autor
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-[#1E436B] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>
            © 2026 LabBAC CHIMIE – Arabadji Mariana | Profesor de biologie și chimie | IPLT „Luceafărul”, Vulcănești, Republica Moldova.
          </span>
          <span>Progresul este salvat local în browser (localStorage).</span>
        </div>
      </div>
    </footer>
  );
};

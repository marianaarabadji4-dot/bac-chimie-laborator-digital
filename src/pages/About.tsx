import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, GraduationCap, MapPin, UserCheck } from 'lucide-react';
import { AtomLogo } from '../components/AtomLogo';
import { MIGRATION_TARGETS } from '../data/grades';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center gap-4">
          <AtomLogo className="w-12 h-12" />
          <div>
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Despre proiectul educațional · 2026
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              LabBAC CHIMIE – Laboratorul digital al cunoașterii
            </h1>
            <p className="text-sm text-[#087E88] dark:text-[#4CE5CE] font-medium">
              „Învață. Explorează. Aplică. Reușește.”
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          <strong>LabBAC CHIMIE</strong> este o platformă educațională digitală concepută pentru elevii claselor a X-a, a XI-a și a XII-a și pentru cadrele didactice din Republica Moldova. Proiectul modernizează și extinde într-o arhitectură web interactivă resursele educaționale inițiate pe site-ul{' '}
          <a
            href={MIGRATION_TARGETS.originalSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#087E88] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
          >
            Ghid BAC Chimie <ExternalLink className="w-3.5 h-3.5" />
          </a>
          , oferind un traseu unitar de învățare, modelare moleculară, gamificare și evaluare pe trei niveluri cognitive.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#12365A] text-[#4CE5CE] font-display font-bold flex items-center justify-center">
              AM
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                Arabadji Mariana
              </h2>
              <p className="text-xs text-[#087E88] dark:text-[#4CE5CE] font-semibold">
                Autor · Profesor de biologie și chimie
              </p>
            </div>
          </div>

          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE] shrink-0 mt-0.5" />
              <span>
                Instituția Publică Liceul Teoretic „Luceafărul”, orașul Vulcănești, Republica Moldova.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE] shrink-0 mt-0.5" />
              <span>
                Specializare: Predarea biologiei și chimiei în învățământul liceal și pregătirea elevilor pentru examenul național de Bacalaureat.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <UserCheck className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE] shrink-0 mt-0.5" />
              <span>
                Viziune didactică: Învățarea activă prin descoperire, corelarea teoriei cu practica de laborator și accesul gratuit la educație de calitate.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Principiile pedagogice ale platformei
            </h2>
          </div>

          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>Algoritmul celor 6 etape:</strong> Descoperă → Înțelege → Aplică → Exersează → Evaluează → Progresează.
            </li>
            <li>
              <strong>Structură unitară în 20 de secțiuni:</strong> Fiecare lecție îmbină competențele curriculare, teoria riguroasă, ecuațiile echilibrate, schemele conceptuale și exercițiile rezolvate.
            </li>
            <li>
              <strong>Transparență științifică:</strong> Respectarea nomenclaturii IUPAC, a normelor MEC/ANCE și marcarea clară a etapelor de migrare a arhivei originale.
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/impact-educational"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
            >
              Vezi impactul educațional <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/profesori"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7357C8] dark:text-[#4CE5CE] hover:underline"
            >
              Inventarul migrării conținutului <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

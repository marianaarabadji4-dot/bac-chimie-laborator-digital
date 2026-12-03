import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Compass, FlaskConical, Gamepad2, Globe2, Layers } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { ELEMENTS } from '../data/elements';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { FORMULA_LIBRARY } from '../data/formulas';
import { EDUCATIONAL_GAMES } from '../data/games';
import { SYNTHESIS_SHEETS } from '../data/resources';

const PEDAGOGICAL_PILLARS = [
  {
    title: 'Inovație metodologică în 20 de secțiuni',
    description:
      'Fiecare lecție respectă o structură didactică completă: de la competențe, cuvinte-cheie și teorie riguroasă, până la scheme conceptuale, tabele comparative, aplicații cotidiene și autoevaluare interactivă.',
    icon: Layers,
  },
  {
    title: 'Gamificare și laborator digital integrat',
    description:
      'Cele 14 jocuri chimice integrate nativ, Tabelul Periodic interactiv cu 118 elemente și simulările PhET/MolView transformă conceptele abstracte în experiențe vizuale active.',
    icon: Gamepad2,
  },
  {
    title: 'Diferențiere pe profiluri și niveluri cognitive',
    description:
      'Itemii sunt calibrați pe Nivelul I (cunoaștere), Nivelul II (aplicare) și Nivelul III (aprofundare), permițând adaptarea atât pentru Profilul Real, cât și pentru Profilul Umanist.',
    icon: BookOpenCheck,
  },
  {
    title: 'Educație deschisă, sigură și fără bariere',
    description:
      'Platforma funcționează gratuit, fără cont obligatoriu, cu salvarea locală a progresului (localStorage), mod luminos/întunecat și suport pentru imprimare PDF a fișelor de sinteză.',
    icon: Globe2,
  },
];

export const ImpactEducationalPage: React.FC = () => {
  const realInventoryMetrics = [
    { label: 'Lecții interactive active (20 secțiuni)', value: String(LESSONS.length) },
    { label: 'Evaluări sumative pe 3 niveluri', value: String(ASSESSMENTS.length) },
    { label: 'Elemente în Tabelul Periodic', value: String(ELEMENTS.length) },
    { label: 'Jocuri educaționale integrate', value: String(EDUCATIONAL_GAMES.length) },
    { label: 'Termeni în Dicționarul chimic', value: String(GLOSSARY_ENTRIES.length) },
    { label: 'Formule chimice cu KaTeX', value: String(FORMULA_LIBRARY.length) },
    { label: 'Fișe de sinteză printabile', value: String(SYNTHESIS_SHEETS.length) },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Prezentare pentru Forumul Educațional Internațional · 2026
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Impactul educațional și valoarea pedagogică a platformei LabBAC CHIMIE
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
          Elaborată de profesoara <strong>Arabadji Mariana</strong> (IPLT „Luceafărul”, orașul Vulcănești, Republica Moldova), platforma <strong>LabBAC CHIMIE – Laboratorul digital al cunoașterii</strong> demonstrează modul în care resursele educaționale deschise (RED) pot sprijini studiul autonom al chimiei și pregătirea riguroasă pentru examenul național de Bacalaureat.
        </p>
      </section>

      {/* Date reale ale conținutului integrat */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
        <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
          Indicatori verificați ai resurselor integrate în aplicație
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {realInventoryMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4"
            >
              <div className="text-2xl font-display font-extrabold font-mono tabular-nums text-[#087E88] dark:text-[#4CE5CE]">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-snug">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pilonii de impact */}
      <section className="grid md:grid-cols-2 gap-6">
        {PEDAGOGICAL_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-lg bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 flex items-center justify-center text-[#087E88] dark:text-[#4CE5CE]">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </article>
          );
        })}
      </section>

      {/* Transferabilitate si perspective */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            Scalabilitate, transferabilitate și continuitate
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Arhitectura modulară bazată pe date structurate permite extinderea continuă a băncii de lecții, evaluări și resurse multimedia din arhiva originală a autorului, precum și adaptarea modelului la alte discipline STEM din învățământul liceal.
        </p>
        <div className="flex flex-wrap gap-4 pt-1">
          <Link
            to="/clasa-10"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Explorează lecțiile interactive
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/profesori"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7357C8] dark:text-[#4CE5CE] hover:underline"
          >
            Consultă ghidul metodic ERRE și stadiul migrării
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { LessonCard } from '../components/LessonCard';
import { useProgress } from '../hooks/useProgress';
import { FormulaRenderer } from '../components/FormulaRenderer';

const FUNCTIONAL_MATRIX = [
  { cls: 'Alcani', group: 'Legătură simplă C–C (sp³)', suffix: '-an', general: '\\text{C}_n\\text{H}_{2n+2}', example: 'Metan, etan' },
  { cls: 'Alchene', group: 'Legătură dublă C=C (sp²)', suffix: '-enă', general: '\\text{C}_n\\text{H}_{2n}', example: 'Etenă, propenă' },
  { cls: 'Alchine', group: 'Legătură triplă C≡C (sp)', suffix: '-ină', general: '\\text{C}_n\\text{H}_{2n-2}', example: 'Etină (acetilenă)' },
  { cls: 'Arene', group: 'Nucleu aromatic (C₆H₆)', suffix: '-benzen', general: '\\text{C}_n\\text{H}_{2n-6}', example: 'Benzen, toluen' },
  { cls: 'Alcooli', group: 'Hidroxil –OH (sp³)', suffix: '-ol', general: '\\text{R-OH}', example: 'Etanol, glicerol' },
  { cls: 'Aldehide', group: 'Carbonil –CHO', suffix: '-al', general: '\\text{R-CHO}', example: 'Metanal, etanal' },
  { cls: 'Acizi carboxilici', group: 'Carboxil –COOH', suffix: 'acid ...-oic', general: '\\text{R-COOH}', example: 'Acid acetic' },
  { cls: 'Esteri', group: 'Esterică –COO–', suffix: '...-at de ...-il', general: '\\text{R-COOR\'}', example: 'Acetat de etil' },
  { cls: 'Aminoacizi', group: 'Amino –NH₂ și –COOH', suffix: 'acid amino-...', general: '\\text{H}_2\\text{N-CH(R)-COOH}', example: 'Glicină, alanină' },
];

export const OrganicChemistry: React.FC = () => {
  const { lessonProgress, bookmarks, toggleBookmark } = useProgress();
  const organicLessons = LESSONS.filter(
    (l) => l.domain === 'organica' || l.domain === 'aplicata'
  );

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
            Domeniul II · Chimia organică și biomoleculele
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
            Chimia organică: de la hidrocarburi la polimeri
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Studiul seriilor omoloage, izomeriei, grupelor funcționale și mecanismelor de reacție pentru clasele a XI-a și a XII-a.
          </p>
        </div>

        <a
          href="https://molview.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#12365A] text-white hover:bg-[#087E88] transition-colors whitespace-nowrap shrink-0"
        >
          Deschide MolView 3D
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>

      {/* Tabel sinoptic al claselor organice */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 overflow-x-auto space-y-4">
        <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
          Matricea claselor de compuși organici și a grupelor funcționale
        </h2>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1E436B] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-2.5 pr-4">Clasă</th>
              <th className="py-2.5 pr-4">Grupă caracteristică</th>
              <th className="py-2.5 pr-4">Sufix IUPAC</th>
              <th className="py-2.5 pr-4">Formulă generală</th>
              <th className="py-2.5">Exemple reprezentative</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
            {FUNCTIONAL_MATRIX.map((row) => (
              <tr key={row.cls}>
                <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">{row.cls}</td>
                <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">{row.group}</td>
                <td className="py-2.5 pr-4 font-mono text-xs text-[#087E88] dark:text-[#4CE5CE]">{row.suffix}</td>
                <td className="py-2.5 pr-4 text-slate-900 dark:text-white">
                  <FormulaRenderer latex={row.general} />
                </td>
                <td className="py-2.5 text-slate-600 dark:text-slate-300">{row.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Lecții de chimie organică și compuși biologic activi ({organicLessons.length})
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {organicLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={lessonProgress[lesson.id]}
              isBookmarked={bookmarks.includes(lesson.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

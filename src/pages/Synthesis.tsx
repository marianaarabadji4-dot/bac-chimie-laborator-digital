import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { SYNTHESIS_SHEETS } from '../data/resources';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { FormulaRenderer } from '../components/FormulaRenderer';
import { Flashcard } from '../components/Flashcard';
import { Grade } from '../types';

export const SynthesisPage: React.FC = () => {
  const [gradeFilter, setGradeFilter] = useState<Grade | 'all'>('all');

  const sheets =
    gradeFilter === 'all'
      ? SYNTHESIS_SHEETS
      : SYNTHESIS_SHEETS.filter((s) => s.grade === gradeFilter);

  const flashcards = GLOSSARY_ENTRIES.slice(0, 6);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Recapitulare structurată pentru examen
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Fișe de sinteză și cartonașe de memorare (Flashcards)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Sinteze comparative esențiale, reacții de recunoaștere, tabele de indicatori și capcane frecvente de evitat la testul de Bacalaureat.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            Imprimă / Salvează PDF
          </button>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          {[
            { label: 'Toate clasele', val: 'all' as const },
            { label: 'Clasa a X-a', val: 10 as const },
            { label: 'Clasa a XI-a', val: 11 as const },
            { label: 'Clasa a XII-a', val: 12 as const },
          ].map((tab) => (
            <button
              key={String(tab.val)}
              type="button"
              onClick={() => setGradeFilter(tab.val)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                gradeFilter === tab.val
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-6">
        {sheets.map((sheet) => (
          <article
            key={sheet.id}
            className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-6"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                  Clasa a {sheet.grade}-a
                </span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{sheet.profile}</span>
              </div>
              <h2 className="mt-1.5 text-xl font-display font-bold text-slate-900 dark:text-white">
                {sheet.title}
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Idei-cheie de reținut
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sheet.keyPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Formule și ecuații esențiale
                </h3>
                {sheet.keyFormulas.map((f) => (
                  <div
                    key={f.label}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">{f.label}</div>
                    <div className="text-slate-900 dark:text-white">
                      <FormulaRenderer latex={f.latex} displayMode />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                {sheet.quickTable.title}
              </h3>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1E436B]">
                    {sheet.quickTable.headers.map((h) => (
                      <th key={h} className="py-2 pr-4 font-semibold text-slate-900 dark:text-white">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
                  {sheet.quickTable.rows.map((r, i) => (
                    <tr key={i}>
                      {r.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2 pr-4 text-slate-600 dark:text-slate-300">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Atenție la erorile frecvente de examen
              </h3>
              <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                {sheet.commonMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Flashcards */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Cartonașe interactive de recapitulare (Flashcards)
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {flashcards.map((entry) => (
            <Flashcard
              key={entry.id}
              frontTitle={entry.term}
              frontHint={`${entry.domain} · Clasa ${entry.grade}`}
              backDefinition={entry.definition}
              backLatex={entry.exampleFormula}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { FormulaRenderer } from '../components/FormulaRenderer';

export const GlossaryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [letter, setLetter] = useState<string>('Toate');

  const letters = useMemo(() => {
    const set = new Set(GLOSSARY_ENTRIES.map((g) => g.term[0].toUpperCase()));
    return ['Toate', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'ro'))];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const letterOk = letter === 'Toate' || entry.term[0].toUpperCase() === letter;
      const textOk =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.domain.toLowerCase().includes(q);
      return letterOk && textOk;
    }).sort((a, b) => a.term.localeCompare(b.term, 'ro'));
  }, [query, letter]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Terminologie științifică · {GLOSSARY_ENTRIES.length} termeni verificați
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Dicționar chimic explicativ
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Definiții clare, riguroase științific, însoțite de ecuații reprezentative și trimitere către lecția asociată.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută termen chimic..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#087E88]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {letters.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLetter(l)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                letter === l
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((entry) => (
          <article
            key={entry.id}
            className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                  {entry.domain}
                </span>
                <span aria-hidden="true">·</span>
                <span>Clasa {entry.grade === 'Toate' ? 'X–XII' : `a ${entry.grade}-a`}</span>
              </div>
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                {entry.term}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {entry.definition}
              </p>
              {entry.exampleFormula && (
                <div className="pt-1 text-slate-900 dark:text-white">
                  <FormulaRenderer latex={entry.exampleFormula} />
                </div>
              )}
            </div>

            {entry.lessonId && (
              <div className="pt-3 border-t border-slate-100 dark:border-[#1E436B]">
                <Link
                  to={`/lectie/${entry.lessonId}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                >
                  Vezi lecția asociată
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

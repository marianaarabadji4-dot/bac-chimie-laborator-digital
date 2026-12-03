import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FORMULA_LIBRARY } from '../data/formulas';
import { FormulaCard } from '../components/FormulaCard';

const CATEGORIES = [
  'Toate',
  'Stoichiometrie',
  'Soluții',
  'Termochimie și cinetică',
  'Chimia anorganică',
  'Chimia organică',
] as const;

export const FormulaLibraryPage: React.FC = () => {
  const [category, setCategory] = useState<string>('Toate');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULA_LIBRARY.filter((item) => {
      const catOk = category === 'Toate' || item.category === category;
      const textOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.variables.some((v) => v.meaning.toLowerCase().includes(q));
      return catOk && textOk;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Referință matematică și chimică · Redare KaTeX
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Biblioteca formulelor chimice
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Toate relațiile cantitative, unitățile SI și formulele generale necesare pentru rezolvarea problemelor de Bacalaureat.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută formulă sau mărime..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#087E88]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Nu s-au găsit formule care să corespundă filtrului selectat.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <FormulaCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

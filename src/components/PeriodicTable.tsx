import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ELEMENT_CATEGORIES, ELEMENTS } from '../data/elements';
import { ChemicalElement, ElementCategory } from '../types';

interface PeriodicTableProps {
  initialElementNumber?: number;
}

export const PeriodicTable: React.FC<PeriodicTableProps> = ({ initialElementNumber = 6 }) => {
  const [selected, setSelected] = useState<ChemicalElement>(
    () => ELEMENTS.find((e) => e.atomicNumber === initialElementNumber) ?? ELEMENTS[5]
  );
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ElementCategory | 'all'>('all');

  const matchingIds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return new Set(
      ELEMENTS.filter((el) => {
        const catMatch = activeCategory === 'all' || el.category === activeCategory;
        const textMatch =
          !q ||
          el.nameRo.toLowerCase().includes(q) ||
          el.symbol.toLowerCase().includes(q) ||
          String(el.atomicNumber) === q;
        return catMatch && textMatch;
      }).map((e) => e.atomicNumber)
    );
  }, [search, activeCategory]);

  const catMeta = ELEMENT_CATEGORIES[selected.category];

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              Tabelul Periodic Interactiv (118 elemente)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Selectați orice element pentru configurația electronică, stările de oxidare și relevanța la Bacalaureat.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Caută simbol, nume sau Z..."
              aria-label="Caută element în tabelul periodic"
              className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#087E88]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Resetează căutarea"
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-[#087E88] text-white'
                : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
            }`}
          >
            Toate (118)
          </button>
          {(Object.keys(ELEMENT_CATEGORIES) as ElementCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                activeCategory === cat
                  ? 'bg-[#12365A] text-white ring-1 ring-[#4CE5CE]'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${ELEMENT_CATEGORIES[cat].badgeBg}`} />
              {ELEMENT_CATEGORIES[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Grid + Details Panel */}
      <div className="grid xl:grid-cols-12 gap-6 items-start">
        {/* 18-Column Periodic Table */}
        <div className="xl:col-span-8 rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-4 overflow-x-auto">
          <div
            className="min-w-[820px] grid gap-1"
            style={{
              gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
              gridTemplateRows: 'repeat(10, minmax(46px, auto))',
            }}
          >
            {ELEMENTS.map((el) => {
              const isMatched = matchingIds.has(el.atomicNumber);
              const isSelected = selected.atomicNumber === el.atomicNumber;
              const style = ELEMENT_CATEGORIES[el.category];

              return (
                <button
                  key={el.atomicNumber}
                  type="button"
                  onClick={() => setSelected(el)}
                  style={{
                    gridColumn: el.gridCol,
                    gridRow: el.gridRow,
                  }}
                  title={`${el.atomicNumber} ${el.symbol} — ${el.nameRo}`}
                  className={`p-1 rounded border text-left transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4CE5CE] ${
                    style.colorClass
                  } ${isSelected ? 'ring-2 ring-[#087E88] dark:ring-[#4CE5CE] scale-[1.06] z-10' : ''} ${
                    !isMatched ? 'opacity-25' : 'hover:scale-[1.05]'
                  }`}
                >
                  <div className="text-[9px] font-mono tabular-nums leading-none opacity-80">
                    {el.atomicNumber}
                  </div>
                  <div className="text-xs font-display font-bold leading-tight mt-0.5 text-center">
                    {el.symbol}
                  </div>
                  <div className="text-[8px] leading-none truncate text-center opacity-85 mt-0.5">
                    {el.nameRo}
                  </div>
                </button>
              );
            })}

            {/* f-block markers */}
            <div
              style={{ gridColumn: 3, gridRow: 6 }}
              className="flex items-center justify-center text-[10px] font-mono text-fuchsia-600 dark:text-fuchsia-300 border border-dashed border-fuchsia-400/50 rounded"
            >
              57–71
            </div>
            <div
              style={{ gridColumn: 3, gridRow: 7 }}
              className="flex items-center justify-center text-[10px] font-mono text-orange-600 dark:text-orange-300 border border-dashed border-orange-400/50 rounded"
            >
              89–103
            </div>
            <div
              style={{ gridColumn: '1 / span 3', gridRow: 9 }}
              className="flex items-center justify-end pr-2 text-[11px] font-medium text-slate-500 dark:text-slate-400"
            >
              Lantanide (4f)
            </div>
            <div
              style={{ gridColumn: '1 / span 3', gridRow: 10 }}
              className="flex items-center justify-end pr-2 text-[11px] font-medium text-slate-500 dark:text-slate-400"
            >
              Actinide (5f)
            </div>
          </div>
        </div>

        {/* Element Inspector */}
        <aside className="xl:col-span-4 rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-xl border flex flex-col items-center justify-center ${catMeta.colorClass}`}
              >
                <span className="text-[11px] font-mono tabular-nums">{selected.atomicNumber}</span>
                <span className="text-2xl font-display font-extrabold leading-none">
                  {selected.symbol}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  {selected.nameRo}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {catMeta.label} · Stare (25 °C): {selected.stateAt25C}
                </p>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm pt-3 border-t border-slate-100 dark:border-[#1E436B]">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Număr atomic (Z)</dt>
              <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                {selected.atomicNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Masă atomică (A_r)</dt>
              <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                {selected.atomicMass}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Perioadă / Grupă</dt>
              <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                P{selected.period} / G{selected.group}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Electronegativitate</dt>
              <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                {selected.electronegativity !== null ? selected.electronegativity.toFixed(2) : '—'}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Configurație electronică</dt>
              <dd className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE] mt-0.5">
                {selected.electronConfig}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Stări de oxidare frecvente</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5">
                {selected.oxidationStates}
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-slate-100 dark:border-[#1E436B] space-y-3 text-xs">
            <div>
              <h4 className="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Proprietăți generale
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.generalProperties}
              </p>
            </div>
            <div>
              <h4 className="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Răspândirea în natură
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.naturalOccurrence}
              </p>
            </div>
            <div>
              <h4 className="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Utilizare
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.uses}
              </p>
            </div>
            <div>
              <h4 className="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Importanța biologică
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.biologicalImportance}
              </p>
            </div>
            <div>
              <h4 className="font-semibold uppercase tracking-wider text-[#087E88] dark:text-[#4CE5CE]">
                Relevanță curriculară & BAC
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.bacNote}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

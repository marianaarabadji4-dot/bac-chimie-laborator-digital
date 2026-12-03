import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Atom } from 'lucide-react';
import { PeriodicTable } from '../components/PeriodicTable';
import { ELEMENTS } from '../data/elements';

export const PeriodicTablePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const elementParam = Number(searchParams.get('element') || 6);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
            Instrument științific interactiv · {ELEMENTS.length} elemente chimice (H–Og)
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
            Tabelul Periodic Interactiv al Elementelor Chimice
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Faceți clic pe orice element pentru a consulta denumirea oficială în limba română, masa atomică, configurația electronică, stările de oxidare, proprietățile generale, răspândirea în natură, utilizările și importanța biologică.
          </p>
        </div>

        <Link
          to="/chimie-anorganica"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Atom className="w-4 h-4" />
          Lecții de chimie anorganică
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      <PeriodicTable initialElementNumber={Number.isNaN(elementParam) ? 6 : elementParam} />
    </div>
  );
};

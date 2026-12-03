import React from 'react';
import { FormulaItem } from '../types';
import { FormulaRenderer } from './FormulaRenderer';

interface FormulaCardProps {
  item: FormulaItem;
}

export const FormulaCard: React.FC<FormulaCardProps> = ({ item }) => {
  return (
    <article className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-[#087E88] dark:text-[#4CE5CE]">
            {item.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>Clasa a {item.grade}-a</span>
        </div>

        <h3 className="mt-2 text-base font-display font-bold text-slate-900 dark:text-white">
          {item.title}
        </h3>

        <div className="mt-4 p-4 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white overflow-x-auto">
          <FormulaRenderer latex={item.latex} displayMode />
        </div>

        <dl className="mt-4 space-y-1.5 text-xs">
          {item.variables.map((v) => (
            <div key={v.symbol} className="flex items-baseline justify-between gap-3">
              <dt className="text-slate-700 dark:text-slate-300">
                <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                  <FormulaRenderer latex={v.symbol} />
                </span>{' '}
                — {v.meaning}
              </dt>
              <dd className="font-mono text-slate-500 dark:text-slate-400 shrink-0">
                [{v.unit}]
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E436B] text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <strong className="font-semibold text-slate-900 dark:text-white">Exemplu: </strong>
        {item.example}
      </p>
    </article>
  );
};

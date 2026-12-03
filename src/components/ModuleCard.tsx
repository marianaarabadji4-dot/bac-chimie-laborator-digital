import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { CurricularModule, Lesson } from '../types';

interface ModuleCardProps {
  module: CurricularModule;
  lessons: Lesson[];
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, lessons }) => {
  return (
    <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
            Modul {String(module.order).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{module.profile}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {lessons.length} {lessons.length === 1 ? 'lecție activă' : 'lecții active'}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-display font-bold text-slate-900 dark:text-white">
          {module.title}
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {module.description}
        </p>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Notă curriculară: {module.curriculumNote}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E436B]">
        {lessons.length > 0 ? (
          <ul className="space-y-2">
            {lessons.map((l) => (
              <li key={l.id}>
                <Link
                  to={`/lectie/${l.id}`}
                  className="flex items-center justify-between gap-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-[#087E88] dark:hover:text-[#4CE5CE] py-1 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <BookOpen className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE] shrink-0" aria-hidden="true" />
                    <span className="truncate">{l.title}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Pentru import ulterior din arhiva originală</span>
            <Link
              to="/profesori"
              className="font-semibold text-[#7357C8] dark:text-[#4CE5CE] hover:underline whitespace-nowrap shrink-0"
            >
              Stare import
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

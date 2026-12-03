import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { FormulaRenderer } from './FormulaRenderer';

interface FlashcardProps {
  frontTitle: string;
  frontHint: string;
  backDefinition: string;
  backLatex?: string;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  frontTitle,
  frontHint,
  backDefinition,
  backLatex,
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-pressed={flipped}
      className="w-full text-left rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] dark:hover:border-[#4CE5CE] p-6 transition-colors min-h-[190px] flex flex-col justify-between"
    >
      {!flipped ? (
        <>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{frontHint}</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#087E88] dark:text-[#4CE5CE]">
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              Întoarce fișa
            </span>
          </div>
          <div className="my-auto py-4">
            <h4 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              {frontTitle}
            </h4>
          </div>
          <span className="text-xs text-slate-400">Apasă pentru a verifica definiția</span>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2 text-xs text-[#7357C8] dark:text-[#4CE5CE] font-medium">
            <span>Explicație științifică</span>
            <span className="inline-flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              Înapoi
            </span>
          </div>
          <div className="my-auto py-3 space-y-2">
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {backDefinition}
            </p>
            {backLatex && (
              <div className="pt-1 text-slate-900 dark:text-white">
                <FormulaRenderer latex={backLatex} />
              </div>
            )}
          </div>
          <span className="text-xs text-slate-400">Termen: {frontTitle}</span>
        </>
      )}
    </button>
  );
};

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ClipboardCheck, Clock, Award, Layers } from 'lucide-react';
import { ASSESSMENTS } from '../data/assessments';
import { LESSONS } from '../data/lessons';
import { QuizEngine } from '../components/QuizEngine';
import { useProgress } from '../hooks/useProgress';
import { CognitiveLevel, Grade } from '../types';

const LEVEL_OPTIONS: { label: string; value: 'all' | CognitiveLevel; hint: string }[] = [
  {
    label: 'Toate nivelurile (Test complet)',
    value: 'all',
    hint: 'Structură completă de evaluare sumativă cu toate cele trei niveluri cognitive.',
  },
  {
    label: 'Nivelul I – Cunoaștere și înțelegere',
    value: 'Nivel I – Cunoaștere și înțelegere',
    hint: 'Recomandat pentru fixarea definițiilor, simbolurilor, configurațiilor și noțiunilor de bază.',
  },
  {
    label: 'Nivelul II – Aplicare',
    value: 'Nivel II – Aplicare',
    hint: 'Recomandat pentru exersarea ecuațiilor chimice, formulelor și rezolvării algoritmice.',
  },
  {
    label: 'Nivelul III – Aprofundare și analiză',
    value: 'Nivel III – Integrare și analiză',
    hint: 'Recomandat pentru itemi de sinteză, ordonare logică și probleme complexe de tip BAC.',
  },
];

export const AssessmentsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id');
  const [gradeFilter, setGradeFilter] = useState<Grade | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | CognitiveLevel>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialId && ASSESSMENTS.some((a) => a.id === initialId)
      ? initialId
      : ASSESSMENTS[0].id
  );
  const { assessmentResults, recordAssessmentResult } = useProgress();

  const filtered = useMemo(
    () =>
      gradeFilter === 'all'
        ? ASSESSMENTS
        : ASSESSMENTS.filter((a) => a.grade === gradeFilter),
    [gradeFilter]
  );

  const activeAssessment =
    ASSESSMENTS.find((a) => a.id === selectedId) ?? filtered[0] ?? ASSESSMENTS[0];

  const displayedQuestions = useMemo(() => {
    if (levelFilter === 'all') return activeAssessment.questions;
    const byLevel = activeAssessment.questions.filter(
      (q) => q.cognitiveLevel === levelFilter
    );
    return byLevel.length > 0 ? byLevel : activeAssessment.questions;
  }, [activeAssessment, levelFilter]);

  const activeLevelMeta = LEVEL_OPTIONS.find((opt) => opt.value === levelFilter)!;
  const levelHasItems =
    levelFilter === 'all' ||
    activeAssessment.questions.some((q) => q.cognitiveLevel === levelFilter);

  const dynamicRecommendations = useMemo(() => {
    if (levelFilter === 'all') return activeAssessment.reviewRecommendations;
    return [activeLevelMeta.hint, ...activeAssessment.reviewRecommendations];
  }, [activeAssessment.reviewRecommendations, levelFilter, activeLevelMeta.hint]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Evaluare formativă și sumativă · Nivel I, II și III
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Evaluări sumative pe clase și niveluri de complexitate
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Teste interactive cu itemi variați (alegere multiplă, adevărat/fals, asociere, ordonare, răspuns scurt cu normalizarea formulelor chimice și calcule numerice cu toleranță), cu filtrare pe niveluri cognitive.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] px-4 py-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            <div>Evaluări sumative active: <strong className="text-slate-900 dark:text-white">{ASSESSMENTS.length}</strong></div>
            <div className="mt-0.5 text-slate-500 dark:text-slate-400">
              Teste interactive în lecții: {LESSONS.length}
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap gap-2">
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
                    : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-[#1E436B] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Layers className="w-3.5 h-3.5 text-[#7357C8] dark:text-[#4CE5CE]" />
              <span>Selectează nivelul de complexitate cognitivă:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {LEVEL_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLevelFilter(opt.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    levelFilter === opt.value
                      ? 'bg-[#7357C8] text-white'
                      : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-3">
          {filtered.map((ev) => {
            const isSelected = ev.id === activeAssessment.id;
            const res = assessmentResults[ev.id];
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedId(ev.id)}
                className={`w-full text-left rounded-xl p-4 border transition-colors ${
                  isSelected
                    ? 'bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 border-[#087E88] dark:border-[#4CE5CE]'
                    : 'bg-white dark:bg-[#0F2744] border-slate-200 dark:border-[#1E436B] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                    Clasa a {ev.grade}-a
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3" /> {ev.durationMinutes} min
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-display font-bold text-slate-900 dark:text-white leading-snug">
                  {ev.title}
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>{ev.questions.length} itemi</span>
                  {res && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                      <Award className="w-3.5 h-3.5" /> Cel mai bun: {res.bestScore}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE]" />
              <span>{activeAssessment.profile} · Prag de promovare: {activeAssessment.passingPercentage}%</span>
            </div>
            {levelFilter !== 'all' && (
              <span className="font-mono text-[#7357C8] dark:text-[#4CE5CE]">
                {levelHasItems
                  ? `Filtrat: ${displayedQuestions.length} itemi (${activeLevelMeta.label})`
                  : 'Testul afișează toți itemii'}
              </span>
            )}
          </div>
          <QuizEngine
            key={`${activeAssessment.id}-${levelFilter}`}
            title={
              levelFilter === 'all'
                ? activeAssessment.title
                : `${activeAssessment.title} — ${activeLevelMeta.label}`
            }
            instructions={activeAssessment.instructions}
            questions={displayedQuestions}
            passingPercentage={activeAssessment.passingPercentage}
            reviewRecommendations={dynamicRecommendations}
            onComplete={(pct) => recordAssessmentResult(activeAssessment.id, pct)}
          />
        </div>
      </div>
    </div>
  );
};

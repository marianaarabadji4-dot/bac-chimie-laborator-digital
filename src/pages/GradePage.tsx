import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardCheck, Layers } from 'lucide-react';
import { Grade } from '../types';
import { GRADES_INFO } from '../data/grades';
import { CURRICULAR_MODULES } from '../data/modules';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { LessonCard } from '../components/LessonCard';
import { ProgressBar } from '../components/ProgressBar';
import { useProgress } from '../hooks/useProgress';

interface GradePageProps {
  grade: Grade;
}

export const GradePage: React.FC<GradePageProps> = ({ grade }) => {
  const { lessonProgress, bookmarks, toggleBookmark } = useProgress();
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');

  const info = GRADES_INFO.find((g) => g.grade === grade)!;
  const modules = CURRICULAR_MODULES.filter((m) => m.grade === grade);
  const lessons = LESSONS.filter((l) => l.grade === grade);
  const assessments = ASSESSMENTS.filter((a) => a.grade === grade);

  const completedLessons = lessons.filter((l) => lessonProgress[l.id]?.completed).length;
  const pct = lessons.length > 0 ? Math.round((completedLessons / lessons.length) * 100) : 0;

  const visibleModules =
    selectedModuleId === 'all'
      ? modules
      : modules.filter((m) => m.id === selectedModuleId);

  return (
    <div className="space-y-8">
      {/* Header clasă */}
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              {info.label} · {info.domainTitle}
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              {info.label}: {info.subtitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {info.description}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {info.profileNote}
            </p>
          </div>

          <div className="w-full sm:w-68 shrink-0 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 space-y-3">
            <ProgressBar
              value={pct}
              label={`Progres ${info.label} (${completedLessons}/${lessons.length} lecții)`}
            />
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Organizare: <strong>{modules.length}</strong> module · <strong>{lessons.length}</strong> lecții · <strong>{assessments.length}</strong> evaluări
            </div>
          </div>
        </div>

        {/* Selector rapid de modul */}
        <div className="pt-4 border-t border-slate-100 dark:border-[#1E436B] space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#087E88] dark:text-[#4CE5CE]" />
            Alege modulul pentru studiu rapid:
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedModuleId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedModuleId === 'all'
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:border-[#087E88]'
              }`}
            >
              Toate modulele ({modules.length})
            </button>
            {modules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModuleId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors text-left ${
                  selectedModuleId === m.id
                    ? 'bg-[#087E88] text-white font-semibold'
                    : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
                }`}
              >
                {String(m.order).padStart(2, '0')}. {m.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Module curriculare cu lecțiile și evaluarea fiecărui modul grupate împreună */}
      <div className="space-y-8">
        {visibleModules.map((mod) => {
          const modLessons = lessons.filter((l) => l.moduleId === mod.id);
          const modAssessments = assessments.filter((a) => a.moduleId === mod.id);
          const modCompleted = modLessons.filter((l) => lessonProgress[l.id]?.completed).length;

          return (
            <section
              key={mod.id}
              className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-7 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-[#1E436B]">
                <div className="max-w-3xl space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                      Modulul {String(mod.order).padStart(2, '0')}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-medium text-slate-600 dark:text-slate-300">{mod.profile}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {modLessons.length} {modLessons.length === 1 ? 'lecție' : 'lecții'} ({modCompleted}/{modLessons.length} finalizate)
                    </span>
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mod.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Notă curriculară: {mod.curriculumNote}
                  </p>
                </div>

                {modAssessments.length > 0 && (
                  <div className="flex flex-col gap-2 shrink-0">
                    {modAssessments.map((ev) => (
                      <Link
                        key={ev.id}
                        to={`/evaluari?id=${ev.id}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#7357C8] hover:bg-[#5f44b3] text-white transition-colors"
                      >
                        <ClipboardCheck className="w-4 h-4" />
                        Evaluare modul ({ev.questions.length} itemi)
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {modLessons.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-5">
                  {modLessons.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      progress={lessonProgress[lesson.id]}
                      isBookmarked={bookmarks.includes(lesson.id)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#087E88] dark:text-[#4CE5CE]" />
                    Materiale suplimentare ale modulului pot fi adăugate din Biblioteca multimedia.
                  </span>
                  <Link
                    to="/biblioteca-multimedia"
                    className="font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                  >
                    Deschide Biblioteca multimedia →
                  </Link>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Evaluări sumative ale clasei */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Toate evaluările sumative pentru {info.label} ({assessments.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Itemi organizați pe Nivel I (Cunoaștere), Nivel II (Aplicare) și Nivel III (Integrare).
            </p>
          </div>
          <Link
            to="/evaluari"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
          >
            Toate evaluările
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {assessments.map((ev) => (
            <Link
              key={ev.id}
              to={`/evaluari?id=${ev.id}`}
              className="p-4 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] flex items-start gap-3 transition-colors"
            >
              <ClipboardCheck className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {ev.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {ev.questions.length} itemi · {ev.durationMinutes} min · Prag: {ev.passingPercentage}%
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

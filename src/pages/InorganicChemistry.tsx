import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PeriodicTable } from '../components/PeriodicTable';
import { LESSONS } from '../data/lessons';
import { LessonCard } from '../components/LessonCard';
import { useProgress } from '../hooks/useProgress';

export const InorganicChemistry: React.FC = () => {
  const [searchParams] = useSearchParams();
  const elementParam = Number(searchParams.get('element') || 6);
  const { lessonProgress, bookmarks, toggleBookmark } = useProgress();

  const inorganicLessons = LESSONS.filter(
    (l) => l.domain === 'anorganica' || l.domain === 'generala'
  );

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Domeniul I · Chimia generală și anorganică
        </div>
        <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Chimia anorganică și Tabelul Periodic complet
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Explorați toate cele 118 elemente chimice cu denumirile oficiale în limba română, configurațiile electronice și rolul în temele de Bacalaureat, alături de lecțiile de chimie generală și anorganică.
        </p>
      </section>

      <PeriodicTable initialElementNumber={Number.isNaN(elementParam) ? 6 : elementParam} />

      <section className="space-y-5">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Lecții de chimie generală și anorganică ({inorganicLessons.length})
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {inorganicLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={lessonProgress[lesson.id]}
              isBookmarked={bookmarks.includes(lesson.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

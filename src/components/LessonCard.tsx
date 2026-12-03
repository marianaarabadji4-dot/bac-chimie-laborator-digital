import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock } from 'lucide-react';
import { Lesson, StudentProgress } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  progress?: StudentProgress;
  isBookmarked?: boolean;
  onToggleBookmark?: (lessonId: string) => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  progress,
  isBookmarked = false,
  onToggleBookmark,
}) => {
  return (
    <article className="group rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between transition-colors hover:border-[#087E88] dark:hover:border-[#4CE5CE]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-[#087E88] dark:text-[#4CE5CE]">
              Clasa a {lesson.grade}-a
            </span>
            <span aria-hidden="true">·</span>
            <span>{lesson.profile}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {lesson.estimatedMinutes} min
            </span>
          </div>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(lesson.id)}
              aria-label={isBookmarked ? 'Elimină de la favorite' : 'Salvează lecția'}
              className={`p-1.5 rounded-lg transition-colors ${
                isBookmarked
                  ? 'text-[#7357C8] dark:text-[#4CE5CE] bg-slate-100 dark:bg-[#12365A]'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <h3 className="mt-3 text-lg font-display font-bold text-slate-900 dark:text-white leading-snug">
          <Link to={`/lectie/${lesson.id}`} className="hover:text-[#087E88] dark:hover:text-[#4CE5CE] transition-colors">
            {lesson.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
          {lesson.objectives[0]}
        </p>

        <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          {lesson.keywords.slice(0, 4).join(' · ')}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-[#1E436B] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          {progress?.completed ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Finalizată {progress.bestScore > 0 ? `(${progress.bestScore}%)` : ''}
            </span>
          ) : (
            <span className="text-slate-500 dark:text-slate-400">
              {lesson.questions.length} itemi de verificare
            </span>
          )}
        </div>

        <Link
          to={`/lectie/${lesson.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline whitespace-nowrap shrink-0"
        >
          Deschide lecția
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

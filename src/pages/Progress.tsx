import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Award, Bookmark, CheckCircle2, Trash2 } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { EDUCATIONAL_GAMES } from '../data/games';
import { useProgress } from '../hooks/useProgress';
import { ProgressBar } from '../components/ProgressBar';

export const ProgressPage: React.FC = () => {
  const {
    lessonProgress,
    assessmentResults,
    gameScores,
    bookmarks,
    resetAllProgress,
  } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const completedLessons = LESSONS.filter((l) => lessonProgress[l.id]?.completed).length;
  const totalLessonPct =
    LESSONS.length > 0 ? Math.round((completedLessons / LESSONS.length) * 100) : 0;

  const assessmentEntries = Object.values(assessmentResults);
  const avgAssessmentScore =
    assessmentEntries.length > 0
      ? Math.round(
          assessmentEntries.reduce((acc, r) => acc + r.bestScore, 0) /
            assessmentEntries.length
        )
      : 0;

  const gameEntries = Object.values(gameScores);
  const totalGamePoints = gameEntries.reduce((acc, g) => acc + g.bestScore, 0);

  const chartData = ([10, 11, 12] as const).map((grade) => {
    const gLessons = LESSONS.filter((l) => l.grade === grade);
    const done = gLessons.filter((l) => lessonProgress[l.id]?.completed).length;
    const pct = gLessons.length > 0 ? Math.round((done / gLessons.length) * 100) : 0;
    return {
      clasa: `Clasa ${grade}`,
      progres: pct,
      finalizate: done,
      total: gLessons.length,
    };
  });

  const bookmarkedLessons = LESSONS.filter((l) => bookmarks.includes(l.id));

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
            Portofoliul elevului · Stocare locală (localStorage)
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
            Progresul meu de învățare
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Urmăriți lecțiile finalizate, rezultatele evaluărilor sumative și scorurile obținute la jocuri.
          </p>
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#1E436B] text-slate-600 dark:text-slate-300 hover:border-rose-500 hover:text-rose-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Resetează progresul local
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-rose-600 text-white"
              >
                Confirmă ștergerea
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#12365A] text-slate-800 dark:text-white"
              >
                Anulează
              </button>
            </div>
          )}
        </div>
      </section>

      {/* KPIs */}
      <div className="grid sm:grid-cols-3 gap-5">
        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Lecții finalizate</div>
          <div className="text-3xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
            {completedLessons} / {LESSONS.length}
          </div>
          <ProgressBar value={totalLessonPct} />
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Media evaluărilor susținute</div>
          <div className="text-3xl font-display font-extrabold font-mono tabular-nums text-[#087E88] dark:text-[#4CE5CE]">
            {avgAssessmentScore}%
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Evaluări completate: {assessmentEntries.length} / {ASSESSMENTS.length}
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">Punctaj cumulat la jocuri</div>
          <div className="text-3xl font-display font-extrabold font-mono tabular-nums text-[#7357C8] dark:text-[#4CE5CE]">
            {totalGamePoints} p
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Jocuri încercate: {gameEntries.length} / {EDUCATIONAL_GAMES.length}
          </div>
        </div>
      </div>

      {/* Chart */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
        <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
          Progresul pe clase (procent lecții finalizate)
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="clasa" stroke="#94A3B8" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#94A3B8" fontSize={12} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#081B32',
                  borderColor: '#1E436B',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="progres" name="Progres (%)" fill="#087E88" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Evaluări susținute */}
        <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
            Istoric evaluări sumative
          </h2>
          {assessmentEntries.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Nu ați finalizat încă nicio evaluare sumativă. Accesați secțiunea{' '}
              <Link to="/evaluari" className="text-[#087E88] dark:text-[#4CE5CE] underline">
                Evaluări sumative
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#1E436B]">
              {assessmentEntries.map((res) => {
                const ev = ASSESSMENTS.find((a) => a.id === res.assessmentId);
                return (
                  <li key={res.assessmentId} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {ev?.title ?? res.assessmentId}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        Încercări: {res.attempts} · Ultimul scor: {res.lastScore}%
                      </div>
                    </div>
                    <span className="font-mono font-bold text-sm text-[#087E88] dark:text-[#4CE5CE] shrink-0 tabular-nums">
                      {res.bestScore}%
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Lecții salvate */}
        <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
            Lecții salvate pentru recapitulare
          </h2>
          {bookmarkedLessons.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Nu aveți lecții salvate momentan. Puteți marca orice lecție folosind pictograma de semne de carte.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {bookmarkedLessons.map((l) => (
                <li key={l.id}>
                  <Link
                    to={`/lectie/${l.id}`}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {l.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Clasa a {l.grade}-a
                      </div>
                    </div>
                    {lessonProgress[l.id]?.completed && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

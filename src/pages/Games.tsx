import React, { useState } from 'react';
import { EDUCATIONAL_GAMES } from '../data/games';
import { GamesEngine } from '../components/games/GamesEngine';
import { useProgress } from '../hooks/useProgress';

export const GamesPage: React.FC = () => {
  const [activeGameId, setActiveGameId] = useState<string>(EDUCATIONAL_GAMES[0].id);
  const { gameScores, recordGameScore } = useProgress();

  const activeGame =
    EDUCATIONAL_GAMES.find((g) => g.id === activeGameId) ?? EDUCATIONAL_GAMES[0];

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-3">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Gamificare didactică · 14 jocuri interactive integrate în aplicație
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Jocuri educaționale de chimie
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Consolidați simbolurile și formulele chimice, clasele de compuși, grupele funcționale, reacțiile de recunoaștere, Sistemul Periodic și fibrele textile prin cele 14 jocuri interactive integrate direct în platformă.
        </p>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {EDUCATIONAL_GAMES.map((g) => {
            const isSelected = g.id === activeGame.id;
            const rec = gameScores[g.id];
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGameId(g.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#087E88]/15 dark:bg-[#4CE5CE]/15 border-[#087E88] dark:border-[#4CE5CE]'
                    : 'bg-white dark:bg-[#0F2744] border-slate-200 dark:border-[#1E436B] hover:border-slate-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {String(g.number).padStart(2, '0')} · {g.gradeFocus}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {g.title}
                  </div>
                </div>
                {rec && (
                  <span className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE] shrink-0 tabular-nums">
                    {rec.bestScore} p
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8">
          <GamesEngine
            key={activeGame.id}
            game={activeGame}
            record={gameScores[activeGame.id]}
            onSaveScore={recordGameScore}
          />
        </div>
      </div>
    </div>
  );
};

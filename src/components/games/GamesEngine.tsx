import React from 'react';
import { Trophy } from 'lucide-react';
import { EducationalGameMeta, GameScoreRecord } from '../../types';
import {
  GameClassifySubstances,
  GameDiscoverElement,
  GameFunctionalGroup,
  GameMatchSymbol,
  GameMemoryFormulas,
  GameTrueFalse,
} from './GamesPart1';
import {
  GameChemicalBingo,
  GameChemicalDomino,
  GameFiberOrigin,
  GameMolecularPuzzle,
  GamePeriodicChallenge,
  GameQuestionWheel,
  GameRecognizeSubstance,
  GameWhoKnowsChemistry,
} from './GamesPart2';

interface GamesEngineProps {
  game: EducationalGameMeta;
  record?: GameScoreRecord;
  onSaveScore: (gameId: string, score: number) => void;
}

export const GamesEngine: React.FC<GamesEngineProps> = ({
  game,
  record,
  onSaveScore,
}) => {
  const handleComplete = (score: number) => {
    onSaveScore(game.id, score);
  };

  const renderGame = () => {
    switch (game.id) {
      case 'game-1-element':
        return <GameDiscoverElement onComplete={handleComplete} />;
      case 'game-2-simbol':
        return <GameMatchSymbol onComplete={handleComplete} />;
      case 'game-3-clasificare':
        return <GameClassifySubstances onComplete={handleComplete} />;
      case 'game-4-grupa-functionala':
        return <GameFunctionalGroup onComplete={handleComplete} />;
      case 'game-5-memory':
        return <GameMemoryFormulas onComplete={handleComplete} />;
      case 'game-6-adevarat-fals':
        return <GameTrueFalse onComplete={handleComplete} />;
      case 'game-7-cine-stie':
        return <GameWhoKnowsChemistry onComplete={handleComplete} />;
      case 'game-8-roata':
        return <GameQuestionWheel onComplete={handleComplete} />;
      case 'game-9-domino':
        return <GameChemicalDomino onComplete={handleComplete} />;
      case 'game-10-puzzle-molecular':
        return <GameMolecularPuzzle onComplete={handleComplete} />;
      case 'game-11-bingo':
        return <GameChemicalBingo onComplete={handleComplete} />;
      case 'game-12-fibre':
        return <GameFiberOrigin onComplete={handleComplete} />;
      case 'game-13-substanta':
        return <GameRecognizeSubstance onComplete={handleComplete} />;
      case 'game-14-tabel-periodic':
        return <GamePeriodicChallenge onComplete={handleComplete} />;
      default:
        return null;
    }
  };

  return (
    <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-[#1E436B]">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Joc {String(game.number).padStart(2, '0')}
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{game.gradeFocus}</span>
          </div>
          <h3 className="mt-1 text-2xl font-display font-bold text-slate-900 dark:text-white">
            {game.title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            <strong>Obiectiv pedagogic: </strong>
            {game.pedagogicalObjective}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] px-3.5 py-2 rounded-lg shrink-0">
          <Trophy className="w-4 h-4 text-[#7357C8] dark:text-[#4CE5CE]" aria-hidden="true" />
          <span className="text-slate-700 dark:text-slate-200 tabular-nums">
            Record personal: {record?.bestScore ?? 0} / {game.maxScore} p
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Regulile jocului
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
          {game.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <div>{renderGame()}</div>
    </div>
  );
};

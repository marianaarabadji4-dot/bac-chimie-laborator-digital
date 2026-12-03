import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Question } from '../types';
import {
  AnswerValue,
  analyzeWeakDomains,
  calculatePercentage,
  evaluateQuestion,
  EvaluatedItem,
  isQuestionAnswered,
} from '../utils/assessment';
import { FeedbackPanel } from './FeedbackPanel';

interface QuizEngineProps {
  title: string;
  instructions?: string;
  questions: Question[];
  passingPercentage?: number;
  reviewRecommendations?: string[];
  onComplete?: (percentage: number, earnedPoints: number, totalPoints: number) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  title,
  instructions,
  questions,
  passingPercentage = 60,
  reviewRecommendations = [],
  onComplete,
}) => {
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [submitted, setSubmitted] = useState(false);
  const [unansweredWarning, setUnansweredWarning] = useState<number[]>([]);

  const totalPoints = useMemo(
    () => questions.reduce((acc, q) => acc + q.points, 0),
    [questions]
  );

  const evaluation = useMemo(() => {
    if (!submitted) return null;
    const items: EvaluatedItem[] = questions.map((q) => evaluateQuestion(q, answers[q.id]));
    const earned = items.reduce((acc, item) => acc + item.earnedPoints, 0);
    const percentage = calculatePercentage(earned, totalPoints);
    const weakDomains = analyzeWeakDomains(items);
    return { items, earned, percentage, weakDomains };
  }, [submitted, questions, answers, totalPoints]);

  const setAnswer = (qId: string, val: AnswerValue) => {
    if (submitted) return;
    setUnansweredWarning([]);
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleToggleMulti = (qId: string, option: string) => {
    const current = Array.isArray(answers[qId]) ? (answers[qId] as string[]) : [];
    const next = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];
    setAnswer(qId, next);
  };

  const handleOrderingMove = (q: Question, index: number, direction: -1 | 1) => {
    const current = Array.isArray(answers[q.id])
      ? [...(answers[q.id] as string[])]
      : [...(q.options ?? [])];
    const target = index + direction;
    if (target < 0 || target >= current.length) return;
    [current[index], current[target]] = [current[target], current[index]];
    setAnswer(q.id, current);
  };

  const handleMatchingSelect = (qId: string, leftKey: string, rightVal: string) => {
    const current =
      typeof answers[qId] === 'object' && !Array.isArray(answers[qId])
        ? { ...(answers[qId] as Record<string, string>) }
        : {};
    current[leftKey] = rightVal;
    setAnswer(qId, current);
  };

  const handleFinalize = (force = false) => {
    const missingIndices: number[] = [];
    questions.forEach((q, idx) => {
      if (!isQuestionAnswered(q, answers[q.id])) {
        missingIndices.push(idx);
      }
    });

    if (missingIndices.length > 0 && !force) {
      setUnansweredWarning(missingIndices);
      return;
    }

    setUnansweredWarning([]);
    setSubmitted(true);

    if (onComplete) {
      const items = questions.map((q) => evaluateQuestion(q, answers[q.id]));
      const earned = items.reduce((acc, item) => acc + item.earnedPoints, 0);
      const pct = calculatePercentage(earned, totalPoints);
      onComplete(pct, earned, totalPoints);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentIndex(0);
    setUnansweredWarning([]);
  };

  const answeredCount = questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length;

  const renderQuestion = (q: Question, idx: number) => {
    const val = answers[q.id];
    const evalItem = evaluation?.items[idx];

    return (
      <div
        key={q.id}
        className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Item {idx + 1} / {questions.length}
            </span>
            {q.cognitiveLevel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{q.cognitiveLevel}</span>
              </>
            )}
          </div>
          <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
            {q.points} {q.points === 1 ? 'punct' : 'puncte'}
          </span>
        </div>

        <h4 className="mt-3 text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
          {q.text}
        </h4>

        <div className="mt-4">
          {q.type === 'single-choice' && q.options && (
            <div className="space-y-2.5">
              {q.options.map((opt) => {
                const selected = val === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswer(q.id, opt)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                      selected
                        ? 'border-[#087E88] dark:border-[#4CE5CE] bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-[#1E436B] hover:border-slate-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span>{opt}</span>
                    {submitted && String(q.correctAnswer) === opt && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    {submitted && selected && String(q.correctAnswer) !== opt && (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'true-false' && (
            <div className="grid grid-cols-2 gap-3 max-w-md">
              {[
                { label: 'Adevărat', value: true },
                { label: 'Fals', value: false },
              ].map((opt) => {
                const selected = val === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswer(q.id, opt.value)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[#087E88] dark:border-[#4CE5CE] bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'multiple-choice' && q.options && (
            <div className="space-y-2.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selectați toate variantele corecte:
              </p>
              {q.options.map((opt) => {
                const selectedArr = Array.isArray(val) ? (val as string[]) : [];
                const checked = selectedArr.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleToggleMulti(q.id, opt)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center gap-3 ${
                      checked
                        ? 'border-[#087E88] dark:border-[#4CE5CE] bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center text-xs shrink-0 ${
                        checked
                          ? 'bg-[#087E88] border-[#087E88] text-white'
                          : 'border-slate-400 dark:border-slate-500'
                      }`}
                    >
                      {checked ? '✓' : ''}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {(q.type === 'numerical' || q.type === 'short-answer') && (
            <div className="max-w-md space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled={submitted}
                  value={val !== undefined ? String(val) : ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder={
                    q.type === 'numerical'
                      ? 'Introduceți valoarea numerică...'
                      : q.isChemicalFormula
                      ? 'Ex. H2SO4 sau BaSO4'
                      : 'Introduceți răspunsul...'
                  }
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-300 dark:border-[#1E436B] text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#087E88] dark:focus:ring-[#4CE5CE]"
                />
                {q.unit && (
                  <span className="text-sm font-mono text-slate-600 dark:text-slate-300 shrink-0">
                    {q.unit}
                  </span>
                )}
              </div>
              {q.isChemicalFormula && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Puteți tasta cifrele normal (ex. Al2O3) sau cu indici (Al₂O₃); respectați majusculele simbolurilor chimice.
                </p>
              )}
            </div>
          )}

          {q.type === 'matching' && q.matchingPairs && (
            <div className="space-y-3">
              {(() => {
                const rightOptions = q.matchingPairs.map((p) => p.right);
                const currentMap =
                  typeof val === 'object' && !Array.isArray(val)
                    ? (val as Record<string, string>)
                    : {};
                return q.matchingPairs.map((pair) => (
                  <div
                    key={pair.left}
                    className="grid sm:grid-cols-2 gap-3 items-center p-3 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                  >
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {pair.left}
                    </span>
                    <select
                      disabled={submitted}
                      value={currentMap[pair.left] ?? ''}
                      onChange={(e) => handleMatchingSelect(q.id, pair.left, e.target.value)}
                      aria-label={`Asociere pentru ${pair.left}`}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0F2744] border border-slate-300 dark:border-[#1E436B] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#087E88]"
                    >
                      <option value="">Alegeți corespondentul...</option>
                      {rightOptions.map((rOpt) => (
                        <option key={rOpt} value={rOpt}>
                          {rOpt}
                        </option>
                      ))}
                    </select>
                  </div>
                ));
              })()}
            </div>
          )}

          {q.type === 'ordering' && q.options && (
            <div className="space-y-2 max-w-lg">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Folosiți săgețile pentru a stabili ordinea corectă de sus în jos:
              </p>
              {(() => {
                const list = Array.isArray(val) ? (val as string[]) : q.options;
                return list.map((item, itemIdx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                  >
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      <span className="font-mono text-xs text-slate-400 mr-2">{itemIdx + 1}.</span>
                      {item}
                    </span>
                    {!submitted && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (!Array.isArray(answers[q.id])) {
                              setAnswer(q.id, [...list]);
                            }
                            handleOrderingMove(q, itemIdx, -1);
                          }}
                          disabled={itemIdx === 0}
                          aria-label={`Mută ${item} mai sus`}
                          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-[#12365A] disabled:opacity-30"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!Array.isArray(answers[q.id])) {
                              setAnswer(q.id, [...list]);
                            }
                            handleOrderingMove(q, itemIdx, 1);
                          }}
                          disabled={itemIdx === list.length - 1}
                          aria-label={`Mută ${item} mai jos`}
                          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-[#12365A] disabled:opacity-30"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ));
              })()}
            </div>
          )}
        </div>

        {submitted && evalItem && (
          <div className="mt-5">
            <FeedbackPanel
              status={evalItem.isCorrect ? 'success' : 'warning'}
              title={
                evalItem.isCorrect
                  ? `Răspuns corect (+${evalItem.earnedPoints} p)`
                  : `Răspuns incomplet sau incorect (0 / ${q.points} p)`
              }
              message={q.explanation}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            {instructions && (
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {instructions}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">{questions.length} itemi</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Total: {totalPoints} puncte</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Completate: {answeredCount} / {questions.length}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'single'
                  ? 'bg-white dark:bg-[#12365A] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Afișare individuală
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'all'
                  ? 'bg-white dark:bg-[#12365A] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Afișare integrală
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'single' ? (
        <div className="space-y-4">
          {renderQuestion(questions[currentIndex], currentIndex)}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-[#087E88]"
              >
                <ArrowLeft className="w-4 h-4" />
                Înapoi
              </button>
              <button
                type="button"
                disabled={currentIndex === questions.length - 1}
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-[#087E88]"
              >
                Înainte
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {questions.map((q, idx) => {
                const isDone = isQuestionAnswered(q, answers[q.id]);
                const isCurr = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Sari la itemul ${idx + 1}`}
                    className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition-colors ${
                      isCurr
                        ? 'bg-[#087E88] text-white'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-100 dark:bg-[#081B32] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-[#1E436B]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => renderQuestion(q, idx))}
        </div>
      )}

      {unansweredWarning.length > 0 && !submitted && (
        <FeedbackPanel
          status="warning"
          title="Există itemi necompletați"
          message={`Nu ați completat itemii: ${unansweredWarning.map((i) => i + 1).join(', ')}. Puteți reveni asupra lor sau puteți finaliza evaluarea cu răspunsurile curente.`}
        >
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setViewMode('single');
                setCurrentIndex(unansweredWarning[0]);
                setUnansweredWarning([]);
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#0F2744] border border-slate-300 dark:border-[#1E436B] text-slate-900 dark:text-white"
            >
              Mergi la primul item necompletat
            </button>
            <button
              type="button"
              onClick={() => handleFinalize(true)}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] text-white hover:bg-[#066972]"
            >
              Finalizează oricum
            </button>
          </div>
        </FeedbackPanel>
      )}

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => handleFinalize(false)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
          >
            <ListChecks className="w-4 h-4" />
            Verifică și finalizează evaluarea
          </button>
        </div>
      ) : (
        evaluation && (
          <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Rezultatul evaluării
                </p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="text-3xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                    {evaluation.percentage}%
                  </span>
                  <span className="text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
                    ({evaluation.earned} / {totalPoints} puncte)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-[#194775] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reia evaluarea
              </button>
            </div>

            <FeedbackPanel
              status={evaluation.percentage >= passingPercentage ? 'success' : 'warning'}
              title={
                evaluation.percentage >= passingPercentage
                  ? 'Nivel atins cu succes!'
                  : 'Recomandare de consolidare'
              }
              message={
                evaluation.percentage >= passingPercentage
                  ? 'Felicitări! Ați demonstrat o bună stăpânire a conceptelor evaluate. Parcurgeți explicațiile itemilor pentru aprofundare.'
                  : `Scorul obținut este sub pragul de ${passingPercentage}%. Analizați explicațiile de mai sus și reluați temele indicate.`
              }
            />

            {(evaluation.weakDomains.length > 0 || reviewRecommendations.length > 0) && (
              <div className="pt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {evaluation.weakDomains.length > 0 && (
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      Domenii recomandate pentru consolidare:{' '}
                    </strong>
                    {evaluation.weakDomains.join(', ')}.
                  </p>
                )}
                {reviewRecommendations.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {reviewRecommendations.map((rec) => (
                      <li key={rec}>{rec}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
};

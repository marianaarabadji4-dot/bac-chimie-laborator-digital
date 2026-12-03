import React, { useState } from 'react';
import { HelpCircle, RotateCcw } from 'lucide-react';
import { FeedbackPanel } from '../FeedbackPanel';
import { GameProps } from './GamesPart1';

/* ---------------- 7. CINE ȘTIE CHIMIE? ---------------- */
const WHO_KNOWS_Q = [
  {
    level: 'Nivel I (20 p)',
    text: 'Care gaz reprezintă aproximativ 78% din volumul aerului atmosferic uscat?',
    options: ['Oxigenul', 'Azotul', 'Dioxidul de carbon', 'Argonul'],
    answer: 'Azotul',
    info: 'Azotul molecular (N₂) alcătuiește ~78% din atmosferă și este puțin reactiv datorită legăturii triple N≡N.',
  },
  {
    level: 'Nivel II (20 p)',
    text: 'Ce produs se formează la hidratarea etinei (reacția Kucerov)?',
    options: ['Etanol', 'Etanal', 'Acid acetic', 'Etilenglicol'],
    answer: 'Etanal',
    info: 'Alcoolul vinilic intermediar se izomerizează imediat în etanal (acetaldehidă, CH₃-CHO).',
  },
  {
    level: 'Nivel II (20 p)',
    text: 'Care indicator acido-bazic devine roșu-zmeuriu în prezența hidroxidului de sodiu?',
    options: ['Metiloranjul', 'Fenolftaleina', 'Iodul', 'Turnesolul'],
    answer: 'Fenolftaleina',
    info: 'Fenolftaleina este incoloră în mediu acid/neutru și roșu-zmeurie în mediu bazic.',
  },
  {
    level: 'Nivel III (20 p)',
    text: 'Ce factor NU modifică valoarea constantei de echilibru K_c a unei reacții reversibile?',
    options: ['Temperatura', 'Concentrația reactanților', 'Natura reactanților', 'Niciunul'],
    answer: 'Concentrația reactanților',
    info: 'Constanta de echilibru K_c depinde exclusiv de temperatură (și natura reacției), nu de concentrațiile inițiale.',
  },
  {
    level: 'Nivel III (20 p)',
    text: 'Ce compus se obține prin vulcanizarea cauciucului natural cu sulf?',
    options: ['Polistiren', 'Cauciuc vulcanizat cu punți –S–S–', 'Policlorură de vinil', 'Celuloid'],
    answer: 'Cauciuc vulcanizat cu punți –S–S–',
    info: 'Punțile disulfidice leagă catenele de poliizopren, conferind elasticitate și rezistență la variații termice.',
  },
];

export const GameWhoKnowsChemistry: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [used5050, setUsed5050] = useState(false);
  const [hiddenOpts, setHiddenOpts] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const q = WHO_KNOWS_Q[step];

  const activate5050 = () => {
    if (used5050 || picked) return;
    const wrongs = q.options.filter((o) => o !== q.answer);
    setHiddenOpts(wrongs.slice(0, 2));
    setUsed5050(true);
  };

  const pick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < WHO_KNOWS_Q.length) {
      setStep((s) => s + 1);
      setPicked(null);
      setHiddenOpts([]);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setUsed5050(false);
    setHiddenOpts([]);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Concurs încheiat: ${score} / 100 puncte`} message="Ați parcurs toate cele 5 trepte ale concursului „Cine știe chimie?”." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>{q.level} · Întrebarea {step + 1} / {WHO_KNOWS_Q.length}</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={used5050 || Boolean(picked)}
            onClick={activate5050}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#7357C8]/50 text-[#7357C8] dark:text-[#4CE5CE] disabled:opacity-40"
          >
            <HelpCircle className="w-3.5 h-3.5" /> Indiciu 50/50
          </button>
          <span>Scor: {score} p</span>
        </div>
      </div>

      <p className="text-base font-medium text-slate-900 dark:text-white">{q.text}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {q.options.map((opt) => {
          if (hiddenOpts.includes(opt)) {
            return (
              <div key={opt} className="px-4 py-3 rounded-lg border border-dashed border-slate-200 dark:border-[#1E436B] text-xs text-slate-400">
                Eliminată prin 50/50
              </div>
            );
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => pick(opt)}
              className={`px-4 py-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                picked
                  ? opt === q.answer
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : picked === opt
                    ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                  : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === q.answer ? 'success' : 'warning'} title={picked === q.answer ? 'Răspuns corect! +20 puncte' : `Corect era: ${q.answer}`} message={q.info} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < WHO_KNOWS_Q.length ? 'Următoarea întrebare' : 'Finalizează'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 8. ROATA ÎNTREBĂRILOR ---------------- */
const WHEEL_SECTORS = [
  { topic: 'Structura atomului', q: 'Câți electroni încap maxim pe stratul al doilea (n = 2)?', opts: ['2', '8', '18', '32'], ans: '8' },
  { topic: 'Soluții', q: 'Ce masă de solut conțin 300 g de soluție cu w = 10%?', opts: ['10 g', '30 g', '300 g', '3 g'], ans: '30 g' },
  { topic: 'Hidrocarburi', q: 'Ce tip de legătură conține etina (C₂H₂) între atomii de carbon?', opts: ['Simplă', 'Dublă', 'Triplă', 'Ionică'], ans: 'Triplă' },
  { topic: 'Alcooli și acizi', q: 'Ce gaz se degajă la reacția sodiului cu etanolul?', opts: ['CO₂', 'O₂', 'H₂', 'CH₄'], ans: 'H₂' },
  { topic: 'Biomolecule', q: 'Din ce monomer este format amidonul?', opts: ['α-Glucoză', 'Fructoză', 'Glicină', 'Etenă'], ans: 'α-Glucoză' },
];

export const GameQuestionWheel: React.FC<GameProps> = ({ onComplete }) => {
  const [playedIndices, setPlayedIndices] = useState<number[]>([]);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const spin = () => {
    const remaining = WHEEL_SECTORS.map((_, i) => i).filter((i) => !playedIndices.includes(i));
    if (remaining.length === 0) return;
    const chosen = remaining[Math.floor(Math.random() * remaining.length)];
    setActiveIdx(chosen);
    setPicked(null);
  };

  const answer = (opt: string) => {
    if (activeIdx === null || picked) return;
    setPicked(opt);
    const nextScore = opt === WHEEL_SECTORS[activeIdx].ans ? score + 20 : score;
    setScore(nextScore);
    const nextPlayed = [...playedIndices, activeIdx];
    setPlayedIndices(nextPlayed);
    if (nextPlayed.length === WHEEL_SECTORS.length) {
      onComplete(nextScore);
    }
  };

  const reset = () => {
    setPlayedIndices([]);
    setActiveIdx(null);
    setPicked(null);
    setScore(0);
  };

  const finished = playedIndices.length === WHEEL_SECTORS.length && picked !== null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Teme parcurse: {playedIndices.length} / {WHEEL_SECTORS.length}</span>
        <span>Scor: {score} p</span>
      </div>

      <div className="grid sm:grid-cols-5 gap-2">
        {WHEEL_SECTORS.map((sec, idx) => {
          const isDone = playedIndices.includes(idx);
          const isCurr = activeIdx === idx;
          return (
            <div
              key={sec.topic}
              className={`p-3 rounded-lg border text-xs font-medium text-center ${
                isCurr
                  ? 'border-[#4CE5CE] bg-[#087E88]/20 text-slate-900 dark:text-white font-bold'
                  : isDone
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-[#1E436B] text-slate-600 dark:text-slate-400'
              }`}
            >
              {sec.topic}
            </div>
          );
        })}
      </div>

      {(!picked || activeIdx === null) && playedIndices.length < WHEEL_SECTORS.length && activeIdx === null && (
        <button type="button" onClick={spin} className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#7357C8] hover:bg-[#5f44b3] text-white transition-colors">
          Învârte roata întrebărilor
        </button>
      )}

      {activeIdx !== null && (
        <div className="space-y-3 pt-2">
          <p className="text-base font-medium text-slate-900 dark:text-white">
            [{WHEEL_SECTORS[activeIdx].topic}] {WHEEL_SECTORS[activeIdx].q}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {WHEEL_SECTORS[activeIdx].opts.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => answer(opt)}
                className={`py-2.5 px-4 rounded-lg border text-sm font-medium ${
                  picked
                    ? opt === WHEEL_SECTORS[activeIdx].ans
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : picked === opt
                      ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                    : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {picked && !finished && (
            <button type="button" onClick={spin} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
              Învârte pentru următoarea temă
            </button>
          )}
        </div>
      )}

      {finished && (
        <div className="space-y-3">
          <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Roata completată! Scor: ${score} / 100`} message="Ați răspuns la toate cele 5 domenii tematice." />
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            <RotateCcw className="w-4 h-4" /> Joacă din nou
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 9. DOMINO CHIMIC ---------------- */
const DOMINO_STEPS = [
  {
    currentLeft: 'Ca',
    currentRight: '+ O₂ → ?',
    choices: ['CaO', 'Ca(OH)₂', 'CaCO₃'],
    correct: 'CaO',
    nextRight: '+ H₂O → ?',
  },
  {
    currentLeft: 'CaO',
    currentRight: '+ H₂O → ?',
    choices: ['CaCO₃', 'Ca(OH)₂', 'CaCl₂'],
    correct: 'Ca(OH)₂',
    nextRight: '+ CO₂ → ?',
  },
  {
    currentLeft: 'Ca(OH)₂',
    currentRight: '+ CO₂ → ?',
    choices: ['CaCO₃ + H₂O', 'CaO + H₂', 'CaC₂'],
    correct: 'CaCO₃ + H₂O',
    nextRight: '+ 2HCl → ?',
  },
  {
    currentLeft: 'CaCO₃',
    currentRight: '+ 2HCl → ?',
    choices: ['CaCl₂ + CO₂↑ + H₂O', 'CaO + Cl₂', 'Ca(OH)₂'],
    correct: 'CaCl₂ + CO₂↑ + H₂O',
    nextRight: 'Lanț finalizat!',
  },
];

export const GameChemicalDomino: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [chain, setChain] = useState<string[]>(['Ca']);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cur = DOMINO_STEPS[step];

  const pickPiece = (choice: string) => {
    if (choice === cur.correct) {
      const nextScore = score + 25;
      setScore(nextScore);
      setChain((c) => [...c, choice]);
      setFeedback(`Corect! Piesa [${cur.currentLeft} ${cur.currentRight.replace('?', choice)}] s-a conectat.`);
      if (step + 1 < DOMINO_STEPS.length) {
        setStep((s) => s + 1);
      } else {
        setDone(true);
        onComplete(nextScore);
      }
    } else {
      setScore((s) => Math.max(0, s - 5));
      setFeedback(`Piesa „${choice}” nu continuă corect seria genetică a calciului. Încercați altă piesă!`);
    }
  };

  const reset = () => {
    setStep(0);
    setChain(['Ca']);
    setScore(0);
    setFeedback(null);
    setDone(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Seria genetică a calciului · Pas {Math.min(step + 1, DOMINO_STEPS.length)} / {DOMINO_STEPS.length}</span>
        <span>Scor: {score} p</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]">
        {chain.map((node, i) => (
          <React.Fragment key={`${node}-${i}`}>
            <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#12365A] border border-slate-200 dark:border-[#1E436B] font-mono text-xs font-bold text-slate-900 dark:text-white">
              {node}
            </span>
            {i < chain.length - 1 && <span className="text-[#087E88] dark:text-[#4CE5CE] font-bold">→</span>}
          </React.Fragment>
        ))}
        {!done && (
          <>
            <span className="text-[#087E88] dark:text-[#4CE5CE] font-bold">→</span>
            <span className="px-3 py-1.5 rounded-lg border border-dashed border-[#4CE5CE] font-mono text-xs text-[#087E88] dark:text-[#4CE5CE]">
              {cur.currentRight}
            </span>
          </>
        )}
      </div>

      {!done && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Selectați piesa de domino care continuă reacția pentru <span className="font-mono font-bold">{cur.currentLeft} {cur.currentRight}</span>:
          </p>
          <div className="grid sm:grid-cols-3 gap-3">
            {cur.choices.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pickPiece(c)}
                className="p-3 rounded-lg border border-slate-200 dark:border-[#1E436B] bg-white dark:bg-[#0F2744] hover:border-[#087E88] font-mono text-xs font-semibold text-slate-900 dark:text-white transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {feedback && !done && <p className="text-xs text-slate-600 dark:text-slate-300">{feedback}</p>}

      {done && (
        <div className="space-y-3">
          <FeedbackPanel status="success" title={`Lanț Domino complet! Scor: ${score} / 100`} message="Ați reconstituit integral seria genetică: Ca → CaO → Ca(OH)₂ → CaCO₃ → CaCl₂." />
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            <RotateCcw className="w-4 h-4" /> Joacă din nou
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 10. PUZZLE MOLECULAR ---------------- */
const MOLECULE_PUZZLES = [
  { target: 'Acid sulfuric (H₂SO₄)', tokens: ['H₂', 'SO₄', 'CO₃', 'OH', 'Na'], answer: ['H₂', 'SO₄'], explanation: 'Acidul sulfuric este format din 2 atomi de H și radicalul sulfat SO₄²⁻.' },
  { target: 'Hidroxid de calciu (Ca(OH)₂)', tokens: ['Ca', '(OH)₂', 'Cl₂', 'OH', 'Na₂'], answer: ['Ca', '(OH)₂'], explanation: 'Calciul are valența II, deci leagă 2 grupe hidroxil (OH)⁻.' },
  { target: 'Etanol (CH₃-CH₂-OH)', tokens: ['CH₃-', 'CH₂-', 'OH', 'COOH', 'NH₂'], answer: ['CH₃-', 'CH₂-', 'OH'], explanation: 'Etanolul este alcoolul etilic cu catenă de 2 atomi de carbon și grupă –OH.' },
  { target: 'Glicină (H₂N-CH₂-COOH)', tokens: ['H₂N-', 'CH₂-', 'COOH', 'CHO', 'CH₃-'], answer: ['H₂N-', 'CH₂-', 'COOH'], explanation: 'Cel mai simplu α-aminoacid conține –NH₂, –CH₂– și –COOH.' },
];

export const GameMolecularPuzzle: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [built, setBuilt] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  const cur = MOLECULE_PUZZLES[step];

  const toggleToken = (tok: string) => {
    if (checked !== null) return;
    setBuilt((prev) =>
      prev.includes(tok) ? prev.filter((t) => t !== tok) : [...prev, tok]
    );
  };

  const verify = () => {
    const ok = built.join('') === cur.answer.join('');
    setChecked(ok);
    if (ok) setScore((s) => s + 25);
  };

  const next = () => {
    if (step + 1 < MOLECULE_PUZZLES.length) {
      setStep((s) => s + 1);
      setBuilt([]);
      setChecked(null);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setStep(0);
    setBuilt([]);
    setScore(0);
    setChecked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel status={score >= 75 ? 'success' : 'warning'} title={`Puzzle molecular completat: ${score} / 100 puncte`} message="Ați asamblat corect fragmentele structurale ale moleculelor anorganice și organice." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Molecula {step + 1} / {MOLECULE_PUZZLES.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <p className="text-base font-semibold text-slate-900 dark:text-white">
        Asamblați în ordine fragmentele pentru: <span className="text-[#087E88] dark:text-[#4CE5CE]">{cur.target}</span>
      </p>

      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] min-h-[56px] flex items-center gap-1 flex-wrap font-mono text-lg font-bold text-slate-900 dark:text-white">
        {built.length === 0 ? (
          <span className="text-xs font-sans font-normal text-slate-400">Apăsați pe fragmentele de mai jos în ordinea corectă...</span>
        ) : (
          built.map((b, i) => <span key={`${b}-${i}`}>{b}</span>)
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {cur.tokens.map((tok) => {
          const active = built.includes(tok);
          return (
            <button
              key={tok}
              type="button"
              disabled={checked !== null}
              onClick={() => toggleToken(tok)}
              className={`px-4 py-2 rounded-lg border font-mono text-sm font-semibold transition-colors ${
                active
                  ? 'bg-[#087E88] border-[#087E88] text-white'
                  : 'bg-white dark:bg-[#0F2744] border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#4CE5CE]'
              }`}
            >
              {tok}
            </button>
          );
        })}
      </div>

      {checked === null ? (
        <div className="flex gap-2">
          <button type="button" disabled={built.length === 0} onClick={verify} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white disabled:opacity-40">
            Verifică molecula
          </button>
          <button type="button" onClick={() => setBuilt([])} className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-300">
            Golește
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <FeedbackPanel status={checked ? 'success' : 'warning'} title={checked ? 'Structură corectă! +25 p' : `Structura corectă: ${cur.answer.join('')}`} message={cur.explanation} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < MOLECULE_PUZZLES.length ? 'Următoarea moleculă' : 'Vezi scorul'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 11. BINGO CHIMIC ---------------- */
const BINGO_CELLS = [
  { id: 0, label: 'NaCl', clue: 'Sare ionică de bucătărie' },
  { id: 1, label: 'CH₄', clue: 'Component principal al gazului natural' },
  { id: 2, label: 'H₂SO₄', clue: 'Acid tare folosit în acumulatorii auto' },
  { id: 3, label: 'C₂H₅OH', clue: 'Alcool utilizat ca dezinfectant 70%' },
  { id: 4, label: 'CaCO₃', clue: 'Componentul principal al calcarului și marmurei' },
  { id: 5, label: 'NH₃', clue: 'Gaz cu miros înțepător, bază slabă' },
  { id: 6, label: 'C₆H₆', clue: 'Hidrocarbură aromatică cu nucleu hexagonal' },
  { id: 7, label: 'CH₃COOH', clue: 'Acidul prezent în oțetul alimentar' },
  { id: 8, label: 'C₆H₁₂O₆', clue: 'Monozaharid reducător (aldohexoză)' },
];

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export const GameChemicalBingo: React.FC<GameProps> = ({ onComplete }) => {
  const [clueOrder] = useState([0, 4, 8, 1, 2, 3, 5, 6, 7]);
  const [clueIdx, setClueIdx] = useState(0);
  const [marked, setMarked] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [bingoWon, setBingoWon] = useState(false);

  const targetId = clueOrder[clueIdx];
  const currentClue = BINGO_CELLS.find((c) => c.id === targetId);

  const clickCell = (cellId: number) => {
    if (bingoWon || marked.includes(cellId)) return;
    if (cellId === targetId) {
      const nextMarked = [...marked, cellId];
      setMarked(nextMarked);
      const hasLine = WIN_LINES.some((line) => line.every((pos) => nextMarked.includes(pos)));
      if (hasLine) {
        setBingoWon(true);
        const score = Math.max(60, 100 - mistakes * 10);
        onComplete(score);
      } else if (clueIdx + 1 < clueOrder.length) {
        setClueIdx((i) => i + 1);
      }
    } else {
      setMistakes((m) => m + 1);
    }
  };

  const reset = () => {
    setClueIdx(0);
    setMarked([]);
    setMistakes(0);
    setBingoWon(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Obiectiv: formează o linie completă de 3 celule</span>
        <span>Erori: {mistakes}</span>
      </div>

      {!bingoWon && currentClue && (
        <div className="p-4 rounded-xl bg-[#087E88]/10 border border-[#087E88]/40 text-sm text-slate-900 dark:text-white">
          <span className="text-xs font-mono uppercase text-[#087E88] dark:text-[#4CE5CE]">Indiciu curent: </span>
          <strong>{currentClue.clue}</strong>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
        {BINGO_CELLS.map((cell) => {
          const isMarked = marked.includes(cell.id);
          return (
            <button
              key={cell.id}
              type="button"
              onClick={() => clickCell(cell.id)}
              className={`h-20 rounded-xl border font-mono text-sm font-bold transition-colors ${
                isMarked
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-[#081B32] border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#4CE5CE]'
              }`}
            >
              {cell.label}
            </button>
          );
        })}
      </div>

      {bingoWon && (
        <div className="space-y-3">
          <FeedbackPanel status="success" title={`BINGO CHIMIC! Scor: ${Math.max(60, 100 - mistakes * 10)} / 100`} message="Ați completat o linie de substanțe chimice pe tabla de Bingo." />
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            <RotateCcw className="w-4 h-4" /> Joacă din nou
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 12. ASOCIAZĂ FIBRA TEXTILĂ CU ORIGINEA SA ---------------- */
const FIBERS_DATA = [
  { fiber: 'Bumbac', origin: 'Naturală vegetală', note: 'Compus aproape exclusiv din celuloză naturală.' },
  { fiber: 'Lână', origin: 'Naturală animală', note: 'Fibră proteică formată din keratină.' },
  { fiber: 'Viscoză', origin: 'Artificială', note: 'Obținută prin prelucrarea chimică a celulozei naturale din lemn.' },
  { fiber: 'Nailon (Capron)', origin: 'Sintetică', note: 'Fibră poliamidică sintetizată din monomeri petrochimici.' },
  { fiber: 'Lavsan (Poliester)', origin: 'Sintetică', note: 'Poliester sintetic obținut prin policondensare.' },
];

export const GameFiberOrigin: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cur = FIBERS_DATA[step];
  const origins = ['Naturală vegetală', 'Naturală animală', 'Artificială', 'Sintetică'];

  const select = (orig: string) => {
    if (picked) return;
    setPicked(orig);
    if (orig === cur.origin) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < FIBERS_DATA.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Clasificarea fibrelor: ${score} / 100 puncte`} message="Ați consolidat diferența dintre fibrele naturale, artificiale și sintetice pentru Bacalaureat." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Fibra {step + 1} / {FIBERS_DATA.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]">
        <span className="text-xs text-slate-500 dark:text-slate-400">Fibră textilă</span>
        <div className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5">{cur.fiber}</div>
      </div>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {origins.map((orig) => (
          <button
            key={orig}
            type="button"
            disabled={Boolean(picked)}
            onClick={() => select(orig)}
            className={`py-3 px-4 rounded-lg border text-sm font-semibold transition-colors ${
              picked
                ? orig === cur.origin
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : picked === orig
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
            }`}
          >
            {orig}
          </button>
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === cur.origin ? 'success' : 'warning'} title={picked === cur.origin ? 'Corect! +20 puncte' : `Originea corectă: ${cur.origin}`} message={cur.note} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < FIBERS_DATA.length ? 'Următoarea fibră' : 'Vezi scorul final'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 13. RECUNOAȘTE SUBSTANȚA ---------------- */
const SUBSTANCE_TESTS = [
  {
    clue: 'Soluția apoasă formează cu BaCl₂ un precipitat alb insolubil chiar și în acizi tari.',
    options: ['Na₂SO₄', 'NaCl', 'Na₂CO₃', 'NaNO₃'],
    answer: 'Na₂SO₄',
    info: 'Ionul sulfat SO₄²⁻ formează cu ionii Ba²⁺ sulfatul de bariu BaSO₄, precipitat alb insolubil.',
  },
  {
    clue: 'Colorează soluția de iod (I₂ în KI) în albastru intens la temperatura camerei.',
    options: ['Glucoză', 'Amidon', 'Zaharoză', 'Celuloză'],
    answer: 'Amidon',
    info: 'Amiloza din amidon formează un complex de incluziune albastru cu iodul.',
  },
  {
    clue: 'Formează cu soluția de FeCl₃ o colorație violetă caracteristică.',
    options: ['Etanol', 'Fenol', 'Acid acetic', 'Glicerol'],
    answer: 'Fenol',
    info: 'Fenolul (C₆H₅OH) se identifică specific cu clorură ferică prin colorație violetă.',
  },
  {
    clue: 'Dă reacția oglinzii de argint cu reactivul Tollens și colorează Cu(OH)₂ la rece în albastru-intens.',
    options: ['Zaharoză', 'Glucoză', 'Acetonă', 'Etanol'],
    answer: 'Glucoză',
    info: 'Glucoza conține simultan 5 grupe –OH (reacția cu Cu(OH)₂ la rece) și o grupă –CHO (reacția Tollens).',
  },
  {
    clue: 'Decolorează rapid apa de brom la întuneric și formează un precipitat alb cu [Ag(NH₃)₂]OH.',
    options: ['Etan', 'Etenă', 'Etină', 'Benzen'],
    answer: 'Etină',
    info: 'Etina (acetilena) are triplă legătură terminală ≡CH, formând acetilură de argint albă.',
  },
];

export const GameRecognizeSubstance: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cur = SUBSTANCE_TESTS[step];

  const select = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === cur.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < SUBSTANCE_TESTS.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Identificare încheiată: ${score} / 100 puncte`} message="Ați aplicat cu succes reacțiile de recunoaștere calitativă din programa de Bacalaureat." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Test calitativ {step + 1} / {SUBSTANCE_TESTS.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{cur.clue}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {cur.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={Boolean(picked)}
            onClick={() => select(opt)}
            className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-colors ${
              picked
                ? opt === cur.answer
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : picked === opt
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === cur.answer ? 'success' : 'warning'} title={picked === cur.answer ? 'Corect! +20 puncte' : `Substanța corectă: ${cur.answer}`} message={cur.info} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < SUBSTANCE_TESTS.length ? 'Următorul test' : 'Vezi scorul'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 14. PROVOCAREA TABELULUI PERIODIC ---------------- */
const PERIODIC_CHALLENGES = [
  {
    prompt: 'Elementul cu configurația 1s² 2s² 2p⁶ 3s² 3p⁵ (Z = 17) se află în:',
    options: ['Perioada 3, Grupa VIIA (17)', 'Perioada 2, Grupa VIIA (17)', 'Perioada 3, Grupa VA (15)', 'Perioada 4, Grupa IA (1)'],
    answer: 'Perioada 3, Grupa VIIA (17)',
    info: 'Ultimul strat este n = 3 (perioada 3), cu 2 + 5 = 7 electroni de valență (grupa VIIA / 17 – Clor).',
  },
  {
    prompt: 'Care element din perioada 3 are cea mai mare rază atomică?',
    options: ['Sodiu (Na)', 'Magneziu (Mg)', 'Siliciu (Si)', 'Clor (Cl)'],
    answer: 'Sodiu (Na)',
    info: 'Într-o perioadă, raza atomică scade de la stânga la dreapta pe măsură ce crește sarcina nucleară.',
  },
  {
    prompt: 'Care dintre următoarele serii este ordonată corect după CREȘTEREA caracterului metalic?',
    options: ['Cs < K < Na < Li', 'Li < Na < K < Cs', 'Na < Li < K < Cs', 'K < Na < Li < Cs'],
    answer: 'Li < Na < K < Cs',
    info: 'Într-o grupă principală, caracterul metalic crește de sus în jos odată cu creșterea razei atomice.',
  },
  {
    prompt: 'Câți electroni are pe stratul de valență un element din grupa IVA (14), ex. siliciu (Z = 14)?',
    options: ['2', '4', '6', '14'],
    answer: '4',
    info: 'Numărul grupei principale (IVA) indică prezența a 4 electroni pe ultimul strat (3s² 3p²).',
  },
  {
    prompt: 'Care element formează oxidul superior de tip RO₃ și hidrura gazoasă H₂R?',
    options: ['Azot (N)', 'Sulf (S)', 'Clor (Cl)', 'Fosfor (P)'],
    answer: 'Sulf (S)',
    info: 'Elementele din grupa VIA (16), precum sulful, au valența maximă VI în SO₃ și valența II față de hidrogen în H₂S.',
  },
];

export const GamePeriodicChallenge: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cur = PERIODIC_CHALLENGES[step];

  const select = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === cur.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < PERIODIC_CHALLENGES.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Provocare finalizată: ${score} / 100 puncte`} message="Ați consolidat legea periodicității și poziția elementelor în Sistemul Periodic." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Provocarea {step + 1} / {PERIODIC_CHALLENGES.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{cur.prompt}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {cur.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={Boolean(picked)}
            onClick={() => select(opt)}
            className={`px-4 py-3 rounded-lg border text-left text-sm font-semibold transition-colors ${
              picked
                ? opt === cur.answer
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : picked === opt
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === cur.answer ? 'success' : 'warning'} title={picked === cur.answer ? 'Corect! +20 puncte' : `Răspuns corect: ${cur.answer}`} message={cur.info} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < PERIODIC_CHALLENGES.length ? 'Următoarea provocare' : 'Finalizează'}
          </button>
        </div>
      )}
    </div>
  );
};


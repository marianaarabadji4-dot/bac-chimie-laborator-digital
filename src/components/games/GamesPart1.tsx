import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { FeedbackPanel } from '../FeedbackPanel';

export interface GameProps {
  onComplete: (score: number) => void;
}

/* ---------------- 1. DESCOPERĂ ELEMENTUL CHIMIC ---------------- */
const DISCOVER_ROUNDS = [
  {
    clue: 'Am numărul atomic Z = 6, sunt tetravalent și stau la baza tuturor compușilor organici (diamant, grafit).',
    options: ['Carbon (C)', 'Siliciu (Si)', 'Azot (N)', 'Bor (B)'],
    answer: 'Carbon (C)',
    explanation: 'Carbonul (Z = 6, grupa IVA) formează catene lungi și are stările alotropice diamant, grafit și fulerene.',
  },
  {
    clue: 'Sunt cel mai electronegativ element chimic (EN = 3,98) și fac parte din grupa halogenilor, perioada 2.',
    options: ['Clor (Cl)', 'Fluor (F)', 'Oxigen (O)', 'Brom (Br)'],
    answer: 'Fluor (F)',
    explanation: 'Fluorul (Z = 9) are cea mai mare electronegativitate din Sistemul Periodic.',
  },
  {
    clue: 'Sunt un metal alcalin din perioada 3 (Z = 11); clorura mea este sarea de bucătărie.',
    options: ['Potasiu (K)', 'Sodiu (Na)', 'Litiu (Li)', 'Magneziu (Mg)'],
    answer: 'Sodiu (Na)',
    explanation: 'Sodiul (Z = 11, Na) formează NaCl și baza alcalină NaOH.',
  },
  {
    clue: 'Sunt singurul nemetal lichid la temperatura camerei; soluția mea apoasă decolorează alchenele.',
    options: ['Iod (I)', 'Mercur (Hg)', 'Brom (Br)', 'Sulf (S)'],
    answer: 'Brom (Br)',
    explanation: 'Bromul (Z = 35, Br₂) este lichid brun-roșcat la 25 °C; mercurul este metal lichid.',
  },
  {
    clue: 'Am Z = 26, formez ionii Fe²⁺ și Fe³⁺ și intru în compoziția hemoglobinei din sânge.',
    options: ['Cupru (Cu)', 'Fier (Fe)', 'Zinc (Zn)', 'Mangan (Mn)'],
    answer: 'Fier (Fe)',
    explanation: 'Fierul (Z = 26) este metal tranzițional esențial în transportul oxigenului și în metalurgie.',
  },
];

export const GameDiscoverElement: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const current = DISCOVER_ROUNDS[step];

  const choose = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === current.answer) {
      setScore((s) => s + 20);
    }
  };

  const next = () => {
    if (step + 1 < DISCOVER_ROUNDS.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      const finalScore = score;
      setDone(true);
      onComplete(finalScore);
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
        <FeedbackPanel
          status={score >= 60 ? 'success' : 'warning'}
          title={`Joc finalizat: ${score} / 100 puncte`}
          message="Ați identificat elementele chimice pe baza proprietăților periodice și a aplicațiilor din curriculum."
        />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Runda {step + 1} / {DISCOVER_ROUNDS.length}</span>
        <span>Scor curent: {score} p</span>
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
        {current.clue}
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {current.options.map((opt) => {
          const isCorrect = opt === current.answer;
          const isPicked = picked === opt;
          return (
            <button
              key={opt}
              type="button"
              disabled={Boolean(picked)}
              onClick={() => choose(opt)}
              className={`px-4 py-3 rounded-lg border text-left text-sm font-medium transition-colors flex items-center justify-between ${
                picked
                  ? isCorrect
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : isPicked
                    ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                  : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-800 dark:text-slate-100'
              }`}
            >
              <span>{opt}</span>
              {picked && isCorrect && <CheckCircle2 className="w-4 h-4" />}
              {picked && isPicked && !isCorrect && <XCircle className="w-4 h-4" />}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel
            status={picked === current.answer ? 'success' : 'warning'}
            title={picked === current.answer ? 'Corect! +20 puncte' : `Răspuns corect: ${current.answer}`}
            message={current.explanation}
          />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < DISCOVER_ROUNDS.length ? 'Următorul element' : 'Vezi scorul final'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 2. ASOCIAZĂ SIMBOLUL CU DENUMIREA ---------------- */
const SYMBOL_PAIRS = [
  { symbol: 'Na', name: 'Sodiu' },
  { symbol: 'K', name: 'Potasiu' },
  { symbol: 'Fe', name: 'Fier' },
  { symbol: 'Cu', name: 'Cupru' },
  { symbol: 'Ag', name: 'Argint' },
  { symbol: 'Hg', name: 'Mercur' },
];

export const GameMatchSymbol: React.FC<GameProps> = ({ onComplete }) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);

  const shuffledNames = useMemo(
    () => [...SYMBOL_PAIRS].map((p) => p.name).sort((a, b) => a.localeCompare(b)),
    []
  );

  const pickName = (name: string) => {
    if (!selectedSymbol) return;
    const pair = SYMBOL_PAIRS.find((p) => p.symbol === selectedSymbol);
    if (pair && pair.name === name) {
      const nextMatched = [...matched, selectedSymbol];
      setMatched(nextMatched);
      setSelectedSymbol(null);
      setLastFeedback(`Corect: ${pair.symbol} = ${pair.name}`);
      if (nextMatched.length === SYMBOL_PAIRS.length) {
        const score = Math.max(40, 100 - mistakes * 10);
        onComplete(score);
      }
    } else {
      setMistakes((m) => m + 1);
      setLastFeedback(`Nu corespunde: ${selectedSymbol} nu reprezintă ${name}. Încercați din nou!`);
    }
  };

  const reset = () => {
    setSelectedSymbol(null);
    setMatched([]);
    setMistakes(0);
    setLastFeedback(null);
  };

  const finished = matched.length === SYMBOL_PAIRS.length;
  const finalScore = Math.max(40, 100 - mistakes * 10);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Perechi asociate: {matched.length} / {SYMBOL_PAIRS.length}</span>
        <span>Erori: {mistakes}</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            1. Alege simbolul chimic
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SYMBOL_PAIRS.map((p) => {
              const isDone = matched.includes(p.symbol);
              const isSel = selectedSymbol === p.symbol;
              return (
                <button
                  key={p.symbol}
                  type="button"
                  disabled={isDone}
                  onClick={() => setSelectedSymbol(p.symbol)}
                  className={`py-3 rounded-lg font-display font-bold text-base border transition-colors ${
                    isDone
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : isSel
                      ? 'bg-[#087E88] border-[#087E88] text-white'
                      : 'bg-slate-50 dark:bg-[#081B32] border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#087E88]'
                  }`}
                >
                  {p.symbol}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            2. Alege denumirea în română
          </div>
          <div className="grid grid-cols-2 gap-2">
            {shuffledNames.map((name) => {
              const owner = SYMBOL_PAIRS.find((p) => p.name === name);
              const isDone = owner ? matched.includes(owner.symbol) : false;
              return (
                <button
                  key={name}
                  type="button"
                  disabled={isDone || !selectedSymbol}
                  onClick={() => pickName(name)}
                  className={`py-3 px-3 rounded-lg text-sm font-medium border transition-colors ${
                    isDone
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : !selectedSymbol
                      ? 'opacity-50 border-slate-200 dark:border-[#1E436B] text-slate-500'
                      : 'bg-slate-50 dark:bg-[#081B32] border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#4CE5CE]'
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {lastFeedback && !finished && (
        <p className="text-xs text-slate-600 dark:text-slate-300">{lastFeedback}</p>
      )}

      {finished && (
        <div className="space-y-3">
          <FeedbackPanel
            status="success"
            title={`Felicitări! Scor final: ${finalScore} / 100 puncte`}
            message="Ați asociat corect toate simbolurile provenite din denumirile latine (Natrium, Kalium, Ferrum, Cuprum, Argentum, Hydrargyrum)."
          />
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            <RotateCcw className="w-4 h-4" /> Joacă din nou
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 3. CLASIFICĂ SUBSTANȚELE ---------------- */
const CLASSIFY_ITEMS = [
  { formula: 'CaO', answer: 'Oxid', explanation: 'Compus binar al calciului cu oxigenul (oxid bazic).' },
  { formula: 'H₂SO₄', answer: 'Acid', explanation: 'Oxiacid tare care cedează protoni H⁺ în soluție apoasă.' },
  { formula: 'Cu(OH)₂', answer: 'Bază', explanation: 'Hidroxid insolubil format din cationul Cu²⁺ și două grupe OH⁻.' },
  { formula: 'Na₂CO₃', answer: 'Sare', explanation: 'Sare neutră formată din cationul metalic Na⁺ și anionul carbonat CO₃²⁻.' },
  { formula: 'Al₂O₃', answer: 'Oxid', explanation: 'Oxid amfoter format din aluminiu și oxigen.' },
];

export const GameClassifySubstances: React.FC<GameProps> = ({ onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const item = CLASSIFY_ITEMS[idx];
  const categories = ['Oxid', 'Bază', 'Acid', 'Sare'];

  const handlePick = (cat: string) => {
    if (picked) return;
    setPicked(cat);
    if (cat === item.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (idx + 1 < CLASSIFY_ITEMS.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setDone(true);
      onComplete(score);
    }
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4">
        <FeedbackPanel
          status={score >= 60 ? 'success' : 'warning'}
          title={`Clasificare încheiată: ${score} / 100 puncte`}
          message="Recunoașterea rapidă a claselor anorganice este baza scrierii ecuațiilor chimice la Bacalaureat."
        />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Substanța {idx + 1} / {CLASSIFY_ITEMS.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <div className="p-6 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-center">
        <span className="text-xs text-slate-500 dark:text-slate-400">Formula chimică</span>
        <div className="mt-1 text-3xl font-mono font-bold text-slate-900 dark:text-white">
          {item.formula}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            disabled={Boolean(picked)}
            onClick={() => handlePick(cat)}
            className={`py-3 rounded-lg border text-sm font-semibold transition-colors ${
              picked
                ? cat === item.answer
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : picked === cat
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel
            status={picked === item.answer ? 'success' : 'warning'}
            title={picked === item.answer ? 'Corect!' : `Clasa corectă: ${item.answer}`}
            message={item.explanation}
          />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {idx + 1 < CLASSIFY_ITEMS.length ? 'Următoarea substanță' : 'Finalizează'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 4. RECUNOAȘTE GRUPA FUNCȚIONALĂ ---------------- */
const FUNCTIONAL_GROUPS = [
  { prompt: 'Care grupă funcțională caracterizează acizii carboxilici (ex. acid acetic CH₃COOH)?', options: ['–OH', '–CHO', '–COOH', '–NH₂'], answer: '–COOH', info: 'Grupa carboxil (–COOH) reunește o grupă carbonil și o grupă hidroxil.' },
  { prompt: 'Ce grupă funcțională conțin aldehidele (ex. metanal, etanal)?', options: ['–CHO', '–COO–', '–O–', '–NO₂'], answer: '–CHO', info: 'Grupa aldehidică (–CHO) este situată întotdeauna la capătul catenei.' },
  { prompt: 'Ce grupă funcțională caracterizează alcoolii și fenolii?', options: ['–COOH', '–OH', '–NH₂', '>C=O'], answer: '–OH', info: 'Grupa hidroxil (–OH) este legată de carbon sp³ la alcooli și de nucleul benzenic la fenoli.' },
  { prompt: 'Ce grupă funcțională unește aminoacizii în proteine?', options: ['–COO– (esterică)', '–CO–NH– (peptidică)', '–CHO', '–SH'], answer: '–CO–NH– (peptidică)', info: 'Legătura peptidică se formează prin eliminarea apei între –COOH și –NH₂.' },
  { prompt: 'Ce grupă funcțională este prezentă în esteri (ex. acetatul de etil)?', options: ['–COO–', '–COOH', '–NH₂', '–C≡N'], answer: '–COO–', info: 'Grupa esterică –COO– provine din reacția unui acid carboxilic cu un alcool.' },
];

export const GameFunctionalGroup: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = FUNCTIONAL_GROUPS[step];

  const select = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < FUNCTIONAL_GROUPS.length) {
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
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Rezultat: ${score} / 100 puncte`} message="Identificarea grupelor funcționale este esențială pentru chimia organică (cl. XI–XII)." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Întrebarea {step + 1} / {FUNCTIONAL_GROUPS.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white">{q.prompt}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {q.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={Boolean(picked)}
            onClick={() => select(opt)}
            className={`px-4 py-3 rounded-lg border font-mono text-sm font-semibold transition-colors ${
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
        ))}
      </div>
      {picked && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === q.answer ? 'success' : 'warning'} title={picked === q.answer ? 'Corect! +20 puncte' : `Răspuns corect: ${q.answer}`} message={q.info} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < FUNCTIONAL_GROUPS.length ? 'Următoarea întrebare' : 'Finalizează'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 5. MEMORY – FORMULE ȘI DENUMIRI ---------------- */
const MEMORY_PAIRS = [
  { id: '1', formula: 'CH₄', name: 'Metan' },
  { id: '2', formula: 'C₂H₄', name: 'Etenă' },
  { id: '3', formula: 'C₆H₆', name: 'Benzen' },
  { id: '4', formula: 'C₂H₅OH', name: 'Etanol' },
  { id: '5', formula: 'CH₃COOH', name: 'Acid acetic' },
  { id: '6', formula: 'NH₃', name: 'Amoniac' },
];

export const GameMemoryFormulas: React.FC<GameProps> = ({ onComplete }) => {
  const buildDeck = () => {
    const cards = MEMORY_PAIRS.flatMap((p) => [
      { key: `${p.id}-f`, pairId: p.id, text: p.formula, kind: 'Formulă' },
      { key: `${p.id}-n`, pairId: p.id, text: p.name, kind: 'Denumire' },
    ]);
    return cards.sort((a, b) => a.key.localeCompare(b.key) * -1 + (a.text.length - b.text.length));
  };

  const [deck, setDeck] = useState(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [solved, setSolved] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const flipCard = (key: string) => {
    if (locked || flipped.includes(key)) return;
    const card = deck.find((c) => c.key === key);
    if (!card || solved.includes(card.pairId)) return;

    const nextFlipped = [...flipped, key];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstKey, secondKey] = nextFlipped;
      const c1 = deck.find((c) => c.key === firstKey);
      const c2 = deck.find((c) => c.key === secondKey);
      if (c1 && c2 && c1.pairId === c2.pairId) {
        const nextSolved = [...solved, c1.pairId];
        setSolved(nextSolved);
        setFlipped([]);
        if (nextSolved.length === MEMORY_PAIRS.length) {
          const score = Math.max(50, 100 - Math.max(0, moves + 1 - 6) * 5);
          onComplete(score);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  const reset = () => {
    setDeck(buildDeck());
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setLocked(false);
  };

  const finished = solved.length === MEMORY_PAIRS.length;
  const finalScore = Math.max(50, 100 - Math.max(0, moves - 6) * 5);

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Perechi găsite: {solved.length} / {MEMORY_PAIRS.length}</span>
        <span>Încercări: {moves}</span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {deck.map((card) => {
          const isOpen = flipped.includes(card.key) || solved.includes(card.pairId);
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => flipCard(card.key)}
              className={`h-20 rounded-xl border p-2 flex flex-col items-center justify-center text-center transition-colors ${
                solved.includes(card.pairId)
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : isOpen
                  ? 'bg-[#087E88]/15 border-[#087E88] text-slate-900 dark:text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] border-slate-200 dark:border-[#1E436B] text-slate-500 dark:text-slate-400 hover:border-[#4CE5CE]'
              }`}
            >
              {isOpen ? (
                <>
                  <span className="text-[10px] uppercase tracking-wider opacity-75">{card.kind}</span>
                  <span className="text-sm font-mono font-bold mt-0.5">{card.text}</span>
                </>
              ) : (
                <span className="font-display font-bold text-lg">?</span>
              )}
            </button>
          );
        })}
      </div>

      {finished && (
        <div className="space-y-3">
          <FeedbackPanel status="success" title={`Toate perechile descoperite! Scor: ${finalScore} / 100`} message={`Ați finalizat jocul Memory în ${moves} încercări.`} />
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            <RotateCcw className="w-4 h-4" /> Joacă din nou
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 6. ADEVĂRAT SAU FALS ---------------- */
const TF_STATEMENTS = [
  { text: 'Benzenul decolorează rapid apa de brom la temperatura camerei și la întuneric.', answer: false, explanation: 'Fals! Benzenul are caracter aromatic stabil și nu dă reacții ușoare de adiție cu Br₂ fără catalizator.' },
  { text: 'Glucoza reacționează atât cu Cu(OH)₂ la rece (soluție albastră), cât și cu reactivul Tollens.', answer: true, explanation: 'Adevărat! Glucoza conține simultan 5 grupe –OH și o grupă aldehidică –CHO.' },
  { text: 'În reacțiile redox, agentul reducător acceptă electroni.', answer: false, explanation: 'Fals! Agentul reducător cedează electroni (se oxidează), iar agentul oxidant acceptă electroni.' },
  { text: 'Aluminiul și oxidul său (Al₂O₃) au caracter amfoter.', answer: true, explanation: 'Adevărat! Reacționează atât cu acizii tari, cât și cu bazele alcaline.' },
  { text: 'Zaharoza dă reacția de culoare albastră cu soluția de iod.', answer: false, explanation: 'Fals! Doar amidonul (amiloza) formează complexul albastru cu iodul.' },
];

export const GameTrueFalse: React.FC<GameProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  const item = TF_STATEMENTS[step];

  const answer = (val: boolean) => {
    if (picked !== null) return;
    setPicked(val);
    if (val === item.answer) setScore((s) => s + 20);
  };

  const next = () => {
    if (step + 1 < TF_STATEMENTS.length) {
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
        <FeedbackPanel status={score >= 60 ? 'success' : 'warning'} title={`Scor final: ${score} / 100 puncte`} message="Ați verificat principalele capcane conceptuale ale examenului de Bacalaureat." />
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
          <RotateCcw className="w-4 h-4" /> Joacă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>Afirmația {step + 1} / {TF_STATEMENTS.length}</span>
        <span>Scor: {score} p</span>
      </div>
      <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">{item.text}</p>
      <div className="grid grid-cols-2 gap-3 max-w-md">
        {[
          { label: 'Adevărat', val: true },
          { label: 'Fals', val: false },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            disabled={picked !== null}
            onClick={() => answer(btn.val)}
            className={`py-3 rounded-lg border text-sm font-semibold transition-colors ${
              picked !== null
                ? btn.val === item.answer
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : picked === btn.val
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-slate-200 dark:border-[#1E436B] opacity-50'
                : 'border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] text-slate-900 dark:text-white'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="space-y-3">
          <FeedbackPanel status={picked === item.answer ? 'success' : 'warning'} title={picked === item.answer ? 'Corect! +20 puncte' : 'Atenție la justificare'} message={item.explanation} />
          <button type="button" onClick={next} className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#087E88] text-white">
            {step + 1 < TF_STATEMENTS.length ? 'Următoarea afirmație' : 'Vezi scorul'}
          </button>
        </div>
      )}
    </div>
  );
};

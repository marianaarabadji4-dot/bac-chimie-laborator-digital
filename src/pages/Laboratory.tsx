import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  Play,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { VIRTUAL_LAB_RESOURCES } from '../data/resources';
import { CURRICULAR_MODULES } from '../data/modules';
import { LESSONS } from '../data/lessons';

const THEMES = [
  'Toate',
  'Structura atomului',
  'Sistemul periodic',
  'Structura moleculelor',
  'Legături chimice',
  'Echilibrarea ecuațiilor',
  'Proprietățile generale ale substanțelor',
] as const;

interface LabPedagogicalGuide {
  gradeLabel: string;
  moduleId: string;
  lessonId: string;
  prerequisiteTheory: string;
  observationTasks: string[];
  interpretationQuestions: { question: string; expectedAnswer: string }[];
  conclusions: string[];
}

const LAB_GUIDES: Record<string, LabPedagogicalGuide> = {
  'lab-phet-atom': {
    gradeLabel: 'Clasa a X-a',
    moduleId: 'm10-structura-atomului',
    lessonId: 'l10-structura-atomului',
    prerequisiteTheory:
      'Numărul atomic Z indică numărul de protoni din nucleu (Z = p⁺) și definește identitatea elementului chimic. Numărul de masă A = Z + N reprezintă suma protonilor și neutronilor. Într-un atom neutru, numărul electronilor este egal cu Z; pierderea de electroni formează cationi (+), iar acceptarea formează anioni (−).',
    observationTasks: [
      'Construiește atomul neutru de carbon (6 protoni, 6 neutroni, 6 electroni) și verifică stabilitatea nucleului.',
      'Adaugă 2 neutroni suplimentari (¹⁴C) și observă modificarea masei atomice și a stabilității nucleare (izotopi).',
      'Construiește ionul Na⁺ (11 protoni, 12 neutroni, 10 electroni) și verifică sarcina netă (+1).',
      'Rezolvă cel puțin o rundă din modulul „Joc” al simulării PhET.',
    ],
    interpretationQuestions: [
      {
        question: 'Ce particulă subatomică determină numele și poziția elementului în Sistemul Periodic?',
        expectedAnswer: 'Numărul de protoni din nucleu (numărul atomic Z). Schimbarea numărului de protoni transformă atomul într-un alt element.',
      },
      {
        question: 'De ce doi izotopi ai aceluiași element au proprietăți chimice aproape identice, dar mase diferite?',
        expectedAnswer: 'Izotopii au același număr de protoni și electroni (aceeași configurație electronică), dar diferă prin numărul de neutroni din nucleu.',
      },
    ],
    conclusions: [
      'Nucleul concentrează aproape întreaga masă a atomului (protoni și neutroni) și are sarcină pozitivă.',
      'Sarcina electrică a speciei chimice depinde exclusiv de raportul dintre numărul de protoni și numărul de electroni.',
    ],
  },
  'lab-ptable': {
    gradeLabel: 'Clasa a X-a',
    moduleId: 'm10-structura-atomului',
    lessonId: 'l10-sistemul-periodic',
    prerequisiteTheory:
      'În Sistemul Periodic, numărul perioadei corespunde numărului de straturi electronice ocupate, iar numărul grupei principale (A) indică numărul electronilor de valență. Caracterul metalic scade și electronegativitatea crește de la stânga la dreapta într-o perioadă.',
    observationTasks: [
      'Selectează fila „Proprietăți” și urmărește variația electronegativității în perioada a 2-a (de la Li la F).',
      'Activează fila „Orbitali” pentru elementele Z = 11 (Na), Z = 17 (Cl) și Z = 26 (Fe) pentru a observa subnivelurile s, p, d.',
      'Folosește cursorul de temperatură (K / °C) pentru a identifica elementele lichide la 25 °C (Hg și Br).',
    ],
    interpretationQuestions: [
      {
        question: 'Cum variază raza atomică și caracterul nemetalic în grupa halogenilor (VIIA / 17) de sus în jos?',
        expectedAnswer: 'Raza atomică crește odată cu numărul de straturi electronice, iar caracterul nemetalic și electronegativitatea scad de la F spre I.',
      },
      {
        question: 'De ce gazele nobile (grupa VIIIA / 18) prezintă reactivitate chimică minimă?',
        expectedAnswer: 'Deoarece au stratul exterior complet ocupat (dublet la He, octet stabil ns²np⁶ la celelalte gaze nobile).',
      },
    ],
    conclusions: [
      'Poziția elementului în Sistemul Periodic permite predicția valenței, a caracterului acido-bazic al oxizilor și a tipului de legătură chimică.',
    ],
  },
  'lab-molview': {
    gradeLabel: 'Clasa a XI-a',
    moduleId: 'm11-introducere-organica',
    lessonId: 'l11-izomerie-nomenclatura',
    prerequisiteTheory:
      'Carbonul este tetravalent și formează legături simple (sp³, geometrie tetraedrică, 109,5°), duble (sp², geometrie trigonal-planară, 120°) și triple (sp, geometrie liniară, 180°). Izomerii au aceeași formulă moleculară, dar structură și proprietăți diferite.',
    observationTasks: [
      'Desenează molecula de metan (CH₄), etenă (C₂H₄) și etină (C₂H₂) și apasă „2D to 3D” pentru a compara geometria spațială.',
      'Construiește perechea de izomeri cis-but-2-enă și trans-but-2-enă în editorul 2D și inspectează orientarea grupelor –CH₃ în 3D.',
      'Vizualizează structura plană hexagonală a benzenului (C₆H₆).',
    ],
    interpretationQuestions: [
      {
        question: 'De ce etena și benzenul sunt molecule plane, în timp ce metanul și etanul sunt structuri tridimensionale?',
        expectedAnswer: 'Atomii de carbon din etenă și benzen sunt hibridizați sp² (unghiuri de ~120° în plan), spre deosebire de carbonul sp³ tetraedric (109,5°).',
      },
      {
        question: 'Care este condiția structurală necesară apariției izomeriei geometrice cis-trans la alchene?',
        expectedAnswer: 'Prezența legăturii duble rigide C=C și existența a doi substituenți diferiți la fiecare dintre cei doi atomi de carbon ai legăturii duble.',
      },
    ],
    conclusions: [
      'Geometria tridimensională a moleculelor organice determină polaritatea, temperaturile de fierbere și reactivitatea chimică.',
    ],
  },
  'lab-phet-polarity': {
    gradeLabel: 'Clasa a X-a',
    moduleId: 'm10-legatura-chimica',
    lessonId: 'l10-legatura-chimica',
    prerequisiteTheory:
      'Diferența de electronegativitate (ΔEN) între doi atomi legați determină tipul legăturii: covalentă nepolară (ΔEN ≈ 0), covalentă polară (0 < ΔEN < 1,7–1,9) sau ionică (ΔEN mare). Într-o moleculă poliatomică, polaritatea globală depinde și de simetria geometrică.',
    observationTasks: [
      'În tabul „Doi atomi”, mărește diferența de electronegativitate dintre A și B și activează „Dipolul legăturii” și „Potențial electrostatic”.',
      'În tabul „Trei atomi”, așază atomii coliniar (180°) cu electronegativități egale la capete (model similar CO₂) și observă dipolul molecular total.',
      'Îndoaie molecula (unghi < 180°, model similar H₂O) și notează apariția unui dipol molecular nenul.',
    ],
    interpretationQuestions: [
      {
        question: 'De ce molecula de CO₂ este nepolară deși legăturile C=O sunt polare?',
        expectedAnswer: 'Molecula de CO₂ este liniară și simetrică; cei doi vectori dipol egali și opuși se anulează reciproc.',
      },
      {
        question: 'Cum explică polaritatea moleculei de apă solubilitatea sărurilor și a alcoolilor?',
        expectedAnswer: 'Dipolii apei interacționează electrostatic cu ionii (hidratare) și formează legături de hidrogen cu grupele –OH ale alcoolilor.',
      },
    ],
    conclusions: [
      'O moleculă cu legături polare poate fi global nepolară dacă are geometrie simetrică.',
    ],
  },
  'lab-phet-balancing': {
    gradeLabel: 'Clasa a X-a',
    moduleId: 'm10-echilibru-redox',
    lessonId: 'l10-viteza-echilibru-redox',
    prerequisiteTheory:
      'Conform legii conservării masei (Lomonosov–Lavoisier), numărul atomilor din fiecare element trebuie să fie identic în reactanți și în produși de reacție. Coeficienții stoechiometrici se plasează exclusiv înaintea formulelor chimice, fără a modifica indicii.',
    observationTasks: [
      'Activează instrumentul vizual „Balanță” sau „Diagrame cu bare” în modul „Introducere”.',
      'Echilibrează cele trei reacții model: sinteza amoniacului, descompunerea apei și arderea metanului.',
      'Parcurge cel puțin Nivelul 1 și Nivelul 2 din modul „Joc” și înregistrează scorul obținut.',
    ],
    interpretationQuestions: [
      {
        question: 'De ce nu avem voie să modificăm indicii dintr-o formulă chimică (de exemplu să schimbăm H₂O în H₂O₂) pentru a egala o ecuație?',
        expectedAnswer: 'Modificarea indicilor schimbă însăși natura substanței chimice (H₂O este apă, iar H₂O₂ este peroxid de hidrogen).',
      },
      {
        question: 'Ce exprimă coeficienții stoechiometrici ai unei ecuații echilibrate la scară macroscopică?',
        expectedAnswer: 'Raportul molar (și raportul de volume pentru gaze în aceleași condiții) în care substanțele reacționează și se formează.',
      },
    ],
    conclusions: [
      'Echilibrarea corectă a ecuațiilor chimice este condiția obligatorie pentru orice calcul stoechiometric de examen.',
    ],
  },
  'lab-chemcollective': {
    gradeLabel: 'Clasa a X-a',
    moduleId: 'm10-stoechiometrie-solutii',
    lessonId: 'l10-stoechiometrie-solutii',
    prerequisiteTheory:
      'Concentrația procentuală de masă w = (m_d / m_s) · 100%, iar concentrația molară C_M = n / V_s (mol/L). La diluarea unei soluții cu apă distilată, masa și numărul de moli de substanță dizolvată rămân constante (C₁ · V₁ = C₂ · V₂).',
    observationTasks: [
      'Deschide un scenariu de preparare a soluțiilor („Dilution” sau „Acid-Base Titration”) din biblioteca virtuală.',
      'Măsoară masa de substanță solidă sau volumul de soluție concentrată cu pipeta virtuală și urmărește indicatorul de pH.',
      'Notează variația concentrației molare atunci când volumul total se dublează prin adăugare de apă.',
    ],
    interpretationQuestions: [
      {
        question: 'Ce se întâmplă cu concentrația molară a unei soluții dacă volumul ei se dublează prin adăugare de apă distilată?',
        expectedAnswer: 'Concentrația molară se reduce la jumătate, deoarece numărul de moli de solut rămâne neschimbat.',
      },
      {
        question: 'Care este rolul indicatorului acido-bazic într-o titrare virtuală?',
        expectedAnswer: 'Semnalizează prin schimbarea culorii atingerea punctului de echivalență al reacției de neutralizare.',
      },
    ],
    conclusions: [
      'Calculele de concentrație procentuală și molară permit prepararea precisă a soluțiilor fără risipă de reactivi.',
    ],
  },
  'lab-pubchem': {
    gradeLabel: 'Clasa a XII-a',
    moduleId: 'm12-chimie-mediu-recapitulare',
    lessonId: 'l12-chimie-sanatate-mediu',
    prerequisiteTheory:
      'Fiecare substanță chimică utilizată în industrie, medicină sau laborator este caracterizată prin constante fizico-chimice standardizate (masă molară, densitate, puncte de topire/fierbere, solubilitate) și pictograme de pericol GHS.',
    observationTasks: [
      'Caută în PubChem compuși studiați la clasă: „Ethanol”, „Acetic acid”, „Glucose” sau „Benzoic acid”.',
      'Verifică masa moleculară exactă, formula moleculară și structura 3D din fișa compusului.',
      'Inspectează secțiunea „Safety and Hazards” (pictograme GHS) pentru a identifica măsurile de protecție la manipulare.',
    ],
    interpretationQuestions: [
      {
        question: 'De ce consultarea fișelor de securitate (pictogramele GHS) este obligatorie înainte de utilizarea unei substanțe?',
        expectedAnswer: 'Pentru prevenirea accidentelor (inflamabilitate, corozivitate, toxicitate) și alegerea echipamentului de protecție adecvat.',
      },
      {
        question: 'Cum ajută datele de solubilitate și punct de fierbere din PubChem la alegerea metodei de separare a unui amestec?',
        expectedAnswer: 'Diferențele mari ale punctelor de fierbere permit distilarea, iar diferențele de solubilitate permit recristalizarea sau extracția.',
      },
    ],
    conclusions: [
      'Documentarea științifică în baze de date validate garantează rigurozitatea și siguranța activității experimentale.',
    ],
  },
};

export const LaboratoryPage: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<string>('Toate');
  const [embeddedLabId, setEmbeddedLabId] = useState<string | null>(null);
  const [activeWorksheetId, setActiveWorksheetId] = useState<string>(VIRTUAL_LAB_RESOURCES[0].id);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const filtered =
    selectedTheme === 'Toate'
      ? VIRTUAL_LAB_RESOURCES
      : VIRTUAL_LAB_RESOURCES.filter((r) => r.theme === selectedTheme);

  const embeddedLab = VIRTUAL_LAB_RESOURCES.find((r) => r.id === embeddedLabId);
  const worksheetLab =
    VIRTUAL_LAB_RESOURCES.find((r) => r.id === activeWorksheetId) ?? VIRTUAL_LAB_RESOURCES[0];
  const worksheetGuide = LAB_GUIDES[worksheetLab.id];
  const worksheetModule = CURRICULAR_MODULES.find((m) => m.id === worksheetGuide.moduleId);
  const worksheetLesson = LESSONS.find((l) => l.id === worksheetGuide.lessonId);

  const toggleTask = (key: string) => {
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAnswer = (key: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrintWorksheet = (labId: string) => {
    setActiveWorksheetId(labId);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="space-y-8">
      <section className="no-print rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Experimentare virtuală structurată didactic · PhET, MolView, Ptable, ChemCollective, PubChem
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Laborator virtual de chimie organizat pe teme curriculare
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Fiecare activitate de laborator virtual este corelată cu o clasă, un modul și o lecție teoretică din LabBAC CHIMIE, incluzând teoria necesară, sarcini de observare interactive, întrebări de interpretare, concluzii și fișă de lucru imprimabilă.
        </p>

        <div className="rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-3.5 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Notă de securitate: Toate experimentele prezentate au caracter virtual și educațional. Nu se oferă instrucțiuni pentru manipularea nesupravegheată a reactivilor chimici reali.
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {THEMES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTheme(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedTheme === t
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {embeddedLab && (
        <section className="no-print rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                Simulare activă: {embeddedLab.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dacă încadrarea este restricționată de browser, utilizați butonul „Deschide în filă nouă”.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={embeddedLab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#12365A] text-white"
              >
                Deschide în filă nouă <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setEmbeddedLabId(null)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200"
              >
                Închide previzualizarea
              </button>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-[#1E436B] bg-slate-900 aspect-video">
            <iframe
              src={embeddedLab.url}
              title={embeddedLab.title}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </section>
      )}

      {/* Lista tematică de activități de laborator */}
      <div className="no-print grid md:grid-cols-2 gap-6">
        {filtered.map((res) => {
          const guide = LAB_GUIDES[res.id];
          const mod = guide ? CURRICULAR_MODULES.find((m) => m.id === guide.moduleId) : undefined;
          const linkedLesson = guide ? LESSONS.find((l) => l.id === guide.lessonId) : undefined;
          const isWorksheetSelected = activeWorksheetId === res.id;

          return (
            <article
              key={res.id}
              className={`rounded-xl bg-white dark:bg-[#0F2744] border p-6 flex flex-col justify-between transition-colors ${
                isWorksheetSelected
                  ? 'border-[#087E88] dark:border-[#4CE5CE]'
                  : 'border-slate-200 dark:border-[#1E436B]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                    {res.theme}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Clasele {res.recommendedGrades.join(', ')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{res.language}</span>
                </div>

                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE] shrink-0" />
                  <span>{res.title}</span>
                </h3>

                {mod && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Modul asociat: <strong className="text-slate-700 dark:text-slate-200">{mod.title}</strong>
                  </p>
                )}

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Obiectiv didactic: </strong>
                  {res.objective}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Instrucțiuni de explorare: </strong>
                  {res.usageDescription}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E436B] space-y-3">
                {linkedLesson && (
                  <Link
                    to={`/lectie/${linkedLesson.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Lecția teoretică: {linkedLesson.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveWorksheetId(res.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      isWorksheetSelected
                        ? 'bg-[#7357C8] text-white'
                        : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#12365A]'
                    }`}
                  >
                    {isWorksheetSelected ? 'Fișă de lucru activă' : 'Deschide fișa de lucru'}
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {res.allowEmbed && (
                      <button
                        type="button"
                        onClick={() => setEmbeddedLabId(res.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Rulează aici
                      </button>
                    )}
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-[#1a4978] transition-colors"
                    >
                      Filă nouă <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fișa de lucru structurată și imprimabilă pentru activitatea selectată */}
      {worksheetGuide && (
        <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-[#1E436B]">
            <div className="space-y-1.5">
              <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                Fișă de lucru experimentală · {worksheetGuide.gradeLabel} · Tema: {worksheetLab.theme}
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                {worksheetLab.title}
              </h2>
              {worksheetModule && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Modul: {worksheetModule.title} · Furnizor: {worksheetLab.provider}
                </p>
              )}
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              {worksheetLesson && (
                <Link
                  to={`/lectie/${worksheetLesson.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B]"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#087E88] dark:text-[#4CE5CE]" />
                  Lecția teoretică
                </Link>
              )}
              <button
                type="button"
                onClick={() => handlePrintWorksheet(worksheetLab.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
              >
                <Printer className="w-4 h-4" />
                Imprimă fișa de lucru
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#087E88] dark:text-[#4CE5CE]">
                  1. Obiectiv didactic și teorie necesară
                </h3>
                <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
                  {worksheetLab.objective}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {worksheetGuide.prerequisiteTheory}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#087E88] dark:text-[#4CE5CE]">
                  2. Sarcini de observare în simulare
                </h3>
                <ul className="space-y-2">
                  {worksheetGuide.observationTasks.map((task, idx) => {
                    const key = `${worksheetLab.id}-task-${idx}`;
                    const done = !!checkedTasks[key];
                    return (
                      <li key={key}>
                        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={done}
                            onChange={() => toggleTask(key)}
                            className="mt-0.5 rounded border-slate-300 text-[#087E88] focus:ring-[#087E88]"
                          />
                          <span className={done ? 'line-through text-slate-400 dark:text-slate-500' : ''}>
                            {task}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7357C8] dark:text-[#4CE5CE]">
                  3. Întrebări de interpretare a rezultatelor
                </h3>
                <div className="space-y-3">
                  {worksheetGuide.interpretationQuestions.map((item, idx) => {
                    const key = `${worksheetLab.id}-q-${idx}`;
                    const revealed = !!revealedAnswers[key];
                    return (
                      <div
                        key={key}
                        className="rounded-lg bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-3.5 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white flex items-start gap-2">
                            <HelpCircle className="w-4 h-4 text-[#7357C8] dark:text-[#4CE5CE] shrink-0 mt-0.5" />
                            <span>{item.question}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAnswer(key)}
                          className="no-print inline-flex items-center gap-1 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                        >
                          {revealed ? (
                            <>
                              Ascunde explicația <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              Verifică răspunsul așteptat <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                        {revealed && (
                          <div className="pt-2 border-t border-slate-100 dark:border-[#1E436B] text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                            <strong>Răspuns științific: </strong>
                            {item.expectedAnswer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 p-4 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  4. Concluzii științifice de reținut pentru BAC
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                  {worksheetGuide.conclusions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

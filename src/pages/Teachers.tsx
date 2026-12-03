import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FolderInput,
  FolderOpen,
  Lightbulb,
  Printer,
  Upload,
} from 'lucide-react';
import { MIGRATION_INVENTORY } from '../data/resources';
import { MIGRATION_TARGETS } from '../data/grades';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { EDUCATIONAL_GAMES } from '../data/games';

const ERRE_TEMPLATES = [
  {
    grade: 'Clasa a X-a',
    topic: 'Clasele principale de compuși anorganici și seriile genetice',
    evocare: 'Brainstorming vizual pe baza etichetelor de produse casnice (acid citric, bicarbonat de sodiu, var nestins) și simularea PhET „Scara pH”.',
    realizare: 'Analiza schemei seriilor genetice ale metalelor și nemetalelor din secțiunea 8 a lecției și echilibrarea ecuațiilor în perechi.',
    reflectie: 'Completarea tabelului comparativ al indicatorilor acido-bazici și jocul rapid „Identifică clasa compusului”.',
    extindere: 'Fișă diferențiată: calcul stoechiometric cu puritate (Profil Real) / eseu scurt despre neutralizarea solurilor acide (Profil Umanist).',
  },
  {
    grade: 'Clasa a XI-a',
    topic: 'Hidrocarburi nesaturate (alchene, alchine) și regula lui Markovnikov',
    evocare: 'Experiment demonstrativ virtual / observație privind decolorarea apei de brom de către etenă comparativ cu etanul.',
    realizare: 'Modelare 3D în MolView (hibridizarea sp² vs. sp³) și deducerea mecanismului adiției HX la propenă.',
    reflectie: 'Item de asociere și ordonare din evaluarea sumativă a modulului; analiza reacției Kucerov.',
    extindere: 'Proiect STEAM: „Polietilena și reciclarea polimerilor în comunitatea locală”.',
  },
  {
    grade: 'Clasa a XII-a',
    topic: 'Glucide, aminoacizi și reacții de recunoaștere a biomoleculelor',
    evocare: 'Întrebare-problemă: De ce pâinea capătă gust dulce la mestecare prelungită și cum identificăm amidonul în laborator?',
    realizare: 'Studiul reacțiilor de culoare (iod cu amidon, biuret și xantoproteică) și compararea structurii amfionice a aminoacizilor.',
    reflectie: 'Exersare prin jocul „Reacții de recunoaștere” și rezolvarea unui item de Nivel III cu randament.',
    extindere: 'Analiza comparativă a valorii energetice și a etichetelor nutriționale pentru produse alimentare.',
  },
];

const SPEC_MATRIX = [
  {
    level: 'Nivel I – Cunoaștere și înțelegere',
    weight: '30–35%',
    verbs: 'A defini, a identifica, a recunoaște, a numi, a clasifica',
    items: 'Alegere multiplă, adevărat/fals, completare de simboluri și formule chimice',
  },
  {
    level: 'Nivel II – Aplicare',
    weight: '40–45%',
    verbs: 'A calcula, a echilibra, a asocia, a transforma, a reprezenta',
    items: 'Ecuații chimice, asocieri structură–proprietate, calcule cu masă molară și concentrație',
  },
  {
    level: 'Nivel III – Integrare și analiză',
    weight: '20–25%',
    verbs: 'A argumenta, a corela, a proiecta, a deduce formula, a evalua',
    items: 'Probleme cu exces/randament, ordonări logice și scheme genetice de transformări',
  },
];

const STEAM_ACTIVITIES = [
  {
    title: 'STEAM 1: Calitatea apei potabile și duritatea apei (Clasa a X-a)',
    disciplines: 'Chimie · Biologie · Matematică · Educație ecologică',
    task: 'Calculul concentrației ionilor Ca²⁺ și Mg²⁺, interpretarea impactului asupra organismului și propunerea metodelor de dedurizare.',
  },
  {
    title: 'STEAM 2: Amprenta de carbon și combustibilii alternativi (Clasa a XI-a)',
    disciplines: 'Chimie organică · Fizică · Geografie',
    task: 'Compararea puterii calorice și a emisiei de CO₂ la arderea metanului, propanului și bioetanolului.',
  },
  {
    title: 'STEAM 3: Biopolimeri biodegradabili vs. mase plastice clasice (Clasa a XII-a)',
    disciplines: 'Chimie · Tehnologii · Ecologie',
    task: 'Analiza ciclului de viață al ambalajelor din polietilenă și amidon modificat în condițiile Republicii Moldova.',
  },
];

export const TeachersPage: React.FC = () => {
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files).map((f) => f.name) : [];
    setSelectedFiles(files);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Ghid metodic · Proiecte ERRE · Inventarul migrării din site-ul original
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Resurse pentru profesori și coordonarea conținutului
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Repere didactice pentru utilizarea platformei LabBAC CHIMIE la clasă (profil real și umanist), modele de proiectare ERRE, matrice de specificații și evidența transparentă a migrării din{' '}
              <a
                href={MIGRATION_TARGETS.originalSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#087E88] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
              >
                Ghid BAC Chimie <ExternalLink className="w-3.5 h-3.5" />
              </a>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            Imprimă / Salvează PDF
          </button>
        </div>
      </section>

      {/* Proiecte didactice model ERRE */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Modele de proiectare didactică ERRE (Evocare – Realizarea sensului – Reflecție – Extindere)
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {ERRE_TEMPLATES.map((tpl) => (
            <article
              key={tpl.grade}
              className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-5 space-y-3"
            >
              <div className="text-xs font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                {tpl.grade}
              </div>
              <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                {tpl.topic}
              </h3>
              <dl className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">1. Evocare:</dt>
                  <dd>{tpl.evocare}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">2. Realizarea sensului:</dt>
                  <dd>{tpl.realizare}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">3. Reflecție:</dt>
                  <dd>{tpl.reflectie}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">4. Extindere:</dt>
                  <dd>{tpl.extindere}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Matrice de specificații & STEAM */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Matricea de specificații pentru evaluările sumative
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1E436B] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3">Nivel cognitiv</th>
                  <th className="py-2 pr-3">Pondere</th>
                  <th className="py-2 pr-3">Verbe operaționale</th>
                  <th className="py-2">Tipuri de itemi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
                {SPEC_MATRIX.map((row) => (
                  <tr key={row.level}>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                      {row.level}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[#087E88] dark:text-[#4CE5CE] whitespace-nowrap">
                      {row.weight}
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{row.verbs}</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">{row.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Activități interdisciplinare STEAM
            </h2>
          </div>
          <div className="space-y-3">
            {STEAM_ACTIVITIES.map((act) => (
              <div
                key={act.title}
                className="rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-3.5 space-y-1"
              >
                <div className="text-xs font-mono text-[#087E88] dark:text-[#4CE5CE]">
                  {act.disciplines}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {act.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {act.task}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inventar transparent al migrării */}
      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              Inventarul transparent al materialelor din site-ul original
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Deoarece subpaginile interne ale Google Sites și fișierele Google Drive asociate nu sunt accesibile public prin indexare automată, materialele neextrase sunt marcate explicit pentru import ulterior, fără a inventa conținut.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] px-4 py-2.5 rounded-lg">
            Lecții active: <strong>{LESSONS.length}</strong> · Evaluări sumative: <strong>{ASSESSMENTS.length}</strong> · Jocuri: <strong>{EDUCATIONAL_GAMES.length}</strong>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1E436B] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4">Categorie</th>
                <th className="py-2.5 pr-4">Clasa</th>
                <th className="py-2.5 pr-4">Descriere conținut</th>
                <th className="py-2.5 pr-4">Stare</th>
                <th className="py-2.5">Notă metodică</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
              {MIGRATION_INVENTORY.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    Cl. {item.grade}
                  </td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-slate-200">
                    {item.title}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    {item.status === 'Integrat' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <FileCheck2 className="w-4 h-4" /> Integrat
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                        <FolderInput className="w-4 h-4" /> Pentru import ulterior
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-xs text-slate-500 dark:text-slate-400">
                    {item.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                Import direct de documente, prezentări, fișe și videoclipuri (Google Sites / Drive)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Puteți asocia imediat documentele Google Docs, prezentările Google Slides, fișierele PDF/DOCX/PPTX și linkurile video din arhiva autorului direct cu lecțiile active prin Biblioteca multimedia.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <Link
                to="/biblioteca-multimedia"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
              >
                <FolderOpen className="w-4 h-4" />
                Deschide Biblioteca multimedia
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#12365A] hover:bg-[#087E88] text-white cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                Verifică fișiere locale
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.pptx,.html,.json,.txt"
                  onChange={handleFilesSelected}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {selectedFiles.length > 0 && (
            <div className="pt-2 border-t border-slate-200 dark:border-[#1E436B] text-xs text-slate-700 dark:text-slate-200">
              <strong>Fișiere pregătite pentru import ({selectedFiles.length}):</strong>{' '}
              {selectedFiles.join(', ')}
            </div>
          )}

          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Exportul HTML/PDF sau documentele Google Docs ale lecțiilor originale din contul autorului (Arabadji Mariana).</li>
            <li>Seturile de evaluări tematice și baremele de corectare în format DOCX, PDF sau Google Forms exportat.</li>
            <li>Fișele de sinteză grafică și materialele experimentale create pentru clasele a X-a – a XII-a.</li>
          </ul>
        </div>
      </section>

      {/* Recomandări metodice */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            Diferențierea curriculară: Profil Real vs. Profil Umanist
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>Profil Real:</strong> Accent pe configurațiile electronice cu orbitali <em>d</em>, calculele de echilibru chimic, egalarea reacțiilor redox complexe, izomeria geometrică/optică și problemele cu exces și randament.
            </li>
            <li>
              <strong>Profil Umanist:</strong> Accent pe înțelegerea fenomenelor chimice fundamentale, clasele de compuși, proprietățile biomoleculelor, polimerilor și aplicațiile chimiei în sănătate și protecția mediului.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            Integrarea la oră (Modelul celor 6 etape)
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>Folosiți Laboratorul Digital (PhET / MolView) în etapa de evocare și descoperire a conceptului.</li>
            <li>Proiectați ecuațiile echilibrate și tabelele comparative din structura standard de 20 de secțiuni a fiecărei lecții.</li>
            <li>Aplicați unul dintre cele 14 jocuri educaționale integrate pentru fixarea rapidă în ultimele 10 minute ale lecției.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, FileCheck2, GraduationCap, Video } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/resources';
import { ResourceCard } from '../components/ResourceCard';
import { Grade } from '../types';

interface VerifiedTextbookItem {
  id: string;
  grade: Grade;
  title: string;
  profile: string;
  institution: string;
  curriculumCoverage: string;
  portalUrl: string;
  portalLabel: string;
  videoUrl: string;
  gradeRoute: string;
  verificationNote: string;
}

const VERIFIED_TEXTBOOK_CARDS: VerifiedTextbookItem[] = [
  {
    id: 'tb-10-real-uman',
    grade: 10,
    title: 'Manual digital de Chimie — Clasa a X-a',
    profile: 'Profil Real și Profil Umanist',
    institution: 'Ministerul Educației și Cercetării al Republicii Moldova · EduResurse',
    curriculumCoverage:
      'Structura atomului, Sistemul Periodic, Legătura chimică, Calcule stoechiometrice și soluții, Viteza de reacție, Echilibrul chimic, Reacții redox, Clasele de compuși anorganici, Nemetale și Metale.',
    portalUrl: 'https://eduresurse.gov.md/',
    portalLabel: 'Accesează pe EduResurse (PDF oficial)',
    videoUrl: 'https://educatieonline.md/',
    gradeRoute: '/clasa-10',
    verificationNote: 'Aprobat de MEC · Disponibil gratuit în biblioteca digitală națională',
  },
  {
    id: 'tb-11-real-uman',
    grade: 11,
    title: 'Manual digital de Chimie — Clasa a XI-a',
    profile: 'Profil Real și Profil Umanist',
    institution: 'Ministerul Educației și Cercetării al Republicii Moldova · EduResurse',
    curriculumCoverage:
      'Teoria structurii compușilor organici, Izomerie și nomenclatură IUPAC, Alcani, Alchene, Alcadiene, Alchine, Arene, Alcooli, Fenoli, Aldehide, Cetone, Acizi carboxilici și Esteri.',
    portalUrl: 'https://eduresurse.gov.md/',
    portalLabel: 'Accesează pe EduResurse (PDF oficial)',
    videoUrl: 'https://educatieonline.md/',
    gradeRoute: '/clasa-11',
    verificationNote: 'Aprobat de MEC · Ediții pentru profil real și profil umanist',
  },
  {
    id: 'tb-12-real-uman',
    grade: 12,
    title: 'Manual digital de Chimie — Clasa a XII-a',
    profile: 'Profil Real și Profil Umanist',
    institution: 'Ministerul Educației și Cercetării al Republicii Moldova · EduResurse',
    curriculumCoverage:
      'Lipide și săpunuri, Glucide, Aminoacizi și proteine, Amine, Compuși macromoleculari și fibre textile, Chimia în sănătate, industrie și protecția mediului, Recapitulare BAC.',
    portalUrl: 'https://eduresurse.gov.md/',
    portalLabel: 'Accesează pe EduResurse (PDF oficial)',
    videoUrl: 'https://educatieonline.md/',
    gradeRoute: '/clasa-12',
    verificationNote: 'Aprobat de MEC · Aliniat programei de examen ANCE',
  },
];

export const TextbooksPage: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState<Grade | 'all'>('all');

  const bookResources = OFFICIAL_RESOURCES.filter(
    (r) =>
      r.category === 'Manuale digitale' ||
      r.category === 'Lecții video oficiale' ||
      r.category === 'Curriculum și ANCE'
  );

  const visibleTextbooks =
    selectedGrade === 'all'
      ? VERIFIED_TEXTBOOK_CARDS
      : VERIFIED_TEXTBOOK_CARDS.filter((tb) => tb.grade === selectedGrade);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Manuale aprobate MEC · EduResurse · Educație Online · ANCE
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Manuale digitale, lecții video oficiale și programe BAC (Clasele X–XII)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Accesați gratuit manualele școlare aprobate de Ministerul Educației și Cercetării al Republicii Moldova prin platforma{' '}
          <a
            href="https://eduresurse.gov.md/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#087E88] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
          >
            EduResurse <ExternalLink className="w-3.5 h-3.5" />
          </a>
          , lecțiile video de pe{' '}
          <a
            href="https://educatieonline.md/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#087E88] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
          >
            Educație Online <ExternalLink className="w-3.5 h-3.5" />
          </a>{' '}
          și testele oficiale de pe portalul{' '}
          <a
            href="https://ance.gov.md/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#7357C8] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
          >
            ANCE <ExternalLink className="w-3.5 h-3.5" />
          </a>
          .
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { label: 'Toate clasele (X–XII)', val: 'all' as const },
            { label: 'Clasa a X-a', val: 10 as const },
            { label: 'Clasa a XI-a', val: 11 as const },
            { label: 'Clasa a XII-a', val: 12 as const },
          ].map((tab) => (
            <button
              key={String(tab.val)}
              type="button"
              onClick={() => setSelectedGrade(tab.val)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedGrade === tab.val
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#12365A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Carduri individuale pe clase pentru manuale digitale */}
      <section className="grid md:grid-cols-3 gap-6">
        {visibleTextbooks.map((tb) => (
          <article
            key={tb.id}
            className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Clasa a {tb.grade}-a
                </span>
                <span>{tb.profile}</span>
              </div>

              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white leading-snug">
                {tb.title}
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tb.institution}
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Capitole corelate cu platforma: </strong>
                {tb.curriculumCoverage}
              </p>

              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                {tb.verificationNote}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-[#1E436B] space-y-2.5">
              <a
                href={tb.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {tb.portalLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={tb.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-[#1a4978] transition-colors"
                >
                  <Video className="w-3.5 h-3.5 text-[#7357C8] dark:text-[#4CE5CE]" />
                  Video oficial
                </a>
                <Link
                  to={tb.gradeRoute}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#081B32] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88]"
                >
                  Lecții LabBAC <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Portaluri oficiale MEC, EduResurse, Educatie Online si ANCE */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Portaluri oficiale verificate (MEC, EduResurse, Educație Online, ANCE)
            </h2>
          </div>
          <Link
            to="/resurse-ance"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7357C8] dark:text-[#4CE5CE] hover:underline"
          >
            Detalii programe și bareme ANCE <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {bookResources.map((res) => (
            <ResourceCard key={res.id} resource={res} />
          ))}
        </div>
      </section>
    </div>
  );
};

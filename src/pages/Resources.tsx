import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/resources';
import { ResourceCard } from '../components/ResourceCard';

export const ResourcesPage: React.FC = () => {
  const anceRes = OFFICIAL_RESOURCES.filter((r) => r.category === 'Curriculum și ANCE');
  const booksAndVideo = OFFICIAL_RESOURCES.filter(
    (r) => r.category === 'Manuale digitale' || r.category === 'Lecții video oficiale'
  );
  const platforms = OFFICIAL_RESOURCES.filter(
    (r) => r.category === 'Platforme educaționale și jocuri' || r.category === 'Jocuri externe (RO)'
  );

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Documente normative, cursuri video și platforme educaționale verificate
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Manuale, cursuri video și resurse oficiale (MEC, ANCE & RED)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Acces direct către portalurile oficiale ale Ministerului Educației și Cercetării (MEC), Agenției Naționale pentru Curriculum și Evaluare (ANCE), manualele digitale EduResurse, lecțiile video Studii.md și Educație Online, precum și platforme educaționale interactive verificate pentru studiul chimiei.
        </p>

        <div className="rounded-xl bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 border border-[#087E88]/30 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
              Resurse oficiale pentru examenul de Bacalaureat (ANCE)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              Platforma nu include o secțiune separată de simulare BAC; toate programele de examen, testele oficiale și baremele de corectare sunt accesibile direct prin portalul ANCE.
            </p>
          </div>
          <a
            href="https://ance.gov.md/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
          >
            Portalul oficial ANCE
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Curriculum, programe de examen și arhiva autorului
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {anceRes.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Manuale școlare digitale și lecții video pentru Bacalaureat
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {booksAndVideo.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Platforme educaționale, simulări și jocuri interactive (RO / Internațional)
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {platforms.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      </section>
    </div>
  );
};

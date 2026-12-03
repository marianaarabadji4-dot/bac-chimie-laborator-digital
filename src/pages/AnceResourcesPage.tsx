import React from 'react';
import { ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/resources';
import { ResourceCard } from '../components/ResourceCard';

const BAC_STRUCTURE = [
  {
    profile: 'Profil Real',
    details: 'Timp de lucru: 180 minute. Include itemi de structură atomică, calcule stoechiometrice cu puritate și randament, echilibru chimic, reacții redox, transformări organice și sinteza biomoleculelor.',
  },
  {
    profile: 'Profil Umanist',
    details: 'Timp de lucru: 180 minute. Accent pe recunoașterea claselor de compuși, proprietăți fundamentale, ecuații reprezentative, aplicații cotidiene ale chimiei și calcule de bază.',
  },
];

export const AnceResourcesPage: React.FC = () => {
  const anceResources = OFFICIAL_RESOURCES.filter(
    (r) => r.category === 'Curriculum și ANCE'
  );

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Documente oficiale de examen · Republica Moldova
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Resurse oficiale BAC – ANCE și Ministerul Educației și Cercetării
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Toate programele oficiale de examen, testele de Bacalaureat din sesiunile anterioare (sesiunea de bază, suplimentară și pretestări) și baremele oficiale de corectare la disciplina Chimie sunt publicate de Agenția Națională pentru Curriculum și Evaluare (ANCE).
        </p>

        <div className="rounded-xl bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 border border-[#087E88]/30 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <h2 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
              Teste BAC și curriculum dedicate disciplinei Chimie
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              Platforma LabBAC CHIMIE nu înlocuiește testele oficiale și nu creează simulări artificiale de BAC; consultați arhiva oficială direct pe portalul guvernamental ANCE.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://ance.gov.md/content/disciplina-la-solicitare-sesiunea-de-baz%C4%83-bac-2026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap"
            >
              Teste și bareme Chimie 2026
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://www.mec.gov.md/sites/default/files/chimie_liceu_ro.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#087E88] transition-colors whitespace-nowrap"
            >
              Curriculum Chimie – liceu
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        {BAC_STRUCTURE.map((item) => (
          <div
            key={item.profile}
            className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-2"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7357C8] dark:text-[#4CE5CE]">
              <FileText className="w-4 h-4" />
              <span>Repere de examen</span>
            </div>
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              {item.profile}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.details}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
          Portaluri normative și arhiva originală
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {anceResources.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      </section>
    </div>
  );
};

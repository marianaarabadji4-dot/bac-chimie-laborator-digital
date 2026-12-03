import React from 'react';
import { BookMarked, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/resources';
import { MIGRATION_TARGETS } from '../data/grades';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
          Etică academică · Protecția datelor · Surse verificate
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
          Bibliografie, siguranță digitală și drepturi de autor
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
          LabBAC CHIMIE este construit cu respectarea strictă a confidențialității elevilor, a siguranței experimentale și a legislației privind drepturile de autor în mediul educațional.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Siguranța digitală și confidențialitatea (GDPR)
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>Platforma nu solicită înregistrare, parolă, adresă de e-mail sau date cu caracter personal ale elevilor.</li>
            <li>Progresul de învățare (lecții parcurse, scoruri la evaluări și jocuri, lecții salvate) este stocat exclusiv local în browserul utilizatorului (<code>localStorage</code>).</li>
            <li>Elevul poate șterge integral datele locale oricând din pagina „Progresul meu”.</li>
            <li>Toate simulările externe (PhET, MolView, Ptable, ChemCollective) sunt deschise prin conexiuni HTTPS sigure, fără manipulare fizică de substanțe periculoase.</li>
          </ul>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Drepturi de autor și atribuire
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>Autor:</strong> Arabadji Mariana, profesor de biologie și chimie, IPLT „Luceafărul”, orașul Vulcănești, Republica Moldova (2026).
            </li>
            <li>
              <strong>Baza originală:</strong> Site-ul educațional{' '}
              <a
                href={MIGRATION_TARGETS.originalSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#087E88] dark:text-[#4CE5CE] underline inline-flex items-center gap-1"
              >
                Ghid BAC Chimie <ExternalLink className="w-3 h-3" />
              </a>
              . Materialele neaccesibile automat din Google Sites sunt marcate transparent pentru import ulterior cu acordul autorului.
            </li>
            <li>
              <strong>Utilizare educațională:</strong> Conținuturile platformei sunt destinate exclusiv studiului individual și activităților didactice non-comerciale.
            </li>
          </ul>
        </div>
      </section>

      <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            Bibliografie și surse oficiale verificate
          </h2>
        </div>
        <ul className="divide-y divide-slate-100 dark:divide-[#1E436B] text-sm">
          {OFFICIAL_RESOURCES.map((res) => (
            <li key={res.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{res.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {res.institution} · Verificat: {res.verifiedAt}
                </div>
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline whitespace-nowrap"
              >
                Accesează sursa <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

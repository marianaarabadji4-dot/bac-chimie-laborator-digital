import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FlaskConical } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { OFFICIAL_RESOURCES, VIRTUAL_LAB_RESOURCES } from '../data/resources';
import { EDUCATIONAL_GAMES } from '../data/games';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const activeLessonsCount = LESSONS.length;
  const activeAssessmentsCount = ASSESSMENTS.length;
  const verifiedResourcesCount = OFFICIAL_RESOURCES.length + VIRTUAL_LAB_RESOURCES.length;

  return (
    <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B]">
      <div className="grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#087E88] dark:text-[#4CE5CE]">
              Învață. Explorează. Aplică. Reușește. · IPLT „Luceafărul”, Vulcănești
            </p>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-extrabold text-slate-900 dark:text-white leading-[1.15] text-balance">
              LabBAC CHIMIE – Laboratorul digital al cunoașterii
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Platformă educațională interactivă pentru învățarea chimiei și pregătirea sistematică pentru examenul de Bacalaureat.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/clasa-10"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Începe să înveți
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/biblioteca-multimedia"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] dark:hover:border-[#4CE5CE] transition-colors whitespace-nowrap shrink-0"
              >
                <FlaskConical className="w-4 h-4 text-[#7357C8] dark:text-[#4CE5CE]" aria-hidden="true" />
                Biblioteca multimedia
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-[#1E436B]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {activeLessonsCount}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Lecții interactive complete (Clasele X–XII)
                </div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {activeAssessmentsCount}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Evaluări sumative + {activeLessonsCount} teste pe lecție
                </div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#087E88] dark:text-[#4CE5CE]">
                  {EDUCATIONAL_GAMES.length}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Jocuri educaționale integrate
                </div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold font-mono tabular-nums text-[#7357C8] dark:text-[#4CE5CE]">
                  {verifiedResourcesCount}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Resurse verificate ANCE & Lab
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#081B32] overflow-hidden">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_molecular_lab_1796221926438.jpg"
              alt="Structuri moleculare digitale și rețele hexagonale în laboratorul LabBAC CHIMIE"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full molecular-grid-bg flex items-center justify-center p-8 text-center">
              <div className="text-[#4CE5CE] font-display font-bold text-lg">
                LabBAC CHIMIE · Structuri moleculare interactive
              </div>
            </div>
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#081B32]/85 via-[#081B32]/20 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-5 right-5 text-xs text-slate-200 flex items-center justify-between gap-2">
            <span>Autor: Arabadji Mariana · Profesor de biologie și chimie</span>
            <span className="font-mono text-[#4CE5CE]">2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Atom,
  BookOpenCheck,
  Compass,
  FlaskConical,
  FolderOpen,
  Gamepad2,
  GraduationCap,
  Layers,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { GRADES_INFO } from '../data/grades';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';
import { useProgress } from '../hooks/useProgress';

const ADVANTAGES = [
  {
    title: 'Învățare personalizată',
    description: 'Parcurs structurat pe clasele X–XII și diferențiat pe profil real și umanist, cu urmărirea progresului individual.',
    icon: Target,
  },
  {
    title: 'Acces gratuit la conținutul educațional',
    description: 'Materiale deschise, fără restricții sau abonamente, dedicate pregătirii tuturor elevilor din Republica Moldova.',
    icon: GraduationCap,
  },
  {
    title: 'Evaluare cu feedback',
    description: 'Itemi pe trei niveluri cognitive cu verificare automată, toleranță numerică, normalizarea formulelor și explicații imediate.',
    icon: BookOpenCheck,
  },
  {
    title: 'Studiu independent',
    description: 'Lecții în 20 de secțiuni logice, fișe de sinteză, dicționar chimic și flashcard-uri interactive pentru autoverificare.',
    icon: Compass,
  },
  {
    title: 'Resurse interactive',
    description: 'Tabel periodic complet cu 118 elemente, 14 jocuri educaționale integrate și simulări virtuale PhET, MolView și Ptable.',
    icon: Gamepad2,
  },
  {
    title: 'Aplicarea practică a cunoștințelor',
    description: 'Corelarea reacțiilor chimice cu viața cotidiană, sănătatea, industria și protecția mediului înconjurător.',
    icon: FlaskConical,
  },
];

const OBJECTIVES = [
  'Sistematizarea logică a conținuturilor de chimie generală, anorganică și organică pentru clasele a X-a – a XII-a.',
  'Formarea competențelor de calcul stoechiometric, scriere și echilibrare a ecuațiilor chimice și interpretare a datelor experimentale.',
  'Pregătirea diferențiată (Profil Real și Profil Umanist) pe cele trei niveluri cognitive ale testelor de Bacalaureat ANCE.',
  'Integrarea modelării moleculare, simulărilor virtuale și gamificării didactice într-un mediu digital sigur și accesibil.',
];

const LEARNING_PATH = [
  { step: '01', label: 'Descoperă', detail: 'Explorează fenomenul și obiectivele temei' },
  { step: '02', label: 'Înțelege', detail: 'Studiază teoria, schemele și ecuațiile echilibrate' },
  { step: '03', label: 'Aplică', detail: 'Rezolvă exerciții ghidate și simulări virtuale' },
  { step: '04', label: 'Exersează', detail: 'Consolidează prin jocuri și fișe de sinteză' },
  { step: '05', label: 'Evaluează', detail: 'Susține teste sumative pe 3 niveluri cognitive' },
  { step: '06', label: 'Progresează', detail: 'Monitorizează evoluția spre examenul de Bacalaureat' },
];

export const Home: React.FC = () => {
  const { lessonProgress } = useProgress();
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-12">
      <Hero />

      {/* Ghid rapid de orientare: Pentru Elevi vs. Pentru Profesor */}
      <section aria-label="Orientare rapidă" className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#087E88] dark:text-[#4CE5CE]">
              <GraduationCap className="w-4 h-4" />
              Pentru Elevi · Parcurs de învățare
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Clasele X–XII</span>
          </div>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Cum te pregătești eficient pentru BAC?
          </h2>
          <ol className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-decimal pl-5">
            <li>Alegi <strong>clasa și modulul</strong> dorit pentru a accesa teoria, formulele și fișele PDF.</li>
            <li>Urmărești lecțiile video (<strong>Studii.md</strong> / <strong>Educație Online</strong>) și simulările <strong>PhET / MolView</strong>.</li>
            <li>Consolidezi prin <strong>exerciții rezolvate</strong>, cele <strong>14 jocuri</strong> și <strong>evaluări sumative</strong>.</li>
          </ol>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to="/clasa-10"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
            >
              Clasa a X-a
            </Link>
            <Link
              to="/clasa-11"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
            >
              Clasa a XI-a
            </Link>
            <Link
              to="/clasa-12"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
            >
              Clasa a XII-a
            </Link>
            <Link
              to="/evaluari"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors"
            >
              Evaluări BAC
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#7357C8] dark:text-[#4CE5CE]">
              <Users className="w-4 h-4" />
              Pentru Profesor · Administrare &amp; Predare
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Arabadji Mariana</span>
          </div>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Gestionarea materialelor și proiectarea lecțiilor
          </h2>
          <ol className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-decimal pl-5">
            <li>În <strong>Biblioteca multimedia</strong> consultați PDF-urile integrate și adăugați fișiere sau linkuri noi.</li>
            <li>În <strong>Panoul profesorului</strong> găsiți modelele <strong>ERRE</strong>, matricea de specificații și starea importului.</li>
            <li>În <strong>Platforme &amp; Cursuri video</strong> accesați toate portalurile verificate (ANCE, FiziChim, Studii.md).</li>
          </ol>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to="/biblioteca-multimedia"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7357C8] hover:bg-[#5f44b3] text-white transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Biblioteca multimedia
            </Link>
            <Link
              to="/profesori"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors"
            >
              Panoul profesorului
            </Link>
            <Link
              to="/resurse"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors"
            >
              Platforme &amp; Video
            </Link>
          </div>
        </div>
      </section>

      {/* Scopul și obiectivele platformei */}
      <section
        aria-labelledby="purpose-heading"
        className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
            Misiune pedagogică · Forum Educațional 2026
          </div>
          <h2 id="purpose-heading" className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Scopul și obiectivele platformei
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>LabBAC CHIMIE</strong> își propune să transforme pregătirea pentru examenul național de Bacalaureat într-un proces activ, clar și personalizat, oferind elevilor și profesorilor din Republica Moldova un laborator digital complet al cunoașterii.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
            <Link
              to="/impact-educational"
              className="text-[#087E88] dark:text-[#4CE5CE] hover:underline inline-flex items-center gap-1"
            >
              Impactul educațional <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/resurse-ance"
              className="text-[#7357C8] dark:text-[#4CE5CE] hover:underline inline-flex items-center gap-1"
            >
              Resurse oficiale BAC – ANCE <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
          {OBJECTIVES.map((obj, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 flex gap-3"
            >
              <span className="font-mono text-xs font-bold text-[#087E88] dark:text-[#4CE5CE] shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {obj}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trei carduri mari pentru clasele X, XI și XII */}
      <section aria-labelledby="grade-cards-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="grade-cards-heading" className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Programe de studiu pe clase (X–XII)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Conținut structurat progresiv conform Curriculumului Național la Chimie din Republica Moldova.
            </p>
          </div>
          <Link
            to="/fise-sinteza"
            className="text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            Vezi fișele de sinteză
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {GRADES_INFO.map((g, index) => {
            const gradeLessons = LESSONS.filter((l) => l.grade === g.grade);
            const completedCount = gradeLessons.filter((l) => lessonProgress[l.id]?.completed).length;
            const gradeAssessments = ASSESSMENTS.filter((a) => a.grade === g.grade);

            return (
              <motion.article
                key={g.grade}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className="group rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] overflow-hidden flex flex-col justify-between hover:border-[#087E88] dark:hover:border-[#4CE5CE] transition-colors"
              >
                <div>
                  <div className="h-44 bg-[#081B32] relative overflow-hidden">
                    {!imgErrors[g.grade] ? (
                      <img
                        src={g.image}
                        alt={`${g.label} — ${g.domainTitle}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((prev) => ({ ...prev, [g.grade]: true }))}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full molecular-grid-bg flex items-center justify-center">
                        <Atom className="w-12 h-12 text-[#4CE5CE]" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081B32]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                      <span className="font-mono font-bold text-[#4CE5CE]">{g.label}</span>
                      <span className="tabular-nums">{gradeLessons.length} lecții · {gradeAssessments.length} evaluări</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                      {g.domainTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {g.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-[#1E436B] flex items-center justify-between gap-3">
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    Finalizate: {completedCount} / {gradeLessons.length}
                  </span>
                  <Link
                    to={g.route}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline whitespace-nowrap"
                  >
                    Accesează clasa
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* De ce LabBAC CHIMIE? */}
      <section aria-labelledby="why-heading" className="space-y-6">
        <div>
          <h2 id="why-heading" className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
            De ce LabBAC CHIMIE?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Un mediu educațional proiectat riguros pentru claritate științifică, accesibilitate și performanță la examen.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANTAGES.map((adv) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 flex items-center justify-center text-[#087E88] dark:text-[#4CE5CE]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-display font-bold text-slate-900 dark:text-white">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Traseul tău de învățare */}
      <section
        aria-labelledby="path-heading"
        className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-6"
      >
        <div>
          <h2 id="path-heading" className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Traseul tău de învățare
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Descoperă → Înțelege → Aplică → Exersează → Evaluează → Progresează
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {LEARNING_PATH.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 flex flex-col justify-between"
            >
              <span className="text-xs font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                {item.step}
              </span>
              <div className="mt-2">
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prezentarea autorului */}
      <section
        aria-labelledby="author-heading"
        className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#12365A] text-[#4CE5CE] font-display font-extrabold text-lg flex items-center justify-center shrink-0">
            AM
          </div>
          <div className="space-y-1">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Autor și coordonator pedagogic · 2026
            </div>
            <h2 id="author-heading" className="text-xl font-display font-bold text-slate-900 dark:text-white">
              Arabadji Mariana — Profesor de biologie și chimie
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Instituția Publică Liceul Teoretic „Luceafărul”, orașul Vulcănești, Republica Moldova. Platformă dezvoltată pe baza proiectului educațional original „Ghid BAC Chimie”.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/despre"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap"
          >
            Despre proiect și autor
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/profesori"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors whitespace-nowrap"
          >
            Resurse pentru profesori
          </Link>
        </div>
      </section>

      {/* Acces rapid la instrumente interactive */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/tabel-periodic"
          className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] p-5 flex items-center gap-4 transition-colors"
        >
          <Atom className="w-6 h-6 text-[#087E88] dark:text-[#4CE5CE] shrink-0" />
          <div>
            <div className="text-sm font-display font-bold text-slate-900 dark:text-white">Tabel Periodic (118)</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Elemente și proprietăți</div>
          </div>
        </Link>

        <Link
          to="/evaluari"
          className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] p-5 flex items-center gap-4 transition-colors"
        >
          <BookOpenCheck className="w-6 h-6 text-[#7357C8] dark:text-[#4CE5CE] shrink-0" />
          <div>
            <div className="text-sm font-display font-bold text-slate-900 dark:text-white">Evaluări sumative</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Itemi Nivel I, II și III</div>
          </div>
        </Link>

        <Link
          to="/jocuri"
          className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] p-5 flex items-center gap-4 transition-colors"
        >
          <Gamepad2 className="w-6 h-6 text-[#087E88] dark:text-[#4CE5CE] shrink-0" />
          <div>
            <div className="text-sm font-display font-bold text-slate-900 dark:text-white">14 Jocuri Chimice</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Domino, Bingo, Labirint</div>
          </div>
        </Link>

        <Link
          to="/progres"
          className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] p-5 flex items-center gap-4 transition-colors"
        >
          <TrendingUp className="w-6 h-6 text-[#7357C8] dark:text-[#4CE5CE] shrink-0" />
          <div>
            <div className="text-sm font-display font-bold text-slate-900 dark:text-white">Progresul meu</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Statistici și recomandări</div>
          </div>
        </Link>
      </section>
    </div>
  );
};

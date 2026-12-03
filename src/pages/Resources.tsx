import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  ExternalLink,
  Filter,
  Lock,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/resources';
import {
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  EDUCATIONAL_PLATFORMS,
  PLATFORM_ACTIVITIES,
} from '../data/educationalPlatforms';
import { getLessonById } from '../data/lessons';
import { ResourceCard } from '../components/ResourceCard';
import {
  ChemistryDomain,
  Difficulty,
  Grade,
  PlatformActivityType,
} from '../types';

export const ResourcesPage: React.FC = () => {
  const anceRes = OFFICIAL_RESOURCES.filter((r) => r.category === 'Curriculum și ANCE');
  const booksAndVideo = OFFICIAL_RESOURCES.filter(
    (r) => r.category === 'Manuale digitale' || r.category === 'Lecții video oficiale'
  );

  const [gradeFilter, setGradeFilter] = useState<'all' | Grade>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | ChemistryDomain>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | PlatformActivityType>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [topicQuery, setTopicQuery] = useState('');

  const filteredActivities = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    return PLATFORM_ACTIVITIES.filter((act) => {
      const gradeOk = gradeFilter === 'all' || act.grades.includes(gradeFilter);
      const domainOk = domainFilter === 'all' || act.domains.includes(domainFilter);
      const typeOk = typeFilter === 'all' || act.activityType === typeFilter;
      const diffOk = difficultyFilter === 'all' || act.difficulty === difficultyFilter;
      const platOk = platformFilter === 'all' || act.platformId === platformFilter;
      const topicOk =
        !q ||
        act.title.toLowerCase().includes(q) ||
        act.topic.toLowerCase().includes(q) ||
        act.description.toLowerCase().includes(q) ||
        act.platformName.toLowerCase().includes(q);
      return gradeOk && domainOk && typeOk && diffOk && platOk && topicOk;
    });
  }, [gradeFilter, domainFilter, typeFilter, difficultyFilter, platformFilter, topicQuery]);

  const filteredPlatforms = useMemo(() => {
    return EDUCATIONAL_PLATFORMS.filter((p) => {
      const gradeOk = gradeFilter === 'all' || p.grades.includes(gradeFilter);
      const domainOk = domainFilter === 'all' || p.domains.includes(domainFilter);
      const typeOk = typeFilter === 'all' || p.activityTypes.includes(typeFilter);
      const platOk = platformFilter === 'all' || p.id === platformFilter;
      const matchingCount = filteredActivities.filter((a) => a.platformId === p.id).length;
      if (topicQuery.trim() || difficultyFilter !== 'all') {
        return gradeOk && domainOk && typeOk && platOk && matchingCount > 0;
      }
      return gradeOk && domainOk && typeOk && platOk;
    });
  }, [gradeFilter, domainFilter, typeFilter, difficultyFilter, platformFilter, topicQuery, filteredActivities]);

  const hasActiveFilters =
    gradeFilter !== 'all' ||
    domainFilter !== 'all' ||
    typeFilter !== 'all' ||
    difficultyFilter !== 'all' ||
    platformFilter !== 'all' ||
    topicQuery.trim() !== '';

  const resetFilters = () => {
    setGradeFilter('all');
    setDomainFilter('all');
    setTypeFilter('all');
    setDifficultyFilter('all');
    setPlatformFilter('all');
    setTopicQuery('');
  };

  const handleSelectPlatformActivities = (platformId: string) => {
    setPlatformFilter(platformId);
    const el = document.getElementById('activitati-filtrate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
          Acces direct către portalurile oficiale ale Ministerului Educației și Cercetării (MEC), Agenției Naționale pentru Curriculum și Evaluare (ANCE), manualele digitale EduResurse, lecțiile video Studii.md și Educație Online, precum și colecții dedicate exclusiv disciplinei Chimie pe 10 platforme educaționale interactive.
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
            href="https://ance.gov.md/content/disciplina-la-solicitare-sesiunea-de-baz%C4%83-bac-2026"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors whitespace-nowrap shrink-0"
          >
            Teste și bareme BAC Chimie 2026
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

      {/* Secțiunea optimizată Platforme educaționale */}
      <section id="platforme-educationale" className="space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                Învață · Explorează · Exersează · Reușește
              </div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Chimia prin joc și explorare — Platforme educaționale dedicate
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Toate butoanele conduc direct către colecții tematice de <strong>chimie</strong> sau către activități individuale verificate pentru clasele a X-a – a XII-a, asociate automat lecțiilor din platformă.
              </p>
            </div>
            <div className="text-xs font-mono tabular-nums bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] px-4 py-2.5 rounded-lg text-slate-700 dark:text-slate-200">
              Platforme: <strong>{EDUCATIONAL_PLATFORMS.length}</strong> · Activități verificate:{' '}
              <strong>{PLATFORM_ACTIVITIES.length}</strong>
            </div>
          </div>

          {/* Filtre multi-criteriu */}
          <div className="pt-4 border-t border-slate-100 dark:border-[#1E436B] space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Filter className="w-3.5 h-3.5 text-[#087E88] dark:text-[#4CE5CE]" />
                Filtrare resurse după clasă, domeniu, tip, dificultate și temă
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Resetează filtrele
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label
                  htmlFor="filter-grade"
                  className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Clasa
                </label>
                <select
                  id="filter-grade"
                  value={gradeFilter}
                  onChange={(e) =>
                    setGradeFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as Grade))
                  }
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                >
                  <option value="all">Toate clasele (X–XII)</option>
                  <option value="10">Clasa a X-a</option>
                  <option value="11">Clasa a XI-a</option>
                  <option value="12">Clasa a XII-a</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-domain"
                  className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Domeniu
                </label>
                <select
                  id="filter-domain"
                  value={domainFilter}
                  onChange={(e) =>
                    setDomainFilter(e.target.value as 'all' | ChemistryDomain)
                  }
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                >
                  <option value="all">Toate domeniile</option>
                  <option value="generala">Chimie generală</option>
                  <option value="anorganica">Chimie anorganică</option>
                  <option value="organica">Chimie organică</option>
                  <option value="aplicata">Chimie aplicată și mediu</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-type"
                  className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Tip activitate
                </label>
                <select
                  id="filter-type"
                  value={typeFilter}
                  onChange={(e) =>
                    setTypeFilter(e.target.value as 'all' | PlatformActivityType)
                  }
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                >
                  <option value="all">Toate tipurile</option>
                  <option value="Jocuri educaționale">Jocuri educaționale</option>
                  <option value="Teste interactive">Teste interactive</option>
                  <option value="Lecții video">Lecții video</option>
                  <option value="Simulări virtuale">Simulări virtuale</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-difficulty"
                  className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Nivel de dificultate
                </label>
                <select
                  id="filter-difficulty"
                  value={difficultyFilter}
                  onChange={(e) =>
                    setDifficultyFilter(e.target.value as 'all' | Difficulty)
                  }
                  className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                >
                  <option value="all">Toate nivelurile</option>
                  <option value="basic">De bază</option>
                  <option value="intermediate">Intermediar</option>
                  <option value="advanced">Avansat</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-topic"
                  className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Tema studiată
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="filter-topic"
                    type="text"
                    value={topicQuery}
                    onChange={(e) => setTopicQuery(e.target.value)}
                    placeholder="Ex: alcani, acizi, atom, pH..."
                    className="w-full pl-8 pr-3 py-2 rounded-lg text-xs bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {platformFilter !== 'all' && (
              <div className="text-xs text-slate-600 dark:text-slate-300">
                Filtru activ pentru platformă:{' '}
                <strong className="text-[#087E88] dark:text-[#4CE5CE]">
                  {EDUCATIONAL_PLATFORMS.find((p) => p.id === platformFilter)?.name}
                </strong>{' '}
                ·{' '}
                <button
                  type="button"
                  onClick={() => setPlatformFilter('all')}
                  className="underline text-[#087E88] dark:text-[#4CE5CE]"
                >
                  Afișează toate platformele
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Grila cu cele 10 platforme educaționale */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredPlatforms.map((platform) => {
            const platformActivities = filteredActivities.filter(
              (a) => a.platformId === platform.id
            );
            return (
              <article
                key={platform.id}
                className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(
                          platform.domainHost
                        )}&sz=32`}
                        alt={`Sigla ${platform.name}`}
                        width={28}
                        height={28}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-md shrink-0 bg-slate-50 dark:bg-[#081B32] p-0.5 border border-slate-200 dark:border-[#1E436B]"
                      />
                      <div className="min-w-0">
                        <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white leading-snug">
                          {platform.name}
                        </h3>
                        <p className="text-xs font-medium text-[#087E88] dark:text-[#4CE5CE]">
                          {platform.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                      Cl. {platform.grades.join(', ')}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {platform.topicsSummary}
                  </p>

                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
                    {platform.collectionVerificationStatus === 'Verificat (HTTP 200)' ? (
                      <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : platform.collectionVerificationStatus === 'Cont profesor necesar pentru lansare' ? (
                      <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <span>
                      <strong>{platform.collectionVerificationStatus}:</strong>{' '}
                      {platform.collectionAccessNote}
                    </span>
                  </div>

                  {platformActivities.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                        Exemple de activități de chimie ({platformActivities.length})
                      </div>
                      <ul className="space-y-1.5">
                        {platformActivities.slice(0, 4).map((act) => (
                          <li key={act.id} className="text-xs flex items-center justify-between gap-2">
                            <a
                              href={act.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-800 dark:text-slate-200 hover:text-[#087E88] dark:hover:text-[#4CE5CE] underline decoration-slate-300 dark:decoration-[#1E436B] truncate"
                            >
                              {act.title}
                            </a>
                            <span className="text-[11px] font-mono text-slate-400 shrink-0">
                              {act.language}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-[#1E436B] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectPlatformActivities(platform.id)}
                    className="text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                  >
                    Vezi toate activitățile ({platformActivities.length})
                  </button>

                  {platform.collectionUrl ? (
                    <a
                      href={platform.collectionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#12365A] text-white hover:bg-[#087E88] transition-colors whitespace-nowrap shrink-0"
                    >
                      {platform.buttonLabel}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectPlatformActivities(platform.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] text-white hover:bg-[#066972] transition-colors whitespace-nowrap shrink-0"
                    >
                      {platform.buttonLabel}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Lista detaliată a activităților filtrate */}
        <div
          id="activitati-filtrate"
          className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                Activități individuale de chimie ({filteredActivities.length})
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Fiecare activitate indică tema, clasa, nivelul de dificultate, necesitatea autentificării și lecția asociată din LabBAC CHIMIE.
              </p>
            </div>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="p-6 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-sm text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-3">
              <span>Nicio activitate nu corespunde combinației curente de filtre.</span>
              <button
                type="button"
                onClick={resetFilters}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] text-white"
              >
                Resetează filtrele
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredActivities.map((act) => {
                const firstLesson = act.lessonIds
                  .map((id) => getLessonById(id))
                  .find(Boolean);
                return (
                  <article
                    key={act.id}
                    className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                          {act.platformName} · {act.activityType}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          Cl. {act.grades.join(', ')} · {DIFFICULTY_LABELS[act.difficulty]} · {act.language}
                        </span>
                      </div>

                      <h4 className="text-base font-display font-bold text-slate-900 dark:text-white leading-snug">
                        {act.title}
                      </h4>

                      <div className="text-xs text-slate-700 dark:text-slate-200">
                        <strong>Tema:</strong> {act.topic} ·{' '}
                        <span className="text-slate-500 dark:text-slate-400">
                          {act.domains.map((d) => DOMAIN_LABELS[d]).join(', ')}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {act.description}
                      </p>

                      <div className="text-[11px] flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-slate-400">
                        <span
                          className={
                            act.verificationStatus === 'Verificat (HTTP 200)'
                              ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                              : 'text-amber-700 dark:text-amber-400 font-medium'
                          }
                        >
                          {act.verificationStatus}
                        </span>
                        <span>·</span>
                        <span>{act.accessType}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-[#1E436B] flex flex-wrap items-center justify-between gap-2">
                      {firstLesson ? (
                        <Link
                          to={`/lectie/${firstLesson.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7357C8] dark:text-[#4CE5CE] hover:underline truncate max-w-[60%]"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Lecția: {firstLesson.title}</span>
                        </Link>
                      ) : (
                        <span />
                      )}

                      <a
                        href={act.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors shrink-0"
                      >
                        Deschide activitatea
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

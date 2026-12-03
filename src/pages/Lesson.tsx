import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Gamepad2,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Play,
  Printer,
  Video,
} from 'lucide-react';
import { LESSONS, getLessonById } from '../data/lessons';
import { CURRICULAR_MODULES } from '../data/modules';
import { GRADES_INFO } from '../data/grades';
import { EDUCATIONAL_GAMES } from '../data/games';
import {
  DIFFICULTY_LABELS,
  EDUCATIONAL_PLATFORMS,
  getActivitiesForLesson,
} from '../data/educationalPlatforms';
import { FormulaRenderer } from '../components/FormulaRenderer';
import { QuizEngine } from '../components/QuizEngine';
import { GamesEngine } from '../components/games/GamesEngine';
import { ProgressBar } from '../components/ProgressBar';
import { useProgress } from '../hooks/useProgress';
import { useImportedResources } from '../hooks/useImportedResources';

type LessonTab =
  | 'teorie'
  | 'vizual'
  | 'video'
  | 'materiale'
  | 'exercitii'
  | 'jocuri'
  | 'evaluare'
  | 'sinteza'
  | 'surse';

const TABS: { id: LessonTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'teorie', label: 'Teorie', icon: BookOpen },
  { id: 'vizual', label: 'Scheme și imagini', icon: ImageIcon },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'materiale', label: 'Materialele profesorului', icon: FileText },
  { id: 'exercitii', label: 'Exerciții', icon: Layers },
  { id: 'jocuri', label: 'Jocuri', icon: Gamepad2 },
  { id: 'evaluare', label: 'Evaluare', icon: ClipboardCheck },
  { id: 'sinteza', label: 'Fișă de sinteză', icon: FileSpreadsheet },
  { id: 'surse', label: 'Surse', icon: ExternalLink },
];

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (parsed.hostname.includes('docs.google.com') && url.includes('/preview')) {
      return url;
    }
    return null;
  } catch {
    return null;
  }
}

export const LessonPage: React.FC = () => {
  const { lessonId, id } = useParams<{ lessonId?: string; id?: string }>();
  const resolvedId = lessonId ?? id;
  const lesson = resolvedId ? getLessonById(resolvedId) : undefined;

  const {
    lessonProgress,
    gameScores,
    bookmarks,
    recordLessonResult,
    recordGameScore,
    markLessonCompleted,
    toggleBookmark,
  } = useProgress();
  const { getResourcesForLesson, allResources } = useImportedResources();

  const [activeTab, setActiveTab] = useState<LessonTab>('teorie');
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('teorie');
    setOpenSolutions({});
    setActiveVideoUrl(null);
    setSelectedGameId(null);
  }, [resolvedId]);

  const gradeLessons = useMemo(
    () => (lesson ? LESSONS.filter((l) => l.grade === lesson.grade) : []),
    [lesson]
  );

  const moduleLessons = useMemo(
    () => (lesson ? LESSONS.filter((l) => l.moduleId === lesson.moduleId) : []),
    [lesson]
  );

  const lessonResources = useMemo(
    () => (lesson ? getResourcesForLesson(lesson.id) : []),
    [lesson, getResourcesForLesson]
  );

  const moduleExtraResources = useMemo(
    () =>
      lesson
        ? allResources.filter(
            (r) =>
              r.moduleId === lesson.moduleId &&
              r.lessonId !== lesson.id &&
              r.status === 'Integrat'
          )
        : [],
    [allResources, lesson]
  );

  const videoResources = useMemo(() => {
    if (!lesson) return [];
    const direct = lessonResources.filter((r) => r.type === 'video');
    const modVideos = allResources.filter(
      (r) =>
        r.type === 'video' &&
        r.moduleId === lesson.moduleId &&
        r.lessonId !== lesson.id &&
        r.status === 'Integrat'
    );
    const gradeFallbackVideos =
      direct.length === 0 && modVideos.length === 0
        ? allResources.filter(
            (r) => r.type === 'video' && r.grade === lesson.grade && r.status === 'Integrat'
          ).slice(0, 2)
        : [];
    const seen = new Set<string>();
    return [...direct, ...modVideos, ...gradeFallbackVideos].filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [lesson, lessonResources, allResources]);

  const teacherMaterials = useMemo(
    () => lessonResources.filter((r) => r.type !== 'video'),
    [lessonResources]
  );

  const recommendedGames = useMemo(() => {
    const ids = lesson?.recommendedGameIds ?? [];
    const matched = EDUCATIONAL_GAMES.filter((g) => ids.includes(g.id));
    return matched.length > 0 ? matched : EDUCATIONAL_GAMES.slice(0, 2);
  }, [lesson]);

  const externalActivities = useMemo(
    () => (lesson ? getActivitiesForLesson(lesson.id) : []),
    [lesson]
  );

  if (!lesson) {
    return (
      <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-8 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
          Lecția nu a fost găsită
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Verificați adresa sau reveniți la lista lecțiilor pe clase.
        </p>
        <Link
          to="/clasa-10"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#087E88] text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Înapoi la Clasa a X-a
        </Link>
      </div>
    );
  }

  const mod = CURRICULAR_MODULES.find((m) => m.id === lesson.moduleId);
  const gradeInfo = GRADES_INFO.find((g) => g.grade === lesson.grade);
  const progress = lessonProgress[lesson.id];
  const isBookmarked = bookmarks.includes(lesson.id);

  const currentLessonIdx = gradeLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentLessonIdx > 0 ? gradeLessons[currentLessonIdx - 1] : null;
  const nextLesson =
    currentLessonIdx >= 0 && currentLessonIdx < gradeLessons.length - 1
      ? gradeLessons[currentLessonIdx + 1]
      : null;

  const gradeCompletedCount = gradeLessons.filter((l) => lessonProgress[l.id]?.completed).length;
  const gradeProgressPct =
    gradeLessons.length > 0 ? Math.round((gradeCompletedCount / gradeLessons.length) * 100) : 0;

  const tabCounts: Partial<Record<LessonTab, number>> = {
    video: videoResources.length,
    materiale: teacherMaterials.length,
    exercitii: lesson.exercises.length,
    jocuri: recommendedGames.length,
    evaluare: lesson.questions.length,
    surse: lesson.sources.length,
  };

  const activeGame =
    recommendedGames.find((g) => g.id === selectedGameId) ?? recommendedGames[0];

  const heroImageSrc = lesson.heroImage ?? gradeInfo?.image;
  const bacPoints = lesson.bacTakeaways && lesson.bacTakeaways.length > 0 ? lesson.bacTakeaways : lesson.summary;
  const displayGallery =
    lesson.visualGallery && lesson.visualGallery.length > 0
      ? lesson.visualGallery
      : [
          {
            src: heroImageSrc ?? '/src/assets/images/hero_molecular_lab_1796221926438.jpg',
            title: `Model structural: ${lesson.title}`,
            caption: lesson.scientificModelNote,
          },
          {
            src:
              lesson.grade === 10
                ? '/src/assets/images/grade10_inorganic_crystal_1796221928084.jpg'
                : lesson.grade === 11
                ? '/src/assets/images/grade11_organic_benzene_1796221927647.jpg'
                : '/src/assets/images/grade12_biomolecules_polymer_1796221929041.jpg',
            title: `Reprezentare tematică Clasa a ${lesson.grade}-a`,
            caption: lesson.conceptScheme.map((n) => n.label).join(' → '),
          },
        ];

  return (
    <div className="space-y-6">
      {/* Header lecție */}
      <header className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] overflow-hidden">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-8 p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Link
                  to={`/clasa-${lesson.grade}`}
                  className="font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                >
                  Clasa a {lesson.grade}-a
                </Link>
                <span aria-hidden="true">/</span>
                <span>{mod?.title ?? lesson.moduleId}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.profile}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.estimatedMinutes} min</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
              {lesson.title}
            </h1>

            {lesson.introQuestion && (
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong className="text-[#087E88] dark:text-[#4CE5CE]">Întrebare introductivă: </strong>
                {lesson.introQuestion}
              </p>
            )}

            {lesson.importance && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Importanța temei: </strong>
                {lesson.importance}
              </p>
            )}

            <div className="text-xs text-slate-500 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">Termeni-cheie: </strong>
              {lesson.keywords.join(' · ')}
            </div>

            {/* Butoane de acțiune funcționale */}
            <div className="no-print pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => markLessonCompleted(lesson.id, !progress?.completed)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  progress?.completed
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#087E88] hover:bg-[#066972] text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {progress?.completed ? 'Studiată ✓' : 'Marchează ca studiată'}
              </button>

              <button
                type="button"
                onClick={() => toggleBookmark(lesson.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  isBookmarked
                    ? 'border-[#7357C8] text-[#7357C8] dark:border-[#4CE5CE] dark:text-[#4CE5CE] bg-[#7357C8]/10'
                    : 'border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200 hover:border-[#087E88]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                {isBookmarked ? 'Salvată la favorite' : 'Salvează la favorite'}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('exercitii')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-[#1a4978] transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-[#087E88] dark:text-[#4CE5CE]" />
                Exersează
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('evaluare')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7357C8] hover:bg-[#5f44b3] text-white transition-colors"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                Începe evaluarea
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('sinteza');
                  setTimeout(() => window.print(), 150);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-[#1E436B] text-slate-700 dark:text-slate-200 hover:border-[#087E88] transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimă fișa
              </button>
            </div>
          </div>

          {heroImageSrc && (
            <div className="lg:col-span-4 min-h-[200px] bg-[#081B32] relative overflow-hidden">
              {!imgErrors['hero'] ? (
                <img
                  src={heroImageSrc}
                  alt={lesson.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((p) => ({ ...p, hero: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full molecular-grid-bg flex items-center justify-center">
                  <FlaskConical className="w-12 h-12 text-[#4CE5CE]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B32]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-slate-200 flex justify-between">
                <span>{lesson.reviewStatus === 'reviewed' ? 'Revizuit științific' : 'În curs de revizie'}</span>
                {progress?.bestScore !== undefined && (
                  <span className="text-[#4CE5CE]">Scor lecție: {progress.bestScore}%</span>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Bara de file interactive (9 tab-uri) */}
      <nav
        aria-label="Secțiunile lecției"
        className="no-print flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-[#1E436B]"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const count = tabCounts[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-t-lg text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                isActive
                  ? 'border-[#087E88] dark:border-[#4CE5CE] bg-white dark:bg-[#0F2744] text-[#087E88] dark:text-[#4CE5CE]'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
              {count !== undefined && (
                <span className="font-mono text-[10px] opacity-75">({count})</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Layout 3 coloane: Stânga = Temele modulului, Centru = Conținut tab activ, Dreapta = Progres și navigare */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Stânga: Temele din modul */}
        <aside className="no-print lg:col-span-3 space-y-4 order-2 lg:order-1">
          <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-4 space-y-3">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Teme din modulul curent ({moduleLessons.length})
            </div>
            <ul className="space-y-1.5">
              {moduleLessons.map((item) => {
                const active = item.id === lesson.id;
                const done = lessonProgress[item.id]?.completed;
                return (
                  <li key={item.id}>
                    <Link
                      to={`/lectie/${item.id}`}
                      className={`block px-3 py-2 rounded-lg text-xs transition-colors ${
                        active
                          ? 'bg-[#087E88]/15 dark:bg-[#4CE5CE]/15 text-[#087E88] dark:text-[#4CE5CE] font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#12365A]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="leading-snug">{item.title}</span>
                        {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Progres și acces rapid */}
          <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              Progres Clasa a {lesson.grade}-a
            </div>
            <ProgressBar
              value={gradeProgressPct}
              label={`${gradeCompletedCount} / ${gradeLessons.length} lecții studiate`}
            />
            {nextLesson && (
              <Link
                to={`/lectie/${nextLesson.id}`}
                className="block p-3 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors"
              >
                <div className="text-[11px] font-mono text-[#087E88] dark:text-[#4CE5CE]">
                  Următoarea lecție →
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5 line-clamp-2">
                  {nextLesson.title}
                </div>
              </Link>
            )}
          </div>
        </aside>

        {/* Zona principală a lecției */}
        <main className="lg:col-span-9 space-y-6 order-1 lg:order-2">
          {activeTab === 'teorie' && (
            <div className="space-y-6">
              {/* Competențe și obiective */}
              <section className="grid md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-5">
                  <h2 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                    Competențe specifice vizate
                  </h2>
                  <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.competencies.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-5">
                  <h2 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                    Obiective de învățare
                  </h2>
                  <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Suport teoretic detaliat */}
              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Suport teoretic detaliat
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed max-w-[75ch]">
                  {lesson.theory.map((block, i) =>
                    block.startsWith('### ') ? (
                      <h3
                        key={i}
                        className="pt-2 text-base sm:text-lg font-display font-bold text-[#087E88] dark:text-[#4CE5CE]"
                      >
                        {block.replace(/^###\s+/, '')}
                      </h3>
                    ) : (
                      <p key={i}>{block}</p>
                    )
                  )}
                </div>
              </section>

              {/* Clasificări și Formule */}
              <section className="grid lg:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Clasificări sistematice
                  </h2>
                  {lesson.classifications.map((cls) => (
                    <div key={cls.title} className="space-y-2">
                      <h3 className="text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                        {cls.title}
                      </h3>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                        {cls.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Formule chimice și relații fundamentale
                  </h2>
                  <div className="space-y-3">
                    {lesson.formulas.map((f) => (
                      <div
                        key={f.label}
                        className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                      >
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                          {f.label}
                        </div>
                        <div className="text-slate-900 dark:text-white">
                          <FormulaRenderer latex={f.latex} displayMode />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Proprietăți fizice și chimice */}
              <section className="grid md:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Proprietăți fizice
                  </h2>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.physicalProperties.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Proprietăți chimice
                  </h2>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.chemicalProperties.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Ecuații echilibrate */}
              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  Ecuații chimice reprezentative echilibrate
                </h2>
                <div className="space-y-3">
                  {lesson.balancedEquations.map((eq) => (
                    <div
                      key={eq.description}
                      className="p-4 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                    >
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        {eq.description}
                      </div>
                      <div className="text-slate-900 dark:text-white">
                        <FormulaRenderer latex={eq.latex} displayMode />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Exemple de calcule și aplicații rezolvate etapizat */}
              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  Exemple de calcule și aplicații rezolvate etapizat
                </h2>
                {lesson.workedExamples && lesson.workedExamples.length > 0 ? (
                  <div className="space-y-4">
                    {lesson.workedExamples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] space-y-2.5"
                      >
                        <div className="text-xs font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                          Model {idx + 1}: {ex.title}
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {ex.statement}
                        </p>
                        <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {ex.steps.map((st, sIdx) => (
                            <li key={sIdx}>{st}</li>
                          ))}
                        </ol>
                        <div className="pt-2 border-t border-slate-200 dark:border-[#1E436B] text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                          Răspuns final: {ex.result}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {lesson.exercises.slice(0, 2).map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] space-y-2"
                      >
                        <div className="text-xs font-mono font-bold text-[#087E88] dark:text-[#4CE5CE]">
                          Aplicație model {idx + 1}
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {ex.prompt}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <strong>Indiciu metodic:</strong> {ex.hint}
                        </p>
                        <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed">
                          <strong>Rezolvare etapizată:</strong> {ex.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Viața cotidiană și Știați că? */}
              <section className="grid md:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6">
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Aplicații în viața cotidiană și industrie
                  </h2>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {lesson.everydayUses.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#7357C8]/10 dark:bg-[#7357C8]/15 border border-[#7357C8]/30 p-6 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#7357C8] dark:text-[#4CE5CE]">
                    <Lightbulb className="w-4 h-4" />
                    Știați că?
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    {lesson.didYouKnow}
                  </p>
                </div>
              </section>

              {/* Rubrica Reține pentru BAC! */}
              <section className="rounded-xl bg-[#087E88]/10 dark:bg-[#4CE5CE]/10 border border-[#087E88]/30 dark:border-[#4CE5CE]/30 p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-display font-bold text-[#087E88] dark:text-[#4CE5CE]">
                    Reține pentru BAC!
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('evaluare')}
                    className="no-print text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                  >
                    Verifică-ți cunoștințele →
                  </button>
                </div>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                  {bacPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {activeTab === 'vizual' && (
            <div className="space-y-6">
              <section className="space-y-4">
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Galerie vizuală și modele moleculare ale temei
                </h2>
                <div className={`grid gap-5 ${displayGallery.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                  {displayGallery.map((item) => (
                    <figure
                      key={item.title}
                      className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] overflow-hidden"
                    >
                      <div className="h-44 bg-[#081B32]">
                        {!imgErrors[item.src + item.title] ? (
                          <img
                            src={item.src}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            onError={() => setImgErrors((p) => ({ ...p, [item.src + item.title]: true }))}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full molecular-grid-bg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-[#4CE5CE]" />
                          </div>
                        )}
                      </div>
                      <figcaption className="p-4 space-y-1">
                        <div className="text-sm font-display font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  Schemă conceptuală și model științific
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lesson.conceptScheme.map((node) => (
                    <div
                      key={node.label}
                      className="rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 space-y-2"
                    >
                      <div className="text-sm font-display font-bold text-[#087E88] dark:text-[#4CE5CE]">
                        {node.label}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {node.detail}
                      </div>
                      {node.children && (
                        <ul className="pt-2 border-t border-slate-200 dark:border-[#1E436B] space-y-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                          {node.children.map((ch) => (
                            <li key={ch}>→ {ch}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 pt-2">
                  <strong className="text-slate-900 dark:text-white">Model științific: </strong>
                  {lesson.scientificModelNote}
                </p>
              </section>

              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4 overflow-x-auto">
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  Tabel comparativ: {lesson.comparisonTable.title}
                </h2>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1E436B]">
                      {lesson.comparisonTable.headers.map((h) => (
                        <th key={h} className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
                    {lesson.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 pr-4 text-slate-700 dark:text-slate-300 ${
                              cIdx === 0 ? 'font-medium text-slate-900 dark:text-white' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          )}

          {activeTab === 'video' && (
            <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    Privește și învață — Materiale video
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Videoclipuri reale asociate acestei lecții (fără materiale inventate). Puteți asocia propriile videoclipuri YouTube sau Google Drive din Biblioteca multimedia.
                  </p>
                </div>
                <Link
                  to={`/biblioteca-multimedia?lesson=${lesson.id}&mode=import`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white"
                >
                  Importă sau asociază video
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {activeVideoUrl && getEmbedUrl(activeVideoUrl) && (
                <div className="space-y-2">
                  <div className="aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-[#1E436B] bg-black">
                    <iframe
                      src={getEmbedUrl(activeVideoUrl)!}
                      title="Player video educațional"
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideoUrl(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400"
                  >
                    Închide playerul video
                  </button>
                </div>
              )}

              {videoResources.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {videoResources.map((vid) => {
                    const canEmbed = Boolean(getEmbedUrl(vid.url));
                    return (
                      <div
                        key={vid.id}
                        className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          {vid.thumbnailUrl && (
                            <div className="h-32 w-full bg-[#081B32] relative overflow-hidden border-b border-slate-200 dark:border-[#1E436B]">
                              <img
                                src={vid.thumbnailUrl}
                                alt={vid.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#081B32]/85 via-transparent to-transparent" />
                              <div className="absolute bottom-2 left-3 right-3 text-[11px] font-mono text-[#4CE5CE]">
                                {vid.formatLabel ?? 'Material video'}
                              </div>
                            </div>
                          )}
                          <div className="p-5 space-y-2.5">
                            <div className="text-xs font-mono text-[#087E88] dark:text-[#4CE5CE]">
                              Sursă: {vid.author} {vid.duration ? `· ${vid.duration}` : ''}
                            </div>
                            <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                              {vid.title}
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {vid.description}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              <strong>Obiectiv didactic: </strong>
                              {vid.didacticObjective}
                            </p>
                          </div>
                        </div>
                        <div className="px-5 pb-5 flex flex-wrap gap-2">
                          {canEmbed && (
                            <button
                              type="button"
                              onClick={() => setActiveVideoUrl(vid.url)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] text-white"
                            >
                              <Play className="w-3.5 h-3.5" />
                              Vizionează în platformă
                            </button>
                          )}
                          <a
                            href={vid.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
                          >
                            {vid.status === 'Integrat' ? 'Vizionează lecția' : 'Pagină originală (necesită link)'}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <p>
                    Pentru această temă puteți urmări lecțiile video din cursul național{' '}
                    <a
                      href="https://cursuri.studii.md/ro/course/study/pregatire-de-bac-chimia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#087E88] dark:text-[#4CE5CE] underline font-semibold"
                    >
                      Pregătire de BAC Chimia (Studii.md)
                    </a>{' '}
                    și de pe portalul{' '}
                    <a
                      href="https://educatieonline.md/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#087E88] dark:text-[#4CE5CE] underline font-semibold"
                    >
                      Educație Online Moldova
                    </a>
                    , aliniate integral la curriculumul național.
                  </p>
                  <a
                    href="https://cursuri.studii.md/ro/course/study/pregatire-de-bac-chimia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
                  >
                    Vizionează lecția pe Studii.md
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </section>
          )}

          {activeTab === 'materiale' && (
            <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    Materialele profesorului (Google Docs, Slides, PDF, Fișe)
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Documentele originale asociate acestei teme. Dacă fișierul Google Drive de pe Google Sites are acces restricționat, îl puteți atașa direct din Biblioteca multimedia.
                  </p>
                </div>
                <Link
                  to={`/biblioteca-multimedia?lesson=${lesson.id}&mode=import`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white"
                >
                  Adaugă material la lecție
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {teacherMaterials.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {teacherMaterials.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        {doc.thumbnailUrl && (
                          <div className="h-32 w-full bg-[#081B32] relative overflow-hidden border-b border-slate-200 dark:border-[#1E436B]">
                            <img
                              src={doc.thumbnailUrl}
                              alt={doc.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#081B32]/85 via-transparent to-transparent" />
                            <div className="absolute bottom-2 left-3 right-3 text-[11px] font-mono text-[#4CE5CE]">
                              {doc.formatLabel ?? doc.type.toUpperCase()}
                            </div>
                          </div>
                        )}
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                              {doc.category} · {doc.formatLabel ?? doc.type.toUpperCase()}
                            </span>
                            <span
                              className={`font-semibold shrink-0 ${
                                doc.status === 'Integrat'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              {doc.status}
                            </span>
                          </div>
                          <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                            {doc.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {doc.description}
                          </p>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Autor: {doc.author}
                          </div>
                        </div>
                      </div>
                      <div className="px-5 pb-5 flex flex-wrap gap-2">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
                        >
                          Consultă documentul
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {doc.downloadUrl && (
                          <a
                            href={doc.downloadUrl}
                            download
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white hover:border-[#087E88] transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Descarcă documentul
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-5 text-sm text-slate-600 dark:text-slate-300">
                  Documentele originale Google Docs / Google Slides / PDF de pe Google Sites pentru această temă necesită furnizarea linkului direct sau încărcarea în Biblioteca multimedia. Între timp, întreaga teorie, schemele, tabelele, exercițiile și fișa de sinteză sunt disponibile complet în celelalte file ale lecției.
                </div>
              )}

              {moduleExtraResources.length > 0 && (
                <div className="pt-4 border-t border-slate-200 dark:border-[#1E436B] space-y-3">
                  <div className="text-xs font-mono font-semibold text-[#7357C8] dark:text-[#4CE5CE]">
                    Alte resurse integrate din același modul ({moduleExtraResources.length})
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {moduleExtraResources.map((extra) => (
                      <div
                        key={extra.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {extra.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {extra.formatLabel ?? extra.category}
                          </div>
                        </div>
                        <a
                          href={extra.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] text-[#087E88] dark:text-[#4CE5CE] shrink-0"
                        >
                          {extra.type === 'video' ? 'Vizionează lecția' : 'Consultă documentul'}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === 'exercitii' && (
            <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
              <div>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  Exerciții de consolidare pe 3 niveluri de dificultate
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Încercați rezolvarea independentă folosind indiciul, apoi verificați rezolvarea completă pas cu pas.
                </p>
              </div>

              <div className="space-y-4">
                {lesson.exercises.map((ex, i) => {
                  const isOpen = Boolean(openSolutions[i]);
                  return (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] space-y-2.5"
                    >
                      {ex.cognitiveLevel && (
                        <div className="text-xs font-mono font-semibold text-[#7357C8] dark:text-[#4CE5CE]">
                          {ex.cognitiveLevel}
                        </div>
                      )}
                      <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                        {i + 1}. {ex.prompt}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <strong>Indiciu:</strong> {ex.hint}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSolutions((prev) => ({ ...prev, [i]: !prev[i] }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] pt-1"
                      >
                        {isOpen ? 'Ascunde rezolvarea' : 'Vezi rezolvarea explicată'}
                        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {isOpen && (
                        <p className="pt-2.5 border-t border-slate-200 dark:border-[#1E436B] text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed">
                          {ex.solution}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === 'jocuri' && (
            <div className="space-y-5">
              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                      Învață prin joc — Jocuri integrate pentru această temă
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Selectați unul dintre jocurile recomandate lecției sau explorați toate cele 14 jocuri din secțiunea dedicată.
                    </p>
                  </div>
                  <Link
                    to="/jocuri"
                    className="text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline inline-flex items-center gap-1"
                  >
                    Toate cele 14 jocuri <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recommendedGames.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGameId(g.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        activeGame.id === g.id
                          ? 'bg-[#087E88] text-white'
                          : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {g.number}. {g.title}
                    </button>
                  ))}
                </div>
              </section>

              <GamesEngine
                key={activeGame.id}
                game={activeGame}
                record={gameScores[activeGame.id]}
                onSaveScore={recordGameScore}
              />

              <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                      Activități externe dedicate acestei teme (Platforme educaționale)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Jocuri, teste interactive, simulări virtuale și lecții video asociate automat temei „{lesson.title}”.
                    </p>
                  </div>
                  <Link
                    to="/resurse#platforme-educationale"
                    className="text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline inline-flex items-center gap-1"
                  >
                    Toate platformele de chimie <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {externalActivities.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    {externalActivities.map((act) => {
                      const plat = EDUCATIONAL_PLATFORMS.find((p) => p.id === act.platformId);
                      return (
                        <div
                          key={act.id}
                          className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                                {plat && (
                                  <img
                                    src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(
                                      plat.domainHost
                                    )}&sz=32`}
                                    alt={act.platformName}
                                    width={16}
                                    height={16}
                                    referrerPolicy="no-referrer"
                                    className="w-4 h-4 rounded-sm"
                                  />
                                )}
                                {act.platformName} · {act.activityType}
                              </span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {DIFFICULTY_LABELS[act.difficulty]} · {act.language}
                              </span>
                            </div>
                            <h4 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                              {act.title}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {act.description}
                            </p>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              <span
                                className={
                                  act.verificationStatus === 'Verificat (HTTP 200)'
                                    ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                                    : 'text-amber-700 dark:text-amber-400 font-medium'
                                }
                              >
                                {act.verificationStatus}
                              </span>{' '}
                              · {act.accessType}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-200 dark:border-[#1E436B] flex justify-end">
                            <a
                              href={act.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#12365A] hover:bg-[#087E88] text-white transition-colors"
                            >
                              Deschide activitatea
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] p-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <span>
                      Explorați colecțiile dedicate de chimie pe Wordwall, LearningApps, Educaplay, PhET și Studii.md pentru exersare suplimentară la această temă.
                    </span>
                    <Link
                      to="/resurse#platforme-educationale"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087E88] text-white shrink-0"
                    >
                      Platforme de chimie
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </section>
            </div>
          )}

          {activeTab === 'evaluare' && (
            <QuizEngine
              key={`quiz-${lesson.id}`}
              title={`Evaluare interactivă: ${lesson.title}`}
              instructions="Rezolvați itemii de mai jos pentru a verifica înțelegerea temei. Scorul este salvat automat în portofoliul dumneavoastră local."
              questions={lesson.questions}
              onComplete={(pct) => recordLessonResult(lesson.id, pct, true)}
            />
          )}

          {activeTab === 'sinteza' && (
            <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                    Fișă de sinteză · Clasa a {lesson.grade}-a
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-1">
                    Reține informația esențială: {lesson.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white"
                >
                  <Printer className="w-4 h-4" />
                  Imprimă / Salvează PDF
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Idei principale
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.summary.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Formule esențiale
                  </h3>
                  <div className="space-y-2">
                    {lesson.formulas.map((f) => (
                      <div
                        key={f.label}
                        className="p-3 rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B]"
                      >
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{f.label}</div>
                        <FormulaRenderer latex={f.latex} displayMode />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-[#1E436B]">
                <strong className="text-slate-900 dark:text-white">Termeni-cheie: </strong>
                {lesson.keywords.join(', ')}
              </div>
            </section>
          )}

          {activeTab === 'surse' && (
            <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                Bibliografie și surse oficiale verificate
              </h2>
              <ul className="divide-y divide-slate-100 dark:divide-[#1E436B] text-sm">
                {lesson.sources.map((src) => (
                  <li key={src.title} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{src.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {src.institution ?? 'Sursă educațională verificată'}
                        {src.verifiedAt ? ` · Verificat: ${src.verifiedAt}` : ''}
                      </div>
                    </div>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
                    >
                      Deschide sursa <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Navigare Lecția precedentă / Lecția următoare */}
          <nav
            aria-label="Navigare între lecții"
            className="no-print rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-4 flex flex-wrap items-center justify-between gap-4"
          >
            {prevLesson ? (
              <Link
                to={`/lectie/${prevLesson.id}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#087E88] dark:hover:text-[#4CE5CE]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Lecția precedentă: {prevLesson.title}</span>
              </Link>
            ) : (
              <Link
                to={`/clasa-${lesson.grade}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#087E88]"
              >
                <ArrowLeft className="w-4 h-4" />
                Înapoi la Clasa a {lesson.grade}-a
              </Link>
            )}

            {nextLesson && (
              <Link
                to={`/lectie/${nextLesson.id}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline ml-auto"
              >
                <span>Lecția următoare: {nextLesson.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </nav>
        </main>
      </div>
    </div>
  );
};

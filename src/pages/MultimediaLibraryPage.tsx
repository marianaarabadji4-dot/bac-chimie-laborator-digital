import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  FolderInput,
  Globe,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { CURRICULAR_MODULES } from '../data/modules';
import { useImportedResources } from '../hooks/useImportedResources';
import { Grade, MediaLibraryCategory, MediaResource, MediaResourceType } from '../types';

const CATEGORIES: ('Toate' | MediaLibraryCategory)[] = [
  'Toate',
  'Videoclipuri educaționale proprii',
  'Prezentări didactice',
  'Lecții digitale',
  'Documente',
  'Fișe de lucru',
  'Infografice',
  'Evaluări',
  'Jocuri educaționale',
  'Resurse suplimentare',
];

const RESOURCE_TYPES: { label: string; value: MediaResourceType }[] = [
  { label: 'Google Docs', value: 'google-doc' },
  { label: 'Google Slides', value: 'google-slides' },
  { label: 'Document Word (DOC/DOCX)', value: 'word' },
  { label: 'Prezentare PowerPoint', value: 'powerpoint' },
  { label: 'Fișier PDF', value: 'pdf' },
  { label: 'Videoclip (YouTube / Drive)', value: 'video' },
  { label: 'Fișă de lucru', value: 'worksheet' },
  { label: 'Infografic / Schemă', value: 'infographic' },
  { label: 'Joc educațional', value: 'game' },
  { label: 'Link educațional', value: 'link' },
];

type LibraryMode = 'browse' | 'teacher';

export const MultimediaLibraryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialLesson = searchParams.get('lesson') ?? 'all';
  const initialMode: LibraryMode = searchParams.get('mode') === 'import' ? 'teacher' : 'browse';

  const {
    customResources,
    allResources,
    addResource,
    addManyResources,
    removeCustomResource,
  } = useImportedResources();

  const [mode, setMode] = useState<LibraryMode>(initialMode);
  const [category, setCategory] = useState<'Toate' | MediaLibraryCategory>('Toate');
  const [gradeFilter, setGradeFilter] = useState<'all' | Grade>('all');
  const [lessonFilter, setLessonFilter] = useState<string>(initialLesson);
  const [query, setQuery] = useState('');

  // Formular import manual (pentru profesor)
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<MediaResourceType>('google-doc');
  const [formCategory, setFormCategory] = useState<MediaLibraryCategory>('Documente');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLesson !== 'all' ? initialLesson : LESSONS[0].id
  );
  const [author, setAuthor] = useState('Arabadji Mariana');
  const [description, setDescription] = useState('');
  const [didacticObjective, setDidacticObjective] = useState('');
  const [duration, setDuration] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allResources.filter((r) => {
      const catOk = category === 'Toate' || r.category === category;
      const gradeOk = gradeFilter === 'all' || r.grade === gradeFilter;
      const lessonOk = lessonFilter === 'all' || r.lessonId === lessonFilter;
      const qOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.topic.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q);
      return catOk && gradeOk && lessonOk && qOk;
    });
  }, [allResources, category, gradeFilter, lessonFilter, query]);

  const integratedDocs = useMemo(
    () => filtered.filter((r) => r.status === 'Integrat' && r.type !== 'video' && (r.type === 'pdf' || r.type === 'worksheet' || r.type === 'google-doc' || r.type === 'google-slides' || r.type === 'word' || r.type === 'powerpoint')),
    [filtered]
  );
  const integratedVideos = useMemo(
    () => filtered.filter((r) => r.status === 'Integrat' && r.type === 'video'),
    [filtered]
  );
  const integratedInteractive = useMemo(
    () => filtered.filter((r) => r.status === 'Integrat' && (r.type === 'link' || r.type === 'game' || r.type === 'infographic')),
    [filtered]
  );
  const pendingDocs = useMemo(
    () => filtered.filter((r) => r.status !== 'Integrat'),
    [filtered]
  );

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) {
      setFeedbackMsg('Completați titlul și adresa URL validă a materialului.');
      return;
    }
    const targetLesson = LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0];
    addResource({
      title: title.trim(),
      category: formCategory,
      type,
      url: url.trim(),
      author: author.trim() || 'Arabadji Mariana',
      isOriginalAuthor: author.toLowerCase().includes('arabadji'),
      grade: targetLesson.grade,
      moduleId: targetLesson.moduleId,
      lessonId: targetLesson.id,
      topic: targetLesson.title,
      description:
        description.trim() ||
        `Material educațional (${type}) asociat lecției „${targetLesson.title}”.`,
      didacticObjective:
        didacticObjective.trim() || 'Consolidarea și aprofundarea temei curriculare.',
      duration: duration.trim() || undefined,
      embeddable: type === 'video',
      status: 'Integrat',
    });
    setTitle('');
    setUrl('');
    setDescription('');
    setDidacticObjective('');
    setDuration('');
    setFeedbackMsg(`Materialul a fost importat și asociat lecției „${targetLesson.title}”.`);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    try {
      if (file.name.endsWith('.json')) {
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter((item) => item && item.title && item.url)
            .map((item) => {
              const targetLesson = LESSONS.find((l) => l.id === item.lessonId) ?? LESSONS[0];
              return {
                title: String(item.title),
                category: (item.category as MediaLibraryCategory) || 'Documente',
                type: (item.type as MediaResourceType) || 'link',
                url: String(item.url),
                author: String(item.author || 'Arabadji Mariana'),
                isOriginalAuthor: true,
                grade: targetLesson.grade,
                moduleId: targetLesson.moduleId,
                lessonId: targetLesson.id,
                topic: String(item.topic || targetLesson.title),
                description: String(item.description || 'Material importat din fișier JSON.'),
                didacticObjective: String(item.didacticObjective || 'Suport didactic al temei.'),
                duration: item.duration ? String(item.duration) : undefined,
                embeddable: item.type === 'video',
                status: 'Integrat' as const,
              };
            });
          const count = addManyResources(valid);
          setFeedbackMsg(`Au fost importate ${count} resurse din fișierul JSON.`);
          return;
        }
      } else if (file.name.endsWith('.csv')) {
        const lines = text.split(/\r?\n/).filter((l) => l.trim());
        const rows = lines
          .slice(1)
          .map((line) => {
            const [t, u, tp, cat, lId, desc] = line.split(',').map((s) => s?.trim() ?? '');
            const targetLesson = LESSONS.find((l) => l.id === lId) ?? LESSONS[0];
            return {
              title: t,
              url: u,
              type: (tp as MediaResourceType) || 'link',
              category: (cat as MediaLibraryCategory) || 'Documente',
              author: 'Arabadji Mariana',
              isOriginalAuthor: true,
              grade: targetLesson.grade,
              moduleId: targetLesson.moduleId,
              lessonId: targetLesson.id,
              topic: targetLesson.title,
              description: desc || 'Material importat din fișier CSV.',
              didacticObjective: 'Studiu și exersare ghidată.',
              status: 'Integrat' as const,
            };
          })
          .filter((r) => r.title && r.url);
        const count = addManyResources(rows);
        setFeedbackMsg(`Au fost importate ${count} resurse din fișierul CSV.`);
        return;
      }
      setFeedbackMsg('Format neacceptat. Încărcați un fișier .json sau .csv conform modelului.');
    } catch {
      setFeedbackMsg('Eroare la citirea fișierului. Verificați structura JSON/CSV.');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(allResources, null, 2)], { type: 'application/json' });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = 'labbac_biblioteca_multimedia.json';
    a.click();
    URL.revokeObjectURL(dlUrl);
  };

  const renderResourceCard = (res: MediaResource) => {
    const mod = CURRICULAR_MODULES.find((m) => m.id === res.moduleId);
    const isCustom = customResources.some((c) => c.id === res.id);
    const primaryActionLabel =
      res.type === 'video' ? 'Vizionează lecția' : 'Consultă documentul';

    return (
      <article
        key={res.id}
        className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] overflow-hidden flex flex-col justify-between"
      >
        <div>
          {res.thumbnailUrl && (
            <div className="h-36 w-full bg-[#081B32] relative overflow-hidden border-b border-slate-200 dark:border-[#1E436B]">
              <img
                src={res.thumbnailUrl}
                alt={res.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B32]/85 via-[#081B32]/20 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono text-white">
                <span className="truncate">{res.formatLabel ?? res.type.toUpperCase()}</span>
                <span className="shrink-0 text-[#4CE5CE]">Clasa a {res.grade}-a</span>
              </div>
            </div>
          )}

          <div className="p-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
                {res.category}
              </span>
              {res.status === 'Integrat' ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                  <FileCheck2 className="w-3.5 h-3.5" /> Integrat
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold shrink-0">
                  <FolderInput className="w-3.5 h-3.5" /> Import necesar
                </span>
              )}
            </div>

            <h3 className="text-base font-display font-bold text-slate-900 dark:text-white leading-snug">
              {res.title}
            </h3>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
              <div>
                <strong>Clasa:</strong> a {res.grade}-a{mod ? ` · Modul: ${mod.title}` : ''}
              </div>
              <div>
                <strong>Autor / Sursă:</strong> {res.author}
                {res.formatLabel && !res.thumbnailUrl ? ` · ${res.formatLabel}` : ''}
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {res.description}
            </p>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#1E436B] space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white transition-colors"
            >
              {primaryActionLabel} <ExternalLink className="w-3 h-3" />
            </a>

            {res.downloadUrl && (
              <a
                href={res.downloadUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88] transition-colors"
              >
                <Download className="w-3 h-3" />
                Descarcă documentul
              </a>
            )}

            {isCustom && (
              <button
                type="button"
                onClick={() => removeCustomResource(res.id)}
                aria-label="Șterge resursa importată"
                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between">
            <Link
              to={`/lectie/${res.lessonId}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#087E88] dark:text-[#4CE5CE] hover:underline"
            >
              Lecția asociată <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-mono font-semibold text-[#087E88] dark:text-[#4CE5CE]">
              Catalog central de resurse · Fișe PDF, Lecții video BAC &amp; Administrare
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
              Biblioteca multimedia LabBAC CHIMIE
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Materialele digitale sunt organizate clar pe tipuri (documente PDF, lecții video, simulări) și conectate direct la lecții. Comutați între vizualizarea de studiu și panoul de import al profesorului.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMode('browse')}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'browse'
                  ? 'bg-[#087E88] text-white'
                  : 'bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Consultă biblioteca ({allResources.filter((r) => r.status === 'Integrat').length})
            </button>

            <button
              type="button"
              onClick={() => setMode('teacher')}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'teacher'
                  ? 'bg-[#7357C8] text-white'
                  : 'bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B]'
              }`}
            >
              <Plus className="w-4 h-4" />
              Administrare &amp; Import (Profesor)
            </button>
          </div>
        </div>

        {mode === 'browse' && (
          <>
            {/* Căutare și filtre */}
            <div className="grid md:grid-cols-4 gap-3 pt-2">
              <div className="relative md:col-span-2">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută după titlu, temă sau autor..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#087E88]"
                />
              </div>

              <select
                value={gradeFilter}
                onChange={(e) =>
                  setGradeFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as Grade))
                }
                aria-label="Filtrează după clasă"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              >
                <option value="all">Toate clasele (X–XII)</option>
                <option value="10">Clasa a X-a</option>
                <option value="11">Clasa a XI-a</option>
                <option value="12">Clasa a XII-a</option>
              </select>

              <select
                value={lessonFilter}
                onChange={(e) => setLessonFilter(e.target.value)}
                aria-label="Filtrează după lecție"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              >
                <option value="all">Toate lecțiile ({LESSONS.length})</option>
                {LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Cl. {l.grade}: {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    category === cat
                      ? 'bg-[#087E88] text-white'
                      : 'bg-slate-100 dark:bg-[#081B32] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {mode === 'browse' ? (
        <div className="space-y-10">
          {integratedDocs.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  1. Documente PDF, fișe de lucru și manuale ({integratedDocs.length})
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {integratedDocs.map(renderResourceCard)}
              </div>
            </section>
          )}

          {integratedVideos.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#087E88] dark:text-[#4CE5CE]" />
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  2. Lecții video de pregătire BAC – Studii.md &amp; Educație Online ({integratedVideos.length})
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {integratedVideos.map(renderResourceCard)}
              </div>
            </section>
          )}

          {integratedInteractive.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#7357C8] dark:text-[#4CE5CE]" />
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  3. Simulări interactive, modelare 3D și platforme educaționale ({integratedInteractive.length})
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {integratedInteractive.map(renderResourceCard)}
              </div>
            </section>
          )}

          {pendingDocs.length > 0 && (
            <section className="rounded-2xl bg-white dark:bg-[#0F2744] border border-amber-300/70 dark:border-amber-700/50 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Documente Google Drive în așteptarea linkului individual ({pendingDocs.length})
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    Fișiere identificate în dosarul Google Drive fără link direct accesibil public; de asemenea, Programa oficială BAC și Culegerea despre solubilitate nu sunt încă în dosar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode('teacher')}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7357C8] text-white"
                >
                  Adaugă link acum
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {pendingDocs.map(renderResourceCard)}
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <div className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-8 text-center text-sm text-slate-600 dark:text-slate-300">
              Nu există materiale care să corespundă filtrelor selectate.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Instrument de import manual și asociere cu lecțiile */}
          <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  Adaugă sau importă materiale (Google Docs, Slides, PDF, Video)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  Materialele adăugate aici apar imediat și în secțiunea dedicată din lecția selectată.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#12365A] hover:bg-[#087E88] text-white cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  Importă fișier JSON / CSV
                  <input
                    type="file"
                    accept=".json,.csv"
                    onChange={handleFileImport}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#12365A] text-slate-900 dark:text-white border border-slate-200 dark:border-[#1E436B] hover:border-[#087E88]"
                >
                  <Download className="w-4 h-4" />
                  Exportă catalogul JSON
                </button>
              </div>
            </div>

            {feedbackMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                {feedbackMsg}
              </div>
            )}

            <form onSubmit={handleManualAdd} className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Titlul materialului (ex. Chimie anorganică – 20 de probleme)"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                required
              />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Adresă URL directă (https://drive.google.com/... sau YouTube)"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                required
              />
              <select
                value={selectedLessonId}
                onChange={(e) => setSelectedLessonId(e.target.value)}
                aria-label="Asociază cu lecția"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              >
                {LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Asociază: Cl. {l.grade} — {l.title}
                  </option>
                ))}
              </select>

              <select
                value={type}
                onChange={(e) => setType(e.target.value as MediaResourceType)}
                aria-label="Tipul resursei"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              >
                {RESOURCE_TYPES.map((rt) => (
                  <option key={rt.value} value={rt.value}>
                    {rt.label}
                  </option>
                ))}
              </select>

              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as MediaLibraryCategory)}
                aria-label="Categoria bibliotecii"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              >
                {CATEGORIES.filter((c) => c !== 'Toate').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Autor (ex. Arabadji Mariana)"
                className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              />

              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Scurtă descriere a conținutului"
                className="md:col-span-2 px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
              />

              <div className="flex gap-2">
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Durată (opțional)"
                  className="w-32 px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-[#081B32] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#087E88] hover:bg-[#066972] text-white"
                >
                  <Plus className="w-4 h-4" />
                  Adaugă și asociază
                </button>
              </div>
            </form>
          </section>

          {/* Tabel complet de inventar transparent */}
          <section className="rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] p-6 space-y-4">
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Tabel centralizator de inventar al materialelor ({allResources.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1E436B] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4">Titlu</th>
                    <th className="py-2 pr-4">Temă asociată</th>
                    <th className="py-2 pr-4">Tip</th>
                    <th className="py-2 pr-4">Stare import</th>
                    <th className="py-2">Adresă</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1E436B]">
                  {allResources.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">
                        {r.title}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                        <Link
                          to={`/lectie/${r.lessonId}`}
                          className="hover:underline text-[#087E88] dark:text-[#4CE5CE]"
                        >
                          {r.topic}
                        </Link>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs">{r.type}</td>
                      <td className="py-2.5 pr-4 whitespace-nowrap font-semibold text-xs">
                        {r.status}
                      </td>
                      <td className="py-2.5">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#087E88] dark:text-[#4CE5CE] underline"
                        >
                          Deschide <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

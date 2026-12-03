export type Grade = 10 | 11 | 12;

export type AcademicProfile = 'Profil Real' | 'Profil Umanist' | 'Comun (Real și Umanist)';

export type ChemistryDomain = 'anorganica' | 'organica' | 'generala' | 'aplicata';

export type Difficulty = 'basic' | 'intermediate' | 'advanced';

export type CognitiveLevel =
  | 'Nivel I – Cunoaștere și înțelegere'
  | 'Nivel II – Aplicare'
  | 'Nivel III – Integrare și analiză';

export type QuestionType =
  | 'single-choice'
  | 'multiple-choice'
  | 'true-false'
  | 'matching'
  | 'short-answer'
  | 'ordering'
  | 'numerical';

export interface Source {
  id?: string;
  title: string;
  institution?: string;
  url: string;
  verifiedAt?: string;
  license?: string;
}

export interface MatchingPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  cognitiveLevel?: CognitiveLevel;
  topicTag?: string;
  text: string;
  options?: string[];
  matchingPairs?: MatchingPair[];
  correctAnswer: string | string[] | number | boolean | Record<string, string>;
  explanation: string;
  points: number;
  tolerance?: number;
  unit?: string;
  isChemicalFormula?: boolean;
  sourceIds?: string[];
}

export interface ConceptNode {
  label: string;
  detail: string;
  children?: string[];
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface PracticeExercise {
  prompt: string;
  hint: string;
  solution: string;
  cognitiveLevel?: CognitiveLevel;
}

export interface LessonImage {
  src: string;
  title: string;
  caption: string;
}

export interface Lesson {
  id: string;
  grade: Grade;
  moduleId: string;
  profile: AcademicProfile;
  domain: ChemistryDomain;
  title: string;
  introQuestion?: string;
  importance?: string;
  heroImage?: string;
  visualGallery?: LessonImage[];
  recommendedGameIds?: string[];
  competencies: string[];
  objectives: string[];
  keywords: string[];
  theory: string[];
  classifications: { title: string; items: string[] }[];
  formulas: { label: string; latex: string; note?: string }[];
  physicalProperties: string[];
  chemicalProperties: string[];
  balancedEquations: { description: string; latex: string }[];
  conceptScheme: ConceptNode[];
  comparisonTable: ComparisonTable;
  scientificModelNote: string;
  everydayUses: string[];
  didYouKnow: string;
  workedExamples?: {
    title: string;
    statement: string;
    steps: string[];
    result: string;
  }[];
  exercises: PracticeExercise[];
  summary: string[];
  bacTakeaways?: string[];
  questions: Question[];
  sources: Source[];
  reviewStatus: 'draft' | 'reviewed';
  estimatedMinutes: number;
}

export type MediaResourceType =
  | 'google-doc'
  | 'google-slides'
  | 'word'
  | 'powerpoint'
  | 'pdf'
  | 'video'
  | 'worksheet'
  | 'infographic'
  | 'game'
  | 'link';

export type MediaLibraryCategory =
  | 'Videoclipuri educaționale proprii'
  | 'Prezentări didactice'
  | 'Lecții digitale'
  | 'Documente'
  | 'Fișe de lucru'
  | 'Infografice'
  | 'Evaluări'
  | 'Jocuri educaționale'
  | 'Resurse suplimentare';

export interface MediaResource {
  id: string;
  title: string;
  category: MediaLibraryCategory;
  type: MediaResourceType;
  url: string;
  author: string;
  isOriginalAuthor: boolean;
  grade: Grade;
  moduleId: string;
  lessonId: string;
  topic: string;
  description: string;
  didacticObjective: string;
  duration?: string;
  thumbnailUrl?: string;
  embeddable?: boolean;
  downloadUrl?: string;
  formatLabel?: string;
  status: 'Integrat' | 'Necesită link/fișier manual';
  createdAt?: string;
}

export interface CurricularModule {
  id: string;
  grade: Grade;
  order: number;
  title: string;
  domain: ChemistryDomain;
  profile: AcademicProfile;
  description: string;
  curriculumNote: string;
  targetLessonsCount: number;
}

export interface Assessment {
  id: string;
  grade: Grade;
  moduleId: string;
  domain: ChemistryDomain;
  profile: AcademicProfile;
  title: string;
  instructions: string;
  durationMinutes: number;
  questions: Question[];
  passingPercentage: number;
  reviewRecommendations: string[];
}

export interface StudentProgress {
  lessonId: string;
  completed: boolean;
  attempts: number;
  bestScore: number;
  updatedAt: string;
}

export interface AssessmentResult {
  assessmentId: string;
  attempts: number;
  bestScore: number;
  lastScore: number;
  updatedAt: string;
}

export interface GameScoreRecord {
  gameId: string;
  bestScore: number;
  plays: number;
  updatedAt: string;
}

export type ElementCategory =
  | 'metale-alcaline'
  | 'metale-alcalino-pamantoase'
  | 'metale-tranzitie'
  | 'metale-post-tranzitie'
  | 'metaloizi'
  | 'nemetale-reactive'
  | 'halogeni'
  | 'gaze-nobile'
  | 'lantanide'
  | 'actinide';

export interface ChemicalElement {
  atomicNumber: number;
  symbol: string;
  nameRo: string;
  atomicMass: string;
  period: number;
  group: number;
  gridRow: number;
  gridCol: number;
  category: ElementCategory;
  electronConfig: string;
  electronegativity: number | null;
  oxidationStates: string;
  stateAt25C: 'Solid' | 'Lichid' | 'Gaz';
  bacNote: string;
  generalProperties: string;
  naturalOccurrence: string;
  uses: string;
  biologicalImportance: string;
}

export interface FormulaItem {
  id: string;
  title: string;
  category: 'Stoichiometrie' | 'Soluții' | 'Termochimie și cinetică' | 'Chimia anorganică' | 'Chimia organică';
  grade: Grade;
  latex: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  example: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  grade: Grade | 'Toate';
  domain: string;
  definition: string;
  exampleFormula?: string;
  lessonId?: string;
}

export interface VirtualLabResource {
  id: string;
  title: string;
  provider: string;
  theme:
    | 'Structura atomului'
    | 'Sistemul periodic'
    | 'Structura moleculelor'
    | 'Legături chimice'
    | 'Echilibrarea ecuațiilor'
    | 'Proprietățile generale ale substanțelor';
  recommendedGrades: Grade[];
  objective: string;
  usageDescription: string;
  language: string;
  url: string;
  allowEmbed: boolean;
  safetyNote: string;
}

export interface SynthesisSheet {
  id: string;
  grade: Grade;
  title: string;
  domain: ChemistryDomain;
  profile: AcademicProfile;
  keyPoints: string[];
  keyFormulas: { label: string; latex: string }[];
  quickTable: ComparisonTable;
  commonMistakes: string[];
}

export interface OfficialResource {
  id: string;
  title: string;
  category: 'Curriculum și ANCE' | 'Manuale digitale' | 'Lecții video oficiale' | 'Jocuri externe (RO)' | 'Platforme educaționale și jocuri';
  institution: string;
  grades: Grade[];
  description: string;
  url: string;
  verifiedAt: string;
}

export interface MigrationItem {
  id: string;
  category: 'Lecție' | 'Evaluare' | 'Fișă de sinteză' | 'Joc / Resursă';
  grade: Grade;
  title: string;
  sourceUrl: string;
  status: 'Integrat' | 'Pentru import ulterior';
  note: string;
}

export interface EducationalGameMeta {
  id: string;
  number: number;
  title: string;
  gradeFocus: string;
  pedagogicalObjective: string;
  rules: string[];
  maxScore: number;
}

export type PlatformActivityType =
  | 'Jocuri educaționale'
  | 'Teste interactive'
  | 'Lecții video'
  | 'Simulări virtuale';

export type PlatformAccessType =
  | 'Accesibil fără cont'
  | 'Elevii joacă cu PIN / profesorul cu cont'
  | 'Necesită verificare manuală';

export type PlatformVerificationStatus =
  | 'Verificat (HTTP 200)'
  | 'Protecție Cloudflare / verificare manuală'
  | 'Cont profesor necesar pentru lansare';

export interface PlatformActivity {
  id: string;
  platformId: string;
  platformName: string;
  title: string;
  topic: string;
  grades: Grade[];
  domains: ChemistryDomain[];
  activityType: PlatformActivityType;
  difficulty: Difficulty;
  language: 'Română' | 'Engleză';
  url: string;
  accessType: PlatformAccessType;
  verificationStatus: PlatformVerificationStatus;
  description: string;
  lessonIds: string[];
}

export interface EducationalPlatformInfo {
  id: string;
  name: string;
  domainHost: string;
  subtitle: string;
  topicsSummary: string;
  buttonLabel: string;
  collectionUrl: string | null;
  collectionLabel: string;
  hasOpenCollection: boolean;
  collectionAccessNote: string;
  collectionVerificationStatus: PlatformVerificationStatus;
  grades: Grade[];
  domains: ChemistryDomain[];
  activityTypes: PlatformActivityType[];
}


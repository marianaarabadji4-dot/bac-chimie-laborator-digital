import { AssessmentResult, GameScoreRecord, StudentProgress } from '../types';

const KEYS = {
  LESSON_PROGRESS: 'labbac_chimie_lesson_progress_v1',
  ASSESSMENT_RESULTS: 'labbac_chimie_assessment_results_v1',
  GAME_SCORES: 'labbac_chimie_game_scores_v1',
  THEME: 'labbac_chimie_theme_v1',
  BOOKMARKS: 'labbac_chimie_bookmarks_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorăm erorile de cotă în modul privat
  }
}

export function loadLessonProgress(): Record<string, StudentProgress> {
  return safeRead<Record<string, StudentProgress>>(KEYS.LESSON_PROGRESS, {});
}

export function saveLessonProgress(data: Record<string, StudentProgress>): void {
  safeWrite(KEYS.LESSON_PROGRESS, data);
}

export function loadAssessmentResults(): Record<string, AssessmentResult> {
  return safeRead<Record<string, AssessmentResult>>(KEYS.ASSESSMENT_RESULTS, {});
}

export function saveAssessmentResults(data: Record<string, AssessmentResult>): void {
  safeWrite(KEYS.ASSESSMENT_RESULTS, data);
}

export function loadGameScores(): Record<string, GameScoreRecord> {
  return safeRead<Record<string, GameScoreRecord>>(KEYS.GAME_SCORES, {});
}

export function saveGameScores(data: Record<string, GameScoreRecord>): void {
  safeWrite(KEYS.GAME_SCORES, data);
}

export function loadBookmarks(): string[] {
  return safeRead<string[]>(KEYS.BOOKMARKS, []);
}

export function saveBookmarks(ids: string[]): void {
  safeWrite(KEYS.BOOKMARKS, ids);
}

export function loadThemePreference(): 'light' | 'dark' {
  try {
    const val = window.localStorage.getItem(KEYS.THEME);
    if (val === 'light' || val === 'dark') return val;
    return 'dark';
  } catch {
    return 'dark';
  }
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  try {
    window.localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

export function clearAllStudentData(): void {
  try {
    window.localStorage.removeItem(KEYS.LESSON_PROGRESS);
    window.localStorage.removeItem(KEYS.ASSESSMENT_RESULTS);
    window.localStorage.removeItem(KEYS.GAME_SCORES);
    window.localStorage.removeItem(KEYS.BOOKMARKS);
  } catch {
    // ignore
  }
}

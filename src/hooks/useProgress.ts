import { useCallback, useEffect, useState } from 'react';
import { AssessmentResult, GameScoreRecord, StudentProgress } from '../types';
import {
  clearAllStudentData,
  loadAssessmentResults,
  loadBookmarks,
  loadGameScores,
  loadLessonProgress,
  saveAssessmentResults,
  saveBookmarks,
  saveGameScores,
  saveLessonProgress,
} from '../utils/storage';

const PROGRESS_EVENT = 'labbac_progress_updated';

function emitProgressEvent() {
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

export function useProgress() {
  const [lessonProgress, setLessonProgress] = useState<Record<string, StudentProgress>>(() =>
    loadLessonProgress()
  );
  const [assessmentResults, setAssessmentResults] = useState<Record<string, AssessmentResult>>(() =>
    loadAssessmentResults()
  );
  const [gameScores, setGameScores] = useState<Record<string, GameScoreRecord>>(() =>
    loadGameScores()
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());

  const syncFromStorage = useCallback(() => {
    setLessonProgress(loadLessonProgress());
    setAssessmentResults(loadAssessmentResults());
    setGameScores(loadGameScores());
    setBookmarks(loadBookmarks());
  }, []);

  useEffect(() => {
    window.addEventListener(PROGRESS_EVENT, syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, syncFromStorage);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, [syncFromStorage]);

  const recordLessonResult = useCallback((lessonId: string, scorePercentage: number, completed = true) => {
    const current = loadLessonProgress();
    const existing = current[lessonId];
    const next: Record<string, StudentProgress> = {
      ...current,
      [lessonId]: {
        lessonId,
        completed: completed || Boolean(existing?.completed),
        attempts: (existing?.attempts ?? 0) + 1,
        bestScore: Math.max(existing?.bestScore ?? 0, scorePercentage),
        updatedAt: new Date().toISOString(),
      },
    };
    saveLessonProgress(next);
    setLessonProgress(next);
    emitProgressEvent();
  }, []);

  const markLessonCompleted = useCallback((lessonId: string, completed: boolean) => {
    const current = loadLessonProgress();
    const existing = current[lessonId];
    const next: Record<string, StudentProgress> = {
      ...current,
      [lessonId]: {
        lessonId,
        completed,
        attempts: existing?.attempts ?? 0,
        bestScore: existing?.bestScore ?? 0,
        updatedAt: new Date().toISOString(),
      },
    };
    saveLessonProgress(next);
    setLessonProgress(next);
    emitProgressEvent();
  }, []);

  const recordAssessmentResult = useCallback((assessmentId: string, scorePercentage: number) => {
    const current = loadAssessmentResults();
    const existing = current[assessmentId];
    const next: Record<string, AssessmentResult> = {
      ...current,
      [assessmentId]: {
        assessmentId,
        attempts: (existing?.attempts ?? 0) + 1,
        bestScore: Math.max(existing?.bestScore ?? 0, scorePercentage),
        lastScore: scorePercentage,
        updatedAt: new Date().toISOString(),
      },
    };
    saveAssessmentResults(next);
    setAssessmentResults(next);
    emitProgressEvent();
  }, []);

  const recordGameScore = useCallback((gameId: string, score: number) => {
    const current = loadGameScores();
    const existing = current[gameId];
    const next: Record<string, GameScoreRecord> = {
      ...current,
      [gameId]: {
        gameId,
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        plays: (existing?.plays ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      },
    };
    saveGameScores(next);
    setGameScores(next);
    emitProgressEvent();
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    const current = loadBookmarks();
    const next = current.includes(lessonId)
      ? current.filter((id) => id !== lessonId)
      : [...current, lessonId];
    saveBookmarks(next);
    setBookmarks(next);
    emitProgressEvent();
  }, []);

  const resetAllProgress = useCallback(() => {
    clearAllStudentData();
    setLessonProgress({});
    setAssessmentResults({});
    setGameScores({});
    setBookmarks([]);
    emitProgressEvent();
  }, []);

  return {
    lessonProgress,
    assessmentResults,
    gameScores,
    bookmarks,
    recordLessonResult,
    markLessonCompleted,
    recordAssessmentResult,
    recordGameScore,
    toggleBookmark,
    resetAllProgress,
  };
}

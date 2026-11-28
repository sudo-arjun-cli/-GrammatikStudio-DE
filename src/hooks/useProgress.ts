import { useCallback, useEffect, useState } from 'react';
import type { UserProgress } from '../types/grammar';

const STORAGE_KEY = 'grammatikstudio_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedChecklistIds: [],
  exerciseHistory: {},
  mistakeQueue: {},
  bookmarkedExamples: [],
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedChecklistIds: Array.isArray(parsed.completedChecklistIds) ? parsed.completedChecklistIds : [],
      exerciseHistory: parsed.exerciseHistory && typeof parsed.exerciseHistory === 'object' ? parsed.exerciseHistory : {},
      mistakeQueue: parsed.mistakeQueue && typeof parsed.mistakeQueue === 'object' ? parsed.mistakeQueue : {},
      bookmarkedExamples: Array.isArray(parsed.bookmarkedExamples) ? parsed.bookmarkedExamples : [],
      lastVisitedTopicId: parsed.lastVisitedTopicId,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const toggleChecklistItem = useCallback((checklistId: string) => {
    setProgress(prev => {
      const exists = prev.completedChecklistIds.includes(checklistId);
      const completedChecklistIds = exists
        ? prev.completedChecklistIds.filter(id => id !== checklistId)
        : [...prev.completedChecklistIds, checklistId];
      return { ...prev, completedChecklistIds };
    });
  }, []);

  const recordExerciseAttempt = useCallback((topicId: string, exerciseId: string, isCorrect: boolean) => {
    setProgress(prev => {
      const prevRec = prev.exerciseHistory[exerciseId] || { correct: 0, wrong: 0, lastCorrect: false, topicId };
      const nextRec = {
        topicId,
        correct: prevRec.correct + (isCorrect ? 1 : 0),
        wrong: prevRec.wrong + (isCorrect ? 0 : 1),
        lastCorrect: isCorrect,
      };
      const prevQueue = prev.mistakeQueue[topicId] || [];
      const nextQueue = isCorrect
        ? prevQueue.filter(id => id !== exerciseId)
        : prevQueue.includes(exerciseId) ? prevQueue : [...prevQueue, exerciseId];

      return {
        ...prev,
        exerciseHistory: { ...prev.exerciseHistory, [exerciseId]: nextRec },
        mistakeQueue: { ...prev.mistakeQueue, [topicId]: nextQueue },
      };
    });
  }, []);

  const toggleBookmark = useCallback((exampleId: string) => {
    setProgress(prev => {
      const exists = prev.bookmarkedExamples.includes(exampleId);
      const bookmarkedExamples = exists
        ? prev.bookmarkedExamples.filter(id => id !== exampleId)
        : [...prev.bookmarkedExamples, exampleId];
      return { ...prev, bookmarkedExamples };
    });
  }, []);

  const setLastVisitedTopic = useCallback((topicId: string) => {
    setProgress(prev => (prev.lastVisitedTopicId === topicId ? prev : { ...prev, lastVisitedTopicId: topicId }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const importProgress = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserProgress>;
      if (!parsed || typeof parsed !== 'object') return false;
      setProgress({
        completedChecklistIds: Array.isArray(parsed.completedChecklistIds) ? parsed.completedChecklistIds : [],
        exerciseHistory: parsed.exerciseHistory || {},
        mistakeQueue: parsed.mistakeQueue || {},
        bookmarkedExamples: Array.isArray(parsed.bookmarkedExamples) ? parsed.bookmarkedExamples : [],
        lastVisitedTopicId: parsed.lastVisitedTopicId,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    progress,
    toggleChecklistItem,
    recordExerciseAttempt,
    toggleBookmark,
    setLastVisitedTopic,
    resetProgress,
    importProgress,
  };
}

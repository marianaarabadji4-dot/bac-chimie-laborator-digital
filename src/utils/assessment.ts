import { Question } from '../types';
import {
  compareChemicalFormula,
  compareNumericalAnswer,
  normalizeShortText,
} from './chemistry';

export function calculatePercentage(
  earnedPoints: number,
  totalPoints: number
): number {
  if (totalPoints <= 0) return 0;
  return Math.min(
    100,
    Math.max(0, Math.round((earnedPoints / totalPoints) * 100))
  );
}

export type AnswerValue =
  | string
  | string[]
  | number
  | boolean
  | Record<string, string>
  | undefined;

export interface EvaluatedItem {
  question: Question;
  isCorrect: boolean;
  earnedPoints: number;
  isAnswered: boolean;
}

export function isQuestionAnswered(question: Question, answer: AnswerValue): boolean {
  if (answer === undefined || answer === null) return false;
  switch (question.type) {
    case 'single-choice':
    case 'short-answer':
      return typeof answer === 'string' && answer.trim().length > 0;
    case 'numerical':
      return (typeof answer === 'number' && !Number.isNaN(answer)) ||
        (typeof answer === 'string' && answer.trim().length > 0);
    case 'true-false':
      return typeof answer === 'boolean';
    case 'multiple-choice':
      return Array.isArray(answer) && answer.length > 0;
    case 'ordering':
      return Array.isArray(answer) && answer.length > 0;
    case 'matching':
      return (
        typeof answer === 'object' &&
        !Array.isArray(answer) &&
        Object.keys(answer).length === (question.matchingPairs?.length ?? 0) &&
        Object.values(answer).every((v) => v && v.trim().length > 0)
      );
    default:
      return false;
  }
}

export function evaluateQuestion(question: Question, answer: AnswerValue): EvaluatedItem {
  const isAnswered = isQuestionAnswered(question, answer);
  if (!isAnswered) {
    return { question, isCorrect: false, earnedPoints: 0, isAnswered: false };
  }

  let isCorrect = false;

  switch (question.type) {
    case 'single-choice': {
      isCorrect = String(answer) === String(question.correctAnswer);
      break;
    }
    case 'true-false': {
      isCorrect = Boolean(answer) === Boolean(question.correctAnswer);
      break;
    }
    case 'multiple-choice': {
      const userArr = Array.isArray(answer) ? [...answer].sort() : [];
      const expectedArr = Array.isArray(question.correctAnswer)
        ? [...question.correctAnswer].map(String).sort()
        : [];
      isCorrect =
        userArr.length === expectedArr.length &&
        userArr.every((v, idx) => v === expectedArr[idx]);
      break;
    }
    case 'ordering': {
      const userArr = Array.isArray(answer) ? answer : [];
      const expectedArr = Array.isArray(question.correctAnswer)
        ? question.correctAnswer.map(String)
        : [];
      isCorrect =
        userArr.length === expectedArr.length &&
        userArr.every((v, idx) => v === expectedArr[idx]);
      break;
    }
    case 'matching': {
      const userMap = (typeof answer === 'object' && !Array.isArray(answer) ? answer : {}) as Record<
        string,
        string
      >;
      const expectedMap = (
        typeof question.correctAnswer === 'object' && !Array.isArray(question.correctAnswer)
          ? question.correctAnswer
          : {}
      ) as Record<string, string>;
      const keys = Object.keys(expectedMap);
      isCorrect =
        keys.length > 0 && keys.every((k) => userMap[k] === expectedMap[k]);
      break;
    }
    case 'numerical': {
      const expectedNum = Number(question.correctAnswer);
      isCorrect = compareNumericalAnswer(
        answer as string | number,
        expectedNum,
        question.tolerance ?? 0.05
      );
      break;
    }
    case 'short-answer': {
      const strAns = String(answer ?? '');
      if (question.isChemicalFormula) {
        isCorrect = compareChemicalFormula(strAns, String(question.correctAnswer));
      } else {
        const accepted = String(question.correctAnswer)
          .split('|')
          .map((item) => normalizeShortText(item));
        isCorrect = accepted.includes(normalizeShortText(strAns));
      }
      break;
    }
  }

  return {
    question,
    isCorrect,
    earnedPoints: isCorrect ? question.points : 0,
    isAnswered: true,
  };
}

export function analyzeWeakDomains(items: EvaluatedItem[]): string[] {
  const weakSet = new Set<string>();
  for (const item of items) {
    if (!item.isCorrect) {
      if (item.question.topicTag) {
        weakSet.add(item.question.topicTag);
      } else if (item.question.cognitiveLevel) {
        weakSet.add(item.question.cognitiveLevel);
      }
    }
  }
  return Array.from(weakSet);
}

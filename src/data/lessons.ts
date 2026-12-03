import { Lesson } from '../types';
import { LESSONS_GRADE_10 } from './lessons10';
import { LESSONS_GRADE_10_EXTRA } from './lessons10Extra';
import { LESSONS_GRADE_10_PART1 } from './lessons10Part1';
import { LESSONS_GRADE_10_PART2 } from './lessons10Part2';
import { LESSONS_GRADE_11 } from './lessons11';
import { LESSONS_GRADE_11_EXTRA } from './lessons11Extra';
import { LESSONS_GRADE_11_PART1 } from './lessons11Part1';
import { LESSONS_GRADE_11_PART2 } from './lessons11Part2';
import { LESSONS_GRADE_11_PART3 } from './lessons11Part3';
import { LESSONS_GRADE_12 } from './lessons12';
import { LESSONS_GRADE_12_EXTRA } from './lessons12Extra';
import { LESSONS_GRADE_12_PART1 } from './lessons12Part1';
import { LESSONS_GRADE_12_PART2 } from './lessons12Part2';

export const LESSONS: Lesson[] = [
  ...LESSONS_GRADE_10,
  ...LESSONS_GRADE_10_EXTRA,
  ...LESSONS_GRADE_10_PART1,
  ...LESSONS_GRADE_10_PART2,
  ...LESSONS_GRADE_11,
  ...LESSONS_GRADE_11_EXTRA,
  ...LESSONS_GRADE_11_PART1,
  ...LESSONS_GRADE_11_PART2,
  ...LESSONS_GRADE_11_PART3,
  ...LESSONS_GRADE_12,
  ...LESSONS_GRADE_12_EXTRA,
  ...LESSONS_GRADE_12_PART1,
  ...LESSONS_GRADE_12_PART2,
];

export function getLessonById(id: string): Lesson | undefined {
  if (!id) return undefined;
  let normalized = id.trim();
  try {
    normalized = decodeURIComponent(normalized).trim();
  } catch {
    // Keep original trimmed value if URI decoding fails
  }
  const exact = LESSONS.find((l) => l.id === normalized);
  if (exact) return exact;
  const lower = normalized.toLowerCase();
  return LESSONS.find((l) => l.id.toLowerCase() === lower);
}

export function getLessonsByGrade(grade: 10 | 11 | 12): Lesson[] {
  return LESSONS.filter((l) => l.grade === grade);
}


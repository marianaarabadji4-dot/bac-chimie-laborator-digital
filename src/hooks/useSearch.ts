import { useMemo } from 'react';
import { ELEMENTS } from '../data/elements';
import { FORMULA_LIBRARY } from '../data/formulas';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { LESSONS } from '../data/lessons';
import { ASSESSMENTS } from '../data/assessments';

export interface SearchResultItem {
  id: string;
  type: 'Lecție' | 'Evaluare' | 'Element chimic' | 'Formulă' | 'Dicționar';
  title: string;
  subtitle: string;
  route: string;
}

export function useSearch(query: string): SearchResultItem[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: SearchResultItem[] = [];

    for (const lesson of LESSONS) {
      if (
        lesson.title.toLowerCase().includes(q) ||
        lesson.keywords.some((k) => k.toLowerCase().includes(q))
      ) {
        results.push({
          id: lesson.id,
          type: 'Lecție',
          title: lesson.title,
          subtitle: `Clasa a ${lesson.grade}-a · ${lesson.profile}`,
          route: `/lectie/${lesson.id}`,
        });
      }
    }

    for (const assessment of ASSESSMENTS) {
      if (assessment.title.toLowerCase().includes(q)) {
        results.push({
          id: assessment.id,
          type: 'Evaluare',
          title: assessment.title,
          subtitle: `Clasa a ${assessment.grade}-a · ${assessment.questions.length} itemi`,
          route: `/evaluari?id=${assessment.id}`,
        });
      }
    }

    for (const el of ELEMENTS) {
      if (
        el.nameRo.toLowerCase().includes(q) ||
        el.symbol.toLowerCase() === q ||
        String(el.atomicNumber) === q
      ) {
        results.push({
          id: `el-${el.atomicNumber}`,
          type: 'Element chimic',
          title: `${el.symbol} — ${el.nameRo} (Z = ${el.atomicNumber})`,
          subtitle: `Perioada ${el.period} · Grupa ${el.group} · ${el.atomicMass}`,
          route: `/chimie-anorganica?element=${el.atomicNumber}`,
        });
      }
    }

    for (const f of FORMULA_LIBRARY) {
      if (
        f.title.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
      ) {
        results.push({
          id: f.id,
          type: 'Formulă',
          title: f.title,
          subtitle: `${f.category} · Clasa a ${f.grade}-a`,
          route: `/formule`,
        });
      }
    }

    for (const g of GLOSSARY_ENTRIES) {
      if (
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q)
      ) {
        results.push({
          id: g.id,
          type: 'Dicționar',
          title: g.term,
          subtitle: g.domain,
          route: `/dictionar?q=${encodeURIComponent(g.term)}`,
        });
      }
    }

    return results.slice(0, 12);
  }, [query]);
}

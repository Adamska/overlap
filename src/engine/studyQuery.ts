import type { ChapterId, Study } from '@/types/atlas';
import { overlapCoefficient, resolveEffect } from './statistics';

export type StudySort = 'reading' | 'largest' | 'smallest';

/**
 * Overlap used to rank findings by size. Studies reported as gaps between averages have no
 * overlap figure and always sort after the others.
 */
export function sortableOverlap(study: Study): number | null {
  const resolved = resolveEffect(study.effect);
  return resolved ? overlapCoefficient(resolved.d, resolved.sdRatio) : null;
}

const normalise = (text: string): string => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function queryStudies(
  all: readonly Study[],
  chapter: ChapterId | 'all',
  search: string,
  sort: StudySort,
): Study[] {
  const terms = normalise(search).split(/\s+/).filter(Boolean);
  const matches = all.filter((study) => {
    if (terms.length === 0 && chapter !== 'all' && study.chapter !== chapter) return false;
    if (terms.length === 0) return true;
    const haystack = normalise(
      [
        study.topic,
        study.headline,
        study.context,
        study.citation.authors,
        study.citation.journal,
      ].join(' '),
    );
    return terms.every((term) => haystack.includes(term));
  });
  if (sort === 'reading') return matches;
  const direction = sort === 'largest' ? 1 : -1;
  return [...matches].sort((a, b) => {
    const left = sortableOverlap(a);
    const right = sortableOverlap(b);
    if (left === null) return right === null ? 0 : 1;
    if (right === null) return -1;
    return direction * (left - right);
  });
}

import { resolveEffect } from '@/engine/statistics';
import type { Chapter, ChapterId, Study } from '@/types/atlas';
import { clockStudies } from './studies/clocks';
import { cognitionStudies } from './studies/cognition';
import { cultureStudies } from './studies/culture';
import { distressStudies } from './studies/distress';
import { medicineStudies } from './studies/medicine';
import { mortalityStudies } from './studies/mortality';
import { performanceStudies } from './studies/performance';
import { personalityStudies } from './studies/personality';
import { sensesStudies } from './studies/senses';
import { workStudies } from './studies/work';

export const chapters: readonly Chapter[] = [
  {
    id: 'physiology',
    numeral: 'I',
    title: 'Body and medicine',
    summary:
      'Physiology, internal clocks and medicine: where anatomy and chemistry differ, and where medicine forgot to check.',
  },
  {
    id: 'psychology',
    numeral: 'II',
    title: 'Mind and stress',
    summary:
      'Personality, cognition and distress: a few sturdy differences, many small ones, and one enormous shared middle.',
  },
  {
    id: 'society',
    numeral: 'III',
    title: 'Work and culture',
    summary:
      'Pay, time, choices and survival: the gaps that institutions build, and the ones that flip when the rules change.',
  },
];

/** Reading order inside each chapter: the most relatable finding first. */
export const studies: readonly Study[] = [
  ...clockStudies,
  ...performanceStudies,
  ...sensesStudies,
  ...medicineStudies,
  ...personalityStudies,
  ...cognitionStudies,
  ...distressStudies,
  ...workStudies,
  ...cultureStudies,
  ...mortalityStudies,
];

export const DEFAULT_STUDY_ID = 'thermal-comfort';

const index = new Map<string, Study>(studies.map((study) => [study.id, study]));

export function studyById(id: string): Study {
  const study = index.get(id);
  if (!study) throw new Error(`Unknown study: ${id}`);
  return study;
}

export function chapterById(id: ChapterId): Chapter {
  const chapter = chapters.find((entry) => entry.id === id);
  if (!chapter) throw new Error(`Unknown chapter: ${id}`);
  return chapter;
}

export interface ContinuumEntry {
  id: string;
  d: number;
}

/**
 * Every study that can be drawn as two curves, ordered from the most alike to the most
 * different. The continuum state of the sculpture gives each one a cluster.
 */
export const CONTINUUM: readonly ContinuumEntry[] = studies
  .flatMap((study) => {
    const resolved = resolveEffect(study.effect);
    return resolved ? [{ id: study.id, d: resolved.d }] : [];
  })
  .sort((a, b) => Math.abs(a.d) - Math.abs(b.d));

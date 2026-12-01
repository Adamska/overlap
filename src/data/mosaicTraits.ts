import { resolveEffect } from '@/engine/statistics';
import type { MosaicTrait } from '@/types/atlas';
import { studyById } from './studies';

const TRAITS: readonly Omit<MosaicTrait, 'd'>[] = [
  { id: 'grip', label: 'Grip strength', low: 'weaker', high: 'stronger', studyId: 'grip-strength' },
  {
    id: 'interests',
    label: 'Things or people',
    low: 'things',
    high: 'people',
    studyId: 'interests',
  },
  { id: 'pain', label: 'Pain sensitivity', low: 'less', high: 'more', studyId: 'pain-sensitivity' },
  {
    id: 'agreeableness',
    label: 'Agreeableness',
    low: 'blunt',
    high: 'accommodating',
    studyId: 'agreeableness',
  },
  {
    id: 'rotation',
    label: 'Mental rotation',
    low: 'lower',
    high: 'higher',
    studyId: 'mental-rotation',
  },
  {
    id: 'worry',
    label: 'Tendency to worry',
    low: 'calmer',
    high: 'more worried',
    studyId: 'neuroticism',
  },
  {
    id: 'fluency',
    label: 'Verbal fluency',
    low: 'fewer words',
    high: 'more words',
    studyId: 'verbal-fluency',
  },
  { id: 'maths', label: 'Maths score', low: 'lower', high: 'higher', studyId: 'maths-performance' },
];

/** Eight traits, largest difference first, each taking its effect size from its source study. */
export const MOSAIC_TRAITS: readonly MosaicTrait[] = TRAITS.map((trait) => ({
  ...trait,
  d: resolveEffect(studyById(trait.studyId).effect)?.d ?? 0,
}));

import { resolveEffect, type ResolvedEffect } from '@/engine/statistics';
import { studyById } from './studies';

export interface HeroStep {
  eyebrow: string;
  title: string;
  body: string;
  studyId: string | null;
}

export const HERO_STEPS: readonly HeroStep[] = [
  {
    eyebrow: 'An atlas of women, men and the ground they share',
    title: 'Overlap',
    body: 'Each cluster of light is one peer-reviewed study: gold for women, verdigris for men, pearl where the two cannot be told apart. Hover a cluster to name it, click to open it.',
    studyId: null,
  },
  {
    eyebrow: 'How to read a difference',
    title: 'Every point of light is a person.',
    body: 'Line 4,000 people up by any trait and two hills appear, one for women and one for men. The pearl zone is everyone who has a statistical twin in the other group. This is the size of a typical psychological difference.',
    studyId: 'gender-similarities',
  },
  {
    eyebrow: 'The widest gap in the atlas',
    title: 'Some differences are large.',
    body: 'Grip strength at age twenty. The hills pull far apart, the men’s one broader than the women’s, and still they touch.',
    studyId: 'grip-strength',
  },
  {
    eyebrow: 'The narrowest',
    title: 'Most are not.',
    body: 'Mathematics scores for seven million pupils: two hills that are, for every practical purpose, one. Reading the size of the pearl zone is the only skill this atlas asks of you.',
    studyId: 'maths-performance',
  },
];

/** What the sculpture shows at each step; null while the continuum is on screen. */
export const HERO_VISUALS: readonly (ResolvedEffect | null)[] = HERO_STEPS.map((step) =>
  step.studyId ? resolveEffect(studyById(step.studyId).effect) : null,
);

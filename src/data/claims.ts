import type { Claim, ClaimTheme, Verdict } from '@/types/claims';
import { biologyClaims } from './claims/biology';
import { conditionClaims } from './claims/conditions';
import { datingClaims } from './claims/dating';
import { discriminationClaims } from './claims/discrimination';
import { healthClaims } from './claims/health';
import { workClaims } from './claims/work';

export const claims: readonly Claim[] = [
  ...datingClaims,
  ...healthClaims,
  ...conditionClaims,
  ...biologyClaims,
  ...workClaims,
  ...discriminationClaims,
];

export const CLAIM_THEMES: readonly { id: ClaimTheme; label: string }[] = [
  { id: 'dating', label: 'Love and sex' },
  { id: 'health', label: 'Health' },
  { id: 'biology', label: 'Body and brain' },
  { id: 'work', label: 'Work and money' },
  { id: 'discrimination', label: 'Discrimination' },
];

/** The verdict scale, from fully supported to unsupported, with the tone used to draw it. */
export const VERDICTS: Record<Verdict, { label: string; rank: number; blurb: string }> = {
  true: { label: 'True', rank: 5, blurb: 'Strong, consistent evidence supports it.' },
  'mostly-true': {
    label: 'Mostly true',
    rank: 4,
    blurb: 'Supported, with an important qualification.',
  },
  contested: { label: 'Contested', rank: 3, blurb: 'Good studies point in different directions.' },
  'mostly-false': {
    label: 'Mostly false',
    rank: 2,
    blurb: 'A kernel of truth, but wrong as usually stated.',
  },
  false: { label: 'False', rank: 1, blurb: 'The evidence contradicts it.' },
  'no-data': {
    label: 'No good evidence',
    rank: 0,
    blurb: 'Too little research to say either way.',
  },
};

import type { EvidenceStrength } from '@/engine/evidence';

export type Verdict = 'true' | 'mostly-true' | 'contested' | 'mostly-false' | 'false' | 'no-data';

export type ClaimTheme = 'dating' | 'health' | 'biology' | 'work' | 'discrimination';

export interface ClaimSource {
  authors: string;
  year: number;
  journal: string;
  doi: string;
  design: string;
  sample: string;
}

export interface Claim {
  id: string;
  theme: ClaimTheme;
  /** The claim as it is usually heard, phrased so the verdict answers it directly. */
  heard: string;
  verdict: Verdict;
  /** One plain sentence carrying the verified figure. */
  truth: string;
  /** What the second source or a closer reading adds. */
  detail: string;
  strength: EvidenceStrength;
  source: ClaimSource;
  counter?: ClaimSource;
  caveat: string;
}

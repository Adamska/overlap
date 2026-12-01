import type { ClaimSource } from '@/types/claims';

export const source = (
  authors: string,
  year: number,
  journal: string,
  doi: string,
  design: string,
  sample: string,
): ClaimSource => ({ authors, year, journal, doi, design, sample });

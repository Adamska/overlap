import type { Citation, Study } from '@/types/atlas';

export type EvidenceStrength = 'strong' | 'moderate' | 'limited';

export interface EvidenceGrade {
  strength: EvidenceStrength;
  label: string;
  reason: string;
}

/** Date on which every figure in the dataset was last checked against its source. */
export const DATASET_VERIFIED_ON = '2026-12-01';

const SYNTHESES = new Set<Citation['design']>(['Meta-analysis', 'Systematic review']);
const LARGE_SAMPLE = 10_000;
const FAIR_SAMPLE = 1_000;

/**
 * A transparent, mechanical grade so readers can compare findings at a glance. It rewards
 * pooling many studies and large samples; it does not judge measurement quality or bias.
 */
export function gradeEvidence(citation: Citation): EvidenceGrade {
  if (citation.publication) {
    return {
      strength: 'moderate',
      label: 'Moderate evidence',
      reason: `Reported in a ${citation.publication}, not a peer-reviewed research article; the figures come from large official data.`,
    };
  }
  if (SYNTHESES.has(citation.design)) {
    return {
      strength: 'strong',
      label: 'Strong evidence',
      reason: 'A synthesis that pools many independent studies.',
    };
  }
  const size = citation.sampleSize ?? 0;
  if (
    size >= LARGE_SAMPLE ||
    citation.design === 'Administrative data' ||
    citation.design === 'Registry study'
  ) {
    return {
      strength: 'strong',
      label: 'Strong evidence',
      reason: 'A very large sample or a full population record.',
    };
  }
  if (
    size >= FAIR_SAMPLE ||
    citation.design === 'Time-use surveys' ||
    citation.design === 'Historical demography'
  ) {
    return {
      strength: 'moderate',
      label: 'Moderate evidence',
      reason: 'One study with a sizeable sample. Worth confirming elsewhere.',
    };
  }
  return {
    strength: 'limited',
    label: 'Limited evidence',
    reason: 'One study with a small sample. Treat as a lead, not a settled fact.',
  };
}

export const gradeStudy = (study: Study): EvidenceGrade => gradeEvidence(study.citation);

/** APA-style reference for the copy button. */
export function formatReference(citation: Citation): string {
  return `${citation.authors} (${citation.year}). ${citation.title}. ${citation.journal}. https://doi.org/${citation.doi}`;
}

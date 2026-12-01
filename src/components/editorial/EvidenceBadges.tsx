import { DATASET_VERIFIED_ON, gradeStudy } from '@/engine/evidence';
import { formatCount } from '@/engine/translate';
import type { Study } from '@/types/atlas';

const VERIFIED_LABEL = new Date(`${DATASET_VERIFIED_ON}T12:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const BASIS_LABEL = {
  reported: 'Effect size reported by the authors',
  derived: 'Effect size derived from published figures',
} as const;

function Badge({
  children,
  title,
  accent = false,
}: {
  children: React.ReactNode;
  title?: string;
  accent?: boolean;
}) {
  return (
    <li
      title={title}
      className={`rounded-full border px-3 py-1 text-[11px] whitespace-nowrap ${
        accent ? 'border-white/30 text-alabaster' : 'border-white/12 text-alabaster/75'
      }`}
    >
      {children}
    </li>
  );
}

function effectBadge(study: Study): string {
  if (study.effect.kind === 'distribution') return BASIS_LABEL[study.effect.basis];
  if (study.effect.kind === 'rate')
    return 'Curves model a latent tendency behind two reported rates';
  return 'Reported as a gap between averages, without a spread';
}

export function EvidenceBadges({ study }: { study: Study }) {
  const { citation } = study;
  const grade = gradeStudy(study);
  return (
    <ul aria-label="Evidence" className="flex flex-wrap gap-2">
      <Badge accent title={grade.reason}>
        {grade.label}
      </Badge>
      <Badge accent>{citation.design}</Badge>
      {citation.publication && (
        <Badge accent title="This source has not gone through peer review as a research article.">
          Not peer-reviewed: {citation.publication}
        </Badge>
      )}
      <Badge title={citation.sampleLabel}>
        {citation.sampleSize ? `N = ${formatCount(citation.sampleSize)}` : citation.sampleLabel}
      </Badge>
      <Badge>{citation.countries}</Badge>
      {study.weird && (
        <Badge
          accent
          title="Participants came mostly from Western, educated, industrialised, rich and democratic societies. The finding may not hold elsewhere."
        >
          WEIRD sample
        </Badge>
      )}
      <Badge>{effectBadge(study)}</Badge>
      <Badge title="Every figure was checked against the published source on this date.">
        Checked {VERIFIED_LABEL}
      </Badge>
    </ul>
  );
}

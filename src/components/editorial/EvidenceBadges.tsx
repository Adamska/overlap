import { formatCount } from '@/engine/translate';
import type { Study } from '@/types/atlas';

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
        accent ? 'border-white/30 text-alabaster' : 'border-white/10 text-alabaster/60'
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
  return (
    <ul aria-label="Evidence" className="flex flex-wrap gap-2">
      <Badge accent>{citation.design}</Badge>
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
    </ul>
  );
}

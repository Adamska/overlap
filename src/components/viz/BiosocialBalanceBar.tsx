import type { DriverLevel, EtiologyKey, EtiologyWeights } from '@/types/atlas';

const DRIVERS: readonly { key: EtiologyKey; label: string }[] = [
  { key: 'biology', label: 'Biology' },
  { key: 'culture', label: 'Upbringing and culture' },
  { key: 'structure', label: 'Environment and institutions' },
];

const LEVELS: Record<DriverLevel, { label: string; filled: number }> = {
  major: { label: 'Major role', filled: 3 },
  partial: { label: 'Partial role', filled: 2 },
  minor: { label: 'Minor role', filled: 1 },
  none: { label: 'No clear role', filled: 0 },
};

function LevelDots({ level }: { level: DriverLevel }) {
  const { filled } = LEVELS[level];
  return (
    <span className="flex gap-1" aria-hidden>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={`h-2 w-2 rounded-full ${index < filled ? 'bg-pearl' : 'border border-white/25'}`}
        />
      ))}
    </span>
  );
}

/**
 * Where the evidence points for the origin of a difference, in three plain levels. Each line
 * says why; lines that rest on a specific paper link to it.
 */
export function BiosocialBalanceBar({ etiology }: { etiology: EtiologyWeights }) {
  return (
    <section aria-label="Where the difference comes from">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h4 className="eyebrow">Where it comes from</h4>
        <span className="text-[12px] text-alabaster/65">editorial reading of the evidence</span>
      </div>
      <ul className="flex flex-col gap-4">
        {DRIVERS.map(({ key, label }) => (
          <li key={key} className="border-b border-white/8 pb-4">
            <div className="mb-1.5 flex items-center justify-between gap-4">
              <span className="text-[14px] text-alabaster">{label}</span>
              <span className="flex items-center gap-2 text-[12px] text-alabaster/75">
                {LEVELS[etiology[key]].label}
                <LevelDots level={etiology[key]} />
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-alabaster/80">
              {etiology.rationale[key]}
            </p>
            {etiology.sources?.[key]?.map((source) => (
              <a
                key={source.doi}
                href={`https://doi.org/${source.doi}`}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 mr-3 inline-block text-[12px] text-alabaster/70 underline decoration-white/25 underline-offset-4 hover:text-alabaster"
              >
                {source.label}
              </a>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}

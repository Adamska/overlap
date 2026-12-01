'use client';

import { useState } from 'react';
import type { EtiologyKey, EtiologyWeights } from '@/types/atlas';

const SEGMENTS: readonly { key: EtiologyKey; label: string; tone: string }[] = [
  { key: 'biology', label: 'Biology', tone: 'rgba(243, 241, 236, 0.92)' },
  { key: 'culture', label: 'Upbringing and culture', tone: 'rgba(243, 241, 236, 0.5)' },
  { key: 'structure', label: 'Environment and structure', tone: 'rgba(243, 241, 236, 0.2)' },
];

/**
 * A three-part bar showing where the evidence points for the origin of a difference.
 * The weights are an editorial reading of the literature, not a measured decomposition.
 */
export function BiosocialBalanceBar({ etiology }: { etiology: EtiologyWeights }) {
  const dominant = SEGMENTS.reduce((lead, segment) =>
    etiology[segment.key] > etiology[lead.key] ? segment : lead,
  );
  const [active, setActive] = useState<EtiologyKey | null>(null);
  const shown = active ?? dominant.key;

  return (
    <section aria-label="Where the difference comes from">
      <div className="mb-2 flex items-baseline justify-between">
        <h4 className="eyebrow">Where it comes from</h4>
        <span className="text-[11px] text-alabaster/40">editorial estimate</span>
      </div>

      <div
        className="flex h-2.5 w-full gap-px overflow-hidden rounded-full"
        onMouseLeave={() => setActive(null)}
      >
        {SEGMENTS.map((segment) => (
          <button
            key={segment.key}
            type="button"
            aria-label={`${segment.label}: ${etiology[segment.key]} percent`}
            aria-pressed={shown === segment.key}
            className="h-full transition-[flex-grow,opacity] duration-700 ease-atelier"
            style={{
              flexGrow: Math.max(etiology[segment.key], 0.001),
              flexBasis: 0,
              background: segment.tone,
              opacity: shown === segment.key ? 1 : 0.55,
            }}
            onMouseEnter={() => setActive(segment.key)}
            onFocus={() => setActive(segment.key)}
            onBlur={() => setActive(null)}
          />
        ))}
      </div>

      <div className="mt-2 flex gap-4 text-[11px]">
        {SEGMENTS.map((segment) => (
          <span
            key={segment.key}
            className={`flex items-center gap-1.5 transition-colors duration-300 ${
              shown === segment.key ? 'text-alabaster' : 'text-alabaster/45'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: segment.tone }} />
            {segment.label}
            <span className="tabular">{etiology[segment.key]}%</span>
          </span>
        ))}
      </div>

      <p className="mt-2 min-h-[3.4em] text-[13px] leading-relaxed text-alabaster/70">
        {etiology.rationale[shown]}
      </p>
    </section>
  );
}

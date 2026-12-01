'use client';

import { useMemo, useRef, useState } from 'react';
import { CLAIM_THEMES, claims } from '@/data/claims';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import type { ClaimTheme } from '@/types/claims';
import { ClaimCard, guessMatches, type Guess } from './ClaimCard';
import { VerdictLegend } from './VerdictScale';

const PAGE = 6;
const TABS: readonly { id: ClaimTheme | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  ...CLAIM_THEMES,
];

export function ClaimsSection() {
  const section = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<ClaimTheme | 'all'>('all');
  const [shown, setShown] = useState(PAGE);
  const [guesses, setGuesses] = useState<Record<string, Guess>>({});
  useSectionFocus(section, 'ambient');

  const visible = useMemo(
    () => claims.filter((claim) => theme === 'all' || claim.theme === theme),
    [theme],
  );
  const scored = Object.entries(guesses).flatMap(([id, guess]) => {
    const claim = claims.find((entry) => entry.id === id);
    const outcome = claim ? guessMatches(guess, claim) : null;
    return outcome === null ? [] : [outcome];
  });
  const matched = scored.filter(Boolean).length;

  return (
    <section
      ref={section}
      id="claims"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 py-32 lg:px-12"
    >
      <header className="mb-10 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <p className="eyebrow mb-5">True or false</p>
          <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
            {claims.length} things people say, checked against the research.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/80">
            Guess first, then read the verdict, the figure behind it and the best study on each
            side. Discrimination is checked in both directions.
          </p>
        </div>
        <div className="hairline rounded-sm p-5">
          <p className="eyebrow mb-3">The verdict scale</p>
          <VerdictLegend />
        </div>
      </header>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-4">
        <div role="tablist" aria-label="Themes" className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={theme === tab.id}
              onClick={() => {
                setTheme(tab.id);
                setShown(PAGE);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] transition-colors duration-500 ${
                theme === tab.id
                  ? 'bg-alabaster text-obsidian'
                  : 'hairline text-alabaster/75 hover:text-alabaster'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {scored.length > 0 && (
          <p aria-live="polite" className="tabular text-[13px] text-alabaster/80">
            Your guesses matched the research {matched} out of {scored.length} times
          </p>
        )}
      </div>

      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.slice(0, shown).map((claim) => (
          <ClaimCard
            key={claim.id}
            claim={claim}
            guess={guesses[claim.id]}
            onGuess={(id, guess) => setGuesses((current) => ({ ...current, [id]: guess }))}
          />
        ))}
      </div>

      {visible.length > shown && (
        <button
          type="button"
          onClick={() => setShown((count) => count + PAGE * 2)}
          className="hairline mx-auto mt-10 block rounded-full px-6 py-2.5 text-[13px] text-alabaster/85 transition-colors hover:border-white/40 hover:text-alabaster"
        >
          Show more ({visible.length - shown} left)
        </button>
      )}
    </section>
  );
}

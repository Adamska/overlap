'use client';

import { useState } from 'react';
import { CLAIM_THEMES, VERDICTS } from '@/data/claims';
import type { Claim, ClaimSource } from '@/types/claims';
import { VerdictScale } from './VerdictScale';

export type Guess = 'true' | 'false';

const STRENGTH_LABEL = {
  strong: 'Strong evidence',
  moderate: 'Moderate evidence',
  limited: 'Limited evidence',
} as const;

/** Whether a guess lands on the research's side; contested and unknown claims match neither. */
export function guessMatches(guess: Guess, claim: Claim): boolean | null {
  const rank = VERDICTS[claim.verdict].rank;
  if (rank >= 4) return guess === 'true';
  if (rank === 1 || rank === 2) return guess === 'false';
  return null;
}

function SourceLine({ entry }: { entry: ClaimSource }) {
  const lead = entry.authors.split(',')[0];
  const multiple = entry.authors.includes(',');
  return (
    <li className="text-[12px] leading-relaxed text-alabaster/70">
      {lead}
      {multiple ? ' et al.' : ''} ({entry.year}), <em>{entry.journal.split(',')[0]}</em>. {entry.design},{' '}
      {entry.sample}.{' '}
      <a
        href={`https://doi.org/${entry.doi}`}
        target="_blank"
        rel="noreferrer noopener"
        className="tabular break-all text-alabaster underline decoration-white/30 underline-offset-4 hover:decoration-white"
      >
        doi.org/{entry.doi}
      </a>
    </li>
  );
}

interface ClaimCardProps {
  claim: Claim;
  guess: Guess | undefined;
  onGuess: (id: string, guess: Guess) => void;
}

export function ClaimCard({ claim, guess, onGuess }: ClaimCardProps) {
  const [skipped, setSkipped] = useState(false);
  const revealed = guess !== undefined || skipped;
  const theme = CLAIM_THEMES.find((entry) => entry.id === claim.theme);
  const outcome = guess ? guessMatches(guess, claim) : null;

  return (
    <article className="hairline flex flex-col rounded-sm bg-basalt/90 p-6 lg:p-7">
      <p className="eyebrow mb-3">{theme?.label}</p>
      <h3 className="font-display text-[1.65rem] leading-tight text-balance">“{claim.heard}”</h3>

      {!revealed ? (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] text-alabaster/75">Your guess:</span>
          {(['true', 'false'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onGuess(claim.id, option)}
              className="hairline rounded-full px-4 py-1.5 text-[13px] text-alabaster transition-colors hover:border-white/40 hover:bg-white/5"
            >
              {option === 'true' ? 'True' : 'False'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSkipped(true)}
            className="ml-auto text-[12px] text-alabaster/70 underline-offset-4 hover:text-alabaster hover:underline"
          >
            Just tell me
          </button>
        </div>
      ) : (
        <div className="label-in mt-5 flex flex-1 flex-col gap-4">
          <VerdictScale verdict={claim.verdict} />
          {guess && (
            <p className="text-[12px] text-alabaster/75">
              {outcome === null
                ? 'Neither answer fits: the evidence is not settled.'
                : outcome
                  ? 'Your guess matches the research.'
                  : 'The research says otherwise.'}
            </p>
          )}
          <p className="text-[16px] leading-relaxed text-alabaster">{claim.truth}</p>
          <p className="text-[14px] leading-relaxed text-alabaster/80">{claim.detail}</p>
          <p className="border-l border-white/20 pl-3 text-[13px] leading-relaxed text-alabaster/70">
            {claim.caveat}
          </p>
          <div className="mt-auto border-t border-white/8 pt-3">
            <p className="eyebrow mb-2">{STRENGTH_LABEL[claim.strength]}</p>
            <ul className="flex flex-col gap-1.5">
              <SourceLine entry={claim.source} />
              {claim.counter && <SourceLine entry={claim.counter} />}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

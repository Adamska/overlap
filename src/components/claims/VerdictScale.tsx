import { VERDICTS } from '@/data/claims';
import type { Verdict } from '@/types/claims';

const SCALE: readonly Verdict[] = ['false', 'mostly-false', 'contested', 'mostly-true', 'true'];

/** A five-step bar from false to true, with the verdict lit. "No good evidence" sits apart. */
export function VerdictScale({ verdict }: { verdict: Verdict }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-1 gap-1" aria-hidden>
        {SCALE.map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-700 ${
              step === verdict ? 'bg-pearl shadow-[0_0_12px_rgba(248,250,252,0.7)]' : 'bg-white/12'
            }`}
          />
        ))}
      </div>
      <span
        className={`text-[13px] font-medium whitespace-nowrap ${
          verdict === 'no-data' ? 'text-alabaster/75 italic' : 'text-pearl'
        }`}
      >
        {VERDICTS[verdict].label}
      </span>
    </div>
  );
}

export function VerdictLegend() {
  return (
    <dl className="grid gap-x-8 gap-y-2 text-[13px] sm:grid-cols-2">
      {(Object.keys(VERDICTS) as Verdict[])
        .sort((a, b) => VERDICTS[b].rank - VERDICTS[a].rank)
        .map((verdict) => (
          <div key={verdict} className="flex gap-3">
            <dt className="w-28 shrink-0 text-alabaster">{VERDICTS[verdict].label}</dt>
            <dd className="text-alabaster/70">{VERDICTS[verdict].blurb}</dd>
          </div>
        ))}
    </dl>
  );
}

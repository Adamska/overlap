'use client';

import {
  averageExceeds,
  magnitude,
  overlapCoefficient,
  pairsOutOfHundred,
  resolveEffect,
} from '@/engine/statistics';
import { formatRatio, nounsFor } from '@/engine/translate';
import { GROUP_COLOR } from '@/theme/palette';
import type { Study } from '@/types/atlas';
import { NumberTicker } from '../ui/NumberTicker';

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-6 border-b border-white/8 py-1.5">
      <dt className="text-alabaster/70">{label}</dt>
      <dd className="tabular text-right text-alabaster">{children}</dd>
    </div>
  );
}

/** One number a visitor can carry away, with the statistician's figures folded underneath. */
export function HeadlineStat({ study }: { study: Study }) {
  const { effect } = study;
  const nouns = nounsFor(study);
  const resolved = resolveEffect(effect);

  let value: React.ReactNode;
  let caption: string;
  if (effect.kind === 'distribution') {
    value = (
      <NumberTicker
        value={Math.min(overlapCoefficient(effect.d, effect.sdRatio ?? 1) * 100, 99.4)}
        suffix="%"
      />
    );
    caption = 'of the two groups overlap';
  } else if (effect.kind === 'rate') {
    const leading = effect.women >= effect.men ? 'women' : 'men';
    const ratio =
      Math.max(effect.women, effect.men) / Math.max(Math.min(effect.women, effect.men), 1e-9);
    value = <span className="tabular">{formatRatio(ratio)}×</span>;
    caption = `as common among ${nouns[leading].many}`;
  } else if (effect.composition) {
    const leading = effect.women >= effect.men ? 'women' : 'men';
    value = <NumberTicker value={Math.max(effect.women, effect.men)} suffix="%" />;
    caption = `are ${nouns[leading].many}`;
  } else {
    const leading = effect.women >= effect.men ? 'women' : 'men';
    const ratio =
      Math.max(effect.women, effect.men) / Math.max(Math.min(effect.women, effect.men), 1e-9);
    value = <span className="tabular">{formatRatio(ratio)}×</span>;
    caption = `higher for ${nouns[leading].many}`;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-3">
        <span className="font-mono text-5xl leading-none text-pearl lg:text-6xl">{value}</span>
        <span className="pb-1 text-[14px] text-alabaster/80">{caption}</span>
      </div>
      <details className="group w-full max-w-sm text-[13px]">
        <summary className="cursor-pointer list-none text-alabaster/70 transition-colors hover:text-alabaster [&::-webkit-details-marker]:hidden">
          <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
          For statisticians
        </summary>
        <dl className="mt-2">
          {resolved && (
            <>
              <Detail label="Effect size d">
                {Math.abs(resolved.d).toFixed(2)} · {magnitude(resolved.d)}
              </Detail>
              <Detail label="Out of 100 random pairs">
                <span style={{ color: GROUP_COLOR.women }}>
                  {pairsOutOfHundred(resolved.d).women}
                </span>
                {' : '}
                <span style={{ color: GROUP_COLOR.men }}>{pairsOutOfHundred(resolved.d).men}</span>
              </Detail>
              <Detail label="Cohen's U3">{Math.round(averageExceeds(resolved.d) * 100)}%</Detail>
              {resolved.sdRatio !== 1 && (
                <Detail label="Spread ratio, men to women">{resolved.sdRatio.toFixed(2)}</Detail>
              )}
            </>
          )}
          {effect.kind === 'rate' && (
            <Detail label="Reported rates">
              {(effect.women * 100).toFixed(1)}% · {(effect.men * 100).toFixed(1)}%
            </Detail>
          )}
          {effect.kind === 'gap' && (
            <Detail label={effect.unit}>
              {effect.women} · {effect.men}
            </Detail>
          )}
          {study.uncertainty && <Detail label="Reported uncertainty">{study.uncertainty}</Detail>}
        </dl>
        <p className="mt-2 leading-relaxed text-alabaster/65">{study.effectNote}</p>
      </details>
    </div>
  );
}

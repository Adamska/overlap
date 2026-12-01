'use client';

import { useRef } from 'react';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { combinedSeparation } from '@/engine/statistics';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { useStageAnchor } from '@/hooks/useStageAnchor';
import { MAX_COMBINED_TRAITS, useOverlapStore } from '@/store/useOverlapStore';
import { NumberTicker } from '../ui/NumberTicker';

const AXIS_NAMES = ['across', 'up', 'into the screen'] as const;

function Figure({
  value,
  suffix,
  decimals,
  label,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
}) {
  return (
    <div>
      <dd className="text-4xl leading-none text-pearl lg:text-5xl">
        <NumberTicker value={value} suffix={suffix} decimals={decimals} />
      </dd>
      <dt className="mt-2 text-[13px] leading-snug text-alabaster/75">{label}</dt>
    </div>
  );
}

export function CombineSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const selected = useOverlapStore((state) => state.combineTraits);
  const toggle = useOverlapStore((state) => state.toggleCombineTrait);
  useSectionFocus(section, 'combine');
  useStageAnchor(stage, 'combine');

  const effects = selected.map((id) => MOSAIC_TRAITS.find((trait) => trait.id === id)?.d ?? 0);
  const { distance, overlap, accuracy } = combinedSeparation(effects);
  const full = selected.length >= MAX_COMBINED_TRAITS;

  return (
    <section
      ref={section}
      id="combine"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 py-32 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="eyebrow mb-5">Combining traits</p>
          <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
            One trait overlaps. Three start to separate.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/80">
            Each axis of the cloud is one trait from the atlas. Add a second and a third: every
            person keeps their own scores, and the gold and verdigris clouds drift apart even though
            each single trait still overlaps heavily. Pearl marks people whose combination fits
            either group.
          </p>

          <fieldset className="mt-8">
            <legend className="eyebrow mb-3">Choose up to three traits</legend>
            <div className="flex flex-wrap gap-2">
              {MOSAIC_TRAITS.map((trait) => {
                const index = selected.indexOf(trait.id);
                const active = index >= 0;
                return (
                  <button
                    key={trait.id}
                    type="button"
                    aria-pressed={active}
                    disabled={!active && full}
                    onClick={() => toggle(trait.id)}
                    className={`rounded-full px-4 py-1.5 text-[13px] transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-35 ${
                      active
                        ? 'bg-alabaster text-obsidian'
                        : 'hairline text-alabaster/80 hover:text-alabaster'
                    }`}
                  >
                    {trait.label}
                    {active && (
                      <span className="ml-2 text-[11px] text-obsidian/70">{AXIS_NAMES[index]}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <dl className="mt-10 grid grid-cols-2 gap-8 border-y border-white/8 py-8">
            <Figure
              value={Math.min(overlap * 100, 99.4)}
              suffix="%"
              label="of the two groups overlap across the chosen traits"
            />
            <Figure
              value={accuracy * 100}
              suffix="%"
              label="of people the best possible rule would sort correctly"
            />
          </dl>
          <p className="mt-4 text-[13px] text-alabaster/70">
            Combined distance D ={' '}
            <span className="tabular text-alabaster">{distance.toFixed(2)}</span>, the square root
            of the sum of each trait’s squared effect size.
          </p>

          <p className="mt-8 max-w-xl text-[12px] leading-relaxed text-alabaster/60">
            This is the argument Del Giudice et al. (2016, PNAS) made against the brain-mosaic idea:
            traits that each overlap a lot can still sort people fairly well together. The figures
            assume the traits are independent. Real traits correlate, which can push the true
            separation either way, so treat these numbers as an illustration of the principle.
          </p>
        </div>

        <div ref={stage} className="h-[56vh] min-h-[380px] lg:sticky lg:top-24 lg:h-[76vh]" />
      </div>
    </section>
  );
}

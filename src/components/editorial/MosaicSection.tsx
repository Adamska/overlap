'use client';

import { useRef } from 'react';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { ownSideCount, percentileInGroup, typicalOnEveryTrait } from '@/engine/mosaic';
import { GROUP_NOUN, otherGroup } from '@/engine/translate';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { useStageAnchor } from '@/hooks/useStageAnchor';
import { useOverlapStore } from '@/store/useOverlapStore';
import { GROUP_COLOR } from '@/theme/palette';
import type { Group } from '@/types/atlas';
import { NumberTicker } from '../ui/NumberTicker';
import { MosaicConstellation } from '../viz/MosaicConstellation';

const GROUPS: readonly Group[] = ['women', 'men'];
const EVERY_TRAIT_SHARE = typicalOnEveryTrait(MOSAIC_TRAITS) * 100;

export function MosaicSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const profile = useOverlapStore((state) => state.mosaic);
  const drawMosaic = useOverlapStore((state) => state.drawMosaic);
  useSectionFocus(section, 'mosaic');
  useStageAnchor(stage, 'mosaic');

  const ownSide = ownSideCount(profile, MOSAIC_TRAITS);
  const noun = GROUP_NOUN[profile.group];
  const other = GROUP_NOUN[otherGroup(profile.group)];

  return (
    <section
      ref={section}
      id="mosaic"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 py-32 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="eyebrow mb-5">The mosaic</p>
          <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
            Nobody is average at everything.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/70">
            Take eight traits from the atlas and thread one simulated person through them. Every
            trait has a real average difference. Almost no individual follows all eight.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Who to simulate"
              className="hairline flex rounded-full p-1"
            >
              {GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  role="radio"
                  aria-checked={profile.group === group}
                  onClick={() => drawMosaic(group)}
                  className={`rounded-full px-4 py-1.5 text-[12px] transition-colors duration-500 ${
                    profile.group === group
                      ? 'bg-alabaster text-obsidian'
                      : 'text-alabaster/65 hover:text-alabaster'
                  }`}
                >
                  A {GROUP_NOUN[group].one}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => drawMosaic()}
              className="hairline rounded-full px-4 py-2 text-[12px] text-alabaster/80 transition-colors hover:border-white/30 hover:text-alabaster"
            >
              Meet someone else
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-8 border-y border-white/8 py-8">
            <div>
              <dd className="text-5xl leading-none">
                <NumberTicker value={ownSide} />
                <span className="tabular text-2xl text-alabaster/60">
                  {' '}
                  / {MOSAIC_TRAITS.length}
                </span>
              </dd>
              <dt className="mt-3 text-[13px] leading-snug text-alabaster/65">
                traits where this {noun.one} sits nearer the {noun.many}’s average. On the other{' '}
                {MOSAIC_TRAITS.length - ownSide}, nearer the {other.many}’s.
              </dt>
            </div>
            <div>
              <dd className="text-5xl leading-none">
                <NumberTicker value={EVERY_TRAIT_SHARE} decimals={1} suffix="%" />
              </dd>
              <dt className="mt-3 text-[13px] leading-snug text-alabaster/65">
                of people land on their own group’s side on all eight, if the traits vary
                independently.
              </dt>
            </div>
          </dl>

          <div className="mt-8 flex flex-col items-center gap-4">
            <MosaicConstellation profile={profile} traits={MOSAIC_TRAITS} />
            <ul className="grid w-full gap-x-10 text-[12px] sm:grid-cols-2">
              {MOSAIC_TRAITS.map((trait, index) => {
                const percentile = percentileInGroup(
                  profile.scores[index] ?? 0,
                  profile.group,
                  trait.d,
                );
                return (
                  <li
                    key={trait.id}
                    className="flex justify-between gap-4 border-b border-white/8 py-2 text-alabaster/65"
                  >
                    {trait.label}
                    <span
                      className="tabular whitespace-nowrap"
                      style={{ color: GROUP_COLOR[profile.group] }}
                    >
                      above {Math.round(percentile * 100)}% of {noun.many}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-8 max-w-xl text-[11px] leading-relaxed text-alabaster/60">
            The idea comes from Joel et al. (2015), PNAS, who found that brains and behaviour
            profiles consistently at one end were rare and mixtures the norm. It is contested: Del
            Giudice et al. (2016), PNAS, argued that the method misses large, consistent differences
            that appear when many traits are combined, as the section above shows. Here each
            simulated person draws independently on every trait; real traits correlate modestly.
          </p>
        </div>

        <div
          ref={stage}
          className="order-1 h-[46vh] min-h-[340px] lg:sticky lg:top-24 lg:order-2 lg:h-[78vh]"
        />
      </div>
    </section>
  );
}

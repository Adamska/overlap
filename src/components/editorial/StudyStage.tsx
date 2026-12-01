'use client';

import { resolveEffect } from '@/engine/statistics';
import { describeTail, formatShare, nounsFor } from '@/engine/translate';
import { unitScale } from '@/engine/units';
import { supportsMode, useOverlapStore, VIEW_MODES } from '@/store/useOverlapStore';
import type { Study } from '@/types/atlas';
import { GapBars } from '../viz/GapBars';
import { HundredCrowdGrid } from '../viz/HundredCrowdGrid';
import { PrecisionBellCurve } from '../viz/PrecisionBellCurve';
import { HeadlineStat } from './HeadlineStat';

function ViewModeToggle({ study }: { study: Study }) {
  const viewMode = useOverlapStore((state) => state.viewMode);
  const setViewMode = useOverlapStore((state) => state.setViewMode);
  if (!supportsMode(study.effect, 'crowd')) return null;
  return (
    <div
      role="tablist"
      aria-label="How to look at this finding"
      className="hairline flex rounded-full p-1"
    >
      {VIEW_MODES.map((mode) => {
        const selected = viewMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setViewMode(mode.id)}
            className={`rounded-full px-4 py-1.5 text-[13px] whitespace-nowrap transition-colors duration-500 ${
              selected ? 'bg-alabaster text-obsidian' : 'text-alabaster/75 hover:text-alabaster'
            }`}
          >
            {mode.id === 'curve' && study.effect.kind === 'gap' ? 'Bars' : mode.label}
          </button>
        );
      })}
    </div>
  );
}

function TailScrubber({ study }: { study: Study }) {
  const threshold = useOverlapStore((state) => state.tailThreshold);
  const active = useOverlapStore((state) => state.tailActive);
  const setThreshold = useOverlapStore((state) => state.setTailThreshold);
  const setActive = useOverlapStore((state) => state.setTailActive);
  const { effect } = study;
  if (effect.kind === 'gap') return null;
  const nouns = nounsFor(study);
  const resolved = resolveEffect(effect);

  if (effect.kind === 'rate') {
    return (
      <p className="mt-4 text-[14px] leading-relaxed text-alabaster/75">
        The study reports two rates: {formatShare(effect.women)} of {nouns.women.many} and{' '}
        {formatShare(effect.men)} of {nouns.men.many}. The curves are a statistical lens on those
        two numbers, with the pearl line where the rates fall, not a direct measurement.
      </p>
    );
  }

  const scale = effect.units ? unitScale(effect.units) : null;
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor="tail-scrubber" className="eyebrow">
          Look only at the extremes
        </label>
        <button
          type="button"
          onClick={() => setActive(!active)}
          className="text-[12px] text-alabaster/70 underline-offset-4 hover:text-alabaster hover:underline"
        >
          {active ? 'Show everyone again' : 'Turn on'}
        </button>
      </div>
      <input
        id="tail-scrubber"
        type="range"
        className="scrubber"
        min={-3}
        max={3}
        step={0.05}
        value={threshold}
        onChange={(event) => setThreshold(Number(event.target.value))}
      />
      <p className="min-h-[2.6em] text-[14px] leading-relaxed text-alabaster/75">
        {active
          ? describeTail(
              resolved.d,
              threshold,
              resolved.sdRatio,
              nouns,
              scale ? scale.format(scale.toReal(threshold)) : 'this line',
            )
          : 'Averages hide the edges. Drag to see who is left when you look only at the far end.'}
      </p>
    </div>
  );
}

export function StudyStage({ study }: { study: Study }) {
  const viewMode = useOverlapStore((state) => state.viewMode);
  const { effect } = study;

  return (
    <div className="my-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
        <HeadlineStat study={study} />
        <ViewModeToggle study={study} />
      </div>

      <div className="relative h-[46vh] min-h-[340px] border-y border-white/8">
        <div key={`${study.id}-${viewMode}`} className="label-in absolute inset-0 py-4">
          {viewMode === 'curve' &&
            (effect.kind === 'gap' ? (
              <GapBars effect={effect} nouns={nounsFor(study)} />
            ) : (
              <PrecisionBellCurve study={study} effect={effect} />
            ))}
          {viewMode === 'crowd' && <HundredCrowdGrid effect={effect} nouns={nounsFor(study)} />}
        </div>
      </div>

      {viewMode === 'curve' && <TailScrubber study={study} />}
    </div>
  );
}

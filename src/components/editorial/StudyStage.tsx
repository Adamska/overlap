'use client';

import { useRef } from 'react';
import { resolveEffect } from '@/engine/statistics';
import { describeTail, formatShare } from '@/engine/translate';
import { useStageAnchor } from '@/hooks/useStageAnchor';
import { supportsMode, useOverlapStore, VIEW_MODES } from '@/store/useOverlapStore';
import type { Study } from '@/types/atlas';
import { GapBars } from '../viz/GapBars';
import { HundredCrowdGrid } from '../viz/HundredCrowdGrid';
import { PrecisionBellCurve } from '../viz/PrecisionBellCurve';
import { StatTiles } from './StatTiles';

function ViewModeToggle({ study }: { study: Study }) {
  const viewMode = useOverlapStore((state) => state.viewMode);
  const setViewMode = useOverlapStore((state) => state.setViewMode);
  return (
    <div
      role="tablist"
      aria-label="How to look at this finding"
      className="hairline flex max-w-full overflow-x-auto rounded-full p-1"
    >
      {VIEW_MODES.map((mode) => {
        const available = supportsMode(study.effect, mode.id);
        const selected = viewMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={!available}
            title={
              available
                ? undefined
                : 'This study reports averages only, so there is no crowd to count.'
            }
            onClick={() => setViewMode(mode.id)}
            className={`rounded-full px-3.5 py-1.5 text-[12px] whitespace-nowrap transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-30 ${
              selected ? 'bg-alabaster text-obsidian' : 'text-alabaster/65 hover:text-alabaster'
            }`}
          >
            {mode.label}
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
  const resolved = resolveEffect(effect);

  if (effect.kind === 'rate') {
    return (
      <p className="mt-4 text-[13px] leading-relaxed text-alabaster/65">
        The pearl line sits where the reported rates fall: {formatShare(effect.women)} of women and{' '}
        {formatShare(effect.men)} of men lie beyond it. The curves are a statistical lens on those
        two numbers, not a direct measurement.
      </p>
    );
  }

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor="tail-scrubber" className="eyebrow">
          Slice the extremes
        </label>
        <button
          type="button"
          onClick={() => setActive(!active)}
          className="text-[11px] text-alabaster/50 underline-offset-4 hover:text-alabaster hover:underline"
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
      <p className="min-h-[2.6em] text-[13px] leading-relaxed text-alabaster/65">
        {active
          ? describeTail(resolved.d, threshold, resolved.sdRatio)
          : 'Averages hide the edges. Drag to see who is left when you look only at the far end.'}
      </p>
    </div>
  );
}

export function StudyStage({ study }: { study: Study }) {
  const stage = useRef<HTMLDivElement>(null);
  const viewMode = useOverlapStore((state) => state.viewMode);
  const { effect } = study;
  useStageAnchor(stage, 'explorer');

  return (
    <div className="my-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
        <StatTiles effect={effect} />
        <ViewModeToggle study={study} />
      </div>

      <div ref={stage} className="relative h-[46vh] min-h-[320px] border-y border-white/8">
        <div key={`${study.id}-${viewMode}`} className="label-in absolute inset-0 py-4">
          {viewMode === 'curve' &&
            (effect.kind === 'gap' ? (
              <GapBars effect={effect} />
            ) : (
              <PrecisionBellCurve effect={effect} />
            ))}
          {viewMode === 'crowd' && <HundredCrowdGrid effect={effect} />}
          {viewMode === 'sculpture' && effect.kind !== 'gap' && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-between text-[11px] text-alabaster/45">
              <span>← {effect.axis.low}</span>
              <span className="eyebrow hidden sm:inline">{effect.axis.label}</span>
              <span>{effect.axis.high} →</span>
            </div>
          )}
          {viewMode === 'sculpture' && effect.kind === 'gap' && (
            <p className="eyebrow pointer-events-none absolute inset-x-0 top-4 text-center">
              {effect.measure}
            </p>
          )}
        </div>
      </div>

      {viewMode !== 'crowd' && <TailScrubber study={study} />}
    </div>
  );
}

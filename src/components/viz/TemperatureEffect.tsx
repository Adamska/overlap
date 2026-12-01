'use client';

import { useState } from 'react';
import { TEMPERATURE_SLOPES } from '@/data/rhythms';
import { GROUP_COLOR } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const GROUPS: readonly Group[] = ['women', 'men'];
const SCALE = 20;

/** The study's own per-degree estimates, multiplied out for a room made warmer by a few degrees. */
export function TemperatureEffect() {
  const [warmer, setWarmer] = useState(3);

  return (
    <div className="flex flex-col gap-5">
      <label className="eyebrow" htmlFor="room-warmer">
        Make the room warmer by <span className="tabular text-alabaster">{warmer} °C</span>
      </label>
      <input
        id="room-warmer"
        type="range"
        className="scrubber"
        min={1}
        max={8}
        step={1}
        value={warmer}
        onChange={(event) => setWarmer(Number(event.target.value))}
      />

      {(['maths', 'verbal'] as const).map((test) => (
        <div key={test}>
          <p className="eyebrow mb-2">{test === 'maths' ? 'Maths test' : 'Verbal test'}</p>
          {GROUPS.map((group) => {
            const slope = TEMPERATURE_SLOPES[test][group];
            const change = slope * warmer;
            const width = Math.min(Math.abs(change) / SCALE, 1) * 50;
            const uncertain = group === 'men' && !TEMPERATURE_SLOPES[test].menSignificant;
            return (
              <div
                key={group}
                className="mb-1.5 grid grid-cols-[4.5rem_1fr_5rem] items-center gap-3 text-[13px]"
              >
                <span className="text-alabaster/80">{group === 'women' ? 'Women' : 'Men'}</span>
                <span className="relative h-3">
                  <span className="absolute inset-y-0 left-1/2 w-px bg-white/25" />
                  <span
                    className="absolute inset-y-0.5 rounded-sm transition-all duration-700 ease-atelier"
                    style={{
                      left: change >= 0 ? '50%' : `${50 - width}%`,
                      width: `${width}%`,
                      background: GROUP_COLOR[group],
                      opacity: uncertain ? 0.45 : 1,
                    }}
                  />
                </span>
                <span className="tabular text-right text-alabaster">
                  {change > 0 ? '+' : '−'}
                  {Math.abs(change).toFixed(1)}%{uncertain ? '*' : ''}
                </span>
              </div>
            );
          })}
        </div>
      ))}
      <p className="text-[12px] leading-relaxed text-alabaster/65">
        * Not statistically different from zero. Linear estimates from rooms between 16 and 33 °C;
        they say nothing about extreme heat.
      </p>
    </div>
  );
}

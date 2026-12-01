'use client';

import { useState } from 'react';
import { CIRCADIAN } from '@/data/rhythms';
import { normalQuantile } from '@/engine/statistics';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const QUANTILES = Array.from({ length: 15 }, (_, index) => normalQuantile((index + 0.5) / 15));
const RADIUS = 150;
const GROUPS: readonly Group[] = ['women', 'men'];

/** Hours a clock with period p has drifted after n days: n (p − 24), wrapped onto a 24-hour dial. */
const drift = (period: number, days: number): number => days * (period - 24);

function hand(hours: number, length: number): [number, number] {
  const angle = (hours / 24) * Math.PI * 2;
  return [Math.sin(angle) * length, -Math.cos(angle) * length];
}

const asTime = (hours: number): string => {
  const sign = hours < 0 ? '−' : '+';
  const total = Math.round(Math.abs(hours) * 60);
  return `${sign}${Math.floor(total / 60)} h ${String(total % 60).padStart(2, '0')}`;
};

/**
 * Fifteen people per group, one per percentile of the measured period, all starting at midnight
 * and living without daylight. Each hand drifts by its own period; the bold hand is the average.
 */
export function ClockDrift() {
  const [days, setDays] = useState(10);

  return (
    <div className="flex flex-col gap-5">
      <svg
        viewBox="-200 -200 400 400"
        role="img"
        aria-label="Body clocks drifting apart without daylight"
        className="mx-auto w-full max-w-[400px]"
      >
        <circle r={RADIUS} fill="none" stroke={PALETTE.hairline} />
        {[0, 6, 12, 18].map((tick) => {
          const [x, y] = hand(tick, RADIUS + 22);
          return (
            <text
              key={tick}
              x={x}
              y={y + 4}
              textAnchor="middle"
              className="tabular text-[11px]"
              fill="rgba(243,241,236,0.6)"
            >
              {tick === 0 ? 'start' : `${tick > 12 ? '−' : '+'}${tick > 12 ? 24 - tick : tick} h`}
            </text>
          );
        })}
        {GROUPS.map((group) =>
          QUANTILES.map((z) => {
            const { mean, sd } = CIRCADIAN[group];
            const [x, y] = hand(drift(mean + z * sd, days), RADIUS - 8);
            return (
              <line
                key={`${group}-${z}`}
                x1={0}
                y1={0}
                x2={x}
                y2={y}
                stroke={GROUP_COLOR[group]}
                strokeOpacity={0.28}
                strokeWidth={1}
              />
            );
          }),
        )}
        {GROUPS.map((group) => {
          const [x, y] = hand(drift(CIRCADIAN[group].mean, days), RADIUS - 4);
          return (
            <line
              key={group}
              x1={0}
              y1={0}
              x2={x}
              y2={y}
              stroke={GROUP_COLOR[group]}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
        <circle r={5} fill={PALETTE.pearl} />
      </svg>

      <label className="eyebrow" htmlFor="drift-days">
        Days without daylight: <span className="tabular text-alabaster">{days}</span>
      </label>
      <input
        id="drift-days"
        type="range"
        className="scrubber"
        min={0}
        max={30}
        step={1}
        value={days}
        onChange={(event) => setDays(Number(event.target.value))}
      />

      <ul className="grid gap-2 text-[13px] text-alabaster/80 sm:grid-cols-2">
        {GROUPS.map((group) => (
          <li key={group} className="flex items-start gap-2">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: GROUP_COLOR[group] }}
            />
            <span>
              Average {group === 'women' ? 'woman' : 'man'}:{' '}
              <span className="tabular text-alabaster">
                {asTime(drift(CIRCADIAN[group].mean, days))}
              </span>
              . {Math.round(CIRCADIAN[group].shorterThanDay * 100)}% run shorter than 24 hours.
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

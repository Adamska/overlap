'use client';

import { useMemo, useState } from 'react';
import { cyclePhase, type RhythmSignal } from '@/engine/rhythms';
import { PALETTE } from '@/theme/palette';
import { CENTRE, DAY_RING, MONTH_RING, point, ringPath, waves } from './dialWaves';

const SIGNALS: readonly { id: RhythmSignal; label: string }[] = [
  { id: 'temperature', label: 'Core temperature' },
  { id: 'hormones', label: 'Hormones' },
  { id: 'alertness', label: 'Alertness' },
];

const clockTime = (hour: number): string =>
  `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;

/** Two concentric clocks: the 24-hour day inside, the 28-day cycle outside. */
export function ChronobiologyDial() {
  const [signal, setSignal] = useState<RhythmSignal>('temperature');
  const [hour, setHour] = useState(15);
  const [day, setDay] = useState(21);
  const { daily, monthly } = useMemo(() => waves(signal, hour, day), [signal, hour, day]);
  const rings = [
    { ring: DAY_RING, list: daily, position: hour, ticks: [0, 6, 12, 18], suffix: 'h' },
    { ring: MONTH_RING, list: monthly, position: day, ticks: [0, 7, 14, 21], suffix: '' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Signal" className="hairline flex w-fit rounded-full p-1">
        {SIGNALS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={signal === entry.id}
            onClick={() => setSignal(entry.id)}
            className={`rounded-full px-3.5 py-1.5 text-[12px] transition-colors duration-500 ${
              signal === entry.id
                ? 'bg-alabaster text-obsidian'
                : 'text-alabaster/65 hover:text-alabaster'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 440 440"
        role="img"
        aria-label="Daily and monthly rhythms drawn as two concentric clocks"
        className="mx-auto w-full max-w-[460px]"
      >
        <g transform={`translate(${CENTRE} ${CENTRE})`}>
          {rings.map(({ ring, list, position, ticks, suffix }) => (
            <g key={ring.span}>
              <circle r={ring.base} fill="none" stroke={PALETTE.hairline} />
              {ticks.map((tick) => {
                const angle = (tick / ring.span) * Math.PI * 2;
                const x = Math.sin(angle) * ring.tickRadius;
                const y = -Math.cos(angle) * ring.tickRadius;
                return (
                  <text
                    key={tick}
                    x={x}
                    y={y + 3}
                    textAnchor="middle"
                    className="tabular text-[9px]"
                    fill="rgba(243,241,236,0.38)"
                  >
                    {ring === MONTH_RING
                      ? `day ${tick + 1}`
                      : `${String(tick).padStart(2, '0')}${suffix}`}
                  </text>
                );
              })}
              {list.map((wave) => {
                const [x, y] = point(position, wave.at(position), ring);
                return (
                  <g key={wave.label}>
                    <path
                      d={ringPath(wave, ring)}
                      fill="none"
                      stroke={wave.color}
                      strokeWidth="1.6"
                      strokeDasharray={wave.dashed ? '3 4' : undefined}
                      style={{ filter: `drop-shadow(0 0 5px ${wave.color}88)` }}
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="4.5"
                      fill={PALETTE.obsidian}
                      stroke={wave.color}
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
              <line
                x1={point(position, -0.5, ring)[0]}
                y1={point(position, -0.5, ring)[1]}
                x2={point(position, 1.5, ring)[0]}
                y2={point(position, 1.5, ring)[1]}
                stroke="rgba(248,250,252,0.4)"
              />
            </g>
          ))}
          <text y="-6" textAnchor="middle" className="tabular text-[26px]" fill={PALETTE.alabaster}>
            {clockTime(hour)}
          </text>
          <text y="14" textAnchor="middle" className="text-[10px]" fill="rgba(243,241,236,0.55)">
            day {Math.floor(day) + 1} · {cyclePhase(day)}
          </text>
        </g>
      </svg>

      <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {rings.map(({ ring, list, position }) => (
          <div key={ring.span}>
            <label className="eyebrow flex justify-between">
              {ring === DAY_RING ? 'Inner ring · time of day' : 'Outer ring · day of cycle'}
            </label>
            <input
              type="range"
              className="scrubber"
              aria-label={ring === DAY_RING ? 'Time of day' : 'Day of the cycle'}
              min={0}
              max={ring.span - (ring === DAY_RING ? 0.25 : 1)}
              step={ring === DAY_RING ? 0.25 : 1}
              value={position}
              onChange={(event) =>
                (ring === DAY_RING ? setHour : setDay)(Number(event.target.value))
              }
            />
            <ul className="flex flex-col gap-1 text-[12px] text-alabaster/70">
              {list.map((wave) => (
                <li key={wave.label} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: wave.color }} />
                    {wave.label}
                  </span>
                  <span className="tabular text-alabaster">{wave.format(wave.at(position))}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

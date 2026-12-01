'use client';

import { scaleLinear } from 'd3-scale';
import { curveMonotoneX, line } from 'd3-shape';
import { useMemo, useRef, useState } from 'react';
import { thermalDissatisfaction } from '@/engine/rhythms';
import { useElementSize } from '@/hooks/useElementSize';
import { GROUP_COLOR, GROUP_LABEL, PALETTE } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const GROUPS: readonly Group[] = ['women', 'men'];
const RANGE = [16, 30] as const;
const HEIGHT = 170;
const MARGIN = { top: 14, right: 8, bottom: 26, left: 8 };

/** One room, one dial: how many of each group would call this temperature uncomfortable. */
export function ThermalComfortSlider() {
  const frame = useRef<HTMLDivElement>(null);
  const { width } = useElementSize(frame);
  const [celsius, setCelsius] = useState(21);

  const chart = useMemo(() => {
    const x = scaleLinear()
      .domain(RANGE)
      .range([MARGIN.left, Math.max(width - MARGIN.right, MARGIN.left + 1)]);
    const y = scaleLinear()
      .domain([0, 1])
      .range([HEIGHT - MARGIN.bottom, MARGIN.top]);
    const samples = Array.from({ length: 57 }, (_, index) => RANGE[0] + index * 0.25);
    const path = (group: Group) =>
      line<number>()
        .x((value) => x(value))
        .y((value) => y(thermalDissatisfaction(value, group)))
        .curve(curveMonotoneX)(samples) ?? '';
    return { x, y, paths: { women: path('women'), men: path('men') } };
  }, [width]);

  return (
    <div>
      <div className="mb-4 flex items-end justify-between gap-6">
        <p className="tabular text-5xl leading-none text-alabaster">
          {celsius.toFixed(1)}
          <span className="ml-1 text-xl text-alabaster/50">°C</span>
        </p>
        <dl className="flex gap-8">
          {GROUPS.map((group) => (
            <div key={group} className="text-right">
              <dd className="tabular text-3xl leading-none" style={{ color: GROUP_COLOR[group] }}>
                {Math.round(thermalDissatisfaction(celsius, group) * 100)}
              </dd>
              <dt className="mt-1 text-[11px] text-alabaster/55">
                of 100 {GROUP_LABEL[group].toLowerCase()} uncomfortable
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <div ref={frame}>
        {width > 0 && (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label="Share of women and men uncomfortable at each room temperature"
          >
            <line
              x1={MARGIN.left}
              x2={width - MARGIN.right}
              y1={chart.y(0)}
              y2={chart.y(0)}
              stroke={PALETTE.hairline}
            />
            {[16, 18, 20, 22, 24, 26, 28, 30].map((tick) => (
              <text
                key={tick}
                x={chart.x(tick)}
                y={HEIGHT - 6}
                textAnchor="middle"
                className="tabular text-[10px]"
                fill="rgba(243,241,236,0.4)"
              >
                {tick}°
              </text>
            ))}
            {GROUPS.map((group) => (
              <path
                key={group}
                d={chart.paths[group]}
                fill="none"
                stroke={GROUP_COLOR[group]}
                strokeWidth="1.6"
              />
            ))}
            <line
              x1={chart.x(celsius)}
              x2={chart.x(celsius)}
              y1={MARGIN.top}
              y2={chart.y(0)}
              stroke="rgba(248,250,252,0.45)"
            />
            {GROUPS.map((group) => (
              <circle
                key={group}
                cx={chart.x(celsius)}
                cy={chart.y(thermalDissatisfaction(celsius, group))}
                r="4.5"
                fill={PALETTE.obsidian}
                stroke={GROUP_COLOR[group]}
                strokeWidth="2"
              />
            ))}
          </svg>
        )}
      </div>

      <input
        type="range"
        className="scrubber"
        aria-label="Room temperature in degrees Celsius"
        min={RANGE[0]}
        max={RANGE[1]}
        step={0.5}
        value={celsius}
        onChange={(event) => setCelsius(Number(event.target.value))}
      />
      <p className="mt-2 text-[12px] leading-relaxed text-alabaster/50">
        Both curves bottom out at the same temperature: the ideal is shared. What differs is how
        fast discomfort climbs on either side of it. Illustrative model: Fanger’s comfort equation,
        with women’s odds of dissatisfaction multiplied by the pooled ratio of 1.74.
      </p>
    </div>
  );
}

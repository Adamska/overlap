'use client';

import { scaleLinear } from 'd3-scale';
import { area, curveMonotoneX, line } from 'd3-shape';
import { useMemo, useRef, useState } from 'react';
import { IMPAIRMENT_THRESHOLD, levelBand, shareImpaired, zolpidemLevel } from '@/engine/rhythms';
import { formatShare } from '@/engine/translate';
import { useElementSize } from '@/hooks/useElementSize';
import { GROUP_COLOR, GROUP_LABEL, PALETTE } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const GROUPS: readonly Group[] = ['women', 'men'];
const DOSES = [10, 5] as const;
const HOURS = 12;
const CEILING = 260;
const HEIGHT = 190;
const MARGIN = { top: 12, right: 8, bottom: 26, left: 8 };

/** Blood level of a sleeping pill through the night, with the line above which driving suffers. */
export function ClearanceDecayCurve() {
  const frame = useRef<HTMLDivElement>(null);
  const { width } = useElementSize(frame);
  const [dose, setDose] = useState<(typeof DOSES)[number]>(10);
  const [hours, setHours] = useState(8);

  const chart = useMemo(() => {
    const x = scaleLinear()
      .domain([0, HOURS])
      .range([MARGIN.left, Math.max(width - MARGIN.right, MARGIN.left + 1)]);
    const y = scaleLinear()
      .domain([0, CEILING])
      .range([HEIGHT - MARGIN.bottom, MARGIN.top])
      .clamp(true);
    const samples = Array.from({ length: 97 }, (_, index) => (index / 96) * HOURS);
    const median = (group: Group) =>
      line<number>()
        .x((t) => x(t))
        .y((t) => y(zolpidemLevel(t, dose, group)))
        .curve(curveMonotoneX)(samples) ?? '';
    const band = (group: Group) =>
      area<number>()
        .x((t) => x(t))
        .y0((t) => y(levelBand(zolpidemLevel(t, dose, group))[0]))
        .y1((t) => y(levelBand(zolpidemLevel(t, dose, group))[1]))
        .curve(curveMonotoneX)(samples) ?? '';
    return {
      x,
      y,
      median: { women: median('women'), men: median('men') },
      band: { women: band('women'), men: band('men') },
    };
  }, [width, dose]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-6">
        <div role="radiogroup" aria-label="Dose" className="hairline flex rounded-full p-1">
          {DOSES.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={dose === option}
              onClick={() => setDose(option)}
              className={`tabular rounded-full px-3.5 py-1.5 text-[12px] transition-colors duration-500 ${
                dose === option
                  ? 'bg-alabaster text-obsidian'
                  : 'text-alabaster/65 hover:text-alabaster'
              }`}
            >
              {option} mg
            </button>
          ))}
        </div>
        <dl className="flex gap-8">
          {GROUPS.map((group) => (
            <div key={group} className="text-right">
              <dd className="tabular text-3xl leading-none" style={{ color: GROUP_COLOR[group] }}>
                {formatShare(shareImpaired(hours, dose, group))}
              </dd>
              <dt className="mt-1 text-[11px] text-alabaster/55">
                of {GROUP_LABEL[group].toLowerCase()} over the line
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
            aria-label="Zolpidem blood level over twelve hours for women and men"
          >
            {GROUPS.map((group) => (
              <path key={group} d={chart.band[group]} fill={GROUP_COLOR[group]} fillOpacity="0.1" />
            ))}
            <line
              x1={MARGIN.left}
              x2={width - MARGIN.right}
              y1={chart.y(IMPAIRMENT_THRESHOLD)}
              y2={chart.y(IMPAIRMENT_THRESHOLD)}
              stroke={PALETTE.pearl}
              strokeDasharray="2 5"
              strokeOpacity="0.7"
            />
            <text
              x={width - MARGIN.right}
              y={chart.y(IMPAIRMENT_THRESHOLD) - 6}
              textAnchor="end"
              className="text-[10px]"
              fill="rgba(248,250,252,0.7)"
            >
              50 ng/mL · driving impaired above this line
            </text>
            <line
              x1={MARGIN.left}
              x2={width - MARGIN.right}
              y1={chart.y(0)}
              y2={chart.y(0)}
              stroke={PALETTE.hairline}
            />
            {[0, 2, 4, 6, 8, 10, 12].map((tick) => (
              <text
                key={tick}
                x={chart.x(tick)}
                y={HEIGHT - 6}
                textAnchor="middle"
                className="tabular text-[10px]"
                fill="rgba(243,241,236,0.4)"
              >
                {tick} h
              </text>
            ))}
            {GROUPS.map((group) => (
              <path
                key={group}
                d={chart.median[group]}
                fill="none"
                stroke={GROUP_COLOR[group]}
                strokeWidth="1.6"
              />
            ))}
            <line
              x1={chart.x(hours)}
              x2={chart.x(hours)}
              y1={MARGIN.top}
              y2={chart.y(0)}
              stroke="rgba(248,250,252,0.45)"
            />
            {GROUPS.map((group) => (
              <circle
                key={group}
                cx={chart.x(hours)}
                cy={chart.y(zolpidemLevel(hours, dose, group))}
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
        aria-label="Hours since the dose"
        min={0.5}
        max={HOURS}
        step={0.25}
        value={hours}
        onChange={(event) => setHours(Number(event.target.value))}
      />
      <p className="mt-2 text-[12px] leading-relaxed text-alabaster/50">
        Lines show the typical person and bands the middle 90%. Illustrative one-compartment model
        (half-life 2.6 h, women’s exposure 45% higher), calibrated to the FDA’s finding of 15% of
        women and 3% of men over the line eight hours after 10 mg.
      </p>
    </div>
  );
}

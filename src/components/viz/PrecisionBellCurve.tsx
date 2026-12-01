'use client';

import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { normalCdf, normalPdf, resolveEffect } from '@/engine/statistics';
import { describeTail, formatShare } from '@/engine/translate';
import { useElementSize } from '@/hooks/useElementSize';
import { useOverlapStore } from '@/store/useOverlapStore';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import type { DistributionEffect, Group, RateEffect } from '@/types/atlas';
import { buildCurveGeometry, CURVE_MARGIN } from './curveGeometry';
import { CurveLayers } from './CurveLayers';

const GROUPS: readonly Group[] = ['women', 'men'];

export function PrecisionBellCurve({ effect }: { effect: DistributionEffect | RateEffect }) {
  const frame = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(frame);
  const tailThreshold = useOverlapStore((state) => state.tailThreshold);
  const tailActive = useOverlapStore((state) => state.tailActive);
  const setTailThreshold = useOverlapStore((state) => state.setTailThreshold);
  const [hover, setHover] = useState<number | null>(null);
  const dragging = useRef(false);

  const resolved = resolveEffect(effect);
  const locked = resolved.threshold !== null;
  const threshold = resolved.threshold ?? tailThreshold;
  const showTail = locked || tailActive;

  const geometry = useMemo(
    () => buildCurveGeometry(resolved.d, resolved.sdRatio, width, height),
    [resolved.d, resolved.sdRatio, width, height],
  );
  const { x, y, pair, limit } = geometry;
  const baseline = y(0);
  const thresholdX = x(Math.max(-limit, Math.min(limit, threshold)));

  const valueAt = (event: PointerEvent<SVGSVGElement>): number => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return Math.max(-limit + 0.2, Math.min(limit - 0.2, x.invert(event.clientX - bounds.left)));
  };

  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const value = valueAt(event);
    if (dragging.current && !locked) setTailThreshold(Math.round(value * 20) / 20);
    setHover(value);
  };

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (
      locked ||
      Math.abs(event.clientX - event.currentTarget.getBoundingClientRect().left - thresholdX) > 22
    )
      return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const release = () => {
    dragging.current = false;
  };

  const percentile = (group: Group, value: number) =>
    normalCdf(value, pair[group].mean, pair[group].sd);

  return (
    <div ref={frame} className="relative h-full w-full">
      {width > 0 && height > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={`Two bell curves for ${effect.axis.label}`}
          className="touch-none select-none"
          onPointerMove={onPointerMove}
          onPointerDown={onPointerDown}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={() => setHover(null)}
        >
          <CurveLayers geometry={geometry} threshold={threshold} showTail={showTail} />

          <line
            x1={CURVE_MARGIN.left}
            x2={width - CURVE_MARGIN.right}
            y1={baseline}
            y2={baseline}
            stroke={PALETTE.hairline}
          />
          <text
            x={CURVE_MARGIN.left}
            y={baseline + 22}
            className="text-[11px]"
            fill="rgba(243,241,236,0.5)"
          >
            ← {effect.axis.low}
          </text>
          <text
            x={width - CURVE_MARGIN.right}
            y={baseline + 22}
            textAnchor="end"
            className="text-[11px]"
            fill="rgba(243,241,236,0.5)"
          >
            {effect.axis.high} →
          </text>
          <text
            x={width / 2}
            y={baseline + 22}
            textAnchor="middle"
            className="eyebrow"
            fill="rgba(243,241,236,0.42)"
          >
            {effect.axis.label}
          </text>

          {
            <g className={locked ? undefined : 'cursor-ew-resize'} opacity={showTail ? 1 : 0.45}>
              <line
                x1={thresholdX}
                x2={thresholdX}
                y1={CURVE_MARGIN.top - 8}
                y2={baseline}
                stroke={PALETTE.pearl}
                strokeWidth="1"
              />
              <circle cx={thresholdX} cy={baseline} r="5" fill={PALETTE.pearl} />
              {locked &&
                GROUPS.map((group, index) => (
                  <text
                    key={group}
                    x={thresholdX + 10}
                    y={CURVE_MARGIN.top + 4 + index * 16}
                    className="tabular text-[11px]"
                    fill={GROUP_COLOR[group]}
                  >
                    {formatShare(effect.kind === 'rate' ? effect[group] : 0)} of {group}
                  </text>
                ))}
            </g>
          }

          {hover !== null && !dragging.current && (
            <g pointerEvents="none">
              <line
                x1={x(hover)}
                x2={x(hover)}
                y1={CURVE_MARGIN.top}
                y2={baseline}
                stroke="rgba(255,255,255,0.28)"
              />
              {GROUPS.map((group) => (
                <circle
                  key={group}
                  cx={x(hover)}
                  cy={y(normalPdf(hover, pair[group].mean, pair[group].sd))}
                  r="3.5"
                  fill={PALETTE.obsidian}
                  stroke={GROUP_COLOR[group]}
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )}
        </svg>
      )}

      <p className="pointer-events-none absolute top-0 right-0 left-0 text-center text-[12px] leading-snug text-alabaster/70">
        {hover !== null && !dragging.current
          ? `A person standing here is above ${formatShare(percentile('women', hover))} of women and ${formatShare(percentile('men', hover))} of men.`
          : showTail
            ? describeTail(resolved.d, threshold, resolved.sdRatio)
            : 'Hover to read any point. Drag the pearl line to slice the extremes.'}
      </p>
    </div>
  );
}

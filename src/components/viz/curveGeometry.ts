import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { area, curveMonotoneX, line } from 'd3-shape';
import { curveFrame, curvePair, normalPdf, type CurvePair } from '@/engine/statistics';
import type { Group } from '@/types/atlas';

export const CURVE_MARGIN = { top: 34, right: 18, bottom: 46, left: 18 } as const;

/** Headroom above the taller peak, as a multiple of its height. */
export const CURVE_HEADROOM = 1.12;

const SAMPLES = 200;

export interface CurveGeometry {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
  pair: CurvePair;
  limit: number;
  fill: Record<Group | 'shared', string>;
  stroke: Record<Group, string>;
}

interface Sample {
  x: number;
  women: number;
  men: number;
}

function sample(pair: CurvePair, from: number, to: number, count = SAMPLES): Sample[] {
  return Array.from({ length: count + 1 }, (_, index) => {
    const x = from + ((to - from) * index) / count;
    return {
      x,
      women: normalPdf(x, pair.women.mean, pair.women.sd),
      men: normalPdf(x, pair.men.mean, pair.men.sd),
    };
  });
}

export function buildCurveGeometry(
  d: number,
  sdRatio: number,
  width: number,
  height: number,
): CurveGeometry {
  const pair = curvePair(d, sdRatio);
  const { limit, peak } = curveFrame(d, sdRatio);
  const x = scaleLinear()
    .domain([-limit, limit])
    .range([CURVE_MARGIN.left, Math.max(width - CURVE_MARGIN.right, CURVE_MARGIN.left + 1)]);
  const y = scaleLinear()
    .domain([0, peak * CURVE_HEADROOM])
    .range([Math.max(height - CURVE_MARGIN.bottom, CURVE_MARGIN.top + 1), CURVE_MARGIN.top]);

  const samples = sample(pair, -limit, limit);
  const fillOf = (value: (point: Sample) => number) =>
    area<Sample>()
      .x((point) => x(point.x))
      .y0(y(0))
      .y1((point) => y(value(point)))
      .curve(curveMonotoneX)(samples) ?? '';
  const strokeOf = (value: (point: Sample) => number) =>
    line<Sample>()
      .x((point) => x(point.x))
      .y((point) => y(value(point)))
      .curve(curveMonotoneX)(samples) ?? '';

  return {
    x,
    y,
    pair,
    limit,
    fill: {
      women: fillOf((point) => point.women),
      men: fillOf((point) => point.men),
      shared: fillOf((point) => Math.min(point.women, point.men)),
    },
    stroke: {
      women: strokeOf((point) => point.women),
      men: strokeOf((point) => point.men),
    },
  };
}

/** Area under one group's curve beyond the threshold. */
export function tailFill(geometry: CurveGeometry, group: Group, threshold: number): string {
  const { x, y, pair, limit } = geometry;
  if (threshold >= limit) return '';
  const samples = sample(pair, Math.max(threshold, -limit), limit, 80);
  return (
    area<Sample>()
      .x((point) => x(point.x))
      .y0(y(0))
      .y1((point) => y(point[group]))
      .curve(curveMonotoneX)(samples) ?? ''
  );
}

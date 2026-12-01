import { PALETTE } from '@/theme/palette';
import type { TraitAxis } from '@/types/atlas';
import { CURVE_MARGIN, type CurveGeometry } from './curveGeometry';

interface CurveAxisProps {
  geometry: CurveGeometry;
  width: number;
  axis: TraitAxis;
  scale: {
    toReal: (x: number) => number;
    toAxis: (value: number) => number;
    format: (value: number) => string;
  } | null;
}

/** Steps of 1, 2 or 5 × 10ⁿ that give about six ticks across the range. */
function niceStep(span: number): number {
  const raw = span / 6;
  const power = 10 ** Math.floor(Math.log10(raw));
  const fraction = raw / power;
  return (fraction < 1.5 ? 1 : fraction < 3.5 ? 2 : 5) * power;
}

/** Baseline, direction words and, when the study reports real units, a measured scale. */
export function CurveAxis({ geometry, width, axis, scale }: CurveAxisProps) {
  const { x, y, limit } = geometry;
  const baseline = y(0);
  const ticks: { at: number; label: string }[] = [];
  if (scale) {
    const low = scale.toReal(-limit);
    const high = scale.toReal(limit);
    const step = niceStep(high - low);
    for (let value = Math.ceil(low / step) * step; value <= high; value += step) {
      ticks.push({ at: scale.toAxis(value), label: scale.format(value) });
    }
  }
  const muted = 'rgba(243,241,236,0.62)';

  return (
    <g>
      <line
        x1={CURVE_MARGIN.left}
        x2={width - CURVE_MARGIN.right}
        y1={baseline}
        y2={baseline}
        stroke={PALETTE.hairline}
      />
      {ticks.map((tick) => (
        <g key={tick.label}>
          <line x1={x(tick.at)} x2={x(tick.at)} y1={baseline} y2={baseline + 4} stroke={muted} />
          <text
            x={x(tick.at)}
            y={baseline + 16}
            textAnchor="middle"
            className="tabular text-[11px]"
            fill={muted}
          >
            {tick.label}
          </text>
        </g>
      ))}
      <text x={CURVE_MARGIN.left} y={baseline + 36} className="text-[12px]" fill={muted}>
        ← {axis.low}
      </text>
      <text
        x={width - CURVE_MARGIN.right}
        y={baseline + 36}
        textAnchor="end"
        className="text-[12px]"
        fill={muted}
      >
        {axis.high} →
      </text>
      <text
        x={width / 2}
        y={baseline + 36}
        textAnchor="middle"
        className="eyebrow hidden sm:block"
        fill={muted}
      >
        {axis.label}
      </text>
    </g>
  );
}

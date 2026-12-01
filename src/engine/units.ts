import type { RealUnits } from '@/types/atlas';

/**
 * Converts between the pooled-SD axis and the measure's own units. The axis is centred on the
 * midpoint of the two means and scaled by the pooled SD √((σ_w² + σ_m²) / 2).
 */
export function unitScale(units: RealUnits): {
  toReal: (x: number) => number;
  toAxis: (value: number) => number;
  format: (value: number) => string;
} {
  const midpoint = (units.women.mean + units.men.mean) / 2;
  const pooled = Math.sqrt((units.women.sd ** 2 + units.men.sd ** 2) / 2);
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: units.digits,
    maximumFractionDigits: units.digits,
  });
  return {
    toReal: (x) => midpoint + x * pooled,
    toAxis: (value) => (value - midpoint) / pooled,
    format: (value) => `${formatter.format(value)} ${units.symbol}`,
  };
}

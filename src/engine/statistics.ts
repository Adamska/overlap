import type { DistributionEffect, Effect, Group, RateEffect } from '@/types/atlas';

const INV_SQRT_TAU = 1 / Math.sqrt(2 * Math.PI);

export interface Curve {
  mean: number;
  sd: number;
}

export interface CurvePair {
  women: Curve;
  men: Curve;
}

export interface ResolvedEffect {
  d: number;
  sdRatio: number;
  /** Position of a fixed threshold in pooled-SD units, for effects reported as two rates. */
  threshold: number | null;
}

export type Magnitude = 'negligible' | 'small' | 'moderate' | 'large' | 'very large';

/** φ(x) = exp(−(x − μ)² / 2σ²) / (σ √2π) */
export function normalPdf(x: number, mean = 0, sd = 1): number {
  const z = (x - mean) / sd;
  return (INV_SQRT_TAU / sd) * Math.exp(-0.5 * z * z);
}

/** Abramowitz & Stegun 7.1.26, |error| < 1.5e-7. */
function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return sign * (1 - poly * Math.exp(-a * a));
}

/** Φ(x) = ½ [1 + erf((x − μ) / σ√2)] */
export function normalCdf(x: number, mean = 0, sd = 1): number {
  return 0.5 * (1 + erf((x - mean) / (sd * Math.SQRT2)));
}

/** Φ⁻¹(p) by Acklam's rational approximation, relative error < 1.15e-9. */
export function normalQuantile(p: number): number {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  const a = [
    -39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716,
    2.506628277459239,
  ] as const;
  const b = [
    -54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972,
    -13.28068155288572,
  ] as const;
  const c = [
    -0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734,
    4.374664141464968, 2.938163982698783,
  ] as const;
  const e = [
    0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416,
  ] as const;
  const tail = (q: number) =>
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((e[0] * q + e[1]) * q + e[2]) * q + e[3]) * q + 1);
  if (p < 0.02425) return tail(Math.sqrt(-2 * Math.log(p)));
  if (p > 1 - 0.02425) return -tail(Math.sqrt(-2 * Math.log(1 - p)));
  const q = p - 0.5;
  const r = q * q;
  return (
    ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
    (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  );
}

/**
 * Places both groups on a pooled-SD axis centred on the midpoint of their means.
 * With r = σ_men / σ_women and pooled variance (σ_w² + σ_m²) / 2 = 1:
 * σ_w = √(2 / (1 + r²)),  σ_m = r σ_w,  μ_w = +d/2,  μ_m = −d/2.
 */
export function curvePair(d: number, sdRatio = 1): CurvePair {
  const sdWomen = Math.sqrt(2 / (1 + sdRatio * sdRatio));
  return {
    women: { mean: d / 2, sd: sdWomen },
    men: { mean: -d / 2, sd: sdRatio * sdWomen },
  };
}

/**
 * Horizontal half-range and tallest density of a curve pair, shared by every view that draws
 * the two curves so that SVG strokes and WebGL particles land on the same pixels.
 */
export function curveFrame(d: number, sdRatio = 1): { limit: number; peak: number } {
  const pair = curvePair(d, sdRatio);
  return {
    limit: 3.5 + Math.abs(d) / 2,
    peak: normalPdf(0, 0, Math.min(pair.women.sd, pair.men.sd)),
  };
}

/**
 * Overlapping coefficient OVL = ∫ min(f, g) dx.
 * For equal variances this reduces to OVL = 2 Φ(−|d| / 2).
 */
export function overlapCoefficient(d: number, sdRatio = 1): number {
  if (Math.abs(sdRatio - 1) < 1e-6) return 2 * normalCdf(-Math.abs(d) / 2);
  const { women, men } = curvePair(d, sdRatio);
  const steps = 800;
  const lo = -9;
  const dx = 18 / steps;
  let area = 0;
  for (let i = 0; i <= steps; i += 1) {
    const x = lo + i * dx;
    const weight = i === 0 || i === steps ? 0.5 : 1;
    area += weight * Math.min(normalPdf(x, women.mean, women.sd), normalPdf(x, men.mean, men.sd));
  }
  return area * dx;
}

/**
 * Probability that a random woman scores above a random man (common-language effect size).
 * W − M ~ N(d, σ_w² + σ_m²) and σ_w² + σ_m² = 2 on the pooled axis, so P = Φ(d / √2).
 */
export function probabilityOfSuperiority(d: number): number {
  return normalCdf(d / Math.SQRT2);
}

export function pairsOutOfHundred(d: number): Record<Group, number> {
  const women = Math.round(probabilityOfSuperiority(d) * 100);
  return { women, men: 100 - women };
}

/** Cohen's U3: the share of the lower group that the average member of the higher group exceeds. */
export function averageExceeds(d: number): number {
  return normalCdf(Math.abs(d));
}

export function shareAbove(threshold: number, curve: Curve): number {
  return 1 - normalCdf(threshold, curve.mean, curve.sd);
}

export interface TailComparison {
  women: number;
  men: number;
  leading: Group;
  /** How many of the leading group sit beyond the threshold for each one of the other group. */
  ratio: number;
}

export function compareTails(d: number, threshold: number, sdRatio = 1): TailComparison {
  const pair = curvePair(d, sdRatio);
  const women = shareAbove(threshold, pair.women);
  const men = shareAbove(threshold, pair.men);
  const leading: Group = women >= men ? 'women' : 'men';
  const high = Math.max(women, men);
  const low = Math.max(Math.min(women, men), 1e-12);
  return { women, men, leading, ratio: high / low };
}

/**
 * Liability-threshold model for two observed rates: each group has a normally distributed
 * latent tendency and the event occurs above one shared cut-off t.
 * d = Φ⁻¹(p_w) − Φ⁻¹(p_m),  t = d/2 − Φ⁻¹(p_w).
 */
export function latentDifference(women: number, men: number): { d: number; threshold: number } {
  const clamp = (p: number) => Math.min(Math.max(p, 1e-6), 1 - 1e-6);
  const zWomen = normalQuantile(clamp(women));
  const zMen = normalQuantile(clamp(men));
  const d = zWomen - zMen;
  return { d, threshold: d / 2 - zWomen };
}

/**
 * Separation across several independent traits. With unit variances and no correlation the
 * Mahalanobis distance is D = √(Σ dᵢ²); overlap is 2 Φ(−D / 2) and the share of people a
 * best-possible rule would sort into the right group is Φ(D / 2).
 */
export function combinedSeparation(effects: readonly number[]): {
  distance: number;
  overlap: number;
  accuracy: number;
} {
  const distance = Math.sqrt(effects.reduce((sum, d) => sum + d * d, 0));
  return {
    distance,
    overlap: 2 * normalCdf(-distance / 2),
    accuracy: normalCdf(distance / 2),
  };
}

/** Bins follow Hyde (2005): ≤0.10 close to zero, ≤0.35 small, ≤0.65 moderate, ≤1.00 large. */
export function magnitude(d: number): Magnitude {
  const size = Math.abs(d);
  if (size <= 0.1) return 'negligible';
  if (size <= 0.35) return 'small';
  if (size <= 0.65) return 'moderate';
  if (size <= 1) return 'large';
  return 'very large';
}

export function resolveEffect(effect: DistributionEffect | RateEffect): ResolvedEffect;
export function resolveEffect(effect: Effect): ResolvedEffect | null;
export function resolveEffect(effect: Effect): ResolvedEffect | null {
  if (effect.kind === 'distribution') {
    return { d: effect.d, sdRatio: effect.sdRatio ?? 1, threshold: null };
  }
  if (effect.kind === 'rate') {
    const latent = latentDifference(effect.women, effect.men);
    return { d: latent.d, sdRatio: 1, threshold: latent.threshold };
  }
  return null;
}

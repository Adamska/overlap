import { describe, expect, it } from 'vitest';
import {
  combinedSeparation,
  compareTails,
  curvePair,
  latentDifference,
  normalCdf,
  normalPdf,
  normalQuantile,
  overlapCoefficient,
  pairsOutOfHundred,
  probabilityOfSuperiority,
  shareAbove,
} from '@/engine/statistics';

describe('normal distribution', () => {
  it('matches reference values', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 7);
    expect(normalCdf(1.959964)).toBeCloseTo(0.975, 6);
    expect(normalPdf(0)).toBeCloseTo(0.398942, 6);
  });

  it('inverts the CDF', () => {
    for (const p of [0.001, 0.025, 0.3, 0.5, 0.8, 0.999]) {
      expect(normalCdf(normalQuantile(p))).toBeCloseTo(p, 6);
    }
  });
});

describe('overlap', () => {
  it('equals 2Φ(−|d|/2) for equal spreads', () => {
    expect(overlapCoefficient(0.42)).toBeCloseTo(0.8337, 3);
    expect(overlapCoefficient(0)).toBeCloseTo(1, 6);
  });

  it('agrees between the closed form and numerical integration', () => {
    expect(overlapCoefficient(0.8, 1.000001)).toBeCloseTo(overlapCoefficient(0.8), 3);
  });

  it('keeps the pooled variance at one for unequal spreads', () => {
    const pair = curvePair(-2.08, 1.43);
    expect((pair.women.sd ** 2 + pair.men.sd ** 2) / 2).toBeCloseTo(1, 9);
    expect(pair.men.sd / pair.women.sd).toBeCloseTo(1.43, 9);
  });
});

describe('plain-language statistics', () => {
  it('turns d into pairs out of 100', () => {
    expect(probabilityOfSuperiority(0)).toBeCloseTo(0.5, 6);
    expect(pairsOutOfHundred(0.42)).toEqual({ women: 62, men: 38 });
  });

  it('recovers the reported rates from the latent model', () => {
    const { d, threshold } = latentDifference(0.42, 0.307);
    const pair = curvePair(d);
    expect(shareAbove(threshold, pair.women)).toBeCloseTo(0.42, 5);
    expect(shareAbove(threshold, pair.men)).toBeCloseTo(0.307, 5);
  });

  it('reports which group dominates a tail', () => {
    const tail = compareTails(-0.5, 2);
    expect(tail.leading).toBe('men');
    expect(tail.ratio).toBeGreaterThan(2);
  });

  it('combines independent traits by Mahalanobis distance', () => {
    const single = combinedSeparation([0.5]);
    const triple = combinedSeparation([0.5, 0.5, 0.5]);
    expect(single.overlap).toBeCloseTo(overlapCoefficient(0.5), 9);
    expect(triple.distance).toBeCloseTo(Math.sqrt(0.75), 9);
    expect(triple.overlap).toBeLessThan(single.overlap);
  });
});

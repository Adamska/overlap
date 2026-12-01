import { describe, expect, it } from 'vitest';
import { studies, studyById } from '@/data/studies';
import { buildCrowd, CROWD_SIZE } from '@/engine/crowdLayout';
import { overlapCoefficient, resolveEffect } from '@/engine/statistics';
import { crowdBase, describePairs, describeTail, nounsFor, summarize } from '@/engine/translate';
import { unitScale } from '@/engine/units';

describe('sentences', () => {
  it('writes a sentence and a headline figure for every study', () => {
    for (const study of studies) {
      const summary = summarize(study);
      expect(summary.translation.length).toBeGreaterThan(30);
      expect(summary.statValue).not.toMatch(/NaN|Infinity|undefined/);
    }
  });

  it('calls children girls and boys', () => {
    const study = studyById('reading');
    const nouns = nounsFor(study);
    expect(nouns.women.many).toBe('girls');
    expect(describeTail(0.3, 1, 1, nouns)).toContain('girls');
    if (study.effect.kind === 'distribution') {
      expect(describePairs(study.effect, nouns)).toContain('one girl and one boy');
    }
  });

  it('picks a crowd large enough to show the rarer outcome faithfully', () => {
    expect(crowdBase(0.42, 0.307)).toBe(100);
    expect(crowdBase(0.004, 0.08)).toBe(1000);
  });
});

describe('crowd of 100', () => {
  it('shares exactly as many spots as the overlap statistic states', () => {
    for (const study of studies) {
      if (study.effect.kind !== 'distribution') continue;
      const layout = buildCrowd(study.effect);
      const resolved = resolveEffect(study.effect);
      expect(layout?.dots).toHaveLength(CROWD_SIZE * 2);
      expect(layout?.pairs).toBe(
        Math.round(overlapCoefficient(resolved.d, resolved.sdRatio) * CROWD_SIZE),
      );
    }
  });
});

describe('real units', () => {
  it('round-trips between the pooled axis and measured units', () => {
    const grip = studyById('grip-strength');
    if (grip.effect.kind !== 'distribution' || !grip.effect.units)
      throw new Error('grip needs units');
    const scale = unitScale(grip.effect.units);
    expect(scale.toAxis(scale.toReal(1.3))).toBeCloseTo(1.3, 9);
    expect(scale.toReal(grip.effect.d / 2)).toBeCloseTo(grip.effect.units.women.mean, 1);
  });
});

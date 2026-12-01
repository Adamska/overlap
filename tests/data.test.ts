import { describe, expect, it } from 'vitest';
import { claims, VERDICTS } from '@/data/claims';
import { empathyGuides } from '@/data/empathyGuides';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { studies } from '@/data/studies';

const DOI = /^10\.\d{4,9}\/\S+$/;

describe('dataset integrity', () => {
  it('has unique ids and well-formed DOIs', () => {
    const ids = [...studies.map((study) => study.id), ...claims.map((claim) => claim.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const study of studies) {
      expect(study.citation.doi).toMatch(DOI);
      for (const entry of study.competing ?? []) expect(entry.doi).toMatch(DOI);
    }
    for (const claim of claims) {
      expect(claim.source.doi).toMatch(DOI);
      if (claim.counter) expect(claim.counter.doi).toMatch(DOI);
      expect(VERDICTS[claim.verdict]).toBeDefined();
    }
    for (const guide of empathyGuides) {
      for (const source of guide.sources) expect(source.doi).toMatch(DOI);
    }
  });

  it('keeps reported units consistent with the stated effect size', () => {
    for (const study of studies) {
      if (study.effect.kind !== 'distribution' || !study.effect.units) continue;
      const { women, men } = study.effect.units;
      const pooled = Math.sqrt((women.sd ** 2 + men.sd ** 2) / 2);
      expect((women.mean - men.mean) / pooled).toBeCloseTo(study.effect.d, 1);
      if (study.effect.sdRatio) expect(men.sd / women.sd).toBeCloseTo(study.effect.sdRatio, 1);
    }
  });

  it('keeps rates and shares inside their ranges', () => {
    for (const study of studies) {
      const { effect } = study;
      if (effect.kind === 'rate') {
        for (const rate of [effect.women, effect.men]) {
          expect(rate).toBeGreaterThan(0);
          expect(rate).toBeLessThan(1);
        }
      }
      if (effect.kind === 'gap' && effect.composition) expect(effect.women + effect.men).toBe(100);
    }
  });

  it('draws every mosaic trait from a study in the atlas', () => {
    const ids = new Set(studies.map((study) => study.id));
    for (const trait of MOSAIC_TRAITS) expect(ids.has(trait.studyId)).toBe(true);
  });
});

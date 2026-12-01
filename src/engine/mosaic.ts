import type { Group, MosaicProfile, MosaicTrait } from '@/types/atlas';
import { createRandom, gaussian } from './random';
import { normalCdf } from './statistics';

const groupSign = (group: Group): number => (group === 'women' ? 1 : -1);

/**
 * Draws one person: on every trait their score is their group mean (±d/2 on the pooled axis)
 * plus independent unit-variance noise. Real traits correlate modestly, so independence makes
 * the simulated mosaic slightly more scattered than a real one.
 */
export function simulateProfile(
  group: Group,
  seed: number,
  traits: readonly MosaicTrait[],
): MosaicProfile {
  const random = createRandom(seed * 7919 + (group === 'women' ? 104_729 : 15_485_863));
  const sign = groupSign(group);
  return { group, seed, scores: traits.map((trait) => (sign * trait.d) / 2 + gaussian(random)) };
}

/** Which group's average a score sits closer to; the midpoint between the two means is zero. */
export function nearerGroup(score: number, d: number): Group {
  return score * d >= 0 ? 'women' : 'men';
}

export function ownSideCount(profile: MosaicProfile, traits: readonly MosaicTrait[]): number {
  return traits.reduce(
    (count, trait, index) =>
      count + (nearerGroup(profile.scores[index] ?? 0, trait.d) === profile.group ? 1 : 0),
    0,
  );
}

/** Percentile of a score inside the person's own group: Φ(score − μ_group). */
export function percentileInGroup(score: number, group: Group, d: number): number {
  return normalCdf(score - (groupSign(group) * d) / 2);
}

/**
 * Share of people who land on their own group's side of the midpoint on every trait.
 * On one trait that share is Φ(|d| / 2); for independent traits the shares multiply.
 */
export function typicalOnEveryTrait(traits: readonly MosaicTrait[]): number {
  return traits.reduce((product, trait) => product * normalCdf(Math.abs(trait.d) / 2), 1);
}

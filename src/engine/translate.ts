import type {
  DistributionEffect,
  GapEffect,
  Group,
  PlainSummary,
  RateEffect,
  Study,
} from '@/types/atlas';
import {
  averageExceeds,
  compareTails,
  magnitude,
  overlapCoefficient,
  pairsOutOfHundred,
  type Magnitude,
} from './statistics';

const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

export interface GroupNoun {
  one: string;
  many: string;
  label: string;
}

export type GroupNouns = Record<Group, GroupNoun>;

export const GROUP_NOUN: GroupNouns = {
  women: { one: 'woman', many: 'women', label: 'Women' },
  men: { one: 'man', many: 'men', label: 'Men' },
};

const CHILD_NOUN: GroupNouns = {
  women: { one: 'girl', many: 'girls', label: 'Girls' },
  men: { one: 'boy', many: 'boys', label: 'Boys' },
};

export const nounsFor = (study?: Pick<Study, 'population'>): GroupNouns =>
  study?.population === 'children' ? CHILD_NOUN : GROUP_NOUN;

export const otherGroup = (group: Group): Group => (group === 'women' ? 'men' : 'women');

export const formatCount = (value: number): string => integer.format(value);

export const formatDecimal = (value: number): string => decimal.format(value);

export function formatOverlap(overlap: number): string {
  if (overlap >= 0.995) return 'over 99%';
  if (overlap < 0.01) return 'under 1%';
  return `${Math.round(overlap * 100)}%`;
}

export function formatShare(share: number): string {
  if (share >= 0.995) return 'nearly 100%';
  if (share >= 0.1) return `${Math.round(share * 100)}%`;
  if (share >= 0.01) return `${decimal.format(share * 100)}%`;
  if (share >= 0.001) return `${(share * 100).toFixed(2)}%`;
  return 'fewer than 1 in 1,000';
}

export function formatRatio(ratio: number): string {
  if (ratio > 1000) return 'more than 1,000';
  if (ratio >= 10) return integer.format(ratio);
  return decimal.format(ratio);
}

/**
 * Smallest round crowd in which both outcomes come out as whole people without distorting
 * either rate: each count must be at least one and within 6% of its exact value once rounded.
 */
export function crowdBase(women: number, men: number): number {
  const faithful = (rate: number, base: number): boolean => {
    const exact = rate * base;
    return exact >= 0.95 && Math.abs(Math.round(exact) - exact) / exact <= 0.06;
  };
  for (const base of [100, 1_000, 10_000, 100_000]) {
    if (faithful(women, base) && faithful(men, base)) return base;
  }
  return 100_000;
}

export function describePairs(effect: DistributionEffect, nouns: GroupNouns = GROUP_NOUN): string {
  const pairs = pairsOutOfHundred(effect.d);
  const { comparative } = effect.axis;
  const opening = `Out of 100 random pairs of one ${nouns.women.one} and one ${nouns.men.one}`;
  if (pairs.women === pairs.men) {
    return `${opening}, it is a coin flip: the ${nouns.women.one} ${comparative} about 50 times, and so does the ${nouns.men.one}.`;
  }
  const leading: Group = pairs.women > pairs.men ? 'women' : 'men';
  const trailing = otherGroup(leading);
  const rest =
    pairs[trailing] === 0
      ? `the ${nouns[trailing].one} almost never`
      : `the ${nouns[trailing].one} ${pairs[trailing]} ${pairs[trailing] === 1 ? 'time' : 'times'}`;
  return `${opening}, the ${nouns[leading].one} ${comparative} ${pairs[leading]} times and ${rest}.`;
}

export function describeOverlap(d: number, sdRatio = 1): string {
  return `Their two distributions overlap by ${formatOverlap(overlapCoefficient(d, sdRatio))}.`;
}

export function describeAverage(effect: DistributionEffect): string {
  const leading: Group = effect.d >= 0 ? 'women' : 'men';
  const share = Math.round(averageExceeds(effect.d) * 100);
  return `The average ${GROUP_NOUN[leading].one} sits above ${share}% of ${GROUP_NOUN[otherGroup(leading)].many}.`;
}

export function describeRate(effect: RateEffect, nouns: GroupNouns = GROUP_NOUN): string {
  const base = crowdBase(effect.women, effect.men);
  const women = Math.round(effect.women * base);
  const men = Math.round(effect.men * base);
  const crowd = formatCount(base);
  return `Out of ${crowd} ${nouns.women.many}, ${formatCount(women)} ${effect.event}. Out of ${crowd} ${nouns.men.many}, ${formatCount(men)}.`;
}

export function describeGap(effect: GapEffect): string {
  if (effect.composition) {
    return `Of every 100 ${effect.measure.toLowerCase()}, ${formatCount(effect.men)} involve men and ${formatCount(effect.women)} involve women.`;
  }
  return `${effect.measure}: ${formatDecimal(effect.women)} ${effect.unit} for women, ${formatDecimal(effect.men)} for men.`;
}

export function describeTail(
  d: number,
  threshold: number,
  sdRatio = 1,
  nouns: GroupNouns = GROUP_NOUN,
  where = 'this line',
): string {
  const tail = compareTails(d, threshold, sdRatio);
  const shares = `Beyond ${where} sit ${formatShare(tail.women)} of ${nouns.women.many} and ${formatShare(tail.men)} of ${nouns.men.many}`;
  if (tail.ratio < 1.05) return `${shares}: an even split.`;
  const leading = nouns[tail.leading];
  const other = nouns[otherGroup(tail.leading)];
  return `${shares}: about ${formatRatio(tail.ratio)} ${leading.many} for every ${other.one}.`;
}

const MAGNITUDE_PHRASE: Record<Magnitude, string> = {
  negligible: 'No meaningful difference',
  small: 'A small difference',
  moderate: 'A moderate difference',
  large: 'A large difference',
  'very large': 'A very large difference',
};

export const describeMagnitude = (d: number): string => MAGNITUDE_PHRASE[magnitude(d)];

function ratioStat(women: number, men: number): { value: string; leading: Group } {
  const leading: Group = women >= men ? 'women' : 'men';
  const ratio = Math.max(women, men) / Math.max(Math.min(women, men), 1e-9);
  return { value: `${formatRatio(ratio)}×`, leading };
}

export function summarize(study: Study): PlainSummary {
  const { effect } = study;
  const nouns = nounsFor(study);
  if (effect.kind === 'distribution') {
    const overlap = overlapCoefficient(effect.d, effect.sdRatio ?? 1);
    return {
      translation:
        study.translation ??
        `${describePairs(effect)} ${describeOverlap(effect.d, effect.sdRatio)}`,
      statValue: formatOverlap(overlap),
      statLabel: 'overlap',
    };
  }
  if (effect.kind === 'rate') {
    const stat = ratioStat(effect.women, effect.men);
    return {
      translation: study.translation ?? describeRate(effect, nouns),
      statValue: stat.value,
      statLabel: `more in ${nouns[stat.leading].many}`,
    };
  }
  if (effect.composition) {
    const leading: Group = effect.women >= effect.men ? 'women' : 'men';
    return {
      translation: study.translation ?? describeGap(effect),
      statValue: `${formatCount(Math.max(effect.women, effect.men))}%`,
      statLabel: `are ${nouns[leading].many}`,
    };
  }
  const stat = ratioStat(effect.women, effect.men);
  return {
    translation: study.translation ?? describeGap(effect),
    statValue: stat.value,
    statLabel: `more for ${nouns[stat.leading].many}`,
  };
}

import type { Effect, Group } from '@/types/atlas';
import { curvePair, normalQuantile, overlapCoefficient, resolveEffect } from './statistics';

export const CROWD_SIZE = 100;

export interface CrowdDot {
  group: Group;
  x: number;
  y: number;
  /** 1 for a fully lit person, lower for people who recede into the background. */
  lit: number;
  /** True when a woman and a man stand on the same spot. */
  paired: boolean;
}

export interface CrowdLayout {
  kind: 'mingled' | 'rates' | 'composition';
  /** 100 women followed by 100 men, in a stable order so dots can travel between layouts. */
  dots: CrowdDot[];
  width: number;
  height: number;
  /** Women who share a spot with a man, when the layout is a mingled crowd. */
  pairs: number;
}

const BIN_WIDTH = 0.3;
const PAIR_OFFSET = 0.17;
const GRID = 10;
const GRID_GAP = 3;
const DIM = 0.13;

interface Bin {
  women: number[];
  men: number[];
  pairs: number;
}

/**
 * Coarse columns can leave a lone woman and a lone man one column apart. Moving her across to
 * him, a shift of at most a fraction of a standard deviation, restores a shared spot that the
 * continuous curves contain. Returns false when no unpaired woman and man remain.
 */
function settleNearestPair(columns: readonly number[], binOf: (column: number) => Bin): boolean {
  let from: number | null = null;
  let to: number | null = null;
  let nearest = Infinity;
  for (const i of columns) {
    if (binOf(i).women.length <= binOf(i).pairs) continue;
    for (const j of columns) {
      if (binOf(j).men.length <= binOf(j).pairs || Math.abs(i - j) >= nearest) continue;
      nearest = Math.abs(i - j);
      from = i;
      to = j;
    }
  }
  if (from === null || to === null) return false;
  const mover = binOf(from).women.pop();
  if (mover === undefined) return false;
  binOf(to).women.unshift(mover);
  binOf(to).pairs += 1;
  return true;
}

/**
 * Stands each group on a shared number line, one person per percentile, and stacks them in
 * columns 0.3 SD wide. Within a column a woman and a man share a spot while both groups still
 * have someone to offer; the total number of shared spots is trimmed to 100 × OVL so the picture
 * counts exactly what the overlap statistic states.
 */
function mingledCrowd(d: number, sdRatio: number): CrowdLayout {
  const pair = curvePair(d, sdRatio);
  const bins = new Map<number, Bin>();
  const binOf = (column: number): Bin => {
    const existing = bins.get(column);
    if (existing) return existing;
    const created: Bin = { women: [], men: [], pairs: 0 };
    bins.set(column, created);
    return created;
  };

  for (let i = 0; i < CROWD_SIZE; i += 1) {
    const z = normalQuantile((i + 0.5) / CROWD_SIZE);
    binOf(Math.round((pair.women.mean + pair.women.sd * z) / BIN_WIDTH)).women.push(i);
    binOf(Math.round((pair.men.mean + pair.men.sd * z) / BIN_WIDTH)).men.push(i);
  }

  const columns = [...bins.keys()].sort((a, b) => a - b);
  let pairs = 0;
  for (const column of columns) {
    const bin = binOf(column);
    bin.pairs = Math.min(bin.women.length, bin.men.length);
    pairs += bin.pairs;
  }

  const target = Math.round(overlapCoefficient(d, sdRatio) * CROWD_SIZE);
  const outermostFirst = [...columns].sort((a, b) => Math.abs(b) - Math.abs(a));
  while (pairs > target) {
    const bin = outermostFirst.map(binOf).find((candidate) => candidate.pairs > 0);
    if (!bin) break;
    bin.pairs -= 1;
    pairs -= 1;
  }
  while (pairs < target && settleNearestPair(columns, binOf)) pairs += 1;

  const first = columns[0] ?? 0;
  const last = columns[columns.length - 1] ?? 0;
  const dots = new Array<CrowdDot>(CROWD_SIZE * 2);
  let tallest = 0;
  for (const column of columns) {
    const bin = binOf(column);
    const x = column - first + 1;
    let row = bin.pairs;
    for (let k = 0; k < bin.women.length; k += 1) {
      const paired = k < bin.pairs;
      dots[bin.women[k]!] = {
        group: 'women',
        x: paired ? x - PAIR_OFFSET : x,
        y: paired ? k : row,
        lit: 1,
        paired,
      };
      if (!paired) row += 1;
    }
    for (let k = 0; k < bin.men.length; k += 1) {
      const paired = k < bin.pairs;
      dots[CROWD_SIZE + bin.men[k]!] = {
        group: 'men',
        x: paired ? x + PAIR_OFFSET : x,
        y: paired ? k : row,
        lit: 1,
        paired,
      };
      if (!paired) row += 1;
    }
    tallest = Math.max(tallest, row);
  }

  return { kind: 'mingled', dots, width: last - first + 2, height: tallest, pairs };
}

function gridDot(group: Group, cell: number, originX: number, lit: number): CrowdDot {
  return { group, x: originX + (cell % GRID), y: Math.floor(cell / GRID), lit, paired: false };
}

/** Two crowds of 100, side by side, with as many people lit as the reported rate implies. */
function ratesCrowd(women: number, men: number): CrowdLayout {
  const grid = (group: Group, rate: number, originX: number): CrowdDot[] => {
    const lit = Math.round(rate * CROWD_SIZE);
    return Array.from({ length: CROWD_SIZE }, (_, cell) => {
      const faint = cell === 0 && rate > 0 ? 0.45 : DIM;
      return gridDot(group, cell, originX, cell < lit ? 1 : faint);
    });
  };
  return {
    kind: 'rates',
    dots: [...grid('women', women, 0.5), ...grid('men', men, GRID + GRID_GAP + 0.5)],
    width: GRID * 2 + GRID_GAP,
    height: GRID,
    pairs: 0,
  };
}

/** One crowd of 100 cases, coloured by who they are. */
function compositionCrowd(women: number, men: number): CrowdLayout {
  const menCount = Math.round((men / (women + men)) * CROWD_SIZE);
  const dots: CrowdDot[] = [];
  for (let i = 0; i < CROWD_SIZE; i += 1) {
    const cell = menCount + i;
    dots.push(
      cell < CROWD_SIZE ? gridDot('women', cell, 0.5, 1) : gridDot('women', CROWD_SIZE - 1, 0.5, 0),
    );
  }
  for (let i = 0; i < CROWD_SIZE; i += 1) {
    dots.push(i < menCount ? gridDot('men', i, 0.5, 1) : gridDot('men', 0, 0.5, 0));
  }
  return { kind: 'composition', dots, width: GRID, height: GRID, pairs: 0 };
}

export function buildCrowd(effect: Effect): CrowdLayout | null {
  if (effect.kind === 'rate') return ratesCrowd(effect.women, effect.men);
  if (effect.kind === 'gap') {
    return effect.composition ? compositionCrowd(effect.women, effect.men) : null;
  }
  const resolved = resolveEffect(effect);
  return mingledCrowd(resolved.d, resolved.sdRatio);
}

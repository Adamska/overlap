import { createRandom, gaussian, type Random } from '@/engine/random';
import { normalPdf, normalQuantile } from '@/engine/statistics';
import { LANE_COUNT, LANE_HEIGHT, laneX, laneY, laneZ } from './mosaicLanes';

export interface FieldAttributes {
  /** x: height fraction under the curve, y/z: free randoms, w: morph delay. */
  seed: Float32Array;
  /** x: +1 for women, −1 for men, y: standard normal deviate. */
  core: Float32Array;
  /** xyz: resting position in the continuum, w: angular speed of its cluster. */
  galaxy: Float32Array;
  mosaic: Float32Array;
  /** x: inside the overlap zone of its cluster, y: inside the overlap zone of its lane. */
  shared: Float32Array;
  /** Three independent standard normal deviates, one per axis of the combined-traits cloud. */
  triad: Float32Array;
}

export interface ClusterCenter {
  x: number;
  z: number;
  /** Angular speed of the cluster's orbit, in radians per second. */
  speed: number;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const CLUSTER_UNIT = 0.15;
const RING_INNER = 2.85;
const RING_OUTER = 4.95;
const PEAK_DENSITY = normalPdf(0);

/** Equal-area spacing on an annulus: r = √(r₀² + t (r₁² − r₀²)), most alike studies innermost. */
function clusterRadius(index: number, count: number): number {
  const spread = count > 1 ? index / (count - 1) : 0;
  return Math.sqrt(
    RING_INNER * RING_INNER + spread * (RING_OUTER * RING_OUTER - RING_INNER * RING_INNER),
  );
}

/** Resting centre of one study's cluster in the continuum, before its orbit rotates it. */
export function clusterCenter(index: number, count: number): ClusterCenter {
  const radius = clusterRadius(index, count);
  const theta = index * GOLDEN_ANGLE;
  return {
    x: radius * Math.cos(theta),
    z: radius * Math.sin(theta),
    speed: 0.05 / (0.7 + radius * 0.4),
  };
}

function shuffled(length: number, random: Random): Uint32Array {
  const order = new Uint32Array(length);
  for (let i = 0; i < length; i += 1) order[i] = i;
  for (let i = length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const swap = order[i]!;
    order[i] = order[j]!;
    order[j] = swap;
  }
  return order;
}

/**
 * A point drawn at height u·f(x) under its own density f lies under the other group's density g
 * exactly when u·f(x) ≤ g(x). The share of such points equals the overlapping coefficient.
 */
const isShared = (u: number, z: number, signedGap: number): number =>
  u * normalPdf(z) <= normalPdf(z + signedGap) ? 1 : 0;

/**
 * Lays out every simulated person for every scene state. Instance slots are shuffled so any
 * prefix of the buffer is an unbiased sample, which lets the renderer shed particles under load.
 */
export function buildFieldAttributes(
  count: number,
  clusterEffects: readonly number[],
  laneEffects: readonly number[],
): FieldAttributes {
  const random = createRandom(20_261_201);
  const half = count / 2;
  const clusters = clusterEffects.length;
  const perCluster = Math.ceil(half / clusters);
  const perLane = Math.ceil(half / LANE_COUNT);
  const slots = shuffled(count, random);
  const ranks = shuffled(half, random);

  const seed = new Float32Array(count * 4);
  const core = new Float32Array(count * 2);
  const galaxy = new Float32Array(count * 4);
  const mosaic = new Float32Array(count * 3);
  const shared = new Float32Array(count * 2);
  const triad = new Float32Array(count * 3);

  for (let q = 0; q < count; q += 1) {
    const slot = slots[q]!;
    const side = q % 2 === 0 ? 1 : -1;
    const person = q >> 1;
    const u = random();

    seed[slot * 4] = u;
    seed[slot * 4 + 1] = random();
    seed[slot * 4 + 2] = random();
    seed[slot * 4 + 3] = random();
    core[slot * 2] = side;
    core[slot * 2 + 1] = normalQuantile((ranks[person]! + 0.5) / half);

    const cluster = person % clusters;
    const clusterEffect = clusterEffects[cluster] ?? 0;
    const zCluster = normalQuantile((Math.floor(person / clusters) + 0.5) / perCluster);
    const radius = clusterRadius(cluster, clusters);
    const theta = cluster * GOLDEN_ANGLE;
    const along = radius + (side * clusterEffect * 0.5 + zCluster) * CLUSTER_UNIT;
    const across = gaussian(random) * CLUSTER_UNIT;
    galaxy[slot * 4] = along * Math.cos(theta) - across * Math.sin(theta);
    galaxy[slot * 4 + 1] = gaussian(random) * CLUSTER_UNIT * 0.85;
    galaxy[slot * 4 + 2] = along * Math.sin(theta) + across * Math.cos(theta);
    galaxy[slot * 4 + 3] = 0.05 / (0.7 + radius * 0.4);
    shared[slot * 2] = isShared(u, zCluster, side * clusterEffect);

    const lane = person % LANE_COUNT;
    const laneEffect = laneEffects[lane] ?? 0;
    const zLane = normalQuantile((Math.floor(person / LANE_COUNT) + 0.5) / perLane);
    mosaic[slot * 3] = laneX(side * laneEffect * 0.5 + zLane);
    mosaic[slot * 3 + 1] = laneY(lane) + ((u * normalPdf(zLane)) / PEAK_DENSITY) * LANE_HEIGHT;
    mosaic[slot * 3 + 2] = laneZ(lane) + side * 0.05 + (random() - 0.5) * 0.12;
    shared[slot * 2 + 1] = isShared(u, zLane, side * laneEffect);

    triad[slot * 3] = gaussian(random);
    triad[slot * 3 + 1] = gaussian(random);
    triad[slot * 3 + 2] = gaussian(random);
  }

  return { seed, core, galaxy, mosaic, shared, triad };
}

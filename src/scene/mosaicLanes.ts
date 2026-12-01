export const LANE_COUNT = 8;
export const LANE_HEIGHT = 0.74;

const LANE_UNIT = 0.82;
const LANE_RISE = 0.84;
const LANE_DEPTH = 0.32;
const LANE_SHIFT = 1.1;

/** Horizontal position of a pooled-SD score inside any lane. */
export const laneX = (score: number): number => LANE_SHIFT + score * LANE_UNIT;

export const laneY = (lane: number): number => ((LANE_COUNT - 1) / 2 - lane) * LANE_RISE - 0.35;

export const laneZ = (lane: number): number => (lane - (LANE_COUNT - 1) / 2) * LANE_DEPTH;

export const LANE_LABEL_X = laneX(-4.1);

import type { Group } from '@/types/atlas';
import { normalCdf } from './statistics';

/**
 * Stylised physiological rhythms. Shapes follow textbook physiology; they are drawn to be read,
 * not to stand in for any one person's measurements.
 */

export const CYCLE_DAYS = 28;
export const DAY_HOURS = 24;

export type RhythmSignal = 'temperature' | 'hormones' | 'alertness';

const TAU = Math.PI * 2;
const bump = (x: number, centre: number, width: number): number =>
  Math.exp(-((x - centre) ** 2) / (2 * width * width));
const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

/** Share of the luteal state: rises after ovulation near day 14, falls before the next cycle. */
export function lutealShare(day: number): number {
  return smoothstep(14, 17, day) * (1 - smoothstep(25.5, 28, day));
}

/**
 * Core body temperature in °C. The daily wave is a cosine with its peak near 17:00 and a
 * 0.8 °C swing. In the luteal phase the baseline rises by about 0.3 °C and the swing flattens.
 */
export function coreTemperature(hour: number, day: number, group: Group): number {
  const luteal = group === 'women' ? lutealShare(day) : 0;
  const amplitude = 0.4 * (1 - 0.3 * luteal);
  return 36.8 + 0.3 * luteal + amplitude * Math.cos((TAU * (hour - 17)) / DAY_HOURS);
}

/** Oestradiol as a share of its peak: a sharp rise before ovulation and a broad luteal plateau. */
export function oestradiol(day: number): number {
  return Math.min(1, 0.08 + 0.92 * bump(day, 13, 1.9) + 0.48 * bump(day, 21.5, 3.4));
}

/** Progesterone as a share of its peak: near zero until ovulation, then one luteal dome. */
export function progesterone(day: number): number {
  return 0.03 + 0.97 * bump(day, 21.5, 3.1);
}

/** Testosterone in men as a share of the morning peak: about a quarter lower by evening. */
export function testosterone(hour: number): number {
  return 0.875 + 0.125 * Math.cos((TAU * (hour - 8)) / DAY_HOURS);
}

/**
 * Cortisol as a share of its peak, shared by both sexes. With θ = 2π (h − 8) / 24, the skewed
 * phase θ − 0.6 (1 − cos θ) gives a steep climb before waking and a slow decline through the
 * day, while staying smooth and periodic: c = 0.1 + 0.9 [(1 + cos θ′) / 2]^1.6.
 */
export function cortisol(hour: number): number {
  const theta = (TAU * (hour - 8)) / DAY_HOURS;
  const skewed = theta - 0.6 * (1 - Math.cos(theta));
  return 0.1 + 0.9 * ((1 + Math.cos(skewed)) / 2) ** 1.6;
}

/**
 * Alertness as a share of the daily peak: a 24-hour wave plus a 12-hour harmonic, which
 * together produce the trough before dawn, the dip after lunch and the evening second wind.
 */
export function alertness(hour: number): number {
  const daily = Math.cos((TAU * (hour - 15.5)) / DAY_HOURS);
  const harmonic = Math.cos((2 * TAU * (hour - 9)) / DAY_HOURS);
  return Math.min(1, Math.max(0, (0.54 + 0.3 * daily + 0.2 * harmonic) / 0.84));
}

export function cyclePhase(day: number): string {
  if (day < 6) return 'menstruation';
  if (day < 13) return 'follicular phase';
  if (day < 16) return 'ovulation';
  return 'luteal phase';
}

const NEUTRAL_TEMPERATURE = 23;
const VOTE_PER_DEGREE = 0.32;
const DISSATISFACTION_ODDS_RATIO = 1.74;

/**
 * Share of people dissatisfied with a room temperature. Men follow Fanger's comfort equation,
 * PPD = 100 − 95 exp(−0.03353 v⁴ − 0.2179 v²), with predicted vote v proportional to the
 * distance from a neutral 23 °C. Women share the same neutral point; their odds of
 * dissatisfaction are multiplied by the pooled ratio of 1.74 (Karjalainen, 2012).
 */
export function thermalDissatisfaction(celsius: number, group: Group): number {
  const vote = (celsius - NEUTRAL_TEMPERATURE) * VOTE_PER_DEGREE;
  const men = 1 - 0.95 * Math.exp(-0.03353 * vote ** 4 - 0.2179 * vote ** 2);
  if (group === 'men') return men;
  const odds = (DISSATISFACTION_ODDS_RATIO * men) / (1 - men);
  return odds / (1 + odds);
}

const HALF_LIFE_HOURS = 2.6;
const ELIMINATION = Math.LN2 / HALF_LIFE_HOURS;
const ABSORPTION = 1.21;
const PEAK_MEN_10MG = 94;
const FEMALE_EXPOSURE = 1.45;
const LOG_SPREAD = 0.44;
export const IMPAIRMENT_THRESHOLD = 50;

const shape = (hours: number): number =>
  Math.exp(-ELIMINATION * hours) - Math.exp(-ABSORPTION * hours);
const PEAK_TIME = Math.log(ABSORPTION / ELIMINATION) / (ABSORPTION - ELIMINATION);

/**
 * Median zolpidem blood level in ng/mL from a one-compartment model with first-order
 * absorption and elimination, C(t) ∝ e^(−k_e t) − e^(−k_a t), k_e = ln 2 / t½. Typical values:
 * a 2.6 h half-life and a peak near 1.6 h. Women's exposure is 45% higher at the same dose.
 */
export function zolpidemLevel(hours: number, doseMg: number, group: Group): number {
  const peak = PEAK_MEN_10MG * (doseMg / 10) * (group === 'women' ? FEMALE_EXPOSURE : 1);
  return (peak * Math.max(shape(hours), 0)) / shape(PEAK_TIME);
}

/**
 * Share of a group above the impairment threshold, with log-normal variation between people:
 * P = 1 − Φ((ln 50 − ln C) / σ). The spread σ = 0.44 and the men's peak are calibrated so the
 * model returns the FDA's figures of 15% of women and 3% of men eight hours after 10 mg.
 */
export function shareImpaired(hours: number, doseMg: number, group: Group): number {
  const level = zolpidemLevel(hours, doseMg, group);
  if (level <= 0) return 0;
  return 1 - normalCdf((Math.log(IMPAIRMENT_THRESHOLD) - Math.log(level)) / LOG_SPREAD);
}

/** Bounds of the central 90% of people around the median level. */
export function levelBand(level: number): [number, number] {
  const factor = Math.exp(1.645 * LOG_SPREAD);
  return [level / factor, level * factor];
}

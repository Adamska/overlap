/**
 * Published figures behind the rhythms section. Every value here is quoted from the paper named
 * beside it; nothing is modelled.
 */

/** Duffy et al. (2011), PNAS: intrinsic circadian period measured under forced desynchrony. */
export const CIRCADIAN = {
  women: { mean: 24.09, sd: 0.2, shorterThanDay: 0.346 },
  men: { mean: 24.19, sd: 0.19, shorterThanDay: 0.143 },
} as const;

/** Bull et al. (2019), npj Digital Medicine: 612,613 ovulatory cycles from 124,648 users. */
export const CYCLE = {
  meanLength: 29.3,
  follicular: 16.9,
  luteal: 12.4,
  exactly28: 0.13,
} as const;

/**
 * Chang & Kajackaite (2019), PLOS ONE: change in test performance per 1 °C warmer, in percent,
 * across rooms from 16 to 33 °C. Men's estimates were not statistically different from zero.
 */
export const TEMPERATURE_SLOPES = {
  maths: { women: 1.76, men: -0.63, menSignificant: false },
  verbal: { women: 1.03, men: -0.6, menSignificant: false },
} as const;

/**
 * FDA Drug Safety Communication, 10 January 2013, summarised by Farkas, Unger & Temple (2013),
 * NEJM: share of people above 50 ng/mL of zolpidem eight hours after a dose.
 */
export const ZOLPIDEM = [
  { form: 'Immediate release, 10 mg', women: 0.15, men: 0.03 },
  { form: 'Extended release, 12.5 mg', women: 0.33, men: 0.25 },
] as const;

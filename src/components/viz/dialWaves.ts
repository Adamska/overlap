import { curveCardinalClosed, lineRadial } from 'd3-shape';
import {
  alertness,
  coreTemperature,
  cortisol,
  CYCLE_DAYS,
  DAY_HOURS,
  oestradiol,
  progesterone,
  testosterone,
  type RhythmSignal,
} from '@/engine/rhythms';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';

export interface Wave {
  label: string;
  color: string;
  dashed?: boolean;
  /** Value from 0 to 1 at a position on the ring. */
  at: (position: number) => number;
  format: (value: number) => string;
}

export const CENTRE = 220;
export type Ring = { base: number; swing: number; span: number; tickRadius: number };

export const DAY_RING: Ring = { base: 96, swing: 24, span: DAY_HOURS, tickRadius: 56 };
export const MONTH_RING: Ring = { base: 164, swing: 20, span: CYCLE_DAYS, tickRadius: 204 };

const degrees = (value: number): string => `${value.toFixed(1)} °C`;
const share = (value: number): string => `${Math.round(value * 100)}% of peak`;
const scaleTemperature = (celsius: number): number => (celsius - 36.3) / 1.2;
const unscaleTemperature = (value: number): number => value * 1.2 + 36.3;

export function waves(
  signal: RhythmSignal,
  hour: number,
  day: number,
): { daily: Wave[]; monthly: Wave[] } {
  if (signal === 'temperature') {
    const temperature = (group: 'women' | 'men', label: string, daily: boolean): Wave => ({
      label,
      color: GROUP_COLOR[group],
      at: (position) =>
        scaleTemperature(
          daily ? coreTemperature(position, day, group) : coreTemperature(hour, position, group),
        ),
      format: (value) => degrees(unscaleTemperature(value)),
    });
    return {
      daily: [temperature('women', 'Women, today', true), temperature('men', 'Men, today', true)],
      monthly: [
        temperature('women', 'Women, this hour', false),
        temperature('men', 'Men, this hour', false),
      ],
    };
  }
  if (signal === 'hormones') {
    return {
      daily: [
        { label: 'Cortisol, everyone', color: PALETTE.pearl, at: cortisol, format: share },
        { label: 'Testosterone, men', color: GROUP_COLOR.men, at: testosterone, format: share },
      ],
      monthly: [
        { label: 'Oestradiol, women', color: GROUP_COLOR.women, at: oestradiol, format: share },
        {
          label: 'Progesterone, women',
          color: GROUP_COLOR.women,
          dashed: true,
          at: progesterone,
          format: share,
        },
        {
          label: 'Testosterone, men',
          color: GROUP_COLOR.men,
          at: () => 0.5,
          format: () => 'no monthly cycle',
        },
      ],
    };
  }
  return {
    daily: [{ label: 'Alertness, everyone', color: PALETTE.pearl, at: alertness, format: share }],
    monthly: [
      {
        label: 'Across the month',
        color: PALETTE.pearl,
        at: () => 0.5,
        format: () => 'no reliable rhythm found',
      },
    ],
  };
}

export function ringPath(wave: Wave, ring: Ring): string {
  const samples = Array.from({ length: 96 }, (_, index) => (index / 96) * ring.span);
  return (
    lineRadial<number>()
      .angle((position) => (position / ring.span) * Math.PI * 2)
      .radius((position) => ring.base + ring.swing * (2 * wave.at(position) - 1))
      .curve(curveCardinalClosed)(samples) ?? ''
  );
}

export function point(position: number, value: number, ring: Ring): [number, number] {
  const angle = (position / ring.span) * Math.PI * 2;
  const radius = ring.base + ring.swing * (2 * value - 1);
  return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
}

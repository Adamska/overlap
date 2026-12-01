'use client';

import { curveLinearClosed, lineRadial } from 'd3-shape';
import { nearerGroup } from '@/engine/mosaic';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import type { Group, MosaicProfile, MosaicTrait } from '@/types/atlas';

const WIDTH = 520;
const HEIGHT = 380;
const INNER = 26;
const OUTER = 128;
const LIMIT = 3;

/** Radius for a pooled-SD score: −3 SD at the hub, +3 SD at the rim. */
const radiusOf = (score: number): number => {
  const clamped = Math.max(-LIMIT, Math.min(LIMIT, score));
  return INNER + ((clamped + LIMIT) / (LIMIT * 2)) * (OUTER - INNER);
};

interface MosaicConstellationProps {
  profile: MosaicProfile;
  traits: readonly MosaicTrait[];
}

/**
 * One person as a constellation. Each spoke is a trait, running from low at the hub to high at
 * the rim. The faint gold and verdigris outlines trace the two group averages; each star takes
 * the colour of the average it sits nearer to.
 */
export function MosaicConstellation({ profile, traits }: MosaicConstellationProps) {
  const angleOf = (index: number) => (index / traits.length) * Math.PI * 2;
  const outline = lineRadial<number>()
    .angle((_, index) => angleOf(index))
    .radius((score) => radiusOf(score))
    .curve(curveLinearClosed);
  const average = (group: Group) =>
    outline(traits.map((trait) => ((group === 'women' ? 1 : -1) * trait.d) / 2)) ?? '';
  const position = (index: number, radius: number): [number, number] => [
    Math.sin(angleOf(index)) * radius,
    -Math.cos(angleOf(index)) * radius,
  ];

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Trait profile of one simulated ${profile.group === 'women' ? 'woman' : 'man'}`}
      className="w-full max-w-[520px]"
    >
      <g transform={`translate(${WIDTH / 2} ${HEIGHT / 2})`}>
        {[-LIMIT, 0, LIMIT].map((score) => (
          <circle
            key={score}
            r={radiusOf(score)}
            fill="none"
            stroke={PALETTE.hairline}
            strokeDasharray={score === 0 ? '2 4' : undefined}
          />
        ))}
        {traits.map((trait, index) => {
          const [x, y] = position(index, OUTER);
          const [labelX, labelY] = position(index, OUTER + 22);
          const anchor = Math.abs(labelX) < 12 ? 'middle' : labelX > 0 ? 'start' : 'end';
          return (
            <g key={trait.id}>
              <line x1={0} y1={0} x2={x} y2={y} stroke={PALETTE.hairline} />
              <text
                x={labelX}
                y={labelY + 4}
                textAnchor={anchor}
                className="text-[10.5px]"
                fill="rgba(243,241,236,0.62)"
              >
                {trait.label}
              </text>
            </g>
          );
        })}

        <path
          d={average('women')}
          fill="none"
          stroke={GROUP_COLOR.women}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path
          d={average('men')}
          fill="none"
          stroke={GROUP_COLOR.men}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path
          d={outline(profile.scores) ?? ''}
          fill="rgba(248,250,252,0.05)"
          stroke={PALETTE.pearl}
          strokeWidth="1.4"
          style={{ filter: 'drop-shadow(0 0 6px rgba(248,250,252,0.6))' }}
        />

        {profile.scores.map((score, index) => {
          const trait = traits[index];
          if (!trait) return null;
          const [x, y] = position(index, radiusOf(score));
          const color = GROUP_COLOR[nearerGroup(score, trait.d)];
          return (
            <circle
              key={trait.id}
              cx={x}
              cy={y}
              r="5"
              fill={color}
              stroke={PALETTE.obsidian}
              strokeWidth="1.5"
              style={{ filter: `drop-shadow(0 0 6px ${color})` }}
            />
          );
        })}
      </g>
    </svg>
  );
}

import { normalPdf } from '@/engine/statistics';
import { otherGroup, type GroupNouns } from '@/engine/translate';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import type { Group } from '@/types/atlas';
import { tailFill, type CurveGeometry } from './curveGeometry';

const GROUPS: readonly Group[] = ['women', 'men'];

interface CurveLayersProps {
  geometry: CurveGeometry;
  threshold: number;
  showTail: boolean;
  nouns: GroupNouns;
}

/** The static ink of the chart: both curves, their shared area, the tails and the two averages. */
export function CurveLayers({ geometry, threshold, showTail, nouns }: CurveLayersProps) {
  const { x, y, pair } = geometry;
  const baseline = y(0);

  return (
    <>
      <defs>
        {GROUPS.map((group) => (
          <linearGradient key={group} id={`fill-${group}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={GROUP_COLOR[group]} stopOpacity="0.18" />
            <stop offset="100%" stopColor={GROUP_COLOR[group]} stopOpacity="0.02" />
          </linearGradient>
        ))}
        <linearGradient id="fill-shared" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.pearl} stopOpacity="0.2" />
          <stop offset="100%" stopColor={PALETTE.pearl} stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {GROUPS.map((group) => (
        <path key={group} d={geometry.fill[group]} fill={`url(#fill-${group})`} />
      ))}
      <path d={geometry.fill.shared} fill="url(#fill-shared)" />
      {showTail &&
        GROUPS.map((group) => (
          <path
            key={group}
            d={tailFill(geometry, group, threshold)}
            fill={GROUP_COLOR[group]}
            fillOpacity="0.5"
          />
        ))}
      {GROUPS.map((group) => (
        <g key={group}>
          <path
            d={geometry.stroke[group]}
            fill="none"
            stroke={GROUP_COLOR[group]}
            strokeWidth="1.5"
          />
          <line
            x1={x(pair[group].mean)}
            x2={x(pair[group].mean)}
            y1={y(normalPdf(0, 0, pair[group].sd))}
            y2={baseline}
            stroke={GROUP_COLOR[group]}
            strokeOpacity="0.55"
            strokeDasharray="2 4"
          />
          <text
            x={x(pair[group].mean)}
            y={y(normalPdf(0, 0, pair[group].sd)) - 12}
            textAnchor={pair[group].mean >= pair[otherGroup(group)].mean ? 'start' : 'end'}
            className="eyebrow"
            fill={GROUP_COLOR[group]}
          >
            Average {nouns[group].one}
          </text>
        </g>
      ))}
    </>
  );
}

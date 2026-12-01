import { resolveEffect } from '@/engine/statistics';
import { GROUP_COLOR } from '@/theme/palette';
import type { Effect } from '@/types/atlas';

const SIZE = 30;
const RADIUS = 8;
const MAX_SHIFT = 7;

/** A thumbnail of the finding: two discs that drift apart as the difference grows. */
export function OverlapGlyph({ effect }: { effect: Effect }) {
  const resolved = resolveEffect(effect);

  if (!resolved && effect.kind === 'gap') {
    const tallest = Math.max(effect.women, effect.men);
    return (
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
        {(['men', 'women'] as const).map((group, index) => {
          const height = Math.max(2, (effect[group] / tallest) * 20);
          return (
            <rect
              key={group}
              x={8 + index * 9}
              y={25 - height}
              width={5}
              height={height}
              rx={1}
              fill={GROUP_COLOR[group]}
            />
          );
        })}
      </svg>
    );
  }

  const d = resolved?.d ?? 0;
  const shift = (Math.max(-3, Math.min(3, d)) / 3) * MAX_SHIFT;
  return (
    <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
      <g style={{ mixBlendMode: 'screen' }}>
        <circle
          cx={SIZE / 2 - shift}
          cy={SIZE / 2}
          r={RADIUS}
          fill={GROUP_COLOR.men}
          fillOpacity="0.85"
        />
        <circle
          cx={SIZE / 2 + shift}
          cy={SIZE / 2}
          r={RADIUS}
          fill={GROUP_COLOR.women}
          fillOpacity="0.85"
          style={{ mixBlendMode: 'screen' }}
        />
      </g>
    </svg>
  );
}

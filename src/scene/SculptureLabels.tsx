'use client';

import { Html, Line } from '@react-three/drei';
import { HERO_VISUALS } from '@/data/heroSteps';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { curvePair, normalPdf } from '@/engine/statistics';
import { useOverlapStore } from '@/store/useOverlapStore';
import { GROUP_COLOR, GROUP_LABEL } from '@/theme/palette';
import type { Group } from '@/types/atlas';
import { LANE_LABEL_X, laneY, laneZ } from './mosaicLanes';
import { COMBINE_UNIT, RIDGE_HEIGHT } from './sceneUnits';

const AXIS_END = 3.4 * COMBINE_UNIT;
const AXES: readonly [number, number, number][] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

function GroupTag({ group }: { group: Group }) {
  return (
    <span className="label-in eyebrow pointer-events-none flex -translate-y-full items-center gap-2 pb-3 whitespace-nowrap text-alabaster/85 select-none">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: GROUP_COLOR[group] }} />
      {GROUP_LABEL[group]}
    </span>
  );
}

/** Tags float just above each peak, at density φ(0) / σ on the ridge's vertical axis. */
function RidgeLabels({ d, sdRatio }: { d: number; sdRatio: number }) {
  const pair = curvePair(d, sdRatio);
  const nudge = (d >= 0 ? 1 : -1) * Math.max(0, 0.9 - Math.abs(d) / 2);
  return (
    <>
      {(['women', 'men'] as const).map((group) => (
        <Html
          key={group}
          center
          position={[
            pair[group].mean + (group === 'women' ? nudge : -nudge),
            normalPdf(0, 0, pair[group].sd) * RIDGE_HEIGHT,
            0,
          ]}
          zIndexRange={[4, 0]}
        >
          <GroupTag group={group} />
        </Html>
      ))}
    </>
  );
}

function LaneLabels() {
  return (
    <>
      {MOSAIC_TRAITS.map((trait, lane) => (
        <Html
          key={trait.id}
          position={[LANE_LABEL_X, laneY(lane) + 0.2, laneZ(lane)]}
          zIndexRange={[4, 0]}
        >
          <div className="label-in pointer-events-none -translate-x-full -translate-y-1/2 pr-3 text-right whitespace-nowrap select-none">
            <span className="text-[12px] text-alabaster/75">{trait.label}</span>
          </div>
        </Html>
      ))}
    </>
  );
}

function AxisLabels({ traitIds }: { traitIds: readonly string[] }) {
  return (
    <>
      {traitIds.map((id, axis) => {
        const direction = AXES[axis];
        if (!direction) return null;
        const [x, y, z] = direction;
        return (
          <Line
            key={`axis-${axis}`}
            points={[
              [-x * AXIS_END, -y * AXIS_END, -z * AXIS_END],
              [x * AXIS_END, y * AXIS_END, z * AXIS_END],
            ]}
            color="#F3F1EC"
            transparent
            opacity={0.28}
            lineWidth={1}
            depthTest={false}
          />
        );
      })}
      {traitIds.map((id, axis) => {
        const trait = MOSAIC_TRAITS.find((entry) => entry.id === id);
        const direction = AXES[axis];
        if (!trait || !direction) return null;
        const [x, y, z] = direction;
        return (
          <Html
            key={`${axis}-${id}`}
            center
            position={[x * AXIS_END, y * AXIS_END, z * AXIS_END]}
            zIndexRange={[4, 0]}
          >
            <span className="label-in pointer-events-none block rounded-sm bg-obsidian/70 px-2 py-1 text-[12px] whitespace-nowrap text-alabaster/85 select-none">
              {trait.label} · {trait.high}
            </span>
          </Html>
        );
      })}
    </>
  );
}

/** Crisp DOM labels pinned to positions inside the scene, so they track its motion. */
export function SculptureLabels() {
  const focus = useOverlapStore((state) => state.focus);
  const heroStep = useOverlapStore((state) => state.heroStep);
  const combineTraits = useOverlapStore((state) => state.combineTraits);

  if (focus === 'mosaic') return <LaneLabels />;
  if (focus === 'combine') return <AxisLabels traitIds={combineTraits} />;
  if (focus === 'hero' && heroStep > 0) {
    const visual = HERO_VISUALS[heroStep];
    return <RidgeLabels key={heroStep} d={visual?.d ?? 0} sdRatio={visual?.sdRatio ?? 1} />;
  }
  return null;
}

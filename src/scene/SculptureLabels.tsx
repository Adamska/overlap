'use client';

import { Html } from '@react-three/drei';
import type { ReactNode } from 'react';
import { HERO_VISUALS } from '@/data/heroSteps';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { studyById } from '@/data/studies';
import { resolveEffect } from '@/engine/statistics';
import { formatDecimal } from '@/engine/translate';
import { useOverlapStore } from '@/store/useOverlapStore';
import { GROUP_COLOR, GROUP_LABEL } from '@/theme/palette';
import type { GapEffect, Group } from '@/types/atlas';
import { LANE_LABEL_X, laneY, laneZ } from './mosaicLanes';

const RIDGE_HEIGHT = 6;
const RIDGE_BASE = 1.2;
const PEAK_DENSITY = 1 / Math.sqrt(2 * Math.PI);
const PILLAR_X = 1.5;
const PILLAR_HEIGHT = 3.4;

function GroupTag({ group, children }: { group: Group; children?: ReactNode }) {
  return (
    <div className="label-in pointer-events-none flex flex-col items-center gap-1 whitespace-nowrap select-none">
      <span className="eyebrow flex items-center gap-2 text-alabaster/80">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: GROUP_COLOR[group] }} />
        {GROUP_LABEL[group]}
      </span>
      {children}
    </div>
  );
}

/**
 * Tags float just above each peak, at height φ(0) / σ × 6 − 1.2 in scene units, and are nudged
 * outward when the two peaks are too close to label apart.
 */
function RidgeLabels({ d, sdRatio }: { d: number; sdRatio: number }) {
  const direction = d >= 0 ? 1 : -1;
  const nudge = direction * Math.max(0, 1.05 - Math.abs(d) / 2);
  const sdWomen = Math.sqrt(2 / (1 + sdRatio * sdRatio));
  const peakY = (sd: number) => (PEAK_DENSITY / sd) * RIDGE_HEIGHT - RIDGE_BASE + 0.42;
  return (
    <>
      <Html center position={[d / 2 + nudge, peakY(sdWomen), 0]} zIndexRange={[4, 0]}>
        <GroupTag group="women" />
      </Html>
      <Html center position={[-d / 2 - nudge, peakY(sdRatio * sdWomen), 0]} zIndexRange={[4, 0]}>
        <GroupTag group="men" />
      </Html>
    </>
  );
}

function PillarLabels({ effect }: { effect: GapEffect }) {
  const tallest = Math.max(effect.women, effect.men);
  const columns: { group: Group; value: number; x: number }[] = [
    { group: 'women', value: effect.women, x: -PILLAR_X },
    { group: 'men', value: effect.men, x: PILLAR_X },
  ];
  return (
    <>
      {columns.map(({ group, value, x }) => (
        <Html
          key={group}
          center
          position={[x, (value / tallest - 0.5) * PILLAR_HEIGHT + 0.62, 0]}
          zIndexRange={[4, 0]}
        >
          <GroupTag group={group}>
            <span className="tabular text-2xl text-alabaster">{formatDecimal(value)}</span>
            <span className="text-[11px] text-alabaster/50">{effect.unit}</span>
          </GroupTag>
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
            <span className="text-[12px] text-alabaster/70">{trait.label}</span>
          </div>
        </Html>
      ))}
    </>
  );
}

/** Crisp DOM labels pinned to positions inside the sculpture, so they track its motion. */
export function SculptureLabels() {
  const focus = useOverlapStore((state) => state.focus);
  const heroStep = useOverlapStore((state) => state.heroStep);
  const viewMode = useOverlapStore((state) => state.viewMode);
  const studyId = useOverlapStore((state) => state.selectedStudyId);

  if (focus === 'mosaic') return <LaneLabels />;
  if (focus === 'hero' && heroStep > 0) {
    const visual = HERO_VISUALS[heroStep];
    return <RidgeLabels key={heroStep} d={visual?.d ?? 0} sdRatio={visual?.sdRatio ?? 1} />;
  }
  if (focus !== 'explorer' || viewMode !== 'sculpture') return null;

  const { effect } = studyById(studyId);
  if (effect.kind === 'gap') return <PillarLabels key={studyId} effect={effect} />;
  const resolved = resolveEffect(effect);
  return <RidgeLabels key={studyId} d={resolved.d} sdRatio={resolved.sdRatio} />;
}

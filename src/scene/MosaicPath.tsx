'use client';

import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type ComponentRef } from 'react';
import {
  AdditiveBlending,
  CatmullRomCurve3,
  MeshBasicMaterial,
  Vector3,
  type Group as ThreeGroup,
} from 'three';
import { useOverlapStore } from '@/store/useOverlapStore';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import { fieldMotion } from './fieldMotion';
import { laneX, laneY, laneZ } from './mosaicLanes';

const SCORE_LIMIT = 3.4;

/** The glowing thread that carries one simulated person through all eight trait lanes. */
export function MosaicPath() {
  const scores = useOverlapStore((state) => state.mosaic.scores);
  const group = useOverlapStore((state) => state.mosaic.group);
  const root = useRef<ThreeGroup>(null);
  const line = useRef<ComponentRef<typeof Line>>(null);

  const anchors = useMemo(
    () =>
      scores.map((score, lane) => {
        const clamped = Math.max(-SCORE_LIMIT, Math.min(SCORE_LIMIT, score));
        return new Vector3(laneX(clamped), laneY(lane) + 0.1, laneZ(lane) + 0.14);
      }),
    [scores],
  );

  const path = useMemo(
    () => new CatmullRomCurve3(anchors, false, 'catmullrom', 0.22).getPoints(120),
    [anchors],
  );

  const materials = useMemo(
    () => ({
      core: new MeshBasicMaterial({ color: PALETTE.pearl, transparent: true, depthTest: false }),
      halo: new MeshBasicMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    }),
    [],
  );

  useEffect(() => {
    materials.halo.color.set(GROUP_COLOR[group]);
  }, [group, materials]);

  useEffect(
    () => () => {
      materials.core.dispose();
      materials.halo.dispose();
    },
    [materials],
  );

  useFrame(() => {
    const presence = Math.max(0, Math.min(1, fieldMotion.mosaic.value * 1.6 - 0.6));
    if (root.current) root.current.visible = presence > 0.01;
    if (line.current) line.current.material.opacity = presence * 0.95;
    materials.core.opacity = presence;
    materials.halo.opacity = presence * 0.42;
  });

  return (
    <group ref={root} visible={false}>
      <Line
        ref={line}
        points={path}
        color={PALETTE.pearl}
        lineWidth={1.75}
        transparent
        opacity={0}
        depthTest={false}
      />
      {anchors.map((anchor, lane) => (
        <group key={lane} position={anchor}>
          <mesh material={materials.core}>
            <sphereGeometry args={[0.07, 20, 20]} />
          </mesh>
          <mesh material={materials.halo}>
            <sphereGeometry args={[0.19, 20, 20]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

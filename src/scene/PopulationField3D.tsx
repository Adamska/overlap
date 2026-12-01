'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Group as ThreeGroup } from 'three';
import { useOverlapStore } from '@/store/useOverlapStore';
import { PALETTE } from '@/theme/palette';
import { advanceField, fieldMotion } from './fieldMotion';
import { MosaicPath } from './MosaicPath';
import { ParticleField } from './ParticleField';
import { sceneBridge } from './sceneBridge';
import { SculptureLabels } from './SculptureLabels';

const DESKTOP_PARTICLES = 4000;
const COMPACT_PARTICLES = 1600;
const DEGRADED_SHARE = 0.6;

function FieldRig({ children }: { children: ReactNode }) {
  const rig = useRef<ThreeGroup>(null);

  useFrame((state, delta) => {
    advanceField(
      useOverlapStore.getState(),
      state.viewport.width,
      state.viewport.height,
      state.clock.elapsedTime,
      delta,
    );
    const group = rig.current;
    if (!group) return;
    group.position.set(fieldMotion.x.value, fieldMotion.y.value, 0);
    group.scale.setScalar(fieldMotion.scale.value);
    group.rotation.set(fieldMotion.tiltX.value, fieldMotion.tiltY.value, 0);
  }, -1);

  return <group ref={rig}>{children}</group>;
}

function usePointerSway(): void {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      sceneBridge.reducedMotion = motionQuery.matches;
    };
    const onPointerMove = (event: PointerEvent) => {
      sceneBridge.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      sceneBridge.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    syncMotion();
    motionQuery.addEventListener('change', syncMotion);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);
}

export default function PopulationField3D() {
  const [compact] = useState(
    () => window.matchMedia('(max-width: 820px), (pointer: coarse)').matches,
  );
  const [degraded, setDegraded] = useState(false);
  const count = compact ? COMPACT_PARTICLES : DESKTOP_PARTICLES;
  const drawn = degraded ? Math.floor(count * DEGRADED_SHARE) : count;

  usePointerSway();

  return (
    <Canvas
      dpr={degraded ? 1 : [1, compact ? 1.5 : 2]}
      camera={{ position: [0, 0, 12], fov: 32, near: 1, far: 40 }}
      gl={{ antialias: !compact, alpha: false, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <color attach="background" args={[PALETTE.obsidian]} />
      <PerformanceMonitor flipflops={2} onDecline={() => setDegraded(true)} />
      <FieldRig>
        <ParticleField count={count} drawn={drawn} detail={compact ? 0 : 1} />
        <MosaicPath />
        <SculptureLabels />
      </FieldRig>
    </Canvas>
  );
}

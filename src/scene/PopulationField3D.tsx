'use client';

import { PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Group as ThreeGroup } from 'three';
import { useOverlapStore } from '@/store/useOverlapStore';
import { PALETTE } from '@/theme/palette';
import { ClusterTargets } from './ClusterTargets';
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
    const needsFrame = advanceField(
      useOverlapStore.getState(),
      {
        worldW: state.viewport.width,
        worldH: state.viewport.height,
        pixelW: state.size.width,
        pixelH: state.size.height,
      },
      delta,
    );
    const group = rig.current;
    if (group) {
      const scaleX = fieldMotion.scaleX.value;
      const scaleY = fieldMotion.scaleY.value;
      group.position.set(fieldMotion.x.value, fieldMotion.y.value, 0);
      group.scale.set(scaleX, scaleY, Math.min(scaleX, scaleY));
      group.rotation.set(fieldMotion.tiltX.value, fieldMotion.tiltY.value, 0);
    }
    if (needsFrame) state.invalidate();
  }, -1);

  return <group ref={rig}>{children}</group>;
}

/**
 * The canvas renders on demand. Store changes, scrolling and pointer moves request a frame; the
 * rig keeps requesting frames only while something is still moving on screen.
 */
function FrameRequests() {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      sceneBridge.reducedMotion = motionQuery.matches;
      invalidate();
    };
    const onPointerMove = (event: PointerEvent) => {
      sceneBridge.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      sceneBridge.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      const { focus, heroStep } = useOverlapStore.getState();
      if (focus === 'mosaic' || focus === 'combine' || (focus === 'hero' && heroStep === 0)) {
        invalidate();
      }
    };
    const onScroll = () => {
      if (fieldMotion.dim.value > 0.004 || fieldMotion.dim.target > 0) invalidate();
    };

    sceneBridge.invalidate = invalidate;
    syncMotion();
    const unsubscribe = useOverlapStore.subscribe(() => invalidate());
    motionQuery.addEventListener('change', syncMotion);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      sceneBridge.invalidate = () => undefined;
      unsubscribe();
      motionQuery.removeEventListener('change', syncMotion);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [invalidate]);

  return null;
}

export default function PopulationField3D({ onReady }: { onReady?: () => void }) {
  const [compact] = useState(
    () => window.matchMedia('(max-width: 820px), (pointer: coarse)').matches,
  );
  const [degraded, setDegraded] = useState(false);
  const count = compact ? COMPACT_PARTICLES : DESKTOP_PARTICLES;
  const drawn = degraded ? Math.floor(count * DEGRADED_SHARE) : count;

  return (
    <Canvas
      frameloop="demand"
      dpr={degraded ? 1 : [1, compact ? 1.25 : 1.5]}
      camera={{ position: [0, 0, 12], fov: 32, near: 1, far: 40 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
    >
      <color attach="background" args={[PALETTE.obsidian]} />
      <PerformanceMonitor flipflops={2} onDecline={() => setDegraded(true)} />
      <FrameRequests />
      <FieldRig>
        <ParticleField count={count} drawn={drawn} />
        <MosaicPath />
        <SculptureLabels />
        <ClusterTargets />
      </FieldRig>
    </Canvas>
  );
}

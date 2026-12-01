'use client';

import { Html } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MeshBasicMaterial, SphereGeometry, type Group as ThreeGroup } from 'three';
import { scrollToId } from '@/components/shell/scroll';
import { CONTINUUM, studyById } from '@/data/studies';
import { summarize } from '@/engine/translate';
import { useOverlapStore } from '@/store/useOverlapStore';
import { sceneClock } from './fieldMotion';
import { clusterCenter } from './particleLayout';

const HIT_RADIUS = 0.55;

/**
 * Invisible hit targets that follow each study's cluster around its orbit, so the opening
 * continuum doubles as a map: hover names the study, click opens it in the atlas.
 */
export function ClusterTargets() {
  const focus = useOverlapStore((state) => state.focus);
  const heroStep = useOverlapStore((state) => state.heroStep);
  const selectStudy = useOverlapStore((state) => state.selectStudy);
  const [hovered, setHovered] = useState<number | null>(null);
  const targets = useRef<(ThreeGroup | null)[]>([]);
  const active = focus === 'hero' && heroStep === 0;

  const centers = useMemo(
    () => CONTINUUM.map((_, index) => clusterCenter(index, CONTINUUM.length)),
    [],
  );
  const resources = useMemo(
    () => ({
      geometry: new SphereGeometry(HIT_RADIUS, 8, 8),
      material: new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    }),
    [],
  );

  useEffect(
    () => () => {
      resources.geometry.dispose();
      resources.material.dispose();
    },
    [resources],
  );

  useEffect(() => {
    document.body.style.cursor = active && hovered !== null ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [active, hovered]);

  useFrame(() => {
    for (let i = 0; i < centers.length; i += 1) {
      const target = targets.current[i];
      const center = centers[i];
      if (!target || !center) continue;
      const angle = sceneClock.time * center.speed;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      target.position.set(center.x * c - center.z * s, 0, center.x * s + center.z * c);
    }
  });

  if (!active) return null;

  const open = (event: ThreeEvent<MouseEvent>, id: string) => {
    event.stopPropagation();
    selectStudy(id);
    setHovered(null);
    scrollToId('atlas-panel', -96);
  };

  return (
    <group>
      {CONTINUUM.map((entry, index) => (
        <group
          key={entry.id}
          ref={(node) => {
            targets.current[index] = node;
          }}
        >
          <mesh
            geometry={resources.geometry}
            material={resources.material}
            onPointerOver={(event) => {
              event.stopPropagation();
              setHovered(index);
            }}
            onPointerOut={() => setHovered((current) => (current === index ? null : current))}
            onClick={(event) => open(event, entry.id)}
          />
          {hovered === index && (
            <Html center position={[0, HIT_RADIUS + 0.35, 0]} zIndexRange={[6, 0]}>
              <ClusterTooltip id={entry.id} />
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

function ClusterTooltip({ id }: { id: string }) {
  const study = studyById(id);
  const summary = summarize(study);
  return (
    <div className="pointer-events-none rounded-sm border border-white/15 bg-obsidian/90 px-3 py-2 text-center whitespace-nowrap select-none">
      <p className="text-[13px] text-alabaster">{study.topic}</p>
      <p className="tabular mt-0.5 text-[11px] text-alabaster/70">
        {summary.statValue} {summary.statLabel} · click to open
      </p>
    </div>
  );
}

'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { AdditiveBlending, Color, ShaderMaterial, Vector2 } from 'three';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { CONTINUUM_EFFECTS } from '@/data/studies';
import fragmentShader from '@/shaders/distribution.frag';
import vertexShader from '@/shaders/distribution.vert';
import { PALETTE } from '@/theme/palette';
import { fieldMotion } from './fieldMotion';
import { buildFieldAttributes } from './particleLayout';

interface ParticleFieldProps {
  /** Instances allocated on the GPU. */
  count: number;
  /** Instances actually drawn; lowered when the frame rate drops. */
  drawn: number;
  /** Icosahedron subdivision level of each micro-sphere. */
  detail: number;
}

const BASE_RADIUS = 0.072;
const REFERENCE_COUNT = 4000;
const LANE_EFFECTS = MOSAIC_TRAITS.map((trait) => trait.d);

/** Keeps the display-encoded components, because the shader blends light in display space. */
const displayColor = (hex: string): Color => new Color(hex).convertLinearToSRGB();

export function ParticleField({ count, drawn, detail }: ParticleFieldProps) {
  const attributes = useMemo(
    () => buildFieldAttributes(count, CONTINUUM_EFFECTS, LANE_EFFECTS),
    [count],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCurve: { value: 0 },
      uMosaic: { value: 0 },
      uPillar: { value: 0 },
      uEffect: { value: 0 },
      uSpreadRatio: { value: 1 },
      uThreshold: { value: 1.5 },
      uTail: { value: 0 },
      uHeights: { value: new Vector2(1, 1) },
      uDim: { value: 1 },
      uSize: { value: BASE_RADIUS },
      uGold: { value: displayColor(PALETTE.gold) },
      uVerdigris: { value: displayColor(PALETTE.verdigris) },
      uPearl: { value: displayColor(PALETTE.pearl) },
    }),
    [],
  );

  // The material is built by hand so the uniform objects written below are the ones it reads.
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        blending: AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        transparent: true,
        toneMapped: false,
      }),
    [uniforms],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    const motion = fieldMotion;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uCurve.value = motion.curve.value;
    uniforms.uMosaic.value = motion.mosaic.value;
    uniforms.uPillar.value = motion.pillar.value;
    uniforms.uEffect.value = motion.effect.value;
    uniforms.uSpreadRatio.value = motion.spreadRatio.value;
    uniforms.uThreshold.value = motion.threshold.value;
    uniforms.uTail.value = motion.tail.value;
    uniforms.uHeights.value.set(motion.heightWomen.value, motion.heightMen.value);
    uniforms.uDim.value = motion.dim.value;
    // Fewer spheres are drawn larger so total emitted light, ∝ n·r², stays constant.
    uniforms.uSize.value = BASE_RADIUS * Math.sqrt(REFERENCE_COUNT / drawn);
  });

  return (
    <instancedMesh
      key={`${count}-${detail}`}
      args={[undefined, undefined, count]}
      count={drawn}
      frustumCulled={false}
    >
      <icosahedronGeometry args={[1, detail]}>
        <instancedBufferAttribute attach="attributes-aSeed" args={[attributes.seed, 4]} />
        <instancedBufferAttribute attach="attributes-aCore" args={[attributes.core, 2]} />
        <instancedBufferAttribute attach="attributes-aGalaxy" args={[attributes.galaxy, 4]} />
        <instancedBufferAttribute attach="attributes-aMosaic" args={[attributes.mosaic, 3]} />
        <instancedBufferAttribute attach="attributes-aShared" args={[attributes.shared, 2]} />
      </icosahedronGeometry>
      <primitive object={material} attach="material" />
    </instancedMesh>
  );
}

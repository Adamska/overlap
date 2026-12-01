'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { AdditiveBlending, Color, ShaderMaterial, Vector3 } from 'three';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { CONTINUUM } from '@/data/studies';
import fragmentShader from '@/shaders/distribution.frag';
import vertexShader from '@/shaders/distribution.vert';
import { PALETTE } from '@/theme/palette';
import { fieldMotion, sceneClock } from './fieldMotion';
import { buildFieldAttributes } from './particleLayout';
import { REFERENCE_COUNT } from './sceneUnits';

interface ParticleFieldProps {
  /** Instances allocated on the GPU. */
  count: number;
  /** Instances actually drawn; lowered when the frame rate drops. */
  drawn: number;
}

const CLUSTER_EFFECTS = CONTINUUM.map((entry) => entry.d);
const LANE_EFFECTS = MOSAIC_TRAITS.map((trait) => trait.d);

/** Keeps the display-encoded components, because the shader blends light in display space. */
const displayColor = (hex: string): Color => new Color(hex).convertLinearToSRGB();

export function ParticleField({ count, drawn }: ParticleFieldProps) {
  const attributes = useMemo(
    () => buildFieldAttributes(count, CLUSTER_EFFECTS, LANE_EFFECTS),
    [count],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCurve: { value: 0 },
      uMosaic: { value: 0 },
      uCombine: { value: 0 },
      uEffect: { value: 0 },
      uSpreadRatio: { value: 1 },
      uThreshold: { value: 1.5 },
      uTail: { value: 0 },
      uDim: { value: 1 },
      uSprite: { value: 0.05 },
      uAxes: { value: new Vector3(1, 0, 0) },
      uTraitEffects: { value: new Vector3() },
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

  useFrame(() => {
    const motion = fieldMotion;
    uniforms.uTime.value = sceneClock.time;
    uniforms.uCurve.value = motion.curve.value;
    uniforms.uMosaic.value = motion.mosaic.value;
    uniforms.uCombine.value = motion.combine.value;
    uniforms.uEffect.value = motion.effect.value;
    uniforms.uSpreadRatio.value = motion.spreadRatio.value;
    uniforms.uThreshold.value = motion.threshold.value;
    uniforms.uTail.value = motion.tail.value;
    uniforms.uDim.value = motion.dim.value;
    uniforms.uAxes.value.set(1, motion.axisY.value, motion.axisZ.value);
    uniforms.uTraitEffects.value.set(motion.traitX.value, motion.traitY.value, motion.traitZ.value);
    // Fewer sprites are drawn larger so total emitted light, ∝ n·r², stays constant.
    uniforms.uSprite.value = motion.sprite.value * Math.sqrt(REFERENCE_COUNT / drawn);
  });

  return (
    <instancedMesh
      key={count}
      args={[undefined, undefined, count]}
      count={drawn}
      frustumCulled={false}
    >
      <planeGeometry args={[1, 1]}>
        <instancedBufferAttribute attach="attributes-aSeed" args={[attributes.seed, 4]} />
        <instancedBufferAttribute attach="attributes-aCore" args={[attributes.core, 2]} />
        <instancedBufferAttribute attach="attributes-aGalaxy" args={[attributes.galaxy, 4]} />
        <instancedBufferAttribute attach="attributes-aMosaic" args={[attributes.mosaic, 3]} />
        <instancedBufferAttribute attach="attributes-aShared" args={[attributes.shared, 2]} />
        <instancedBufferAttribute attach="attributes-aTriad" args={[attributes.triad, 3]} />
      </planeGeometry>
      <primitive object={material} attach="material" />
    </instancedMesh>
  );
}

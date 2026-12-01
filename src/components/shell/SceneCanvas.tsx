'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useOverlapStore } from '@/store/useOverlapStore';

const PopulationField3D = dynamic(() => import('@/scene/PopulationField3D'), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Mounts the particle scene behind the page. Every chart has an SVG or canvas version, so when
 * WebGL is unavailable the page simply runs without the scene.
 */
export function SceneCanvas() {
  const [support, setSupport] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const interactive = useOverlapStore((state) => state.focus === 'hero' && state.heroStep === 0);

  useEffect(() => setSupport(supportsWebGL()), []);

  if (!support) return null;
  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'} ${
        interactive ? '' : 'pointer-events-none'
      }`}
    >
      <PopulationField3D onReady={() => setReady(true)} />
    </div>
  );
}

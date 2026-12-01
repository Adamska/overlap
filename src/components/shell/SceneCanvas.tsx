'use client';

import dynamic from 'next/dynamic';

const PopulationField3D = dynamic(() => import('@/scene/PopulationField3D'), { ssr: false });

export function SceneCanvas() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <PopulationField3D />
    </div>
  );
}

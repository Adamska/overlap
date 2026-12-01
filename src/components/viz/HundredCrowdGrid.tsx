'use client';

import { useEffect, useMemo, useRef } from 'react';
import { buildCrowd, CROWD_SIZE } from '@/engine/crowdLayout';
import { useElementSize } from '@/hooks/useElementSize';
import { GROUP_COLOR, GROUP_LABEL, PALETTE } from '@/theme/palette';
import type { Effect, Group } from '@/types/atlas';
import { CrowdRenderer } from './crowdRenderer';

function Swatch({ colors, children }: { colors: string[]; children: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="flex -space-x-1">
        {colors.map((color) => (
          <span key={color} className="h-2 w-2 rounded-full" style={{ background: color }} />
        ))}
      </span>
      {children}
    </span>
  );
}

function GridHeading({ group, lit }: { group: Group; lit: number }) {
  return (
    <span className="flex flex-1 items-baseline justify-center gap-2">
      <span className="eyebrow" style={{ color: GROUP_COLOR[group] }}>
        100 {GROUP_LABEL[group].toLowerCase()}
      </span>
      <span className="tabular text-sm text-alabaster">{lit < 1 ? 'fewer than 1' : lit}</span>
    </span>
  );
}

export function HundredCrowdGrid({ effect }: { effect: Effect }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<CrowdRenderer | null>(null);
  const { width, height } = useElementSize(frame);
  const layout = useMemo(() => buildCrowd(effect), [effect]);

  useEffect(() => {
    if (!canvas.current) return;
    const instance = new CrowdRenderer(canvas.current);
    renderer.current = instance;
    return () => {
      instance.destroy();
      renderer.current = null;
    };
  }, []);

  useEffect(() => {
    if (!renderer.current || !layout || width === 0 || height === 0) return;
    renderer.current.resize(width, height);
    renderer.current.show(layout);
  }, [layout, width, height]);

  if (!layout) return null;
  const apart = CROWD_SIZE - layout.pairs;

  return (
    <div className="flex h-full w-full flex-col gap-3">
      <div className="flex min-h-5 items-center text-[12px] text-alabaster/70">
        {layout.kind === 'rates' && effect.kind === 'rate' && (
          <>
            <GridHeading group="women" lit={Math.round(effect.women * CROWD_SIZE)} />
            <GridHeading group="men" lit={Math.round(effect.men * CROWD_SIZE)} />
          </>
        )}
        {layout.kind === 'mingled' && (
          <p className="w-full text-center">
            <span className="tabular text-alabaster">{layout.pairs}</span> women share their spot
            with a man. <span className="tabular text-alabaster">{apart}</span> women and{' '}
            <span className="tabular text-alabaster">{apart}</span> men stand apart.
          </p>
        )}
        {layout.kind === 'composition' && effect.kind === 'gap' && (
          <p className="w-full text-center">100 {effect.measure.toLowerCase()}, one dot each.</p>
        )}
      </div>

      <div ref={frame} className="relative min-h-0 flex-1">
        <canvas
          ref={canvas}
          role="img"
          aria-label="A crowd of two hundred dots, one hundred women and one hundred men"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] text-alabaster/55">
        <Swatch colors={[GROUP_COLOR.women]}>
          {layout.kind === 'rates' ? 'a woman it applies to' : 'a woman'}
        </Swatch>
        <Swatch colors={[GROUP_COLOR.men]}>
          {layout.kind === 'rates' ? 'a man it applies to' : 'a man'}
        </Swatch>
        {layout.kind === 'mingled' && (
          <Swatch colors={[GROUP_COLOR.women, PALETTE.pearl, GROUP_COLOR.men]}>
            a woman and a man on the same spot
          </Swatch>
        )}
      </div>
    </div>
  );
}

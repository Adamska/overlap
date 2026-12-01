'use client';

import {
  magnitude,
  overlapCoefficient,
  pairsOutOfHundred,
  resolveEffect,
} from '@/engine/statistics';
import { formatRatio } from '@/engine/translate';
import { GROUP_COLOR } from '@/theme/palette';
import type { Effect } from '@/types/atlas';
import { NumberTicker } from '../ui/NumberTicker';

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-2xl leading-none text-alabaster lg:text-3xl">{children}</span>
      <span className="eyebrow">{label}</span>
    </div>
  );
}

const decimalsFor = (value: number): number => (Number.isInteger(value) ? 0 : 1);

/** The three figures a reader should leave with, chosen by how the study reports its result. */
export function StatTiles({ effect }: { effect: Effect }) {
  if (effect.kind === 'distribution') {
    const resolved = resolveEffect(effect);
    const overlap = overlapCoefficient(resolved.d, resolved.sdRatio) * 100;
    const pairs = pairsOutOfHundred(resolved.d);
    return (
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        <Tile label="overlap">
          <NumberTicker value={Math.min(overlap, 99.4)} suffix="%" />
        </Tile>
        <Tile label="of 100 pairs">
          <NumberTicker value={pairs.women} className="text-gold" />
          <span className="mx-1.5 text-alabaster/30">:</span>
          <NumberTicker value={pairs.men} className="text-verdigris" />
        </Tile>
        <Tile label={`effect size d · ${magnitude(effect.d)}`}>
          <NumberTicker value={Math.abs(effect.d)} decimals={2} />
        </Tile>
      </div>
    );
  }

  const scale = effect.kind === 'rate' ? 100 : 1;
  const suffix = effect.kind === 'rate' || effect.composition ? '%' : '';
  const women = effect.women * scale;
  const men = effect.men * scale;
  const ratio = Math.max(women, men) / Math.max(Math.min(women, men), 1e-9);
  const digits = effect.kind === 'rate' && Math.min(women, men) < 10 ? 1 : decimalsFor(women + men);

  return (
    <div className="flex flex-wrap gap-x-10 gap-y-4">
      <Tile label="women">
        <span style={{ color: GROUP_COLOR.women }}>
          <NumberTicker value={women} decimals={digits} suffix={suffix} />
        </span>
      </Tile>
      <Tile label="men">
        <span style={{ color: GROUP_COLOR.men }}>
          <NumberTicker value={men} decimals={digits} suffix={suffix} />
        </span>
      </Tile>
      <Tile label={effect.kind === 'gap' ? effect.unit : 'ratio'}>
        <span className="tabular">{formatRatio(ratio)}×</span>
      </Tile>
    </div>
  );
}

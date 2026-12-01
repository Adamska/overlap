import { formatDecimal, type GroupNouns } from '@/engine/translate';
import { GROUP_COLOR } from '@/theme/palette';
import type { GapEffect, Group } from '@/types/atlas';

const GROUPS: readonly Group[] = ['women', 'men'];

/** Two measured values drawn to a common scale, for findings reported without a spread. */
export function GapBars({ effect, nouns }: { effect: GapEffect; nouns: GroupNouns }) {
  const tallest = Math.max(effect.women, effect.men);
  const leading: Group = effect.women >= effect.men ? 'women' : 'men';
  const difference = Math.abs(effect.women - effect.men);
  const ratio = tallest / Math.max(Math.min(effect.women, effect.men), 1e-9);

  return (
    <div className="flex h-full w-full flex-col justify-center gap-7 px-2">
      <p className="eyebrow text-center">
        {effect.measure} · {effect.unit}
      </p>

      {GROUPS.map((group) => (
        <div key={group} className="flex items-center gap-4">
          <span className="eyebrow w-16 shrink-0" style={{ color: GROUP_COLOR[group] }}>
            {nouns[group].label}
          </span>
          <div className="relative h-9 flex-1 border-l border-white/20">
            <div
              className="absolute inset-y-1 left-0 rounded-r-sm transition-[width] duration-1000 ease-atelier"
              style={{
                width: `${(effect[group] / tallest) * 100}%`,
                background: `linear-gradient(90deg, ${GROUP_COLOR[group]}22, ${GROUP_COLOR[group]})`,
                boxShadow: `0 0 28px ${GROUP_COLOR[group]}55`,
              }}
            />
          </div>
          <span className="tabular w-20 shrink-0 text-right text-2xl text-alabaster">
            {formatDecimal(effect[group])}
          </span>
        </div>
      ))}

      <p className="text-center text-[13px] text-alabaster/70">
        {effect.composition
          ? `${formatDecimal(tallest)} in every 100 are ${nouns[leading].many}.`
          : `${nouns[leading].label}: ${formatDecimal(difference)} ${effect.unit} more, or ${formatDecimal(ratio)} times as much.`}
      </p>
    </div>
  );
}

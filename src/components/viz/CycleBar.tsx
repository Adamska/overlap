import { CYCLE } from '@/data/rhythms';
import { GROUP_COLOR } from '@/theme/palette';

/** The average measured cycle, split into its two phases, against the 28-day convention. */
export function CycleBar() {
  const total = CYCLE.follicular + CYCLE.luteal;
  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex h-8 overflow-hidden rounded-sm">
        <div
          className="flex items-center px-3 text-[12px] text-obsidian"
          style={{ width: `${(CYCLE.follicular / total) * 100}%`, background: GROUP_COLOR.women }}
        >
          Before ovulation · {CYCLE.follicular} days
        </div>
        <div
          className="flex items-center px-3 text-[12px] text-obsidian"
          style={{
            width: `${(CYCLE.luteal / total) * 100}%`,
            background: `${GROUP_COLOR.women}99`,
          }}
        >
          After · {CYCLE.luteal}
        </div>
        <div
          className="absolute inset-y-0 w-px bg-pearl"
          style={{ left: `${(28 / total) * 100}%` }}
        />
      </div>
      <p className="text-[13px] leading-relaxed text-alabaster/75">
        Average cycle: <span className="tabular text-alabaster">{CYCLE.meanLength} days</span>. The
        pearl line marks day 28: only {Math.round(CYCLE.exactly28 * 100)}% of cycles last exactly
        that long.
      </p>
    </div>
  );
}

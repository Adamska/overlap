import { ZOLPIDEM } from '@/data/rhythms';
import { GROUP_COLOR } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const GROUPS: readonly Group[] = ['women', 'men'];

function HundredDots({ lit, group }: { lit: number; group: Group }) {
  return (
    <svg viewBox="0 0 100 10" className="w-full" aria-hidden>
      {Array.from({ length: 100 }, (_, index) => (
        <circle
          key={index}
          cx={(index % 50) * 2 + 1}
          cy={Math.floor(index / 50) * 5 + 2.5}
          r={0.8}
          fill={GROUP_COLOR[group]}
          opacity={index < lit ? 1 : 0.16}
        />
      ))}
    </svg>
  );
}

/** The FDA's measured shares, drawn as people: out of 100, how many are still over the line. */
export function MorningAfter() {
  return (
    <div className="flex flex-col gap-6">
      {ZOLPIDEM.map((row) => (
        <div key={row.form}>
          <p className="eyebrow mb-3">{row.form}</p>
          {GROUPS.map((group) => (
            <div
              key={group}
              className="mb-2 grid grid-cols-[4.5rem_1fr_3rem] items-center gap-3 text-[13px]"
            >
              <span className="text-alabaster/80">{group === 'women' ? 'Women' : 'Men'}</span>
              <HundredDots lit={Math.round(row[group] * 100)} group={group} />
              <span className="tabular text-right text-alabaster">
                {Math.round(row[group] * 100)}
              </span>
            </div>
          ))}
        </div>
      ))}
      <p className="text-[13px] leading-relaxed text-alabaster/75">
        Out of 100 people, how many still had more than 50 ng/mL in their blood eight hours after
        taking the pill, the level linked to impaired driving. In 2013 the FDA halved the
        recommended dose for women: 10 to 5 mg, and 12.5 to 6.25 mg for the extended-release form.
      </p>
    </div>
  );
}

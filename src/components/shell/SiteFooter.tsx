import { studies } from '@/data/studies';

const NOTES: readonly { title: string; body: string }[] = [
  {
    title: 'How to read the numbers',
    body: 'Overlap is the share of the two bell curves that coincides. "Out of 100 pairs" is the chance that a random woman outscores a random man. Effect size d is the gap between the two averages, measured in standard deviations.',
  },
  {
    title: 'What the atlas does not claim',
    body: 'An average describes a group, never a person. A difference says nothing by itself about its cause, and nothing at all about what anyone should do or be. Where the origin of a gap is contested, the competing explanations are listed with the source.',
  },
  {
    title: 'Limits inherited from the research',
    body: 'Nearly every study here sorted participants into two categories, women and men, and most sampled wealthy Western countries. The atlas reports those findings as published and flags where they may not travel.',
  },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-obsidian">
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <p className="font-display max-w-3xl text-4xl leading-tight text-balance lg:text-5xl">
          The differences are real. So is the pearl in the middle, and there is far more of it.
        </p>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {NOTES.map((note) => (
            <section key={note.title}>
              <h2 className="eyebrow mb-3">{note.title}</h2>
              <p className="text-[14px] leading-relaxed text-alabaster/65">{note.body}</p>
            </section>
          ))}
        </div>
        <p className="tabular mt-16 text-[11px] text-alabaster/60">
          Overlap · {studies.length} peer-reviewed sources, each linked by DOI · Simulated people,
          real statistics
        </p>
      </div>
    </footer>
  );
}

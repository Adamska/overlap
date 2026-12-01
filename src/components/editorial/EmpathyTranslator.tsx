'use client';

import { useRef, useState } from 'react';
import { empathyGuides } from '@/data/empathyGuides';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import type { Perspective } from '@/types/atlas';

function PerspectiveCard({ side, mark }: { side: Perspective; mark: string }) {
  const [decoded, setDecoded] = useState(false);
  return (
    <article className="hairline flex flex-col rounded-sm bg-basalt/90 p-6 lg:p-8">
      <header className="mb-5 flex items-baseline gap-3">
        <span className="tabular text-[11px] text-alabaster/60">{mark}</span>
        <h4 className="font-display text-2xl leading-tight">{side.label}</h4>
      </header>
      <p className="eyebrow mb-2">What you see</p>
      <p className="text-[15px] leading-relaxed text-alabaster/80">{side.looksLike}</p>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-atelier ${
          decoded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="eyebrow mt-6 mb-2">One way to read it</p>
          <p className="text-[15px] leading-relaxed text-alabaster/80">{side.underneath}</p>
          <p className="eyebrow mt-6 mb-2">Try this</p>
          <p className="border-l border-pearl/50 pl-4 text-[15px] leading-relaxed text-alabaster">
            {side.tryThis}
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={decoded}
        onClick={() => setDecoded((value) => !value)}
        className="group mt-6 flex w-fit items-center gap-3 text-[13px] text-alabaster/80 transition-colors hover:text-alabaster"
      >
        <span className="h-px w-8 bg-alabaster/40 transition-all duration-500 ease-atelier group-hover:w-14 group-hover:bg-alabaster" />
        {decoded ? 'Fold back' : 'Decode it'}
      </button>
    </article>
  );
}

export function EmpathyTranslator() {
  const section = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(empathyGuides[0]?.id ?? '');
  const guide = empathyGuides.find((entry) => entry.id === activeId) ?? empathyGuides[0];
  useSectionFocus(section, 'ambient');
  if (!guide) return null;

  return (
    <section
      ref={section}
      id="translator"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 py-32 lg:px-12"
    >
      <header className="mb-14 max-w-3xl">
        <p className="eyebrow mb-5">Chapter IV · The everyday empathy translator</p>
        <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
          Five ordinary frictions, read through the research.
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/70">
          Each card describes a tendency with a large overlap. Either side may be you, whoever you
          are: the point is to recognise the pattern, not to assign it.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Friction points" className="flex flex-col">
          {empathyGuides.map((entry, index) => {
            const selected = entry.id === guide.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(entry.id)}
                className={`flex items-baseline gap-4 border-b border-white/8 py-4 text-left transition-colors duration-500 ${
                  selected ? 'text-alabaster' : 'text-alabaster/65 hover:text-alabaster/85'
                }`}
              >
                <span className="tabular text-[11px]">0{index + 1}</span>
                <span className="text-[15px] leading-snug">{entry.title}</span>
              </button>
            );
          })}
        </nav>

        <div key={guide.id} className="label-in min-w-0">
          <p className="font-display max-w-3xl text-3xl leading-tight text-balance lg:text-[2.6rem]">
            {guide.friction}
          </p>

          <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
            <PerspectiveCard side={guide.sides[0]} mark="A" />
            <PerspectiveCard side={guide.sides[1]} mark="B" />
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="eyebrow mb-2">What the research says</h4>
              <p className="text-[14px] leading-relaxed text-alabaster/75">{guide.evidence}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-2">Before you generalise</h4>
              <p className="text-[14px] leading-relaxed text-alabaster/75">{guide.nuance}</p>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/8 pt-5">
            {guide.sources.map((source) => (
              <li key={source.doi}>
                <a
                  href={`https://doi.org/${source.doi}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[11px] text-alabaster/65 underline decoration-white/20 underline-offset-4 transition-colors hover:text-alabaster hover:decoration-white"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

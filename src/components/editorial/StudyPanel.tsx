'use client';

import gsap from 'gsap';
import { useEffect, useMemo, useRef } from 'react';
import { chapterById } from '@/data/studies';
import { summarize } from '@/engine/translate';
import { useOverlapStore } from '@/store/useOverlapStore';
import type { Study } from '@/types/atlas';
import { BiosocialBalanceBar } from '../viz/BiosocialBalanceBar';
import { EvidenceBadges } from './EvidenceBadges';
import { ShareActions } from './ShareActions';
import { StudyStage } from './StudyStage';

export function StudyPanel({ study }: { study: Study }) {
  const root = useRef<HTMLElement>(null);
  const openCitation = useOverlapStore((state) => state.openCitation);
  const summary = useMemo(() => summarize(study), [study]);
  const chapter = chapterById(study.chapter);

  useEffect(() => {
    if (!root.current) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-reveal]',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out', overwrite: true },
      );
    }, root);
    return () => context.revert();
  }, [study.id]);

  return (
    <article ref={root} id="atlas-panel" aria-live="polite" className="min-w-0 scroll-mt-28">
      <p data-reveal className="eyebrow mb-5">
        Chapter {chapter.numeral} · {study.topic}
      </p>
      <h3
        data-reveal
        className="font-display text-4xl leading-[1.08] text-balance lg:text-[3.4rem]"
      >
        {study.headline}
      </h3>
      <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-alabaster/80">
        {summary.translation}
      </p>

      <StudyStage study={study} />

      <div className="grid gap-10 xl:grid-cols-2">
        <div data-reveal className="flex flex-col gap-6">
          <p className="text-[15px] leading-relaxed text-alabaster/85">{study.context}</p>
          <p className="border-l border-white/20 pl-4 text-[14px] leading-relaxed text-alabaster/75">
            <span className="eyebrow mb-1 block">Keep in mind</span>
            {study.caveat}
          </p>
          <EvidenceBadges study={study} />
          <button
            type="button"
            onClick={() => openCitation(study.id)}
            className="group flex w-fit items-center gap-3 text-[13px] text-alabaster/80 transition-colors hover:text-alabaster"
          >
            <span className="h-px w-8 bg-alabaster/40 transition-all duration-500 ease-atelier group-hover:w-14 group-hover:bg-alabaster" />
            Read the source and its limits
          </button>
          <ShareActions study={study} />
        </div>
        <div data-reveal>
          {study.etiology ? (
            <BiosocialBalanceBar key={study.id} etiology={study.etiology} />
          ) : (
            <section aria-label="Where the difference comes from">
              <h4 className="eyebrow mb-2">Where it comes from</h4>
              <p className="text-[13px] leading-relaxed text-alabaster/70">{study.etiologyNote}</p>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}

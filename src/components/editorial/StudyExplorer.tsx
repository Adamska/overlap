'use client';

import { useRef } from 'react';
import { chapters, studies, studyById } from '@/data/studies';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { useOverlapStore } from '@/store/useOverlapStore';
import type { ChapterId } from '@/types/atlas';
import { scrollToId } from '../shell/SmoothScroll';
import { StudyList } from './StudyList';
import { StudyPanel } from './StudyPanel';

export function StudyExplorer() {
  const section = useRef<HTMLElement>(null);
  const activeChapter = useOverlapStore((state) => state.activeChapter);
  const selectedId = useOverlapStore((state) => state.selectedStudyId);
  const selectStudy = useOverlapStore((state) => state.selectStudy);
  useSectionFocus(section, 'explorer');

  const chapterStudies = studies.filter((study) => study.chapter === activeChapter);
  const chapter = chapters.find((entry) => entry.id === activeChapter);

  const openChapter = (id: ChapterId) => {
    const first = studies.find((study) => study.chapter === id);
    if (first) selectStudy(first.id);
  };

  const choose = (id: string) => {
    selectStudy(id);
    const panel = document.getElementById('atlas-panel');
    if (panel && panel.getBoundingClientRect().top < 0) scrollToId('atlas-panel', -96);
  };

  return (
    <section
      ref={section}
      id="atlas"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 pt-36 pb-28 lg:px-12"
    >
      <header className="mb-14 max-w-3xl">
        <p className="eyebrow mb-5">The atlas</p>
        <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
          {studies.length} studies, one question: how much of the picture is shared?
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/70">
          Pick a finding. Read the sentence first, then look at it three ways: as a sculpture of
          4,000 simulated people, as a precise curve, or as a crowd you can count.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Chapters"
        className="mb-10 flex flex-wrap gap-x-10 gap-y-4 border-b border-white/8"
      >
        {chapters.map((entry) => {
          const selected = entry.id === activeChapter;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => openChapter(entry.id)}
              className={`-mb-px flex items-baseline gap-3 border-b pb-4 text-left transition-colors duration-500 ${
                selected
                  ? 'border-alabaster text-alabaster'
                  : 'border-transparent text-alabaster/45 hover:text-alabaster/80'
              }`}
            >
              <span className="tabular text-[11px]">{entry.numeral}</span>
              <span className="font-display text-2xl">{entry.title}</span>
            </button>
          );
        })}
      </div>

      {chapter && (
        <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-alabaster/60">
          {chapter.summary}
        </p>
      )}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-16">
        <StudyList studies={chapterStudies} selectedId={selectedId} onSelect={choose} />
        <StudyPanel study={studyById(selectedId)} />
      </div>
    </section>
  );
}

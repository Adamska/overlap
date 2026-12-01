'use client';

import { useMemo, useRef, useState } from 'react';
import { chapters, studies, studyById } from '@/data/studies';
import { queryStudies, type StudySort } from '@/engine/studyQuery';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { useOverlapStore } from '@/store/useOverlapStore';
import type { ChapterId } from '@/types/atlas';
import { scrollToId } from '../shell/scroll';
import { StudyList } from './StudyList';
import { StudyPanel } from './StudyPanel';

const SORTS: readonly { id: StudySort; label: string }[] = [
  { id: 'reading', label: 'Reading order' },
  { id: 'largest', label: 'Most alike first' },
  { id: 'smallest', label: 'Most different first' },
];

function ChapterTabs() {
  const activeChapter = useOverlapStore((state) => state.activeChapter);
  const setChapter = useOverlapStore((state) => state.setChapter);
  const selectStudy = useOverlapStore((state) => state.selectStudy);
  const tabs: { id: ChapterId | 'all'; numeral: string; title: string }[] = [
    { id: 'all', numeral: '', title: 'All' },
    ...chapters.map(({ id, numeral, title }) => ({ id, numeral, title })),
  ];

  const open = (id: ChapterId | 'all') => {
    setChapter(id);
    const first = studies.find((study) => id === 'all' || study.chapter === id);
    if (first && id !== 'all') selectStudy(first.id);
  };

  return (
    <div
      role="tablist"
      aria-label="Chapters"
      className="flex flex-wrap gap-x-8 gap-y-3 border-b border-white/8"
    >
      {tabs.map((tab) => {
        const selected = tab.id === activeChapter;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => open(tab.id)}
            className={`-mb-px flex items-baseline gap-3 border-b pb-4 text-left transition-colors duration-500 ${
              selected
                ? 'border-alabaster text-alabaster'
                : 'border-transparent text-alabaster/60 hover:text-alabaster/90'
            }`}
          >
            {tab.numeral && <span className="tabular text-[12px]">{tab.numeral}</span>}
            <span className="font-display text-2xl">{tab.title}</span>
          </button>
        );
      })}
    </div>
  );
}

export function StudyExplorer() {
  const section = useRef<HTMLElement>(null);
  const activeChapter = useOverlapStore((state) => state.activeChapter);
  const selectedId = useOverlapStore((state) => state.selectedStudyId);
  const selectStudy = useOverlapStore((state) => state.selectStudy);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<StudySort>('reading');
  useSectionFocus(section, 'explorer');

  const visible = useMemo(
    () => queryStudies(studies, activeChapter, search, sort),
    [activeChapter, search, sort],
  );
  const chapter = chapters.find((entry) => entry.id === activeChapter);

  const choose = (id: string) => {
    selectStudy(id);
    const panel = document.getElementById('atlas-panel');
    if (panel && panel.getBoundingClientRect().top < 0) scrollToId('atlas-panel', -96);
  };

  return (
    <section
      ref={section}
      id="atlas"
      className="relative mx-auto max-w-[1440px] scroll-mt-10 px-6 pt-32 pb-28 lg:px-12"
    >
      <header className="mb-12 max-w-3xl">
        <p className="eyebrow mb-5">The atlas</p>
        <h2 className="font-display text-5xl leading-[1.04] text-balance lg:text-7xl">
          {studies.length} studies, one question: how much of the picture is shared?
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/80">
          Pick a finding. Read the sentence first, then the picture: two curves where every dot is a
          person, or a crowd of one hundred you can count.
        </p>
      </header>

      <ChapterTabs />

      <div className="my-8 flex flex-wrap items-center gap-3">
        <label className="relative min-w-0 flex-1 basis-64">
          <span className="sr-only">Search the studies</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search a topic, an author, a word…"
            className="hairline w-full rounded-full bg-transparent px-5 py-2.5 text-[14px] text-alabaster placeholder:text-alabaster/65 focus:border-white/40 focus:outline-none"
          />
        </label>
        <label className="flex items-center gap-2 text-[13px] text-alabaster/75">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as StudySort)}
            className="hairline rounded-full bg-obsidian px-4 py-2.5 text-[13px] text-alabaster focus:outline-none"
          >
            {SORTS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {chapter && !search && (
        <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-alabaster/75">
          {chapter.summary}
        </p>
      )}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-16">
        <StudyList studies={visible} selectedId={selectedId} onSelect={choose} />
        <StudyPanel study={studyById(selectedId)} />
      </div>
    </section>
  );
}

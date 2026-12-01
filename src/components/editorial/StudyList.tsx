'use client';

import { summarize } from '@/engine/translate';
import type { Study } from '@/types/atlas';
import { OverlapGlyph } from '../ui/OverlapGlyph';

interface StudyListProps {
  studies: readonly Study[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const firstAuthor = (authors: string): string => authors.split(',')[0]?.trim() ?? authors;

export function StudyList({ studies, selectedId, onSelect }: StudyListProps) {
  return (
    <nav
      aria-label="Studies in this chapter"
      data-lenis-prevent
      className="-mx-6 flex snap-x gap-3 overflow-x-auto px-6 pb-2 lg:sticky lg:top-24 lg:mx-0 lg:max-h-[calc(100vh-8rem)] lg:flex-col lg:gap-0 lg:self-start lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:pb-0"
    >
      {studies.map((study) => {
        const selected = study.id === selectedId;
        const summary = summarize(study);
        return (
          <button
            key={study.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(study.id)}
            className={`group flex w-[78vw] max-w-xs shrink-0 snap-start items-center gap-4 rounded-sm border px-4 py-3 text-left transition-colors duration-500 lg:w-full lg:max-w-none lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-2 lg:py-4 ${
              selected
                ? 'border-white/25 bg-white/[0.045]'
                : 'border-white/8 hover:bg-white/[0.025]'
            }`}
          >
            <OverlapGlyph effect={study.effect} />
            <span className="min-w-0 flex-1">
              <span
                className={`block text-[15px] leading-snug transition-colors duration-500 ${
                  selected ? 'text-alabaster' : 'text-alabaster/70 group-hover:text-alabaster'
                }`}
              >
                {study.topic}
              </span>
              <span className="mt-0.5 block truncate text-[11px] text-alabaster/40">
                {firstAuthor(study.citation.authors)} {study.citation.year}
              </span>
            </span>
            <span className="text-right">
              <span className="tabular block text-sm text-alabaster">{summary.statValue}</span>
              <span className="block text-[10px] whitespace-nowrap text-alabaster/40">
                {summary.statLabel}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}

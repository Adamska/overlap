'use client';

import { useState } from 'react';
import { summarize } from '@/engine/translate';
import type { Study } from '@/types/atlas';
import { OverlapGlyph } from '../ui/OverlapGlyph';

interface StudyListProps {
  studies: readonly Study[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const COLLAPSED_COUNT = 5;
const firstAuthor = (authors: string): string => authors.split(',')[0]?.trim() ?? authors;

export function StudyList({ studies, selectedId, onSelect }: StudyListProps) {
  const [expanded, setExpanded] = useState(false);
  const selectedIndex = studies.findIndex((study) => study.id === selectedId);
  const limit = expanded ? studies.length : Math.max(COLLAPSED_COUNT, selectedIndex + 1);

  if (studies.length === 0) {
    return <p className="py-6 text-[14px] text-alabaster/70">No study matches that search.</p>;
  }

  return (
    <nav
      aria-label="Studies"
      className="flex flex-col lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto"
    >
      {studies.map((study, index) => {
        const selected = study.id === selectedId;
        const summary = summarize(study);
        return (
          <button
            key={study.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(study.id)}
            className={`group items-center gap-4 border-b px-2 py-3.5 text-left transition-colors duration-500 lg:flex ${
              index >= limit ? 'hidden' : 'flex'
            } ${selected ? 'border-white/25 bg-white/[0.05]' : 'border-white/8 hover:bg-white/[0.03]'}`}
          >
            <OverlapGlyph effect={study.effect} />
            <span className="min-w-0 flex-1">
              <span
                className={`block text-[15px] leading-snug transition-colors duration-500 ${
                  selected ? 'text-alabaster' : 'text-alabaster/80 group-hover:text-alabaster'
                }`}
              >
                {study.topic}
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-alabaster/65">
                {firstAuthor(study.citation.authors)} {study.citation.year}
              </span>
            </span>
            <span className="text-right">
              <span className="tabular block text-sm text-alabaster">{summary.statValue}</span>
              <span className="block text-[11px] whitespace-nowrap text-alabaster/65">
                {summary.statLabel}
              </span>
            </span>
          </button>
        );
      })}
      {studies.length > limit && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="py-3 text-left text-[13px] text-alabaster/75 underline-offset-4 hover:text-alabaster hover:underline lg:hidden"
        >
          Show all {studies.length} studies
        </button>
      )}
    </nav>
  );
}

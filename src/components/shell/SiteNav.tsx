'use client';

import { useEffect, useState } from 'react';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import { scrollToId } from './scroll';

const LINKS: readonly { id: string; label: string }[] = [
  { id: 'atlas', label: 'Atlas' },
  { id: 'claims', label: 'True or false' },
  { id: 'combine', label: 'Combined' },
  { id: 'mosaic', label: 'Mosaic' },
  { id: 'rhythms', label: 'Rhythms' },
  { id: 'translator', label: 'Translator' },
];

const LEGEND: readonly { label: string; color: string }[] = [
  { label: 'Women', color: GROUP_COLOR.women },
  { label: 'Men', color: GROUP_COLOR.men },
  { label: 'Shared', color: PALETTE.pearl },
];

/** The section whose box crosses the upper third of the viewport is the one being read. */
function useCurrentSection(): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: '-33% 0px -66% 0px' },
    );
    const watch = () => {
      for (const link of LINKS) {
        const element = document.getElementById(link.id);
        if (element) observer.observe(element);
      }
    };
    watch();
    // Sections below the fold load lazily, so look again once they have mounted.
    const retry = window.setTimeout(watch, 2500);
    return () => {
      window.clearTimeout(retry);
      observer.disconnect();
    };
  }, []);

  return current;
}

export function SiteNav() {
  const current = useCurrentSection();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-obsidian from-35% via-obsidian/85 to-transparent pb-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-5 lg:px-12">
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="font-display pointer-events-auto text-2xl leading-none tracking-tight"
        >
          Overlap
        </button>

        <nav
          aria-label="Sections"
          className="pointer-events-auto hidden items-center gap-6 lg:flex"
        >
          {LINKS.map((link) => {
            const active = current === link.id;
            return (
              <button
                key={link.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => scrollToId(link.id)}
                className={`relative text-[13px] transition-colors duration-300 ${
                  active ? 'text-alabaster' : 'text-alabaster/65 hover:text-alabaster'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-pearl transition-all duration-500 ease-atelier ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <ul aria-label="Colour key" className="flex items-center gap-4">
          {LEGEND.map((entry) => (
            <li key={entry.label} className="flex items-center gap-2 text-[12px] text-alabaster/75">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: entry.color, boxShadow: `0 0 10px ${entry.color}` }}
              />
              {entry.label}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

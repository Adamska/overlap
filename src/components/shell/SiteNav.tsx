'use client';

import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import { scrollToId } from './SmoothScroll';

const LINKS: readonly { id: string; label: string }[] = [
  { id: 'atlas', label: 'The atlas' },
  { id: 'rhythms', label: 'Rhythms' },
  { id: 'mosaic', label: 'The mosaic' },
  { id: 'translator', label: 'The translator' },
];

const LEGEND: readonly { label: string; color: string }[] = [
  { label: 'Women', color: GROUP_COLOR.women },
  { label: 'Men', color: GROUP_COLOR.men },
  { label: 'Shared', color: PALETTE.pearl },
];

export function SiteNav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-obsidian from-35% via-obsidian/85 to-transparent pb-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="font-display pointer-events-auto text-2xl leading-none tracking-tight"
        >
          Overlap
        </button>

        <nav
          aria-label="Sections"
          className="pointer-events-auto hidden items-center gap-8 md:flex"
        >
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToId(link.id)}
              className="text-[13px] text-alabaster/60 transition-colors duration-300 hover:text-alabaster"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <ul aria-label="Colour key" className="flex items-center gap-4">
          {LEGEND.map((entry) => (
            <li key={entry.label} className="flex items-center gap-2 text-[11px] text-alabaster/60">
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

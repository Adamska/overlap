'use client';

import { useEffect, useRef, useState } from 'react';
import { studyById } from '@/data/studies';
import { gradeStudy } from '@/engine/evidence';
import { overlapCoefficient, resolveEffect } from '@/engine/statistics';
import { formatCount, formatOverlap } from '@/engine/translate';
import type { Study } from '@/types/atlas';
import { useOverlapStore } from '@/store/useOverlapStore';

const doiUrl = (doi: string): string => `https://doi.org/${doi}`;

/** Three common misreadings, made concrete with the finding's own numbers where possible. */
function misreadings(study: Study): string[] {
  const resolved = resolveEffect(study.effect);
  const first = resolved
    ? `An average is not a person: the two groups overlap by ${formatOverlap(overlapCoefficient(resolved.d, resolved.sdRatio))}, so knowing someone’s sex tells you little about where they stand.`
    : 'An average is not a person: individuals vary widely around both figures.';
  return [
    first,
    'A difference is not a cause: the finding describes what was measured, not why. Where the origin is disputed, the competing explanations are listed above.',
    'A fact is not a rule: nothing here says what anyone should be, want or do.',
  ];
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-white/8 py-4">
      <dt className="eyebrow pt-0.5">{label}</dt>
      <dd className="text-[14px] leading-relaxed text-alabaster/85">{children}</dd>
    </div>
  );
}

function DoiLink({ doi }: { doi: string }) {
  return (
    <a
      href={doiUrl(doi)}
      target="_blank"
      rel="noreferrer noopener"
      className="tabular text-[13px] break-all text-alabaster underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
    >
      doi.org/{doi}
    </a>
  );
}

export function CitationDrawer() {
  const studyId = useOverlapStore((state) => state.citationStudyId);
  const close = useOverlapStore((state) => state.closeCitation);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [shownId, setShownId] = useState<string | null>(null);
  const open = studyId !== null;
  if (studyId !== null && studyId !== shownId) setShownId(studyId);
  const study = shownId ? studyById(shownId) : null;

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, close]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-obsidian/70 transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Source and limits"
        data-lenis-prevent
        className={`absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto border-l border-white/8 bg-basalt px-7 py-8 transition-transform duration-700 ease-atelier sm:px-10 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <p className="eyebrow">Source and limits</p>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            tabIndex={open ? 0 : -1}
            className="hairline rounded-full px-4 py-1.5 text-[12px] text-alabaster/70 transition-colors hover:text-alabaster"
          >
            Close
          </button>
        </div>

        {study && (
          <>
            <h2 className="font-display text-3xl leading-tight text-balance">
              {study.citation.title}
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-alabaster/70">
              {study.citation.authors} ({study.citation.year}). <em>{study.citation.journal}</em>.
            </p>
            <p className="mt-3">
              <DoiLink doi={study.citation.doi} />
            </p>

            <dl className="mt-8 border-t border-white/8">
              <Row label="Design">{study.citation.design}</Row>
              <Row label="Sample">
                {study.citation.sampleSize !== null && (
                  <span className="tabular mr-2">
                    N = {formatCount(study.citation.sampleSize)}.
                  </span>
                )}
                {study.citation.sampleLabel}
              </Row>
              <Row label="Where">
                {study.citation.countries}
                {study.weird && (
                  <span className="mt-1 block text-alabaster/65">
                    WEIRD caveat: drawn mostly from Western, educated, industrialised, rich and
                    democratic societies, so the result may not travel.
                  </span>
                )}
              </Row>
              <Row label="The figure">{study.effectNote}</Row>
              <Row label="Keep in mind">{study.caveat}</Row>
              <Row label="Evidence">
                {gradeStudy(study).label}. {gradeStudy(study).reason}
              </Row>
            </dl>

            <section className="mt-10">
              <h3 className="eyebrow mb-4">How not to read this</h3>
              <ul className="flex flex-col gap-3 text-[14px] leading-relaxed text-alabaster/80">
                {misreadings(study).map((line) => (
                  <li key={line} className="border-l border-white/20 pl-4">
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            {study.competing && (
              <section className="mt-10">
                <h3 className="eyebrow mb-4">Competing explanations</h3>
                <ul className="flex flex-col gap-5">
                  {study.competing.map((entry) => (
                    <li key={entry.doi} className="border-l border-white/20 pl-4">
                      <p className="text-[13px] text-alabaster">{entry.lens}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-alabaster/70">
                        {entry.claim}
                      </p>
                      <p className="mt-2 text-[12px] text-alabaster/65">
                        {entry.source} · <DoiLink doi={entry.doi} />
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </aside>
    </div>
  );
}

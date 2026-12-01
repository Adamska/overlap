'use client';

import { useEffect, useState } from 'react';
import { formatReference } from '@/engine/evidence';
import type { Study } from '@/types/atlas';
import { studyPath } from '../shell/DeepLinkSync';

const CORRECTIONS_URL = process.env.NEXT_PUBLIC_CORRECTIONS_URL;

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Link, reference and correction actions for one finding. */
export function ShareActions({ study }: { study: Study }) {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  const button =
    'hairline rounded-full px-4 py-1.5 text-[12px] text-alabaster/85 transition-colors hover:border-white/40 hover:text-alabaster';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={button}
        onClick={async () => {
          const ok = await copy(`${window.location.origin}${studyPath(study.id)}`);
          setStatus(ok ? 'Link copied' : 'Copy failed: use the address bar');
        }}
      >
        Copy link
      </button>
      <button
        type="button"
        className={button}
        onClick={async () => {
          const ok = await copy(formatReference(study.citation));
          setStatus(ok ? 'Reference copied' : 'Copy failed');
        }}
      >
        Copy reference
      </button>
      {CORRECTIONS_URL && (
        <a
          className={button}
          href={`${CORRECTIONS_URL}${CORRECTIONS_URL.includes('?') ? '&' : '?'}study=${study.id}`}
          target="_blank"
          rel="noreferrer noopener"
        >
          Report an error
        </a>
      )}
      <span aria-live="polite" className="text-[12px] text-alabaster/70">
        {status}
      </span>
    </div>
  );
}

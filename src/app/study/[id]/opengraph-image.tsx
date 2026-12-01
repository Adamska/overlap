import { ImageResponse } from 'next/og';
import { studies } from '@/data/studies';
import { summarize } from '@/engine/translate';
import { PALETTE } from '@/theme/palette';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'A finding from the Overlap atlas';

export function generateStaticParams(): { id: string }[] {
  return studies.map((study) => ({ id: study.id }));
}

export default async function StudyImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const study = studies.find((entry) => entry.id === id) ?? studies[0]!;
  const summary = summarize(study);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: PALETTE.obsidian,
        color: PALETTE.alabaster,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 28, opacity: 0.75 }}>
        <div style={{ display: 'flex', position: 'relative', width: 54, height: 34 }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              width: 34,
              height: 34,
              borderRadius: 34,
              background: PALETTE.gold,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 20,
              width: 34,
              height: 34,
              borderRadius: 34,
              background: PALETTE.verdigris,
              opacity: 0.85,
            }}
          />
        </div>
        Overlap · {study.topic}
      </div>
      <div style={{ display: 'flex', fontSize: 60, lineHeight: 1.12, letterSpacing: -1 }}>
        {study.headline}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
        <div style={{ display: 'flex', fontSize: 110, lineHeight: 1, color: PALETTE.pearl }}>
          {summary.statValue}
        </div>
        <div style={{ display: 'flex', fontSize: 34, paddingBottom: 14, opacity: 0.8 }}>
          {summary.statLabel}
        </div>
        <div
          style={{
            display: 'flex',
            marginLeft: 'auto',
            fontSize: 24,
            opacity: 0.6,
            paddingBottom: 18,
          }}
        >
          {study.citation.authors.split(',')[0]} et al., {study.citation.year}
        </div>
      </div>
    </div>,
    size,
  );
}

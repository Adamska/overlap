import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Atlas } from '@/components/shell/Atlas';
import { studies } from '@/data/studies';
import { summarize } from '@/engine/translate';

interface StudyPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { id: string }[] {
  return studies.map((study) => ({ id: study.id }));
}

export async function generateMetadata({ params }: StudyPageProps): Promise<Metadata> {
  const { id } = await params;
  const study = studies.find((entry) => entry.id === id);
  if (!study) return {};
  const description = `${study.headline} ${summarize(study).translation}`;
  return {
    title: `${study.topic} · Overlap`,
    description,
    openGraph: { title: study.headline, description, type: 'article' },
    twitter: { card: 'summary_large_image', title: study.headline, description },
  };
}

export default async function StudyPage({ params }: StudyPageProps) {
  const { id } = await params;
  if (!studies.some((study) => study.id === id)) notFound();
  return <Atlas studyId={id} />;
}

import { Atlas } from '@/components/shell/Atlas';
import { DEFAULT_STUDY_ID } from '@/data/studies';

export default function AtlasPage() {
  return <Atlas studyId={DEFAULT_STUDY_ID} />;
}

import dynamic from 'next/dynamic';
import { CitationDrawer } from '@/components/editorial/CitationDrawer';
import { HeroScrollytelling } from '@/components/editorial/HeroScrollytelling';
import { StudyExplorer } from '@/components/editorial/StudyExplorer';
import { DeepLinkSync } from './DeepLinkSync';
import { SceneCanvas } from './SceneCanvas';
import { SiteFooter } from './SiteFooter';
import { SiteNav } from './SiteNav';
import { StoreSeed } from './StoreSeed';

const ClaimsSection = dynamic(() =>
  import('@/components/claims/ClaimsSection').then((module) => module.ClaimsSection),
);
const CombineSection = dynamic(() =>
  import('@/components/editorial/CombineSection').then((module) => module.CombineSection),
);
const MosaicSection = dynamic(() =>
  import('@/components/editorial/MosaicSection').then((module) => module.MosaicSection),
);
const RhythmSection = dynamic(() =>
  import('@/components/editorial/RhythmSection').then((module) => module.RhythmSection),
);
const EmpathyTranslator = dynamic(() =>
  import('@/components/editorial/EmpathyTranslator').then((module) => module.EmpathyTranslator),
);

/**
 * The whole atlas. The main column ignores the pointer so the opening particle ring underneath
 * can be clicked; every section below the hero takes the pointer back.
 */
export function Atlas({ studyId }: { studyId: string }) {
  return (
    <>
      <StoreSeed studyId={studyId} />
      <DeepLinkSync />
      <SceneCanvas />
      <SiteNav />
      <main className="pointer-events-none relative z-10">
        <HeroScrollytelling />
        <div className="pointer-events-auto">
          <StudyExplorer />
          <ClaimsSection />
          <CombineSection />
          <MosaicSection />
          <RhythmSection />
          <EmpathyTranslator />
        </div>
      </main>
      <SiteFooter />
      <CitationDrawer />
    </>
  );
}

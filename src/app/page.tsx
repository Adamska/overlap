import { CitationDrawer } from '@/components/editorial/CitationDrawer';
import { EmpathyTranslator } from '@/components/editorial/EmpathyTranslator';
import { HeroScrollytelling } from '@/components/editorial/HeroScrollytelling';
import { MosaicSection } from '@/components/editorial/MosaicSection';
import { RhythmSection } from '@/components/editorial/RhythmSection';
import { StudyExplorer } from '@/components/editorial/StudyExplorer';
import { SceneCanvas } from '@/components/shell/SceneCanvas';
import { SiteFooter } from '@/components/shell/SiteFooter';
import { SiteNav } from '@/components/shell/SiteNav';
import { SmoothScroll } from '@/components/shell/SmoothScroll';

export default function AtlasPage() {
  return (
    <SmoothScroll>
      <SceneCanvas />
      <SiteNav />
      <main className="relative z-10">
        <HeroScrollytelling />
        <StudyExplorer />
        <RhythmSection />
        <MosaicSection />
        <EmpathyTranslator />
      </main>
      <SiteFooter />
      <CitationDrawer />
    </SmoothScroll>
  );
}

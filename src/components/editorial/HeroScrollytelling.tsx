'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { HERO_STEPS, HERO_VISUALS } from '@/data/heroSteps';
import { studyById } from '@/data/studies';
import { overlapCoefficient } from '@/engine/statistics';
import { useSectionFocus } from '@/hooks/useSectionFocus';
import { useStageAnchor } from '@/hooks/useStageAnchor';
import { useOverlapStore } from '@/store/useOverlapStore';
import { scrollToId } from '../shell/scroll';
import { NumberTicker } from '../ui/NumberTicker';

const TITLE = 'Overlap';
const HERO_MARGINS = { top: 56, right: 0, bottom: 24, left: 0 };
const LAST_STEP = HERO_STEPS.length - 1;

export function HeroScrollytelling() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heroStep = useOverlapStore((state) => state.heroStep);
  useSectionFocus(section, 'hero');
  useStageAnchor(stage, 'hero', HERO_MARGINS);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const step = Math.min(LAST_STEP, Math.floor(self.progress * HERO_STEPS.length));
        useOverlapStore.getState().setHeroStep(step);
      },
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('[data-letter]', {
        yPercent: 115,
        duration: 1.5,
        ease: 'expo.out',
        stagger: 0.065,
        delay: 0.15,
      });
      gsap.from('[data-intro]', {
        y: 18,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.14,
        delay: 0.9,
      });
    }, section);
    return () => context.revert();
  }, []);

  useEffect(() => {
    if (heroStep === 0) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-line]',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.09 },
      );
    }, section);
    return () => context.revert();
  }, [heroStep]);

  const step = HERO_STEPS[heroStep] ?? HERO_STEPS[0]!;
  const visual = HERO_VISUALS[heroStep];
  const overlap = visual ? overlapCoefficient(visual.d, visual.sdRatio) * 100 : 100;
  const source = step.studyId ? studyById(step.studyId).citation : null;
  const intro = heroStep === 0;

  return (
    <section ref={section} id="top" className="pointer-events-none relative h-[300vh]">
      <div id="hero-steps" className="absolute top-[100vh]" aria-hidden />
      <div className="sticky top-0 h-screen overflow-hidden">
        <button
          type="button"
          onClick={() => scrollToId('atlas')}
          className="pointer-events-auto absolute right-6 bottom-8 z-10 rounded-full border border-white/15 px-4 py-2 text-[12px] text-alabaster/75 transition-colors hover:border-white/35 hover:text-alabaster lg:right-12"
        >
          Skip to the atlas
        </button>
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-700 ${
            intro ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <p data-intro className="eyebrow mb-6">
            {HERO_STEPS[0]!.eyebrow}
          </p>
          <h1 className="font-display flex overflow-hidden text-[24vw] leading-[0.86] tracking-[-0.03em] lg:text-[13.5rem]">
            {TITLE.split('').map((letter, index) => (
              <span key={index} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </h1>
          <p data-intro className="mt-8 max-w-xl text-[17px] leading-relaxed text-alabaster/75">
            {HERO_STEPS[0]!.body}
          </p>
          <button
            type="button"
            data-intro
            onClick={() => scrollToId('hero-steps')}
            className="eyebrow pointer-events-auto absolute bottom-10 flex flex-col items-center gap-3 text-alabaster/70 transition-colors hover:text-alabaster"
          >
            Scroll to begin
            <span className="h-10 w-px animate-pulse bg-alabaster/50" />
          </button>
        </div>

        <div
          className={`mx-auto grid h-full max-w-[1440px] grid-rows-[minmax(0,1fr)_auto] gap-6 px-6 pt-24 pb-10 transition-opacity duration-700 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1 lg:items-center lg:gap-16 lg:px-12 lg:py-0 ${
            intro ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <div key={heroStep} className="order-2 lg:order-1">
            <p data-line className="eyebrow mb-5">
              {step.eyebrow}
            </p>
            <h2 data-line className="font-display text-5xl leading-[1.02] text-balance lg:text-7xl">
              {step.title}
            </h2>
            <p data-line className="mt-6 max-w-md text-[17px] leading-relaxed text-alabaster/75">
              {step.body}
            </p>
            <div data-line className="mt-8 flex items-end gap-4">
              <NumberTicker
                value={Math.min(overlap, 99.4)}
                suffix="%"
                className="text-6xl leading-none text-pearl lg:text-7xl"
              />
              <span className="pb-1.5 text-[13px] leading-snug text-alabaster/60">
                of the two hills
                <br />
                is shared ground
              </span>
            </div>
            {source && (
              <p data-line className="mt-5 text-[12px] text-alabaster/65">
                {source.authors.split(',')[0]} et al., {source.year} ·{' '}
                {source.journal.split(',')[0]}
              </p>
            )}
          </div>
          <div ref={stage} className="order-1 h-full min-h-0 lg:order-2 lg:h-[58vh]" />
        </div>
      </div>
    </section>
  );
}

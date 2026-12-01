'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, type RefObject } from 'react';
import type { SceneFocus } from '@/scene/sceneBridge';
import { useOverlapStore } from '@/store/useOverlapStore';

/** Hands the sculpture to a section while that section occupies the middle of the viewport. */
export function useSectionFocus(ref: RefObject<HTMLElement | null>, focus: SceneFocus): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (self) => {
        if (self.isActive) useOverlapStore.getState().setFocus(focus);
      },
    });
    return () => trigger.kill();
  }, [ref, focus]);
}

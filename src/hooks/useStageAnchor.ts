'use client';

import { useEffect, type RefObject } from 'react';
import { sceneBridge, type SceneFocus } from '@/scene/sceneBridge';

/**
 * Publishes an element's on-screen rectangle to the render loop so the sculpture can settle
 * inside it. Measurement happens on scroll and resize only, never per animation frame.
 */
export function useStageAnchor(ref: RefObject<HTMLElement | null>, focus: SceneFocus): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const slot = sceneBridge.stages[focus];

    const measure = () => {
      const bounds = element.getBoundingClientRect();
      slot.cx = (bounds.left + bounds.width / 2) / window.innerWidth;
      slot.cy = (bounds.top + bounds.height / 2) / window.innerHeight;
      slot.w = bounds.width / window.innerWidth;
      slot.h = bounds.height / window.innerHeight;
      slot.ready = bounds.width > 0 && bounds.height > 0;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      slot.ready = false;
    };
  }, [ref, focus]);
}

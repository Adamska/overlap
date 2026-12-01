'use client';

import { useEffect, type RefObject } from 'react';
import { NO_MARGINS, sceneBridge, type SceneFocus, type StageMargins } from '@/scene/sceneBridge';

/** Registers the element the sculpture should settle inside while `focus` is active. */
export function useStageAnchor(
  ref: RefObject<HTMLElement | null>,
  focus: SceneFocus,
  margins: StageMargins = NO_MARGINS,
): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const anchor = { element, margins };
    sceneBridge.anchors[focus] = anchor;
    sceneBridge.invalidate();
    return () => {
      if (sceneBridge.anchors[focus] === anchor) delete sceneBridge.anchors[focus];
    };
  }, [ref, focus, margins]);
}

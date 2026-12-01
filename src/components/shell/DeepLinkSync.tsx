'use client';

import { useEffect } from 'react';
import { DEFAULT_STUDY_ID, studies } from '@/data/studies';
import { useOverlapStore } from '@/store/useOverlapStore';
import { scrollToId } from './scroll';

const STUDY_PATH = /^\/study\/([a-z0-9-]+)\/?$/;
const known = new Set(studies.map((study) => study.id));

export const studyPath = (id: string): string => `/study/${id}`;

function studyFromPath(pathname: string): string | null {
  const id = STUDY_PATH.exec(pathname)?.[1];
  return id && known.has(id) ? id : null;
}

/**
 * Keeps the address bar and the selected study in step: choosing a study pushes its own URL,
 * the back button restores the previous one, and opening a study link lands on its panel.
 */
export function DeepLinkSync() {
  useEffect(() => {
    if (studyFromPath(window.location.pathname)) {
      requestAnimationFrame(() => scrollToId('atlas-panel', -96));
    }

    let restoring = false;
    const unsubscribe = useOverlapStore.subscribe((state, previous) => {
      if (state.selectedStudyId === previous.selectedStudyId || restoring) return;
      const path = studyPath(state.selectedStudyId);
      if (window.location.pathname !== path) window.history.pushState(null, '', path);
    });

    const onPopState = () => {
      restoring = true;
      useOverlapStore
        .getState()
        .selectStudy(studyFromPath(window.location.pathname) ?? DEFAULT_STUDY_ID);
      restoring = false;
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      unsubscribe();
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  return null;
}

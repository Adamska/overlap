'use client';

import { useState } from 'react';
import { studyById } from '@/data/studies';
import { preferredMode, useOverlapStore } from '@/store/useOverlapStore';

/**
 * Puts the study named by the URL in the store before anything reads it, on the server and on
 * the client alike, so a shared link renders that study from the first paint.
 */
export function StoreSeed({ studyId }: { studyId: string }) {
  useState(() => {
    const study = studyById(studyId);
    useOverlapStore.setState({
      selectedStudyId: study.id,
      activeChapter: study.chapter,
      viewMode: preferredMode(study.effect),
    });
    return true;
  });
  return null;
}

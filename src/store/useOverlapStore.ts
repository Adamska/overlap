import { create } from 'zustand';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { DEFAULT_STUDY_ID, studyById } from '@/data/studies';
import { simulateProfile } from '@/engine/mosaic';
import type { SceneFocus } from '@/scene/sceneBridge';
import type { ChapterId, Effect, Group, MosaicProfile, ViewMode } from '@/types/atlas';

export const VIEW_MODES: readonly { id: ViewMode; label: string }[] = [
  { id: 'sculpture', label: '3D Sculpture' },
  { id: 'curve', label: '2D Precision Curve' },
  { id: 'crowd', label: '100-Person Crowd' },
];

/** A crowd of whole people needs either a spread or shares of one whole to count. */
export function supportsMode(effect: Effect, mode: ViewMode): boolean {
  if (mode !== 'crowd') return true;
  return effect.kind !== 'gap' || effect.composition === true;
}

export interface OverlapState {
  activeChapter: ChapterId;
  selectedStudyId: string;
  viewMode: ViewMode;
  /** Position of the tail scrubber in pooled standard deviations from the midpoint. */
  tailThreshold: number;
  tailActive: boolean;
  mosaic: MosaicProfile;
  citationStudyId: string | null;
  focus: SceneFocus;
  heroStep: number;
  setChapter: (chapter: ChapterId) => void;
  selectStudy: (id: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setTailThreshold: (threshold: number) => void;
  setTailActive: (active: boolean) => void;
  drawMosaic: (group?: Group) => void;
  openCitation: (id: string) => void;
  closeCitation: () => void;
  setFocus: (focus: SceneFocus) => void;
  setHeroStep: (step: number) => void;
}

const INITIAL_SEED = 11;

export const useOverlapStore = create<OverlapState>((set, get) => ({
  activeChapter: studyById(DEFAULT_STUDY_ID).chapter,
  selectedStudyId: DEFAULT_STUDY_ID,
  viewMode: 'sculpture',
  tailThreshold: 1.5,
  tailActive: false,
  mosaic: simulateProfile('women', INITIAL_SEED, MOSAIC_TRAITS),
  citationStudyId: null,
  focus: 'hero',
  heroStep: 0,

  setChapter: (activeChapter) => set({ activeChapter }),

  selectStudy: (id) => {
    const study = studyById(id);
    const { viewMode } = get();
    set({
      selectedStudyId: id,
      activeChapter: study.chapter,
      tailActive: false,
      viewMode: supportsMode(study.effect, viewMode) ? viewMode : 'sculpture',
    });
  },

  setViewMode: (viewMode) => {
    if (supportsMode(studyById(get().selectedStudyId).effect, viewMode)) set({ viewMode });
  },

  setTailThreshold: (tailThreshold) => set({ tailThreshold, tailActive: true }),

  setTailActive: (tailActive) => set({ tailActive }),

  drawMosaic: (group) => {
    const current = get().mosaic;
    const nextGroup = group ?? current.group;
    const seed = group && group !== current.group ? current.seed : current.seed + 1;
    set({ mosaic: simulateProfile(nextGroup, seed, MOSAIC_TRAITS) });
  },

  openCitation: (citationStudyId) => set({ citationStudyId }),

  closeCitation: () => set({ citationStudyId: null }),

  setFocus: (focus) => {
    if (get().focus !== focus) set({ focus });
  },

  setHeroStep: (heroStep) => {
    if (get().heroStep !== heroStep) set({ heroStep });
  },
}));

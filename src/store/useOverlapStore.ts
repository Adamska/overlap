import { create } from 'zustand';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { DEFAULT_STUDY_ID, studyById } from '@/data/studies';
import { simulateProfile } from '@/engine/mosaic';
import type { SceneFocus } from '@/scene/sceneBridge';
import type { ChapterId, Effect, Group, MosaicProfile, ViewMode } from '@/types/atlas';

export const VIEW_MODES: readonly { id: ViewMode; label: string }[] = [
  { id: 'curve', label: 'Curves' },
  { id: 'crowd', label: 'Crowd of 100' },
];

export const MAX_COMBINED_TRAITS = 3;

/** A crowd of whole people needs either a spread or shares of one whole to count. */
export function supportsMode(effect: Effect, mode: ViewMode): boolean {
  if (mode !== 'crowd') return true;
  return effect.kind !== 'gap' || effect.composition === true;
}

/** Counting people reads faster than reading curves when the finding is two rates. */
export function preferredMode(effect: Effect): ViewMode {
  return effect.kind === 'rate' ? 'crowd' : 'curve';
}

export interface OverlapState {
  activeChapter: ChapterId | 'all';
  selectedStudyId: string;
  viewMode: ViewMode;
  /** Position of the tail scrubber in pooled standard deviations from the midpoint. */
  tailThreshold: number;
  tailActive: boolean;
  mosaic: MosaicProfile;
  /** Trait ids on the x, y and z axes of the combined-traits cloud, in that order. */
  combineTraits: string[];
  citationStudyId: string | null;
  focus: SceneFocus;
  heroStep: number;
  setChapter: (chapter: ChapterId | 'all') => void;
  selectStudy: (id: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setTailThreshold: (threshold: number) => void;
  setTailActive: (active: boolean) => void;
  drawMosaic: (group?: Group) => void;
  toggleCombineTrait: (id: string) => void;
  openCitation: (id: string) => void;
  closeCitation: () => void;
  setFocus: (focus: SceneFocus) => void;
  setHeroStep: (step: number) => void;
}

const INITIAL_SEED = 11;
const initialStudy = studyById(DEFAULT_STUDY_ID);

export const useOverlapStore = create<OverlapState>((set, get) => ({
  activeChapter: initialStudy.chapter,
  selectedStudyId: initialStudy.id,
  viewMode: preferredMode(initialStudy.effect),
  tailThreshold: 1.5,
  tailActive: false,
  mosaic: simulateProfile('women', INITIAL_SEED, MOSAIC_TRAITS),
  combineTraits: ['agreeableness'],
  citationStudyId: null,
  focus: 'hero',
  heroStep: 0,

  setChapter: (activeChapter) => set({ activeChapter }),

  selectStudy: (id) => {
    const study = studyById(id);
    const { activeChapter } = get();
    set({
      selectedStudyId: id,
      activeChapter: activeChapter === 'all' ? 'all' : study.chapter,
      tailActive: false,
      viewMode: preferredMode(study.effect),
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

  toggleCombineTrait: (id) => {
    const current = get().combineTraits;
    if (current.includes(id)) {
      if (current.length > 1) set({ combineTraits: current.filter((trait) => trait !== id) });
      return;
    }
    if (current.length < MAX_COMBINED_TRAITS) set({ combineTraits: [...current, id] });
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

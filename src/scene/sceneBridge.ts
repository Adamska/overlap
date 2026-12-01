export type SceneFocus = 'hero' | 'explorer' | 'mosaic' | 'ambient';

export interface StageRect {
  /** Centre and size of the stage as fractions of the viewport. */
  cx: number;
  cy: number;
  w: number;
  h: number;
  ready: boolean;
}

const emptyStage = (): StageRect => ({ cx: 0.5, cy: 0.5, w: 1, h: 1, ready: false });

/**
 * Mutable hand-off between the DOM and the render loop. Layout code writes here from scroll and
 * resize handlers; the scene reads it inside useFrame without touching React state.
 */
export const sceneBridge = {
  stages: {
    hero: emptyStage(),
    explorer: emptyStage(),
    mosaic: emptyStage(),
    ambient: emptyStage(),
  } satisfies Record<SceneFocus, StageRect>,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
};

export const FULL_VIEWPORT: Readonly<StageRect> = { cx: 0.5, cy: 0.5, w: 1, h: 1, ready: true };

export type SceneFocus = 'hero' | 'explorer' | 'mosaic' | 'combine' | 'ambient';

export interface StageMargins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface StageAnchor {
  element: HTMLElement;
  /** Inner padding, in CSS pixels, that the drawing must respect. */
  margins: StageMargins;
}

/**
 * Mutable hand-off between the DOM and the render loop. Sections register the element the scene
 * should settle in; the render loop measures only the focused one, once per rendered frame,
 * without touching React state.
 */
export const sceneBridge = {
  anchors: {} as Partial<Record<SceneFocus, StageAnchor>>,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  /** Asks the canvas for a new frame; replaced by the canvas once it mounts. */
  invalidate: (): void => undefined,
};

export const NO_MARGINS: StageMargins = { top: 0, right: 0, bottom: 0, left: 0 };

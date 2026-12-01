import { HERO_VISUALS } from '@/data/heroSteps';
import { MOSAIC_TRAITS } from '@/data/mosaicTraits';
import { studies } from '@/data/studies';
import { curveFrame, resolveEffect, type ResolvedEffect } from '@/engine/statistics';
import { CURVE_HEADROOM } from '@/components/viz/curveGeometry';
import type { OverlapState } from '@/store/useOverlapStore';
import { sceneBridge, type SceneFocus } from './sceneBridge';
import { RIDGE_HEIGHT } from './sceneUnits';
import { Spring } from './springs';

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Viewport {
  /** World-space extent of the camera frustum at the scene origin. */
  worldW: number;
  worldH: number;
  /** The same extent in CSS pixels. */
  pixelW: number;
  pixelH: number;
}

const resolved = new Map<string, ResolvedEffect | null>(
  studies.map((study) => [study.id, resolveEffect(study.effect)]),
);
const traitEffect = new Map(MOSAIC_TRAITS.map((trait) => [trait.id, trait.d]));

/** Bounding boxes, in scene units, that each state must fit inside its stage. */
const GALAXY_BOX = [10.8, 8.8] as const;
const MOSAIC_BOX = [11.6, 7.4] as const;
const COMBINE_BOX = [5.6, 5.6] as const;

/** Sprite radius in CSS pixels for each state. */
const SPRITE_PX = { galaxy: 9, ridge: 6, mosaic: 6, combine: 7.5 } as const;

/** Seconds a focus must hold before the scene tracks its stage rigidly instead of springing. */
const SETTLE_SECONDS = 0.9;

export const fieldMotion = {
  curve: new Spring(0, 13),
  mosaic: new Spring(0, 13),
  combine: new Spring(0, 13),
  effect: new Spring(0.2, 46, 0.82),
  spreadRatio: new Spring(1, 46),
  threshold: new Spring(1.5, 120),
  tail: new Spring(0, 60),
  dim: new Spring(1, 50),
  axisY: new Spring(0, 30),
  axisZ: new Spring(0, 30),
  traitX: new Spring(0, 46),
  traitY: new Spring(0, 46),
  traitZ: new Spring(0, 46),
  sprite: new Spring(0.06, 60),
  x: new Spring(0, 170),
  y: new Spring(0, 170),
  scaleX: new Spring(1, 60),
  scaleY: new Spring(1, 60),
  tiltX: new Spring(0.95, 26),
  tiltY: new Spring(0, 26),
};

/** Time that advances only while frames are drawn, so orbits never jump after a pause. */
export const sceneClock = { time: 0 };

const springs = Object.values(fieldMotion);
let lastFocus: SceneFocus | null = null;
let focusAge = 0;

function stageRect(focus: SceneFocus, view: Viewport): Rect {
  const anchor = sceneBridge.anchors[focus];
  if (!anchor) return { left: 0, top: 0, width: view.pixelW, height: view.pixelH };
  const bounds = anchor.element.getBoundingClientRect();
  const { margins } = anchor;
  return {
    left: bounds.left + margins.left,
    top: bounds.top + margins.top,
    width: Math.max(bounds.width - margins.left - margins.right, 1),
    height: Math.max(bounds.height - margins.top - margins.bottom, 1),
  };
}

/** Uniform scale that fits a box of scene units inside a rectangle, centred on it. */
function fit(rect: Rect, view: Viewport, boxW: number, boxH: number, cover = 1): void {
  const perPixel = view.worldH / view.pixelH;
  const scale = Math.min((rect.width * perPixel) / boxW, (rect.height * perPixel) / boxH) * cover;
  fieldMotion.scaleX.target = scale;
  fieldMotion.scaleY.target = scale;
  fieldMotion.x.target = ((rect.left + rect.width / 2) / view.pixelW - 0.5) * view.worldW;
  fieldMotion.y.target = (0.5 - (rect.top + rect.height / 2) / view.pixelH) * view.worldH;
}

/**
 * Maps the ridge onto the same pixels as the SVG curve: x ∈ [−limit, limit] spans the rectangle's
 * width and density 0 … peak × headroom spans its height, with the baseline at the group origin.
 */
function alignRidge(rect: Rect, view: Viewport, d: number, sdRatio: number): void {
  const { limit, peak } = curveFrame(d, sdRatio);
  const perPixel = view.worldH / view.pixelH;
  fieldMotion.scaleX.target = (rect.width * perPixel) / (2 * limit);
  fieldMotion.scaleY.target = (rect.height * perPixel) / (peak * CURVE_HEADROOM * RIDGE_HEIGHT);
  fieldMotion.x.target = ((rect.left + rect.width / 2) / view.pixelW - 0.5) * view.worldW;
  fieldMotion.y.target = (0.5 - (rect.top + rect.height) / view.pixelH) * view.worldH;
}

/**
 * Translates the store into spring targets and advances every spring by one frame. Returns true
 * while the scene still needs frames: springs in motion, or an animated state on screen.
 */
export function advanceField(store: OverlapState, view: Viewport, delta: number): boolean {
  const motion = fieldMotion;
  const sway = sceneBridge.reducedMotion ? 0 : 1;
  const rect = stageRect(store.focus, view);
  let state: keyof typeof SPRITE_PX = 'ridge';
  let dim = 1;
  let tail = 0;
  let tiltX = 0;
  let tiltY = 0;

  focusAge = store.focus === lastFocus ? focusAge + delta : 0;
  lastFocus = store.focus;

  if (store.focus === 'hero' && store.heroStep > 0) {
    const visual = HERO_VISUALS[store.heroStep];
    motion.effect.target = visual?.d ?? 0;
    motion.spreadRatio.target = visual?.sdRatio ?? 1;
    alignRidge(rect, view, motion.effect.target, motion.spreadRatio.target);
  } else if (store.focus === 'explorer') {
    const effect = resolved.get(store.selectedStudyId) ?? null;
    if (effect && store.viewMode === 'curve') {
      dim = 0.62;
      motion.effect.target = effect.d;
      motion.spreadRatio.target = effect.sdRatio;
      motion.threshold.target = effect.threshold ?? store.tailThreshold;
      tail = effect.threshold !== null || store.tailActive ? 1 : 0;
      alignRidge(rect, view, effect.d, effect.sdRatio);
    } else {
      dim = 0;
    }
  } else if (store.focus === 'mosaic') {
    state = 'mosaic';
    fit(rect, view, MOSAIC_BOX[0], MOSAIC_BOX[1]);
    tiltX = 0.2 + sceneBridge.pointerY * 0.07 * sway;
    tiltY = -0.3 + sceneBridge.pointerX * 0.2 * sway;
  } else if (store.focus === 'combine') {
    state = 'combine';
    dim = 0.85;
    const [first, second, third] = store.combineTraits;
    motion.traitX.target = traitEffect.get(first ?? '') ?? 0;
    motion.traitY.target = traitEffect.get(second ?? '') ?? 0;
    motion.traitZ.target = traitEffect.get(third ?? '') ?? 0;
    motion.axisY.target = second ? 1 : 0;
    motion.axisZ.target = third ? 1 : 0;
    fit(rect, view, COMBINE_BOX[0], COMBINE_BOX[1]);
    tiltX = (third ? 0.42 : 0.08) + sceneBridge.pointerY * 0.12 * sway;
    tiltY = (third ? sceneClock.time * 0.16 * sway - 0.6 : 0) + sceneBridge.pointerX * 0.3 * sway;
  } else {
    state = 'galaxy';
    dim = store.focus === 'hero' ? 1 : 0;
    fit(
      { left: 0, top: 0, width: view.pixelW, height: view.pixelH },
      view,
      GALAXY_BOX[0],
      GALAXY_BOX[1],
    );
    // On portrait screens the ring is sized by height, so its sides run off-screen and the
    // clusters frame the text from above and below.
    if (view.worldW < view.worldH) {
      motion.scaleX.target = (view.worldH / GALAXY_BOX[1]) * 0.8;
      motion.scaleY.target = motion.scaleX.target;
    }
    tiltX = 0.95 + sceneBridge.pointerY * 0.05 * sway;
    tiltY = sceneBridge.pointerX * 0.08 * sway;
  }

  motion.curve.target = state === 'galaxy' ? 0 : 1;
  motion.mosaic.target = state === 'mosaic' ? 1 : 0;
  motion.combine.target = state === 'combine' ? 1 : 0;
  motion.tail.target = tail;
  motion.dim.target = dim;
  motion.tiltX.target = tiltX;
  motion.tiltY.target = tiltY;
  motion.sprite.target = SPRITE_PX[state] * (view.worldH / view.pixelH);

  const morphing = !motion.curve.resting || !motion.mosaic.resting || !motion.combine.resting;
  if (focusAge > SETTLE_SECONDS && !morphing) {
    // Once settled, follow the page rigidly so particles stay glued to the SVG while scrolling.
    motion.x.snap(motion.x.target);
    motion.y.snap(motion.y.target);
  }

  let moving = false;
  for (let i = 0; i < springs.length; i += 1) {
    const spring = springs[i]!;
    spring.step(delta);
    if (!spring.resting) moving = true;
  }
  if (motion.dim.value > 0.004) sceneClock.time += Math.min(delta, 1 / 15);

  const visible = motion.dim.value > 0.004;
  const orbiting = motion.curve.value < 0.999;
  const spinning = state === 'combine' && store.combineTraits.length === 3 && sway > 0;
  return moving || (visible && (orbiting || spinning));
}

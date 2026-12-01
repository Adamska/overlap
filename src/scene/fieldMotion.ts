import { HERO_VISUALS } from '@/data/heroSteps';
import { studies } from '@/data/studies';
import { resolveEffect } from '@/engine/statistics';
import type { OverlapState } from '@/store/useOverlapStore';
import { FULL_VIEWPORT, sceneBridge, type StageRect } from './sceneBridge';
import { Spring } from './springs';

interface VisualSpec {
  pillars: boolean;
  d: number;
  sdRatio: number;
  threshold: number | null;
  heightWomen: number;
  heightMen: number;
}

const specs = new Map<string, VisualSpec>(
  studies.map((study) => {
    const resolved = resolveEffect(study.effect);
    const tallest =
      study.effect.kind === 'gap' ? Math.max(study.effect.women, study.effect.men) : 1;
    return [
      study.id,
      {
        pillars: resolved === null,
        d: resolved?.d ?? 0,
        sdRatio: resolved?.sdRatio ?? 1,
        threshold: resolved?.threshold ?? null,
        heightWomen: study.effect.kind === 'gap' ? study.effect.women / tallest : 1,
        heightMen: study.effect.kind === 'gap' ? study.effect.men / tallest : 1,
      },
    ];
  }),
);

/** Bounding boxes, in scene units, that each state must fit inside its stage. */
const GALAXY_BOX = [10.8, 8.8] as const;
const PILLAR_BOX = [6.4, 5.2] as const;
const MOSAIC_BOX = [11.6, 7.4] as const;

export const fieldMotion = {
  curve: new Spring(0, 13),
  mosaic: new Spring(0, 13),
  pillar: new Spring(0, 13),
  effect: new Spring(0.2, 46, 0.82),
  spreadRatio: new Spring(1, 46),
  threshold: new Spring(1.5, 120),
  tail: new Spring(0, 60),
  heightWomen: new Spring(1, 40, 0.85),
  heightMen: new Spring(1, 40, 0.85),
  dim: new Spring(1, 50),
  x: new Spring(0, 170),
  y: new Spring(0, 170),
  scale: new Spring(1, 60),
  tiltX: new Spring(0.95, 26),
  tiltY: new Spring(0, 26),
};

const springs = Object.values(fieldMotion);

const RIDGE_HEIGHT = 6;
const RIDGE_BASE = 1.2;
const PEAK_DENSITY = 1 / Math.sqrt(2 * Math.PI);

function place(
  rect: Readonly<StageRect>,
  boxW: number,
  boxH: number,
  centreY: number,
  viewW: number,
  viewH: number,
  cover = 1,
): void {
  const scale = Math.min((rect.w * viewW) / boxW, (rect.h * viewH) / boxH) * cover;
  fieldMotion.scale.target = scale;
  fieldMotion.x.target = (rect.cx - 0.5) * viewW;
  fieldMotion.y.target = (0.5 - rect.cy) * viewH - centreY * scale;
}

/**
 * Frames two curves exactly. With σ_w = √(2 / (1 + r²)) and σ_m = r σ_w, the curves reach
 * |d|/2 + 3.2 σ_max from the midpoint and rise to φ(0) / σ_min times the ridge height.
 */
function placeRidge(
  rect: Readonly<StageRect>,
  d: number,
  ratio: number,
  viewW: number,
  viewH: number,
): void {
  const sdWomen = Math.sqrt(2 / (1 + ratio * ratio));
  const sdMen = ratio * sdWomen;
  const reach = Math.abs(d) / 2 + 3.2 * Math.max(sdWomen, sdMen);
  const peak = (PEAK_DENSITY / Math.min(sdWomen, sdMen)) * RIDGE_HEIGHT;
  place(rect, reach * 2 + 0.5, peak + 1.3, peak / 2 - RIDGE_BASE + 0.15, viewW, viewH);
}

/**
 * Translates the store into spring targets and advances every spring by one frame.
 * `viewW` and `viewH` are the world-space extents of the camera frustum at the scene origin.
 */
export function advanceField(
  store: OverlapState,
  viewW: number,
  viewH: number,
  time: number,
  delta: number,
): void {
  const motion = fieldMotion;
  const sway = sceneBridge.reducedMotion ? 0 : 1;
  const stage = sceneBridge.stages[store.focus];
  const rect = stage.ready ? stage : FULL_VIEWPORT;
  let curve = 0;
  let mosaic = 0;
  let pillar = 0;
  let tail = 0;
  let dim = 1;
  let tiltX = 0.95 + sceneBridge.pointerY * 0.05 * sway;
  let tiltY = sceneBridge.pointerX * 0.08 * sway;

  if (store.focus === 'hero' && store.heroStep > 0) {
    const visual = HERO_VISUALS[store.heroStep];
    curve = 1;
    motion.effect.target = visual?.d ?? 0;
    motion.spreadRatio.target = visual?.sdRatio ?? 1;
    placeRidge(rect, motion.effect.target, motion.spreadRatio.target, viewW, viewH);
  } else if (store.focus === 'explorer') {
    const spec = specs.get(store.selectedStudyId);
    curve = 1;
    dim = store.viewMode === 'sculpture' ? 1 : store.viewMode === 'curve' ? 0.14 : 0;
    if (spec?.pillars) {
      pillar = 1;
      motion.heightWomen.target = spec.heightWomen;
      motion.heightMen.target = spec.heightMen;
      place(rect, PILLAR_BOX[0], PILLAR_BOX[1], 0.25, viewW, viewH);
    } else if (spec) {
      motion.effect.target = spec.d;
      motion.spreadRatio.target = spec.sdRatio;
      motion.threshold.target = spec.threshold ?? store.tailThreshold;
      tail = spec.threshold !== null || store.tailActive ? 1 : 0;
      placeRidge(rect, spec.d, spec.sdRatio, viewW, viewH);
    }
  } else if (store.focus === 'mosaic') {
    curve = 1;
    mosaic = 1;
    place(rect, MOSAIC_BOX[0], MOSAIC_BOX[1], 0, viewW, viewH);
  } else {
    dim = store.focus === 'hero' ? 1 : 0.13;
    place(
      FULL_VIEWPORT,
      GALAXY_BOX[0],
      GALAXY_BOX[1],
      0,
      viewW,
      viewH,
      store.focus === 'hero' ? 1 : 1.3,
    );
    // On portrait screens the ring is sized by height, so its sides run off-screen and the
    // clusters frame the text from above and below.
    if (viewW < viewH) motion.scale.target = (viewH / GALAXY_BOX[1]) * 0.8;
  }

  if (curve === 1) {
    const breathing = Math.sin(time * 0.32) * 0.09 * sway;
    tiltX = (mosaic === 1 ? 0.2 : 0.13) + sceneBridge.pointerY * 0.07 * sway;
    tiltY = (mosaic === 1 ? -0.3 : 0) + breathing + sceneBridge.pointerX * 0.2 * sway;
  }

  motion.curve.target = curve;
  motion.mosaic.target = mosaic;
  motion.pillar.target = pillar;
  motion.tail.target = tail;
  motion.dim.target = dim;
  motion.tiltX.target = tiltX;
  motion.tiltY.target = tiltY;

  for (let i = 0; i < springs.length; i += 1) springs[i]!.step(delta);
}

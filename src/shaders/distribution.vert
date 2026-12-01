uniform float uTime;
uniform float uCurve;
uniform float uMosaic;
uniform float uCombine;
uniform float uEffect;
uniform float uSpreadRatio;
uniform float uThreshold;
uniform float uTail;
uniform float uDim;
uniform float uSprite;
uniform vec3 uAxes;
uniform vec3 uTraitEffects;
uniform vec3 uGold;
uniform vec3 uVerdigris;
uniform vec3 uPearl;

attribute vec4 aSeed;
attribute vec2 aCore;
attribute vec4 aGalaxy;
attribute vec3 aMosaic;
attribute vec2 aShared;
attribute vec3 aTriad;

varying vec3 vColor;
varying vec2 vOffset;
varying float vGlow;

const float INV_SQRT_TAU = 0.3989422804;
const float TAU = 6.2831853072;
const float RIDGE_HEIGHT = 6.0;
const float COMBINE_UNIT = 0.62;

// Normal density: f(x) = exp(−(x − μ)² / 2σ²) / (σ √2π)
float density(float x, float mu, float sigma) {
  float z = (x - mu) / sigma;
  return INV_SQRT_TAU / sigma * exp(-0.5 * z * z);
}

// Unit step response of an underdamped spring, x'' + 2ζω x' + ω² x = ω²:
//   x(t) = 1 − e^(−ζω t) [cos(ω_d t) + (ζω / ω_d) sin(ω_d t)],  ω_d = ω √(1 − ζ²)
// with ζω = 5.2 and ω_d = 7.4 (ζ ≈ 0.57), normalised so that x(1) = 1.
float springStep(float t) {
  const float decay = 5.2;
  const float omega = 7.4;
  const float settle = 0.99410;
  float s = clamp(t, 0.0, 1.0);
  return (1.0 - exp(-decay * s) * (cos(omega * s) + decay / omega * sin(omega * s))) / settle;
}

// Each particle starts its spring after its own delay, so a morph sweeps through the crowd.
float staggered(float progress, float delay) {
  const float spread = 0.5;
  return springStep(progress * (1.0 + spread) - delay * spread);
}

void main() {
  float side = aCore.x;
  float delay = aSeed.w;

  // Pooled σ = 1 with r = σ_men / σ_women: σ_w = √(2 / (1 + r²)), σ_m = r σ_w.
  float sigmaWomen = sqrt(2.0 / (1.0 + uSpreadRatio * uSpreadRatio));
  float sigmaOwn = side > 0.0 ? sigmaWomen : uSpreadRatio * sigmaWomen;
  float sigmaOther = side > 0.0 ? uSpreadRatio * sigmaWomen : sigmaWomen;
  float muOwn = side * uEffect * 0.5;

  float x = muOwn + aCore.y * sigmaOwn;
  float own = density(x, muOwn, sigmaOwn);
  float other = density(x, -muOwn, sigmaOther);

  // A point at height u·f(x) belongs to the overlap zone when it also lies under g(x).
  float level = aSeed.x * own;
  float ridgeShared = 1.0 - smoothstep(other * 0.96, other * 1.04 + 1e-5, level);
  float inTail = smoothstep(-0.02, 0.02, x - uThreshold);
  vec3 ridge = vec3(x, level * RIDGE_HEIGHT, 0.0);

  // Combined traits: each axis is one trait with means ±dᵢ/2. For unit-variance independent
  // traits the log-likelihood ratio is Σ dᵢ xᵢ, so P(woman | x) = 1 / (1 + e^(−Σ dᵢ xᵢ)).
  vec3 trait = aTriad + side * 0.5 * uTraitEffects;
  // An unused axis is not empty: each person is spread across it in proportion to the density
  // at their own score, so a single trait reads as a violin, φ(z) wide, before it unfolds.
  float girth = 2.6 * exp(-0.5 * aTriad.x * aTriad.x);
  vec3 resting = vec3(0.0, (aSeed.y - 0.5) * girth, (aSeed.z - 0.5) * girth * 0.5);
  vec3 combine = mix(resting, trait, uAxes) * COMBINE_UNIT;
  float evidence = dot(uTraitEffects * uAxes, trait);
  float womanLikely = 1.0 / (1.0 + exp(-evidence));
  float ambiguous = 1.0 - abs(2.0 * womanLikely - 1.0);

  float angle = uTime * aGalaxy.w;
  float c = cos(angle);
  float s = sin(angle);
  vec3 galaxy = vec3(aGalaxy.x * c - aGalaxy.z * s, aGalaxy.y, aGalaxy.x * s + aGalaxy.z * c);
  galaxy += sin(uTime * (0.5 + aSeed.z * 0.5) + aSeed.yzx * TAU) * 0.05;

  float toMosaic = staggered(uMosaic, delay);
  float toCombine = staggered(uCombine, delay);
  float toCurve = staggered(uCurve, delay);

  vec3 structured = mix(mix(ridge, aMosaic, toMosaic), combine, toCombine);
  vec3 center = mix(galaxy, structured, toCurve);

  float structuredShared = mix(mix(ridgeShared, aShared.y, toMosaic), ambiguous * ambiguous, toCombine);
  float sharedMix = clamp(mix(aShared.x, structuredShared, toCurve), 0.0, 1.0);
  vec3 base = side > 0.0 ? uGold : uVerdigris;
  vColor = mix(base, uPearl, sharedMix * 0.94);

  // People near the top of their own curve shine brightest, so each hill reads as a lit crest
  // over a dimmer body: gain = 0.3 + 0.7 u^2.6 with u the height fraction under the curve.
  float ridgeMix = clamp(toCurve * (1.0 - toMosaic) * (1.0 - toCombine), 0.0, 1.0);
  float crestGain = mix(1.0, 0.3 + 0.7 * pow(aSeed.x, 2.6), ridgeMix);
  float tailGain = mix(1.0, mix(0.2, 1.75, inTail), uTail * ridgeMix);
  vGlow = uDim * crestGain * tailGain * (0.6 + 0.4 * aSeed.z);

  // Camera-facing sprite: the quad is expanded in view space, so it stays round and the same
  // size on screen whatever the scale or tilt of the group that carries its centre.
  vOffset = position.xy * 2.0;
  vec4 viewCenter = modelViewMatrix * vec4(center, 1.0);
  viewCenter.xy += position.xy * 2.0 * uSprite * (0.72 + 0.56 * aSeed.z) * (1.0 + 0.12 * sharedMix);
  gl_Position = projectionMatrix * viewCenter;
}

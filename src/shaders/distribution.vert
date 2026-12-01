uniform float uTime;
uniform float uCurve;
uniform float uMosaic;
uniform float uPillar;
uniform float uEffect;
uniform float uSpreadRatio;
uniform float uThreshold;
uniform float uTail;
uniform vec2 uHeights;
uniform float uDim;
uniform float uSize;
uniform vec3 uGold;
uniform vec3 uVerdigris;
uniform vec3 uPearl;

attribute vec4 aSeed;
attribute vec2 aCore;
attribute vec4 aGalaxy;
attribute vec3 aMosaic;
attribute vec2 aShared;

varying vec3 vColor;
varying vec3 vNormal;
varying float vGlow;

const float INV_SQRT_TAU = 0.3989422804;
const float TAU = 6.2831853072;
const float RIDGE_HEIGHT = 6.0;
const float RIDGE_BASE = 1.2;
const float PILLAR_HEIGHT = 3.4;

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
  float deviate = aCore.y;
  float delay = aSeed.w;

  // Pooled σ = 1 with r = σ_men / σ_women: σ_w = √(2 / (1 + r²)), σ_m = r σ_w.
  float sigmaWomen = sqrt(2.0 / (1.0 + uSpreadRatio * uSpreadRatio));
  float sigmaMen = uSpreadRatio * sigmaWomen;
  float sigmaOwn = side > 0.0 ? sigmaWomen : sigmaMen;
  float sigmaOther = side > 0.0 ? sigmaMen : sigmaWomen;
  float muOwn = side * uEffect * 0.5;

  float x = muOwn + deviate * sigmaOwn;
  float own = density(x, muOwn, sigmaOwn);
  float other = density(x, -muOwn, sigmaOther);

  // A point at height u·f(x) belongs to the overlap zone when it also lies under g(x).
  float level = aSeed.x * own;
  float ridgeShared = 1.0 - smoothstep(other * 0.96, other * 1.04 + 1e-5, level);
  float inTail = smoothstep(-0.02, 0.02, x - uThreshold);

  vec3 ridge = vec3(
    x + inTail * uTail * 0.3,
    level * RIDGE_HEIGHT - RIDGE_BASE,
    side * 0.2 * (1.0 - ridgeShared) + (aSeed.y - 0.5) * (0.14 + 1.5 * own)
  );

  float columnHeight = side > 0.0 ? uHeights.x : uHeights.y;
  vec3 pillar = vec3(
    -side * 1.5 + (aSeed.y - 0.5) * 1.15,
    aSeed.x * PILLAR_HEIGHT - PILLAR_HEIGHT * 0.5,
    (aSeed.z - 0.5) * 1.15
  );
  float inColumn = 1.0 - smoothstep(columnHeight - 0.01, columnHeight + 0.01, aSeed.x);

  float angle = uTime * aGalaxy.w;
  float c = cos(angle);
  float s = sin(angle);
  vec3 galaxy = vec3(aGalaxy.x * c - aGalaxy.z * s, aGalaxy.y, aGalaxy.x * s + aGalaxy.z * c);

  float toPillar = staggered(uPillar, delay);
  float toMosaic = staggered(uMosaic, delay);
  float toCurve = staggered(uCurve, delay);

  vec3 structured = mix(mix(ridge, pillar, toPillar), aMosaic, toMosaic);
  vec3 center = mix(galaxy, structured, toCurve);
  vec3 drift = sin(uTime * (0.5 + aSeed.z * 0.5) + aSeed.yzx * TAU);
  center += drift * mix(0.05, 0.012, clamp(toCurve, 0.0, 1.0));

  float ridgeWeight = toCurve * (1.0 - toPillar) * (1.0 - toMosaic);
  float sharedMix = clamp(
    mix(aShared.x, mix(ridgeShared * (1.0 - toPillar), aShared.y, toMosaic), toCurve),
    0.0,
    1.0
  );
  vec3 base = side > 0.0 ? uGold : uVerdigris;
  vColor = mix(base, uPearl, sharedMix * 0.94);

  // People near the top of their own curve shine brightest, so each hill reads as a lit crest
  // over a dimmer body: gain = 0.26 + 0.74 u^2.6 with u the height fraction under the curve.
  float ridgeMix = clamp(ridgeWeight, 0.0, 1.0);
  float crestGain = mix(1.0, 0.26 + 0.74 * pow(aSeed.x, 2.6), ridgeMix);
  float tailGain = mix(1.0, mix(0.2, 1.75, inTail), uTail * ridgeMix);
  float columnGain = mix(1.0, inColumn, clamp(toPillar * toCurve, 0.0, 1.0));
  vGlow = uDim * crestGain * tailGain * columnGain * (0.6 + 0.4 * aSeed.z);

  float radius = uSize * (0.72 + 0.56 * aSeed.z) * (1.0 + 0.12 * sharedMix);
  vNormal = normalize(normalMatrix * position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(center + position * radius, 1.0);
}

varying vec3 vColor;
varying vec2 vOffset;
varying float vGlow;

void main() {
  // The sprite is shaded as a sphere seen head-on: at normalised radius r the surface faces the
  // viewer with cos θ = √(1 − r²). A steep power, cos^16 θ = (1 − r²)^8, draws a tight core; a
  // shallow one, (1 − r²)^1.2, leaves a faint halo that shows only where many halos add up.
  float r2 = dot(vOffset, vOffset);
  if (r2 >= 1.0) discard;
  float facing = 1.0 - r2;
  float facing2 = facing * facing;
  float facing4 = facing2 * facing2;
  float core = facing4 * facing4 * 0.8;
  float halo = pow(facing, 1.2) * 0.05;

  // Colours arrive already display-encoded and are summed as they are, so n people on the same
  // spot add n equal steps of light instead of saturating after the second.
  gl_FragColor = vec4(vColor * (core + halo) * vGlow, 1.0);
}

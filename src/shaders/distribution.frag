varying vec3 vColor;
varying vec3 vNormal;
varying float vGlow;

void main() {
  // With θ the angle between the surface normal and the view axis, cos θ = √(1 − r²) at
  // normalised distance r from the sphere's centre on screen. A steep power, cos^16 θ, draws
  // the person as a tight core about a third of the sphere wide; a shallow one, cos^2.4 θ,
  // leaves a faint halo that only becomes visible where many halos add up.
  float facing = clamp(normalize(vNormal).z, 0.0, 1.0);
  float core = pow(facing, 16.0) * 0.8;
  float halo = pow(facing, 2.4) * 0.05;

  // Colours arrive already display-encoded and are summed as they are, so n people on the same
  // spot add n equal steps of light instead of saturating after the second.
  gl_FragColor = vec4(vColor * (core + halo) * vGlow, 1.0);
}

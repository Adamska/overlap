const MAX_FRAME = 1 / 15;
const SUB_STEP = 1 / 120;

/**
 * Damped harmonic oscillator pulled toward a moving target:
 *   x'' = −k (x − target) − c x'
 * Critical damping sits at c = 2√k; `dampingRatio` ζ scales it (ζ < 1 overshoots, ζ = 1 settles
 * without ringing). Integrated with semi-implicit Euler at a fixed sub-step, which stays stable
 * for k·h² ≪ 1 regardless of display refresh rate.
 */
export class Spring {
  value: number;
  target: number;
  velocity = 0;
  private readonly stiffness: number;
  private readonly damping: number;

  constructor(value: number, stiffness = 60, dampingRatio = 1) {
    this.value = value;
    this.target = value;
    this.stiffness = stiffness;
    this.damping = 2 * Math.sqrt(stiffness) * dampingRatio;
  }

  step(delta: number): number {
    let remaining = Math.min(delta, MAX_FRAME);
    while (remaining > 1e-6) {
      const h = Math.min(remaining, SUB_STEP);
      const acceleration =
        -this.stiffness * (this.value - this.target) - this.damping * this.velocity;
      this.velocity += acceleration * h;
      this.value += this.velocity * h;
      remaining -= h;
    }
    return this.value;
  }

  /** True once both the offset from the target and the velocity are negligible. */
  get resting(): boolean {
    return Math.abs(this.value - this.target) < 1e-4 && Math.abs(this.velocity) < 1e-4;
  }

  snap(value: number): void {
    this.value = value;
    this.target = value;
    this.velocity = 0;
  }
}

import type { CrowdLayout } from '@/engine/crowdLayout';
import { GROUP_COLOR, PALETTE } from '@/theme/palette';
import type { Group } from '@/types/atlas';

const STIFFNESS = 90;
const DAMPING = 2 * Math.sqrt(STIFFNESS) * 0.78;
const FIELDS = 4;
const REST = 0.0005;

function createSprite(color: string, size: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const context = sprite.getContext('2d');
  if (!context) return sprite;
  const half = size / 2;
  const glow = context.createRadialGradient(half, half, 0, half, half, half);
  glow.addColorStop(0, color);
  glow.addColorStop(0.3, color);
  glow.addColorStop(0.4, `${color}55`);
  glow.addColorStop(1, `${color}00`);
  context.fillStyle = glow;
  context.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Draws 200 people on a high-DPI canvas. Every dot is a damped spring in x, y, brightness and
 * pairing, x'' = −k (x − target) − c x'. A woman and a man who share a spot are drawn as two
 * offset discs with a pearl core, so the pair reads as one light with a gold and a verdigris
 * edge. The loop sleeps once every spring has come to rest.
 */
export class CrowdRenderer {
  private readonly context: CanvasRenderingContext2D | null;
  private readonly sprites: Record<Group, HTMLCanvasElement>;
  private readonly pearl: HTMLCanvasElement;
  private readonly groups: Group[] = [];
  private value = new Float32Array(0);
  private velocity = new Float32Array(0);
  private target = new Float32Array(0);
  private width = 0;
  private height = 0;
  private pitch = 1;
  private frame = 0;
  private last = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.context = canvas.getContext('2d');
    this.sprites = {
      women: createSprite(GROUP_COLOR.women, 96),
      men: createSprite(GROUP_COLOR.men, 96),
    };
    this.pearl = createSprite(PALETTE.pearl, 96);
  }

  resize(width: number, height: number): void {
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /** Maps a layout onto the canvas, keeps dots where they are, and lets them spring over. */
  show(layout: CrowdLayout, immediate = false): void {
    const count = layout.dots.length;
    if (this.value.length !== count * FIELDS) {
      this.value = new Float32Array(count * FIELDS);
      this.velocity = new Float32Array(count * FIELDS);
      this.target = new Float32Array(count * FIELDS);
      immediate = true;
    }
    this.pitch = Math.min(this.width / (layout.width + 1), this.height / (layout.height + 1));
    const left = (this.width - layout.width * this.pitch) / 2;
    const bottom = (this.height + layout.height * this.pitch) / 2;
    layout.dots.forEach((dot, index) => {
      this.groups[index] = dot.group;
      this.target[index * FIELDS] = left + dot.x * this.pitch;
      this.target[index * FIELDS + 1] = bottom - (dot.y + 0.5) * this.pitch;
      this.target[index * FIELDS + 2] = dot.lit;
      this.target[index * FIELDS + 3] = dot.paired ? 1 : 0;
    });
    if (immediate) {
      this.value.set(this.target);
      this.velocity.fill(0);
    }
    this.wake();
  }

  destroy(): void {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private wake(): void {
    if (this.frame !== 0) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number): void => {
    const delta = Math.min((now - this.last) / 1000, 1 / 30);
    this.last = now;
    let energy = 0;
    for (let i = 0; i < this.value.length; i += 1) {
      const offset = this.value[i]! - this.target[i]!;
      const velocity =
        this.velocity[i]! + (-STIFFNESS * offset - DAMPING * this.velocity[i]!) * delta;
      this.velocity[i] = velocity;
      this.value[i] = this.value[i]! + velocity * delta;
      energy += Math.abs(velocity) + Math.abs(offset);
    }
    this.draw();
    this.frame = energy / this.value.length > REST ? requestAnimationFrame(this.tick) : 0;
  };

  private draw(): void {
    const context = this.context;
    if (!context) return;
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, this.width, this.height);
    context.globalCompositeOperation = 'lighter';
    const size = this.pitch * 1.7;
    for (let i = 0; i < this.groups.length; i += 1) {
      const lit = Math.min(this.value[i * FIELDS + 2]!, 1);
      if (lit < 0.01) continue;
      const paired = Math.min(Math.max(this.value[i * FIELDS + 3]!, 0), 1);
      const left = this.value[i * FIELDS]! - size / 2;
      const top = this.value[i * FIELDS + 1]! - size / 2;
      context.globalAlpha = lit * (1 - 0.72 * paired);
      context.drawImage(this.sprites[this.groups[i]!], left, top, size, size);
      if (paired > 0.02) {
        context.globalAlpha = lit * paired * 0.5;
        context.drawImage(this.pearl, left, top, size, size);
      }
    }
    context.globalAlpha = 1;
  }
}

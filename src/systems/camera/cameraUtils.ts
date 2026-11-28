// ============================================================================
// Camera Utilities — Interpolation and easing helpers
// ============================================================================

import type { CameraKeyframe } from '@/types/scene';

/**
 * Finds the two keyframes that bracket the given scroll progress.
 * Returns [previous, next, localT] where localT is 0–1 between them.
 */
export function getKeyframePair(
  keyframes: CameraKeyframe[],
  progress: number
): { from: CameraKeyframe; to: CameraKeyframe; t: number } {
  // Clamp progress to [0, 1]
  const p = Math.max(0, Math.min(1, progress));

  // Find the two keyframes that bracket the current progress
  let fromIndex = 0;
  for (let i = 0; i < keyframes.length - 1; i++) {
    if (keyframes[i + 1].scrollProgress > p) {
      fromIndex = i;
      break;
    }
    if (i === keyframes.length - 2) {
      fromIndex = i;
    }
  }

  const from = keyframes[fromIndex];
  const to = keyframes[Math.min(fromIndex + 1, keyframes.length - 1)];

  // Calculate local interpolation factor
  const range = to.scrollProgress - from.scrollProgress;
  const t = range > 0 ? (p - from.scrollProgress) / range : 0;

  return { from, to, t: Math.max(0, Math.min(1, t)) };
}

/**
 * Smooth interpolation with controllable factor.
 * Used for lerping camera position/target each frame.
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Interpolates a 3-component vector.
 */
export function lerpVec3(
  out: [number, number, number],
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  out[0] = lerp(a[0], b[0], t);
  out[1] = lerp(a[1], b[1], t);
  out[2] = lerp(a[2], b[2], t);
  return out;
}

/**
 * Attempt a smooth-step easing (cubic Hermite).
 */
export function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

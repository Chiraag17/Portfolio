// ============================================================================
// Custom Easing Curves — The Observatory
// ============================================================================

/**
 * Easing functions for use in both GSAP and manual interpolation.
 * These are designed for cinematic, architectural feel — 
 * never bouncy, never elastic.
 */

/** Smooth start and end (cubic) */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Slow start, fast end */
export function easeInQuart(t: number): number {
  return t * t * t * t;
}

/** Fast start, slow end */
export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

/** Very smooth — good for camera movements */
export function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

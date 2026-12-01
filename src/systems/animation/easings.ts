// ============================================================================
// Custom Easing Curves — The Observatory
// ============================================================================

/**
 * Easing functions for deterministic camera interpolation and animations.
 * Designed for a cinematic, architectural feel — never bouncy or elastic.
 */

export type EasingFunction = (t: number) => number;

/** Linear interpolation */
export function linear(t: number): number {
  return t;
}

/** Quadratic ease-in (GSAP power1.in) */
export function easeInQuad(t: number): number {
  return t * t;
}

/** Quadratic ease-out (GSAP power1.out) */
export function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

/** Quadratic ease-in-out (GSAP power1.inOut) */
export function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/** Cubic ease-in (GSAP power2.in) */
export function easeInCubic(t: number): number {
  return t * t * t;
}

/** Cubic ease-out (GSAP power2.out) */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Smooth start and end — cubic (GSAP power2.inOut) */
export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Slow start, fast end — quartic (GSAP power3.in) */
export function easeInQuart(t: number): number {
  return t * t * t * t;
}

/** Fast start, slow end — quartic (GSAP power3.out) */
export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

/** Quartic ease-in-out (GSAP power3.inOut) */
export function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/** Very smooth — quintic (GSAP power4.inOut) */
export function easeInOutQuint(t: number): number {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

/** Gentle sinusoidal in-out (GSAP sine.inOut) */
export function easeInOutSine(t: number): number {
  return (1 - Math.cos(Math.PI * t)) / 2;
}

/**
 * Lookup map connecting GSAP-style easing strings in cameraKeyframes.ts
 * to pure, zero-allocation easing functions usable directly in useFrame.
 */
const EASING_MAP: Record<string, EasingFunction> = {
  none: linear,
  linear,
  'power1.in': easeInQuad,
  'power1.out': easeOutQuad,
  'power1.inOut': easeInOutQuad,
  'power2.in': easeInCubic,
  'power2.out': easeOutCubic,
  'power2.inOut': easeInOutCubic,
  'power3.in': easeInQuart,
  'power3.out': easeOutQuart,
  'power3.inOut': easeInOutQuart,
  'power4.inOut': easeInOutQuint,
  'sine.inOut': easeInOutSine,
};

/**
 * Resolves a keyframe easing identifier to its easing function.
 * Defaults to cubic ease-in-out if undefined or unrecognized.
 */
export function resolveEasing(easingName?: string): EasingFunction {
  if (!easingName) return easeInOutCubic;
  return EASING_MAP[easingName] ?? easeInOutCubic;
}

/**
 * Clamps t to [0, 1] and applies the keyframe segment's configured easing curve.
 */
export function applyKeyframeEasing(t: number, easingName?: string): number {
  const clamped = Math.max(0, Math.min(1, t));
  return resolveEasing(easingName)(clamped);
}

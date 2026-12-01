// ============================================================================
// Scroll Bridge — Zero-Re-Render 60fps Scroll Progress Channel
// ============================================================================

/**
 * Lightweight mutable channel decoupling high-frequency scroll progress (60fps)
 * from React/Zustand re-renders.
 *
 * - R3F useFrame loops (CameraRig, Atmosphere) read `getScrollProgress()` directly.
 * - Direct-DOM indicators (ProgressIndicator) subscribe via `subscribeScrollProgress`.
 * - React components only subscribe to discrete Zustand state (`activeSection`,
 *   `introComplete`, `isTransitioning`, `sceneReady`).
 */

type ScrollListener = (progress: number) => void;

let currentProgress = 0;
const listeners = new Set<ScrollListener>();

export function getScrollProgress(): number {
  return currentProgress;
}

export function setScrollBridgeProgress(progress: number): void {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped === currentProgress) return;
  currentProgress = clamped;
  listeners.forEach((listener) => listener(clamped));
}

export function subscribeScrollProgress(listener: ScrollListener): () => void {
  listeners.add(listener);
  // Emit current value immediately so subscribers initialize synchronously
  listener(currentProgress);
  return () => {
    listeners.delete(listener);
  };
}

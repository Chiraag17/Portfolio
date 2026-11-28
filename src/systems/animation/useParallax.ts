// ============================================================================
// useParallax — Pointer-follow parallax offset
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

interface ParallaxState {
  /** Current offset X (in world units) */
  x: number;
  /** Current offset Y (in world units) */
  y: number;
  /** Target offset X */
  targetX: number;
  /** Target offset Y */
  targetY: number;
}

/**
 * Tracks mouse position and provides a smoothly interpolated 
 * parallax offset for the camera.
 * 
 * Returns a ref to a mutable object (read in useFrame, never causes re-renders).
 * 
 * @param strength - Maximum offset in world units (default 0.3)
 * @param smoothing - Interpolation speed (0–1, lower = smoother, default 0.05)
 */
export function useParallax(strength = 0.3, smoothing = 0.05) {
  const stateRef = useRef<ParallaxState>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  const reducedMotion = useStore((s) => s.reducedMotion);
  const deviceTier = useStore((s) => s.deviceTier);

  useEffect(() => {
    // Disable parallax for reduced motion or low-tier devices
    if (reducedMotion || deviceTier === 'low') return;

    function handleMouseMove(e: MouseEvent) {
      // Normalize mouse position to [-1, 1]
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1; // Invert Y

      stateRef.current.targetX = nx * strength;
      stateRef.current.targetY = ny * strength;
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [strength, reducedMotion, deviceTier]);

  return { stateRef, smoothing };
}

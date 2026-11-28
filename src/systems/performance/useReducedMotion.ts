// ============================================================================
// useReducedMotion — Respects prefers-reduced-motion
// ============================================================================

'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

/**
 * Listens to the prefers-reduced-motion media query and updates the store.
 * All animation systems should check this flag before running animations.
 */
export function useReducedMotion() {
  const setReducedMotion = useStore((s) => s.setReducedMotion);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Set initial value
    setReducedMotion(mql.matches);

    // Listen for changes
    function handleChange(e: MediaQueryListEvent) {
      setReducedMotion(e.matches);
    }

    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [setReducedMotion]);
}

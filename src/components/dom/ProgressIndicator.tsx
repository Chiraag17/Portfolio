// ============================================================================
// ProgressIndicator — Zero-Re-Render Scroll Progress Track
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { subscribeScrollProgress } from '@/systems/camera/scrollBridge';

/**
 * Thin architectural vertical track on the right edge indicating travel depth.
 *
 * Subscribes only to `introComplete` in React and updates the fill indicator
 * via direct ref transform (`scaleY`) from `scrollBridge` — zero React
 * re-renders during scrolling.
 */
export function ProgressIndicator() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sceneReady || !introComplete) return;

    return subscribeScrollProgress((progress) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${Math.max(0, Math.min(1, progress))})`;
      }
    });
  }, [sceneReady, introComplete]);

  if (!sceneReady || !introComplete) return null;

  return (
    <div
      className="hidden sm:block fixed right-6 top-1/2 -translate-y-1/2 z-40 h-32 w-px bg-[#f5f0eb]/12 pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-top bg-[#d8c4a6]/70 will-change-transform"
        style={{ transform: 'scaleY(0)' }}
      />
    </div>
  );
}

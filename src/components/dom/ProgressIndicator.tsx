// ============================================================================
// ProgressIndicator — Subtle scroll progress bar
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';

/**
 * A thin vertical line on the right side that fills as the user scrolls.
 * Invisible during the intro, then fades in.
 */
export function ProgressIndicator() {
  const scrollProgress = useStore((s) => s.scrollProgress);

  // Hide during intro
  if (scrollProgress < 0.12) return null;

  return (
    <div
      className="fixed right-4 top-1/2 -translate-y-1/2 z-50 h-32 w-px bg-[#f5f0eb]/10"
      aria-hidden="true"
    >
      <div
        className="w-full bg-[#f5f0eb]/60 transition-[height] duration-300 ease-out"
        style={{ height: `${scrollProgress * 100}%` }}
      />
    </div>
  );
}

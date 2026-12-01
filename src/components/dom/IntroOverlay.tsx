// ============================================================================
// IntroOverlay — Minimal Editorial Threshold Controls for Cinematic Opening
// ============================================================================

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';

/**
 * Restrained architectural entrance overlay shown at the aperture threshold
 * before `introComplete` becomes true.
 *
 * - "ENTER OBSERVATORY": plays/continues the smooth camera passage through
 *   the central collimator aperture into the main Observatory hall.
 * - "Skip": smoothly and briskly transitions directly to the Observatory
 *   section and unlocks full navigation.
 *
 * Positioned in the lower editorial band so the central collimator aperture
 * remains completely unobstructed.
 */
export function IntroOverlay() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const isTransitioning = useStore((s) => s.isTransitioning);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const { enterObservatory, skipIntro } = useCameraTransition();

  const isVisible = sceneReady && !introComplete && !reducedMotion;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center bg-gradient-to-t from-[#07080a]/95 via-[#07080a]/75 to-transparent px-6 pt-12 pb-10 sm:pb-12 pointer-events-none"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Quiet spatial context */}
          <p className="mb-4 text-center font-mono text-[10px] tracking-[0.32em] uppercase text-[#d8c4a6]/85 select-none">
            01 · Aperture Threshold
          </p>

          {/* Editorial entrance actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 pointer-events-auto">
            <button
              type="button"
              onClick={enterObservatory}
              disabled={isTransitioning}
              className="group relative min-h-[44px] px-7 py-3 border border-[#d8c4a6]/50 bg-[#07080a]/85 text-[11px] font-light tracking-[0.28em] uppercase text-[#ece7e1] whitespace-nowrap transition-colors duration-200 hover:border-[#d8c4a6]/95 hover:bg-[#d8c4a6]/12 focus-visible:outline-1 focus-visible:outline-[#d8c4a6] focus-visible:outline-offset-4 disabled:opacity-50 disabled:cursor-default cursor-pointer"
            >
              {isTransitioning ? 'Entering Observatory' : 'Enter Observatory'}
            </button>

            <button
              type="button"
              onClick={skipIntro}
              className="min-h-[44px] px-4 py-2 text-[10px] font-light tracking-[0.26em] uppercase text-[#ece7e1]/70 whitespace-nowrap transition-colors duration-200 hover:text-[#d8c4a6] focus-visible:outline-1 focus-visible:outline-[#d8c4a6] focus-visible:outline-offset-4 cursor-pointer"
            >
              Skip
            </button>
          </div>

          {/* Subtle scroll hint */}
          <p className="mt-4 text-[10px] font-light tracking-[0.22em] uppercase text-[#ece7e1]/50 select-none">
            Or scroll to pass through
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

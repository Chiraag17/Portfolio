// ============================================================================
// Loader — Initial loading screen driven by real WebGL/Scene readiness
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Full-screen loading overlay shown while the 3D Observatory initializes.
 * Reflects genuine WebGL context creation, shader compilation, and first-frame
 * readiness rather than a simulated timer.
 */
export function Loader() {
  const sceneReady = useStore((s) => s.sceneReady);
  const loadingProgress = useStore((s) => s.loadingProgress);
  const reducedMotion = useStore((s) => s.reducedMotion);

  const statusText =
    loadingProgress >= 1
      ? 'Ready'
      : loadingProgress >= 0.65
        ? 'Calibrating Viewport'
        : 'Preparing Observatory';

  return (
    <AnimatePresence>
      {!sceneReady && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.2 : 0.9,
            ease: 'easeInOut',
          }}
          role="status"
          aria-live="polite"
          aria-label="Loading The Observatory"
        >
          {/* Observatory label */}
          <p className="text-[9px] font-mono tracking-[0.5em] uppercase text-[#f5f0eb]/30">
            The Observatory
          </p>

          {/* Honest readiness status */}
          <p className="mt-3 text-[11px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/55">
            {statusText}
          </p>

          {/* Hairline progress track (compositor scaleX transform) */}
          <div className="mt-6 h-px w-36 overflow-hidden bg-[#f5f0eb]/12">
            <div
              className="h-full w-full origin-left bg-[#d8c4a6]/70 transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${Math.max(0.05, Math.min(1, loadingProgress))})` }}
            />
          </div>

          {/* Numeric readiness readout */}
          <p className="mt-3 font-mono text-[10px] tabular-nums tracking-widest text-[#f5f0eb]/30">
            {Math.round(loadingProgress * 100)}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

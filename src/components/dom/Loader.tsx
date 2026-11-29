// ============================================================================
// Loader — Initial loading screen
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Full-screen loading overlay shown while the 3D scene initializes.
 * Fades out once the scene is ready.
 *
 * Design: minimal, dark, observatory-themed.
 */
export function Loader() {
  const sceneReady = useStore((s) => s.sceneReady);
  const loadingProgress = useStore((s) => s.loadingProgress);

  return (
    <AnimatePresence>
      {!sceneReady && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          {/* Observatory label */}
          <motion.p
            className="text-[9px] font-mono tracking-[0.5em] uppercase text-[#f5f0eb]/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Observatory
          </motion.p>

          {/* Status text */}
          <motion.p
            className="mt-3 text-[11px] font-light tracking-[0.3em] uppercase text-[#f5f0eb]/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Initializing
          </motion.p>

          {/* Progress bar */}
          <div className="mt-6 h-px w-32 bg-[#f5f0eb]/10">
            <motion.div
              className="h-full bg-[#f5f0eb]/50"
              style={{ width: `${loadingProgress * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Percentage */}
          <motion.p
            className="mt-3 font-mono text-[10px] tracking-widest text-[#f5f0eb]/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.round(loadingProgress * 100)}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============================================================================
// SectionOverlay — Minimal Architectural Spatial Orientation Frame
// ============================================================================

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { SECTIONS } from '@/data/sections';

/**
 * Establishes the spatial identity and purpose of each camera stop after the
 * intro completes (01 INTRO → 06 EXPLORE).
 *
 * - Subscribes only to discrete state (`activeSection`, `introComplete`, `sceneReady`),
 *   causing zero re-renders during continuous scrolling.
 * - Deliberately minimal in Phase 2: establishes the overlay architecture and
 *   spatial orientation without crowding the 3D Observatory or adding Phase 3
 *   case-study content prematurely.
 */
export function SectionOverlay() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);

  if (
    !sceneReady ||
    !introComplete ||
    activeSection === 'build' ||
    activeSection === 'think' ||
    activeSection === 'secure' ||
    activeSection === 'explore'
  ) {
    return null;
  }

  const section = SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[1];

  return (
    <div
      className="fixed inset-x-0 bottom-16 md:bottom-12 z-30 flex justify-center px-5 pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={section.id}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg border border-[#ece7e1]/15 bg-[#090a0e]/80 px-6 py-4 text-center select-none"
        >
          {/* Editorial stop index */}
          <div className="flex items-center justify-center gap-2.5 font-mono text-[10px] tabular-nums tracking-[0.3em] uppercase text-[#d8c4a6]/90">
            <span>{section.index}</span>
            <span aria-hidden="true" className="text-[#ece7e1]/35">
              /
            </span>
            <span>{section.label}</span>
          </div>

          {/* Spatial stop title */}
          <h2 className="mt-1.5 text-sm sm:text-base font-light tracking-[0.2em] uppercase text-[#ece7e1]">
            {section.title}
          </h2>

          {/* Concise purpose orientation */}
          <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/78 text-balance">
            {section.subtitle}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

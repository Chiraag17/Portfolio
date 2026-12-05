// ============================================================================
// ThinkExperience — Orchestrates 04 / THINK Systems & Architecture Layer
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { getThinkLensById } from '@/data/think';
import { ThinkOverview } from './ThinkOverview';
import { ThinkInspectionShell } from './ThinkInspectionShell';

/**
 * Coordinates 04 / THINK — Systems & Architecture:
 * - Active only once intro completes and `activeSection === 'think'`
 * - Switches between the 5-lens architectural ledger overview and focused
 *   analytical inspection
 * - Supports Escape key to return to the THINK overview
 */
export function ThinkExperience() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const selectedThinkLensId = useStore((s) => s.selectedThinkLensId);
  const setSelectedThinkLensId = useStore((s) => s.setSelectedThinkLensId);

  const isThinkActive = sceneReady && introComplete && activeSection === 'think';
  const activeLens = getThinkLensById(selectedThinkLensId);

  useEffect(() => {
    if (!isThinkActive || !selectedThinkLensId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedThinkLensId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isThinkActive, selectedThinkLensId, setSelectedThinkLensId]);

  if (!isThinkActive) return null;

  return (
    <AnimatePresence mode="wait">
      {activeLens ? (
        <ThinkInspectionShell
          key="think-inspection"
          lens={activeLens}
          onSelectLens={(id) => setSelectedThinkLensId(id)}
          onClose={() => setSelectedThinkLensId(null)}
          reducedMotion={reducedMotion}
        />
      ) : (
        <ThinkOverview
          key="think-overview"
          onSelectLens={(id) => setSelectedThinkLensId(id)}
          reducedMotion={reducedMotion}
        />
      )}
    </AnimatePresence>
  );
}

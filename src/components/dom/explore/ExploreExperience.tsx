// ============================================================================
// ExploreExperience — Orchestrates 06 / EXPLORE Curiosity & Research Layer
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { getExploreLensById } from '@/data/explore';
import { ExploreOverview } from './ExploreOverview';
import { ExploreInspectionShell } from './ExploreInspectionShell';

/**
 * Coordinates 06 / EXPLORE — Curiosity & Engineering Direction:
 * - Active only once intro completes and `activeSection === 'explore'`
 * - Switches cleanly between the open research deck overview and cyclical
 *   inquiry chamber
 * - Supports Escape key to return cleanly to the EXPLORE overview
 */
export function ExploreExperience() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const selectedExploreLensId = useStore((s) => s.selectedExploreLensId);
  const setSelectedExploreLensId = useStore((s) => s.setSelectedExploreLensId);

  const isExploreActive = sceneReady && introComplete && activeSection === 'explore';
  const activeLens = getExploreLensById(selectedExploreLensId);

  useEffect(() => {
    if (!isExploreActive || !selectedExploreLensId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedExploreLensId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExploreActive, selectedExploreLensId, setSelectedExploreLensId]);

  if (!isExploreActive) return null;

  return (
    <AnimatePresence mode="wait">
      {activeLens ? (
        <ExploreInspectionShell
          key="explore-inspection"
          lens={activeLens}
          onSelectLens={(id) => setSelectedExploreLensId(id)}
          onClose={() => setSelectedExploreLensId(null)}
          reducedMotion={reducedMotion}
        />
      ) : (
        <ExploreOverview
          key="explore-overview"
          onSelectLens={(id) => setSelectedExploreLensId(id)}
          reducedMotion={reducedMotion}
        />
      )}
    </AnimatePresence>
  );
}

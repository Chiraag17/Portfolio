// ============================================================================
// SecureExperience — Orchestrates 05 / SECURE Resilience & Depth Layer
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { getSecureLensById } from '@/data/secure';
import { SecureOverview } from './SecureOverview';
import { SecureInspectionShell } from './SecureInspectionShell';

/**
 * Coordinates 05 / SECURE — Resilience & Depth:
 * - Active only once intro completes and `activeSection === 'secure'`
 * - Switches between the 5-stage defensive perimeter overview and focused
 *   inspection chamber
 * - Supports Escape key to return cleanly to the SECURE overview
 */
export function SecureExperience() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const selectedSecureLensId = useStore((s) => s.selectedSecureLensId);
  const setSelectedSecureLensId = useStore((s) => s.setSelectedSecureLensId);

  const isSecureActive = sceneReady && introComplete && activeSection === 'secure';
  const activeLens = getSecureLensById(selectedSecureLensId);

  useEffect(() => {
    if (!isSecureActive || !selectedSecureLensId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSecureLensId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSecureActive, selectedSecureLensId, setSelectedSecureLensId]);

  if (!isSecureActive) return null;

  return (
    <AnimatePresence mode="wait">
      {activeLens ? (
        <SecureInspectionShell
          key="secure-inspection"
          lens={activeLens}
          onSelectLens={(id) => setSelectedSecureLensId(id)}
          onClose={() => setSelectedSecureLensId(null)}
          reducedMotion={reducedMotion}
        />
      ) : (
        <SecureOverview
          key="secure-overview"
          onSelectLens={(id) => setSelectedSecureLensId(id)}
          reducedMotion={reducedMotion}
        />
      )}
    </AnimatePresence>
  );
}

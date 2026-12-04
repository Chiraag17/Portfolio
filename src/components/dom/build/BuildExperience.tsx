// ============================================================================
// BuildExperience — Orchestrates 03 / BUILD Discovery & Project Inspections
// ============================================================================

'use client';

import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { getProjectById } from '@/data/projects';
import { BuildDiscovery } from './BuildDiscovery';
import { ProjectInspectionShell } from './ProjectInspectionShell';

/**
 * Coordinates the 03 / BUILD — Engineering Systems experience:
 * - Renders only after intro completes and while the visitor is in `build`
 * - Switches seamlessly between asymmetric station discovery and deep
 *   project engineering inspection
 * - Supports Escape key to return cleanly to BUILD discovery
 */
export function BuildExperience() {
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const selectedProjectId = useStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useStore((s) => s.setSelectedProjectId);

  const isBuildActive = sceneReady && introComplete && activeSection === 'build';
  const activeProject = getProjectById(selectedProjectId);

  // Close open inspection with Escape
  useEffect(() => {
    if (!isBuildActive || !selectedProjectId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBuildActive, selectedProjectId, setSelectedProjectId]);

  if (!isBuildActive) return null;

  return (
    <AnimatePresence mode="wait">
      {activeProject ? (
        <ProjectInspectionShell
          key={activeProject.id}
          project={activeProject}
          onClose={() => setSelectedProjectId(null)}
          reducedMotion={reducedMotion}
        />
      ) : (
        <BuildDiscovery
          key="build-discovery"
          onSelectProject={(id) => setSelectedProjectId(id)}
          reducedMotion={reducedMotion}
        />
      )}
    </AnimatePresence>
  );
}

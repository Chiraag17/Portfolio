// ============================================================================
// QualityProvider — Wraps Canvas with tier-appropriate settings
// ============================================================================

'use client';

import { createContext, useContext, useMemo } from 'react';
import { useStore } from '@/store/useStore';
import { QUALITY_PRESETS, type QualitySettings } from '@/types/scene';

const QualityContext = createContext<QualitySettings>(QUALITY_PRESETS.medium);

/**
 * Provides quality settings based on the detected device tier.
 * Children (especially Canvas components) can read these to adjust rendering.
 */
export function QualityProvider({ children }: { children: React.ReactNode }) {
  const deviceTier = useStore((s) => s.deviceTier);

  const settings = useMemo(() => QUALITY_PRESETS[deviceTier], [deviceTier]);

  return (
    <QualityContext.Provider value={settings}>
      {children}
    </QualityContext.Provider>
  );
}

/**
 * Hook to read current quality settings from the nearest QualityProvider.
 */
export function useQuality(): QualitySettings {
  return useContext(QualityContext);
}

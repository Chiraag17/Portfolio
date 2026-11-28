// ============================================================================
// useDeviceTier — GPU capability detection
// ============================================================================

'use client';

import { useEffect } from 'react';
import { getGPUTier } from 'detect-gpu';
import { useStore } from '@/store/useStore';
import type { DeviceTier } from '@/types/scene';

/**
 * Detects the GPU capability at mount and sets the device tier in the store.
 * Uses detect-gpu to benchmark WebGL performance.
 */
export function useDeviceTier() {
  const setDeviceTier = useStore((s) => s.setDeviceTier);

  useEffect(() => {
    let cancelled = false;

    async function detect() {
      try {
        const gpuTier = await getGPUTier();
        if (cancelled) return;

        // detect-gpu returns tier 0–3
        // 0 = no WebGL / very low
        // 1 = low
        // 2 = medium
        // 3 = high
        let tier: DeviceTier;
        if (gpuTier.tier >= 3) {
          tier = 'high';
        } else if (gpuTier.tier >= 2) {
          tier = 'medium';
        } else {
          tier = 'low';
        }

        setDeviceTier(tier);
      } catch {
        // If detection fails, default to medium (safe fallback)
        if (!cancelled) {
          setDeviceTier('medium');
        }
      }
    }

    detect();
    return () => { cancelled = true; };
  }, [setDeviceTier]);
}

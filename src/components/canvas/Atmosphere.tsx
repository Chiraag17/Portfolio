// ============================================================================
// Atmosphere — Architectural Fog & Atmospheric Depth
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getScrollProgress } from '@/systems/camera/scrollBridge';
import { PALETTE } from '@/lib/three/materials';

/**
 * Atmospheric depth for the vast interior observatory hall:
 * - Exponential fog creating distance separation and monumental scale
 * - Deep architectural obsidian-slate background matching PALETTE.background
 *
 * Calibrated so foreground, midground pavilions, and distant horizon walls
 * remain distinct without extinguishing architectural geometry.
 */
export function Atmosphere() {
  const fogRef = useRef<THREE.FogExp2>(null);

  useFrame(() => {
    const progress = getScrollProgress();

    if (fogRef.current) {
      if (progress < 0.18) {
        // Subtle entrance atmosphere framing the primary collimator instrument
        const introT = progress / 0.18;
        fogRef.current.density = 0.0095 - introT * 0.004;
      } else if (progress < 0.68) {
        // Crisp architectural depth down the column corridor & flanking pavilions
        fogRef.current.density = 0.0052;
      } else {
        // Distant horizon haze revealing the bastion, terrace, and rear wall
        fogRef.current.density = 0.0038;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[PALETTE.background]} />
      <fogExp2 attach="fog" args={[PALETTE.background, 0.0095]} ref={fogRef} />
    </>
  );
}

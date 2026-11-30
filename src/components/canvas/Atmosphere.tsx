// ============================================================================
// Atmosphere — Architectural Fog & Atmospheric Depth
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

/**
 * Atmospheric depth for the vast interior observatory hall:
 * - Exponential fog creating distance separation and scale
 * - Deep architectural obsidian/graphite background
 *
 * Density subtly shifts along scroll progress without extinguishing geometry.
 */
export function Atmosphere() {
  const fogRef = useRef<THREE.FogExp2>(null);

  useFrame(() => {
    const progress = useStore.getState().scrollProgress;

    if (fogRef.current) {
      if (progress < 0.18) {
        // Subtle entrance atmosphere framing the primary instrument
        const introT = progress / 0.18;
        fogRef.current.density = 0.011 - introT * 0.004;
      } else if (progress < 0.6) {
        // Crisp architectural depth down the column corridor
        fogRef.current.density = 0.007;
      } else {
        // Distant horizon haze revealing the boundary wall and distant pavilions
        fogRef.current.density = 0.005;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#07080a']} />
      <fogExp2 attach="fog" args={['#07080a', 0.01]} ref={fogRef} />
    </>
  );
}

// ============================================================================
// Atmosphere — Fog and background color
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

/**
 * Sets up atmospheric depth for the Observatory:
 * - Exponential fog creating cinematic scale and distance fading
 * - Deep background color
 *
 * Density subtly shifts along scroll progress without crushing geometry.
 */
export function Atmosphere() {
  const fogRef = useRef<THREE.FogExp2>(null);

  useFrame(() => {
    const progress = useStore.getState().scrollProgress;

    if (fogRef.current) {
      if (progress < 0.18) {
        // Subtle mystery at entrance, clearly revealing aperture
        const introT = progress / 0.18;
        fogRef.current.density = 0.016 - introT * 0.008;
      } else if (progress < 0.6) {
        // Crisp architectural depth throughout the main corridor
        fogRef.current.density = 0.008;
      } else {
        // Distant horizon haze for deep zones
        fogRef.current.density = 0.006;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#08080a']} />
      <fogExp2 attach="fog" args={['#08080a', 0.014]} ref={fogRef} />
    </>
  );
}

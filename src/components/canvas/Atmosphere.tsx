// ============================================================================
// Atmosphere — Fog and background color
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

/**
 * Sets up the atmospheric elements of the Observatory:
 * - Exponential fog (creates depth, hides far geometry)
 * - Background color
 *
 * Fog density adjusts based on scroll progress to create
 * different atmospheres in different zones.
 *
 * NOTE: Lighting is now handled by ObservatoryLighting.
 */
export function Atmosphere() {
  const fogRef = useRef<THREE.FogExp2>(null);

  // Adjust fog density based on scroll progress
  useFrame(() => {
    const progress = useStore.getState().scrollProgress;

    if (fogRef.current) {
      // Intro: denser fog (more mystery)
      // Observatory: medium fog
      // Deep zones: slightly lighter to show distance
      if (progress < 0.18) {
        const introT = progress / 0.18;
        fogRef.current.density = 0.04 - introT * 0.025;
      } else if (progress < 0.5) {
        fogRef.current.density = 0.015;
      } else {
        // Gradually lighten fog in deeper zones
        fogRef.current.density = 0.015 - (progress - 0.5) * 0.006;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fogExp2 attach="fog" args={['#0a0a0a', 0.015]} ref={fogRef} />
    </>
  );
}

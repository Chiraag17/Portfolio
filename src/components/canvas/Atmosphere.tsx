// ============================================================================
// Atmosphere — Fog, lighting, and ambient effects
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

/**
 * Sets up the atmospheric elements of the Observatory:
 * - Exponential fog (creates depth, hides far geometry)
 * - Key directional light (warm, cinematic)
 * - Fill ambient light (cool, subtle)
 * - Accent point lights (warm pools)
 *
 * Fog density adjusts based on scroll progress to create
 * different atmospheres in different zones.
 */
export function Atmosphere() {
  const fogRef = useRef<THREE.FogExp2>(null);

  // Adjust fog density based on scroll progress
  useFrame(() => {
    const progress = useStore.getState().scrollProgress;

    if (fogRef.current) {
      // Intro: denser fog (more mystery)
      // Observatory: medium fog
      if (progress < 0.18) {
        const introT = progress / 0.18;
        fogRef.current.density = 0.04 - introT * 0.025;
      } else {
        fogRef.current.density = 0.015;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fogExp2 attach="fog" args={['#0a0a0a', 0.015]} ref={fogRef} />

      {/* ─── Key Light: warm directional (the "sun") ─── */}
      <directionalLight
        position={[10, 15, 5]}
        intensity={0.6}
        color="#ffeedd"
        castShadow={false}
      />

      {/* ─── Fill Light: cool ambient ─── */}
      <ambientLight intensity={0.15} color="#b0c4de" />

      {/* ─── Accent Lights: warm pools along the camera path ─── */}
      <pointLight
        position={[0, 3, 0]}
        intensity={0.8}
        color="#ffd6a5"
        distance={15}
        decay={2}
      />
      <pointLight
        position={[0, 3, -20]}
        intensity={0.6}
        color="#ffd6a5"
        distance={15}
        decay={2}
      />
      <pointLight
        position={[0, 3, -40]}
        intensity={0.6}
        color="#ffd6a5"
        distance={15}
        decay={2}
      />
      <pointLight
        position={[0, 3, -60]}
        intensity={0.6}
        color="#ffd6a5"
        distance={15}
        decay={2}
      />
    </>
  );
}

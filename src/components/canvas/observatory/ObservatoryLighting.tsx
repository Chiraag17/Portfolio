// ============================================================================
// ObservatoryLighting — Cinematic three-point lighting + zone accents
// ============================================================================

'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useQuality } from '@/systems/performance/QualityProvider';
import { ZONES } from '@/data/zones';
import { PALETTE } from '@/lib/three/materials';

/**
 * Cinematic lighting setup for the Observatory.
 *
 * Key Light:   Warm directional from upper-right — primary illumination
 * Fill Light:  Cool ambient — prevents pure black shadows
 * Rim Light:   Subtle directional from behind — edge separation
 * Zone Accents: Warm point lights at each zone position
 * Central Glow: Point light at the central structure
 *
 * Shadows are enabled only on the key light, resolution per quality tier.
 */
export function ObservatoryLighting() {
  const quality = useQuality();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <>
      {/* ─── Key Light: warm directional (the "sun") ─── */}
      <directionalLight
        ref={keyLightRef}
        position={[15, 20, 10]}
        intensity={0.7}
        color="#ffeedd"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={20}
        shadow-camera-bottom={-5}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.001}
        shadow-normalBias={0.02}
      />

      {/* ─── Fill Light: cool ambient ─── */}
      <ambientLight intensity={0.12} color={PALETTE.coolFill} />

      {/* ─── Rim/Back Light: subtle separation ─── */}
      <directionalLight
        position={[-10, 8, -30]}
        intensity={0.2}
        color="#c8d8e8"
      />

      {/* ─── Central Structure Glow ─── */}
      <pointLight
        position={[0, 4, -2]}
        intensity={1.2}
        color={PALETTE.accent}
        distance={20}
        decay={2}
      />

      {/* ─── Zone Accent Lights ─── */}
      {ZONES.map((zone) => (
        <pointLight
          key={zone.id}
          position={[zone.position[0], 4, zone.position[2]]}
          intensity={0.5}
          color={PALETTE.accent}
          distance={18}
          decay={2}
        />
      ))}

      {/* ─── Corridor Path Lights (along camera path) ─── */}
      <pointLight position={[0, 2, -15]} intensity={0.3} color="#ffd6a5" distance={12} decay={2} />
      <pointLight position={[0, 2, -35]} intensity={0.3} color="#ffd6a5" distance={12} decay={2} />
      <pointLight position={[0, 2, -55]} intensity={0.3} color="#ffd6a5" distance={12} decay={2} />
    </>
  );
}

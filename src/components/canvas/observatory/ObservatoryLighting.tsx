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
 * Key Light:   Crisp warm directional — main architectural illumination and soft shadows
 * Fill Light:  Balanced ambient fill — ensures geometric readability without pure blacks
 * Rim Light:   High-angle cool rim light — highlights column and structure silhouettes
 * Central Glow: Warm focal point at the central lens/aperture structure
 * Zone Accents: Warm pool lights illuminating each landmark zone
 */
export function ObservatoryLighting() {
  const quality = useQuality();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <>
      {/* ─── Key Light: Warm Architectural Directional ─── */}
      <directionalLight
        ref={keyLightRef}
        position={[25, 30, 20]}
        intensity={2.2}
        color="#fff4e8"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={30}
        shadow-camera-bottom={-10}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
      />

      {/* ─── Fill Light: Ambient architectural fill ─── */}
      <ambientLight intensity={0.5} color={PALETTE.coolFill} />

      {/* ─── Rim / Silhouette Light: Cool back light ─── */}
      <directionalLight
        position={[-20, 25, -50]}
        intensity={1.2}
        color="#a0b8d0"
      />

      {/* ─── High Sky Downlight ─── */}
      <directionalLight
        position={[0, 40, 0]}
        intensity={0.6}
        color="#e0e8f0"
      />

      {/* ─── Central Structure Core Light ─── */}
      <pointLight
        position={[0, 3.5, -2]}
        intensity={3.5}
        color={PALETTE.accent}
        distance={35}
        decay={1.6}
      />

      {/* ─── Zone Accent Lights ─── */}
      {ZONES.map((zone) => (
        <pointLight
          key={zone.id}
          position={[zone.position[0], 5, zone.position[2]]}
          intensity={2.0}
          color={PALETTE.accent}
          distance={30}
          decay={1.7}
        />
      ))}

      {/* ─── Architectural Corridor Waypoint Lights ─── */}
      <pointLight position={[0, 4, -15]} intensity={1.2} color="#ffd6a5" distance={22} decay={1.8} />
      <pointLight position={[0, 4, -35]} intensity={1.2} color="#ffd6a5" distance={22} decay={1.8} />
      <pointLight position={[0, 4, -55]} intensity={1.2} color="#ffd6a5" distance={22} decay={1.8} />
    </>
  );
}

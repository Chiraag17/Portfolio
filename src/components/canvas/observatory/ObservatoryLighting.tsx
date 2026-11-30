// ============================================================================
// ObservatoryLighting — Architectural Cinematography Lighting
// ============================================================================

'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useQuality } from '@/systems/performance/QualityProvider';
import { ZONES } from '@/data/zones';
import { PALETTE } from '@/lib/three/materials';

/**
 * Architectural cinematography lighting:
 * - Key Light: Soft directional light casting realistic architectural shadows
 * - Fill Light: Low-level cool ambient fill maintaining clean silhouette contrast
 * - Rim Light: Grazing back light separating columns and pylons from the rear wall
 * - Instrument Internal Wash: Focused warm ivory illumination inside the aperture barrel
 * - Waypoint Practical Lights: Understated floor-recessed illumination along the runway
 *
 * Strict restraint: No glowing neon or floating radioactive point sources.
 */
export function ObservatoryLighting() {
  const quality = useQuality();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <>
      {/* ─── 1. Key Light: Soft Directional Architectural Illumination ─── */}
      <directionalLight
        ref={keyLightRef}
        position={[22, 28, 16]}
        intensity={1.7}
        color="#fff5ea"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={25}
        shadow-camera-bottom={-8}
        shadow-camera-near={1}
        shadow-camera-far={85}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />

      {/* ─── 2. Ambient Fill: Deep Environmental Facility Ambient ─── */}
      <ambientLight intensity={0.35} color={PALETTE.coolFill} />

      {/* ─── 3. Rim / Silhouette Grazing Light ─── */}
      <directionalLight
        position={[-18, 22, -45]}
        intensity={0.7}
        color="#8294a8"
      />

      {/* ─── 4. High Sky Diffuse Wash ─── */}
      <directionalLight
        position={[0, 35, -15]}
        intensity={0.35}
        color="#a0aab8"
      />

      {/* ─── 5. Instrument Barrel Internal Illumination ─── */}
      {/* Soft warm champagne light recessed inside the aperture collimator */}
      <pointLight
        position={[0, 4.5, -2.5]}
        intensity={1.1}
        color={PALETTE.accent}
        distance={18}
        decay={1.8}
      />

      {/* ─── 6. Zone Architectural Accent Illumination ─── */}
      {ZONES.map((zone) => (
        <pointLight
          key={zone.id}
          position={[zone.position[0], 3.5, zone.position[2]]}
          intensity={0.65}
          color={PALETTE.accent}
          distance={16}
          decay={1.9}
        />
      ))}

      {/* ─── 7. Recessed Floor Waypoint Washes ─── */}
      <pointLight position={[0, 1.2, -18]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
      <pointLight position={[0, 1.2, -42]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
      <pointLight position={[0, 1.2, -66]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
    </>
  );
}

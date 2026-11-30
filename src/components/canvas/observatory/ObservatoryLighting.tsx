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
 * Architectural cinematography lighting with controlled depth layering:
 *
 * Hierarchy:
 *   Foreground — dark but clearly visible silhouettes
 *   Midground  — central architecture fully readable
 *   Background — deep shadow with subtle structural silhouettes
 *
 * Additions for depth:
 *   - Floor-bounce up-lights lifting column undersides and structure underside
 *   - Cool back-light behind central structure separating it from the rear wall
 *   - Warm hemisphere ambient replacing flat ambient for natural upper/lower split
 *   - Perimeter grazing wall-washers creating silhouette separation at the edges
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

      {/* ─── 2. Hemisphere Ambient: Warm Sky / Cool Ground Split ─── */}
      {/* Replaces flat ambientLight for a more natural upper-warm / lower-cool
          transition that lifts the midground architecture without washing out
          the deep floor shadows. */}
      <hemisphereLight
        args={['#b0a898', '#2a2d36', 0.4]}
      />

      {/* ─── 3. Rim / Silhouette Grazing Light ─── */}
      <directionalLight
        position={[-18, 22, -45]}
        intensity={0.7}
        color="#8294a8"
      />

      {/* ─── 4. High Sky Diffuse Wash ─── */}
      <directionalLight
        position={[0, 35, -15]}
        intensity={0.38}
        color="#a0aab8"
      />

      {/* ─── 5. Instrument Barrel Internal Illumination ─── */}
      <pointLight
        position={[0, 4.5, -2.5]}
        intensity={1.1}
        color={PALETTE.accent}
        distance={18}
        decay={1.8}
      />

      {/* ─── 6. Cool Back-Light Behind Central Structure ─── */}
      {/* Creates depth separation between the instrument and the rear wall,
          producing a subtle cool halo that makes the architecture layered. */}
      <pointLight
        position={[0, 6, -10]}
        intensity={0.55}
        color="#7889a0"
        distance={28}
        decay={2.0}
      />

      {/* ─── 7. Floor-Bounce Up-Lights ─── */}
      {/* Simulate indirect light reflecting off the polished floor upward
          onto column undersides and the lower surface of the central structure.
          Warm tint, very low intensity — readable, not dramatic. */}
      <pointLight position={[-10, 0.4, -8]}  intensity={0.25} color="#c8b898" distance={18} decay={2.2} />
      <pointLight position={[10, 0.4, -8]}   intensity={0.25} color="#c8b898" distance={18} decay={2.2} />
      <pointLight position={[0, 0.4, -30]}    intensity={0.2}  color="#c8b898" distance={20} decay={2.2} />

      {/* ─── 8. Perimeter Wall-Wash Grazing Lights ─── */}
      {/* Placed near the flanking colonnade walls, aimed upward to create
          readable silhouettes of the perimeter architecture without brightening
          the central space. */}
      <pointLight position={[-26, 1.0, -20]} intensity={0.18} color="#8898a8" distance={16} decay={2.4} />
      <pointLight position={[26, 1.0, -20]}  intensity={0.18} color="#8898a8" distance={16} decay={2.4} />
      <pointLight position={[-26, 1.0, -55]} intensity={0.15} color="#8898a8" distance={16} decay={2.4} />
      <pointLight position={[26, 1.0, -55]}  intensity={0.15} color="#8898a8" distance={16} decay={2.4} />

      {/* ─── 9. Zone Architectural Accent Illumination ─── */}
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

      {/* ─── 10. Recessed Floor Waypoint Washes ─── */}
      <pointLight position={[0, 1.2, -18]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
      <pointLight position={[0, 1.2, -42]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
      <pointLight position={[0, 1.2, -66]} intensity={0.4} color="#dfcfb8" distance={14} decay={2.0} />
    </>
  );
}

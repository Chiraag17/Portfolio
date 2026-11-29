// ============================================================================
// Floor — Large architectural ground plane
// ============================================================================

'use client';

import { useMemo } from 'react';
import { PALETTE, MATERIALS } from '@/lib/three/materials';

/**
 * Monumental ground plane with concentric architectural rings.
 * Creates depth and grounding for the observatory structure.
 */
export function Floor() {
  // Concentric circle radii expanding outward from the central observatory
  const concentricRings = useMemo(() => [8, 16, 26, 40, 58, 80], []);

  return (
    <group position={[0, -0.5, -35]}>
      {/* ─── Main Ground Plane ─── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[220, 220]} />
        <primitive object={MATERIALS.floor} attach="material" />
      </mesh>

      {/* ─── Concentric Architectural Floor Rings ─── */}
      {concentricRings.map((radius) => (
        <mesh
          key={radius}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.01, 35]} // Centered around origin [0, -0.49, 0]
        >
          <ringGeometry args={[radius - 0.06, radius + 0.06, 64]} />
          <meshBasicMaterial
            color={PALETTE.warmWhite}
            transparent
            opacity={0.07}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* ─── Subtle Spatial Grid ─── */}
      <FloorGrid />
    </group>
  );
}

/**
 * Subtle grid lines on the floor for spatial reference.
 * Very faint — almost invisible until the camera is close.
 */
function FloorGrid() {
  return (
    <gridHelper
      args={[220, 88, PALETTE.slate, PALETTE.graphite]}
      position={[0, 0.005, 0]}
      material-transparent
      material-opacity={0.04}
    />
  );
}

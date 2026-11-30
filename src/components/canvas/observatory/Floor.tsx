// ============================================================================
// Floor — Monumental architectural ground plane
// ============================================================================

'use client';

import { useMemo } from 'react';
import { PALETTE, MATERIALS } from '@/lib/three/materials';

/**
 * Monumental ground plane with concentric architectural rings and fine spatial grid.
 */
export function Floor() {
  const concentricRings = useMemo(() => [8, 16, 28, 44, 64, 88], []);

  return (
    <group position={[0, -0.5, -35]}>
      {/* ─── Main Ground Plane ─── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <primitive object={MATERIALS.floor} attach="material" />
      </mesh>

      {/* ─── Concentric Architectural Floor Rings ─── */}
      {concentricRings.map((radius) => (
        <mesh
          key={radius}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.015, 35]} // Centered around world origin [0, 0, 0]
        >
          <ringGeometry args={[radius - 0.08, radius + 0.08, 96]} />
          <meshBasicMaterial
            color={PALETTE.warmWhite}
            transparent
            opacity={0.18}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* ─── Subtle Spatial Ground Grid ─── */}
      <FloorGrid />
    </group>
  );
}

function FloorGrid() {
  return (
    <gridHelper
      args={[260, 104, PALETTE.lightSlate, PALETTE.slate]}
      position={[0, 0.008, 0]}
      material-transparent
      material-opacity={0.08}
    />
  );
}

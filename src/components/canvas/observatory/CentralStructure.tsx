// ============================================================================
// CentralStructure — Monumental circular/optical form at the origin
// ============================================================================

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MATERIALS, PALETTE } from '@/lib/three/materials';
import { useStore } from '@/store/useStore';

/**
 * The Central Structure is the heart of the Observatory.
 *
 * It's a massive circular/optical architectural form placed at the origin.
 * It suggests a lens, aperture, or discovery device — without being literal.
 *
 * This is where the future cinematic intro will pass through.
 *
 * Construction:
 * - Outer ring: large torus (the "lens housing")
 * - Inner rings: concentric tori of decreasing radii (aperture blades suggestion)
 * - Vertical frame: tall cylindrical columns holding the structure
 * - Base platform: circular stepped platform
 * - Accent glow ring: subtle warm light emission
 */
export function CentralStructure() {
  const groupRef = useRef<THREE.Group>(null);

  // Slow rotation for the inner rings
  useFrame((_, delta) => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !groupRef.current) return;

    const inner = groupRef.current.children.find(
      (c) => c.userData.id === 'inner-rings'
    ) as THREE.Group | undefined;
    if (inner) {
      inner.rotation.z += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, 3.5, -2]}>
      {/* ─── Outer Ring (Lens Housing) ─── */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[5, 0.6, 16, 48]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* ─── Inner Concentric Rings ─── */}
      <group userData={{ id: 'inner-rings' }}>
        <mesh>
          <torusGeometry args={[3.5, 0.25, 12, 36]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
        <mesh>
          <torusGeometry args={[2.2, 0.15, 10, 32]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
        <mesh>
          <torusGeometry args={[1.2, 0.1, 8, 24]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
      </group>

      {/* ─── Accent Glow Ring ─── */}
      <mesh>
        <torusGeometry args={[4.2, 0.08, 8, 48]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* ─── Vertical Support Columns ─── */}
      <SupportColumn position={[-5.2, -3, 0]} height={7} />
      <SupportColumn position={[5.2, -3, 0]} height={7} />
      <SupportColumn position={[0, -3, -5.2]} height={7} />
      <SupportColumn position={[0, -3, 5.2]} height={7} />

      {/* ─── Base Platform ─── */}
      <BasePlatform />
    </group>
  );
}

/**
 * Vertical cylindrical column supporting the central structure.
 */
function SupportColumn({
  position,
  height,
}: {
  position: [number, number, number];
  height: number;
}) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.2, 0.25, height, 8]} />
      <primitive object={MATERIALS.pillar} attach="material" />
    </mesh>
  );
}

/**
 * Stepped circular platform at the base of the central structure.
 */
function BasePlatform() {
  const steps = useMemo(
    () => [
      { radius: 7, height: 0.3, y: -6.5 },
      { radius: 6, height: 0.25, y: -6.2 },
      { radius: 5, height: 0.2, y: -5.95 },
    ],
    []
  );

  return (
    <group>
      {steps.map((step, i) => (
        <mesh key={i} position={[0, step.y, 0]} receiveShadow>
          <cylinderGeometry args={[step.radius, step.radius, step.height, 32]} />
          <primitive
            object={i === 0 ? MATERIALS.darkMatte : MATERIALS.structure}
            attach="material"
          />
        </mesh>
      ))}
    </group>
  );
}

// ============================================================================
// CentralStructure — Monumental circular/optical aperture at origin
// ============================================================================

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MATERIALS, PALETTE } from '@/lib/three/materials';
import { useStore } from '@/store/useStore';

/**
 * The Central Structure is the primary focal point of the Observatory.
 *
 * It is a monumental circular/optical aperture structure.
 *
 * Construction:
 * - Outer lens housing: massive dark steel torus
 * - Concentric aperture rings: rotating mechanical precision rings
 * - Warm tungsten accent ring: visible focal illumination
 * - 4 vertical support pylons
 * - Multi-tiered stepped circular base platform
 */
export function CentralStructure() {
  const groupRef = useRef<THREE.Group>(null);

  // Smooth rotation for the inner optical rings
  useFrame((_, delta) => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !groupRef.current) return;

    const inner = groupRef.current.children.find(
      (c) => c.userData.id === 'inner-rings'
    ) as THREE.Group | undefined;
    if (inner) {
      inner.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 4.5, -2]}>
      {/* ─── Outer Lens Housing ─── */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[6, 0.7, 24, 64]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* ─── Secondary Chamfered Frame ─── */}
      <mesh>
        <torusGeometry args={[5.2, 0.25, 16, 48]} />
        <primitive object={MATERIALS.structureInner} attach="material" />
      </mesh>

      {/* ─── Rotating Optical Aperture Rings ─── */}
      <group userData={{ id: 'inner-rings' }}>
        <mesh>
          <torusGeometry args={[4.2, 0.2, 16, 48]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
        <mesh>
          <torusGeometry args={[2.8, 0.16, 12, 36]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
        <mesh>
          <torusGeometry args={[1.5, 0.12, 10, 32]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
      </group>

      {/* ─── Warm Tungsten Luminescent Ring ─── */}
      <mesh>
        <torusGeometry args={[4.8, 0.09, 12, 64]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* ─── Vertical Support Pylons ─── */}
      <SupportColumn position={[-6.2, -4, 0]} height={9} />
      <SupportColumn position={[6.2, -4, 0]} height={9} />
      <SupportColumn position={[0, -4, -6.2]} height={9} />
      <SupportColumn position={[0, -4, 6.2]} height={9} />

      {/* ─── Stepped Circular Base ─── */}
      <BasePlatform />
    </group>
  );
}

function SupportColumn({
  position,
  height,
}: {
  position: [number, number, number];
  height: number;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[0.3, 0.45, height, 16]} />
      <primitive object={MATERIALS.pillar} attach="material" />
    </mesh>
  );
}

function BasePlatform() {
  const steps = useMemo(
    () => [
      { radius: 9, height: 0.4, y: -8.8 },
      { radius: 7.5, height: 0.35, y: -8.4 },
      { radius: 6.2, height: 0.3, y: -8.05 },
    ],
    []
  );

  return (
    <group>
      {steps.map((step, i) => (
        <mesh key={i} position={[0, step.y, 0]} receiveShadow>
          <cylinderGeometry args={[step.radius, step.radius + 0.2, step.height, 48]} />
          <primitive
            object={i === 0 ? MATERIALS.darkMatte : MATERIALS.structure}
            attach="material"
          />
        </mesh>
      ))}
    </group>
  );
}

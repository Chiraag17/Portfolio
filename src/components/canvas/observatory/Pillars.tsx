// ============================================================================
// Pillars & Portal Frames — Architectural framing for the Observatory
// ============================================================================

'use client';

import { useRef, useMemo, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { MATERIALS } from '@/lib/three/materials';

interface PillarConfig {
  position: [number, number, number];
  height: number;
  radius: number;
}

/**
 * Monumental columns arranged in two rows flanking the main camera path.
 * Uses InstancedMesh for high performance.
 */
export function Pillars() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const pillars = useMemo<PillarConfig[]>(() => {
    const configs: PillarConfig[] = [];
    const spacing = 14;
    const count = 7;
    const offsetX = 11;

    for (let i = 0; i < count; i++) {
      const z = -8 - i * spacing;
      const height = 10 + Math.sin(i * 0.8) * 2.5;
      const radius = 0.4 + Math.sin(i * 1.2) * 0.08;

      // Left row
      configs.push({
        position: [-offsetX, height / 2 - 0.5, z],
        height,
        radius,
      });
      // Right row
      configs.push({
        position: [offsetX, height / 2 - 0.5, z],
        height,
        radius,
      });
    }

    return configs;
  }, []);

  // Set up instance matrices after mounting
  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    pillars.forEach((p, i) => {
      dummy.position.set(...p.position);
      dummy.scale.set(p.radius, p.height, p.radius);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [pillars]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, pillars.length]}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[1, 1.1, 1, 16]} />
      <primitive object={MATERIALS.pillar} attach="material" />
    </instancedMesh>
  );
}

/**
 * Architectural portal frames — open gateway portals the camera views through.
 * Built with distinct left post, right post, and overhead lintel (NOT a solid block).
 */
export function ArchFrames() {
  const frames = useMemo(() => {
    return [
      { position: [0, 0, -20] as [number, number, number], span: 16, height: 11, thickness: 0.6 },
      { position: [0, 0, -48] as [number, number, number], span: 18, height: 12, thickness: 0.7 },
      { position: [0, 0, -75] as [number, number, number], span: 20, height: 13, thickness: 0.8 },
    ];
  }, []);

  return (
    <group>
      {frames.map((f, i) => {
        const halfSpan = f.span / 2;
        const postHeight = f.height;
        const postY = postHeight / 2 - 0.5;

        return (
          <group key={i} position={f.position}>
            {/* Left Post */}
            <mesh position={[-halfSpan, postY, 0]} castShadow receiveShadow>
              <boxGeometry args={[f.thickness, postHeight, f.thickness * 1.5]} />
              <primitive object={MATERIALS.structure} attach="material" />
            </mesh>

            {/* Right Post */}
            <mesh position={[halfSpan, postY, 0]} castShadow receiveShadow>
              <boxGeometry args={[f.thickness, postHeight, f.thickness * 1.5]} />
              <primitive object={MATERIALS.structure} attach="material" />
            </mesh>

            {/* Overhead Crossbeam / Lintel */}
            <mesh position={[0, f.height - 0.5, 0]} castShadow receiveShadow>
              <boxGeometry args={[f.span + f.thickness, f.thickness * 1.2, f.thickness * 1.5]} />
              <primitive object={MATERIALS.structure} attach="material" />
            </mesh>

            {/* Subtle accent trim along underside of lintel */}
            <mesh position={[0, f.height - 0.5 - f.thickness * 0.6, 0]}>
              <boxGeometry args={[f.span - 1, 0.04, f.thickness]} />
              <primitive object={MATERIALS.instrumentTrim} attach="material" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

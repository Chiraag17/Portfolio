// ============================================================================
// Pillars — Instanced monumental columns framing the observatory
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
 * Uses InstancedMesh for performance (single draw call).
 *
 * The pillars create a sense of scale and architectural framing —
 * they define the "corridor" the visitor moves through.
 */
export function Pillars() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const pillars = useMemo<PillarConfig[]>(() => {
    const configs: PillarConfig[] = [];
    const spacing = 12;
    const count = 8;
    const offsetX = 10;

    for (let i = 0; i < count; i++) {
      const z = -5 - i * spacing;
      const height = 8 + Math.sin(i * 0.7) * 3;
      const radius = 0.35 + Math.sin(i * 1.3) * 0.1;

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
      <cylinderGeometry args={[1, 1, 1, 12]} />
      <primitive object={MATERIALS.pillar} attach="material" />
    </instancedMesh>
  );
}

/**
 * Additional architectural frames — large rectangular structures
 * placed intermittently along the path for visual rhythm.
 */
export function ArchFrames() {
  const frames = useMemo(() => {
    return [
      { position: [0, 5, -20] as [number, number, number], width: 14, height: 10, depth: 0.4 },
      { position: [0, 4, -45] as [number, number, number], width: 16, height: 8, depth: 0.3 },
      { position: [0, 6, -70] as [number, number, number], width: 12, height: 12, depth: 0.5 },
    ];
  }, []);

  return (
    <group>
      {frames.map((f, i) => (
        <group key={i} position={f.position}>
          {/* Outer frame */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[f.width, f.height, f.depth]} />
            <primitive object={MATERIALS.structure} attach="material" />
          </mesh>
          {/* Inner cutout (slightly darker, recessed) */}
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[f.width - 1.5, f.height - 1.5, f.depth + 0.1]} />
            <meshStandardMaterial color="#0d0d0d" roughness={0.95} metalness={0.02} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

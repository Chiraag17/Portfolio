// ============================================================================
// ZoneMarkers — Four distinct architectural landmarks
// ============================================================================

'use client';

import { useRef, useMemo, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ZONES } from '@/data/zones';
import { MATERIALS, PALETTE } from '@/lib/three/materials';
import { useStore } from '@/store/useStore';

/**
 * Four architectural landmarks visible in the distance.
 * Each has a distinct visual personality while sharing the same material palette.
 *
 * BUILD   → Modular stacked cubes (systematic, engineered)
 * THINK   → Smooth, flowing curved forms (organic, intelligent)
 * SECURE  → Interlocking geometric lattice (layered defense)
 * EXPLORE → Asymmetric experimental shapes (curiosity, discovery)
 */
export function ZoneMarkers() {
  return (
    <group>
      {ZONES.map((zone) => (
        <ZoneMarker key={zone.id} zone={zone} />
      ))}
    </group>
  );
}

function ZoneMarker({ zone }: { zone: (typeof ZONES)[number] }) {
  switch (zone.personality) {
    case 'modular':
      return <BuildMarker position={zone.position} />;
    case 'flowing':
      return <ThinkMarker position={zone.position} />;
    case 'networked':
      return <SecureMarker position={zone.position} />;
    case 'experimental':
      return <ExploreMarker position={zone.position} />;
  }
}

// ─── BUILD: Modular stacked geometry ───

function BuildMarker({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  const blocks = useMemo(() => {
    const configs = [];
    // Stacked, offset cubes — like a building under construction
    const sizes: [number, number, number][] = [
      [3, 1.5, 3],
      [2.5, 1.2, 2.5],
      [2, 1, 2],
      [1.5, 0.8, 1.5],
      [1, 0.6, 1],
    ];
    let y = 0;
    for (let i = 0; i < sizes.length; i++) {
      const [, h] = sizes[i];
      const offsetX = (i % 2 === 0 ? 1 : -1) * i * 0.15;
      const offsetZ = (i % 2 === 1 ? 1 : -1) * i * 0.1;
      configs.push({
        position: [offsetX, y + h / 2, offsetZ] as [number, number, number],
        size: sizes[i],
      });
      y += h + 0.1;
    }
    return configs;
  }, []);

  return (
    <group ref={groupRef} position={position}>
      {blocks.map((block, i) => (
        <mesh
          key={i}
          position={block.position}
          castShadow
          receiveShadow
        >
          <boxGeometry args={block.size} />
          <primitive
            object={i === blocks.length - 1 ? MATERIALS.lightMatte : MATERIALS.structure}
            attach="material"
          />
        </mesh>
      ))}
      {/* Accent edge line on top block */}
      <mesh position={[0, 5.4, 0]}>
        <boxGeometry args={[1.2, 0.04, 1.2]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

// ─── THINK: Flowing curved forms ───

function ThinkMarker({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.015;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Primary sphere — smooth, contemplative */}
      <mesh position={[0, 3, 0]} castShadow>
        <sphereGeometry args={[2, 32, 32]} />
        <primitive object={MATERIALS.structureInner} attach="material" />
      </mesh>

      {/* Orbiting ring */}
      <mesh position={[0, 3, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[3, 0.08, 8, 48]} />
        <primitive object={MATERIALS.lightMatte} attach="material" />
      </mesh>

      {/* Second ring, different axis */}
      <mesh position={[0, 3, 0]} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[3.4, 0.06, 8, 48]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={0.25}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Base pedestal */}
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.8, 0.6, 24]} />
        <primitive object={MATERIALS.darkMatte} attach="material" />
      </mesh>
    </group>
  );
}

// ─── SECURE: Interlocking geometric lattice ───

function SecureMarker({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 24;

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    let idx = 0;
    const layers = 3;
    const perLayer = 8;
    const layerHeight = 1.8;
    const radius = 2;

    for (let layer = 0; layer < layers; layer++) {
      for (let j = 0; j < perLayer; j++) {
        if (idx >= count) break;
        const angle = (j / perLayer) * Math.PI * 2 + layer * 0.4;
        const r = radius - layer * 0.3;
        dummy.position.set(
          Math.cos(angle) * r,
          layer * layerHeight + 1,
          Math.sin(angle) * r
        );
        dummy.rotation.set(angle, layer * 0.5, angle * 0.3);
        dummy.scale.setScalar(0.5 - layer * 0.08);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count]);

  return (
    <group position={position}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow>
        <octahedronGeometry args={[1, 0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </instancedMesh>

      {/* Central glowing core */}
      <mesh position={[0, 3, 0]}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      {/* Base ring */}
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[2.5, 3, 6]} />
        <primitive object={MATERIALS.darkMatte} attach="material" />
      </mesh>
    </group>
  );
}

// ─── EXPLORE: Asymmetric experimental structure ───

function ExploreMarker({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y -= delta * 0.01;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Primary tilted monolith */}
      <mesh
        position={[0, 3, 0]}
        rotation={[0.15, 0.3, -0.1]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.5, 6, 0.8]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Secondary angled slab */}
      <mesh
        position={[1.5, 2, 0.5]}
        rotation={[-0.2, -0.5, 0.3]}
        castShadow
      >
        <boxGeometry args={[0.6, 4, 1.2]} />
        <primitive object={MATERIALS.lightMatte} attach="material" />
      </mesh>

      {/* Floating accent piece */}
      <mesh position={[-1, 5.5, -0.5]} rotation={[0.4, 0.2, 0.6]}>
        <boxGeometry args={[0.8, 0.15, 2]} />
        <meshStandardMaterial
          color={PALETTE.accent}
          emissive={PALETTE.accent}
          emissiveIntensity={0.3}
          roughness={0.4}
          metalness={0.4}
        />
      </mesh>

      {/* Ground anchor point */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 32]} />
        <primitive object={MATERIALS.darkMatte} attach="material" />
      </mesh>
    </group>
  );
}

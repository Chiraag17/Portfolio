// ============================================================================
// CentralStructure — Monumental Architectural Observational Instrument
// ============================================================================

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MATERIALS } from '@/lib/three/materials';
import { useStore } from '@/store/useStore';

/**
 * Reimagined Central Observatory Instrument.
 *
 * Physical architectural observational apparatus:
 * - Deep cylindrical collimator barrel / shroud extending along Z
 * - Heavy structural outer collar with bolted mechanical gusset ribs
 * - Layered internal diaphragms / precision aperture stages with physical depth
 * - Monumental architectural support pylons and angled buttresses
 * - Stepped stone plinth anchoring the apparatus into the facility floor
 * - Restrained champagne metal trims that catch light without glowing like neon
 */
export function CentralStructure() {
  const groupRef = useRef<THREE.Group>(null);

  // Smooth, subtle mechanical rotation of the interior precision diaphragm
  useFrame((_, delta) => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !groupRef.current) return;

    const diaphragm = groupRef.current.children.find(
      (c) => c.userData.id === 'precision-diaphragm'
    ) as THREE.Group | undefined;
    if (diaphragm) {
      diaphragm.rotation.z += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 4.5, -2]}>
      {/* ─── 1. Deep Cylindrical Instrument Barrel (Depth along Z) ─── */}
      {/* Outer structural cowl */}
      <mesh position={[0, 0, -2.5]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[6.2, 6.4, 5.5, 48, 1, true]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Inner recessed chamber liner (machined steel) */}
      <mesh position={[0, 0, -2.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[5.7, 5.7, 5.6, 48, 1, true]} />
        <primitive object={MATERIALS.machinedSteel} attach="material" />
      </mesh>

      {/* ─── 2. Front Heavy Structural Collar ─── */}
      <mesh position={[0, 0, 0.2]} castShadow receiveShadow>
        <torusGeometry args={[6.2, 0.55, 20, 64]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Front chamfered retention ring */}
      <mesh position={[0, 0, 0.4]}>
        <torusGeometry args={[5.5, 0.2, 16, 48]} />
        <primitive object={MATERIALS.machinedSteel} attach="material" />
      </mesh>

      {/* Fine-gauge champagne instrument bevel collar (subdued, not neon) */}
      <mesh position={[0, 0, 0.5]}>
        <torusGeometry args={[5.1, 0.08, 12, 64]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>

      {/* ─── 3. Radial Structural Gussets / Mounting Brackets ─── */}
      <StructuralGussets count={8} radius={6.2} />

      {/* ─── 4. Recessed Internal Diaphragms & Baffles (Physical Depth) ─── */}
      {/* Fixed intermediate baffle at z = -1.2 */}
      <mesh position={[0, 0, -1.2]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.2, 5.6, 48]} />
        <primitive object={MATERIALS.structureInner} attach="material" />
      </mesh>

      {/* Rotating precision aperture stage at z = -2.2 */}
      <group userData={{ id: 'precision-diaphragm' }} position={[0, 0, -2.2]}>
        <mesh>
          <ringGeometry args={[3.2, 4.2, 48]} />
          <primitive object={MATERIALS.structureInner} attach="material" />
        </mesh>
        {/* Fine mechanical index ring */}
        <mesh position={[0, 0, 0.02]}>
          <ringGeometry args={[3.3, 3.42, 48]} />
          <primitive object={MATERIALS.instrumentTrim} attach="material" />
        </mesh>
        {/* Radial diaphragm vane guides */}
        <DiaphragmVanes count={12} innerR={3.45} outerR={4.15} />
      </group>

      {/* Deep interior choke ring at z = -3.8 */}
      <mesh position={[0, 0, -3.8]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.4, 5.6, 48]} />
        <primitive object={MATERIALS.machinedSteel} attach="material" />
      </mesh>

      {/* Rear exit frame at z = -5.2 (framing the central corridor) */}
      <mesh position={[0, 0, -5.2]} castShadow receiveShadow>
        <torusGeometry args={[5.6, 0.45, 16, 48]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* ─── 5. Monumental Architectural Pylons & Buttresses ─── */}
      {/* Massive Left Pylon */}
      <Pylon position={[-6.8, -4.2, -1.0]} width={1.2} depth={2.4} height={9.5} />
      <AngledButtress position={[-8.0, -5.0, -1.0]} angle={0.25} />

      {/* Massive Right Pylon */}
      <Pylon position={[6.8, -4.2, -1.0]} width={1.2} depth={2.4} height={9.5} />
      <AngledButtress position={[8.0, -5.0, -1.0]} angle={-0.25} />

      {/* Rear stabilizing columns */}
      <mesh position={[-5.8, -4.2, -4.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 9.5, 1.2]} />
        <primitive object={MATERIALS.pillar} attach="material" />
      </mesh>
      <mesh position={[5.8, -4.2, -4.2]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 9.5, 1.2]} />
        <primitive object={MATERIALS.pillar} attach="material" />
      </mesh>

      {/* ─── 6. Housing Alcove Walls (embedding the instrument into architecture) ─── */}
      {/* Side containment walls extending from pylons, creating a physical chamber
          that wraps around the aperture barrel rather than leaving it freestanding. */}
      <HousingAlcove />

      {/* ─── 7. Stepped Architectural Plinth / Dais ─── */}
      <BasePlinth />
    </group>
  );
}

/**
 * Radial structural brackets bracing the outer collar against the cylinder barrel.
 */
function StructuralGussets({ count, radius }: { count: number; radius: number }) {
  const gussets = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        angle,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
    }
    return items;
  }, [count, radius]);

  return (
    <group>
      {gussets.map((g, i) => (
        <group key={i} position={[g.x, g.y, -0.6]} rotation={[0, 0, g.angle + Math.PI / 2]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.8, 1.4]} />
            <primitive object={MATERIALS.machinedSteel} attach="material" />
          </mesh>
          {/* Subtle champagne mechanical bolt pin */}
          <mesh position={[0, 0.45, 0.4]}>
            <cylinderGeometry args={[0.06, 0.06, 0.35, 12]} />
            <primitive object={MATERIALS.instrumentTrim} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Mechanical radial vane lines on the rotating aperture stage.
 */
function DiaphragmVanes({
  count,
  innerR,
  outerR,
}: {
  count: number;
  innerR: number;
  outerR: number;
}) {
  const length = outerR - innerR;
  const midR = innerR + length / 2;

  const vanes = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        x: Math.cos(angle) * midR,
        y: Math.sin(angle) * midR,
        rot: angle + Math.PI / 2,
      });
    }
    return items;
  }, [count, midR]);

  return (
    <group>
      {vanes.map((v, i) => (
        <mesh key={i} position={[v.x, v.y, 0.01]} rotation={[0, 0, v.rot]}>
          <planeGeometry args={[0.04, length]} />
          <primitive object={MATERIALS.floorSeam} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Monumental structural vertical pylon supporting the instrument frame.
 */
function Pylon({
  position,
  width,
  depth,
  height,
}: {
  position: [number, number, number];
  width: number;
  depth: number;
  height: number;
}) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <primitive object={MATERIALS.pillar} attach="material" />
      </mesh>
      {/* Recessed vertical architectural reveal channel */}
      <mesh position={[0, 0, depth / 2 + 0.01]}>
        <planeGeometry args={[width * 0.3, height * 0.9]} />
        <primitive object={MATERIALS.plinthMatte} attach="material" />
      </mesh>
    </group>
  );
}

/**
 * Diagonal architectural buttress anchoring pylon into the ground plinth.
 */
function AngledButtress({
  position,
  angle,
}: {
  position: [number, number, number];
  angle: number;
}) {
  return (
    <mesh position={position} rotation={[0, 0, angle]} castShadow receiveShadow>
      <boxGeometry args={[0.7, 6.5, 1.8]} />
      <primitive object={MATERIALS.structure} attach="material" />
    </mesh>
  );
}

/**
 * Housing alcove walls that embed the instrument barrel into surrounding
 * architecture. Creates a physical chamber/room rather than a standalone object.
 */
function HousingAlcove() {
  return (
    <group>
      {/* ── Left side containment wall ── */}
      <mesh position={[-8.6, 0.6, -2.8]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 7.0, 7.0]} />
        <primitive object={MATERIALS.facilityWall} attach="material" />
      </mesh>
      {/* Left wall recessed panel detail */}
      <mesh position={[-8.33, 0.6, -2.8]}>
        <boxGeometry args={[0.06, 5.5, 5.4]} />
        <primitive object={MATERIALS.structureInner} attach="material" />
      </mesh>

      {/* ── Right side containment wall ── */}
      <mesh position={[8.6, 0.6, -2.8]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 7.0, 7.0]} />
        <primitive object={MATERIALS.facilityWall} attach="material" />
      </mesh>
      {/* Right wall recessed panel detail */}
      <mesh position={[8.33, 0.6, -2.8]}>
        <boxGeometry args={[0.06, 5.5, 5.4]} />
        <primitive object={MATERIALS.structureInner} attach="material" />
      </mesh>

      {/* ── Rear backing plate behind the instrument barrel ── */}
      {/* Closes the back of the chamber so the structure feels enclosed,
          not floating in open space. */}
      <mesh position={[0, 1.2, -6.8]} castShadow receiveShadow>
        <boxGeometry args={[17.7, 10.0, 0.6]} />
        <primitive object={MATERIALS.facilityWall} attach="material" />
      </mesh>
      {/* Rear plate horizontal datum ledge */}
      <mesh position={[0, -2.5, -6.48]}>
        <boxGeometry args={[16.5, 0.08, 0.1]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>

      {/* ── Horizontal connecting shelves between pylons and upper collar ── */}
      {/* Left shelf */}
      <mesh position={[-7.5, 2.8, -1.0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.2, 2.0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      {/* Right shelf */}
      <mesh position={[7.5, 2.8, -1.0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.2, 2.0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* ── Upper lintel beam across the top of the housing ── */}
      <mesh position={[0, 5.2, -2.8]} castShadow receiveShadow>
        <boxGeometry args={[17.7, 0.6, 7.0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      {/* Lintel underside trim */}
      <mesh position={[0, 4.88, -2.8]}>
        <boxGeometry args={[16.0, 0.04, 6.0]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
    </group>
  );
}

/**
 * Tiered architectural plinth/dais anchoring the instrument into the floor.
 */
function BasePlinth() {
  const tiers = useMemo(
    () => [
      // Bottom terrace: wide monumental foundation slab
      { width: 22, depth: 14, height: 0.4, y: -8.8 },
      // Mid terrace: observation platform
      { width: 18, depth: 10, height: 0.35, y: -8.4 },
      // Top cradle plinth directly seating the apparatus
      { width: 15, depth: 7, height: 0.3, y: -8.05 },
    ],
    []
  );

  return (
    <group>
      {tiers.map((t, i) => (
        <group key={i} position={[0, t.y, -2.5]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[t.width, t.height, t.depth]} />
            <primitive
              object={i === 0 ? MATERIALS.plinthMatte : MATERIALS.floor}
              attach="material"
            />
          </mesh>
          {/* Subtle perimeter joint edge on upper terraces */}
          {i > 0 && (
            <mesh position={[0, t.height / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[t.width - 0.2, t.depth - 0.2]} />
              <primitive object={MATERIALS.floorSeam} attach="material" />
            </mesh>
          )}
        </group>
      ))}

      {/* Dual center transit rails embedded into the plinth */}
      <mesh position={[-0.9, -7.88, -2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 12]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
      <mesh position={[0.9, -7.88, -2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 12]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
    </group>
  );
}

// ============================================================================
// Floor — Monumental Architectural Slabs & Precision Calibration Markings
// ============================================================================

'use client';

import { useMemo } from 'react';
import { MATERIALS } from '@/lib/three/materials';

/**
 * Architectural research facility floor:
 * - Large graphite slabs with subtle physical joint seams (replaces generic wireframe grid)
 * - Raised central aisle runway defining the primary observation axis
 * - Dual embedded metallic transit tracks running down the corridor
 * - Fine-gauge calibration radius markings centered on the primary instrument
 * - Controlled semi-matte specular reflectance establishing physical scale
 */
export function Floor() {
  // Calibration radius rings expanding from the central instrument at [0, 0, -2]
  const calibrationRadii = useMemo(() => [10, 20, 36, 54, 76], []);

  // Longitudinal & transverse slab seam grid lines
  const { xSeams, zSeams } = useMemo(() => {
    // Slabs are 10m wide (X) by 8m long (Z)
    const xs: number[] = [];
    for (let x = -70; x <= 70; x += 10) {
      if (Math.abs(x) > 1.5) xs.push(x); // Leave central aisle clean
    }

    const zs: number[] = [];
    for (let z = 20; z >= -100; z -= 8) {
      zs.push(z);
    }
    return { xSeams: xs, zSeams: zs };
  }, []);

  return (
    <group position={[0, -0.5, 0]}>
      {/* ─── 1. Main Monolithic Graphite Floor Plane ─── */}
      <mesh
        position={[0, 0, -35]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[220, 180]} />
        <primitive object={MATERIALS.floor} attach="material" />
      </mesh>

      {/* ─── 2. Raised Central Runway / Aisle (Width 12m) ─── */}
      {/* Distinct material: slightly lower roughness + higher metalness than
          surrounding floor to read as polished architectural observation path. */}
      <mesh
        position={[0, 0.02, -35]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 170]} />
        <primitive object={MATERIALS.runwaySurface} attach="material" />
      </mesh>

      {/* Aisle border curb lines */}
      <mesh position={[-6, 0.025, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.06, 170]} />
        <primitive object={MATERIALS.floorSeam} attach="material" />
      </mesh>
      <mesh position={[6, 0.025, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.06, 170]} />
        <primitive object={MATERIALS.floorSeam} attach="material" />
      </mesh>

      {/* Recessed strip illumination along inner curb edges */}
      <mesh position={[-5.9, 0.028, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, 160]} />
        <primitive object={MATERIALS.curbGlow} attach="material" />
      </mesh>
      <mesh position={[5.9, 0.028, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, 160]} />
        <primitive object={MATERIALS.curbGlow} attach="material" />
      </mesh>

      {/* ─── 3. Dual Center Transit Rails (Axis to deep corridor) ─── */}
      <mesh position={[-1.2, 0.03, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, 160]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
      <mesh position={[1.2, 0.03, -35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, 160]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>

      {/* ─── 4. Architectural Slab Seams (No generic grid) ─── */}
      {/* Longitudinal seams */}
      {xSeams.map((x) => (
        <mesh
          key={`x-${x}`}
          position={[x, 0.005, -35]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.025, 170]} />
          <primitive object={MATERIALS.floorSeam} attach="material" />
        </mesh>
      ))}

      {/* Transverse seams */}
      {zSeams.map((z) => (
        <mesh
          key={`z-${z}`}
          position={[0, 0.005, z]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[140, 0.025]} />
          <primitive object={MATERIALS.floorSeam} attach="material" />
        </mesh>
      ))}

      {/* ─── 5. Fine Embedded Concentric Calibration Arcs (near-invisible) ─── */}
      {calibrationRadii.map((radius) => (
        <mesh
          key={`cal-${radius}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.015, -2]}
        >
          <ringGeometry args={[radius - 0.03, radius + 0.03, 96]} />
          <primitive object={MATERIALS.floorGaugeSubtle} attach="material" />
        </mesh>
      ))}

      {/* Calibration tick marks on the 20m circle (reduced visibility) */}
      <CalibrationTicks radius={20} count={24} />
    </group>
  );
}

/**
 * Fine radial tick marks along an observation arc.
 */
function CalibrationTicks({ radius, count }: { radius: number; count: number }) {
  const ticks = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius - 2, // Centered on instrument
        rot: -angle,
      });
    }
    return items;
  }, [radius, count]);

  return (
    <group>
      {ticks.map((t, i) => (
        <mesh
          key={i}
          position={[t.x, 0.02, t.z]}
          rotation={[-Math.PI / 2, 0, t.rot]}
        >
          <planeGeometry args={[0.025, 0.5]} />
          <primitive object={MATERIALS.floorGaugeSubtle} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

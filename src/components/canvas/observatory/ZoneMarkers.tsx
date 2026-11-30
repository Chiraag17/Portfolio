// ============================================================================
// ZoneMarkers — Subtle Physical Architectural Landmarks for the Four Zones
// ============================================================================

'use client';

import { useMemo } from 'react';
import { ZONES } from '@/data/zones';
import { MATERIALS } from '@/lib/three/materials';

/**
 * Physical architectural landmarks for future project worlds:
 * - BUILD   → Modular structural pavilion (cantilevered engineering blocks)
 * - THINK   → Layered analytical observation pavilion (replaces floating sphere)
 * - SECURE  → Enclosed perimeter bastion (heavy pylons & perimeter transoms)
 * - EXPLORE → Open cantilevered overlook terrace (monumental negative space)
 *
 * Grounded, architectural, minimal. Zero decorative floating sci-fi spheres.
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
  switch (zone.id) {
    case 'build':
      return <BuildPavilion position={zone.position} />;
    case 'think':
      return <ThinkPavilion position={zone.position} />;
    case 'secure':
      return <SecureBastion position={zone.position} />;
    case 'explore':
      return <ExploreTerrace position={zone.position} />;
    default:
      return null;
  }
}

// ─── 1. BUILD: Modular Structural Engineering Assembly ───
// Rectilinear, cantilevered architectural blocks grounded on a heavy base plinth

function BuildPavilion({ position }: { position: [number, number, number] }) {
  const blocks = useMemo(
    () => [
      // Base plinth slab
      { pos: [0, 0.25, 0] as [number, number, number], size: [8, 0.5, 8] as [number, number, number], mat: MATERIALS.plinthMatte },
      // Core structural column tower
      { pos: [-1.2, 3.0, -1.0] as [number, number, number], size: [2.2, 5.0, 2.2] as [number, number, number], mat: MATERIALS.structure },
      // Cantilevered cross-beam
      { pos: [0.8, 4.2, 0] as [number, number, number], size: [4.8, 1.2, 2.0] as [number, number, number], mat: MATERIALS.structureInner },
      // Offset secondary block
      { pos: [1.8, 2.0, 1.2] as [number, number, number], size: [2.4, 3.5, 2.4] as [number, number, number], mat: MATERIALS.pillar },
      // High inspection ledge
      { pos: [-0.6, 5.8, -0.6] as [number, number, number], size: [2.8, 0.6, 1.8] as [number, number, number], mat: MATERIALS.machinedSteel },
    ],
    []
  );

  return (
    <group position={position}>
      {blocks.map((b, i) => (
        <mesh key={i} position={b.pos} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <primitive object={b.mat} attach="material" />
        </mesh>
      ))}

      {/* Subtle recessed champagne accent seam along cantilever underside */}
      <mesh position={[0.8, 3.58, 0]}>
        <boxGeometry args={[4.4, 0.04, 0.08]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
    </group>
  );
}

// ─── 2. THINK: Layered Analytical Observation Pavilion ───
// Replaces the former floating sphere!
// Concentric stepped terrace rising to an analytical observation light shaft

function ThinkPavilion({ position }: { position: [number, number, number] }) {
  const layers = useMemo(
    () => [
      // Base terrace plinth
      { y: 0.25, size: [8, 0.5, 8] as [number, number, number], mat: MATERIALS.plinthMatte },
      // Mid analytical platform
      { y: 0.9, size: [6.4, 0.8, 6.4] as [number, number, number], mat: MATERIALS.structure },
      // Upper observation deck
      { y: 1.8, size: [4.8, 1.0, 4.8] as [number, number, number], mat: MATERIALS.structureInner },
    ],
    []
  );

  return (
    <group position={position}>
      {layers.map((l, i) => (
        <mesh key={i} position={[0, l.y, 0]} castShadow receiveShadow>
          <boxGeometry args={l.size} />
          <primitive object={l.mat} attach="material" />
        </mesh>
      ))}

      {/* Four vertical analytical corner fins */}
      <Fin position={[-1.8, 3.8, -1.8]} />
      <Fin position={[1.8, 3.8, -1.8]} />
      <Fin position={[-1.8, 3.8, 1.8]} />
      <Fin position={[1.8, 3.8, 1.8]} />

      {/* Suspended overhead analytical frame */}
      <mesh position={[0, 5.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 0.4, 4.2]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Recessed central core light well (champagne calibration bevel) */}
      <mesh position={[0, 2.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 1.6]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
    </group>
  );
}

function Fin({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={[0.3, 3.0, 0.6]} />
      <primitive object={MATERIALS.machinedSteel} attach="material" />
    </mesh>
  );
}

// ─── 3. SECURE: Enclosed Perimeter Bastion ───
// Heavy perimeter pylons linked by massive lintels, enclosing a secure calibration plinth

function SecureBastion({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Foundation plinth */}
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <boxGeometry args={[10, 0.6, 10]} />
        <primitive object={MATERIALS.plinthMatte} attach="material" />
      </mesh>

      {/* 4 Massive perimeter corner pylons */}
      <mesh position={[-3.6, 3.0, -3.6]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[3.6, 3.0, -3.6]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[-3.6, 3.0, 3.6]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[3.6, 3.0, 3.6]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Heavy perimeter lintels linking the pylons */}
      <mesh position={[0, 5.0, -3.6]} castShadow receiveShadow>
        <boxGeometry args={[8.6, 0.8, 1.2]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[0, 5.0, 3.6]} castShadow receiveShadow>
        <boxGeometry args={[8.6, 0.8, 1.2]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[-3.6, 5.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.8, 6.0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
      <mesh position={[3.6, 5.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.8, 6.0]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>

      {/* Inner monolithic inspection core */}
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 2.0, 2.8]} />
        <primitive object={MATERIALS.machinedSteel} attach="material" />
      </mesh>
      {/* Precision perimeter seam */}
      <mesh position={[0, 2.61, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.8, 1.8]} />
        <primitive object={MATERIALS.instrumentTrim} attach="material" />
      </mesh>
    </group>
  );
}

// ─── 4. EXPLORE: Cantilevered Overlook Terrace ───
// Clean horizontal observation planes framing distant negative space

function ExploreTerrace({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Base foundation platform */}
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[12, 0.5, 8]} />
        <primitive object={MATERIALS.plinthMatte} attach="material" />
      </mesh>

      {/* Cantilevered observation deck projecting forward */}
      <mesh position={[0, 1.2, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[10, 0.5, 7]} />
        <primitive object={MATERIALS.floor} attach="material" />
      </mesh>

      {/* Slender vertical observation mast */}
      <mesh position={[-3.8, 4.5, -2.0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.2, 7.0, 12]} />
        <primitive object={MATERIALS.machinedSteel} attach="material" />
      </mesh>

      {/* Horizontal horizon visor framing */}
      <mesh position={[0, 3.8, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[9, 0.35, 1.4]} />
        <primitive object={MATERIALS.structure} attach="material" />
      </mesh>
    </group>
  );
}

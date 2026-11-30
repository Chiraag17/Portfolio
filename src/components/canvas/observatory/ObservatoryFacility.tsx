// ============================================================================
// ObservatoryFacility — Monumental Architectural Enclosure Geometry
// ============================================================================

'use client';

import { useMemo } from 'react';
import { MATERIALS } from '@/lib/three/materials';

/**
 * Monumental architectural boundary geometry:
 * - Distant rear boundary wall grounding the deep horizon
 * - Flanking perimeter pylons and buttresses establishing the colossal hall width
 * - High overhead transverse roof girders fading into the upper atmospheric fog
 *
 * This decisively eliminates the "floating in empty outer space" appearance,
 * firmly situating the visitor inside a monumental research installation.
 */
export function ObservatoryFacility() {
  // Overhead transverse truss positions
  const trussZ = useMemo(() => [-12, -36, -60, -84], []);

  // Perimeter wall vertical reveal seams
  const wallSeamX = useMemo(() => [-40, -20, 0, 20, 40], []);

  return (
    <group>
      {/* ─── 1. Distant Rear Boundary Wall (Grounds the Horizon) ─── */}
      <group position={[0, 18, -95]}>
        {/* Main back wall plane */}
        <mesh receiveShadow>
          <planeGeometry args={[160, 42]} />
          <primitive object={MATERIALS.facilityWall} attach="material" />
        </mesh>

        {/* Subtle vertical architectural reveal joints */}
        {wallSeamX.map((x) => (
          <mesh key={x} position={[x, 0, 0.05]}>
            <planeGeometry args={[0.08, 42]} />
            <primitive object={MATERIALS.floorSeam} attach="material" />
          </mesh>
        ))}

        {/* Low horizontal datum band across the rear wall */}
        <mesh position={[0, -10, 0.06]}>
          <planeGeometry args={[160, 0.06]} />
          <primitive object={MATERIALS.floorSeam} attach="material" />
        </mesh>
      </group>

      {/* ─── 2. Flanking Perimeter Boundary Pylons ─── */}
      {/* Left perimeter colonnade */}
      <mesh position={[-28, 12, -45]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 28, 90]} />
        <primitive object={MATERIALS.facilityWall} attach="material" />
      </mesh>
      {/* Right perimeter colonnade */}
      <mesh position={[28, 12, -45]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 28, 90]} />
        <primitive object={MATERIALS.facilityWall} attach="material" />
      </mesh>

      {/* ─── 3. High Overhead Transverse Roof Trusses ─── */}
      {trussZ.map((z, i) => (
        <group key={i} position={[0, 19, z]}>
          {/* Main heavy cross-girder */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[56, 1.2, 0.9]} />
            <primitive object={MATERIALS.trussSteel} attach="material" />
          </mesh>
          {/* Lower secondary tie-rod */}
          <mesh position={[0, -1.0, 0]}>
            <boxGeometry args={[54, 0.15, 0.15]} />
            <primitive object={MATERIALS.machinedSteel} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

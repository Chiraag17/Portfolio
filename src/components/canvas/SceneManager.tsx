// ============================================================================
// SceneManager — Orchestrates visibility of scene sections
// ============================================================================

'use client';

import { CameraRig } from './CameraRig';
import { Atmosphere } from './Atmosphere';

/**
 * Top-level R3F component that manages the 3D scene.
 *
 * Currently renders:
 * - CameraRig (always active)
 * - Atmosphere (fog, lighting, particles)
 *
 * Future phases will add:
 * - IntroScene (aperture sequence)
 * - ObservatoryScene (main environment)
 * - Project worlds (BlogFlow, RentFlix, Cyber)
 */
export function SceneManager() {
  return (
    <>
      <CameraRig />
      <Atmosphere />

      {/* ─── Phase 0: Debug geometry to verify camera movement ─── */}
      <DebugMarkers />
    </>
  );
}

/**
 * Temporary debug markers placed along the camera path.
 * These will be replaced with actual scene content in later phases.
 * They verify that:
 * 1. Scrolling moves the camera correctly
 * 2. Keyframe positions are reasonable
 * 3. The scale of the environment feels right
 */
function DebugMarkers() {
  const markerPositions: [number, number, number][] = [
    // Intro zone
    [0, 0, 0],        // Aperture position
    // Observatory zone
    [0, 0, -15],      // Observatory entrance
    [0, 0, -25],      // Observatory center
    // Project zones
    [-12, 0, -32],    // BUILD zone
    [12, 0, -38],     // THINK zone
    [0, 0, -48],      // SECURE zone
    // Later sections
    [0, 0, -58],      // Experience
    [-8, 0, -65],     // About
    [0, 0, -75],      // Contact
  ];

  return (
    <group>
      {markerPositions.map((pos, i) => (
        <group key={i} position={pos}>
          {/* Marker sphere */}
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color="#f5f0eb"
              emissive="#f5f0eb"
              emissiveIntensity={0.5}
            />
          </mesh>
          {/* Ground ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
            <ringGeometry args={[0.8, 1, 32]} />
            <meshStandardMaterial
              color="#f5f0eb"
              emissive="#f5f0eb"
              emissiveIntensity={0.3}
              transparent
              opacity={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Ground plane for spatial reference */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, -40]}>
        <planeGeometry args={[60, 100]} />
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

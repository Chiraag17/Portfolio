// ============================================================================
// ObservatoryLighting — Architectural Cinematography Lighting
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useQuality } from '@/systems/performance/QualityProvider';
import { ZONES } from '@/data/zones';

/**
 * Offset vectors that place each zone's grazing architectural accent light
 * outside the solid pavilion mass, raking across its camera-facing surfaces
 * rather than being occluded inside the geometry.
 */
const ZONE_LIGHT_CONFIG: Record<
  string,
  { offset: [number, number, number]; color: string; intensity: number; distance: number }
> = {
  build: {
    offset: [6.5, 6.8, 4.5],
    color: '#e5d7c3',
    intensity: 14,
    distance: 28,
  },
  think: {
    offset: [-6.5, 6.8, 4.5],
    color: '#d4dfee',
    intensity: 14,
    distance: 28,
  },
  secure: {
    offset: [-4.5, 7.2, 6.5],
    color: '#dae2ee',
    intensity: 15,
    distance: 30,
  },
  explore: {
    offset: [-4.0, 6.8, 7.0],
    color: '#e2d7c6',
    intensity: 16,
    distance: 34,
  },
};

function setSceneEnvironment(
  targetScene: THREE.Scene,
  texture: THREE.Texture | null,
  intensity: number
) {
  targetScene.environment = texture;
  targetScene.environmentIntensity = intensity;
}

/**
 * Subtle low-intensity procedural environment map so machined steel and
 * structural bevels receive soft dark architectural edge readability instead
 * of reflecting pure black vacuum. Strictly matte/dark (environmentIntensity 0.16).
 */
function ArchitecturalEnvironment() {
  const get = useThree((s) => s.get);

  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(envScene, 0.06);

    setSceneEnvironment(scene, renderTarget.texture, 0.16);

    envScene.dispose();
    pmrem.dispose();

    return () => {
      setSceneEnvironment(scene, null, 1);
      renderTarget.dispose();
    };
  }, [get]);

  return null;
}

/**
 * Architectural cinematography lighting with controlled depth layering:
 *
 * Hierarchy:
 *   Foreground — dark, crisp silhouettes with legible surface bevels
 *   Midground  — central aperture, colonnade & pavilions clearly readable
 *   Background — atmospheric shadow depth with discernible perimeter walls & trusses
 *
 * Physically calibrated for Three.js r187 light decay while remaining strictly
 * dark, monolithic, and non-neon ("dark but readable", not a bright showroom).
 */
export function ObservatoryLighting() {
  const quality = useQuality();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <>
      {/* ─── 0. Low-Intensity Dark Studio Environment Reflection ─── */}
      <ArchitecturalEnvironment />

      {/* ─── 1. Key Light: Soft Directional Architectural Illumination ─── */}
      <directionalLight
        ref={keyLightRef}
        position={[22, 30, 18]}
        intensity={2.05}
        color="#fff4e6"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={25}
        shadow-camera-bottom={-8}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />

      {/* ─── 2. Hemisphere Ambient: Cool Upper / Deep Graphite Ground Split ─── */}
      <hemisphereLight args={['#b8c2d2', '#2b303c', 0.76]} />

      {/* ─── 3. Rim / Silhouette Grazing Light ─── */}
      <directionalLight
        position={[-24, 22, -48]}
        intensity={1.15}
        color="#90a6c2"
      />

      {/* ─── 4. High Sky Diffuse Wash ─── */}
      <directionalLight
        position={[0, 38, -28]}
        intensity={0.58}
        color="#adb8c8"
      />

      {/* ─── 5. Instrument Barrel Front/Interior Grazing Illumination ─── */}
      <pointLight
        position={[0, 4.8, 2.0]}
        intensity={6.5}
        color="#e6d6bf"
        distance={24}
        decay={1.6}
      />

      {/* ─── 6. Cool Back-Light Behind Central Structure ─── */}
      <pointLight
        position={[0, 7.0, -13]}
        intensity={8.0}
        color="#8ea4c2"
        distance={34}
        decay={1.6}
      />

      {/* ─── 7. Floor-Bounce Up-Lights ─── */}
      <pointLight position={[-11, 1.4, -14]} intensity={4.5} color="#cabca4" distance={24} decay={1.7} />
      <pointLight position={[11, 1.4, -14]} intensity={4.5} color="#cabca4" distance={24} decay={1.7} />
      <pointLight position={[0, 1.5, -34]} intensity={4.5} color="#c5b8a4" distance={26} decay={1.7} />

      {/* ─── 8. Perimeter Wall-Wash Grazing Lights (Pillar/Wall Separation) ─── */}
      <pointLight position={[-25, 3.5, -24]} intensity={5.5} color="#8fa1b8" distance={26} decay={1.7} />
      <pointLight position={[25, 3.5, -24]} intensity={5.5} color="#8fa1b8" distance={26} decay={1.7} />
      <pointLight position={[-25, 3.5, -56]} intensity={5.5} color="#8fa1b8" distance={28} decay={1.7} />
      <pointLight position={[25, 3.5, -56]} intensity={5.5} color="#8fa1b8" distance={28} decay={1.7} />

      {/* ─── 9. Zone Architectural Accent Illumination (Raking Exterior Angles) ─── */}
      {ZONES.map((zone) => {
        const cfg = ZONE_LIGHT_CONFIG[zone.id];
        const [ox, oy, oz] = cfg?.offset ?? [0, 6.0, 5.0];
        return (
          <pointLight
            key={zone.id}
            position={[
              zone.position[0] + ox,
              zone.position[1] + oy,
              zone.position[2] + oz,
            ]}
            intensity={cfg?.intensity ?? 14}
            color={cfg?.color ?? '#e2d5c1'}
            distance={cfg?.distance ?? 28}
            decay={1.6}
          />
        );
      })}

      {/* ─── 10. Recessed Floor Waypoint Washes ─── */}
      <pointLight position={[0, 2.2, -18]} intensity={5.5} color="#ddd0bc" distance={24} decay={1.7} />
      <pointLight position={[0, 2.2, -42]} intensity={5.5} color="#d6ccb9" distance={24} decay={1.7} />
      <pointLight position={[0, 2.2, -68]} intensity={6.5} color="#d8cebe" distance={28} decay={1.7} />
    </>
  );
}

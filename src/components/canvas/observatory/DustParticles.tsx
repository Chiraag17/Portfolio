// ============================================================================
// DustParticles — Sparse Indoor Environmental Dust Motes
// ============================================================================

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuality } from '@/systems/performance/QualityProvider';
import { useStore } from '@/store/useStore';

/**
 * Generates deterministic dust mote positions and velocities.
 * Emulates gentle indoor thermal currents in a vast hall, NOT outer space stars.
 */
function generateDustData(count: number) {
  let seed = 42;
  const nextRandom = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const spreadX = 45;
  const depthRange = 90;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    // Distributed within the interior hall volume
    pos[i3] = (nextRandom() - 0.5) * spreadX;
    pos[i3 + 1] = nextRandom() * 11 + 0.2; // 0.2m above floor to lower truss height
    pos[i3 + 2] = -nextRandom() * depthRange + 15; // From behind camera into the corridor

    // Microscopic indoor air current drift (exceedingly subtle)
    vel[i3] = (nextRandom() - 0.5) * 0.0012;
    vel[i3 + 1] = (nextRandom() - 0.45) * 0.0008; // Very slight buoyancy
    vel[i3 + 2] = (nextRandom() - 0.5) * 0.001;
  }
  return { positions: pos, velocities: vel };
}

/**
 * Sparse, subtle dust motes floating gently in the architectural space.
 * Reduced density by ~70% to eliminate any space/starfield appearance.
 */
export function DustParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const quality = useQuality();
  const count = quality.particleCount;

  const { positions, velocities } = useMemo(
    () => generateDustData(count),
    [count]
  );

  useFrame(() => {
    const reducedMotion = useStore.getState().reducedMotion;
    if (reducedMotion || !pointsRef.current) return;

    const posAttr = pointsRef.current.geometry.getAttribute(
      'position'
    ) as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3];
      arr[i3 + 1] += velocities[i3 + 1];
      arr[i3 + 2] += velocities[i3 + 2];

      // Soft boundary recycling within the facility volume
      if (arr[i3 + 1] > 12) arr[i3 + 1] = 0.5;
      if (arr[i3 + 1] < 0.2) arr[i3 + 1] = 11.5;
      if (Math.abs(arr[i3]) > 25) arr[i3] *= -0.8;
      if (arr[i3 + 2] > 20 || arr[i3 + 2] < -80) {
        arr[i3 + 2] = -(Math.abs(arr[i3 + 2]) % 75);
      }
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018} // Microscopic dust particle size
        color="#d2c9bd" // Warm architectural grey-ivory (NOT bright star point)
        transparent
        opacity={0.13} // Nearly invisible atmospheric dust
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

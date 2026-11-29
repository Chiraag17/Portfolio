// ============================================================================
// DustParticles — Sparse atmospheric particles
// ============================================================================

'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuality } from '@/systems/performance/QualityProvider';
import { useStore } from '@/store/useStore';

/**
 * Generates deterministic particle positions and velocities.
 * Uses a pure linear congruential generator to avoid Math.random purity issues.
 */
function generateParticleData(count: number) {
  let seed = 42;
  const nextRandom = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const spread = 80;
  const depthRange = 120;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    // Distribute in a large volume around the camera path
    pos[i3] = (nextRandom() - 0.5) * spread;
    pos[i3 + 1] = nextRandom() * 12 - 1; // Floor to slightly above structures
    pos[i3 + 2] = -nextRandom() * depthRange + 20; // From behind camera to far away

    // Very slow drift velocities
    vel[i3] = (nextRandom() - 0.5) * 0.003;
    vel[i3 + 1] = (nextRandom() - 0.3) * 0.002; // Slight upward bias
    vel[i3 + 2] = (nextRandom() - 0.5) * 0.002;
  }
  return { positions: pos, velocities: vel };
}

/**
 * Subtle atmospheric dust particles that float through the Observatory.
 *
 * - Uses THREE.Points with BufferGeometry for minimal draw calls
 * - Particle count scales with device quality tier
 * - Disabled or static under prefers-reduced-motion
 * - Slow, organic drift — NOT snow, rain, or sparkles
 */
export function DustParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const quality = useQuality();
  const count = quality.particleCount;

  const { positions, velocities } = useMemo(
    () => generateParticleData(count),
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

      // Wrap particles that drift too far
      if (arr[i3 + 1] > 12) arr[i3 + 1] = -1;
      if (arr[i3 + 1] < -1) arr[i3 + 1] = 12;
      if (Math.abs(arr[i3]) > 40) arr[i3] *= -0.5;
      if (arr[i3 + 2] > 25 || arr[i3 + 2] < -100) {
        arr[i3 + 2] = -(arr[i3 + 2] % 100);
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
        size={0.04}
        color="#f5f0eb"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

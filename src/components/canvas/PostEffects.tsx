// ============================================================================
// PostEffects — Tier-gated post-processing effects
// ============================================================================

'use client';

import { useQuality } from '@/systems/performance/QualityProvider';
import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

/**
 * Post-processing effects that enhance the cinematic feel.
 *
 * Tier gating:
 * - Vignette: always on (negligible cost)
 * - Noise/grain: always on (negligible cost)
 * - Bloom: high + medium tier only (luminanceThreshold keeps it selective)
 * - DOF: reserved for future phases (high tier only)
 *
 * Uses @react-three/postprocessing which provides optimized
 * multi-pass rendering via the postprocessing library.
 */
export function PostEffects() {
  const quality = useQuality();
  const effects = quality.postProcessing;

  const hasBloom = effects.includes('bloom');
  const hasVignette = effects.includes('vignette');
  const hasNoise = effects.includes('noise');

  return (
    <EffectComposer multisampling={0}>
      {hasVignette && (
        <Vignette
          offset={0.3}
          darkness={0.75}
          blendFunction={BlendFunction.NORMAL}
        />
      )}

      {hasBloom && (
        <Bloom
          luminanceThreshold={0.8}
          luminanceSmoothing={0.3}
          intensity={0.4}
          mipmapBlur
        />
      )}

      {hasNoise && (
        <Noise
          premultiply
          blendFunction={BlendFunction.ADD}
          opacity={0.025}
        />
      )}
    </EffectComposer>
  );
}

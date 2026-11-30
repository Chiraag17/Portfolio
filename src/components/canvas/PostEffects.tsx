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
 * Post-processing effects that enhance the cinematic atmosphere
 * without crushing midtones or visibility.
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
          offset={0.4}
          darkness={0.45}
          blendFunction={BlendFunction.NORMAL}
        />
      )}

      {hasBloom && (
        <Bloom
          luminanceThreshold={0.65}
          luminanceSmoothing={0.4}
          intensity={0.6}
          mipmapBlur
        />
      )}

      {hasNoise && (
        <Noise
          premultiply
          blendFunction={BlendFunction.ADD}
          opacity={0.02}
        />
      )}
    </EffectComposer>
  );
}

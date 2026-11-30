// ============================================================================
// PostEffects — Restrained Architectural Cinematography Pipeline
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
 * Restrained post-processing pipeline:
 * - Selective micro-bloom: high luminance threshold, zero neon halo
 * - Architectural vignette: subtle edge focus without crushing corner geometry
 * - Fine 35mm photographic grain: adds organic physical texture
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
          offset={0.45}
          darkness={0.38}
          blendFunction={BlendFunction.NORMAL}
        />
      )}

      {hasBloom && (
        <Bloom
          luminanceThreshold={0.88} // Only genuine specular glints
          luminanceSmoothing={0.3}
          intensity={0.18}          // Very low, strictly non-neon
          mipmapBlur
        />
      )}

      {hasNoise && (
        <Noise
          premultiply
          blendFunction={BlendFunction.ADD}
          opacity={0.014}
        />
      )}
    </EffectComposer>
  );
}

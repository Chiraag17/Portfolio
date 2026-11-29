// ============================================================================
// SceneManager — Orchestrates visibility of scene sections
// ============================================================================

'use client';

import { CameraRig } from './CameraRig';
import { Atmosphere } from './Atmosphere';
import { ObservatoryScene } from './observatory/ObservatoryScene';
import { PostEffects } from './PostEffects';

/**
 * Top-level R3F component that manages the 3D scene.
 *
 * Currently renders:
 * - CameraRig (always active)
 * - Atmosphere (fog + background color)
 * - ObservatoryScene (architecture, lighting, particles, zones)
 * - PostEffects (vignette, bloom, noise)
 *
 * Future phases will add:
 * - IntroScene (aperture sequence)
 * - Project worlds (BlogFlow, RentFlix, Cyber)
 */
export function SceneManager() {
  return (
    <>
      <CameraRig />
      <Atmosphere />
      <ObservatoryScene />
      <PostEffects />
    </>
  );
}

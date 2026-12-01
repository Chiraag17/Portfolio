// ============================================================================
// CameraRig — Master camera controller (scroll-driven + keyframe easing + parallax)
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { CAMERA_KEYFRAMES, INITIAL_CAMERA } from '@/systems/camera/cameraKeyframes';
import { getKeyframePair, lerpVec3 } from '@/systems/camera/cameraUtils';
import { applyKeyframeEasing } from '@/systems/animation/easings';
import { getScrollProgress } from '@/systems/camera/scrollBridge';
import { useParallax } from '@/systems/animation/useParallax';

/**
 * Controls the camera position, lookAt target, and FOV based on scroll progress.
 *
 * Improvements in Phase 2:
 * - Reads 60fps progress from scrollBridge (zero React/Zustand re-render overhead)
 * - Respects each keyframe's declared easing curve via applyKeyframeEasing(t, to.easing)
 * - Uses frame-rate-independent exponential damping via delta
 * - Initializes directly from INITIAL_CAMERA so frame 1 has zero startup jump
 * - Honors reducedMotion by applying camera positions directly without float/parallax
 */
export function CameraRig() {
  const { stateRef: parallaxRef, smoothing: parallaxSmoothing } = useParallax(0.3, 0.05);

  const currentPos = useRef(new THREE.Vector3(...INITIAL_CAMERA.position));
  const currentTarget = useRef(new THREE.Vector3(...INITIAL_CAMERA.target));
  const currentFov = useRef(INITIAL_CAMERA.fov ?? 44);
  const targetVec = useRef(new THREE.Vector3());

  // Reusable interpolation tuples (zero GC in useFrame)
  const interpPos = useRef<[number, number, number]>([...INITIAL_CAMERA.position]);
  const interpTarget = useRef<[number, number, number]>([...INITIAL_CAMERA.target]);

  useFrame((state, delta) => {
    const cam = state.camera;
    const progress = getScrollProgress();
    const reducedMotion = useStore.getState().reducedMotion;

    // Find bracketing keyframes and local interpolation factor [0, 1]
    const { from, to, t } = getKeyframePair(CAMERA_KEYFRAMES, progress);

    // Apply the destination keyframe's intended easing curve
    const easedT = applyKeyframeEasing(t, to.easing);

    // Interpolate world position, lookAt target, and field of view
    lerpVec3(interpPos.current, from.position, to.position, easedT);
    lerpVec3(interpTarget.current, from.target, to.target, easedT);
    const fromFov = from.fov ?? 46;
    const toFov = to.fov ?? 46;
    const targetFov = fromFov + (toFov - fromFov) * easedT;

    // Compute subtle pointer parallax (suppressed when reducedMotion is enabled)
    let parallaxX = 0;
    let parallaxY = 0;
    if (!reducedMotion) {
      const parallax = parallaxRef.current;
      const pAlpha = 1 - Math.exp(-parallaxSmoothing * 60 * Math.min(delta, 0.1));
      parallax.x += (parallax.targetX - parallax.x) * pAlpha;
      parallax.y += (parallax.targetY - parallax.y) * pAlpha;
      parallaxX = parallax.x;
      parallaxY = parallax.y;
    }

    const finalPosX = interpPos.current[0] + parallaxX;
    const finalPosY = interpPos.current[1] + parallaxY;
    const finalPosZ = interpPos.current[2];

    if (reducedMotion) {
      currentPos.current.set(finalPosX, finalPosY, finalPosZ);
      currentTarget.current.set(
        interpTarget.current[0],
        interpTarget.current[1],
        interpTarget.current[2]
      );
      currentFov.current = targetFov;
    } else {
      // Frame-rate-independent exponential damping (consistent across 60Hz/120Hz)
      const dampAlpha = 1 - Math.exp(-6.5 * Math.min(delta, 0.1));
      currentPos.current.x += (finalPosX - currentPos.current.x) * dampAlpha;
      currentPos.current.y += (finalPosY - currentPos.current.y) * dampAlpha;
      currentPos.current.z += (finalPosZ - currentPos.current.z) * dampAlpha;

      currentTarget.current.x +=
        (interpTarget.current[0] - currentTarget.current.x) * dampAlpha;
      currentTarget.current.y +=
        (interpTarget.current[1] - currentTarget.current.y) * dampAlpha;
      currentTarget.current.z +=
        (interpTarget.current[2] - currentTarget.current.z) * dampAlpha;

      currentFov.current += (targetFov - currentFov.current) * dampAlpha;
    }

    cam.position.copy(currentPos.current);
    targetVec.current.copy(currentTarget.current);
    cam.lookAt(targetVec.current);

    if (cam instanceof THREE.PerspectiveCamera && Math.abs(cam.fov - currentFov.current) > 0.001) {
      cam.fov = currentFov.current;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}

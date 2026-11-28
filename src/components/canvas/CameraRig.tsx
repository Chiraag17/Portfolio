// ============================================================================
// CameraRig — Master camera controller (scroll-driven + parallax)
// ============================================================================

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { CAMERA_KEYFRAMES } from '@/systems/camera/cameraKeyframes';
import { getKeyframePair, lerpVec3, smoothstep } from '@/systems/camera/cameraUtils';
import { useParallax } from '@/systems/animation/useParallax';

/**
 * Controls the camera position and lookAt based on scroll progress.
 *
 * This component:
 * 1. Reads scroll progress from the Zustand store (via getState, non-reactive)
 * 2. Finds the two bracketing keyframes
 * 3. Interpolates position, target, and FOV
 * 4. Adds pointer-follow parallax offset
 * 5. Smoothly applies everything via lerp each frame
 *
 * All updates happen inside useFrame — zero React re-renders.
 */
export function CameraRig() {
  const { stateRef: parallaxRef, smoothing: parallaxSmoothing } = useParallax(0.3, 0.05);

  // Mutable state for frame-by-frame interpolation
  const currentPos = useRef(new THREE.Vector3(0, 0, 40));
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));
  const currentFov = useRef(35);
  const targetVec = useRef(new THREE.Vector3());

  // Reusable interpolation arrays
  const interpPos = useRef<[number, number, number]>([0, 0, 40]);
  const interpTarget = useRef<[number, number, number]>([0, 0, 0]);

  useFrame((state) => {
    const cam = state.camera;

    // Read scroll progress directly from store (non-reactive — just reading current value)
    const progress = useStore.getState().scrollProgress;

    // Find bracketing keyframes and local interpolation factor
    const { from, to, t } = getKeyframePair(CAMERA_KEYFRAMES, progress);

    // Apply smooth-step easing to the interpolation factor
    const easedT = smoothstep(t);

    // Interpolate between keyframes
    lerpVec3(interpPos.current, from.position, to.position, easedT);
    lerpVec3(interpTarget.current, from.target, to.target, easedT);
    const targetFov = (from.fov ?? 50) + ((to.fov ?? 50) - (from.fov ?? 50)) * easedT;

    // Add parallax offset
    const parallax = parallaxRef.current;
    parallax.x += (parallax.targetX - parallax.x) * parallaxSmoothing;
    parallax.y += (parallax.targetY - parallax.y) * parallaxSmoothing;

    const finalPosX = interpPos.current[0] + parallax.x;
    const finalPosY = interpPos.current[1] + parallax.y;
    const finalPosZ = interpPos.current[2];

    // Smoothly lerp camera toward computed position (additional smoothing layer)
    const lerpFactor = 0.08;
    currentPos.current.x += (finalPosX - currentPos.current.x) * lerpFactor;
    currentPos.current.y += (finalPosY - currentPos.current.y) * lerpFactor;
    currentPos.current.z += (finalPosZ - currentPos.current.z) * lerpFactor;

    currentTarget.current.x += (interpTarget.current[0] - currentTarget.current.x) * lerpFactor;
    currentTarget.current.y += (interpTarget.current[1] - currentTarget.current.y) * lerpFactor;
    currentTarget.current.z += (interpTarget.current[2] - currentTarget.current.z) * lerpFactor;

    currentFov.current += (targetFov - currentFov.current) * lerpFactor;

    // Apply to camera
    cam.position.copy(currentPos.current);
    targetVec.current.copy(currentTarget.current);
    cam.lookAt(targetVec.current);

    // Update FOV if perspective camera
    if (cam instanceof THREE.PerspectiveCamera) {
      cam.fov = currentFov.current;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}

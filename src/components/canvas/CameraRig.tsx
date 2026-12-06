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
import type { ProjectId } from '@/types/project';
import type { ThinkLensId } from '@/types/think';
import type { SecureLensId } from '@/types/secure';
import type { ExploreLensId } from '@/types/explore';

/**
 * Subtle station-focus framing offsets inside 03 / BUILD (`BuildPavilion` at [-20, 0, -30]).
 * Modulates framing smoothly while inspecting a project without altering master
 * keyframe data or conflicting with scroll position.
 */
const STATION_FOCUS_OFFSETS: Record<
  ProjectId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  'blogflow-ai': {
    pos: [-0.9, 0.25, -0.7],
    target: [-0.7, 0.45, -0.4],
  },
  rentflix: {
    pos: [0.7, 0.05, -0.5],
    target: [0.9, -0.15, 0.4],
  },
  'auv-cyberattack-detection': {
    pos: [-0.4, 0.55, -0.9],
    target: [-0.3, 1.2, -0.2],
  },
};

/**
 * Subtle analytical focus shifts inside 04 / THINK (`ThinkPavilion` at [20, 0, -30]).
 * Keeps all offsets well clear of nearby pillars while emphasizing verticality
 * during analytical inspection.
 */
const THINK_LENS_OFFSETS: Record<
  ThinkLensId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  decompose: { pos: [0.4, 0.1, 0.4], target: [0, -0.3, 0] },
  architect: { pos: [0.6, 0.3, 0.2], target: [0.2, 0.2, 0] },
  decide: { pos: [0.8, 0.45, -0.1], target: [0, 0.5, 0] },
  validate: { pos: [0.5, 0.35, -0.3], target: [-0.2, 0.2, -0.2] },
  evolve: { pos: [0.3, 0.65, -0.4], target: [0, 0.85, 0] },
};

/**
 * Subtle bastion-perimeter focus shifts inside 05 / SECURE (`SecureBastion` at [0, 0, -50]).
 * Frames perimeter pylons, overhead lintels, and the central calibration core calmly
 * while staying clear of surrounding columns and respecting `reducedMotion`.
 */
const SECURE_LENS_OFFSETS: Record<
  SecureLensId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  threat: { pos: [0.6, 0.25, -0.5], target: [0.3, 0.1, 0] },
  boundary: { pos: [-0.7, 0.4, -0.3], target: [0, 0.6, 0] },
  detect: { pos: [0, 0, -1.1], target: [0, -0.4, 0] },
  contain: { pos: [-0.8, 0.35, -0.8], target: [-0.2, 0.2, -0.2] },
  recover: { pos: [0.3, 0.55, 0.3], target: [0, 0.15, 0] },
};

const EXPLORE_LENS_OFFSETS: Record<
  ExploreLensId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  question: { pos: [0, 0.1, -0.9], target: [0, 0.15, -1.2] },
  hypothesis: { pos: [-0.85, 0.25, -0.3], target: [-0.4, 0.35, -0.6] },
  experiment: { pos: [0.35, -0.25, -1.1], target: [0, -0.2, 0] },
  discover: { pos: [0.75, 0.35, -0.4], target: [0.35, 0.4, -1.5] },
  next: { pos: [0, 0.75, 0.6], target: [0, 0.9, -4.5] },
};

/**
 * Controls the camera position, lookAt target, and FOV based on scroll progress.
 *
 * Improvements in Phase 2 + Phase 3A + Phase 3B + Phase 3C + Phase 3D:
 * - Reads 60fps progress from scrollBridge (zero React/Zustand re-render overhead)
 * - Respects each keyframe's declared easing curve via applyKeyframeEasing(t, to.easing)
 * - Uses frame-rate-independent exponential damping via delta
 * - Initializes directly from INITIAL_CAMERA so frame 1 has zero startup jump
 * - Honors reducedMotion by applying camera positions directly without float/parallax
 * - Applies subtle damped focus framing inside 03 / BUILD, 04 / THINK, and 05 / SECURE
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
    const {
      reducedMotion,
      activeSection,
      selectedProjectId,
      selectedThinkLensId,
      selectedSecureLensId,
      selectedExploreLensId,
    } = useStore.getState();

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

    // Optional subtle BUILD / THINK / SECURE / EXPLORE focus framing (zero offset under reducedMotion)
    let activeFocus: {
      pos: [number, number, number];
      target: [number, number, number];
    } | null = null;
    if (!reducedMotion) {
      if (activeSection === 'build' && selectedProjectId) {
        activeFocus = STATION_FOCUS_OFFSETS[selectedProjectId];
      } else if (activeSection === 'think' && selectedThinkLensId) {
        activeFocus = THINK_LENS_OFFSETS[selectedThinkLensId];
      } else if (activeSection === 'secure' && selectedSecureLensId) {
        activeFocus = SECURE_LENS_OFFSETS[selectedSecureLensId];
      } else if (activeSection === 'explore' && selectedExploreLensId) {
        activeFocus = EXPLORE_LENS_OFFSETS[selectedExploreLensId];
      }
    }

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

    const finalPosX = interpPos.current[0] + parallaxX + (activeFocus?.pos[0] ?? 0);
    const finalPosY = interpPos.current[1] + parallaxY + (activeFocus?.pos[1] ?? 0);
    const finalPosZ = interpPos.current[2] + (activeFocus?.pos[2] ?? 0);

    const finalTargetX = interpTarget.current[0] + (activeFocus?.target[0] ?? 0);
    const finalTargetY = interpTarget.current[1] + (activeFocus?.target[1] ?? 0);
    const finalTargetZ = interpTarget.current[2] + (activeFocus?.target[2] ?? 0);

    if (reducedMotion) {
      currentPos.current.set(finalPosX, finalPosY, finalPosZ);
      currentTarget.current.set(finalTargetX, finalTargetY, finalTargetZ);
      currentFov.current = targetFov;
    } else {
      // Frame-rate-independent exponential damping (consistent across 60Hz/120Hz)
      const dampAlpha = 1 - Math.exp(-6.5 * Math.min(delta, 0.1));
      currentPos.current.x += (finalPosX - currentPos.current.x) * dampAlpha;
      currentPos.current.y += (finalPosY - currentPos.current.y) * dampAlpha;
      currentPos.current.z += (finalPosZ - currentPos.current.z) * dampAlpha;

      currentTarget.current.x += (finalTargetX - currentTarget.current.x) * dampAlpha;
      currentTarget.current.y += (finalTargetY - currentTarget.current.y) * dampAlpha;
      currentTarget.current.z += (finalTargetZ - currentTarget.current.z) * dampAlpha;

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

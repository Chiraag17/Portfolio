// ============================================================================
// Camera Keyframes — All camera positions as pure data
// ============================================================================

import type { CameraKeyframe } from '@/types/scene';

/**
 * Master list of camera keyframes.
 * The scroll timeline interpolates between these.
 * 
 * Coordinate system:
 * - X: left/right
 * - Y: up/down
 * - Z: forward (negative) / backward (positive)
 * 
 * The intro starts far back on Z, moves forward through the aperture,
 * then into the observatory environment.
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // ═══════════════════════════════════════════════════════════════
  // INTRO SEQUENCE (0.00 – 0.18)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'intro-darkness',
    scrollProgress: 0.0,
    position: [0, 3.5, 36],
    target: [0, 3.5, -2],
    fov: 40,
    easing: 'power2.inOut',
  },
  {
    id: 'intro-approach',
    scrollProgress: 0.06,
    position: [0, 3.5, 18],
    target: [0, 3.5, -2],
    fov: 42,
    easing: 'power1.inOut',
  },
  {
    id: 'intro-aperture-close',
    scrollProgress: 0.10,
    position: [0, 3.5, 8],
    target: [0, 3.5, -2],
    fov: 46,
    easing: 'power2.inOut',
  },
  {
    id: 'intro-pass-through',
    scrollProgress: 0.15,
    position: [0, 3.5, 1],
    target: [0, 3.5, -15],
    fov: 52,
    easing: 'power2.in',
  },
  {
    id: 'intro-exit',
    scrollProgress: 0.18,
    position: [0, 3.5, -4],
    target: [0, 3, -20],
    fov: 50,
    easing: 'power2.out',
  },

  // ═══════════════════════════════════════════════════════════════
  // OBSERVATORY (0.18 – 0.35)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'observatory-enter',
    scrollProgress: 0.22,
    position: [0, 3, -8],
    target: [0, 1, -20],
    fov: 50,
    easing: 'power2.inOut',
  },
  {
    id: 'observatory-overview',
    scrollProgress: 0.30,
    position: [0, 6, -15],
    target: [0, 0, -30],
    fov: 50,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // PROJECTS — BUILD ZONE (0.35 – 0.50)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'projects-build',
    scrollProgress: 0.35,
    position: [-8, 3, -25],
    target: [-12, 1, -32],
    fov: 48,
    easing: 'power2.inOut',
  },
  {
    id: 'projects-build-detail',
    scrollProgress: 0.45,
    position: [-10, 2, -30],
    target: [-12, 1, -35],
    fov: 45,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // PROJECTS — THINK ZONE (0.50 – 0.60)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'projects-think',
    scrollProgress: 0.52,
    position: [8, 3, -32],
    target: [12, 1, -38],
    fov: 48,
    easing: 'power2.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // PROJECTS — SECURE ZONE (0.60 – 0.68)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'projects-secure',
    scrollProgress: 0.62,
    position: [0, 4, -40],
    target: [0, 2, -48],
    fov: 48,
    easing: 'power2.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // EXPERIENCE (0.68 – 0.78)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'experience-enter',
    scrollProgress: 0.70,
    position: [0, 3, -52],
    target: [0, 1.5, -58],
    fov: 50,
    easing: 'power2.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // ABOUT (0.78 – 0.88)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'about-enter',
    scrollProgress: 0.80,
    position: [-5, 2, -60],
    target: [-8, 1.5, -65],
    fov: 50,
    easing: 'power2.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // CONTACT (0.88 – 1.0)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'contact-enter',
    scrollProgress: 0.90,
    position: [0, 2, -68],
    target: [0, 1, -75],
    fov: 50,
    easing: 'power2.inOut',
  },
  {
    id: 'contact-end',
    scrollProgress: 1.0,
    position: [0, 2, -72],
    target: [0, 1, -80],
    fov: 50,
    easing: 'power1.out',
  },
];

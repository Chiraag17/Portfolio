// ============================================================================
// Camera Keyframes — Continuous Six-Section Architectural Journey
// ============================================================================

import type { CameraKeyframe } from '@/types/scene';

/**
 * Master list of camera keyframes mapped intentionally to the six Observatory
 * sections (01 INTRO → 06 EXPLORE).
 *
 * Coordinate system:
 * - X: left (-) / right (+)
 * - Y: up (+) / down (-)
 * - Z: forward (-) / backward (+)
 *
 * Architectural landmarks in the existing 3D scene:
 * - CentralStructure (aperture): [0, 4.5, -2] (rear housing plate at z = -8.8)
 * - BuildPavilion:               [-20, 0, -30]
 * - ThinkPavilion:               [20, 0, -30]
 * - SecureBastion:               [0, 0, -50]
 * - ExploreTerrace:              [0, 0, -65]
 * - ArchFrames:                  z = -20, -48, -75
 * - Rear Boundary Wall:          z = -95
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // ═══════════════════════════════════════════════════════════════
  // 01 — INTRO (0.00 – 0.18): Approach & Pass Through Aperture
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'intro-start',
    scrollProgress: 0.0,
    position: [0, 4.2, 26],
    target: [0, 4.4, -2],
    fov: 38,
    easing: 'power2.inOut',
  },
  {
    id: 'intro-approach',
    scrollProgress: 0.06,
    position: [0, 4.35, 13.5],
    target: [0, 4.45, -2],
    fov: 41,
    easing: 'power1.inOut',
  },
  {
    id: 'intro-aperture',
    scrollProgress: 0.125,
    position: [0, 4.5, -1.5],
    target: [0, 4.2, -24],
    fov: 49,
    easing: 'power2.in',
  },

  // ═══════════════════════════════════════════════════════════════
  // 02 — OBSERVATORY (0.18 – 0.34): Main Hall Reveal & Identity
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'observatory-enter',
    scrollProgress: 0.18,
    position: [0, 4.8, -14.5],
    target: [0, 2.4, -36],
    fov: 47,
    easing: 'power2.out',
  },
  {
    id: 'observatory-overview',
    scrollProgress: 0.28,
    position: [0, 5.4, -19],
    target: [0, 2.2, -42],
    fov: 48,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // 03 — BUILD (0.34 – 0.52): Engineering Projects Pavilion
  // Routed cleanly through the 14m colonnade bay between z=-22 and z=-36
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'build-enter',
    scrollProgress: 0.36,
    position: [-8.5, 4.2, -26.5],
    target: [-20, 2.8, -30],
    fov: 46,
    easing: 'power2.inOut',
  },
  {
    id: 'build-focus',
    scrollProgress: 0.46,
    position: [-12.5, 3.6, -28.5],
    target: [-20, 2.8, -30],
    fov: 44,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // 04 — THINK (0.52 – 0.68): Systems & Architecture Pavilion
  // Symmetric unobstructed sightline across the central runway
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'think-sweep',
    scrollProgress: 0.52,
    position: [0, 4.6, -26],
    target: [10, 2.8, -30],
    fov: 48,
    easing: 'power2.inOut',
  },
  {
    id: 'think-enter',
    scrollProgress: 0.56,
    position: [8.5, 4.2, -26.5],
    target: [20, 2.8, -30],
    fov: 46,
    easing: 'power2.inOut',
  },
  {
    id: 'think-focus',
    scrollProgress: 0.64,
    position: [12.5, 3.6, -28.5],
    target: [20, 2.6, -30],
    fov: 44,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // 05 — SECURE (0.68 – 0.84): Resilience & Depth Bastion
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'secure-enter',
    scrollProgress: 0.72,
    position: [0, 4.2, -37.5],
    target: [0, 2.6, -50],
    fov: 46,
    easing: 'power2.inOut',
  },
  {
    id: 'secure-focus',
    scrollProgress: 0.80,
    position: [-3.2, 3.4, -41.5],
    target: [0, 2.2, -50],
    fov: 44,
    easing: 'power1.inOut',
  },

  // ═══════════════════════════════════════════════════════════════
  // 06 — EXPLORE (0.84 – 1.00): Overlook Terrace & Horizon
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'explore-approach',
    scrollProgress: 0.85,
    position: [-6.4, 4.6, -52],
    target: [0, 2.3, -65],
    fov: 48,
    easing: 'power2.inOut',
  },
  {
    id: 'explore-enter',
    scrollProgress: 0.90,
    position: [-3.2, 4.3, -55.5],
    target: [0, 2.3, -65],
    fov: 46,
    easing: 'power2.inOut',
  },
  {
    id: 'explore-overlook',
    scrollProgress: 1.0,
    position: [0, 4.6, -59.5],
    target: [0, 2.4, -76],
    fov: 48,
    easing: 'power1.out',
  },
];

/** Initial camera framing matching the opening keyframe */
export const INITIAL_CAMERA = CAMERA_KEYFRAMES[0];

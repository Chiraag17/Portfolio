// ============================================================================
// Scene & Camera Types — The Observatory
// ============================================================================

export interface CameraKeyframe {
  /** Unique identifier for this keyframe */
  id: string;
  /** Normalized scroll progress (0–1) where this keyframe is active */
  scrollProgress: number;
  /** Camera world position [x, y, z] */
  position: [number, number, number];
  /** Camera lookAt target [x, y, z] */
  target: [number, number, number];
  /** Field of view in degrees (optional override) */
  fov?: number;
  /** GSAP easing for the segment leading to this keyframe */
  easing?: string;
}

export interface Section {
  /** Unique section identifier */
  id: string;
  /** Display label for navigation */
  label: string;
  /** Section number (01, 02, etc.) */
  index: string;
  /** Concise architectural title for the spatial stop */
  title: string;
  /** Brief one-line orientation note explaining the purpose of this stop */
  subtitle: string;
  /** Scroll progress range [start, end] */
  scrollRange: [number, number];
  /** Camera keyframe ID this section starts at */
  cameraKeyframeId: string;
}

export type DeviceTier = 'high' | 'medium' | 'low';

export interface QualitySettings {
  /** Device pixel ratio range [min, max] */
  dpr: [number, number];
  /** Enable real-time shadows */
  shadows: boolean;
  /** Shadow map resolution */
  shadowMapSize: number;
  /** Active post-processing effects */
  postProcessing: PostEffect[];
  /** Number of atmospheric particles */
  particleCount: number;
  /** Geometry detail multiplier (0–1) */
  geometryDetail: number;
  /** Enable pointer-follow parallax */
  pointerParallax: boolean;
}

export type PostEffect = 'bloom' | 'vignette' | 'dof' | 'noise';

export const QUALITY_PRESETS: Record<DeviceTier, QualitySettings> = {
  high: {
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 1024,
    postProcessing: ['bloom', 'vignette', 'dof', 'noise'],
    particleCount: 350, // Sparse indoor dust motes — further reduced for architectural subtlety
    geometryDetail: 1.0,
    pointerParallax: true,
  },
  medium: {
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 512,
    postProcessing: ['bloom', 'vignette', 'noise'],
    particleCount: 150, // Sparse architectural dust
    geometryDetail: 0.6,
    pointerParallax: true,
  },
  low: {
    dpr: [1, 1],
    shadows: false,
    shadowMapSize: 0,
    postProcessing: ['vignette'],
    particleCount: 40, // Minimal architectural dust
    geometryDetail: 0.3,
    pointerParallax: false,
  },
};

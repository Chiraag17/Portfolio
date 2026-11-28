// ============================================================================
// Store State Types — The Observatory
// ============================================================================

import type { DeviceTier } from './scene';

export interface StoreState {
  // --- Scroll & Navigation ---
  /** Normalized scroll progress (0–1) */
  scrollProgress: number;
  /** Currently active section ID */
  activeSection: string;
  /** Whether the intro sequence has completed */
  introComplete: boolean;
  /** Whether a camera transition is in progress (from nav click) */
  isTransitioning: boolean;

  // --- Device & Quality ---
  /** Detected device performance tier */
  deviceTier: DeviceTier;
  /** Whether user prefers reduced motion */
  reducedMotion: boolean;
  /** Whether the 3D scene has loaded */
  sceneReady: boolean;
  /** Loading progress (0–1) */
  loadingProgress: number;

  // --- Actions ---
  setScrollProgress: (progress: number) => void;
  setActiveSection: (sectionId: string) => void;
  setIntroComplete: (complete: boolean) => void;
  setIsTransitioning: (transitioning: boolean) => void;
  setDeviceTier: (tier: DeviceTier) => void;
  setReducedMotion: (reduced: boolean) => void;
  setSceneReady: (ready: boolean) => void;
  setLoadingProgress: (progress: number) => void;
}

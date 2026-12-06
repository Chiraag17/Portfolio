// ============================================================================
// Store State Types — The Observatory
// ============================================================================

import type { DeviceTier } from './scene';
import type { ProjectId } from './project';
import type { ThinkLensId } from './think';
import type { SecureLensId } from './secure';
import type { ExploreLensId } from './explore';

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
  /** Active project currently open for engineering inspection inside BUILD */
  selectedProjectId: ProjectId | null;
  /** Active analytical lens currently open inside THINK */
  selectedThinkLensId: ThinkLensId | null;
  /** Active defensive lens currently open inside SECURE */
  selectedSecureLensId: SecureLensId | null;
  /** Active exploration lens currently open inside EXPLORE */
  selectedExploreLensId: ExploreLensId | null;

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
  setSelectedProjectId: (projectId: ProjectId | null) => void;
  setSelectedThinkLensId: (lensId: ThinkLensId | null) => void;
  setSelectedSecureLensId: (lensId: SecureLensId | null) => void;
  setSelectedExploreLensId: (lensId: ExploreLensId | null) => void;
  setDeviceTier: (tier: DeviceTier) => void;
  setReducedMotion: (reduced: boolean) => void;
  setSceneReady: (ready: boolean) => void;
  setLoadingProgress: (progress: number) => void;
}

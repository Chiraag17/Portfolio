// ============================================================================
// Zustand Store — The Observatory
// ============================================================================

import { create } from 'zustand';
import type { StoreState } from '@/types/store';

export const useStore = create<StoreState>((set) => ({
  // --- Scroll & Navigation ---
  scrollProgress: 0,
  activeSection: 'intro',
  introComplete: false,
  isTransitioning: false,

  // --- Device & Quality ---
  deviceTier: 'medium',
  reducedMotion: false,
  sceneReady: false,
  loadingProgress: 0,

  // --- Actions ---
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setActiveSection: (sectionId) => set({ activeSection: sectionId }),
  setIntroComplete: (complete) => set({ introComplete: complete }),
  setIsTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
  setDeviceTier: (tier) => set({ deviceTier: tier }),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
  setSceneReady: (ready) => set({ sceneReady: ready }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
}));

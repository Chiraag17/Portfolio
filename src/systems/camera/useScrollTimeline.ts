// ============================================================================
// useScrollTimeline — GSAP ScrollTrigger ↔ ScrollBridge / Zustand bridge
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/store/useStore';
import {
  getSectionAtProgress,
  INTRO_COMPLETE_PROGRESS,
} from '@/data/sections';
import { setScrollBridgeProgress } from './scrollBridge';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Bridges DOM scroll position to the 3D camera and discrete DOM state.
 *
 * Performance architecture:
 * - High-frequency 60fps progress flows into `scrollBridge` (zero React re-renders).
 * - `activeSection` in Zustand is only updated when crossing a section boundary.
 * - `introComplete` flips to `true` once the visitor scrolls through the aperture.
 * - Zustand `scrollProgress` is coarsely quantized (0.05 increments + endpoints)
 *   so non-3D consumers stay informed without triggering 60fps DOM re-renders.
 */
export function useScrollTimeline(scrollContainerSelector = '.scroll-container') {
  const progressRef = useRef(0);

  useEffect(() => {
    let lastSectionId = useStore.getState().activeSection;
    let lastStoreProgress = useStore.getState().scrollProgress;

    const trigger = ScrollTrigger.create({
      trigger: scrollContainerSelector,
      start: 'top top',
      end: 'bottom bottom',
      // Direct 1:1 scroll tracking — CameraRig applies smooth frame-rate-independent damping
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        progressRef.current = progress;

        // 1. 60fps channel for R3F CameraRig, Atmosphere & direct-ref ProgressIndicator
        setScrollBridgeProgress(progress);

        const store = useStore.getState();

        // 2. Discrete section update — only fires when crossing a section boundary
        const section = getSectionAtProgress(progress);
        if (section.id !== lastSectionId) {
          lastSectionId = section.id;
          store.setActiveSection(section.id);
          if (section.id !== 'build' && store.selectedProjectId !== null) {
            store.setSelectedProjectId(null);
          }
          if (section.id !== 'think' && store.selectedThinkLensId !== null) {
            store.setSelectedThinkLensId(null);
          }
          if (section.id !== 'secure' && store.selectedSecureLensId !== null) {
            store.setSelectedSecureLensId(null);
          }
          if (section.id !== 'explore' && store.selectedExploreLensId !== null) {
            store.setSelectedExploreLensId(null);
          }
        }

        // 3. Unlock normal experience atomically upon entering 02 OBSERVATORY
        if (!store.introComplete && progress >= INTRO_COMPLETE_PROGRESS) {
          store.setIntroComplete(true);
        }

        // 4. Coarsely sync Zustand scrollProgress (avoids 60fps store churn)
        const isEndpoint = progress <= 0.002 || progress >= 0.998;
        if (isEndpoint || Math.abs(progress - lastStoreProgress) >= 0.05) {
          lastStoreProgress = progress;
          store.setScrollProgress(progress);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [scrollContainerSelector]);

  return progressRef;
}

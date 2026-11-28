// ============================================================================
// useScrollTimeline — GSAP ScrollTrigger ↔ R3F bridge
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/store/useStore';
import { getSectionAtProgress } from '@/data/sections';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Bridges scroll position to the Zustand store.
 * 
 * This hook creates a ScrollTrigger that tracks the main scroll container
 * and writes normalized progress (0–1) into a mutable ref AND the store.
 * 
 * The store update (for DOM components) is throttled to avoid excessive
 * React re-renders. The ref is updated on every scroll tick for use
 * in useFrame (60fps camera updates).
 * 
 * @param scrollContainerSelector - CSS selector for the scroll container
 * @returns A ref containing the current scroll progress (for useFrame)
 */
export function useScrollTimeline(scrollContainerSelector = '.scroll-container') {
  const progressRef = useRef(0);
  const setScrollProgress = useStore((s) => s.setScrollProgress);
  const setActiveSection = useStore((s) => s.setActiveSection);

  useEffect(() => {
    // Create a dummy target for the ScrollTrigger to tween
    const progressObj = { value: 0 };

    const trigger = ScrollTrigger.create({
      trigger: scrollContainerSelector,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5, // Cinematic lag — higher = smoother
      onUpdate: (self) => {
        const progress = self.progress;
        progressObj.value = progress;
        progressRef.current = progress;

        // Update store (drives DOM updates — React re-renders)
        setScrollProgress(progress);

        // Update active section
        const section = getSectionAtProgress(progress);
        setActiveSection(section.id);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [scrollContainerSelector, setScrollProgress, setActiveSection]);

  return progressRef;
}

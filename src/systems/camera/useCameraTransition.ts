// ============================================================================
// useCameraTransition — Coordinated Camera & Intro Scroll Orchestrator
// ============================================================================

'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/store/useStore';
import { getSectionAtProgress } from '@/data/sections';
import { CAMERA_KEYFRAMES } from './cameraKeyframes';
import { setScrollBridgeProgress } from './scrollBridge';

interface TransitionOptions {
  duration?: number;
  ease?: string;
  onComplete?: () => void;
  /** Whether to mark isTransitioning in store (locks nav clicks during flight) */
  lockNav?: boolean;
}

/**
 * Module-level active transition handle so intro choreography, skip actions,
 * and navigation clicks share a single authoritative tween and never conflict.
 */
let activeTween: gsap.core.Tween | null = null;
let cleanupInterruptListeners: (() => void) | null = null;

function cancelActiveTransition(): void {
  if (activeTween) {
    activeTween.kill();
    activeTween = null;
  }
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
  const store = useStore.getState();
  if (store.isTransitioning) {
    store.setIsTransitioning(false);
  }
}

function getScrollableDistance(): number {
  if (typeof window === 'undefined') return 0;
  const scrollContainer = document.querySelector('.scroll-container');
  if (!scrollContainer) {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  return Math.max(0, scrollContainer.scrollHeight - window.innerHeight);
}

/**
 * Attaches passive user-input listeners so manual scrolling immediately
 * cancels any automated camera tween — the user can never feel trapped.
 */
function attachUserInterruptListeners(onInterrupt?: () => void): () => void {
  const handleInterrupt = () => {
    cancelActiveTransition();
    onInterrupt?.();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (
      e.key === 'ArrowDown' ||
      e.key === 'ArrowUp' ||
      e.key === 'PageDown' ||
      e.key === 'PageUp' ||
      e.key === ' '
    ) {
      handleInterrupt();
    }
  };

  window.addEventListener('wheel', handleInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', handleInterrupt, { passive: true, once: true });
  window.addEventListener('keydown', handleKeyDown, { passive: true });

  return () => {
    window.removeEventListener('wheel', handleInterrupt);
    window.removeEventListener('touchstart', handleInterrupt);
    window.removeEventListener('keydown', handleKeyDown);
  };
}

/**
 * Instantly synchronizes scroll position, scrollBridge, and store state
 * to a target keyframe (used for reduced motion and direct entry).
 */
export function jumpToKeyframeImmediate(keyframeId: string): void {
  if (typeof window === 'undefined') return;
  const keyframe = CAMERA_KEYFRAMES.find((k) => k.id === keyframeId);
  if (!keyframe) return;

  cancelActiveTransition();

  const totalHeight = getScrollableDistance();
  const targetScrollY = keyframe.scrollProgress * totalHeight;

  window.scrollTo({ top: targetScrollY, left: 0, behavior: 'instant' });
  setScrollBridgeProgress(keyframe.scrollProgress);

  const store = useStore.getState();
  if (store.selectedProjectId !== null && !keyframeId.startsWith('build-')) {
    store.setSelectedProjectId(null);
  }
  if (store.selectedThinkLensId !== null && !keyframeId.startsWith('think-')) {
    store.setSelectedThinkLensId(null);
  }
  if (store.selectedSecureLensId !== null && !keyframeId.startsWith('secure-')) {
    store.setSelectedSecureLensId(null);
  }
  if (store.selectedExploreLensId !== null && !keyframeId.startsWith('explore-')) {
    store.setSelectedExploreLensId(null);
  }
  store.setScrollProgress(keyframe.scrollProgress);
  store.setActiveSection(getSectionAtProgress(keyframe.scrollProgress).id);
  ScrollTrigger.update();
}

/**
 * Provides coordinated imperative camera transitions via the master scroll
 * timeline:
 * - `transitionTo`: smooth nav-click flight to any section keyframe
 * - `playIntroApproach`: gentle initial drift framing the central aperture
 * - `enterObservatory`: full cinematic pass-through from aperture to Observatory
 * - `skipIntro`: brisk smooth move directly to Observatory + unlocks navigation
 * - `jumpToKeyframe`: instant arrival (for prefers-reduced-motion / autostart)
 */
export function useCameraTransition() {
  const animateToProgress = useCallback(
    (
      targetProgress: number,
      {
        duration = 1.8,
        ease = 'power2.inOut',
        onComplete,
        lockNav = true,
      }: TransitionOptions = {}
    ) => {
      if (typeof window === 'undefined') return;

      cancelActiveTransition();

      const totalHeight = getScrollableDistance();
      if (totalHeight <= 0) {
        onComplete?.();
        return;
      }

      const targetScrollY = targetProgress * totalHeight;
      const reducedMotion = useStore.getState().reducedMotion;

      if (reducedMotion) {
        window.scrollTo({ top: targetScrollY, left: 0, behavior: 'instant' });
        setScrollBridgeProgress(targetProgress);
        const store = useStore.getState();
        store.setScrollProgress(targetProgress);
        store.setActiveSection(getSectionAtProgress(targetProgress).id);
        ScrollTrigger.update();
        onComplete?.();
        return;
      }

      if (lockNav) {
        useStore.getState().setIsTransitioning(true);
      }

      cleanupInterruptListeners = attachUserInterruptListeners();

      const scrollObj = { y: window.scrollY };
      activeTween = gsap.to(scrollObj, {
        y: targetScrollY,
        duration,
        ease,
        onUpdate: () => {
          window.scrollTo(0, scrollObj.y);
        },
        onComplete: () => {
          activeTween = null;
          if (cleanupInterruptListeners) {
            cleanupInterruptListeners();
            cleanupInterruptListeners = null;
          }
          if (lockNav) {
            useStore.getState().setIsTransitioning(false);
          }
          onComplete?.();
        },
      });
    },
    []
  );

  const transitionTo = useCallback(
    (keyframeId: string, options?: TransitionOptions) => {
      const keyframe = CAMERA_KEYFRAMES.find((k) => k.id === keyframeId);
      if (!keyframe) return;

      // Clear active BUILD, THINK, SECURE, or EXPLORE inspections when navigating via section index
      const store = useStore.getState();
      if (store.selectedProjectId !== null) {
        store.setSelectedProjectId(null);
      }
      if (store.selectedThinkLensId !== null) {
        store.setSelectedThinkLensId(null);
      }
      if (store.selectedSecureLensId !== null) {
        store.setSelectedSecureLensId(null);
      }
      if (store.selectedExploreLensId !== null) {
        store.setSelectedExploreLensId(null);
      }

      // Scale duration subtly by travel distance for consistent architectural pacing
      const totalHeight = getScrollableDistance();
      const currentProgress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      const distance = Math.abs(keyframe.scrollProgress - currentProgress);
      const computedDuration =
        options?.duration ?? Math.max(1.0, Math.min(2.2, 0.9 + distance * 2.2));

      animateToProgress(keyframe.scrollProgress, {
        duration: computedDuration,
        ease: options?.ease ?? 'power2.inOut',
        onComplete: options?.onComplete,
        lockNav: options?.lockNav ?? true,
      });
    },
    [animateToProgress]
  );

  /**
   * Subtle initial approach on load (0.00 -> 0.055) that brings the visitor
   * gently toward the collimator collar while the intro controls appear.
   */
  const playIntroApproach = useCallback(() => {
    const approachKeyframe = CAMERA_KEYFRAMES.find((k) => k.id === 'intro-approach');
    if (!approachKeyframe) return;

    animateToProgress(approachKeyframe.scrollProgress, {
      duration: 2.2,
      ease: 'power1.out',
      lockNav: false,
    });
  }, [animateToProgress]);

  /**
   * Plays / continues the cinematic entrance through the central aperture
   * into the Observatory hall and marks introComplete = true on arrival.
   */
  const enterObservatory = useCallback(() => {
    const observatoryKeyframe = CAMERA_KEYFRAMES.find(
      (k) => k.id === 'observatory-enter'
    );
    if (!observatoryKeyframe) return;

    animateToProgress(observatoryKeyframe.scrollProgress, {
      duration: 2.3,
      ease: 'power2.inOut',
      lockNav: true,
      onComplete: () => {
        setScrollBridgeProgress(observatoryKeyframe.scrollProgress);
        const store = useStore.getState();
        store.setScrollProgress(observatoryKeyframe.scrollProgress);
        store.setActiveSection('observatory');
        store.setIntroComplete(true);
      },
    });
  }, [animateToProgress]);

  /**
   * Immediately but smoothly moves the camera to the Observatory section
   * and completes the intro lifecycle.
   */
  const skipIntro = useCallback(() => {
    const observatoryKeyframe = CAMERA_KEYFRAMES.find(
      (k) => k.id === 'observatory-enter'
    );
    if (!observatoryKeyframe) return;

    const store = useStore.getState();
    if (store.reducedMotion) {
      jumpToKeyframeImmediate('observatory-enter');
      store.setIntroComplete(true);
      return;
    }

    animateToProgress(observatoryKeyframe.scrollProgress, {
      duration: 0.75,
      ease: 'power2.out',
      lockNav: true,
      onComplete: () => {
        setScrollBridgeProgress(observatoryKeyframe.scrollProgress);
        const currentStore = useStore.getState();
        currentStore.setScrollProgress(observatoryKeyframe.scrollProgress);
        currentStore.setActiveSection('observatory');
        currentStore.setIntroComplete(true);
      },
    });
  }, [animateToProgress]);

  const jumpToKeyframe = useCallback((keyframeId: string) => {
    jumpToKeyframeImmediate(keyframeId);
  }, []);

  return {
    transitionTo,
    playIntroApproach,
    enterObservatory,
    skipIntro,
    jumpToKeyframe,
    cancelActiveTransition,
  };
}

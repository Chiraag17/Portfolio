// ============================================================================
// Observatory Client Shell — Orchestrates 3D Canvas, Intro Lifecycle & Spatial Stops
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { SceneCanvas } from '@/components/canvas/SceneCanvas';
import { Navigation } from '@/components/dom/Navigation';
import { ProgressIndicator } from '@/components/dom/ProgressIndicator';
import { Loader } from '@/components/dom/Loader';
import { IntroOverlay } from '@/components/dom/IntroOverlay';
import { SectionOverlay } from '@/components/dom/SectionOverlay';
import { BuildExperience } from '@/components/dom/build/BuildExperience';
import { ThinkExperience } from '@/components/dom/think/ThinkExperience';
import { SecureExperience } from '@/components/dom/secure/SecureExperience';
import { ExploreExperience } from '@/components/dom/explore/ExploreExperience';
import { useScrollTimeline } from '@/systems/camera/useScrollTimeline';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';
import { useDeviceTier } from '@/systems/performance/useDeviceTier';
import { useReducedMotion } from '@/systems/performance/useReducedMotion';
import { useStore } from '@/store/useStore';
import { SECTIONS } from '@/data/sections';

/**
 * Total scrollable travel height in viewport heights (excluding final 100vh).
 * Each section's height is derived directly from its `scrollRange` span so
 * native DOM section landmarks align 1:1 with the camera timeline.
 */
const TOTAL_TRAVEL_VH = 1300;

/**
 * Client shell that orchestrates:
 * - GPU device tier detection & prefers-reduced-motion synchronization
 * - GSAP ScrollTrigger ↔ scrollBridge pipeline
 * - Cinematic opening lifecycle (establishing approach, reduced-motion bypass, ?autostart=1)
 * - Fixed 3D Observatory Canvas
 * - Minimal editorial HUD, intro controls, and spatial orientation overlays
 */
export function ObservatoryShell() {
  useDeviceTier();
  useReducedMotion();
  useScrollTimeline('.scroll-container');

  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const activeSection = useStore((s) => s.activeSection);
  const reducedMotion = useStore((s) => s.reducedMotion);
  const setIntroComplete = useStore((s) => s.setIntroComplete);

  const { playIntroApproach, jumpToKeyframe, cancelActiveTransition } =
    useCameraTransition();

  const openingTriggeredRef = useRef(false);

  // Coordinate the opening lifecycle as soon as the 3D scene is genuinely ready
  useEffect(() => {
    if (!sceneReady || openingTriggeredRef.current) return;
    openingTriggeredRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const autoStart = params.get('autostart') === '1';
    const prefersReduced =
      useStore.getState().reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || autoStart) {
      // Immediately arrive at the Observatory main view without intro camera animation
      jumpToKeyframe('observatory-enter');
      setIntroComplete(true);
      return;
    }

    // If the visitor already scrolled (e.g. browser scroll restoration), respect it
    if (window.scrollY > 40) {
      const totalHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (window.scrollY / totalHeight >= 0.16) {
        setIntroComplete(true);
      }
      return;
    }

    // Gentle restrained establishing drift toward the aperture collar
    const timer = window.setTimeout(() => {
      if (!useStore.getState().introComplete && window.scrollY < 10) {
        playIntroApproach();
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, [sceneReady, jumpToKeyframe, playIntroApproach, setIntroComplete]);

  // If user enables prefers-reduced-motion dynamically during the intro, skip immediately
  useEffect(() => {
    if (!sceneReady || !reducedMotion || introComplete) return;
    jumpToKeyframe('observatory-enter');
    setIntroComplete(true);
  }, [sceneReady, reducedMotion, introComplete, jumpToKeyframe, setIntroComplete]);

  // Ensure any active scroll tween is cleaned up on unmount
  useEffect(() => {
    return () => {
      cancelActiveTransition();
    };
  }, [cancelActiveTransition]);

  return (
    <div
      data-scene-ready={sceneReady ? 'true' : 'false'}
      data-intro-complete={introComplete ? 'true' : 'false'}
      data-active-section={activeSection}
    >
      {/* Honest readiness loader */}
      <Loader />

      {/* Fixed 3D Observatory Canvas */}
      <SceneCanvas />

      {/* Minimal editorial HUD & spatial overlays */}
      <Navigation />
      <ProgressIndicator />
      <IntroOverlay />
      <SectionOverlay />
      <BuildExperience />
      <ThinkExperience />
      <SecureExperience />
      <ExploreExperience />

      {/* Proportional scroll volume mapped 1:1 to SECTIONS.scrollRange */}
      <div className="scroll-container" aria-label="Observatory spatial journey">
        {SECTIONS.map((section, idx) => {
          const span = section.scrollRange[1] - section.scrollRange[0];
          const isLast = idx === SECTIONS.length - 1;
          const heightVh = Math.round(span * TOTAL_TRAVEL_VH) + (isLast ? 100 : 0);

          return (
            <section
              key={section.id}
              id={section.id}
              style={{ height: `${heightVh}vh` }}
              className="relative w-full pointer-events-none"
              aria-label={`${section.index} ${section.label} — ${section.title}`}
            />
          );
        })}
      </div>
    </div>
  );
}

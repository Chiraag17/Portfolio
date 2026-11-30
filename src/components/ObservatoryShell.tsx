// ============================================================================
// Observatory Client Shell — Client-side wrapper for all interactive components
// ============================================================================

'use client';

import { SceneCanvas } from '@/components/canvas/SceneCanvas';
import { Navigation } from '@/components/dom/Navigation';
import { ProgressIndicator } from '@/components/dom/ProgressIndicator';
import { Loader } from '@/components/dom/Loader';
import { useScrollTimeline } from '@/systems/camera/useScrollTimeline';
import { useDeviceTier } from '@/systems/performance/useDeviceTier';
import { useReducedMotion } from '@/systems/performance/useReducedMotion';
import { SECTIONS } from '@/data/sections';

/**
 * Client shell that orchestrates:
 * - Device tier detection
 * - Reduced motion preference
 * - Scroll timeline bridge
 * - Fixed 3D Canvas
 * - Editorial exhibition DOM overlays
 * - Scroll section volume
 */
export function ObservatoryShell() {
  useDeviceTier();
  useReducedMotion();
  useScrollTimeline('.scroll-container');

  return (
    <>
      {/* Loading overlay */}
      <Loader />

      {/* Fixed 3D background */}
      <SceneCanvas />

      {/* DOM overlays */}
      <Navigation />
      <ProgressIndicator />

      {/* Scroll sections */}
      <div className="scroll-container">
        {SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="relative h-[250vh]"
            aria-label={section.label}
          >
            <div className="section-content sticky top-0 flex h-screen items-end justify-center pb-16 pointer-events-none">
              <div className="text-center select-none">
                <span className="block font-mono text-[9px] tracking-[0.3em] text-[#d8c4a6]/60 uppercase">
                  {section.index}
                </span>
                <h2 className="mt-1 text-xl font-light tracking-[0.25em] text-[#ece7e1]/75 uppercase">
                  {section.label}
                </h2>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

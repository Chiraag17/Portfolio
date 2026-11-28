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
 * - Device detection
 * - Reduced motion detection
 * - Scroll timeline bridge
 * - 3D Canvas (fixed background)
 * - DOM overlays (navigation, progress, loader)
 * - Scroll sections (provide height for scrolling)
 */
export function ObservatoryShell() {
  // Initialize core systems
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

      {/* Scroll sections — these create the page height for scrolling */}
      <div className="scroll-container">
        {SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="relative h-[300vh]" // Each section = 3 viewport heights of scroll
            aria-label={section.label}
          >
            <div className="section-content sticky top-0 flex h-screen items-center justify-center">
              {/* Section label — temporary, will be replaced with real content */}
              <div className="text-center">
                <span className="block font-mono text-[10px] tracking-[0.3em] text-[#f5f0eb]/30">
                  {section.index}
                </span>
                <h2 className="mt-2 text-4xl font-extralight tracking-[0.15em] text-[#f5f0eb]/60">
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

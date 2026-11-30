// ============================================================================
// Navigation — Architectural Exhibition Index & Editorial Overlay
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';
import { SECTIONS } from '@/data/sections';

/**
 * Editorial exhibition overlay:
 * - "CHIRAAG MUTUPURI / AI & SYSTEMS ENGINEER" top-left
 * - "THE OBSERVATORY" project title top-right
 * - Exhibition navigation index on the left edge (01 INTRO → 06 EXPLORE)
 * - Restrained "Scroll to explore" cue on the opening view
 *
 * Styled with generous negative space, refined letter-spacing, and subtle champagne accents.
 */
export function Navigation() {
  const activeSection = useStore((s) => s.activeSection);
  const isTransitioning = useStore((s) => s.isTransitioning);
  const scrollProgress = useStore((s) => s.scrollProgress);
  const sceneReady = useStore((s) => s.sceneReady);
  const { transitionTo } = useCameraTransition();

  if (!sceneReady) return null;

  return (
    <>
      {/* ─── Top Left: Practitioner Identity ─── */}
      <header className="fixed left-8 top-8 z-50 select-none">
        <h1 className="text-[11px] font-light tracking-[0.3em] uppercase text-[#ece7e1]/85">
          Chiraag Mutupuri
        </h1>
        <p className="mt-1 text-[9px] font-light tracking-[0.25em] uppercase text-[#ece7e1]/45">
          AI & Systems Engineer
        </p>
      </header>

      {/* ─── Top Right: Exhibition Reference ─── */}
      <aside className="fixed right-8 top-8 z-50 select-none text-right">
        <p className="text-[10px] font-light tracking-[0.28em] uppercase text-[#ece7e1]/55">
          The Observatory
        </p>
        <p className="mt-1 text-[9px] font-light tracking-[0.2em] uppercase text-[#d8c4a6]/60">
          Architectural Foundation
        </p>
      </aside>

      {/* ─── Left Edge: Exhibition Navigation Index ─── */}
      <nav
        className={`fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 transition-opacity duration-700 ${
          scrollProgress > 0.04 ? 'opacity-100' : 'opacity-40 hover:opacity-100'
        }`}
        aria-label="Observatory exhibition index"
      >
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => transitionTo(section.cameraKeyframeId)}
              disabled={isTransitioning}
              className={`group flex items-center gap-3 text-left transition-all duration-300 py-1 ${
                isActive
                  ? 'opacity-100'
                  : 'opacity-35 hover:opacity-75'
              }`}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Navigate to ${section.label}`}
            >
              {/* Index number */}
              <span
                className={`font-mono text-[9px] tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-[#d8c4a6]' : 'text-[#ece7e1]/40'
                }`}
              >
                {section.index}
              </span>

              {/* Section label */}
              <span
                className={`text-[10px] font-light tracking-[0.25em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-[#ece7e1] max-w-[130px]'
                    : 'text-[#ece7e1]/60 max-w-0 group-hover:max-w-[130px]'
                } overflow-hidden whitespace-nowrap`}
              >
                {section.label}
              </span>

              {/* Restrained active indicator rule */}
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive ? 'w-6 bg-[#d8c4a6]/80' : 'w-0 bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ─── Bottom Center: Subtle Editorial Exploration Prompt ─── */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-500 ${
          scrollProgress < 0.06 ? 'opacity-70' : 'opacity-0'
        }`}
      >
        <span className="text-[9px] font-light tracking-[0.35em] uppercase text-[#ece7e1]/50">
          Scroll to Explore
        </span>
        <div className="w-px h-5 bg-gradient-to-b from-[#d8c4a6]/60 to-transparent" />
      </div>
    </>
  );
}

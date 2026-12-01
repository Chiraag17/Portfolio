// ============================================================================
// Navigation — Architectural Exhibition Index & Editorial Overlay
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';
import { SECTIONS } from '@/data/sections';

/**
 * Editorial exhibition overlay:
 * - Top-left: practitioner identity
 * - Top-right: Observatory exhibition title
 * - Left edge (desktop): 6-stop spatial navigation index (01 INTRO → 06 EXPLORE)
 * - Bottom edge (mobile): compact accessible index strip once intro completes
 *
 * Performance & lifecycle:
 * - Zero subscription to high-frequency `scrollProgress` (only discrete state).
 * - Navigation remains inactive/hidden during the cinematic intro so it never
 *   fights the opening camera choreography, then activates cleanly once
 *   `introComplete` becomes true.
 */
export function Navigation() {
  const activeSection = useStore((s) => s.activeSection);
  const isTransitioning = useStore((s) => s.isTransitioning);
  const sceneReady = useStore((s) => s.sceneReady);
  const introComplete = useStore((s) => s.introComplete);
  const { transitionTo } = useCameraTransition();

  if (!sceneReady) return null;

  const activeObj = SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  return (
    <>
      {/* ─── Top Left: Practitioner Identity ─── */}
      <header className="fixed left-5 top-5 sm:left-8 sm:top-8 z-50 select-none pointer-events-none">
        <h1 className="text-[11px] font-light tracking-[0.28em] uppercase text-[#ece7e1]/90 whitespace-nowrap">
          Chiraag Mutupuri
        </h1>
        <p className="mt-1 text-[9px] font-light tracking-[0.24em] uppercase text-[#ece7e1]/50 whitespace-nowrap">
          AI &amp; Systems Engineer
        </p>
      </header>

      {/* ─── Top Right: Exhibition Reference ─── */}
      <aside className="fixed right-5 top-5 sm:right-8 sm:top-8 z-50 select-none text-right pointer-events-none">
        <p className="text-[10px] font-light tracking-[0.26em] uppercase text-[#ece7e1]/65 whitespace-nowrap">
          The Observatory
        </p>
        <p className="mt-1 font-mono text-[9px] tabular-nums tracking-[0.22em] uppercase text-[#d8c4a6]/70 whitespace-nowrap">
          {introComplete ? `${activeObj.index} · ${activeObj.label}` : 'Threshold'}
        </p>
      </aside>

      {/* ─── Desktop Left Edge: Exhibition Navigation Index ─── */}
      <nav
        className={`hidden md:flex fixed left-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-3 transition-opacity duration-700 ${
          introComplete
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Observatory exhibition index"
        aria-hidden={!introComplete}
      >
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => transitionTo(section.cameraKeyframeId)}
              disabled={!introComplete || isTransitioning}
              tabIndex={introComplete ? 0 : -1}
              className={`group flex items-center gap-3 text-left min-h-[36px] py-1 transition-opacity duration-200 focus-visible:outline-1 focus-visible:outline-[#d8c4a6] focus-visible:outline-offset-4 cursor-pointer disabled:cursor-default ${
                isActive ? 'opacity-100' : 'opacity-45 hover:opacity-85'
              }`}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Navigate to ${section.index} ${section.label}`}
            >
              {/* Index number */}
              <span
                className={`font-mono text-[10px] tabular-nums tracking-[0.2em] transition-colors duration-200 ${
                  isActive ? 'text-[#d8c4a6]' : 'text-[#ece7e1]/55'
                }`}
              >
                {section.index}
              </span>

              {/* Section label */}
              <span
                className={`text-[10px] font-light tracking-[0.24em] uppercase transition-all duration-300 overflow-hidden whitespace-nowrap ${
                  isActive
                    ? 'text-[#ece7e1] max-w-[140px]'
                    : 'text-[#ece7e1]/70 max-w-0 group-hover:max-w-[140px] group-focus-visible:max-w-[140px]'
                }`}
              >
                {section.label}
              </span>

              {/* Restrained active indicator rule */}
              <span
                aria-hidden="true"
                className={`block h-px transition-all duration-300 ${
                  isActive ? 'w-6 bg-[#d8c4a6]/85' : 'w-0 bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ─── Mobile Bottom Strip: Compact Spatial Navigation ─── */}
      {introComplete && (
        <nav
          className="flex md:hidden fixed bottom-0 inset-x-0 z-50 items-center justify-around border-t border-[#ece7e1]/10 bg-[#07080a]/92 px-1.5 py-1"
          aria-label="Observatory mobile navigation"
        >
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            const mobileLabel =
              section.id === 'observatory' ? 'HALL' : section.label;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => transitionTo(section.cameraKeyframeId)}
                disabled={isTransitioning}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Navigate to ${section.index} ${section.label}`}
                className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] px-1 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#d8c4a6] ${
                  isActive ? 'text-[#d8c4a6]' : 'text-[#ece7e1]/50 hover:text-[#ece7e1]/85'
                }`}
              >
                <span className="font-mono text-[10px] tabular-nums tracking-[0.12em]">
                  {section.index}
                </span>
                <span className="mt-0.5 text-[8px] font-light tracking-[0.08em] uppercase whitespace-nowrap">
                  {mobileLabel}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      {/* ─── Subtle Scroll Invitation on Observatory Landing (Desktop) ─── */}
      <div
        className={`hidden md:flex fixed bottom-3 left-1/2 -translate-x-1/2 z-40 flex-col items-center gap-1.5 pointer-events-none transition-opacity duration-500 ${
          introComplete && activeSection === 'observatory' ? 'opacity-60' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <span className="text-[9px] font-light tracking-[0.32em] uppercase text-[#ece7e1]/55">
          Scroll to Traverse
        </span>
      </div>
    </>
  );
}

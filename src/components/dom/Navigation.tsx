// ============================================================================
// Navigation & Persistent UI Overlay
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';
import { SECTIONS } from '@/data/sections';

/**
 * Editorial navigation overlay:
 * - "CHIRAAG MUTUPURI" branding top-left
 * - "THE OBSERVATORY" subtitle top-right
 * - Zone navigation on the left edge
 * - "Scroll to explore" cue on the intro screen
 */
export function Navigation() {
  const activeSection = useStore((s) => s.activeSection);
  const isTransitioning = useStore((s) => s.isTransitioning);
  const scrollProgress = useStore((s) => s.scrollProgress);
  const sceneReady = useStore((s) => s.sceneReady);
  const { transitionTo } = useCameraTransition();

  // Hide while the initial loading screen is active
  if (!sceneReady) return null;

  return (
    <>
      {/* ─── Top Left: Name & Identity ─── */}
      <header className="fixed left-8 top-8 z-50 select-none">
        <h1 className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#f5f0eb]/80">
          Chiraag Mutupuri
        </h1>
        <p className="mt-1 text-[9px] font-mono tracking-[0.25em] uppercase text-[#f5f0eb]/40">
          AI & Systems Engineer
        </p>
      </header>

      {/* ─── Top Right: Project Title ─── */}
      <div className="fixed right-8 top-8 z-50 select-none text-right">
        <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#f5f0eb]/50">
          The Observatory
        </p>
        <p className="mt-1 text-[9px] font-light tracking-[0.2em] text-[#ffd6a5]/70">
          Phase 1 Foundation
        </p>
      </div>

      {/* ─── Left Edge: Section & Zone Navigation ─── */}
      <nav
        className={`fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5 transition-opacity duration-700 ${
          scrollProgress > 0.05 ? 'opacity-100' : 'opacity-40 hover:opacity-100'
        }`}
        aria-label="Observatory navigation"
      >
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => transitionTo(section.cameraKeyframeId)}
              disabled={isTransitioning}
              className={`group flex items-center gap-3 text-left transition-all duration-300 ${
                isActive
                  ? 'opacity-100'
                  : 'opacity-40 hover:opacity-80'
              }`}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Navigate to ${section.label}`}
            >
              {/* Section number */}
              <span
                className={`font-mono text-[10px] tracking-widest transition-colors duration-300 ${
                  isActive ? 'text-[#ffd6a5]' : 'text-[#f5f0eb]/60'
                }`}
              >
                {section.index}
              </span>

              {/* Section label */}
              <span
                className={`text-[11px] font-light tracking-[0.2em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-[#f5f0eb] max-w-[120px]'
                    : 'text-[#f5f0eb]/60 max-w-0 group-hover:max-w-[120px]'
                } overflow-hidden whitespace-nowrap`}
              >
                {section.label}
              </span>

              {/* Active indicator line */}
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive ? 'w-8 bg-[#ffd6a5]' : 'w-0 bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* ─── Bottom Center: Scroll Prompt (fades out once user scrolls) ─── */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-500 ${
          scrollProgress < 0.08 ? 'opacity-80' : 'opacity-0'
        }`}
      >
        <span className="font-mono text-[9px] tracking-[0.35em] uppercase text-[#f5f0eb]/50">
          Scroll to Explore
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-[#ffd6a5]/80 to-transparent animate-pulse" />
      </div>
    </>
  );
}

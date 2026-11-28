// ============================================================================
// Navigation — Minimal persistent overlay
// ============================================================================

'use client';

import { useStore } from '@/store/useStore';
import { useCameraTransition } from '@/systems/camera/useCameraTransition';
import { SECTIONS } from '@/data/sections';

/**
 * Minimal navigation overlay.
 * - Positioned fixed on the left side
 * - Shows section numbers and labels
 * - Active section is highlighted
 * - Clicking triggers a smooth camera transition
 * 
 * Design: editorial, typographic, not a conventional navbar.
 */
export function Navigation() {
  const activeSection = useStore((s) => s.activeSection);
  const isTransitioning = useStore((s) => s.isTransitioning);
  const scrollProgress = useStore((s) => s.scrollProgress);
  const { transitionTo } = useCameraTransition();

  // Hide nav during early intro
  if (scrollProgress < 0.12) return null;

  return (
    <nav
      className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5"
      aria-label="Site navigation"
    >
      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => transitionTo(section.cameraKeyframeId)}
            disabled={isTransitioning}
            className={`group flex items-center gap-3 text-left transition-all duration-500 ${
              isActive
                ? 'opacity-100'
                : 'opacity-30 hover:opacity-70'
            }`}
            aria-current={isActive ? 'true' : undefined}
            aria-label={`Navigate to ${section.label}`}
          >
            {/* Section number */}
            <span
              className={`font-mono text-[10px] tracking-widest transition-colors duration-500 ${
                isActive ? 'text-[#f5f0eb]' : 'text-[#f5f0eb]/50'
              }`}
            >
              {section.index}
            </span>

            {/* Section label — expands on hover/active */}
            <span
              className={`text-[11px] font-light tracking-[0.2em] uppercase transition-all duration-500 ${
                isActive
                  ? 'text-[#f5f0eb] max-w-[100px]'
                  : 'text-[#f5f0eb]/50 max-w-0 group-hover:max-w-[100px]'
              } overflow-hidden whitespace-nowrap`}
            >
              {section.label}
            </span>

            {/* Active indicator line */}
            <span
              className={`block h-px transition-all duration-500 ${
                isActive ? 'w-8 bg-[#f5f0eb]' : 'w-0 bg-transparent'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}

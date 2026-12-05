// ============================================================================
// ThinkDiagram — Clean CSS/SVG Architectural System Flow Renderer
// ============================================================================

'use client';

import type { ThinkDiagramStep } from '@/types/think';

interface ThinkDiagramProps {
  steps: ThinkDiagramStep[];
  caption: string;
  isLoop?: boolean;
}

/**
 * Renders schematic engineering diagrams across 04 / THINK without heavy
 * graphics or decorative clutter. Automatically adapts from multi-column
 * horizontal alignment on desktop to crisp vertical flow on mobile, with an
 * optional closed-loop feedback path when `isLoop` is enabled.
 */
export function ThinkDiagram({
  steps,
  caption,
  isLoop = false,
}: ThinkDiagramProps) {
  const count = steps.length;
  const desktopCols =
    count <= 4
      ? 'lg:grid-cols-4'
      : count === 5
        ? 'lg:grid-cols-5'
        : 'lg:grid-cols-7';

  return (
    <figure className="border border-[#9eb2cc]/22 bg-[#080b12]/88 p-3.5 sm:p-4">
      <figcaption className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[#9eb2cc]/80 mb-3">
        <span>{caption}</span>
        {isLoop && (
          <span className="shrink-0 text-[#c8d6ea]/75 border border-[#9eb2cc]/30 px-2 py-0.5">
            Closed Loop ↺
          </span>
        )}
      </figcaption>

      <ol
        className={`grid grid-cols-1 sm:grid-cols-2 ${desktopCols} gap-2`}
      >
        {steps.map((step, idx) => (
          <li
            key={step.id}
            className="relative flex flex-col justify-between border border-[#9eb2cc]/24 bg-[#0b1019]/90 px-3 py-2.5 min-w-0"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-mono text-[9px] tabular-nums text-[#9eb2cc]/80">
                0{idx + 1}
              </span>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:inline font-mono text-[10px] text-[#9eb2cc]/55"
                >
                  →
                </span>
              )}
              {idx === steps.length - 1 && isLoop && (
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-[#c8d6ea]"
                >
                  ↺
                </span>
              )}
            </div>

            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1] break-words">
              {step.label}
            </p>
            {step.sublabel && (
              <p className="mt-1 text-[11px] font-light leading-snug text-[#ece7e1]/62">
                {step.sublabel}
              </p>
            )}
          </li>
        ))}
      </ol>

      {isLoop && (
        <div
          aria-hidden="true"
          className="mt-2.5 flex items-center gap-2 text-[#9eb2cc]/75"
        >
          <svg
            viewBox="0 0 24 12"
            className="w-4 h-2.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M22 2v6H3" />
            <path d="M6 5L3 8l3 3" />
          </svg>
          <span className="font-mono text-[9px] tracking-[0.18em] uppercase">
            Failure signals feed back into Build / Test for iteration
          </span>
        </div>
      )}
    </figure>
  );
}

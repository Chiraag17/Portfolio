// ============================================================================
// ExploreDiagram — Open Research & Experimentation Flow Renderer
// ============================================================================

'use client';

import type { ExploreDiagramStep } from '@/types/explore';

interface ExploreDiagramProps {
  steps: ExploreDiagramStep[];
  caption: string;
  isLoop?: boolean;
}

/**
 * Renders schematic research & hypothesis sequences inside 06 / EXPLORE.
 * Emphasizes open trajectory framing and responsive stacking with zero
 * horizontal overflow.
 */
export function ExploreDiagram({
  steps,
  caption,
  isLoop = false,
}: ExploreDiagramProps) {
  const count = steps.length;
  const desktopCols =
    count <= 4
      ? 'lg:grid-cols-4'
      : count === 5
        ? 'lg:grid-cols-5'
        : 'lg:grid-cols-6';

  return (
    <figure className="border-t border-b border-[#d8cab4]/26 bg-[#07090f]/82 px-3.5 py-3.5 sm:px-4 sm:py-4">
      <figcaption className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[#d8cab4]/85 mb-3">
        <span>{caption}</span>
        {isLoop && (
          <span className="shrink-0 text-[#d8cab4] border border-[#d8cab4]/35 px-2 py-0.5">
            Ongoing Cycle ↺
          </span>
        )}
      </figcaption>

      <ol className={`grid grid-cols-1 sm:grid-cols-2 ${desktopCols} gap-2`}>
        {steps.map((step, idx) => (
          <li
            key={step.id}
            className="flex flex-col justify-between border border-[#b8c3d4]/18 bg-[#090c14]/78 px-3 py-2.5 min-w-0"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-mono text-[9px] tabular-nums text-[#d8cab4]/80">
                0{idx + 1}
              </span>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:inline font-mono text-[10px] text-[#b8c3d4]/50"
                >
                  →
                </span>
              )}
              {idx === steps.length - 1 && isLoop && (
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-[#d8cab4]"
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
          className="mt-2.5 flex items-center gap-2 text-[#d8cab4]/80"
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
            Each discovered boundary opens the next engineering question
          </span>
        </div>
      )}
    </figure>
  );
}

// ============================================================================
// SecureDiagram — Defensive Architecture & Signal Boundary Schematic Renderer
// ============================================================================

'use client';

import type { SecureDiagramStep } from '@/types/secure';

interface SecureDiagramProps {
  steps: SecureDiagramStep[];
  caption: string;
  isLoop?: boolean;
}

/**
 * Renders schematic defensive engineering flows inside 05 / SECURE.
 * Adapts cleanly from desktop multi-column layout to single-column vertical flow
 * on mobile viewports (`390x844`) with zero horizontal clipping.
 */
export function SecureDiagram({
  steps,
  caption,
  isLoop = false,
}: SecureDiagramProps) {
  const count = steps.length;
  const desktopCols =
    count <= 4
      ? 'lg:grid-cols-4'
      : count === 5
        ? 'lg:grid-cols-5'
        : 'lg:grid-cols-6';

  return (
    <figure className="border border-[#93acc8]/24 bg-[#070a10]/90 p-3.5 sm:p-4">
      <figcaption className="flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]/85 mb-3">
        <span>{caption}</span>
        {isLoop && (
          <span className="shrink-0 text-[#c8d6ea]/85 border border-[#93acc8]/35 px-2 py-0.5">
            Recovery Loop ↺
          </span>
        )}
      </figcaption>

      <ol className={`grid grid-cols-1 sm:grid-cols-2 ${desktopCols} gap-2`}>
        {steps.map((step, idx) => {
          const isGateOrAnomaly =
            step.id === 'boundary' ||
            step.id === 'anomaly' ||
            step.id === 'isolate';
          return (
            <li
              key={step.id}
              className={`relative flex flex-col justify-between border px-3 py-2.5 min-w-0 ${
                isGateOrAnomaly
                  ? 'border-[#d4a882]/45 bg-[#100e10]/85'
                  : 'border-[#93acc8]/22 bg-[#0a0e16]/90'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className={`font-mono text-[9px] tabular-nums ${
                    isGateOrAnomaly ? 'text-[#d4a882]' : 'text-[#93acc8]/80'
                  }`}
                >
                  0{idx + 1}
                </span>
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline font-mono text-[10px] text-[#93acc8]/55"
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
          );
        })}
      </ol>

      {isLoop && (
        <div
          aria-hidden="true"
          className="mt-2.5 flex items-center gap-2 text-[#93acc8]/80"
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
            Verified post-failure lessons strengthen boundaries before resumption
          </span>
        </div>
      )}
    </figure>
  );
}

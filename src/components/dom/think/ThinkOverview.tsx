// ============================================================================
// ThinkOverview — Systems Analysis Chamber Overview inside 04 / THINK
// ============================================================================

'use client';

import { motion } from 'framer-motion';
import { THINK_LENSES } from '@/data/think';
import type { ThinkLensId } from '@/types/think';

interface ThinkOverviewProps {
  onSelectLens: (id: ThinkLensId) => void;
  reducedMotion: boolean;
}

/**
 * Analytical overview for 04 / THINK — Systems & Architecture.
 *
 * Intentionally differs from 03 / BUILD:
 * - Uses a unified 5-column architectural ledger separated by 1px hairline
 *   dividers rather than project cards.
 * - Emphasizes engineering reasoning (`Reasoning > Technology Lists`) and
 *   highlights 03 DECIDE as the central trade-off lens.
 * - Anchored cleanly on desktop so the cool-lit ThinkPavilion remains framed
 *   above, and transforms into a vertical analytical flow on mobile (< md).
 */
export function ThinkOverview({
  onSelectLens,
  reducedMotion,
}: ThinkOverviewProps) {
  return (
    <motion.div
      key="think-overview"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-4 top-20 bottom-16 md:inset-x-auto md:top-auto md:left-40 lg:left-44 md:right-12 md:bottom-7 z-30 flex flex-col justify-end pointer-events-none"
    >
      <div className="pointer-events-auto max-h-full overflow-y-auto overscroll-contain md:overflow-visible pr-0.5 md:pr-0">
        {/* ─── Analytical Chamber Header ─── */}
        <div className="mb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-l border-[#9eb2cc]/70 pl-3.5 py-0.5 bg-[#07090f]/74 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#c8d6ea]">
              <span>04 / Think</span>
              <span aria-hidden="true" className="text-[#ece7e1]/30">
                ·
              </span>
              <span className="text-[#9eb2cc]/80">Systems Analysis Chamber</span>
            </div>
            <h2 className="mt-0.5 text-base sm:text-lg font-light tracking-[0.22em] uppercase text-[#ece7e1]">
              Systems &amp; Architecture
            </h2>
            <p className="mt-0.5 text-xs font-light leading-relaxed text-[#ece7e1]/75">
              How I approach complex engineering problems.
            </p>
          </div>

          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#9eb2cc]/80 border border-[#9eb2cc]/25 bg-[#080b12]/80 px-2.5 py-1 self-start sm:self-auto">
            Reasoning &gt; Technology Lists
          </p>
        </div>

        {/* ─── Unified 5-Stage Architectural Ledger (Not Cards) ─── */}
        <div
          role="list"
          aria-label="Engineering thinking lenses"
          className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#9eb2cc]/18 border border-[#9eb2cc]/28 bg-[#07090f]/88 backdrop-blur-[2px]"
        >
          {THINK_LENSES.map((lens) => {
            const isCore = lens.id === 'decide';
            return (
              <button
                key={lens.id}
                type="button"
                role="listitem"
                onClick={() => onSelectLens(lens.id)}
                aria-label={`Inspect ${lens.number} ${lens.title}: ${lens.question}`}
                className={`group relative flex flex-col justify-between text-left p-4 sm:p-4 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#c8d6ea] focus-visible:outline-offset-[-2px] cursor-pointer ${
                  isCore
                    ? 'bg-[#0c111b]/90 hover:bg-[#101724]'
                    : 'hover:bg-[#0b0f18]/92'
                }`}
              >
                {isCore && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#c8d6ea]/75"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#9eb2cc]">
                      {lens.number}
                    </span>
                    {isCore && (
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-[#c8d6ea]/90 border border-[#9eb2cc]/35 px-1.5 py-0.5">
                        Trade-offs
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-sm font-light tracking-[0.2em] uppercase text-[#ece7e1] group-hover:text-white transition-colors">
                    {lens.title}
                  </h3>

                  <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/72">
                    {lens.question}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-[#9eb2cc]/12 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-[0.08em] text-[#9eb2cc]/75 truncate">
                    {lens.shortCue}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c8d6ea]/80 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

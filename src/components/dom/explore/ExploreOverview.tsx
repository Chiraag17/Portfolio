// ============================================================================
// ExploreOverview — Open Research Deck Overview inside 06 / EXPLORE
// ============================================================================

'use client';

import { motion } from 'framer-motion';
import { EXPLORE_LENSES } from '@/data/explore';
import type { ExploreLensId } from '@/types/explore';
import { HorizonSignalMotif } from './ExploreMotif';

interface ExploreOverviewProps {
  onSelectLens: (id: ExploreLensId) => void;
  reducedMotion: boolean;
}

/**
 * Asymmetric open-horizon overview for 06 / EXPLORE — Engineering Curiosity.
 *
 * Distinct from THINK and SECURE:
 * - Emphasizes open research questions rather than mastered skills.
 * - Features the HorizonSignalMotif (`Current Signal: Stateful AI Systems`)
 *   alongside an open-top trajectory ledger (`01 QUESTION` -> `05 NEXT ↺`).
 * - Leaves generous upper space so ExploreTerrace's cantilevered horizon visor
 *   and vertical mast remain framed against the distant Observatory wall.
 */
export function ExploreOverview({
  onSelectLens,
  reducedMotion,
}: ExploreOverviewProps) {
  return (
    <motion.div
      key="explore-overview"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-4 top-20 bottom-16 md:inset-x-auto md:top-auto md:left-40 lg:left-44 md:right-12 md:bottom-7 z-30 flex flex-col justify-end pointer-events-none"
    >
      <div className="pointer-events-auto max-h-full overflow-y-auto overscroll-contain md:overflow-visible pr-0.5 md:pr-0">
        {/* ─── Asymmetric Research Deck Header & Current Signal ─── */}
        <div className="mb-3.5 flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 bg-[#06070b]/72 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none">
          <div className="border-l border-[#d8cab4]/65 pl-3.5 py-0.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8cab4]">
              <span>06 / Explore</span>
              <span aria-hidden="true" className="text-[#ece7e1]/30">
                ·
              </span>
              <span className="text-[#b8c3d4]/85">Research Deck</span>
            </div>
            <h2 className="mt-0.5 text-base sm:text-lg font-light tracking-[0.22em] uppercase text-[#ece7e1]">
              Engineering Curiosity
            </h2>
            <p className="mt-0.5 text-xs font-light leading-relaxed text-[#ece7e1]/82">
              What I am investigating beyond what I already know.
            </p>
            <p className="mt-0.5 text-[11px] font-light italic text-[#b8c3d4]/75">
              The next useful question is often more valuable than the next technology.
            </p>
          </div>

          <HorizonSignalMotif activeStepIndex={0} reducedMotion={reducedMotion} />
        </div>

        {/* ─── Open-Top Cyclical Trajectory Ledger ─── */}
        <div
          role="list"
          aria-label="Exploration loop stages"
          className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#b8c3d4]/16 border-t border-b border-[#d8cab4]/32 bg-[#06080d]/86 backdrop-blur-[2px]"
        >
          {EXPLORE_LENSES.map((lens) => {
            const isCycle = lens.id === 'next';
            return (
              <button
                key={lens.id}
                type="button"
                role="listitem"
                onClick={() => onSelectLens(lens.id)}
                aria-label={`Open ${lens.number} ${lens.title}: ${lens.question}`}
                className="group relative flex flex-col justify-between text-left p-4 hover:bg-[#0b0e16]/90 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#d8cab4] focus-visible:outline-offset-[-2px] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#d8cab4]/90">
                      {lens.number}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.16em] uppercase text-[#b8c3d4]/65">
                      {isCycle ? 'Loop ↺' : 'Inquiry'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-light tracking-[0.2em] uppercase text-[#ece7e1] group-hover:text-white transition-colors">
                    {lens.title}
                  </h3>

                  <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/72">
                    {lens.question}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-[#b8c3d4]/12 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-[0.08em] text-[#b8c3d4]/80 truncate">
                    {lens.shortCue}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8cab4]/85 group-hover:translate-x-0.5 transition-transform">
                    {isCycle ? '↺' : '→'}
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

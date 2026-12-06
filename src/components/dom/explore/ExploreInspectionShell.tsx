// ============================================================================
// ExploreInspectionShell — Open Research Chamber Frame inside 06 / EXPLORE
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPLORE_LENSES } from '@/data/explore';
import type { ExploreLens, ExploreLensId } from '@/types/explore';
import { ExplorationLoopTrack, HorizonSignalMotif } from './ExploreMotif';
import {
  DiscoverPanel,
  ExperimentPanel,
  HypothesisPanel,
  NextPanel,
  QuestionPanel,
} from './ExploreStagePanels';

interface ExploreInspectionShellProps {
  lens: ExploreLens;
  onSelectLens: (id: ExploreLensId) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

/**
 * Focused research inspection enclosure for 06 / EXPLORE:
 * - Breadcrumb orientation (`06 / Explore / 03 · Experiment`) + `← Back to Explore`
 * - Interactive ExplorationLoopTrack showing progression and cycle-back to Question
 * - Left desktop / mobile 2x3 rail + cyclical Previous / Next steppers
 */
export function ExploreInspectionShell({
  lens,
  onSelectLens,
  onClose,
  reducedMotion,
}: ExploreInspectionShellProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const currentIdx = EXPLORE_LENSES.findIndex((l) => l.id === lens.id);
  const prevLens = currentIdx > 0 ? EXPLORE_LENSES[currentIdx - 1] : null;
  const nextLens =
    currentIdx >= 0 && currentIdx < EXPLORE_LENSES.length - 1
      ? EXPLORE_LENSES[currentIdx + 1]
      : null;

  useEffect(() => {
    regionRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      ref={regionRef}
      tabIndex={-1}
      key="explore-inspection-shell"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      role="region"
      aria-label={`06 EXPLORE — ${lens.title}`}
      className="fixed inset-x-3 top-[4.75rem] bottom-14 md:inset-x-auto md:left-40 lg:left-44 md:right-12 md:top-20 md:bottom-7 z-30 flex flex-col border border-[#d8cab4]/26 bg-[#06080d]/92 backdrop-blur-sm pointer-events-auto outline-none"
    >
      {/* ─── Orientation Breadcrumb Header ─── */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#b8c3d4]/16">
        <div
          aria-label="Current exploration path"
          className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase"
        >
          <span className="text-[#ece7e1]/50">06 / Explore</span>
          <span aria-hidden="true" className="text-[#ece7e1]/28">
            /
          </span>
          <span className="text-[#d8cab4]">
            {lens.number} · {lens.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#ece7e1]/75 hover:text-[#d8cab4] border border-transparent hover:border-[#d8cab4]/25 transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4]"
        >
          ← Back to Explore
        </button>
      </header>

      {/* ─── Interactive Cyclical Exploration Loop Strip ─── */}
      <ExplorationLoopTrack
        activeLensId={lens.id}
        onSelectLens={onSelectLens}
        reducedMotion={reducedMotion}
      />

      <div className="flex flex-col md:flex-row flex-1 min-h-0">
        {/* ─── Lens Navigation Rail (2x3 Grid Mobile / Vertical Desktop) ─── */}
        <nav
          aria-label="Engineering curiosity lenses"
          className="shrink-0 border-b md:border-b-0 md:border-r border-[#b8c3d4]/14 bg-[#05070c]/70 md:w-52 p-2.5 sm:p-3 md:p-5 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-1 md:gap-1.5"
        >
          <p className="hidden md:block mb-2 font-mono text-[9px] tracking-[0.26em] uppercase text-[#d8cab4]/80">
            Inquiry Cycle
          </p>
          {EXPLORE_LENSES.map((item) => {
            const isActive = item.id === lens.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLens(item.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex items-center gap-2 text-left px-2.5 md:px-3 py-1.5 md:py-2 min-h-[38px] md:min-h-[40px] border transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
                  isActive
                    ? 'border-[#d8cab4]/55 bg-[#d8cab4]/10 text-[#ece7e1]'
                    : 'border-transparent hover:border-[#b8c3d4]/20 text-[#ece7e1]/58 hover:text-[#ece7e1]/90'
                }`}
              >
                <span
                  className={`font-mono text-[9px] md:text-[10px] tabular-nums ${
                    isActive ? 'text-[#d8cab4]' : 'text-[#ece7e1]/40'
                  }`}
                >
                  {item.number}
                </span>
                <span className="text-[10px] md:text-[11px] font-light tracking-[0.14em] uppercase whitespace-nowrap">
                  {item.title}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onSelectLens('question')}
            aria-label="Restart cyclical loop at 01 Question"
            className={`md:hidden flex items-center gap-2 text-left px-2.5 py-1.5 min-h-[38px] border transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
              lens.id === 'next'
                ? 'border-[#d8cab4]/50 bg-[#d8cab4]/10 text-[#d8cab4]'
                : 'border-[#b8c3d4]/14 text-[#b8c3d4]/70 hover:text-[#d8cab4]'
            }`}
          >
            <span className="font-mono text-[9px] text-[#d8cab4]">↺ 01</span>
            <span className="text-[10px] font-light tracking-[0.14em] uppercase whitespace-nowrap">
              Cycle
            </span>
          </button>

          <div className="hidden md:block mt-auto pt-4 border-t border-[#b8c3d4]/12">
            <HorizonSignalMotif
              activeStepIndex={currentIdx >= 0 ? currentIdx : 0}
              reducedMotion={reducedMotion}
              compact
            />
          </div>
        </nav>

        {/* ─── Stage Content & Cyclical Stepper ─── */}
        <div className="flex-1 flex flex-col min-h-0 justify-between overflow-y-auto overscroll-contain p-4 sm:p-5 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={lens.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              {lens.id === 'question' && <QuestionPanel lens={lens} />}
              {lens.id === 'hypothesis' && <HypothesisPanel lens={lens} />}
              {lens.id === 'experiment' && <ExperimentPanel lens={lens} />}
              {lens.id === 'discover' && <DiscoverPanel lens={lens} />}
              {lens.id === 'next' && (
                <NextPanel
                  lens={lens}
                  onRestartLoop={() => onSelectLens('question')}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Sequential + Cyclical Lens Stepper */}
          <div className="mt-5 pt-3.5 border-t border-[#b8c3d4]/14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => prevLens && onSelectLens(prevLens.id)}
              disabled={!prevLens}
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#ece7e1]/75 hover:text-[#d8cab4] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#d8cab4]"
            >
              {prevLens ? `← ${prevLens.number} ${prevLens.title}` : '← Previous'}
            </button>

            <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-[#ece7e1]/45">
              {lens.number} / 0{EXPLORE_LENSES.length}
            </span>

            <button
              type="button"
              onClick={() =>
                onSelectLens(nextLens ? nextLens.id : 'question')
              }
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8cab4] hover:text-[#ece7e1] cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#d8cab4]"
            >
              {nextLens
                ? `${nextLens.number} ${nextLens.title} →`
                : '↺ 01 Question'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

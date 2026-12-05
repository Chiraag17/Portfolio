// ============================================================================
// ThinkInspectionShell — Focused Analytical Lens Frame inside 04 / THINK
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { THINK_LENSES } from '@/data/think';
import type { ThinkLens, ThinkLensId } from '@/types/think';
import {
  ArchitectPanel,
  DecidePanel,
  DecomposePanel,
  EvolvePanel,
  ValidatePanel,
} from './ThinkStagePanels';

interface ThinkInspectionShellProps {
  lens: ThinkLens;
  onSelectLens: (id: ThinkLensId) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

/**
 * Shared analytical inspection frame for 04 / THINK:
 * - Breadcrumb orientation (`04 / Think / 03 · Decide`) + `← Back to Think`
 * - Five-lens navigation index (vertical rail on desktop, wrapped grid on mobile)
 * - Sequential Previous / Next lens steppers
 */
export function ThinkInspectionShell({
  lens,
  onSelectLens,
  onClose,
  reducedMotion,
}: ThinkInspectionShellProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const currentIdx = THINK_LENSES.findIndex((l) => l.id === lens.id);
  const prevLens = currentIdx > 0 ? THINK_LENSES[currentIdx - 1] : null;
  const nextLens =
    currentIdx >= 0 && currentIdx < THINK_LENSES.length - 1
      ? THINK_LENSES[currentIdx + 1]
      : null;

  useEffect(() => {
    regionRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      ref={regionRef}
      tabIndex={-1}
      key="think-inspection-shell"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      role="region"
      aria-label={`04 THINK — ${lens.title}`}
      className="fixed inset-x-3 top-[4.75rem] bottom-14 md:inset-x-auto md:left-40 lg:left-44 md:right-12 md:top-20 md:bottom-7 z-30 flex flex-col border border-[#9eb2cc]/26 bg-[#07090f]/93 backdrop-blur-sm pointer-events-auto outline-none"
    >
      {/* ─── Orientation Breadcrumb Header ─── */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#9eb2cc]/18">
        <div
          aria-label="Current analytical path"
          className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase"
        >
          <span className="text-[#ece7e1]/50">04 / Think</span>
          <span aria-hidden="true" className="text-[#ece7e1]/28">
            /
          </span>
          <span className="text-[#c8d6ea]">
            {lens.number} · {lens.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#ece7e1]/75 hover:text-[#c8d6ea] border border-transparent hover:border-[#9eb2cc]/25 transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
        >
          ← Back to Think
        </button>
      </header>

      <div className="flex flex-col md:flex-row flex-1 min-h-0">
        {/* ─── Lens Navigation Rail ─── */}
        <nav
          aria-label="Systems and architecture lenses"
          className="shrink-0 border-b md:border-b-0 md:border-r border-[#9eb2cc]/16 bg-[#06080e]/70 md:w-52 p-2.5 sm:p-3 md:p-5 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-1 md:gap-1.5"
        >
          <p className="hidden md:block mb-2 font-mono text-[9px] tracking-[0.26em] uppercase text-[#9eb2cc]/80">
            Analytical Lenses
          </p>
          {THINK_LENSES.map((item) => {
            const isActive = item.id === lens.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLens(item.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex items-center gap-2 text-left px-2.5 md:px-3 py-1.5 md:py-2 min-h-[38px] md:min-h-[40px] border transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                  isActive
                    ? 'border-[#c8d6ea]/55 bg-[#c8d6ea]/10 text-[#ece7e1]'
                    : 'border-transparent hover:border-[#9eb2cc]/20 text-[#ece7e1]/58 hover:text-[#ece7e1]/90'
                }`}
              >
                <span
                  className={`font-mono text-[9px] md:text-[10px] tabular-nums ${
                    isActive ? 'text-[#c8d6ea]' : 'text-[#ece7e1]/40'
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

          <div className="hidden md:block mt-auto pt-4 border-t border-[#9eb2cc]/12">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9eb2cc]/80">
              Engineering Focus
            </p>
            <p className="mt-1.5 text-[11px] font-light leading-relaxed text-[#ece7e1]/58">
              How constraints shape system structure, trade-offs, and evolution.
            </p>
          </div>
        </nav>

        {/* ─── Stage Content & Stepper ─── */}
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
              {lens.id === 'decompose' && <DecomposePanel lens={lens} />}
              {lens.id === 'architect' && <ArchitectPanel lens={lens} />}
              {lens.id === 'decide' && <DecidePanel lens={lens} />}
              {lens.id === 'validate' && <ValidatePanel lens={lens} />}
              {lens.id === 'evolve' && <EvolvePanel lens={lens} />}
            </motion.div>
          </AnimatePresence>

          {/* Sequential Lens Stepper */}
          <div className="mt-5 pt-3.5 border-t border-[#9eb2cc]/14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => prevLens && onSelectLens(prevLens.id)}
              disabled={!prevLens}
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#ece7e1]/75 hover:text-[#c8d6ea] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
            >
              {prevLens ? `← ${prevLens.number} ${prevLens.title}` : '← Previous Lens'}
            </button>

            <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-[#ece7e1]/45">
              {lens.number} / 0{THINK_LENSES.length}
            </span>

            <button
              type="button"
              onClick={() => nextLens && onSelectLens(nextLens.id)}
              disabled={!nextLens}
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#c8d6ea] hover:text-[#ece7e1] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
            >
              {nextLens ? `${nextLens.number} ${nextLens.title} →` : 'Next Lens →'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

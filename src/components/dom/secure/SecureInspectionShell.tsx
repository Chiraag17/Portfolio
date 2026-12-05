// ============================================================================
// SecureInspectionShell — Focused Defensive Perimeter Frame inside 05 / SECURE
// ============================================================================

'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SECURE_LENSES } from '@/data/secure';
import type { SecureLens, SecureLensId } from '@/types/secure';
import {
  BoundaryPanel,
  DetectPanel,
  ResilienceStagePanel,
  ThreatPanel,
} from './SecureStagePanels';

interface SecureInspectionShellProps {
  lens: SecureLens;
  onSelectLens: (id: SecureLensId) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

/**
 * Focused defensive engineering inspection enclosure:
 * - Breadcrumb orientation (`05 / Secure / 03 · Detect`) + `← Back to Secure`
 * - Desktop vertical rail / mobile 2x3 wrapped lens selector grid
 * - Previous / Next lens progression controls
 */
export function SecureInspectionShell({
  lens,
  onSelectLens,
  onClose,
  reducedMotion,
}: SecureInspectionShellProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const currentIdx = SECURE_LENSES.findIndex((l) => l.id === lens.id);
  const prevLens = currentIdx > 0 ? SECURE_LENSES[currentIdx - 1] : null;
  const nextLens =
    currentIdx >= 0 && currentIdx < SECURE_LENSES.length - 1
      ? SECURE_LENSES[currentIdx + 1]
      : null;

  useEffect(() => {
    regionRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      ref={regionRef}
      tabIndex={-1}
      key="secure-inspection-shell"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      role="region"
      aria-label={`05 SECURE — ${lens.title}`}
      className="fixed inset-x-3 top-[4.75rem] bottom-14 md:inset-x-auto md:left-40 lg:left-44 md:right-12 md:top-20 md:bottom-7 z-30 flex flex-col border border-[#93acc8]/28 bg-[#06080d]/94 backdrop-blur-sm pointer-events-auto outline-none"
    >
      {/* ─── Orientation Breadcrumb Header ─── */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#93acc8]/18">
        <div
          aria-label="Current security inspection path"
          className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase"
        >
          <span className="text-[#ece7e1]/50">05 / Secure</span>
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
          className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#ece7e1]/75 hover:text-[#d4a882] border border-transparent hover:border-[#93acc8]/25 transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
        >
          ← Back to Secure
        </button>
      </header>

      <div className="flex flex-col md:flex-row flex-1 min-h-0">
        {/* ─── Lens Navigation Rail (2x3 Grid Mobile / Vertical Desktop) ─── */}
        <nav
          aria-label="Defensive engineering lenses"
          className="shrink-0 border-b md:border-b-0 md:border-r border-[#93acc8]/16 bg-[#05070c]/75 md:w-52 p-2.5 sm:p-3 md:p-5 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-1 md:gap-1.5"
        >
          <p className="hidden md:block mb-2 font-mono text-[9px] tracking-[0.26em] uppercase text-[#93acc8]/80">
            Perimeter Lenses
          </p>
          {SECURE_LENSES.map((item) => {
            const isActive = item.id === lens.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLens(item.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex items-center gap-2 text-left px-2.5 md:px-3 py-1.5 md:py-2 min-h-[38px] md:min-h-[40px] border transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                  isActive
                    ? 'border-[#d4a882]/55 bg-[#d4a882]/10 text-[#ece7e1]'
                    : 'border-transparent hover:border-[#93acc8]/22 text-[#ece7e1]/58 hover:text-[#ece7e1]/90'
                }`}
              >
                <span
                  className={`font-mono text-[9px] md:text-[10px] tabular-nums ${
                    isActive ? 'text-[#d4a882]' : 'text-[#ece7e1]/40'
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

          <div className="hidden md:block mt-auto pt-4 border-t border-[#93acc8]/12">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#93acc8]/80">
              Bastion Ethos
            </p>
            <p className="mt-1.5 text-[11px] font-light leading-relaxed text-[#ece7e1]/58">
              Good engineering begins where implicit assumptions end.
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
              {lens.id === 'threat' && (
                <ThreatPanel lens={lens} reducedMotion={reducedMotion} />
              )}
              {lens.id === 'boundary' && (
                <BoundaryPanel lens={lens} reducedMotion={reducedMotion} />
              )}
              {lens.id === 'detect' && (
                <DetectPanel lens={lens} reducedMotion={reducedMotion} />
              )}
              {lens.id === 'contain' && (
                <ResilienceStagePanel
                  lens={lens}
                  activeState="CONTAINED"
                  principleQuote="Detection without a response strategy is incomplete."
                  reducedMotion={reducedMotion}
                />
              )}
              {lens.id === 'recover' && (
                <ResilienceStagePanel
                  lens={lens}
                  activeState="VERIFIED"
                  principleQuote="Verify system state before resuming; turn failure modes into hardened boundaries."
                  reducedMotion={reducedMotion}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Sequential Lens Stepper */}
          <div className="mt-5 pt-3.5 border-t border-[#93acc8]/14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => prevLens && onSelectLens(prevLens.id)}
              disabled={!prevLens}
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#ece7e1]/75 hover:text-[#d4a882] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
            >
              {prevLens ? `← ${prevLens.number} ${prevLens.title}` : '← Previous'}
            </button>

            <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-[#ece7e1]/45">
              {lens.number} / 0{SECURE_LENSES.length}
            </span>

            <button
              type="button"
              onClick={() => nextLens && onSelectLens(nextLens.id)}
              disabled={!nextLens}
              className="min-h-[40px] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#d4a882] hover:text-[#ece7e1] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#c8d6ea]"
            >
              {nextLens ? `${nextLens.number} ${nextLens.title} →` : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

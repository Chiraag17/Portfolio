// ============================================================================
// SecureOverview — Defensive Perimeter Chamber Overview inside 05 / SECURE
// ============================================================================

'use client';

import { motion } from 'framer-motion';
import { SECURE_LENSES } from '@/data/secure';
import type { SecureLensId } from '@/types/secure';
import { PerimeterMotif } from './PerimeterMotif';

interface SecureOverviewProps {
  onSelectLens: (id: SecureLensId) => void;
  reducedMotion: boolean;
}

/**
 * Restrained defensive perimeter overview for 05 / SECURE — Resilience & Depth.
 * Anchored in the lower observatory band on desktop so SecureBastion's 4 pylons
 * and calibration core remain cleanly framed above. Converts cleanly into a
 * vertically scrollable briefing flow on mobile (`390x844`).
 */
export function SecureOverview({
  onSelectLens,
  reducedMotion,
}: SecureOverviewProps) {
  return (
    <motion.div
      key="secure-overview"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-4 top-20 bottom-16 md:inset-x-auto md:top-auto md:left-40 lg:left-44 md:right-12 md:bottom-7 z-30 flex flex-col justify-end pointer-events-none"
    >
      <div className="pointer-events-auto max-h-full overflow-y-auto overscroll-contain md:overflow-visible pr-0.5 md:pr-0">
        {/* ─── Defensive Chamber Header ─── */}
        <div className="mb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-l border-[#d4a882]/65 pl-3.5 py-0.5 bg-[#06080d]/75 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#c8d6ea]">
              <span>05 / Secure</span>
              <span aria-hidden="true" className="text-[#ece7e1]/30">
                ·
              </span>
              <span className="text-[#d4a882]/90">Resilience &amp; Defensive Engineering</span>
            </div>
            <h2 className="mt-0.5 text-base sm:text-lg font-light tracking-[0.22em] uppercase text-[#ece7e1]">
              Every System Has a Perimeter
            </h2>
            <p className="mt-0.5 text-xs font-light leading-relaxed text-[#ece7e1]/75">
              How I design for failure, intrusion, and recovery.
            </p>
          </div>

          <PerimeterMotif
            activeState="VERIFIED"
            reducedMotion={reducedMotion}
            label="Bastion Perimeter"
          />
        </div>

        {/* ─── Five-Stage Defensive Perimeter Matrix ─── */}
        <div
          role="list"
          aria-label="Defensive engineering lenses"
          className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#93acc8]/20 border border-[#93acc8]/28 bg-[#06080d]/90 backdrop-blur-[2px]"
        >
          {SECURE_LENSES.map((lens) => {
            const isDetect = lens.id === 'detect';
            return (
              <button
                key={lens.id}
                type="button"
                role="listitem"
                onClick={() => onSelectLens(lens.id)}
                aria-label={`Inspect ${lens.number} ${lens.title}: ${lens.question}`}
                className={`group relative flex flex-col justify-between text-left p-4 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#c8d6ea] focus-visible:outline-offset-[-2px] cursor-pointer ${
                  isDetect
                    ? 'bg-[#0c1018]/92 hover:bg-[#111622]'
                    : 'hover:bg-[#0b0f17]/92'
                }`}
              >
                {isDetect && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#d4a882]/80"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#93acc8]">
                      {lens.number}
                    </span>
                    {isDetect && (
                      <span className="font-mono text-[8px] tracking-[0.18em] uppercase text-[#d4a882] border border-[#d4a882]/40 px-1.5 py-0.5">
                        AUV System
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

                <div className="mt-4 pt-2.5 border-t border-[#93acc8]/12 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-[0.08em] text-[#93acc8]/80 truncate">
                    {lens.shortCue}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-[#c8d6ea]/85 group-hover:translate-x-0.5 transition-transform">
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

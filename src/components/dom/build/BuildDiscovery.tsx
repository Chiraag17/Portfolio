// ============================================================================
// BuildDiscovery — Spatial Project Discovery Layer inside 03 / BUILD
// ============================================================================

'use client';

import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/projects';
import type { ProjectId } from '@/types/project';

interface BuildDiscoveryProps {
  onSelectProject: (id: ProjectId) => void;
  reducedMotion: boolean;
}

/**
 * Spatial editorial project selector for 03 / BUILD — Engineering Systems.
 *
 * Hierarchy is deliberately asymmetric:
 *   - PRIMARY   (col-span-7): BlogFlow AI — Flagship Engineering Project
 *   - SECONDARY (col-span-5 stacked): Rentflix + AUV Cyberattack Detection
 *
 * Anchored in the lower observatory band on desktop so the monumental
 * BuildPavilion geometry remains clearly framed above. On mobile (< md),
 * renders as a clean vertically scrollable engineering briefing panel above
 * the bottom navigation bar.
 */
export function BuildDiscovery({
  onSelectProject,
  reducedMotion,
}: BuildDiscoveryProps) {
  const flagship = PROJECTS.find((p) => p.id === 'blogflow-ai');
  const rentflix = PROJECTS.find((p) => p.id === 'rentflix');
  const auv = PROJECTS.find((p) => p.id === 'auv-cyberattack-detection');

  return (
    <motion.div
      key="build-discovery"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-4 top-20 bottom-16 md:inset-x-auto md:top-auto md:left-40 lg:left-44 md:right-12 md:bottom-7 z-30 flex flex-col justify-end pointer-events-none"
    >
      <div className="pointer-events-auto max-h-full overflow-y-auto overscroll-contain md:overflow-visible pr-0.5 md:pr-0">
        {/* ─── Section Heading Strip (Concise Engineering Context) ─── */}
        <div className="mb-3 border-l border-[#d8c4a6]/65 pl-3.5 py-0.5 bg-[#07080a]/72 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8c4a6]/90">
            <span>03 / Build</span>
            <span aria-hidden="true" className="text-[#ece7e1]/30">
              ·
            </span>
            <span className="text-[#ece7e1]/65">Engineering Stations</span>
          </div>
          <h2 className="mt-0.5 text-base sm:text-lg font-light tracking-[0.22em] uppercase text-[#ece7e1]">
            Engineering Systems
          </h2>
          <p className="mt-0.5 max-w-2xl text-xs font-light leading-relaxed text-[#ece7e1]/75">
            Systems I designed and built across AI, full-stack engineering, and intelligent security.
          </p>
        </div>

        {/* ─── Asymmetric Station Array (NOT equal cards) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          {/* PRIMARY: BlogFlow AI — Flagship Engineering Project */}
          {flagship && (
            <button
              type="button"
              onClick={() => onSelectProject(flagship.id)}
              aria-label={`Inspect ${flagship.title} — ${flagship.hierarchyNote ?? 'Primary project'}`}
              className="group relative md:col-span-7 flex flex-col justify-between text-left border border-[#d8c4a6]/45 bg-[#08090d]/88 hover:bg-[#0d0f15]/94 hover:border-[#d8c4a6]/85 p-4 sm:p-5 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#d8c4a6] focus-visible:outline-offset-2 cursor-pointer"
            >
              {/* Subtle top architectural hairline highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#d8c4a6]/75 via-[#d8c4a6]/30 to-transparent"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#d8c4a6]">
                    {flagship.stationIndex} · Primary System
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8c4a6]/90 border border-[#d8c4a6]/35 px-2 py-0.5">
                    {flagship.hierarchyNote}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-light tracking-[0.16em] uppercase text-[#ece7e1] group-hover:text-white transition-colors">
                  {flagship.title}
                </h3>
                <p className="mt-0.5 text-[10px] font-mono tracking-[0.14em] uppercase text-[#ece7e1]/55">
                  {flagship.tagline}
                </p>

                <p className="mt-2.5 text-xs font-light leading-relaxed text-[#ece7e1]/80 max-w-xl">
                  {flagship.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#ece7e1]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-mono text-[10px] tracking-[0.1em] text-[#ece7e1]/60">
                  Next.js · LangGraph · Gemini · Tavily · PostgreSQL · Prisma · WordPress
                </p>
                <span className="shrink-0 font-mono text-[10px] tracking-[0.22em] uppercase text-[#d8c4a6] group-hover:translate-x-0.5 transition-transform">
                  Inspect Case Study →
                </span>
              </div>
            </button>
          )}

          {/* SECONDARY STATIONS: Stacked quieter architectural plates */}
          <div className="md:col-span-5 flex flex-col gap-2.5">
            {rentflix && (
              <button
                type="button"
                onClick={() => onSelectProject(rentflix.id)}
                aria-label={`Inspect ${rentflix.title}`}
                className="group flex-1 flex flex-col justify-between text-left border border-[#ece7e1]/16 bg-[#08090d]/84 hover:bg-[#0d0f15]/92 hover:border-[#d8c4a6]/55 px-4 py-3.5 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#d8c4a6] focus-visible:outline-offset-2 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ece7e1]/55 whitespace-nowrap">
                      {rentflix.stationIndex} · Full-Stack
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#ece7e1]/35 whitespace-nowrap">
                      Secondary
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-light tracking-[0.16em] uppercase text-[#ece7e1]/95">
                    {rentflix.title}
                  </h3>
                  <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/70">
                    {rentflix.shortDescription}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#ece7e1]/8 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-[0.08em] text-[#ece7e1]/50">
                    Next.js · Supabase · Maps · Stripe / Razorpay
                  </span>
                  <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8c4a6]/85 group-hover:text-[#d8c4a6]">
                    Inspect →
                  </span>
                </div>
              </button>
            )}

            {auv && (
              <button
                type="button"
                onClick={() => onSelectProject(auv.id)}
                aria-label={`Inspect ${auv.title}`}
                className="group flex-1 flex flex-col justify-between text-left border border-[#8ea4c2]/28 bg-[#080a0f]/86 hover:bg-[#0c1018]/94 hover:border-[#8ea4c2]/70 px-4 py-3.5 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#8ea4c2] focus-visible:outline-offset-2 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9db4d2] whitespace-nowrap">
                      {auv.stationIndex} · Security
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#9db4d2]/65 whitespace-nowrap">
                      05 / Secure
                    </span>
                  </div>
                  <h3 className="mt-1 text-xs sm:text-sm font-light tracking-[0.12em] uppercase text-[#ece7e1]/95">
                    {auv.title}
                  </h3>
                  <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/70">
                    {auv.shortDescription}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#8ea4c2]/15 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-[0.08em] text-[#9db4d2]/75">
                    Python · Autoencoder · Isolation Forest
                  </span>
                  <span className="shrink-0 font-mono text-[9px] tracking-[0.2em] uppercase text-[#9db4d2] group-hover:text-[#c7d6eb]">
                    Investigate →
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// RentflixInspection — Concise Full-Stack Architecture Inspection
// ============================================================================

'use client';

import type { Project } from '@/types/project';

interface RentflixInspectionProps {
  project: Project;
}

/**
 * Concise engineering inspection for Rentflix (Secondary station).
 * Focused single-view layout: Problem -> System Topology -> Engineering Details.
 */
export function RentflixInspection({ project }: RentflixInspectionProps) {
  return (
    <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* ─── 01 / PROBLEM ─── */}
        <section aria-labelledby="rentflix-problem">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8c4a6]">
            01 — Problem
          </p>
          <h3
            id="rentflix-problem"
            className="mt-1.5 text-base sm:text-lg font-light tracking-[0.16em] uppercase text-[#ece7e1]"
          >
            {project.tagline}
          </h3>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-[#ece7e1]/82 max-w-2xl">
            {project.problem?.summary}
          </p>
        </section>

        {/* ─── 02 / SYSTEM COMPONENTS ─── */}
        <section aria-labelledby="rentflix-system">
          <p
            id="rentflix-system"
            className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8c4a6]"
          >
            02 — System Architecture
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(project.architecture?.components ?? []).map((comp) => (
              <div
                key={comp.name}
                className="border border-[#ece7e1]/15 bg-[#0a0c12]/80 p-4"
              >
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#ece7e1]">
                  {comp.name}
                </p>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#ece7e1]/72">
                  <span aria-hidden="true" className="text-[#d8c4a6]/75 mr-1.5">
                    →
                  </span>
                  {comp.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 03 / ENGINEERING DETAILS ─── */}
        <section aria-labelledby="rentflix-details">
          <p
            id="rentflix-details"
            className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#d8c4a6]"
          >
            03 — Verified Engineering Scope
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(project.engineeringDetails ?? []).map((detail, idx) => (
              <div
                key={detail}
                className="flex items-center gap-3 border border-[#ece7e1]/12 bg-[#090b10]/75 px-3.5 py-2.5"
              >
                <span className="font-mono text-[9px] tabular-nums text-[#d8c4a6]/80">
                  0{idx + 1}
                </span>
                <span className="text-xs font-light tracking-[0.06em] text-[#ece7e1]/85">
                  {detail}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Verified Technology Strip ─── */}
        <div className="pt-4 border-t border-[#ece7e1]/12">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#ece7e1]/45">
            Stack
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-[#ece7e1]/75">
            {project.technologies.map((t) => t.name).join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}

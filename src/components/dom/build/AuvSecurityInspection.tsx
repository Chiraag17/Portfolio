// ============================================================================
// AuvSecurityInspection — Security Investigation View for AUV Intrusion Detection
// ============================================================================

'use client';

import type { Project } from '@/types/project';

interface AuvSecurityInspectionProps {
  project: Project;
}

/**
 * Distinct security-investigation layout for Cyberattack Detection & Anomaly
 * Identification for AUV Networks. Uses cool steel accents (#9db4d2 / #8ea4c2)
 * matching the SECURE bastion lighting palette to establish visual continuity
 * toward Phase 3C (05 / SECURE).
 */
export function AuvSecurityInspection({ project }: AuvSecurityInspectionProps) {
  const sec = project.securityInvestigation;
  if (!sec) return null;

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* ─── Investigation Header Note ─── */}
        <div className="border-l-2 border-[#8ea4c2]/75 pl-4">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#9db4d2]">
            Security Investigation · Intrusion &amp; Anomaly Analysis
          </p>
          <h3 className="mt-1.5 text-base sm:text-lg font-light tracking-[0.12em] uppercase text-[#ece7e1]">
            {project.title}
          </h3>
          <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/78 max-w-2xl">
            {project.description}
          </p>
        </div>

        {/* ─── 01 / DETECTION PIPELINE TRACE ─── */}
        <section aria-labelledby="auv-pipeline">
          <p
            id="auv-pipeline"
            className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#9db4d2]"
          >
            01 — Investigation Pipeline
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {sec.pipeline.map((stage, idx) => (
              <div
                key={stage}
                className="relative border border-[#8ea4c2]/30 bg-[#0b0f17]/90 px-3 py-2.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tabular-nums text-[#9db4d2]/75">
                    0{idx + 1}
                  </span>
                  {idx < sec.pipeline.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline font-mono text-[10px] text-[#8ea4c2]/60"
                    >
                      →
                    </span>
                  )}
                </div>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.13em] uppercase text-[#ece7e1]">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 02 / MODELS & 03 / EVALUATION + DATASETS ─── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Dual Models */}
          <section
            aria-labelledby="auv-models"
            className="md:col-span-5 border border-[#8ea4c2]/25 bg-[#090d14]/85 p-4 space-y-3"
          >
            <p
              id="auv-models"
              className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#9db4d2]"
            >
              02 — Detection Models
            </p>
            <div className="space-y-2.5">
              {sec.models.map((model) => (
                <div
                  key={model.name}
                  className="border border-[#8ea4c2]/22 bg-[#0d121c]/90 p-3.5"
                >
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#ece7e1]">
                    {model.name}
                  </p>
                  <p className="mt-1 text-xs font-light text-[#ece7e1]/70">
                    {model.classification}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Evaluation & Benchmark Datasets */}
          <section
            aria-labelledby="auv-eval"
            className="md:col-span-7 border border-[#8ea4c2]/25 bg-[#090d14]/85 p-4 flex flex-col justify-between gap-4"
          >
            <div>
              <p
                id="auv-eval"
                className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#9db4d2]"
              >
                03 — Evaluation &amp; Benchmark Datasets
              </p>

              <div className="mt-3">
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ece7e1]/50">
                  Evaluation Criteria
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {sec.evaluationMetrics.map((metric) => (
                    <div
                      key={metric}
                      className="border border-[#ece7e1]/12 bg-[#0c1018] px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#ece7e1]/88"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ece7e1]/50">
                  Benchmark Datasets
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {sec.datasets.map((ds) => (
                    <span
                      key={ds}
                      className="border border-[#8ea4c2]/40 bg-[#8ea4c2]/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#c7d6eb]"
                    >
                      {ds}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {sec.observatoryNote && (
              <p className="pt-3 border-t border-[#8ea4c2]/15 font-mono text-[9px] tracking-[0.18em] uppercase text-[#9db4d2]/80">
                {sec.observatoryNote}
              </p>
            )}
          </section>
        </div>

        {/* ─── Verified Technology Strip ─── */}
        <div className="pt-4 border-t border-[#8ea4c2]/15">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#ece7e1]/45">
            Stack
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-[#c7d6eb]/80">
            {project.technologies.map((t) => t.name).join(' · ')}
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BlogFlowInspection — Deep 6-Stage Flagship Engineering Inspection
// ============================================================================

'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '@/types/project';

export interface BlogFlowStageMeta {
  id: string;
  index: string;
  label: string;
}

export const BLOGFLOW_STAGES: BlogFlowStageMeta[] = [
  { id: 'problem', index: '01', label: 'Problem' },
  { id: 'system', index: '02', label: 'System' },
  { id: 'architecture', index: '03', label: 'Architecture' },
  { id: 'quality-loop', index: '04', label: 'Quality Loop' },
  { id: 'human-approval', index: '05', label: 'Human Approval' },
  { id: 'result', index: '06', label: 'Result' },
];

interface BlogFlowInspectionProps {
  project: Project;
  stageIndex: number;
  onStageChange: (index: number) => void;
  reducedMotion: boolean;
}

/**
 * Deep multi-stage engineering case study for BlogFlow AI (Flagship).
 * Progresses across 6 architectural lenses without overwhelming any viewport.
 */
export function BlogFlowInspection({
  project,
  stageIndex,
  onStageChange,
  reducedMotion,
}: BlogFlowInspectionProps) {
  const [activePipelineStep, setActivePipelineStep] = useState(0);
  const currentStage = BLOGFLOW_STAGES[stageIndex] ?? BLOGFLOW_STAGES[0];
  const systemNodes = project.system?.nodes ?? [];

  return (
    <div className="flex flex-col md:flex-row flex-1 min-h-0">
      {/* ─── Stage Selector Rail: Desktop Left Rail / Mobile Wrapping Grid ─── */}
      <nav
        aria-label="BlogFlow AI inspection stages"
        className="shrink-0 border-b md:border-b-0 md:border-r border-[#ece7e1]/12 bg-[#07080c]/60 md:w-56 p-2.5 sm:p-3 md:p-5 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-1 md:gap-1.5"
      >
        <p className="hidden md:block mb-2 font-mono text-[9px] tracking-[0.26em] uppercase text-[#d8c4a6]/75">
          Inspection Index
        </p>
        {BLOGFLOW_STAGES.map((stage, idx) => {
          const isActive = idx === stageIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onStageChange(idx)}
              aria-current={isActive ? 'step' : undefined}
              className={`flex items-center gap-2 text-left px-2.5 md:px-3 py-1.5 md:py-2 min-h-[38px] md:min-h-[40px] border transition-colors duration-200 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8c4a6] ${
                isActive
                  ? 'border-[#d8c4a6]/55 bg-[#d8c4a6]/10 text-[#ece7e1]'
                  : 'border-transparent hover:border-[#ece7e1]/18 text-[#ece7e1]/58 hover:text-[#ece7e1]/90'
              }`}
            >
              <span
                className={`font-mono text-[9px] md:text-[10px] tabular-nums ${
                  isActive ? 'text-[#d8c4a6]' : 'text-[#ece7e1]/40'
                }`}
              >
                {stage.index}
              </span>
              <span className="text-[10px] md:text-[11px] font-light tracking-[0.12em] md:tracking-[0.16em] uppercase truncate">
                {stage.label}
              </span>
            </button>
          );
        })}

        <div className="hidden md:block mt-auto pt-4 border-t border-[#ece7e1]/10">
          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8c4a6]/70">
            {project.hierarchyNote}
          </p>
          <p className="mt-1.5 text-[11px] font-light leading-relaxed text-[#ece7e1]/55">
            {project.tagline}
          </p>
        </div>
      </nav>

      {/* ─── Stage Content Area ─── */}
      <div className="flex-1 flex flex-col min-h-0 justify-between overflow-y-auto overscroll-contain p-4 sm:p-5 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            {/* Stage Eyebrow */}
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-[#d8c4a6]">
              <span>{currentStage.index}</span>
              <span aria-hidden="true" className="text-[#ece7e1]/30">
                —
              </span>
              <span>{currentStage.label}</span>
            </div>

            {/* ══ STAGE 01: PROBLEM ══ */}
            {currentStage.id === 'problem' && (
              <div className="mt-4 space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-light tracking-[0.14em] uppercase text-[#ece7e1]">
                    Workflow Bottleneck Without Dropping Human Oversight
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#ece7e1]/82">
                    {project.problem?.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Manual Fragmentation */}
                  <div className="border border-[#ece7e1]/14 bg-[#0b0c12]/80 p-4">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#ece7e1]/55">
                      Manual Content Cycle
                    </p>
                    <ol className="mt-3 space-y-2">
                      {(project.problem?.manualWorkflow ?? []).map((step, i) => (
                        <li
                          key={step}
                          className="flex items-center gap-2.5 text-xs font-light text-[#ece7e1]/75"
                        >
                          <span className="font-mono text-[9px] text-[#ece7e1]/40 tabular-nums">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* BlogFlow Intervention */}
                  <div className="border border-[#d8c4a6]/35 bg-[#0e1017]/85 p-4 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#d8c4a6]">
                        BlogFlow Orchestration
                      </p>
                      <p className="mt-3 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/85">
                        Automates brand analysis, topic discovery, Tavily web research, article
                        generation, quality/SEO/factuality evaluation, and iterative revision—while
                        pausing cleanly for human approval before publishing or scheduling to
                        WordPress.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#d8c4a6]/20 font-mono text-[10px] tracking-[0.18em] uppercase text-[#d8c4a6]/85">
                      Automated Execution · Retained Human Approval
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══ STAGE 02: SYSTEM PIPELINE ══ */}
            {currentStage.id === 'system' && (
              <div className="mt-4 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-light tracking-[0.14em] uppercase text-[#ece7e1]">
                    End-to-End Orchestration Pipeline
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/75">
                    {project.system?.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* Vertical Progressive Pipeline */}
                  <div className="lg:col-span-7 flex flex-col">
                    {systemNodes.map((node, idx) => {
                      const isSelected = idx === activePipelineStep;
                      return (
                        <motion.div
                          key={node.id}
                          initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.25,
                            delay: reducedMotion ? 0 : idx * 0.045,
                          }}
                          className="flex flex-col"
                        >
                          <button
                            type="button"
                            onClick={() => setActivePipelineStep(idx)}
                            className={`w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8c4a6] ${
                              isSelected
                                ? 'border-[#d8c4a6]/65 bg-[#d8c4a6]/10 text-[#ece7e1]'
                                : 'border-[#ece7e1]/12 bg-[#0a0c12]/70 hover:border-[#ece7e1]/30 text-[#ece7e1]/78'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-[9px] tabular-nums text-[#d8c4a6]/85">
                                0{idx + 1}
                              </span>
                              <span className="text-xs tracking-[0.16em] uppercase font-light">
                                {node.label}
                              </span>
                            </div>
                            <span className="font-mono text-[9px] text-[#ece7e1]/45 uppercase">
                              {node.id === 'approval' ? 'Gate' : 'Stage'}
                            </span>
                          </button>

                          {idx < systemNodes.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="ml-5 h-2.5 w-px bg-[#d8c4a6]/35"
                            />
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Active Stage Inspector Box */}
                  {systemNodes[activePipelineStep] && (
                    <div className="lg:col-span-5 border border-[#d8c4a6]/30 bg-[#0b0d14]/85 p-4">
                      <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#d8c4a6]">
                        Selected Stage · 0{activePipelineStep + 1}
                      </p>
                      <h4 className="mt-2 text-sm font-light tracking-[0.16em] uppercase text-[#ece7e1]">
                        {systemNodes[activePipelineStep].label}
                      </h4>
                      <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/78">
                        {systemNodes[activePipelineStep].detail}
                      </p>
                      <p className="mt-4 pt-3 border-t border-[#ece7e1]/10 font-mono text-[9px] tracking-[0.14em] uppercase text-[#ece7e1]/45">
                        Select any stage in the pipeline to inspect its responsibility
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ══ STAGE 03: ARCHITECTURE ══ */}
            {currentStage.id === 'architecture' && (
              <div className="mt-4 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-light tracking-[0.14em] uppercase text-[#ece7e1]">
                    System Components &amp; Engineering Rationale
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/75">
                    {project.architecture?.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(project.architecture?.components ?? []).map((comp) => (
                    <div
                      key={comp.name}
                      className="border border-[#ece7e1]/14 bg-[#0a0c12]/80 p-4 flex flex-col justify-between"
                    >
                      <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#d8c4a6]">
                        {comp.name}
                      </p>
                      <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/80">
                        <span aria-hidden="true" className="text-[#d8c4a6]/70 mr-1.5">
                          →
                        </span>
                        {comp.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ══ STAGE 04: QUALITY LOOP ══ */}
            {currentStage.id === 'quality-loop' && (
              <div className="mt-4 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-light tracking-[0.14em] uppercase text-[#ece7e1]">
                    Controlled Audit &amp; Revision Cycle
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/80">
                    {project.qualityLoop?.summary}
                  </p>
                  {project.qualityLoop?.contrastStatement && (
                    <p className="mt-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#d8c4a6]">
                      {project.qualityLoop.contrastStatement}
                    </p>
                  )}
                </div>

                {/* Quality Loop Flow Diagram */}
                <div className="border border-[#ece7e1]/14 bg-[#0a0c12]/85 p-4 sm:p-5">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                    {/* Main Vertical Path */}
                    <div className="md:col-span-7 flex flex-col items-stretch">
                      <LoopStep label="Generate" tag="Draft Synthesis" />
                      <LoopArrow />
                      <LoopStep label="Audit" tag="Quality · SEO · Factuality" />
                      <LoopArrow />
                      <LoopStep label="Score" tag="Threshold Evaluation" />
                      <LoopArrow />
                      <div className="border border-[#d8c4a6]/60 bg-[#d8c4a6]/10 px-4 py-2.5 flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d8c4a6]">
                          Below Threshold?
                        </span>
                        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#ece7e1]/65">
                          Decision Gate
                        </span>
                      </div>
                      <div className="ml-5 flex items-center gap-2 py-1.5">
                        <span className="h-4 w-px bg-[#ece7e1]/30" />
                        <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#ece7e1]/60">
                          Threshold Met →
                        </span>
                      </div>
                      <LoopStep label="Approval" tag="Human Review Gate" accent />
                      <LoopArrow />
                      <LoopStep label="Publish" tag="WordPress REST API" />
                    </div>

                    {/* Iterative Revision Loop Branch */}
                    <div className="md:col-span-5 flex flex-col justify-center border border-[#d8c4a6]/30 bg-[#0d1018]/90 p-4">
                      <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#d8c4a6]">
                        Branch · If Yes
                      </p>
                      <div className="mt-3 space-y-2">
                        <LoopStep label="Revise" tag="Targeted Rewriting" accent />
                        <LoopArrow />
                        <LoopStep label="Audit Again" tag="Re-verify Score" accent />
                      </div>
                      <p className="mt-4 pt-3 border-t border-[#d8c4a6]/20 text-[11px] font-light leading-relaxed text-[#ece7e1]/72">
                        Loops back into scoring until quality, SEO, and factuality checks pass the
                        threshold for human approval.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ══ STAGE 05: HUMAN APPROVAL ══ */}
            {currentStage.id === 'human-approval' && (
              <div className="mt-4 space-y-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-light tracking-[0.14em] uppercase text-[#ece7e1]">
                    Human-in-the-Loop Publishing Boundary
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/82">
                    {project.humanApproval?.summary}
                  </p>
                </div>

                {/* Pause Boundary Indicator */}
                <div className="border border-[#d8c4a6]/45 bg-[#0d1018]/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#d8c4a6]">
                      Workflow State · Suspended Before Dispatch
                    </p>
                    <p className="mt-1 text-xs font-light text-[#ece7e1]/88">
                      {project.humanApproval?.pauseNote}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] uppercase border border-[#d8c4a6]/45 px-3 py-1.5 text-[#d8c4a6]">
                    Await Approval
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(project.humanApproval?.checkpoints ?? []).map((cp, idx) => (
                    <div
                      key={cp.label}
                      className="border border-[#ece7e1]/14 bg-[#0a0c12]/80 p-4"
                    >
                      <span className="font-mono text-[9px] text-[#d8c4a6]/80">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#ece7e1]">
                        {cp.label}
                      </h4>
                      <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/74">
                        {cp.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ══ STAGE 06: RESULT ══ */}
            {currentStage.id === 'result' && (
              <div className="mt-4 space-y-6">
                <div className="border border-[#d8c4a6]/40 bg-[#0d1018]/90 p-5">
                  <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#d8c4a6]">
                    System Outcome
                  </p>
                  <p className="mt-2.5 text-sm sm:text-base font-light leading-relaxed text-[#ece7e1]">
                    {project.result?.summary}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#ece7e1]/55">
                    Verified Technology Stack
                  </p>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {project.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="border border-[#ece7e1]/12 bg-[#0a0c12]/75 px-3 py-2.5"
                      >
                        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]/90">
                          {tech.name}
                        </p>
                        {tech.role && (
                          <p className="mt-1 text-[11px] font-light text-[#ece7e1]/58">
                            {tech.role}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ─── Bottom Stage Stepper Controls ─── */}
        <div className="mt-6 pt-4 border-t border-[#ece7e1]/12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onStageChange(Math.max(0, stageIndex - 1))}
            disabled={stageIndex === 0}
            className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#ece7e1]/75 hover:text-[#d8c4a6] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#d8c4a6]"
          >
            ← Previous Stage
          </button>

          <span className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#ece7e1]/45">
            {currentStage.index} / 0{BLOGFLOW_STAGES.length}
          </span>

          <button
            type="button"
            onClick={() =>
              onStageChange(Math.min(BLOGFLOW_STAGES.length - 1, stageIndex + 1))
            }
            disabled={stageIndex === BLOGFLOW_STAGES.length - 1}
            className="min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#d8c4a6] hover:text-[#ece7e1] disabled:opacity-30 disabled:cursor-default cursor-pointer transition-colors focus-visible:outline-1 focus-visible:outline-[#d8c4a6]"
          >
            Next Stage →
          </button>
        </div>
      </div>
    </div>
  );
}

function LoopStep({
  label,
  tag,
  accent = false,
}: {
  label: string;
  tag: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`border px-3 py-1.5 flex items-center justify-between gap-2 ${
        accent
          ? 'border-[#d8c4a6]/45 bg-[#d8c4a6]/8'
          : 'border-[#ece7e1]/15 bg-[#08090e]/90'
      }`}
    >
      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#ece7e1]">
        {label}
      </span>
      <span className="text-[11px] font-light text-[#ece7e1]/60">{tag}</span>
    </div>
  );
}

function LoopArrow() {
  return (
    <div aria-hidden="true" className="ml-4 h-1.5 w-px bg-[#ece7e1]/25" />
  );
}

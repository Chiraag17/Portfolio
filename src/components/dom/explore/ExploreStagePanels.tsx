// ============================================================================
// ExploreStagePanels — Specialized Views for 01 QUESTION → 05 NEXT
// ============================================================================

'use client';

import { useState } from 'react';
import type { ExploreLens, ExploreTruthStatus } from '@/types/explore';
import { ExploreDiagram } from './ExploreDiagram';

function ExploreTruthBadge({ status }: { status: ExploreTruthStatus }) {
  const style =
    status === 'IMPLEMENTED' || status === 'OBSERVED' || status === 'LEARNED'
      ? 'border-[#d8cab4]/45 bg-[#d8cab4]/10 text-[#ebe0ce]'
      : status === 'UNRESOLVED'
        ? 'border-[#cfb496]/45 bg-[#14100d]/85 text-[#dfc5a8]'
        : 'border-[#b8c3d4]/28 bg-[#090d14]/85 text-[#b8c3d4]';

  return (
    <span
      className={`inline-block font-mono text-[8px] sm:text-[9px] tracking-[0.18em] uppercase px-2 py-0.5 border ${style}`}
    >
      {status}
    </span>
  );
}

function StageHeader({ lens }: { lens: ExploreLens }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-[#d8cab4]">
          <span>{lens.number}</span>
          <span aria-hidden="true" className="text-[#ece7e1]/30">
            —
          </span>
          <span>{lens.title}</span>
        </div>
        <ExploreTruthBadge status={lens.statusLabel} />
      </div>

      <h3 className="mt-2 text-lg sm:text-xl font-light tracking-[0.12em] uppercase text-[#ece7e1]">
        {lens.question}
      </h3>
      <p className="mt-1.5 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/78 max-w-3xl">
        {lens.summary}
      </p>
    </div>
  );
}

/**
 * 01 — QUESTION: Authentic engineering questions replacing passive skill lists.
 */
export function QuestionPanel({ lens }: { lens: ExploreLens }) {
  const questions = lens.questions ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = questions[selectedIdx] ?? questions[0];

  return (
    <div className="space-y-4">
      <StageHeader lens={lens} />

      <ExploreDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      {active && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          <div
            className="lg:col-span-6 space-y-1.5"
            role="tablist"
            aria-label="Active engineering questions"
          >
            {questions.map((q, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left px-3.5 py-2.5 border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
                    isSelected
                      ? 'border-[#d8cab4]/55 bg-[#0e1017]/92'
                      : 'border-[#b8c3d4]/16 bg-[#080a10]/80 hover:border-[#b8c3d4]/38'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#d8cab4]/85">
                      0{idx + 1} · {q.domain}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.14em] uppercase text-[#b8c3d4]/75">
                      {q.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 border border-[#d8cab4]/28 bg-[#090c13]/90 p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8cab4]">
                  Selected Inquiry · {active.domain}
                </span>
                <ExploreTruthBadge status={active.status} />
              </div>
              <p className="mt-3 text-sm sm:text-base font-light leading-relaxed text-[#ece7e1]">
                {active.question}
              </p>
            </div>

            <div className="pt-3 border-t border-[#b8c3d4]/14">
              <p className="text-xs font-light leading-relaxed text-[#ece7e1]/70">
                {active.contextNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 02 — HYPOTHESIS: Explicit Question -> Working Hypothesis pairs.
 */
export function HypothesisPanel({ lens }: { lens: ExploreLens }) {
  const pairs = lens.hypotheses ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = pairs[selectedIdx] ?? pairs[0];

  return (
    <div className="space-y-4">
      <StageHeader lens={lens} />

      <ExploreDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      {active && (
        <div className="space-y-3">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-2"
            role="tablist"
            aria-label="Engineering hypotheses"
          >
            {pairs.map((p, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-3 border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
                    isSelected
                      ? 'border-[#d8cab4]/55 bg-[#0e1017]/95'
                      : 'border-[#b8c3d4]/18 bg-[#080a10]/80 hover:border-[#b8c3d4]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] text-[#d8cab4]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.14em] uppercase text-[#b8c3d4]/75">
                      {p.foundationStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-light text-[#ece7e1]">{p.theme}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 border border-[#b8c3d4]/20 bg-[#080b12]/88 p-4">
            <div className="border border-[#b8c3d4]/16 bg-[#0a0e17] p-3.5">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#b8c3d4]">
                Question
              </p>
              <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/86">
                {active.question}
              </p>
            </div>

            <div className="border border-[#d8cab4]/35 bg-[#0c0e15] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d8cab4]">
                  Hypothesis
                </p>
                <ExploreTruthBadge status={active.foundationStatus} />
              </div>
              <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]">
                {active.hypothesis}
              </p>
            </div>

            <div className="md:col-span-2 pt-2 border-t border-[#b8c3d4]/14 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-light text-[#ece7e1]/72">
                {active.directionNote}
              </p>
              {active.projectLabel && (
                <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#d8cab4]/85">
                  Anchor · {active.projectLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 03 — EXPERIMENT: Measurement dimensions & grounded evaluation methods.
 */
export function ExperimentPanel({ lens }: { lens: ExploreLens }) {
  const exp = lens.experiments;
  const [dimIdx, setDimIdx] = useState(0);
  if (!exp) return null;

  const activeDim = exp.dimensions[dimIdx] ?? exp.dimensions[0];

  return (
    <div className="space-y-4">
      <StageHeader lens={lens} />

      <ExploreDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Measurement Dimensions (No Fabricated Values) */}
        <div className="lg:col-span-6 border border-[#b8c3d4]/20 bg-[#080b12]/88 p-4 flex flex-col justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d8cab4]">
              Evaluation Dimensions · Zero Fabricated Values
            </p>
            <div
              className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5"
              role="tablist"
              aria-label="Experiment measurement dimensions"
            >
              {exp.dimensions.map((dim, idx) => {
                const isSelected = idx === dimIdx;
                return (
                  <button
                    key={dim.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setDimIdx(idx)}
                    className={`min-h-[36px] px-2.5 py-1.5 text-left font-mono text-[9px] tracking-[0.16em] uppercase border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
                      isSelected
                        ? 'border-[#d8cab4]/60 bg-[#d8cab4]/12 text-[#ece7e1]'
                        : 'border-[#b8c3d4]/18 bg-[#090d16] text-[#ece7e1]/65 hover:text-[#ece7e1]'
                    }`}
                  >
                    {dim.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeDim && (
            <div className="border border-[#b8c3d4]/16 bg-[#0a0e17] p-3">
              <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#d8cab4]">
                {activeDim.label}
              </p>
              <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/82">
                {activeDim.focus}
              </p>
            </div>
          )}
        </div>

        {/* Grounded Measurable Examples */}
        <div className="lg:col-span-6 space-y-2.5">
          {exp.projectAnchors.map((anchor) => (
            <div
              key={anchor.projectId}
              className="border border-[#b8c3d4]/20 bg-[#080b12]/88 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#ece7e1]">
                  {anchor.projectTitle}
                </h4>
                <ExploreTruthBadge status={anchor.truthLabel} />
              </div>
              <p className="text-xs font-light leading-relaxed text-[#ece7e1]/78">
                {anchor.methodSummary}
              </p>
              <p className="font-mono text-[9px] tracking-[0.12em] text-[#d8cab4]/85">
                {anchor.signals.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — DISCOVER: Intellectual honesty across OBSERVED, LEARNED, UNRESOLVED, NEXT.
 */
export function DiscoverPanel({ lens }: { lens: ExploreLens }) {
  const items = lens.observations ?? [];

  return (
    <div className="space-y-4">
      <StageHeader lens={lens} />

      <ExploreDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="border border-[#b8c3d4]/20 bg-[#080b12]/88 p-4 flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <ExploreTruthBadge status={item.label} />
                {item.projectRef && (
                  <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#b8c3d4]/70">
                    {item.projectRef}
                  </span>
                )}
              </div>
              <h4 className="mt-2.5 text-xs tracking-[0.12em] uppercase text-[#ece7e1]">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs font-light leading-relaxed text-[#ece7e1]/78">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 05 — NEXT: Horizon exploration domains + intentional cycle back to Question.
 */
export function NextPanel({
  lens,
  onRestartLoop,
}: {
  lens: ExploreLens;
  onRestartLoop: () => void;
}) {
  const directions = lens.nextDirections ?? [];

  return (
    <div className="space-y-4">
      <StageHeader lens={lens} />

      <ExploreDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
        isLoop={lens.diagram.isLoop}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {directions.map((dir) => (
          <div
            key={dir.id}
            className="border border-[#b8c3d4]/20 bg-[#080b12]/88 p-3.5 flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#ece7e1]">
                  {dir.area}
                </h4>
                <ExploreTruthBadge status={dir.status} />
              </div>
              <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/76">
                {dir.focus}
              </p>
            </div>
            <p className="pt-2 border-t border-[#b8c3d4]/12 text-[11px] font-light italic text-[#d8cab4]/85">
              &ldquo;{dir.openQuestion}&rdquo;
            </p>
          </div>
        ))}

        {/* Closing Horizon State returning cleanly to Question */}
        <div className="border border-[#d8cab4]/40 bg-[#0c0e15]/92 p-4 flex flex-col justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#d8cab4]">
              Edge of the Known System
            </p>
            <p className="mt-2 text-xs font-light leading-relaxed text-[#ece7e1]/86">
              The work is not finished. There is always another question beyond the current system.
            </p>
          </div>

          <button
            type="button"
            onClick={onRestartLoop}
            className="self-start min-h-[38px] px-4 py-1.5 border border-[#d8cab4]/50 bg-[#d8cab4]/10 hover:bg-[#d8cab4]/20 font-mono text-[10px] tracking-[0.22em] uppercase text-[#ece7e1] transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4]"
          >
            Next Question ↺
          </button>
        </div>
      </div>
    </div>
  );
}

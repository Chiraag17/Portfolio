// ============================================================================
// ThinkStagePanels — Specialized Analytical Views for THINK Stages 01–05
// ============================================================================

'use client';

import { useState } from 'react';
import type { ThinkLens, TruthStatus } from '@/types/think';
import { ThinkDiagram } from './ThinkDiagram';

export function TruthBadge({ label }: { label: TruthStatus }) {
  const isImplemented = label === 'IMPLEMENTED';
  return (
    <span
      className={`inline-block font-mono text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 border ${
        isImplemented
          ? 'border-[#c8d6ea]/45 bg-[#c8d6ea]/10 text-[#dce6f5]'
          : 'border-[#9eb2cc]/25 bg-[#090d16]/80 text-[#9eb2cc]'
      }`}
    >
      {label}
    </span>
  );
}

/**
 * 01 — DECOMPOSE: Turning vague problems into bounded engineering systems.
 */
export function DecomposePanel({ lens }: { lens: ThinkLens }) {
  return (
    <div className="space-y-5">
      <LensHeader lens={lens} />

      <ThinkDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 border border-[#9eb2cc]/18 bg-[#090c14]/80 p-4">
          <p className="font-mono text-[9px] tracking-[0.24em] uppercase text-[#9eb2cc]">
            Pre-Implementation Questions
          </p>
          <ul className="mt-3 space-y-2">
            {(lens.considerations ?? []).map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs font-light leading-relaxed text-[#ece7e1]/82"
              >
                <span className="font-mono text-[9px] tabular-nums text-[#9eb2cc]/75 mt-0.5">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 border border-[#9eb2cc]/25 bg-[#0b0f19]/88 p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#c8d6ea]">
                Boundary Discipline
              </p>
              <TruthBadge label={lens.statusLabel} />
            </div>
            <p className="mt-2.5 text-xs font-light leading-relaxed text-[#ece7e1]/80">
              {lens.principle}
            </p>
          </div>

          <div className="pt-3 border-t border-[#9eb2cc]/15 text-[11px] font-light leading-relaxed text-[#ece7e1]/65">
            Applied in <span className="text-[#ece7e1]/90">BlogFlow AI</span> (separating
            research, graph state, human gate, and CMS adapter) and{' '}
            <span className="text-[#ece7e1]/90">Rentflix</span> (separating role dashboards, SQL
            schema, maps, and payments).
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 02 — ARCHITECT: Five-layer system decomposition with interactive project mappings.
 */
export function ArchitectPanel({ lens }: { lens: ThinkLens }) {
  const examples = lens.architectureExamples ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = examples[selectedIdx] ?? examples[0];

  return (
    <div className="space-y-5">
      <LensHeader lens={lens} />

      <ThinkDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
      />

      {active && (
        <div className="border border-[#9eb2cc]/22 bg-[#090c14]/85 p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#9eb2cc]">
                System Mapping
              </span>
              <TruthBadge label={active.truthLabel} />
            </div>

            {/* Project Architectural Lens Selector */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Architectural examples">
              {examples.map((ex, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`min-h-[34px] px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                      isSelected
                        ? 'border-[#c8d6ea]/60 bg-[#c8d6ea]/12 text-[#ece7e1]'
                        : 'border-[#9eb2cc]/20 text-[#ece7e1]/60 hover:text-[#ece7e1]/90 hover:border-[#9eb2cc]/40'
                    }`}
                  >
                    {ex.projectTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Five-Layer Architectural Breakdown */}
          <dl className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {(
              [
                ['Input', active.layers.input],
                ['Processing', active.layers.processing],
                ['State', active.layers.state],
                ['Integration', active.layers.integration],
                ['Output', active.layers.output],
              ] as const
            ).map(([layerName, value]) => (
              <div
                key={layerName}
                className="border border-[#9eb2cc]/18 bg-[#0c101a]/90 p-3"
              >
                <dt className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9eb2cc]">
                  {layerName}
                </dt>
                <dd className="mt-1.5 text-xs font-light leading-relaxed text-[#ece7e1]/84">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}

/**
 * 03 — DECIDE: Interactive engineering trade-offs analysis.
 */
export function DecidePanel({ lens }: { lens: ThinkLens }) {
  const decisions = lens.decisions ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = decisions[selectedIdx] ?? decisions[0];

  return (
    <div className="space-y-4">
      <LensHeader lens={lens} />

      <ThinkDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
      />

      {active && (
        <div className="space-y-3.5">
          {/* Trade-off Case Selector */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-2"
            role="tablist"
            aria-label="Engineering trade-offs"
          >
            {decisions.map((dec, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={dec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-3 border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                    isSelected
                      ? 'border-[#c8d6ea]/60 bg-[#0e1420]/95'
                      : 'border-[#9eb2cc]/20 bg-[#080b12]/80 hover:border-[#9eb2cc]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] text-[#9eb2cc]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.14em] uppercase text-[#9eb2cc]/80">
                      {dec.truthLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-light tracking-[0.06em] text-[#ece7e1]">
                    {dec.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Trade-Off Detail */}
          <div className="border border-[#9eb2cc]/25 bg-[#090d16]/90 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-light tracking-[0.12em] uppercase text-[#ece7e1]">
                  {active.title}
                </h4>
                {active.projectLabel && (
                  <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#9eb2cc]/75">
                    · {active.projectLabel}
                  </span>
                )}
              </div>
              <TruthBadge label={active.truthLabel} />
            </div>

            <p className="text-xs font-light leading-relaxed text-[#ece7e1]/80">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9eb2cc] mr-2">
                Constraint Context:
              </span>
              {active.constraintContext}
            </p>

            {/* Compared Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.options.map((opt) => (
                <div
                  key={opt.label}
                  className={`border p-3 ${
                    opt.selected
                      ? 'border-[#c8d6ea]/45 bg-[#c8d6ea]/8'
                      : 'border-[#ece7e1]/12 bg-[#070a10]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]">
                      {opt.label}
                    </p>
                    {opt.selected && (
                      <span className="font-mono text-[8px] tracking-[0.18em] uppercase text-[#c8d6ea]">
                        Chosen Fit
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#ece7e1]/72">
                    {opt.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Decision, Trade-off & Consequence */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 border-t border-[#9eb2cc]/15">
              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#c8d6ea]">
                  {active.truthLabel === 'IMPLEMENTED'
                    ? 'Decision Made'
                    : 'Engineering Consideration'}
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/82">
                  {active.decisionStatement}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9eb2cc]">
                  Accepted Trade-off
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/78">
                  {active.tradeoff}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9eb2cc]">
                  Architectural Consequence
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/78">
                  {active.consequence}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 04 — VALIDATE: Closed-loop verification and project feedback traces.
 */
export function ValidatePanel({ lens }: { lens: ThinkLens }) {
  const examples = lens.validationExamples ?? [];

  return (
    <div className="space-y-5">
      <LensHeader lens={lens} />

      <ThinkDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
        isLoop={lens.diagram.isLoop}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {examples.map((ex) => (
          <div
            key={ex.id}
            className="border border-[#9eb2cc]/20 bg-[#090c14]/85 p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#c8d6ea]">
                  {ex.projectTitle}
                </h4>
                <TruthBadge label={ex.truthLabel} />
              </div>

              <ol className="mt-3 space-y-1.5">
                {ex.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-center gap-2 text-xs font-light text-[#ece7e1]/84"
                  >
                    <span className="font-mono text-[9px] text-[#9eb2cc]/75">
                      {idx === ex.steps.length - 1 ? '✓' : '↓'}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="pt-2.5 border-t border-[#9eb2cc]/12 text-[11px] font-light leading-relaxed text-[#ece7e1]/65">
              {ex.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 05 — EVOLVE: Separating implemented v1 foundations from architectural direction.
 */
export function EvolvePanel({ lens }: { lens: ThinkLens }) {
  const items = lens.evolutionItems ?? [];
  const implemented = items.filter((i) => i.truthLabel === 'IMPLEMENTED');
  const direction = items.filter((i) => i.truthLabel === 'ENGINEERING DIRECTION');

  return (
    <div className="space-y-5">
      <LensHeader lens={lens} />

      <ThinkDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Implemented Foundations */}
        <section aria-labelledby="evolve-implemented" className="border border-[#c8d6ea]/28 bg-[#090d16]/88 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4
              id="evolve-implemented"
              className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#dce6f5]"
            >
              Implemented Foundations
            </h4>
            <TruthBadge label="IMPLEMENTED" />
          </div>

          <div className="space-y-2.5">
            {implemented.map((item) => (
              <div
                key={item.id}
                className="border border-[#9eb2cc]/18 bg-[#0c111d]/90 p-3"
              >
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]">
                  {item.concept}
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/78">
                  {item.detail}
                </p>
                {item.groundedIn && (
                  <p className="mt-1.5 font-mono text-[9px] tracking-[0.14em] text-[#9eb2cc]/75">
                    {item.groundedIn}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Direction */}
        <section aria-labelledby="evolve-direction" className="border border-[#9eb2cc]/20 bg-[#080b12]/84 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4
              id="evolve-direction"
              className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9eb2cc]"
            >
              Post-v1 Trajectory
            </h4>
            <TruthBadge label="ENGINEERING DIRECTION" />
          </div>

          <div className="space-y-2.5">
            {direction.map((item) => (
              <div
                key={item.id}
                className="border border-[#9eb2cc]/16 bg-[#0a0e17]/80 p-3"
              >
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]/90">
                  {item.concept}
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#ece7e1]/74">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function LensHeader({ lens }: { lens: ThinkLens }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-[#9eb2cc]">
          <span>{lens.number}</span>
          <span aria-hidden="true" className="text-[#ece7e1]/30">
            —
          </span>
          <span>{lens.title}</span>
        </div>
        <TruthBadge label={lens.statusLabel} />
      </div>

      <h3 className="mt-2.5 text-lg sm:text-xl font-light tracking-[0.12em] uppercase text-[#ece7e1]">
        {lens.question}
      </h3>
      <p className="mt-2 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/78 max-w-3xl">
        {lens.summary}
      </p>
    </div>
  );
}

// ============================================================================
// SecureStagePanels — Specialized Defensive Inspection Views for 01–05
// ============================================================================

'use client';

import { useState } from 'react';
import type { SecureLens } from '@/types/secure';
import type { TruthStatus } from '@/types/think';
import { SecureDiagram } from './SecureDiagram';
import { PerimeterMotif } from './PerimeterMotif';

function TruthTag({ label }: { label: TruthStatus }) {
  const isImplemented = label === 'IMPLEMENTED';
  return (
    <span
      className={`inline-block font-mono text-[8px] sm:text-[9px] tracking-[0.18em] uppercase px-2 py-0.5 border ${
        isImplemented
          ? 'border-[#d4a882]/45 bg-[#d4a882]/10 text-[#ead3be]'
          : 'border-[#93acc8]/28 bg-[#090d14]/85 text-[#93acc8]'
      }`}
    >
      {label}
    </span>
  );
}

function LensHeader({
  lens,
  activeState,
  reducedMotion,
}: {
  lens: SecureLens;
  activeState: 'NORMAL' | 'ANOMALY' | 'DETECTED' | 'CONTAINED' | 'VERIFIED';
  reducedMotion: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-[#93acc8]">
          <span>{lens.number}</span>
          <span aria-hidden="true" className="text-[#ece7e1]/30">
            —
          </span>
          <span>{lens.title}</span>
          <TruthTag label={lens.statusLabel} />
        </div>

        <h3 className="mt-2 text-lg sm:text-xl font-light tracking-[0.12em] uppercase text-[#ece7e1]">
          {lens.question}
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13px] font-light leading-relaxed text-[#ece7e1]/78 max-w-2xl">
          {lens.summary}
        </p>
      </div>

      <div className="shrink-0 self-start">
        <PerimeterMotif
          activeState={activeState}
          reducedMotion={reducedMotion}
          label={lens.perimeterState}
        />
      </div>
    </div>
  );
}

/**
 * 01 — THREAT: Mapping normal baseline, anomalous signals, and failure conditions.
 */
export function ThreatPanel({
  lens,
  reducedMotion,
}: {
  lens: SecureLens;
  reducedMotion: boolean;
}) {
  const states = lens.signalStates ?? [];
  const [activeIdx, setActiveIdx] = useState(1);
  const selected = states[activeIdx] ?? states[0];

  return (
    <div className="space-y-4">
      <LensHeader
        lens={lens}
        activeState={selected?.state ?? 'ANOMALY'}
        reducedMotion={reducedMotion}
      />

      <SecureDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      {/* Interactive Signal Progression */}
      <div className="border border-[#93acc8]/22 bg-[#080b12]/85 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]">
            Behavioral State Taxonomy · Select Condition
          </p>
          {selected && <TruthTag label={selected.truthLabel} />}
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"
          role="tablist"
          aria-label="System behavioral states"
        >
          {states.map((st, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-3 border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                  isSelected
                    ? 'border-[#d4a882]/60 bg-[#121015]/95'
                    : 'border-[#93acc8]/20 bg-[#090d15]/80 hover:border-[#93acc8]/45'
                }`}
              >
                <span
                  className={`block font-mono text-[9px] tracking-[0.2em] uppercase ${
                    isSelected ? 'text-[#d4a882]' : 'text-[#93acc8]/75'
                  }`}
                >
                  {st.state}
                </span>
                <p className="mt-1 text-xs font-light text-[#ece7e1]">
                  {st.label}
                </p>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="border-t border-[#93acc8]/15 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-light leading-relaxed text-[#ece7e1]/84 max-w-2xl">
              {selected.detail}
            </p>
            <span className="shrink-0 font-mono text-[9px] tracking-[0.18em] uppercase text-[#93acc8]">
              AUV Intrusion Detection Context
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 02 — BOUNDARY: Explicit trust boundaries across system layers.
 */
export function BoundaryPanel({
  lens,
  reducedMotion,
}: {
  lens: SecureLens;
  reducedMotion: boolean;
}) {
  const boundaries = lens.boundaries ?? [];

  return (
    <div className="space-y-4">
      <LensHeader
        lens={lens}
        activeState="CONTAINED"
        reducedMotion={reducedMotion}
      />

      <SecureDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      <div className="border border-[#d4a882]/30 bg-[#0b0c12]/88 px-4 py-3">
        <p className="text-xs font-light italic text-[#ece7e1]/86">
          &ldquo;A secure system is not simply one with security features; it is one where
          responsibilities and trust boundaries are explicit.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {boundaries.map((b) => (
          <div
            key={b.id}
            className="border border-[#93acc8]/20 bg-[#080c13]/88 p-3.5 flex flex-col justify-between gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#ece7e1]">
                {b.plane}
              </h4>
              <TruthTag label={b.truthLabel} />
            </div>
            <p className="text-xs font-light leading-relaxed text-[#ece7e1]/78">
              {b.controlFocus}
            </p>
            {b.projectRef && (
              <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#93acc8]/80">
                {b.projectRef}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 03 — DETECT: Strongest connection to AUV Cyberattack Detection & evaluation.
 */
export function DetectPanel({
  lens,
  reducedMotion,
}: {
  lens: SecureLens;
  reducedMotion: boolean;
}) {
  const det = lens.detectionSystem;
  const [metricIdx, setMetricIdx] = useState(0);
  if (!det) return null;

  const activeMetric = det.metrics[metricIdx] ?? det.metrics[0];

  return (
    <div className="space-y-4">
      <LensHeader
        lens={lens}
        activeState="DETECTED"
        reducedMotion={reducedMotion}
      />

      <SecureDiagram caption={lens.diagram.caption} steps={lens.diagram.steps} />

      {/* Minimal Breach State Progression */}
      <div className="border border-[#d4a882]/30 bg-[#090b12]/90 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] uppercase">
          <span className="text-[#ece7e1]/60">Normal</span>
          <span aria-hidden="true" className="text-[#93acc8]/50">
            →
          </span>
          <span className="text-[#93acc8]">Anomaly</span>
          <span aria-hidden="true" className="text-[#93acc8]/50">
            →
          </span>
          <span className="text-[#d4a882]">Detected</span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#ece7e1]/65">
          &ldquo;Detection is only useful when it can be evaluated.&rdquo;
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Models + Datasets */}
        <div className="lg:col-span-6 space-y-3">
          <div className="border border-[#93acc8]/22 bg-[#080c14]/88 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]">
                Dual Detection Models
              </p>
              <TruthTag label="IMPLEMENTED" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {det.models.map((m) => (
                <div
                  key={m.name}
                  className="border border-[#93acc8]/20 bg-[#0c111b]/90 p-3"
                >
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#ece7e1]">
                    {m.name}
                  </p>
                  <p className="mt-1 text-[11px] font-light leading-relaxed text-[#ece7e1]/72">
                    {m.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#93acc8]/22 bg-[#080c14]/88 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]">
                Benchmark Datasets
              </p>
              <TruthTag label="IMPLEMENTED" />
            </div>
            <div className="space-y-1.5">
              {det.datasets.map((ds) => (
                <div
                  key={ds.name}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border border-[#93acc8]/14 bg-[#0a0f18] px-3 py-2"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#c8d6ea]">
                    {ds.name}
                  </span>
                  <span className="text-[11px] font-light text-[#ece7e1]/72">
                    {ds.context}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Validation Concepts (No Invented Scores) */}
        <div className="lg:col-span-6 border border-[#93acc8]/22 bg-[#080c14]/88 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]">
                Evaluation Methodology
              </p>
              <TruthTag label="IMPLEMENTED" />
            </div>

            <div
              className="grid grid-cols-2 gap-1.5"
              role="tablist"
              aria-label="Anomaly detection evaluation metrics"
            >
              {det.metrics.map((metric, idx) => {
                const isSelected = idx === metricIdx;
                return (
                  <button
                    key={metric.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setMetricIdx(idx)}
                    className={`min-h-[38px] px-3 py-2 text-left font-mono text-[10px] tracking-[0.14em] uppercase border transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#c8d6ea] ${
                      isSelected
                        ? 'border-[#d4a882]/60 bg-[#d4a882]/10 text-[#ece7e1]'
                        : 'border-[#93acc8]/20 bg-[#0b0f18] text-[#ece7e1]/65 hover:text-[#ece7e1]'
                    }`}
                  >
                    {metric.name}
                  </button>
                );
              })}
            </div>

            {activeMetric && (
              <div className="border border-[#93acc8]/18 bg-[#0b1019] p-3">
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#d4a882]">
                  {activeMetric.name}
                </p>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#ece7e1]/82">
                  {activeMetric.role}
                </p>
              </div>
            )}
          </div>

          <div className="pt-2.5 border-t border-[#93acc8]/15">
            <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#ece7e1]/48">
              Verified Pipeline Stack
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-[#c8d6ea]/85">
              {det.stack.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — CONTAIN & 05 — RECOVER: Explicit truth distinction between implemented
 * boundaries/handling and future engineering direction.
 */
export function ResilienceStagePanel({
  lens,
  activeState,
  principleQuote,
  reducedMotion,
}: {
  lens: SecureLens;
  activeState: 'CONTAINED' | 'VERIFIED';
  principleQuote: string;
  reducedMotion: boolean;
}) {
  const items = lens.resilienceItems ?? [];
  const implemented = items.filter((i) => i.truthLabel === 'IMPLEMENTED');
  const principleOrDirection = items.filter((i) => i.truthLabel !== 'IMPLEMENTED');

  return (
    <div className="space-y-4">
      <LensHeader
        lens={lens}
        activeState={activeState}
        reducedMotion={reducedMotion}
      />

      <SecureDiagram
        caption={lens.diagram.caption}
        steps={lens.diagram.steps}
        isLoop={lens.diagram.isLoop}
      />

      <div className="border border-[#93acc8]/22 bg-[#090d14]/88 px-4 py-2.5">
        <p className="text-xs font-light italic text-[#ece7e1]/85">
          &ldquo;{principleQuote}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="border border-[#d4a882]/30 bg-[#090c14]/88 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#ead3be]">
              Current System Scope
            </p>
            <TruthTag label="IMPLEMENTED" />
          </div>
          {implemented.map((item) => (
            <div
              key={item.id}
              className="border border-[#93acc8]/18 bg-[#0c1019] p-3 space-y-1.5"
            >
              <h4 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]">
                {item.title}
              </h4>
              <p className="text-xs font-light leading-relaxed text-[#ece7e1]/78">
                {item.detail}
              </p>
              {item.groundedIn && (
                <p className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#93acc8]/80">
                  {item.groundedIn}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="border border-[#93acc8]/22 bg-[#080b12]/86 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#93acc8]">
              Principles &amp; Future Direction
            </p>
            <TruthTag label="ENGINEERING DIRECTION" />
          </div>
          {principleOrDirection.map((item) => (
            <div
              key={item.id}
              className="border border-[#93acc8]/16 bg-[#0a0e16] p-3 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]/92">
                  {item.title}
                </h4>
                <TruthTag label={item.truthLabel} />
              </div>
              <p className="text-xs font-light leading-relaxed text-[#ece7e1]/75">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

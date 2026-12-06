// ============================================================================
// ExploreMotif — Horizon Trajectory Signal & Cyclical Exploration Loop UI
// ============================================================================

'use client';

import { CURRENT_RESEARCH_SIGNAL, EXPLORE_LENSES } from '@/data/explore';
import type { ExploreLensId } from '@/types/explore';

interface HorizonSignalMotifProps {
  activeStepIndex?: number;
  reducedMotion?: boolean;
  compact?: boolean;
}

const NODE_COORDS: [number, number][] = [
  [10, 34],
  [21, 21],
  [36, 15],
  [52, 18],
  [66, 28],
];

/**
 * Minimal orbital-horizon SVG symbolizing signals from the unknown edge of the
 * Observatory. Renders a thin open trajectory arc and current stage beacon,
 * remaining strictly static under `prefers-reduced-motion`.
 */
export function HorizonSignalMotif({
  activeStepIndex = 0,
  reducedMotion = false,
  compact = false,
}: HorizonSignalMotifProps) {
  const safeIndex = Math.max(0, Math.min(NODE_COORDS.length - 1, activeStepIndex));
  const [cx, cy] = NODE_COORDS[safeIndex];

  return (
    <div className="border border-[#d8cab4]/24 bg-[#07090e]/82 px-3.5 py-2.5 flex items-center gap-3.5 max-w-md">
      <svg
        viewBox="0 0 76 44"
        className="w-16 h-10 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        {/* Horizon plane reference line */}
        <line
          x1="4"
          y1="38"
          x2="72"
          y2="38"
          stroke="#b8c3d4"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />

        {/* Open exploration arc stretching toward unknown */}
        <path
          d="M 8 36 Q 36 4 68 30"
          stroke="#d8cab4"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="2.5 2.5"
        />

        {/* Subtle trajectory nodes */}
        {NODE_COORDS.map(([x, y], idx) => (
          <circle
            key={idx}
            cx={x}
            cy={y}
            r={idx === safeIndex ? 1.8 : 1.1}
            fill={idx <= safeIndex ? '#d8cab4' : '#b8c3d4'}
            fillOpacity={idx === safeIndex ? 0.95 : idx < safeIndex ? 0.5 : 0.25}
          />
        ))}

        {/* Active inquiry ring */}
        <circle
          cx={cx}
          cy={cy}
          r="4.5"
          stroke="#d8cab4"
          strokeOpacity="0.55"
          strokeWidth="0.8"
          className={
            !reducedMotion ? 'transition-all duration-500 ease-out' : undefined
          }
        />
      </svg>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[8px] tracking-[0.22em] uppercase">
          <span className="text-[#d8cab4]">{CURRENT_RESEARCH_SIGNAL.eyebrow}</span>
          <span aria-hidden="true" className="text-[#ece7e1]/25">
            ·
          </span>
          <span className="text-[#b8c3d4]/85">{CURRENT_RESEARCH_SIGNAL.status}</span>
        </div>
        <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#ece7e1]">
          {CURRENT_RESEARCH_SIGNAL.topic}
        </p>
        {!compact && (
          <p className="mt-0.5 text-[11px] font-light leading-snug text-[#ece7e1]/70">
            {CURRENT_RESEARCH_SIGNAL.question}
          </p>
        )}
      </div>
    </div>
  );
}

interface ExplorationLoopTrackProps {
  activeLensId: ExploreLensId;
  onSelectLens: (id: ExploreLensId) => void;
  reducedMotion: boolean;
}

/**
 * Interactive 5-node cyclical exploration loop bar inside the inspection chamber:
 * QUESTION -> HYPOTHESIS -> EXPERIMENT -> DISCOVER -> NEXT -> (loop back to QUESTION)
 */
export function ExplorationLoopTrack({
  activeLensId,
  onSelectLens,
  reducedMotion,
}: ExplorationLoopTrackProps) {
  const activeIdx = EXPLORE_LENSES.findIndex((l) => l.id === activeLensId);

  return (
    <div
      aria-label="Cyclical exploration loop"
      className="hidden md:block shrink-0 border-b border-[#d8cab4]/14 bg-[#06080d]/70 px-4 sm:px-6 py-2.5 overflow-x-auto"
    >
      <div className="flex items-center justify-between gap-1.5 min-w-max md:min-w-0">
        {EXPLORE_LENSES.map((item, idx) => {
          const isActive = idx === activeIdx;
          const isVisitedOrPrior = idx < activeIdx;

          return (
            <div key={item.id} className="flex items-center flex-1 last:flex-none min-w-0">
              <button
                type="button"
                onClick={() => onSelectLens(item.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`px-2.5 py-1 border font-mono text-[9px] tracking-[0.16em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
                  !reducedMotion ? 'transition-colors duration-300' : ''
                } ${
                  isActive
                    ? 'border-[#d8cab4]/65 bg-[#d8cab4]/12 text-[#ece7e1]'
                    : isVisitedOrPrior
                      ? 'border-[#b8c3d4]/30 text-[#d8cab4]/80 hover:text-[#ece7e1]'
                      : 'border-[#ece7e1]/12 text-[#ece7e1]/50 hover:text-[#ece7e1]/85'
                }`}
              >
                {item.number} {item.title}
              </button>

              {idx < EXPLORE_LENSES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mx-1.5 h-px flex-1 min-w-3 ${
                    !reducedMotion ? 'transition-colors duration-300' : ''
                  } ${
                    isVisitedOrPrior ? 'bg-[#d8cab4]/50' : 'bg-[#ece7e1]/15'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Intentional loop-back path from 05 Next -> 01 Question */}
        <button
          type="button"
          onClick={() => onSelectLens('question')}
          aria-label="Return to 01 Question to restart exploration loop"
          className={`ml-2 shrink-0 px-2 py-1 border font-mono text-[9px] tracking-[0.16em] uppercase cursor-pointer focus-visible:outline-1 focus-visible:outline-[#d8cab4] ${
            activeLensId === 'next'
              ? 'border-[#d8cab4]/65 text-[#d8cab4] bg-[#d8cab4]/10'
              : 'border-transparent text-[#b8c3d4]/55 hover:text-[#d8cab4]'
          }`}
        >
          ↺ 01
        </button>
      </div>
    </div>
  );
}

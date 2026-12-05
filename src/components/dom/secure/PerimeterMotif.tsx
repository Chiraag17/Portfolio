// ============================================================================
// PerimeterMotif — Restrained Architectural Boundary & State Telemetry Motif
// ============================================================================

'use client';

interface PerimeterMotifProps {
  activeState?: 'NORMAL' | 'ANOMALY' | 'DETECTED' | 'CONTAINED' | 'VERIFIED';
  reducedMotion?: boolean;
  label?: string;
}

/**
 * Minimal concentric SVG bastion boundary motif echoing the physical 4-pylon
 * SecureBastion geometry in 3D space. Static under reducedMotion, restrained
 * monochrome steel & bronze-amber hairlines with zero neon glow.
 */
export function PerimeterMotif({
  activeState = 'VERIFIED',
  reducedMotion = false,
  label = 'Perimeter Geometry',
}: PerimeterMotifProps) {
  const isAlertState = activeState === 'ANOMALY' || activeState === 'DETECTED';
  const coreStroke = isAlertState ? '#d4a882' : '#93acc8';

  return (
    <div className="inline-flex items-center gap-3 border border-[#93acc8]/22 bg-[#07090e]/85 px-3 py-2">
      <svg
        viewBox="0 0 48 48"
        className="w-9 h-9 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        {/* Outer bastion square pylons */}
        <rect x="4" y="4" width="3" height="3" fill="#93acc8" fillOpacity="0.65" />
        <rect x="41" y="4" width="3" height="3" fill="#93acc8" fillOpacity="0.65" />
        <rect x="4" y="41" width="3" height="3" fill="#93acc8" fillOpacity="0.65" />
        <rect x="41" y="41" width="3" height="3" fill="#93acc8" fillOpacity="0.65" />

        {/* Outer perimeter lintel boundary */}
        <circle
          cx="24"
          cy="24"
          r="17"
          stroke="#93acc8"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          strokeDasharray="3 3"
        />

        {/* Inner trust perimeter ring */}
        <circle
          cx="24"
          cy="24"
          r="10.5"
          stroke={coreStroke}
          strokeOpacity={isAlertState ? '0.85' : '0.6'}
          strokeWidth="1"
          className={
            !reducedMotion && isAlertState ? 'transition-opacity duration-500' : undefined
          }
        />

        {/* Central monolith inspection core */}
        <rect
          x="21"
          y="21"
          width="6"
          height="6"
          stroke={coreStroke}
          strokeWidth="1"
          fill={coreStroke}
          fillOpacity={isAlertState ? '0.2' : '0.1'}
        />
      </svg>

      <div className="min-w-0">
        <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-[#93acc8]/80">
          {label}
        </p>
        <p
          className={`mt-0.5 font-mono text-[10px] tracking-[0.2em] uppercase ${
            isAlertState ? 'text-[#d4a882]' : 'text-[#c8d6ea]'
          }`}
        >
          {activeState}
        </p>
      </div>
    </div>
  );
}

export function HeroRibbonFallback() {
  return (
    <svg
      className="ribbon-fallback-svg"
      viewBox="0 0 680 560"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbon-cobalt-a" x1="120" y1="80" x2="560" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B61FF" />
          <stop offset="48%" stopColor="#2348F5" />
          <stop offset="100%" stopColor="#122894" />
        </linearGradient>
        <linearGradient id="ribbon-cobalt-b" x1="540" y1="110" x2="150" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DCE2FF" stopOpacity="0.92" />
          <stop offset="28%" stopColor="#4868FA" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1932AC" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="ribbon-silver-edge" x1="90" y1="260" x2="590" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C5C9D5" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#F5F3EC" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C5C9D5" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="ribbon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2348F5" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#171B25" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="350" cy="285" rx="260" ry="205" fill="url(#ribbon-glow)" />

      {/* Outer mathematical echo mesh */}
      <ellipse cx="344" cy="280" rx="228" ry="126" transform="rotate(-24 344 280)" stroke="#C5C9D5" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 7" />
      <ellipse cx="344" cy="280" rx="250" ry="152" transform="rotate(14 344 280)" stroke="#DCE2FF" strokeOpacity="0.12" strokeWidth="1" />

      {/* Back fold */}
      <path
        d="M126 300C132 165 268 106 392 128C496 146 574 218 552 316C532 406 410 448 292 426C216 412 162 372 138 332L188 308C210 344 260 368 318 378C406 394 484 360 496 298C510 228 456 184 378 170C284 154 196 196 184 294Z"
        fill="url(#ribbon-cobalt-a)"
      />

      {/* Crossing satin fold */}
      <path
        d="M150 264C202 152 332 212 414 276C484 330 536 334 552 290C544 372 478 410 398 344C320 278 232 214 176 312C150 356 132 334 126 300C130 286 140 274 150 264Z"
        fill="url(#ribbon-cobalt-b)"
      />

      {/* Contour lines across the ribbon surface */}
      <path
        d="M138 298C164 176 286 132 396 154C490 172 544 234 532 308"
        stroke="#DCE2FF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M162 294C188 202 294 158 390 178C466 194 510 242 504 300"
        stroke="#DCE2FF"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M158 300C224 218 326 248 408 312C462 354 516 362 544 316"
        stroke="url(#ribbon-silver-edge)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M126 300C132 165 268 106 392 128C496 146 574 218 552 316"
        stroke="url(#ribbon-silver-edge)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SurfaceMeshAccent({ className }: { className?: string }) {
  const curves = Array.from({ length: 12 }, (_, i) => {
    const t = i / 11;
    const y0 = 180 + t * 145;
    const c1y = 65 + t * 175;
    const c2y = 290 - t * 120;
    const y1 = 140 + t * 155;
    return {
      d: `M -20 ${y0.toFixed(1)} C 180 ${c1y.toFixed(1)}, 380 ${c2y.toFixed(1)}, 620 ${y1.toFixed(1)}`,
      opacity: (0.12 + Math.sin(t * Math.PI) * 0.34).toFixed(2),
      stroke: i === 5 || i === 6 ? "#3B61FF" : "#C5C9D5",
      width: i === 5 ? 1.5 : 1,
    };
  });

  return (
    <svg
      className={className ? `surface-mesh-accent ${className}` : "surface-mesh-accent"}
      viewBox="0 0 600 340"
      fill="none"
      aria-hidden="true"
    >
      {curves.map((curve, idx) => (
        <path
          key={idx}
          d={curve.d}
          stroke={curve.stroke}
          strokeOpacity={curve.opacity}
          strokeWidth={curve.width}
        />
      ))}
    </svg>
  );
}

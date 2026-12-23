function InkGesture({ texture = false }: { texture?: boolean }) {
  return (
    <g className="ink-gesture">
      <path d="M598 98C458 39 273 67 177 172C75 285 102 456 225 521C351 588 538 543 652 410C534 494 387 520 274 472C158 423 152 299 231 206C311 112 444 86 598 98Z" fill="currentColor" />
      <path d="M279 566C307 391 373 226 455 104C420 247 380 388 347 515C410 397 483 272 563 184C533 306 526 420 553 490C572 534 611 519 652 463" stroke="currentColor" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M455 104C422 174 390 248 367 324M563 184C544 243 533 298 529 342" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M157 548C272 527 428 533 624 569" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      {texture ? (
        <g className="ink-grain" stroke="#f7f5ef" strokeLinecap="round">
          <path d="M175 308l16-35M184 332l11-25M201 400l15 22M249 477l22 10M323 506l17 3M480 98l21 2M540 102l16 2" strokeWidth="2" />
          <path d="M282 535l9-36M302 557l8-42M527 480l7 23M549 511l9 10" strokeWidth="1.5" />
        </g>
      ) : null}
    </g>
  );
}

/** Small header/footer signature mark — preserved untouched. */
export function SignatureMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="80 40 610 560" fill="none" aria-hidden="true">
      <InkGesture />
    </svg>
  );
}

/**
 * Original asymmetric calligraphic hero composition (non-monogram).
 * Combines sweeping variable-width tapered ink strokes, dry-brush porcelain
 * bristle splits, restrained ink flecks, and fine cobalt tension threads.
 */
export function InkHeroArtwork() {
  return (
    <svg
      className="canvas-hero-svg"
      viewBox="0 0 880 680"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="canvas-mist-wash" cx="56%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#E3E8FA" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#E3E8FA" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F7F5EF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="canvas-ink-depth" x1="160" y1="540" x2="780" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#181B24" />
          <stop offset="60%" stopColor="#1E2332" />
          <stop offset="100%" stopColor="#181B24" />
        </linearGradient>
      </defs>

      {/* Atmospheric Mist wash layer (slowest parallax) */}
      <g className="canvas-layer-wash">
        <ellipse cx="508" cy="318" rx="340" ry="270" fill="url(#canvas-mist-wash)" />
        <path
          d="M174 470C270 374 378 308 518 258C618 222 714 198 812 184"
          stroke="#E3E8FA"
          strokeWidth="62"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
      </g>

      {/* Secondary faint counter-brush sweep */}
      <g className="canvas-layer-echo">
        <path
          d="M236 164C344 106 498 118 614 214C702 287 746 392 730 502C718 408 668 318 584 246C474 152 346 134 236 164Z"
          fill="#181B24"
          fillOpacity="0.14"
        />
        <path
          d="M148 394C276 346 410 356 544 424"
          stroke="#181B24"
          strokeOpacity="0.12"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="4 9"
        />
      </g>

      {/* Primary expressive sweeping calligraphy strokes (mid parallax) */}
      <g className="canvas-layer-ink">
        {/* Main diagonal sweeping crest: hair-fine start -> full brush belly -> razor taper */}
        <path
          className="canvas-stroke-main"
          d="M784 96C722 104 644 134 556 196C422 290 296 420 122 574C106 588 122 596 144 584C294 504 426 390 546 284C642 198 724 138 796 108C804 104 798 94 784 96Z"
          fill="url(#canvas-ink-depth)"
        />

        {/* Expressive counter-arc sweeping low and curling upward like a lifting brush */}
        <path
          className="canvas-stroke-arc"
          d="M232 232C280 182 372 178 432 224C498 274 522 368 486 462C462 524 416 566 364 590C438 564 508 504 542 426C584 328 552 216 468 164C390 116 286 136 226 218C220 226 226 238 232 232Z"
          fill="#181B24"
        />

        {/* Weighted anchor slash through lower quadrant */}
        <path
          className="canvas-stroke-slash"
          d="M242 544C364 508 518 508 698 548C716 552 720 538 702 532C534 480 374 484 236 530C224 534 228 548 242 544Z"
          fill="#181B24"
        />

        {/* Dry-brush porcelain bristle splits carved inside the heavy curves */}
        <g className="canvas-drybrush" stroke="#F7F5EF" strokeLinecap="round">
          <path d="M276 474C364 398 446 318 532 246" strokeWidth="2.8" strokeOpacity="0.88" />
          <path d="M186 544C236 502 288 456 336 410" strokeWidth="1.9" strokeOpacity="0.85" />
          <path d="M614 166C662 138 708 118 750 106" strokeWidth="2.2" strokeOpacity="0.72" />
          <path d="M518 332C528 386 512 440 486 482" strokeWidth="2.6" strokeOpacity="0.8" />
          <path d="M412 162C462 178 498 214 522 260" strokeWidth="1.8" strokeOpacity="0.75" />
          <path d="M548 512C598 518 648 528 690 540" strokeWidth="2" strokeOpacity="0.85" />
        </g>

        {/* Restrained dry-brush ink flecks near the lift points */}
        <g fill="#181B24">
          <path d="M776 132c14-9 28-14 38-13-11 8-22 14-38 13Z" fillOpacity="0.62" />
          <path d="M162 596c18-10 34-14 48-11-16 8-30 14-48 11Z" fillOpacity="0.48" />
          <circle cx="808" cy="84" r="2.2" fillOpacity="0.45" />
          <circle cx="718" cy="566" r="2.6" fillOpacity="0.52" />
          <path d="M356 606c12-4 23-8 34-14-10 9-20 14-34 14Z" fillOpacity="0.42" />
        </g>
      </g>

      {/* Fine cobalt tension threads extending from the ink (fastest parallax) */}
      <g className="canvas-layer-cobalt">
        <path
          className="ink-cobalt-line ink-cobalt-line-one"
          d="M546 284C626 244 714 234 832 252"
          stroke="#3659E8"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          className="ink-cobalt-line ink-cobalt-line-two"
          d="M466 362C336 392 206 396 52 366"
          stroke="#3659E8"
          strokeWidth="1.2"
          strokeOpacity="0.82"
          strokeLinecap="round"
        />
        <path
          className="ink-cobalt-line ink-cobalt-line-three"
          d="M542 426C628 456 710 468 824 448"
          stroke="#3659E8"
          strokeWidth="1"
          strokeOpacity="0.58"
          strokeLinecap="round"
        />
        <path
          className="ink-cobalt-line ink-cobalt-line-drop"
          d="M364 590C340 622 332 648 332 680"
          stroke="#3659E8"
          strokeWidth="1.6"
          strokeOpacity="0.8"
          strokeLinecap="round"
        />
        <circle className="canvas-cobalt-dot" cx="834" cy="252" r="4" fill="#3659E8" />
        <circle className="canvas-cobalt-dot" cx="50" cy="366" r="2.6" fill="#3659E8" />
        <circle className="canvas-cobalt-dot" cx="826" cy="448" r="2.2" fill="#3659E8" fillOpacity="0.7" />
        <circle cx="546" cy="284" r="3" fill="#F7F5EF" stroke="#3659E8" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/** Refined abstract BlogFlow AI branching workflow artwork (fallback until real screenshots exist). */
export function BlogflowInkArtwork() {
  return (
    <svg className="blogflow-ink-artwork" viewBox="0 0 780 560" fill="none" aria-hidden="true">
      <path d="M37 430C179 410 227 315 300 316C401 317 452 218 548 192C632 170 672 129 752 105" stroke="#3659E8" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M49 456C176 430 236 369 310 363C432 352 476 258 557 249C651 237 694 178 747 161" stroke="#3659E8" strokeOpacity="0.4" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M70 484C180 453 227 416 323 417C454 419 485 306 580 303C658 301 703 262 748 229" stroke="#181B24" strokeOpacity="0.22" strokeWidth="1.1" strokeLinecap="round" />
      <g className="bf-sheet bf-sheet-left">
        <path d="M162 88L347 62L397 353L208 379Z" fill="#F7F5EF" fillOpacity="0.82" stroke="#181B24" strokeOpacity="0.32" strokeWidth="1.5" />
        <path d="M183 116L327 97M190 138L299 123M198 164L272 154" stroke="#181B24" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="bf-sheet bf-sheet-mid">
        <path d="M267 143L488 109L521 394L304 430Z" fill="#E3E8FA" fillOpacity="0.8" stroke="#3659E8" strokeOpacity="0.6" strokeWidth="1.7" />
        <path d="M288 176L466 149M293 196L438 175" stroke="#181B24" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="bf-sheet bf-sheet-right">
        <path d="M388 62L597 113L543 400L340 350Z" fill="#F7F5EF" fillOpacity="0.92" stroke="#181B24" strokeOpacity="0.48" strokeWidth="1.6" />
        <path d="M402 96L562 135M398 118L528 148M392 146L492 170" stroke="#181B24" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M117 333C200 303 225 249 287 266C348 281 372 343 436 320C505 295 544 204 650 182" stroke="#181B24" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M117 333C200 303 225 249 287 266C348 281 372 343 436 320C505 295 544 204 650 182" stroke="#F7F5EF" strokeOpacity="0.68" strokeWidth="1" strokeDasharray="4 10" strokeLinecap="round" />
      {[117, 219, 287, 365, 436, 539, 650].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy={[333, 280, 266, 320, 320, 228, 182][index]}
          r={index === 4 ? 8.5 : 5}
          fill={index === 4 ? "#3659E8" : "#181B24"}
          stroke="#F7F5EF"
          strokeWidth="2.2"
        />
      ))}
      <path d="M436 320C466 396 528 445 619 452M435 320C408 396 370 451 289 475" stroke="#3659E8" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="619" cy="452" r="3.5" fill="#3659E8" />
      <circle cx="289" cy="475" r="3.5" fill="#3659E8" />
      <path d="M76 105h53M76 115h32M626 412h63M652 422h37" stroke="#181B24" strokeOpacity="0.32" strokeWidth="1" />
    </svg>
  );
}

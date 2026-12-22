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

export function SignatureMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="80 40 610 560" fill="none" aria-hidden="true"><InkGesture /></svg>;
}

export function InkHeroArtwork() {
  return (
    <svg className="ink-hero-artwork" viewBox="0 0 780 680" fill="none" aria-hidden="true">
      <InkGesture texture />
      <path className="ink-cobalt-line ink-cobalt-line-one" d="M553 512C616 500 664 479 719 444" stroke="#3659e8" strokeWidth="2.5" strokeLinecap="round" />
      <path className="ink-cobalt-line ink-cobalt-line-two" d="M586 526C658 516 696 509 756 490" stroke="#3659e8" strokeWidth="1.3" strokeLinecap="round" />
      <path className="ink-cobalt-line ink-cobalt-line-three" d="M608 541C668 548 708 558 760 563" stroke="#3659e8" strokeOpacity=".55" strokeWidth=".8" strokeLinecap="round" />
      <circle cx="724" cy="442" r="3" fill="#3659e8" />
      <circle cx="758" cy="490" r="1.8" fill="#3659e8" />
      <path d="M185 570l24 4M198 582l12 3M668 101l9 4" stroke="#181b24" strokeOpacity=".35" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BlogflowInkArtwork() {
  return (
    <svg className="blogflow-ink-artwork" viewBox="0 0 780 560" fill="none" aria-hidden="true">
      <path d="M37 430C179 410 227 315 300 316C401 317 452 218 548 192C632 170 672 129 752 105" stroke="#3659e8" strokeWidth="3" strokeLinecap="round" />
      <path d="M49 456C176 430 236 369 310 363C432 352 476 258 557 249C651 237 694 178 747 161" stroke="#3659e8" strokeOpacity=".43" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M70 484C180 453 227 416 323 417C454 419 485 306 580 303C658 301 703 262 748 229" stroke="#181b24" strokeOpacity=".26" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M162 88L347 62L397 353L208 379Z" fill="#f7f5ef" fillOpacity=".72" stroke="#181b24" strokeOpacity=".38" strokeWidth="1.6" />
      <path d="M267 143L488 109L521 394L304 430Z" fill="#e3e8fa" fillOpacity=".72" stroke="#3659e8" strokeOpacity=".6" strokeWidth="1.8" />
      <path d="M388 62L597 113L543 400L340 350Z" fill="#e8e9e7" fillOpacity=".8" stroke="#181b24" strokeOpacity=".55" strokeWidth="1.8" />
      <path d="M183 112L327 93M190 132L299 117M285 172L466 145M291 190L438 170M395 91L561 130M391 112L526 142" stroke="#181b24" strokeOpacity=".37" strokeWidth="2" strokeLinecap="round" />
      <path d="M117 333C200 303 225 249 287 266C348 281 372 343 436 320C505 295 544 204 650 182" stroke="#181b24" strokeWidth="7" strokeLinecap="round" />
      <path d="M117 333C200 303 225 249 287 266C348 281 372 343 436 320C505 295 544 204 650 182" stroke="#f7f5ef" strokeOpacity=".62" strokeWidth="1" strokeDasharray="4 10" strokeLinecap="round" />
      {[117, 219, 287, 365, 436, 539, 650].map((x, index) => (
        <circle key={x} cx={x} cy={[333, 280, 266, 320, 320, 228, 182][index]} r={index === 4 ? 8 : 5} fill={index === 4 ? "#3659e8" : "#181b24"} stroke="#f7f5ef" strokeWidth="2" />
      ))}
      <path d="M436 320C466 396 528 445 619 452M435 320C408 396 370 451 289 475" stroke="#3659e8" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="619" cy="452" r="3" fill="#3659e8" />
      <circle cx="289" cy="475" r="3" fill="#3659e8" />
      <path d="M76 105h53M76 115h32M626 412h63M652 422h37" stroke="#181b24" strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}

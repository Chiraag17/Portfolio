export function SignatureMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 112 74" fill="none" aria-hidden="true">
      <path d="M52 15C40 3 18 9 12 27C4 49 20 67 42 62C48 61 53 58 57 54" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M52 61C57 40 62 21 67 15C68 29 71 45 77 49C85 39 94 21 102 12C98 33 96 50 103 61" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 69C39 65 71 68 103 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function InkHeroArtwork() {
  return (
    <svg className="ink-hero-artwork" viewBox="0 0 780 680" fill="none" aria-hidden="true">
      <path className="ink-stroke ink-stroke-one" d="M610 93C483 37 333 80 245 185C143 306 174 479 317 546C432 600 602 550 680 425" stroke="#171713" strokeWidth="51" strokeLinecap="round" />
      <path className="ink-stroke ink-stroke-two" d="M510 69C442 170 348 310 297 455C275 516 268 568 283 628" stroke="#171713" strokeWidth="36" strokeLinecap="round" />
      <path className="ink-stroke ink-stroke-three" d="M353 443C421 326 520 245 615 163C581 266 559 374 574 495" stroke="#171713" strokeWidth="29" strokeLinecap="round" strokeLinejoin="round" />
      <path className="ink-stroke ink-stroke-four" d="M154 568C301 542 487 548 665 582" stroke="#171713" strokeWidth="8" strokeLinecap="round" />
      <path d="M144 594C282 565 499 566 678 600M262 164C354 91 489 60 590 79M599 487C626 454 641 417 645 380" stroke="#171713" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
      <path d="M687 129C675 167 665 208 667 249" stroke="#b44831" strokeWidth="8" strokeLinecap="round" />
      <circle cx="689" cy="114" r="5" fill="#b44831" />
      <circle cx="207" cy="512" r="2.5" fill="#171713" />
      <circle cx="225" cy="526" r="1.5" fill="#171713" />
      <circle cx="703" cy="613" r="2" fill="#171713" />
      <path d="M695 103L707 94M691 83L695 69M713 117L729 115" stroke="#b44831" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BlogflowInkArtwork() {
  return (
    <svg className="blogflow-ink-artwork" viewBox="0 0 780 560" fill="none" aria-hidden="true">
      <path d="M46 458C158 377 183 197 316 205C407 211 389 382 510 378C610 375 632 216 730 136" stroke="#b44831" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 480C184 411 230 273 305 278C388 284 412 436 526 435C628 434 659 292 745 230" stroke="#171713" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(138 88) rotate(-10 114 149)">
        <path d="M0 0H231V302H0Z" fill="#e3dccc" stroke="#171713" strokeWidth="2" />
        <path d="M26 41H202M26 62H176M26 142H198M26 163H160M26 226H197" stroke="#171713" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
        <path d="M26 98C61 78 99 115 131 93C157 75 177 83 199 94" stroke="#b44831" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(367 130) rotate(8 111 146)">
        <path d="M0 0H223V296H0Z" fill="#f8f4e9" stroke="#171713" strokeWidth="3" />
        <path d="M28 35H187M28 58H134M28 112H187M28 137H169M28 161H185M28 222H185M28 247H128" stroke="#171713" strokeOpacity=".56" strokeWidth="3" strokeLinecap="round" />
        <path d="M30 91H104" stroke="#b44831" strokeWidth="7" strokeLinecap="round" />
      </g>
      <circle cx="318" cy="205" r="7" fill="#171713" />
      <circle cx="510" cy="378" r="8" fill="#b44831" />
      <path d="M92 119C98 111 106 106 116 104M640 463C653 460 662 455 670 444" stroke="#171713" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

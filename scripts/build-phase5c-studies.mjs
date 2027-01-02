import { writeFileSync, mkdirSync } from "node:fs";
import { atelierIntroduction, projectExhibition, siteMeta } from "../lib/content.ts";

const out = "docs/fieldnotes/phase5c";
mkdirSync(out, { recursive: true });
// Original display alphabet. Chamfered outer corners, open counters and narrow
// proportions; these paths are drawn for the study, not traced from a logo.
const glyphs = {
  C: [96, "M12 0H96V32H34V118H96V150H12L0 138V12Z"],
  H: [96, "M0 0H32V57H64V0H96V150H64V89H32V150H0Z"],
  I: [44, "M0 0H44V150H0Z"],
  R: [98, "M0 0H82L96 14V77L80 91L100 150H64L47 96H32V150H0ZM32 30V65H64V30Z"],
  A: [98, "M22 0H76L98 150H64L60 115H36L32 150H0ZM43 34L39 85H57L53 34Z"],
  G: [98, "M12 0H98V32H34V118H66V92H50V64H98V150H12L0 138V12Z"],
  M: [112, "M0 150V0H34L56 53L78 0H112V150H80V62L57 108H55L32 62V150Z"],
  U: [96, "M0 0H32V118H64V0H96V136L82 150H14L0 136Z"],
  T: [96, "M0 0H96V32H64V150H32V32H0Z"],
  P: [96, "M0 0H82L96 14V83L82 97H32V150H0ZM32 30V67H64V30Z"],
};

function title(concept) {
  let index = 0;
  const clips = [];
  const rows = ["CHIRAAG", "MUTUPURI"].map((word, row) => {
    let x = row ? (concept === "a" ? 58 : 22) : 0;
    return `<g class="title-row" transform="translate(0 ${row * 170})">${[...word].map(letter => {
      const [width, path] = glyphs[letter];
      const id = `letter-${index}`;
      const asset = ["blogflow", "rentflix", "auv"][Math.floor(index / 2) % 3];
      clips.push(`<clipPath id="${id}" clipPathUnits="userSpaceOnUse"><path d="${path}" fill-rule="evenodd" clip-rule="evenodd"/></clipPath>`);
      const markup = `<g transform="translate(${x} 0)"><g class="glyph" data-letter="${index++}"><path class="letter-depth" d="${path}" fill-rule="evenodd" transform="translate(1 3)"/><path class="letter-ivory" d="${path}" fill-rule="evenodd"/><path class="letter-print" d="${path}" fill-rule="evenodd" fill="url(#print)"/><g class="world" clip-path="url(#${id})"><image class="world-image" data-world="${asset}" href="assets/${asset}.webp" x="-34" y="-15" width="${width + 80}" height="185" preserveAspectRatio="xMidYMid slice"/></g></g></g>`;
      x += width + 10;
      return markup;
    }).join("")}</g>`;
  }).join("");
  return `<svg class="title-art" viewBox="-6 -8 888 338" aria-hidden="true"><defs><pattern id="print" width="220" height="150" patternUnits="userSpaceOnUse"><image href="assets/contact-sheet.webp" width="320" height="215" x="-40" y="-25"/></pattern>${clips.join("")}</defs>${rows}</svg>`;
}

function collage() {
  return `<div class="collage" aria-hidden="true">
    <div class="fragment architecture" data-shift="-1"><div class="fragment-settle"><img src="assets/contact-sheet.webp" alt="" width="1536" height="1024"><span>Studies in form</span></div></div>
    <div class="fragment paper" data-shift="1"><div class="fragment-settle"><img src="assets/blogflow.webp" alt="" width="1536" height="1024"><span>Paper / Thought</span></div></div>
    <div class="fragment spatial" data-shift="-.6"><div class="fragment-settle"><img src="assets/rentflix.webp" alt="" width="1024" height="1536"><span>Space / Structure</span></div></div>
    <div class="fragment ocean" data-shift=".7"><div class="fragment-settle"><img src="assets/auv.webp" alt="" width="1536" height="1024"><span>Depth / Systems</span></div></div>
    <div class="fragment notebook" data-shift=".4"><div class="fragment-settle"><img src="assets/contact-sheet.webp" alt="" width="1536" height="1024"></div></div>
    <div class="film-strip"><img src="assets/blogflow.webp" alt=""><img src="assets/rentflix.webp" alt=""><img src="assets/auv.webp" alt=""></div>
  </div>`;
}

for (const concept of ["a", "b"]) {
  const name = concept === "a" ? "Analog Editorial Cinema" : "Experimental Film Archive";
  writeFileSync(`${out}/concept-${concept}.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>Concept ${concept.toUpperCase()} — ${name}</title><link rel="stylesheet" href="study.css"><link rel="preload" as="image" href="assets/blogflow.webp"><link rel="preload" as="image" href="assets/contact-sheet.webp"><script src="study.js" defer></script></head>
<body class="concept-${concept}" data-concept="${concept}"><a class="skip-link" href="#main">Skip to content</a>
<header class="header"><a class="brand" href="index.html" aria-label="CM. Back to Phase 5C concept comparison">CM<span>.</span></a><span class="header-caption">Chiraag Mutupuri / Digital atelier</span><nav aria-label="Study navigation"><a href="#work">Selected work <span aria-hidden="true">↗</span></a><a class="other-concept" href="concept-${concept === "a" ? "b" : "a"}.html">Concept ${concept === "a" ? "B" : "A"}</a></nav></header>
<main id="main"><section class="hero" aria-labelledby="identity">
${collage()}<div class="vignette" aria-hidden="true"></div><div class="exposure" aria-hidden="true"></div><div class="light-sweep" aria-hidden="true"></div>
<div class="hero-top"><p class="eyebrow"><span class="red-mark" aria-hidden="true"></span> The unfolding identity</p><span class="edition">A study in ${concept === "a" ? "form & feeling" : "fragments & connections"}</span></div>
<div class="title-stage"><span class="side-note" aria-hidden="true">${concept === "a" ? "Logic / Imagination" : "An unfinished archive"}</span><h1 id="identity"><span class="sr-only">${siteMeta.name}</span>${title(concept)}</h1></div>
<div class="hero-bottom"><p class="tagline">Between logic<br><em>and imagination.</em></p><div class="hero-info"><p class="practice">Software engineering.<br>Artificial intelligence. Creative development.</p><a class="cta" href="#work">Explore My Work <span aria-hidden="true">↘</span></a></div></div>
<div class="hero-foot"><span>Concept ${concept.toUpperCase()} / ${name}</span><button class="replay" type="button" hidden><span aria-hidden="true">↺</span> Replay Intro</button><span class="intro-status sr-only" aria-live="polite"></span></div>
</section>
<section class="gallery" id="work" aria-labelledby="work-title"><div class="gallery-head"><p class="eyebrow">Selected work / 01–03</p><h2 id="work-title">Ideas made <em>tangible.</em></h2><p>${atelierIntroduction}</p></div>
<div class="project-proof">${["blogflow-ai", "rentflix", "auv-network-security"].map((slug, i) => `<a href="http://localhost:3100/projects/${slug}" class="proof-link"><img src="assets/${["blogflow", "rentflix", "auv"][i]}.webp" alt="Conceptual artwork for ${["BlogFlow AI", "RENTFLIX", "AUV Network Security"][i]}" width="640" height="400"><span class="proof-meta">0${i + 1} / ${projectExhibition[slug].domain}</span><h3>${["BlogFlow AI", "RENTFLIX", "AUV Network Security"][i]} <span aria-hidden="true">↗</span></h3></a>`).join("")}</div><p class="study-note">Stage A visual study. This small artwork strip tests the handoff to parchment; it does not propose a gallery redesign. Case-study links open the existing local portfolio on port 3100. Generated architecture and notes are conceptual, not personal photographs or research evidence.</p></section></main>
<footer><a href="index.html">← Compare the studies</a><span>Original lettering & conceptual artwork / No audio</span></footer>
<noscript><p class="no-js">Static study. The complete identity and work links are available without JavaScript.</p></noscript>
</body></html>`, "utf8");
}
console.log("Two isolated studies generated; no production files changed.");

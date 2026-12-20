# Ink & Interface — Art Direction Study

The first redesign pass covers the homepage hero, shared navigation mark, and BlogFlow AI showcase only. The remaining gallery cards, content bands, and case-study routes retain their prior styling until reviewed in a later pass. The new direction uses warm ivory (`#F4F0E6`), black ink (`#171713`), and restrained vermilion (`#B44831`). Chiraag Mutupuri is the primary identity. An original SVG ink composition and custom CM signature use a short CSS drawing entrance, with a subtle hover response and a static reduced-motion state. BlogFlow uses abstract layered editorial sheets; these are artwork, not product screenshots.

The earlier production Lighthouse trace attributed an exact 10-second main-thread task to “Unattributable.” It did not identify an application script. This pass adds no canvas, image download, or animation dependency; the homepage no longer mounts the former 3D ribbon. The trace needs a repeat production performance audit before declaring the blocking task resolved.

## Previous system retained outside this pass

## Direction

A contemporary digital art studio and engineering portfolio for Chiraag Mutupuri (`CM`). Combines sculptural 3D design, computational surface art, spatial project showcases, and deliberate light/dark architectural environments—avoiding printed-brochure numbering, giant italic accents, decorative micro-labels, and repeated horizontal rules.

## Color Palette

| Token | Value | Use |
| --- | --- | --- |
| Graphite | `#171B25` | Header, Hero, AUV dark stage, Open Source, Closing, Footer, Case-study heroes |
| Porcelain | `#F5F3EC` | Spatial Project Gallery, About, Case-study reading bands |
| Cobalt | `#2348F5` | Sculptural ribbon surface, primary CTAs, active indicators |
| Periwinkle | `#DCE2FF` | Capability Explorer band, BlogFlow AI visual stage, Architecture band |
| Satin Silver | `#C5C9D5` | Metallic ribbon edges, secondary dark-mode ink, contour meshes |

Typography uses `Space Grotesk` for crisp upright display headlines, `Manrope` for readable body copy, and `IBM Plex Mono` sparingly for technical metadata (`language`, diagram IO, category labels).

## Section Rhythm

1. **Header** — Sticky translucent Graphite bar (`CM` mark, `Work`, `Expertise`, `About`, `Open source`, `GitHub ↗`).
2. **Hero (`#top`, Graphite)** — `CHIRAAG MUTUPURI`, short introduction, working CTAs, and an integrated procedural folded cobalt ribbon with satin silver metallic edge rail and wireframe mathematical echo mesh.
3. **Spatial Project Gallery (`#work`, Porcelain)** — Flagship wide **BlogFlow AI** stage (Periwinkle/Porcelain) followed by an asymmetric offset diptych pairing **RENTFLIX** (silver-porcelain architectural volumes) with **AUV Network Security** (deep Graphite acoustic wave mesh).
4. **Capability Explorer (`#expertise`, Periwinkle)** — Interactive keyboard-accessible `tablist`/`tabpanel` connecting verified technologies directly to project case studies.
5. **About (`#about`, Porcelain)** — Concise personal prose, verified academic focus/status only, and an optional portrait slot (`public/portrait.*`) falling back to a generative `CM` Graphite contour plate.
6. **Open Source & Closing (`#github`, `#contact`, Graphite)** — 2-column live GitHub repository cards with graceful offline fallback, followed by a calm closing band framed by a subtle parametric wave mesh.

Incomplete sections (`Path`, `Recognition`) and unavailable metadata labels are hidden until verified source data is supplied.

## Motion & Fallbacks

- Motion relies on shared CSS tokens, one shared `IntersectionObserver` (`components/motion-primitives.tsx`), hover-only fine-pointer SVG interactions, restrained Three.js pointer damping, and native React 19.3 `<ViewTransition>` route glides (`nav-forward` / `nav-back`).
- Three.js is lazy-loaded only on the homepage for desktop viewports with motion enabled; pixel ratio is capped at `1.5`, and rendering pauses offscreen and in hidden tabs.
- Mobile (`<= 680px`), `prefers-reduced-motion: reduce`, and WebGL initialization failures fall back cleanly to `HeroRibbonFallback` SVG.

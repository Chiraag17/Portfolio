# Implementation Roadmap

## Phase 1 — Foundation and static portfolio (complete)

- [x] Inspect repository and installed dependencies.
- [x] Establish design tokens and global styles.
- [x] Configure display, body, and technical label fonts.
- [x] Create modular content and component structure.
- [x] Implement responsive navigation.
- [x] Create the long-form page layout and section placeholders.
- [x] Implement the static hero and CSS sculpture study without Three.js.
- [x] Run lint, type check, and production build.
- [x] Resolve validation issues.

## Phase 2 — Visual refinement and editorial design (complete)

- [x] Create distinct abstract SVG artwork for each featured project.
- [x] Establish shared spacing tokens and tighten compact section rhythm.
- [x] Replace repeated case-study notices with one concise section-level note.
- [x] Clarify education institution, program, duration, and status hierarchy.
- [x] Improve small metadata sizing and supporting text contrast.
- [x] Add accessible navigation to all portfolio sections with a responsive menu.
- [x] Remove unverified email destinations and mark unavailable contact details.
- [x] Review desktop, tablet, and mobile layouts, keyboard access, and contrast.
- [x] Run lint, TypeScript checks, and production build.

## Phase 3 — 3D signature experience (complete)

- [x] Build a procedural metallic torus knot with Three.js.
- [x] Lazy-load the interactive scene so it does not block primary content.
- [x] Add static fallbacks for mobile, unsupported WebGL, and reduced motion.
- [x] Introduce restrained scroll states for curiosity, creation, knowledge, and growth.

## Phase 4 — Project case studies and portfolio content (complete)

- [x] Create dynamic App Router case-study routes (`/projects/blogflow-ai`, `/projects/rentflix`, `/projects/auv-network-security`) with `generateStaticParams`, project-specific metadata/Open Graph, and custom editorial `not-found` states.
- [x] Centralize typed project case studies and expertise associations in `lib/content.ts`.
- [x] Reuse distinct SVG artwork as case-study hero visuals with optional `next/image` screenshot support.
- [x] Build lightweight, keyboard-accessible interactive architecture and workflow diagrams without extra WebGL.
- [x] Refine expertise section to link verified technologies to project case studies without arbitrary skill percentages.
- [x] Add cached server-side GitHub repository integration (`lib/github.ts`, `components/github-repos.tsx`) with graceful rate-limit and offline fallbacks.
- [x] Gate résumé open/download actions on `public/resume.pdf` presence (`lib/resume.ts`).
- [x] Keep `SiteHeader` and `SiteFooter` working across routes (cross-route `/#section` navigation).
- [x] Verify Phase 3 regressions (explicit WebGL failure fallback, scroll transitions across all four slots, mobile and reduced-motion fallbacks, and zero Three.js loading on project routes).
- [x] Validate desktop (`1440×1000`), tablet (`900×1100`), and mobile (`390×844`) layouts, keyboard accessibility, 404 responses, lint, TypeScript, and production build.

## Phase 5 — Motion design and interaction polish (complete)

- [x] Establish shared CSS motion tokens and reusable progressive-enhancement primitives (`components/motion-primitives.tsx`) using one shared `IntersectionObserver` without adding Lenis scroll hijacking or GSAP loops.
- [x] Add descender-safe masked line reveals for hero, section, project, case-study, and contact headings.
- [x] Add distinct hover-only SVG artwork interactions for BlogFlow AI, RENTFLIX, and AUV Network Security (static on touch and reduced motion).
- [x] Refine micro-interactions across navigation links, arrows, GitHub rows, expertise links, architecture diagram tabs, and pagination while preserving visible focus rings.
- [x] Add scroll-triggered section reveals, animated timeline hairline rules, and accessible active-section navigation (`aria-current="true"`).
- [x] Move persistent header/footer into `app/layout.tsx` and wire React 19.3 `<ViewTransition>` directional route transitions (`nav-forward` / `nav-back`).
- [x] Refine the 3D sculpture's asymmetric morph damping, per-state scale/tilt framing, material response, and synchronous host resizing while preserving all fallbacks.
- [x] Align unavailable metadata terminology (`LOCATION UNAVAILABLE`, `RÉSUMÉ UNAVAILABLE`, `Contact details unavailable`) without fabricating missing facts.
- [x] Validate desktop (`1440×1000`), tablet (`900×1100`), and mobile (`390×844`) layouts, CLS, keyboard access, reduced motion, WebGL failure fallback, 404 responses, lint, TypeScript, and production build.

## Phase 6 — Testing, accessibility and performance optimization

- [x] Audit four production routes at seven Edge widths and collect desktop/mobile Lighthouse scores and asset sizes.
- [x] Record before/after local browser timing samples without claiming a standardized score improvement.
- [x] Fix confirmed automated accessibility findings, add skip navigation and confirm no-JavaScript access.
- [x] Confirm 3D fallbacks, scroll states, rendering suspension and context disposal across repeated navigation.
- [x] Return strict cold 404 and `noindex` for unknown project slugs while preserving Cache Components.
- [x] Test Firefox and WebKit at mobile and desktop widths; check additional narrow viewport reflow.
- [x] Add repeatable browser, lifecycle, compatibility and progressive-enhancement checks.
- [x] Run dependency audit, lint, TypeScript and production build.
- [ ] Investigate the mobile homepage's exceptional Lighthouse blocking task on representative hardware.
- [ ] Validate native 200%/400% browser zoom, physical touch devices, and real screen-reader use.
- [ ] Supply verified institution, dates, location, résumé, contact, experience and achievement details.
- [ ] Supply project screenshots, AUV source/evaluation evidence and confirmed RENTFLIX implementation details.
- [ ] Complete final production content, GitHub descriptions and Open Graph artwork review.

Phase 6 implementation and available local checks are complete. See [the Phase 6 audit](PHASE6-AUDIT.md) and [performance table](audits/PERFORMANCE.md) for evidence and release concerns. Phase 7 requires a direct request.

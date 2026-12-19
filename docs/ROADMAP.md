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

- [ ] Replace institution, dates, location, résumé, email, experience, and achievement placeholders with confirmed information.
- [ ] Add verified project screenshots, AUV Network Security source/metrics, and confirmed RENTFLIX implementation details.
- [ ] Add GitHub repository descriptions and complete final SEO, Open Graph artwork, and production review.

Phase 6 local audit completed. See docs/PHASE6-AUDIT.md for measurements, fixes and outstanding validation limitations. Phase 7 requires a direct request.

- [x] Audit production routes at seven viewport widths and record before/after laboratory samples.
- [x] Fix confirmed automated accessibility findings and add skip navigation.
- [x] Verify 3D fallbacks and section transitions, and release contexts on disposal.
- [x] Add repeatable browser audit and lifecycle scripts.
- [x] Run dependency audit, lint, TypeScript and production build.
- [ ] Complete physical-device, browser zoom, screen-reader and Firefox/WebKit checks.
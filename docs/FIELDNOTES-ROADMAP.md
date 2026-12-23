# FIELDNOTES — redesign roadmap

This is a new visual redesign plan. It does not change the completed milestones in `docs/ROADMAP.md`. Phase 1 ends with the reviewable concepts and documentation in this folder. No production homepage, route, or shared stylesheet was replaced.

## Phase 1 — direction and audit (complete)

- [x] Audit the running homepage and three case studies at desktop and mobile widths.
- [x] Inventory components, assets, dependencies, content, and integration boundaries.
- [x] Produce two complete desktop and mobile homepage concepts.
- [x] Recommend Concept A and define its palette, typography, layout, interaction, and asset needs.
- [x] Record removal candidates and implementation order.

## Phase 2 — implementation scope (requires direct request after concept review)

### 2.1 Foundation

- [ ] Confirm the chosen concept and any edits to the composition.
- [ ] Build FIELDNOTES design tokens and typography in the App Router. Replace accumulated global visual overrides in one controlled pass; retain structural/accessibility styles that are still used.
- [ ] Update `portfolioSections` in `lib/content.ts` to Work, Lab, Field Notes, About, Contact. Keep `/#id` cross-route behavior.
- [ ] Refine shared header/footer and document the responsive menu interaction. Keep skip navigation, keyboard focus, route transition safeguards, and reduced motion support.

### 2.2 Homepage

- [ ] Replace the split hero and ink canvas with the new full-width introduction and approved original imagery.
- [ ] Replace the scroll-driven gallery with three distinct, directly readable project compositions, using verified screenshots when available and labeled illustrations otherwise.
- [ ] Build one compact Lab demonstration from verified BlogFlow workflow behavior, with illustrative sample inputs and a useful static fallback.
- [ ] Add Field Notes as an editorial structure. Do not publish invented entries; use author-approved text or a transparent coming-soon state.
- [ ] Recompose About and expertise into a narrative tied to projects and verified education. Use a portrait only when supplied.
- [ ] Restyle open source as an index while keeping `getGitHubRepositories()` and its fallback.
- [ ] Build the closing with verified contact links and conditional email/résumé actions.

### 2.3 Case studies and cleanup

- [ ] Apply the new visual system to all three case studies without changing their verified facts or routes.
- [ ] Replace card-heavy sections with project-specific reading layouts. Preserve architecture interactions and evidence notes.
- [ ] Audit imports, then remove obsolete visual components: likely `InkHeroArtwork`, `InkInteraction`, `BlogflowInkArtwork`, `SignatureMark` only if replaced in header/footer, `ProjectScrollGallery`, `CapabilityExplorer`, and decorative `SurfaceMeshAccent` placements. Retain or adapt `ProjectArtwork` and `ArchitectureDiagramView` where they help explain real systems.
- [ ] Check whether `sculpture.tsx`, `sculpture-scene.ts`, and `studio-ribbon-fallback.tsx` have any remaining production imports. If none, remove them and review `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, and `lenis` usage before removing dependencies. Do not delete packages based on appearance alone.
- [ ] Remove superseded blocks in `app/globals.css`, including the earlier studio system, ink and digital-calligraphy overrides starting around line 1919, and canvas/gallery overrides starting around line 2142. Preserve rules still required by case-study routes until their replacement is verified. Avoid layering a new FIELDNOTES block onto the old cascade.

### 2.4 Verification

- [ ] Check 320, 390, 768, 1024, and 1440px; native zoom, touch, keyboard, and reduced motion.
- [ ] Verify all three case studies, GitHub online/offline states, missing portrait/résumé states, custom 404, metadata, and no-JavaScript content.
- [ ] Run lint, TypeScript, production build, and targeted accessibility/performance checks. Investigate the existing mobile blocking-task concern separately from this visual study.

## Out of scope until verified material arrives

No fabricated screenshots, AUV results, internship claims, dates, institutions, awards, email, or field note authorship. Any final animation must explain content or orientation and must have a reduced motion equivalent. Deployment, commit, and push are outside this phase.

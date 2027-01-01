# FIELDNOTES Phase 5A — Digital Atelier

Implemented on `main`, awaiting visual review. No commit, push, or deployment was made. Phase 5B has not started.

## Before and after

Fresh baseline captures and final production captures were made on 31 December 2026. The baseline was the clean Phase 4 tree at `fa6041e62032c3dacd37c9f3296903e286d8c210`. [baseline.zip](baseline.zip) preserves that tracked source tree (about 64 MB); it contains no uncommitted work because the starting tree was clean. Extract it into a separate directory for recovery or comparison.

| View | Before | After |
| --- | --- | --- |
| Desktop homepage, 1440px | [Before](before/desktop-home.png) | [After](after/desktop-home.png) |
| Mobile homepage, 390px | [Before](before/mobile-home.png) | [After](after/mobile-home.png) |
| Tablet homepage, 768px | [Before](before/tablet-home.png) | [After](after/tablet-home.png) |
| Desktop hero | [Before](before/desktop-hero.png) | [After](after/desktop-hero.png) |
| Mobile hero | [Before](before/mobile-hero.png) | [After](after/mobile-hero.png) |
| Desktop Selected Work | [Before](before/desktop-selected-work.png) | [After](after/desktop-selected-work.png) |
| Mobile Selected Work | [Before](before/mobile-selected-work.png) | [After](after/mobile-selected-work.png) |

| Composition | Desktop | Mobile |
| --- | --- | --- |
| BlogFlow artwork | [View](after/desktop-blogflow-artwork.png) | [View](after/mobile-blogflow-artwork.png) |
| RENTFLIX artwork | [View](after/desktop-rentflix-artwork.png) | [View](after/mobile-rentflix-artwork.png) |
| AUV artwork | [View](after/desktop-auv-artwork.png) | [View](after/mobile-auv-artwork.png) |
| Typographic interlude | [View](after/desktop-interlude.png) | [View](after/mobile-interlude.png) |

Full-page case-study screenshots at desktop, tablet and mobile sizes are also in `before/` and `after/`, named by project slug.

## Visual changes and review

The Phase 4 opening combined the name, scanlines, and a collage of project previews. Phase 5A removes the collage entirely. The name and its staggered baseline lead the composition; an offset Fraunces statement balances the name with atmospheric lighting and fine static grain. On mobile, the statement moves beneath the name, with a circular scroll action beside the introduction. The integrated midnight header retains the existing navigation and mobile controls.

The gallery replaces the genuine BlogFlow landing capture and flat RENTFLIX map with two original conceptual artworks. BlogFlow receives a wide editorial frame and inset copy; RENTFLIX is a portrait architectural miniature; AUV is a larger offset ocean composition. Numbering, concise descriptions, domain labels and verified case-study/repository/live links remain readable outside the imagery. No application screenshots appear anywhere on the homepage.

The short dark interlude introduces the personal section. About now opens with “Curiosity is the starting point,” avoiding duplication of the interlude. About, expertise, GitHub and Contact otherwise retain their composition and content. Space Grotesk now serves body and display text; Fraunces and IBM Plex Mono complete a three-family system.

Desktop, tablet and mobile full-page images and individual compositions were visually inspected. The new gallery preserves each artwork's focal point as its proportions change. The capture script was corrected to scroll to and decode lazy-loaded images before taking section screenshots; initial blank capture regions were a screenshot-timing issue. Static and reduced-motion layouts remain complete without animation. Motion is limited to the short name entrance, artwork hover scaling and existing link/button responses.

## Artwork provenance

Two original artworks were generated for this portfolio with the built-in OpenAI image-generation tool on 31 December 2026, following the supplied creative brief. They do not depict implemented interfaces, measured research, actual properties or personal photographs. Both were converted to WebP at quality 85 using the already-installed Sharp package; no dependency was added. Responsive delivery uses `next/image`, reserved aspect ratios and lazy loading.

| Asset | Creative direction | Dimensions / bytes |
| --- | --- | --- |
| `public/images/projects/blogflow/atelier-cover.webp` | Suspended editorial papers, typographic fragments, research vellum, forest green, parchment and a copper review mark | 1536 × 1024 / 237,086 |
| `public/images/projects/rentflix/atelier-cover.webp` | Architectural miniature, topographic terraces, ivory and jade volumes, spatial paths and a restrained copper location marker | 1024 × 1536 / 263,834 |
| `public/images/projects/auv/underwater-study.webp` | Existing original conceptual underwater artwork from Phase 3, reused without alteration | Existing asset |

The original generated PNGs remain in the local image-generation archive, under run `01a2a20c-fcd1-7372-9875-9a58539e5490`: BlogFlow `exec-1dc07def-1826-4e80-b464-3455a17fb4e7.png`, RENTFLIX `exec-68981bd1-b3da-4c2d-90f3-2104773dac03.png`.

The genuine BlogFlow public landing screenshot remains on disk and in its case study. The existing RENTFLIX conceptual map component remains in its case study. Captions and alt text identify homepage imagery as conceptual artwork.

## Changed files and cleanup

- `app/page.tsx`: replaces the hero composition and project gallery; adds the interlude; adjusts the About heading.
- `app/fieldnotes-home.css`: replaces obsolete hero collage, scanline and gallery styles in place with the new composition and responsive rules.
- `app/globals.css`, `app/fieldnotes-responsive.css`: integrates the dark header and mobile menu; aliases the body font to Space Grotesk.
- `app/layout.tsx`: removes the fourth font family, Manrope.
- `lib/content.ts`: centralizes the introduction and concise verified exhibition descriptions.
- The two new WebP files listed above.
- `scripts/fieldnotes-phase5a-sections.mjs`: repeatable hero, gallery, artwork and interlude captures.
- `docs/FIELDNOTES-DESIGN.md`, `FIELDNOTES-LAYOUT.md`, `FIELDNOTES-ASSETS.md`, `FIELDNOTES-ROADMAP.md`, and this review directory.

The unused `HeroComposition` function and homepage `ProjectVisual` import were removed. Shared visual components and case-study CSS remain because the project routes still use them. No integration, route, architecture interaction, case-study text, availability gate or SEO configuration was replaced.

## Verification

- `npm run lint`, `npx tsc --noEmit`, and `npm run build`: passed, including the final content extraction.
- [Browser report](after/review.json): four routes at 1440, 1024, 768, 390 and 320px. All 20 samples returned 200, with zero horizontal overflow, recorded layout shifts, broken images, page errors or console errors. The invalid project route returned 404. All homepage samples contain three case-study links and six sections. BlogFlow revision routing passed at every width.
- [Accessibility](after/accessibility.txt): eight axe scans, covering all routes at desktop and mobile widths, found no issues.
- [Interaction checks](after/interactions.json): visible keyboard focus, skip link, Escape focus return, cross-route Open Source navigation, optional portrait/résumé gates and reduced-motion native scrolling passed. The sticky header stayed at top offset zero. GitHub displayed six repository rows.
- [Progressive navigation](after/progressive.txt): mobile no-JavaScript navigation and unsupported ViewTransition fallback passed.
- The final rebuilt homepage passed a [focused browser smoke check](after/final-smoke.json) after moving unchanged copy into `lib/content.ts`. Additional hero captures at [320px](after/320-hero.png) and [1024px](after/1024-hero.png) were visually inspected for clipping and alignment.

The largest observed local long task in the five-width run was 291ms. This is a local sample, not a Lighthouse score or evidence that the historical 10-second blocking task is resolved. The existing GitHub outage fallback code is preserved; a live outage was not simulated. Native assistive-technology and physical-device testing remain outside this local browser review. Next.js emitted its existing parent-directory lockfile warning; builds completed successfully.

## Remaining assets and approval

An approved portrait/workspace image, résumé, contact email, authenticated BlogFlow editor captures, genuine RENTFLIX screens, and AUV source/evaluation artifacts remain unavailable. Existing gates keep unavailable personal actions hidden. No credentials, metrics, research results, contact information or application screenshots were fabricated.

Phase 5A is ready for visual review. Phase 5B scrolling, committing, pushing and deployment await explicit approval.

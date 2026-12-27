# FIELDNOTES Phase 4 — visual review

The before captures were taken from the clean Phase 3 production tree on 27 December 2026. The after captures show the Phase 4 build. Full-page screenshots include the sticky header, homepage, and three case studies at 1440px desktop and 390px mobile. Tablet captures at 768px are also available.

| Page | Desktop before | Desktop after | Mobile before | Mobile after |
| --- | --- | --- | --- | --- |
| Homepage | [Before](before/desktop-home.png) | [After](after/desktop-home.png) | [Before](before/mobile-home.png) | [After](after/mobile-home.png) |
| BlogFlow AI | [Before](before/desktop-blogflow-ai.png) | [After](after/desktop-blogflow-ai.png) | [Before](before/mobile-blogflow-ai.png) | [After](after/mobile-blogflow-ai.png) |
| RENTFLIX | [Before](before/desktop-rentflix.png) | [After](after/desktop-rentflix.png) | [Before](before/mobile-rentflix.png) | [After](after/mobile-rentflix.png) |
| AUV Network Security | [Before](before/desktop-auv-network-security.png) | [After](after/desktop-auv-network-security.png) | [Before](before/mobile-auv-network-security.png) | [After](after/mobile-auv-network-security.png) |

## Section views

| Section | Desktop after | Mobile after |
| --- | --- | --- |
| Hero | [View](after/desktop-hero.png) | [View](after/mobile-hero.png) |
| Selected Work | [View](after/desktop-selected-work.png) | [View](after/mobile-selected-work.png) |
| About | [View](after/desktop-about.png) | [View](after/mobile-about.png) |
| Open Source | [View](after/desktop-open-source.png) | [View](after/mobile-open-source.png) |
| Contact | [View](after/desktop-contact.png) | [View](after/mobile-contact.png) |

Tablet full-page captures: [Home](after/tablet-home.png) · [BlogFlow AI](after/tablet-blogflow-ai.png) · [RENTFLIX](after/tablet-rentflix.png) · [AUV Security](after/tablet-auv-network-security.png).

## Audit and creative response

The Phase 3 hero made a generic slogan larger than the person's name, with the work represented by a stack of paper-like illustrations. Project sections still appeared as three large rectangular slides. A standalone Lab and empty Field Notes section extended the homepage. About used a decorative panel without a genuine portrait, and the closing used a large ornamental monogram.

Phase 4 gives Chiraag's name the main visual hierarchy and uses the real BlogFlow public landing capture alongside clearly labeled conceptual RENTFLIX and AUV imagery. BlogFlow receives the widest gallery frame; the other projects form an offset pair on desktop and stack naturally on mobile. About now connects verified study and interests to the actual case studies. The GitHub index gains readable update metadata; the closing has one direct GitHub action and a restrained typeset signature.

The homepage Lab moved into the BlogFlow case study as a collapsed workflow explorer. The unpublished Field Notes empty state was removed from the homepage; its data model remains. Existing case-study content, architecture controls, project links, GitHub caching and fallback, portrait and résumé gates, metadata, and custom 404 behavior remain. Phase 3's obsolete hero and homepage visual CSS was removed; surviving project and story styles were separated by use.

Verified education sits inside About. A separate experience and achievements section was omitted because the current content source does not verify the necessary details.

## Files

The homepage and shared case-study composition changed in `app/page.tsx`, `components/case-study-layout.tsx`, `components/fieldnotes-visuals.tsx`, `components/github-repos.tsx`, and `lib/content.ts`. Styles changed in `app/globals.css`, `app/fieldnotes-case.css`, `app/fieldnotes-responsive.css`, and `app/fieldnotes-sections.css`. New focused stylesheets are `app/fieldnotes-home.css`, `app/fieldnotes-personal.css`, `app/fieldnotes-visuals.css`, and `app/fieldnotes-case-story.css`; the superseded `app/fieldnotes-showcases.css` was removed. `app/layout.tsx` imports the new set. Review and browser scripts live in `scripts/fieldnotes-review.mjs` and the two `scripts/fieldnotes-phase4-*.mjs` files. The four FIELDNOTES documents were updated.

## Interaction and verification

Motion is limited to short hover and link responses. The static layout requires no animation; `prefers-reduced-motion` removes motion and smooth scrolling. Native scrolling remains. The BlogFlow workflow explorer retains selectable stages and approval outcomes behind a semantic disclosure.

Lint, TypeScript, and the production build passed. The final browser report in [review.json](after/review.json) covers four routes at 320, 390, 768, 1024, and 1440px, including mobile menu Escape, BlogFlow revision routing, images, overflow, page errors, console errors, and local long tasks. All routes returned 200; the invalid project route returned 404. Eight axe scans (four routes, mobile and desktop) found no issues. Keyboard skip focus, visible focus, cross-route Open Source navigation, no-JavaScript mobile navigation, and the unsupported ViewTransition fallback passed. The GitHub online state showed six repository rows; the fallback code was preserved, but a live outage was not simulated.

The focused reduced-motion run recorded a 0 top offset for the sticky header. All 20 route-width samples recorded no layout shifts, horizontal overflow, broken images, page errors, or console errors. The largest observed local long task was 186ms. These local samples cannot establish the cause or resolution of the earlier reported 10-second blocking task.

## Remaining assets

An approved personal portrait or workspace photograph, authenticated BlogFlow editor captures, genuine RENTFLIX screens, AUV source figures and evaluation artifacts, and a résumé remain unavailable. Email and résumé actions and the portrait slot stay hidden until real destinations or files are supplied. No unverified metrics, credentials, application screenshots, or research results were added.

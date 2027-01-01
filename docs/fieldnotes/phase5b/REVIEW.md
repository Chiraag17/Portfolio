# Phase 5B — Digital Atelier + Cinematic Motion

Implemented on `main`, ready for owner review. Phase 5C has not started. The agent did not commit, push, or deploy.

## Open the review

Start with the [visual review index](index.html), [desktop preview](after/desktop-preview.webm), and [mobile preview](after/mobile-preview.webm). The previews show the opening, native scrolling through every section, navigation, and case-study entry. The longer [desktop interaction recording](after/desktop-scroll.webm) and [mobile interaction recording](after/mobile-scroll.webm) also include automated section captures, keyboard navigation and browser Back; their jumps between sections are review actions, not automatic site behavior.

| View | Before | After |
| --- | --- | --- |
| Desktop homepage | [1440px](before/desktop-home.png) | [1440px](after/desktop-home.png) |
| Mobile homepage | [390px](before/mobile-home.png) | [390px](after/mobile-home.png) |
| Desktop opening | [Before](before/desktop-hero.png) | [After](after/desktop-hero.png) |
| Mobile opening | [Before](before/mobile-hero.png) | [After](after/mobile-hero.png) |
| Selected Work | [Before](before/desktop-selected-work.png) | [After](after/desktop-selected-work.png) |
| Personal interlude | [Before](before/desktop-interlude.png) | [After](after/desktop-interlude.png) |

Individual desktop and mobile section captures are in `after/`: `*-blogflow-artwork.png`, `*-rentflix-artwork.png`, `*-auv-artwork.png`, `*-interlude.png`, `*-about.png`, `*-archive.png`, `*-contact.png`, and `*-case-entry.png`. Mobile navigation is captured in [mobile-menu.png](after/mobile-menu.png). All three existing case studies also have desktop, tablet and mobile full-page captures.

## Visual and interaction changes

- The name enters through two descender-safe masks with a 130ms stagger. Labels lead; the editorial statement and introduction follow. The sequence completes in 1 second, with actions available throughout. The description now aligns beneath the name rather than sitting at the far edge.
- Fine grain remains static. A separate jade light layer follows desktop mouse movement by at most 18px horizontally and 12px vertically; scroll timelines gently change atmospheric opacity. No particles, scanlines, artwork replacement or autonomous animation loop.
- Selected Work now reads “Selected work. / Ideas made tangible.” BlogFlow opens with a horizontal image mask, RENTFLIX with a vertical mask, and AUV with a slower, shallow atmospheric reveal. All original artwork remains unchanged.
- Every primary artwork is a real, labeled case-study link, with an always-visible arrow and inset keyboard focus ring. Image hover scaling is 1.025. Captions and project actions remain readable without hover. No nested interactive elements.
- Internal image movement uses native CSS scroll timelines on fine-pointer desktop devices: ±16px for BlogFlow/RENTFLIX and ±22px for AUV, with reserved overscan. The frame, caption and clickable target stay still. Touch and reduced-motion modes omit parallax.
- The interlude uses two readable, directional line reveals separated by 130ms and a quiet light change. It is never pinned. About uses a more compact desktop editorial split, with modest text motion and the existing education and expertise facts.
- “The Archive.” retains the Open Source navigation label, existing GitHub integration and outage fallback. Numbering, stable row highlights, arrow movement, larger description text and sensible repository-name wrapping improve scanning. Essential metadata stays visible.
- The header derives the active section from a viewport reading line rather than comparing differently sized section ratios. Its surface follows the section under the header; text and surface switch together to preserve contrast, while the border eases. The interlude clears the active link. Mobile menu entry and exit use progressive CSS discrete transitions; Escape returns focus to its toggle, and leaving the menu closes it.
- Contact now closes with “Good things begin / with a conversation.” Verified GitHub and conditional contact/résumé gates remain intact.
- Existing React 19.3 route transitions now have explicit short CSS treatments: 160ms outgoing opacity and 280ms incoming movement. Routing is never delayed by a timer. The header remains outside the moving main content. A shared artwork morph was intentionally not used: the existing case studies open with different evidence/visuals, and morphing between them would imply a false visual match. Their project-specific atmosphere and content remain intact.

## Architecture and fallback decisions

No dependencies were added, removed or upgraded. Native scrolling and ordinary anchors are sufficient; no Lenis, GSAP, Three.js or WebGL was introduced.

`AtelierMotion` is a small, homepage-only client effect around server-rendered content. One IntersectionObserver starts finite Web Animations; completed targets are unobserved. Content is never hidden while waiting for JavaScript or an observer. Focus finishes a reveal immediately. Leaving the viewport finishes active effects; hiding the tab finishes animations and cancels pointer work. Preference changes cancel effects, and teardown removes listeners, observers and scheduled frames.

Parallax uses supported CSS scroll timelines, with a static fallback. Pointer work schedules at most one animation frame per pointer event batch. Header tracking also batches reads before writes in one scroll-event frame; it has no idle loop. There are no animation-created layout changes, speculative permanent GPU layers or time-driven background loops.

Reduced motion removes masks, pointer lighting, parallax, scroll-linked transforms, route animations and decorative movement. Missing IntersectionObserver/Web Animations APIs leave the rendered page usable. No-JavaScript mobile navigation remains exposed. The installed Next.js server/client and view-transition guides were read before implementation.

## Verification

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: passed. The sandbox initially blocked existing Google Fonts fetches; the permitted network build succeeded. The existing parent-directory lockfile warning did not prevent the build.
- [Responsive route report](after/review.json): homepage and three case studies at **320, 390, 768, 1024 and 1440px**. All 20 responses were 200; no horizontal overflow, broken images, recorded layout shifts, page errors or console errors. Unknown project route returned 404. BlogFlow workflow revision routing passed at every width.
- [Accessibility scans](after/accessibility.txt): eight axe scans across desktop/mobile and all four routes found no WCAG A/AA violations. [Final homepage scans](after/final-home.json) cover the last repository wrapping and header contrast refinements, after the broader route sweep. Automated scans do not replace assistive-technology testing.
- [Existing interaction checks](after/interactions.json): navigation anchors, sticky header, six GitHub rows, absent optional portrait/résumé gates, skip navigation, visible keyboard focus, Escape return and cross-route Open Source navigation passed.
- [Motion checks](after/motion.json): desktop and emulated touch runs sampled live image masks and line reveals; verified all active-section states and header surfaces, pointer-effect gating, keyboard artwork entry, browser Back scroll restoration, dynamic reduced-motion cancellation, and no-JavaScript content. Reduced motion yielded zero running animations and no image translation or pointer offset.
- [Cross-browser checks](after/fallbacks.json): Edge, Firefox and WebKit at 390/1440px passed touch/click artwork navigation, return-to-Work navigation, reduced motion, and desktop parallax checks, with no page errors. All three installed engines support scroll timelines; the unsupported CSS path is a static progressive fallback, not a claim of an older-browser hardware test. Explicitly removing IntersectionObserver and Web Animations kept artwork links usable.
- [Progressive navigation](after/progressive.txt): disabling browser ViewTransition support preserved navigation and Back. Mobile no-JavaScript navigation passed.
- Desktop and mobile recordings were inspected over time, including the sub-second hero masks; complete static captures were also reviewed. Mobile long-name wrapping and brief low-contrast frames during header surface interpolation were corrected during review. Review scripts account for Next.js retaining hidden prior routes and for skip-link hashes during browser Back. Final preview recordings include both corrections; earlier interaction recordings retain the original header interpolation.

### Local performance evidence

| Sample | Largest observed long task | Recorded CLS | Observed LCP |
| --- | --- | --- | --- |
| Before, 20 route/width samples | 239ms | 0 | Not collected |
| After, 20 route/width samples | 301ms | 0 | Not collected |
| Desktop motion/recording run | 131ms | 0 | 428ms |
| Mobile emulation motion/recording run | 200ms | 0 | 380ms |

These are local, unthrottled browser observations, not Lighthouse scores, field data, or a controlled before/after performance comparison. Some browser audits ran concurrently; video recording also adds overhead. The small archive wrapping and header contrast refinements happened after the recorded timing samples and do not justify claims of an improvement. The historical unexplained 10-second blocking task **remains unresolved** and needs representative-device tracing.

## Modified source and review tooling

- `app/page.tsx`: mask markup, real artwork links, scoped reveal markers and editorial headings.
- `app/fieldnotes-home.css`: hero alignment, project typography, spacing and hover target refinement.
- `app/atelier-motion.css` (new): finite entrances, native scroll effects, header/menu states, archive interactions, About layout and route transitions.
- `app/layout.tsx`: motion stylesheet and no-JavaScript mobile menu fallback styles.
- `components/atelier-motion.tsx` (new): optional homepage observer and pointer effects with cleanup.
- `components/site-header.tsx`: section tracking, surface adaptation and menu focus handling.
- `components/github-repos.tsx`: semantic line-break opportunities in long repository names.
- `scripts/fieldnotes-phase5b-motion.mjs`, `fieldnotes-phase5b-fallbacks.mjs`, `fieldnotes-phase5b-preview.mjs`, `fieldnotes-phase5b-sections.mjs` (new): repeatable browser evidence and recordings. Element-only stills hide the fixed header and skip link during capture to prevent screenshot stitching artifacts; full-page captures and videos retain actual navigation.
- `docs/FIELDNOTES-DESIGN.md`, `docs/FIELDNOTES-ROADMAP.md`, and this review directory.

Existing content data, project artwork files, route metadata, GitHub server integration, custom 404 handling, architecture diagrams and availability checks were retained.

## Recovery, limits and Phase 5C

The starting tree was clean on `main` at `fd99d28479086c4081f5d19d04ef364298b12b38`. [baseline.zip](baseline.zip) is an archive of that entire tracked tree, including earlier review archives (~168MB). Extract elsewhere for recovery; do not overwrite the active repository. During this session, `main` advanced externally to `94dbe8c` (“Updated portfolio1”), including some in-progress changes. That commit was not created by this agent and was preserved.

Physical touch hardware, screen readers, native browser zoom and representative mobile CPU/GPU performance still need human/device review. A live GitHub outage was not simulated in this pass; its fallback implementation is unchanged. The mobile recordings use touch-capable browser emulation with wheel-driven scrolling; touch taps were tested separately. Optional portrait, résumé and private contact assets are still unavailable.

For Phase 5C, request and verify authentic personal imagery, a more individual About narrative, résumé/contact destinations, and project evidence before expanding the personal identity. Keep the motion vocabulary small; prioritize real-device performance tracing and assistive-technology review over additional effects. Phase 5C is a recommendation only and has not begun.

Next.js feedback reporting pass: no qualifying framework defect retained. The sandbox font restriction and expected retained-route behavior were environment/test concerns, not new framework defects.

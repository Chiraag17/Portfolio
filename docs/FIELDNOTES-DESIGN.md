# FIELDNOTES — art direction and audit

## Current direction — Phase 5B: Digital Atelier + Cinematic Motion

Phase 5B is implemented on main for owner review. Original artwork and the three-font visual identity remain. The opening uses a one-second staggered name mask and restrained jade lighting. Artwork links use distinct image reveals and fine-pointer desktop scroll depth; the personal interlude reveals two readable lines without pinning. A more compact About composition, numbered Archive, adaptive header and conversation-led closing complete the same editorial sequence.

Motion is progressive enhancement: one scoped IntersectionObserver, finite Web Animations, CSS keyframes and supported native scroll timelines. No new dependency, WebGL, smooth-scroll library, cursor replacement or continuous animation loop. Reduced motion and touch omit parallax/pointer effects; no-JavaScript content and navigation remain usable. Route transitions use the existing React capabilities with a short CSS entrance and immediate fallback.

See [Phase 5B review and recordings](fieldnotes/phase5b/REVIEW.md) and the [visual review index](fieldnotes/phase5b/index.html). Verified data, original covers, case-study evidence, architecture controls and contact gates remain intact. The previous unexplained 10-second task is still an open performance concern. Phase 5C has not started.

## Previous direction — Phase 5A: Digital Atelier

Implemented on main, pending visual review. The balance is 70% Digital Atelier, 20% Digital Exhibition, and 10% Field Notes. A typography-only opening makes Chiraag Mutupuri the main artwork, with an offset serif statement, restrained light and fine static grain. The integrated midnight navigation maintains the existing anchors and mobile behavior.

Space Grotesk now serves display and body, Fraunces supplies editorial accents, and IBM Plex Mono labels exhibits: three families total. Midnight and parchment dominate; copper marks actions, while jade and glacier appear primarily in artwork. The homepage gallery uses original conceptual covers, never application screenshots: wide editorial BlogFlow, portrait architectural RENTFLIX, and offset cinematic AUV. A concise dark typographic interlude separates work from About. Remaining sections retain Phase 4 content and composition.

The old hero collage and scanline rules were replaced in the existing homepage stylesheet. Shared case-study visuals remain in use. Native scrolling, reduced motion, and a short hero entrance plus subtle hover responses form the motion foundation. Phase 5B now builds on this foundation. See [the Phase 5A review](fieldnotes/phase5a/REVIEW.md). All earlier direction records below are historical.

## Phase 4 implementation — personal identity

The current production direction keeps Night Shift's palette and type system while moving the portfolio away from repeated presentation panels. Chiraag Mutupuri is the primary headline. The hero combines the genuine public BlogFlow landing capture with the labeled conceptual RENTFLIX map and AUV image, without implying a personal workspace photograph. BlogFlow leads a wide gallery; the other two projects form an offset pair. The homepage now has five sections: hero, Work, About, Open Source, and Contact.

About uses verified education and project-linked prose without a portrait placeholder. The BlogFlow workflow explorer remains available as an optional disclosure in its case study. Field Notes remains in the data model, hidden until articles are approved. Motion is limited to hover and link transitions; reduced motion removes them, and the composition is complete without animation. The Phase 2 audit and concepts below are historical design records.

Review [Phase 4 before and after captures](fieldnotes/phase4/REVIEW.md).

## Phase 2 implementation — 23 December 2026

Concept A was approved and implemented throughout the homepage and three case studies. The production palette and type system now live in `app/globals.css`, with section, case-study, and responsive rules in the three `app/fieldnotes-*.css` files. The dark opening and closing, parchment reading surfaces, jade Lab, and graphite repository index follow the chosen concept. Original CSS illustrations stand in for unavailable authentic imagery and are labeled as illustrations.

The complete rendered homepage is captured in [desktop](fieldnotes/phase2/desktop-home.png) and [mobile](fieldnotes/phase2/mobile-home.png) screenshots. All case-study captures and the responsive review record are in [phase2](fieldnotes/phase2/). Compared with the mockup, Field Notes uses one honest coming-soon state because no articles are approved; About uses a text-led editorial aside because no portrait is available; project art uses labeled conceptual compositions because app screenshots and AUV result artifacts are unavailable. This keeps the approved visual direction without implying unverified evidence.

The audit, concept comparison, and specifications below are the Phase 1 design record. References to future implementation in that record describe the original proposal, not the current production status.

Phase 1 design study, 23 December 2026. The production site is untouched by this study. Review the complete mockups in [Concept A](fieldnotes/concept-a.html) and [Concept B](fieldnotes/concept-b.html), or the [desktop](fieldnotes/concept-a-desktop.png) and [mobile](fieldnotes/concept-a-mobile.png) renders of the recommended direction.

## Existing site audit

Reviewed the running homepage and all three case studies at 1440 × 900 and 390 × 844; captures are in `docs/fieldnotes/baseline/`. All routes returned 200, had no page errors, and showed no horizontal overflow in those captures. The foundation is sound: verified copy and project records in `lib/content.ts`, three case-study routes, keyboard accessible architecture diagrams, responsive navigation, GitHub caching and fallback, portrait and résumé availability gates, metadata, custom 404 behavior, focus styles, and reduced motion handling.

| Finding | Evidence | FIELDNOTES response |
| --- | --- | --- |
| The split hero reads as a familiar portfolio template and the ink occupies most of its visual attention. | Desktop and mobile homepage captures; `app/page.tsx` hero and `components/ink-artwork.tsx`. | Use one full-width atmospheric scene with integrated copy and a direct Work entry. A real workspace photograph is preferred when supplied; the mockup uses an original illustrative instrument study. |
| Selected work feels like three chapters of one presentation. | `ProjectScrollGallery` repeats a sticky stage and text beat. In the full-page desktop capture, later beats appear visually faint because their reveal state is tied to scroll. | Give BlogFlow, RENTFLIX, and AUV distinct spatial compositions, all readable without a controlled scroll state. |
| Large gaps weaken momentum between work and expertise. | Full-page desktop and mobile captures. | Shorten transitions and let surface tone carry the change between chapters. |
| Capability tabs function, but resemble a skills dashboard. | `CapabilityExplorer` uses four domains and rows of tools. | Connect tools to concrete decisions and projects inside About and case studies; keep the Lab for a real explorable rule. |
| About relies on a generic monogram plate and very little narrative. | No portrait asset is present; `getPortraitStatus()` falls back to generated artwork. | Reserve a genuine portrait slot, give the text a stronger personal voice after author review, and weave verified education and practice into the narrative. |
| Open source repeats a card grid with little hierarchy. | Six GitHub cards in the homepage capture. | Use a compact repository index while retaining the server-side API and fallback. |
| Case studies are informative but use repeated feature and technology cards. | All three case studies share the same hero, overview, architecture, card grids, and pagination pattern. | In Phase 2, recompose their visual reading rhythm per project while retaining data and routes. Prioritize genuine screenshots and source-backed diagrams. |
| Color and typography show accumulated redesign layers. | `app/globals.css` contains earlier studio, ink, calligraphy, and canvas rules, including later overrides after line 1919. | Replace the visual stylesheet with a coherent token system during implementation; remove unused rules and components after dependency checks. |

These are design observations, not measured usability failures. The rendered screenshots and source audit are the evidence base.

## Concept comparison

| | Concept A — Night Shift | Concept B — Working Pages |
| --- | --- | --- |
| Emphasis | Cinematic Minimalism, with journal detail used as evidence and annotation. | Personal engineering notebook, with record rails, page texture, and a ledger. |
| Hero | Immersive midnight environment, large direct headline, illuminated engineering instrument study. | Warm paper opening with a physical note and concise personal introduction. |
| Work | Three distinct atmospheres: layered workflow documents, spatial map, underwater signal field. | Three consistent project records with technical sketches. |
| Notes | Tight editorial list with a strong reading hierarchy. | Loose paper leaves and margin annotations. |
| Risk | Needs authentic image assets to feel fully personal; the current instrument is a planning illustration. | More recognizable notebook styling and repeated record format can reduce the cinematic share of the brief. |

**Recommendation: Concept A.** Its distinct project compositions make the work easier to remember and easier to scan. The dark opening and closing frame the warmer technical middle; a recruiter can reach Work immediately. Bring B's explicit record labels, paper texture, and note typography into A selectively. The final implementation should replace the temporary hero instrument with authentic workspace or project imagery if suitable material becomes available. Both are original compositions created for this study; no external portfolio reference was copied.

## Visual system

| Token | Value | Purpose |
| --- | --- | --- |
| Midnight | `#101722` | Hero, closing, dark AUV environment. |
| Parchment | `#F2EFE6` | Main reading surface. |
| Graphite | `#28313D` | Secondary dark surface and dense type. |
| Muted Jade | `#819C91` | Diagram fields and quiet accents. |
| Glacier Blue | `#A7BBD1` | Signal and water atmosphere; avoid small text on parchment. |
| Copper | `#C89B6D` | Sparse approval, location, and annotation accents; avoid small text on parchment. |
| Primary light text | `#F2EFE6` | Type on Midnight. |
| Primary dark text | `#19232E` | Type on Parchment. |

Use Space Grotesk for display, Manrope for body, IBM Plex Mono for useful labels and data, and Fraunces for occasional editorial emphasis. Fraunces should not dominate an entire section. Handwriting is reserved for an approved signature or authentic annotation. Body copy should generally remain 16–18px on desktop and at least 15–16px on mobile; technical labels should remain readable and never become the only way to understand a diagram. Texture should resemble soft paper grain or real photography, never compete with copy. Use shadows only to clarify layered artifacts.

## Interaction principles

- Native scrolling and normal anchor navigation; no full-screen locks, snap scrolling, or scroll hijacking.
- Work visuals may shift a few pixels on fine-pointer hover; the project title and case-study link always carry the navigation.
- A BlogFlow lab demo may expose workflow states. Inputs and outputs must be labeled illustrative unless backed by a real run. Keyboard operation and a static explanation are required.
- AUV diagrams may reveal layer explanations by focus or click. No invented detection accuracy, simulated research result, or false live telemetry.
- Entry motion is brief opacity and translate, with content visible without JavaScript. `prefers-reduced-motion: reduce` removes parallax and animation.
- Dark-to-light transitions use surface boundaries and shallow lighting changes. Avoid repeated mask reveals and decorative progress rails.
- Preserve route metadata, focus visibility, skip navigation, responsive menu behavior, and useful non-WebGL fallback.

## Boundaries for implementation

The HTML mockups are visual studies, not application screenshots or interactive prototypes. Field Notes titles are proposed editorial topics, not published writing. No institution, experience, achievement, contact email, research metric, screenshot, or AUV result was added. `docs/CONTENT.md` and `lib/content.ts` remain the fact source until new information is verified. The existing FORM & FUNCTION document describes the current site; FIELDNOTES becomes the intended visual direction after review.

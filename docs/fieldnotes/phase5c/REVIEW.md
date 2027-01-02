# Phase 5C — The Unfolding Identity

**Stage A only: two isolated visual studies, awaiting concept approval.** The production homepage and all existing sections remain unchanged. No Stage B integration, commit, push, deployment, branch change or dependency change was performed.

## Open and compare

Start with the [visual comparison](index.html), then open the live studies:

- [Concept A — Analog Editorial Cinema](concept-a.html)
- [Concept B — Experimental Film Archive](concept-b.html)

Each page contains a completed static composition, a 2.8-second entrance with actual project artwork inside the letters, a Replay Intro control, a responsive mobile composition and a short parchment handoff specimen. The specimen is not a proposed gallery redesign.

The local review server serves only this study directory: [comparison](http://127.0.0.1:3200/), [A](http://127.0.0.1:3200/concept-a.html), [B](http://127.0.0.1:3200/concept-b.html). Restart from the repository root if necessary:

```powershell
python -m http.server 3200 --bind 127.0.0.1 --directory docs/fieldnotes/phase5c
```

The HTML pages also open directly as local files; session-storage behavior on `file:` URLs depends on the browser. Use the local server for reliable same-session return behavior. Case-study links open the existing portfolio at `http://localhost:3100`; run `npm run start -- --port 3100` with an existing production build to use those links. These local servers are not deployments.

| Preview | Concept A | Concept B |
| --- | --- | --- |
| Desktop, 1440px | [Completed composition](captures/a-desktop.png) | [Completed composition](captures/b-desktop.png) |
| Mobile, 390px | [Completed composition](captures/a-mobile.png) | [Completed composition](captures/b-mobile.png) |
| Actual artwork-filled letters | [Mask demonstration](captures/a-mask.png) | [Mask demonstration](captures/b-mask.png) |
| Desktop sequence and replay | [Recording](captures/a-desktop.webm) | [Recording](captures/b-desktop.webm) |
| Mobile sequence and replay | [Recording](captures/a-mobile.webm) | [Recording](captures/b-mobile.webm) |
| 320px | [Narrow layout](captures/a-320.png) | [Narrow layout](captures/b-320.png) |
| 768px | [Tablet layout](captures/a-768.png) | [Tablet layout](captures/b-768.png) |
| 1024px | [Laptop layout](captures/a-1024.png) | [Laptop layout](captures/b-1024.png) |
| No JavaScript | [Static A](captures/a-no-js.png) | [Static B](captures/b-no-js.png) |

The clean recordings show one initial sequence, a deliberate replay and native scrolling to parchment. The `*-interaction.webm` recordings retain diagnostic checks, rapid repeat clicks, case-study navigation and reduced-motion changes. Desktop diagnostic recordings pause the second sequence to capture its image-mask state; that pause is a test action, not study behavior. Mask stills are sampled at an explicit 1300ms animation time.

## Creative direction and recommendation

### Concept A — Analog Editorial Cinema

A staggered, almost centered name dominates a dark photographic field. Architecture and paper enter from opposite upper corners; spatial and underwater fragments anchor the lower edges. The central reading area remains quiet. A restrained serif tagline and immediately available work action sit below the title. On mobile the upper fragments become a compact photographic crown, while the lower images become subdued peripheral accents.

### Concept B — Experimental Film Archive

The title shifts left. A large architectural contact sheet occupies the upper right, with a diagonal strip of project worlds, an exposed torn-note edge and a more prominent architectural fragment below. Crimson framing and warmer supporting type make it more editorial. Mobile gets its own contact-sheet/film-strip composition above the name; it is not simply a crop of the desktop arrangement.

| Criterion | A | B |
| --- | --- | --- |
| Identity hierarchy | Name clearly leads | Name and archive compete more closely |
| Photographic density | Fragments around a quiet center | Larger sheets and overlapping material |
| Relationship to Phase 5B | Natural extension of the quiet exhibition | Stronger visual departure |
| Mobile emphasis | Name arrives earlier, simpler upper collage | More photographic storytelling above the name |
| Main tradeoff | Less visual drama | More clutter risk and longer visual scan |

**Recommend Concept A for Stage B.** It gives Chiraag's name the clearest priority and transitions into the existing parchment gallery without making the hero feel like a different website. Concept B is the stronger alternative if the archive itself should become a major part of the identity. This is a visual judgment, not a measured preference study.

## Typography and image-mask implementation

The title uses original SVG letter paths drawn specifically for `CHIRAAG MUTUPURI`: heavy condensed proportions, chamfered outer edges, squared open counters and a shallow offset shadow. The silhouette is original; no movie logo, font artwork or title sequence was traced. This is a small display alphabet rather than a full font family.

A semantic H1 contains the accessible name “Chiraag Mutupuri.” The decorative SVG is hidden from assistive technology. The name, navigation and work action exist in the initial HTML even when JavaScript fails.

Each of the 15 glyphs contains a real SVG `<image>` clipped to that glyph's original path. BlogFlow paper, RENTFLIX architecture and AUV underwater artwork move within those clips. Their image layer then fades to the underlying aged-ivory title and print texture. This is not a changing text gradient. The final title uses warm ivory and a restrained photographic imprint, not shiny gold or a heavy metallic bevel.

Supporting text uses system Arial and Georgia in the studies. An approved Stage B can inherit the existing portfolio typography for supporting copy; the vector title needs no font download.

## Sources

Three existing conceptual project covers were copied without alteration. One original architectural contact sheet with fictional note textures was generated using the built-in imagegen tool and converted to WebP with the installed Sharp package. It does not represent Chiraag's actual photography, handwriting, workspace or research.

The final supporting asset is [assets/contact-sheet.webp](assets/contact-sheet.webp). All saved asset paths, original source paths, dimensions, byte sizes and the **exact generation prompt** are in [ASSETS.md](ASSETS.md). No stock imagery, project website screenshots, film footage, copyrighted movie logos, music or autoplay audio were added.

## Sequence and architecture

| Time from play | Purpose |
| --- | --- |
| 0–400ms | A low-opacity red exposure envelope begins; photographic layers start to settle from different directions. |
| 300–1500ms | Individual letters appear with a 40ms stagger and restrained vertical/depth motion. |
| Approximately 700–2500ms | Real project images appear and move inside letter clips, then dissolve into ivory. The image phase overlaps the final identity reveal. |
| 2100–2800ms | Tagline and supporting practice resolve; a single low-opacity directional sweep completes the sequence. |

CSS defines the complete static composition. A shared study script schedules finite Web Animations and one bounded completion timer. Replay cancels every prior animation and timer, clears pointer/scroll offsets, and starts the same timeline again. It does not add another event listener or animation loop. At completion, animation objects are cancelled so only the static styles remain.

Navigation and the CTA are immediately available; no entrance timer blocks interaction. The Replay footprint is reserved before JavaScript exposes the control. There is no loading screen.

The study follows Phase 5B's lightweight approach: guarded media queries, an IntersectionObserver for offscreen work, and event-driven requestAnimationFrame batching. Fine-pointer desktop lighting/depth responds by at most 7px horizontally and 5px vertically. On scroll the title recedes by at most 3.5% and 25px, while fragments move by at most 34px. Native scrolling remains in charge, with no pins, snapping or scroll locking. No idle loop or continuous grain animation.

Session storage marks each concept as introduced when playback starts. Returning from the existing case study or reloading the study in the same normal browser session shows the settled identity. Explicit replay remains available. A BFCache return preserves listeners and scroll restoration without replaying. Hidden/offscreen scenes stop, and page teardown cleans up listeners, observers, animation objects and scheduled work.

Reduced motion immediately shows the static identity, disables masks, exposure, pointer motion and scroll depth, and makes Replay leave the static composition in place. JavaScript-disabled and missing-Web-Animations cases also expose the complete title and usable work link. Mobile omits pointer/scroll parallax and reduces fragment and glyph travel.

## Verification scope

These are Stage A studies, not an integrated Next.js change. The current homepage, Phase 5B motion sources, existing assets, design/roadmap documents and review were inspected. The installed Next.js project-structure guide was read before choosing isolated HTML files outside App Router/public routing.

- Repository ESLint passed with the new study scripts.
- Both concepts were opened and visually inspected on desktop and mobile; recordings were inspected over time, including letter formation and real image fills.
- Ten Edge layouts: A and B at **320, 390, 768, 1024 and 1440px**. All returned 200, with no horizontal overflow or page errors and the correct accessible H1.
- Ten axe scans across those layouts found no WCAG A/AA violations. The initial visible-label/accessibility-name mismatch on the CM link was corrected before the passing scans.
- Four recorded interaction runs covered desktop and emulated mobile for both concepts. Keyboard focus, replay, rapid repeat presses without stacked animation objects, actual SVG artwork clips, desktop-only pointer movement, navigation to the existing BlogFlow case study, return without automatic replay, and live reduced-motion changes passed.
- Six static fallback checks covered no JavaScript, reduced motion from initial load and missing Web Animations support for both concepts. Titles and CTAs remained visible.
- The production homepage returned 200 and was captured in [production-unchanged.png](captures/production-unchanged.png). The tracked production source diff remains empty.
- Raw observations and assertions are saved in [captures/verification.json](captures/verification.json). The layout sweep was repeated after reserving Replay's space; interaction results precede that layout-only adjustment.

Production TypeScript/build and the full production route/accessibility suite were **not rerun for Stage A**: no production source, dependency or configuration changed. They remain required after an approved Stage B integration. No new Lighthouse score, field-performance result or physical-device result is claimed.

## Performance considerations and limitations

The four unique WebP assets total **904,202 bytes** (~883 KiB). Repeated fragments and glyph images reuse these same URLs. The newly generated contact sheet accounts for 356,978 bytes; the rest is existing project artwork copied for a self-contained review. There are no font downloads, video backgrounds or animation libraries in the studies. The WebM files are optional review evidence and are not loaded by the concept pages.

Local browser timings are available per width in the JSON report. They are unthrottled observations, not a controlled production benchmark; capture and review tooling can affect them. An initial very small shift when Replay appeared prompted a reserved-control-space fix, including Concept B's extra footer padding, and a fresh layout sweep.

| Final five-width sample | Largest observed long task | Recorded CLS | Observed LCP range |
| --- | --- | --- | --- |
| Concept A | 116ms | 0 in all five layouts | 160–1144ms |
| Concept B | 64ms | 0 in all five layouts | 172–228ms |

Preview recording ran concurrently with some layout checks; these numbers do not establish that one concept is faster. They are not Lighthouse scores. The historical unexplained 10-second production blocking task remains unresolved.

SVG/image-mask contrast during the brief photographic phase depends on the individual artwork; the large final ivory title is the stable reading state. Automated scans do not evaluate every animation frame or replace screen-reader and physical-device review. Broader browser/hardware performance, slow-network image arrival and production bundle/asset delivery remain Stage B/C concerns.

If session storage is blocked, replay still works, but a full reload may play the entrance again. The ordinary same-session case-study return path was tested successfully. The generated notes and architectural images remain conceptual; authentic personal assets would require user-supplied material.

## Files created

Only new study and review-tooling files were added:

- `docs/fieldnotes/phase5c/concept-a.html`, `concept-b.html`: generated, independently openable studies.
- `docs/fieldnotes/phase5c/study.css`, `study.js`: isolated responsive styles and finite animation controller.
- `docs/fieldnotes/phase5c/index.html`, `REVIEW.md`, `ASSETS.md`: comparison, findings and full provenance/prompt.
- `docs/fieldnotes/phase5c/assets/`: copied project artwork and generated supporting WebP.
- `docs/fieldnotes/phase5c/captures/`: screenshots, clean previews, diagnostic recordings and JSON verification.
- `scripts/build-phase5c-studies.mjs`: repeatable HTML/SVG generator; derives portfolio facts from `lib/content.ts`.
- `scripts/review-phase5c-studies.mjs`: browser, accessibility, replay and fallback checks.
- `scripts/preview-phase5c-studies.mjs`: clean desktop/mobile recordings.

Starting branch was `main`, with a clean tree at `480b6d0f960f7916e53f6875b64afd4aef91811b`. No existing user file was overwritten. The HTML generator imports the verified content module; Node may report its existing package's unspecified module type while running that offline generator. The studies still generate successfully; no package configuration was changed to suppress the warning.

Next.js feedback pass: no qualifying new framework defect retained. The existing parent-directory lockfile diagnostic did not prevent local preview.

## Approval boundary and next step

**Choose Concept A or Concept B before integration.** The user's Stage A instruction explicitly requires that approval. No production integration has begun.

After selection, Stage B should port only the approved hero and its gallery transition into existing server/client components, retain verified content and navigation, and inherit the established typography for supporting text. Stage C should then run the full production build, route, keyboard, reduced-motion, replay/session, accessibility and performance checks. Do not begin those implementation stages implicitly from the recommendation above.

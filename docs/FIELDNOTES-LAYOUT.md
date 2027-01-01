# FIELDNOTES — homepage composition

## Current composition — Phase 5A

1. Cinematic typography introduction: staggered name, offset serif statement, concise description and two actions; no project imagery.
2. Selected Work: wide BlogFlow editorial cover followed by portrait RENTFLIX and offset AUV. Domain, description, numbering and verified destinations sit outside the art.
3. Short dark personal interlude: “Not just how it works. / But how it feels.”
4. About and expertise, with the existing verified education and availability gates.
5. Open Source, preserving repository integration and fallback.
6. Contact and closing, followed by the shared footer.

Below 650px the gallery becomes one column, while the hero places the statement beneath the name and keeps the scroll indicator beside the description. The compact dark sticky navigation retains Work, About, Open Source, Contact and GitHub access. Three font families unify homepage and case studies. The workflow explorer stays inside BlogFlow; no standalone Lab or empty Field Notes returns. [Review captures](fieldnotes/phase5a/REVIEW.md).

## Historical composition — Phase 4

The homepage follows a compact six-part reading order: personal hero, Selected Work, About (including verified education and expertise), Open Source, Contact, and footer. The hero gives the name full-width typographic priority and places three project artifacts below the introduction. BlogFlow is a wide flagship; RENTFLIX and AUV sit in an offset two-column gallery on desktop and a direct single column on mobile. The BlogFlow Lab is a collapsible explanation in its case study. The empty Field Notes section is hidden while its data remains in `lib/content.ts`.

Primary navigation is `Work → About → Open Source → Contact`, with the brand returning home and a separate GitHub link. The sticky header uses the same anchor targets from case-study routes. The existing case-study content and diagrams remain, with project-specific hero lighting and a shorter reading rhythm. See the [Phase 4 visual review](fieldnotes/phase4/REVIEW.md) for current captures.

## Phase 2 composition record

The Phase 2 homepage followed Concept A's sequence: midnight introduction, three separately composed project chapters, jade BlogFlow Lab, parchment Field Notes, text-led About, graphite GitHub index, and midnight Contact. Work, Lab, Field Notes, About, and Contact were the primary anchors. Phase 4 supersedes this composition.

Full-page production captures: [homepage desktop](fieldnotes/phase2/desktop-home.png), [homepage mobile](fieldnotes/phase2/mobile-home.png), [BlogFlow desktop](fieldnotes/phase2/desktop-blogflow-ai.png), [RENTFLIX desktop](fieldnotes/phase2/desktop-rentflix.png), and [AUV desktop](fieldnotes/phase2/desktop-auv-network-security.png). Mobile case-study captures and responsive results are in `docs/fieldnotes/phase2/`. The remaining sections describe the Phase 1 concepts and their design intent.

Reviewable full-page mockups: [A desktop](fieldnotes/concept-a-desktop.png), [A mobile](fieldnotes/concept-a-mobile.png), [B desktop](fieldnotes/concept-b-desktop.png), [B mobile](fieldnotes/concept-b-mobile.png). Open the [A HTML](fieldnotes/concept-a.html) or [B HTML](fieldnotes/concept-b.html) to inspect them at other widths. These are isolated from the production App Router.

## Phase 2 navigation record

`Work` → `Lab` → `Field Notes` → `About` → `Contact`; brand returns to top. Open source appears between About and Contact but need not take a primary navigation slot. Each anchor should resolve from homepage and case-study routes through `/#id`. A compact menu opens on narrow screens, closes on Escape, returns focus to its trigger, and preserves visible focus. Keep a skip link and semantic landmarks.

## Concept A — Night Shift (recommended)

| Chapter | Desktop composition | Mobile composition | Content and behavior |
| --- | --- | --- | --- |
| Introduction | Full-width midnight field. Headline anchors the left; a lit engineering visual occupies the right and recedes behind the copy. | Headline and Work link appear before the illustration, which sits below without hiding the CTA. | Name and undergraduate focus remain visible. Use a real workspace image or original project image if approved. The instrument in the mockup is illustrative. |
| Selected work | One wide BlogFlow stage with layered workflow material, followed by a RENTFLIX spatial panel, then an underwater AUV panel. Each has a distinct visual to text ratio. | Three direct vertical chapters, image first when helpful, title and link always adjacent. No sticky stages. | Show verified short summaries and case-study links. BlogFlow diagram can show known stages. RENTFLIX uses a map study until screenshots arrive. AUV uses atmosphere plus a conceptual layer diagram, with no implied measurements. |
| Interactive lab | Compact jade band: framing text beside one focused demonstration. | Explanation above a full-width demo panel. | First candidate is the BlogFlow approval path because its rule is documented. Provide descriptive static fallback. |
| Field Notes | Three clean editorial rows across parchment. | Single column rows with large readable titles. | Proposed topics only; publish author-approved notes later. A note can link to the relevant case study. |
| About and expertise | Genuine portrait on one side, personal narrative and concise verified facts on the other. | Portrait slot, then narrative and facts. | Link technologies to projects. Show education status and program; withhold unverified institution, dates, work history, and awards. |
| Open source | Two-column repository index on graphite. | Single-column rows. | Keep live GitHub fetch, curated order, language, applicable case-study links, and offline fallback. |
| Closing | Dark atmospheric return, one large question, verified GitHub action and restrained signature. | Large headline, GitHub action, footer line. | Email appears only once verified. |

The sequence alternates `Midnight → Parchment → Jade → Parchment → warm grey → Graphite → Midnight`. Each transition has a content reason: cinematic invitation, evidence, experiment, reflection, personal context, public artifacts, and contact. Keep sections at their natural content height; no forced viewport sections after the opening.

## Concept B — Working Pages

| Chapter | Desktop composition | Mobile composition |
| --- | --- | --- |
| Introduction | Warm paper with a large note leaf, name and concise introduction. | Intro first, note leaf below. |
| Work | Three consistent project records with a rail, summary, technical illustration, and evidence footer. | Each record stacks title, sketch, and metadata. |
| Lab | Input states beside an expected route panel. | Input above outcome. |
| Field Notes | Three staggered paper leaves. | Three straight leaves to avoid crowded offsets. |
| About | Portrait placeholder and a ledger of verified study and practice. | Portrait then narrative and facts. |
| Open source | Numbered repository ledger. | Short indexed rows. |
| Closing | Deep green field with a small signature motif. | Single column and compact footer. |

This concept has a stronger personal journal metaphor but repeats the project record treatment. Use its clarity and annotations as ingredients for A, not as a requirement to keep a paper card in every section.

## Case-study continuation in Phase 2

- Retain `/projects/[slug]`, static params, SEO metadata, custom unknown-slug 404, shared header/footer, and verified records from `lib/content.ts`.
- BlogFlow: show the documented workflow and security gates as a readable sequence; insert genuine application captures only when supplied and identified.
- RENTFLIX: organize around discovery and mapping; distinguish dependency evidence from behavior that still needs source or screenshot verification.
- AUV: distinguish the documented layered concept from measured research. Use a genuine architecture figure or a clearly labeled conceptual diagram; omit results until supplied.
- Keep the existing keyboard-accessible `ArchitectureDiagramView` behavior or an equivalent accessible replacement. Avoid turning case studies into three identical feature-card grids.

## Responsive and accessibility specifications

Design at 1440, 1024, 768, 390, and 320px. At 768px, two-column work compositions should begin collapsing when either text or visual needs more than half the available width; do not wait for a single fixed breakpoint. Maintain 44px touch targets, visible link affordances, useful alt text, text reflow at 200% and 400% zoom, and no horizontal scrolling. Use CSS Grid/Flex for layout and `clamp()` for type. The mockups are composition references; Phase 2 must validate actual content lengths, long repository names, and menu behavior.

# FIELDNOTES — asset inventory and requests

## Phase 5A usage — Digital Atelier

Two original conceptual covers were generated with the built-in image-generation tool on 31 December 2026 and encoded as optimized WebP: `public/images/projects/blogflow/atelier-cover.webp` (1536 × 1024, 237,086 bytes) and `public/images/projects/rentflix/atelier-cover.webp` (1024 × 1536, 263,834 bytes). The existing `auv/underwater-study.webp` supplies the third cover. These are artistic interpretations, not application captures or research evidence. Captions and alt text identify that distinction.

No project image appears in the hero. The genuine BlogFlow public landing capture is retained on disk and in the case study, but removed from the homepage. The existing RENTFLIX CSS/SVG study remains in its case study. [Artwork provenance and captures](fieldnotes/phase5a/REVIEW.md#artwork-provenance) document the new assets. Earlier usage records below are historical.

## Phase 4 usage — 27 December 2026

The homepage hero now arranges the existing BlogFlow public landing capture, original AUV conceptual image, and labeled RENTFLIX spatial illustration into one project-led composition. The BlogFlow screenshot is also the flagship gallery image. No new portrait, workspace photograph, application dashboard, RENTFLIX screenshot, or AUV research result was introduced. The authenticated BlogFlow editor, genuine RENTFLIX screens, AUV source artifacts, personal portrait or workspace image, résumé, and approved writing remain the asset needs. Their absence keeps the related actions or sections hidden.

## Phase 3 asset system — 25 December 2026

Production assets now live under `public/images/projects/<project>/`. The screenshot model in `lib/content.ts` records dimensions, alt text, capture date, source URL, and whether an image is primary or a detail. `next/image` provides responsive delivery. Future approved hero and personal images can use `public/images/hero/` and `public/images/personal/`; those directories are intentionally absent until material exists.

| File | Provenance | Usage |
| --- | --- | --- |
| `public/images/projects/blogflow/public-landing.webp` | Cropped from the publicly accessible [BlogFlow AI deployment](https://blogflow-ai-ivory.vercel.app/) on 25 December 2026 at 1440px. The crop excludes its unverified marketing metrics. | Genuine **public landing page** capture in the homepage and case-study hero. The generator redirects to sign in, so no authenticated editor screenshot is claimed. |
| `public/images/projects/auv/underwater-study.webp` | Original image generated for this portfolio on 25 December 2026. | Conceptual underwater atmosphere. The vehicle and light do not depict a measured run or documented hardware photograph. |
| RENTFLIX visual | Original HTML/CSS/SVG spatial integration study in `components/fieldnotes-visuals.tsx`. | Clearly labeled concept map derived from the React, Mapbox GL, and Supabase entries in the public repository manifest. The public repository has no application images or `src/` tree. |
| Hero visual (Phase 3 historical) | Original HTML/CSS study sheets for workflow, spatial context, and security. | Superseded in Phase 4 by the project-led composition above; never claimed as Chiraag's physical workspace. |

Still needed: authenticated BlogFlow editor captures approved for publication; actual RENTFLIX search and property detail screens; AUV source figure, notebooks, dataset provenance, and results; a genuine portrait or workspace photograph; approved Field Notes. Add authentic files to the matching `public/images/` directory and update the typed content record before replacing a conceptual visual.

## Phase 2 asset status

The implemented hero and project compositions use original CSS illustrations with visible explanatory captions. No portfolio audit capture is presented as a real application screenshot. The BlogFlow Lab shows illustrative sample states from the documented workflow; it does not run the application. About uses a balanced text layout while the portrait gate has no file. Email, résumé, and other conditional actions appear only when verified destinations or files exist. The project screenshot model remains available for genuine future captures.

The original `ProjectArtwork`, ink, and sculpture components were removed after production import checks because the FIELDNOTES compositions replace them. The keyboard-accessible architecture diagram remains. Priority assets remain real BlogFlow and RENTFLIX captures, a genuine portrait or workspace photograph, source-backed AUV evidence, and author-approved Field Notes. The inventory below documents what was available at the start of Phase 2.

Inspected `public/`, the optional asset gates in `lib/portrait.ts` and `lib/resume.ts`, the `screenshots` model in `lib/content.ts`, and existing project illustrations. The only files in `public/` are the default Next/Vercel SVGs. The repository has generated project art and architecture diagrams in components, plus older audit captures of this portfolio. Those captures are not screenshots of BlogFlow AI or RENTFLIX.

| Asset | Current availability | Intended use and evidence rule |
| --- | --- | --- |
| Cinematic hero image | None. Original CSS instrument study exists in Concept A. | Prefer an authentic workspace photograph or a real project environment approved by Chiraag. If unavailable, create an original engineering illustration and label it as such. No stock portrait impersonation. |
| BlogFlow AI application screenshots | None in `project.screenshots`. Existing SVG and mockup workflow drawings are illustrations. | Capture the real deployed application or supply approved screenshots. Include screen context and alt text. The existing verified workflow diagram can appear meanwhile. |
| RENTFLIX application screenshots | None in `project.screenshots`. Existing 3D blocks and mockup map are illustrations. | Supply real app screenshots and confirm implementation details. Do not present the map study as a product screenshot. |
| AUV architecture and results | Conceptual diagrams exist in the case study. No source figure or quantitative evaluation artifacts. | Request source-backed architecture figure, notebook or report, dataset provenance, and measured results before any results graphic. Underwater atmosphere can be original illustrative art. |
| Personal portrait | No `public/portrait.webp`, `.jpg`, `.jpeg`, or `.png`. | Request a genuine portrait with usage approval and a crop that works at 4:5 and 1:1. Use a plain labeled placeholder in planning. |
| Workspace photograph | None. | Optional substitute or companion for the hero; photograph actual workspace or use approved original image. |
| Handwritten annotation or signature | Current digital signature and ink mark are design artifacts, not verified handwriting. | Request a scan from Chiraag if the final design uses personal handwriting. Otherwise use restrained typeset annotation. |
| Technical illustrations | Existing `ProjectArtwork` SVGs and architecture diagrams; new original CSS studies in mockups. | Rework from documented systems. Label conceptual diagrams and illustrative data. |
| Résumé | No `public/resume.pdf`. | Keep the existing availability gate until supplied. |

## Immediate priority for implementation

1. Real BlogFlow and RENTFLIX screenshots, with permission to publish.
2. Authentic portrait or workspace photograph.
3. AUV source diagram and evidence of any result intended for display.
4. Author-approved field note text and optional handwritten signature.

Phase 2 can start with the original diagrams and explicit placeholders; missing assets should never be silently replaced by fabricated application screens, research plots, or personal photographs.

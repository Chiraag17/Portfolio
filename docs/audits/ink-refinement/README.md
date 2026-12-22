# Ink refinement review

These captures come from the local production build in Edge at 1440 × 1000 and 390 × 844, after the optional entrance motion finished.

| View | Desktop | Mobile |
| --- | --- | --- |
| First viewport, including navigation | [Desktop](desktop-viewport.png) | [Mobile](mobile-viewport.png) |
| Hero | [Desktop](desktop-hero.png) | [Mobile](mobile-hero.png) |
| BlogFlow showcase | [Desktop](desktop-blogflow.png) | [Mobile](mobile-blogflow.png) |

The ivory hero is intentional current code, not a fallback. An earlier section in `docs/DESIGN.md` describes the retired graphite 3D hero and is marked as the previous system. The refined BlogFlow art is an abstract fallback. No verified application screenshot is present in `public/`; the homepage now uses `lib/content.ts` screenshot data automatically when supplied.

The production capture created no canvas and showed no page errors or horizontal overflow at either size. The longest observed task was 132 ms at desktop and 120 ms at mobile. These short samples cannot explain or rule out the older 10-second Lighthouse task.

The production regression sweep passed 30 route and viewport checks with no page errors or overflow. Eight axe scans returned zero violations. Lint, TypeScript and the production build passed.

# Ink & Interface review captures

The screenshots were captured from the local production build in Edge at 1440 × 1000 and 390 × 844, after the 1.3-second ink drawing finished.

| View | Desktop | Mobile |
| --- | --- | --- |
| First viewport, including navigation | [Desktop](desktop-viewport.png) | [Mobile](mobile-viewport.png) |
| Hero section | [Desktop](desktop-hero.png) | [Mobile](mobile-hero.png) |
| BlogFlow AI showcase | [Desktop](desktop-blogflow.png) | [Mobile](mobile-blogflow.png) |

The prior Phase 6 Lighthouse mobile homepage trace contained a 10,000 ms task labeled “Unattributable.” It did not identify application code. In the new production Edge capture, the longest observed task was 67 ms on desktop and no task above 50 ms on the mobile viewport. The new homepage mounts zero canvases. These are short local samples and do not prove the earlier Lighthouse task is resolved. A fresh Lighthouse run on representative hardware remains useful before deployment.

The original live application screenshot was not in the supplied public assets. BlogFlow's graphic is an abstract illustration, not a fabricated interface screenshot.

The final production regression suite passed 30 route and viewport checks with no page errors or horizontal overflow. Axe found zero violations in eight desktop/mobile route scans. Lint, TypeScript and production build passed.

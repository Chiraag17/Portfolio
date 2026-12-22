# Digital calligraphy review

The before images are the previous production captures. The after images are from the revised production build at 1440 × 1000, 900 × 1100, and 390 × 844.

| View | Before | After |
| --- | --- | --- |
| Desktop hero and navigation | [Before](before-desktop.png) | [After](desktop-viewport.png) |
| Mobile hero and navigation | [Before](before-mobile.png) | [After](mobile-viewport.png) |
| Desktop BlogFlow | [Before](before-blogflow-desktop.png) | [After](desktop-blogflow.png) |
| Mobile BlogFlow | [Before](before-blogflow-mobile.png) | [After](mobile-blogflow.png) |
| Tablet | — | [After](tablet-viewport.png) |

The hero uses porcelain, ink, cobalt and a localized mist tint. Its smaller gesture retains the shared CM signature and adds fine, pointer-responsive cobalt lines on desktop. Mobile and reduced-motion users receive a static artwork. BlogFlow reserves its large visual stage for a verified screenshot when one becomes available; the existing abstract workflow art remains the fallback.

Future sections for separate approval: make Capabilities a typographic interactive list with a clear selected indicator; use an authentic portrait in About when supplied; condense Open source into a repository list while retaining live GitHub data; close Contact on a dark ink field with the shared signature. These sections were not implemented in this pass.

Validation: the production build, TypeScript and lint passed. Edge checks at 1440, 900 and 390 px passed with no overflow or page errors. Reduced motion removed the SVG animation; keyboard focus, mobile menu Escape, and BlogFlow case-study navigation passed. The local capture saw no 10-second task; its longest observed tasks were 124 ms, 125 ms and 184 ms respectively. This short sample does not resolve the earlier Lighthouse anomaly.

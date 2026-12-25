# FIELDNOTES Phase 3 — visual review

Compare these production captures with the Phase 2 baseline. Desktop captures use a 1440px viewport; tablet captures use 768px; mobile captures use 390px. Full-page capture scrolls through the document so lazy images load before saving.

| Page | Phase 2 desktop | Phase 3 desktop | Phase 2 mobile | Phase 3 mobile |
| --- | --- | --- | --- | --- |
| Home | [Before](../phase2/desktop-home.png) | [After](desktop-home.png) | [Before](../phase2/mobile-home.png) | [After](mobile-home.png) |
| BlogFlow AI | [Before](../phase2/desktop-blogflow-ai.png) | [After](desktop-blogflow-ai.png) | [Before](../phase2/mobile-blogflow-ai.png) | [After](mobile-blogflow-ai.png) |
| RENTFLIX | [Before](../phase2/desktop-rentflix.png) | [After](desktop-rentflix.png) | [Before](../phase2/mobile-rentflix.png) | [After](mobile-rentflix.png) |
| AUV Network Security | [Before](../phase2/desktop-auv-network-security.png) | [After](desktop-auv-network-security.png) | [Before](../phase2/mobile-auv-network-security.png) | [After](mobile-auv-network-security.png) |

Tablet captures: [Home](tablet-home.png) · [BlogFlow AI](tablet-blogflow-ai.png) · [RENTFLIX](tablet-rentflix.png) · [AUV Network Security](tablet-auv-network-security.png).

## Design changes

- The hero names Chiraag directly and replaces the circular study with three layered engineering sheets tied to the work.
- BlogFlow combines a genuine public landing-page capture with a separate documented workflow panel. No authenticated editor screen is claimed.
- RENTFLIX uses an explicitly conceptual spatial and integration study because the public repository has no application captures or source tree.
- AUV uses an original conceptual underwater image with a separate protection, monitoring, and anomaly-detection explanation. It includes no measured results.
- Each case study has its own technical interlude and contextual headings. The existing interactive architecture views remain.

## Verification

`review.json` records 4 routes at 320, 390, 768, 1024, and 1440px. Every route returned 200 with zero browser errors, broken images, or horizontal overflow. The unknown project route returned 404. The BlogFlow Lab decision and mobile menu Escape behavior passed. Eight targeted accessibility scans (home and three cases, desktop and mobile) found no issues. The no-JavaScript navigation and ViewTransition fallback check passed. Lint, TypeScript, and the production build passed.

Short local long-task samples peaked at 245ms in the final capture. These samples do not diagnose or resolve the earlier 10-second blocking-task report. A live GitHub outage and authenticated BlogFlow screens were not tested or captured.

# Phase 6 production audit

## Results and fixes

The production server on port 3100 was audited in installed Microsoft Edge using software WebGL. All four routes passed at 320, 390, 768, 900, 1024, 1440 and 1920 pixels with zero horizontal overflow or uncaught page errors. Axe scanned the four routes at 390 and 1440 pixels.

Confirmed serious accessibility findings were insufficient contrast on the contact section number and accessible brand names that omitted visible CM. text. A minor finding concerned an unsupported role on a figure. All were corrected. The repeated eight axe scans returned zero violations. This is not a full WCAG certification.

A skip link now targets each page's main landmark. Navigation remains visible without JavaScript. Decorative WebGL canvases are explicitly hidden from assistive technology. Scene disposal now explicitly releases its WebGL context.

## Local laboratory measurements

These single samples use local unthrottled networking and desktop CPU, with mobile viewport/touch simulation. They do not represent real-user performance or a throttled mobile benchmark. LCP and FCP were identical in these samples. CLS was zero throughout. Long-task excess sums durations beyond 50ms during the observation window and is not Lighthouse TBT.

| Route | Width | LCP/FCP before ? after (ms) | Long-task excess before ? after (ms) |
| --- | --- | --- | --- |
| Home | 390 | 648 ? 520 | 114 ? 5 |
| BlogFlow | 390 | 244 ? 204 | 54 ? 14 |
| RENTFLIX | 390 | 324 ? 204 | 3 ? 0 |
| AUV | 390 | 252 ? 364 | 90 ? 76 |
| Home | 1440 | 500 ? 856 | 591 ? 910 |
| BlogFlow | 1440 | 484 ? 356 | 110 ? 47 |
| RENTFLIX | 1440 | 496 ? 292 | 148 ? 10 |
| AUV | 1440 | 324 ? 280 | 90 ? 7 |

The desktop homepage sample became slower. Software WebGL and run variance prevent attributing that difference to the small accessibility changes. No performance improvement is claimed. Raw resource timing entries and transfer sizes by resource name/type are retained in audits/baseline.json and audits/after.json. Response HTML bytes are not included in those resource entries. Lighthouse Performance, Accessibility, SEO, Best Practices scores and standardized TBT are unavailable.

## Rendering and loading

Three.js is dynamically imported when a visible desktop/tablet slot is eligible. Case-study routes rendered no canvas. The single canvas moved through all four states in both directions. Mobile, reduced motion, forced WebGL initialization failure and disabled JavaScript retained the CSS hero fallback. The renderer caps DPR at 1.5 and suspends its loop offscreen or in a hidden document. Geometries, materials and environment textures have explicit cleanup. Context release was added.

Software rendering cannot establish hardware GPU/CPU utilization or physical-device frame rates. GPU memory, draw-call profiling, prolonged route-cycle memory trends and background-tab timing were not instrumented. These remain follow-up validation work.

Fonts use next/font and are self-hosted in the production output. Current project artwork is inline SVG. No verified screenshots or résumé exist. GitHub is fetched on the server with a six-second timeout, hour caching for success, short failure caching, and HTTP(S) URL sanitization. No credentials are used by that integration.

## Routing

All valid routes returned 200. A fresh invalid project slug returned 200 with noindex. A global missing route returned 404 with noindex. Installed Next.js documentation explicitly excludes dynamicParams with Cache Components. The application retains notFound() and existing caching. A strict cold 404 remains an outstanding routing limitation. Cross-route section anchors and browser back/forward navigation passed.

## Accessibility and compatibility limitations

Keyboard architecture tabs and mobile Escape handling passed. Main content is available without JavaScript. Desktop screenshot review confirmed the Work artwork and sculpture placement. Full-page screenshots taken without scrolling omit unrevealed content, so they are unsuitable as complete visual evidence.

Firefox and WebKit were not installed and were not tested. Native browser 200%/400% zoom, physical touch devices, screen-reader interaction, unsupported ViewTransition browsers and full keyboard traversal remain unverified. Narrow viewport reflow passed, but does not substitute for browser zoom testing.

## Security and content

npm audit --omit=dev reported zero published vulnerabilities. A bounded tracked-file scan found zero environment files and zero matching private-key/GitHub-token/AWS-key patterns. This does not exclude every possible secret format or historical exposure. .gitignore excludes environment files and PEM files.

The previously reported RENTFLIX .env concern remains a separate external issue. No external repository was accessed or modified during this audit.

Deployment content remains incomplete. Institution, degree dates, CGPA, location, professional experience, achievements, certifications, verified email/social contact, résumé and screenshots must be supplied. RENTFLIX source/schema/live URL and AUV source/datasets/evaluation evidence remain unavailable. Existing supplied names and public project links were preserved. User approval of any future résumé and personal information is required before adding them.

## Repeatable checks

Start a fresh production server with npm run build and npm run start -- --port 3100.

- npm run lint
- npx tsc --noEmit
- node scripts/audit.mjs audit-results.json
- node scripts/lifecycle-check.mjs

The scripts use the installed Playwright, axe-core and Edge packages. They record local timing, viewport checks, automated accessibility findings and fallback/navigation results. No prior regression suite was present. Lint, TypeScript and the production build passed after the application fixes.

Phase 6 implementation and the available local checks are complete. The unverified items above remain explicit release-review limitations.

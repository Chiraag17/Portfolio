# Phase 6 production audit

The production build was tested locally in Edge, Firefox and WebKit. These are laboratory checks, not real-device performance or WCAG certification. [Lighthouse measurements and asset transfers](audits/PERFORMANCE.md) contain all eight desktop and mobile results. Raw observations are in `audits/baseline.json`, `audits/after.json`, `audits/compatibility.json`, and `audits/gpu-lifecycle.json`.

## Issues and changes

| Priority | Finding | Resolution or status |
| --- | --- | --- |
| High | Fresh unknown project slugs returned HTTP 200 while displaying not-found content. | A project-path proxy rejects unknown slugs before streaming. Cold invalid requests now return 404 and `noindex`; known projects remain 200. |
| High | Mobile homepage Lighthouse Performance scored 62 with 10,838 ms TBT and an unattributed 10-second task. | Cause unresolved. This local simulated result needs investigation on representative hardware before release. |
| Medium | Axe found insufficient contrast on the contact number, brand accessible names omitting visible text, and an invalid figure role. | Corrected; all eight subsequent axe scans returned zero violations. |
| Medium | BlogFlow architecture content lacked narrow-container reflow. | Added container-based diagram reflow and stacked branches. Narrow viewport results are in `audits/compatibility.json`. |
| Medium | WebGL cleanup lacked explicit context release. | Context release added; mobile, reduced-motion, no-JavaScript, and failed-WebGL states retain the CSS fallback. |

A skip link now leads to each main landmark. Navigation remains visible without JavaScript. Decorative WebGL canvases are hidden from assistive technology. Diagram tab keyboard interaction, mobile menu Escape, cross-route section links, unsupported ViewTransition fallback, and browser back/forward passed local checks.

## Performance and loading

Lighthouse 13.9.1 ran sequentially on a local production server. All eight runs scored 100 for Accessibility, Best Practices and SEO, with zero CLS. Performance was 62-78 on simulated mobile and 70-100 on desktop. FCP and LCP ranged from 214-1163 ms. TBT ranged from 0-10,838 ms. The exceptional homepage task drives the worst result; its source remains unknown. Earlier overlapping mobile Lighthouse runs are retained only as diagnostic files.

Before/after browser observer samples at 390 and 1440 px are in the raw JSON. They are single unthrottled local samples. Mobile homepage LCP changed from 648 to 520 ms and desktop homepage from 500 to 856 ms; both had zero CLS. Observer long-task excess is not Lighthouse TBT. No pre-change Lighthouse scores were collected, so standardized before/after scores are unavailable. No measured performance gain is claimed.

Mobile homepage transfer was 245,536 bytes, including 147,288 bytes of JavaScript and 68,028 bytes of self-hosted fonts. Project transfers were 257,736-264,139 bytes; the desktop homepage loaded 385,298 bytes, including lazy 3D code. Lighthouse reported zero image transfers because project artwork is inline SVG. There are no verified screenshots to optimize. Case-study routes did not create a WebGL canvas. GitHub data is server fetched with caching, a six-second timeout and sanitized HTTP(S) URLs.

## 3D lifecycle

The single canvas moved through all four sculpture states in both scroll directions. Five SPA navigation cycles observed one WebGL context created and lost per cycle, with no canvas left on case-study routes. Instrumented draw calls stopped offscreen and when the document was simulated as hidden. The renderer retains its DPR cap of 1.5 and releases resources on disposal. Mobile, reduced motion, WebGL failure and disabled JavaScript showed the CSS fallback. Software WebGL and simulated visibility cannot establish physical GPU utilization, device frame pacing, memory trends or thermals.

## Browser and routing coverage

Edge passed four routes at 320, 390, 768, 900, 1024, 1440 and 1920 px without horizontal overflow or page exceptions. Additional 360 and 720 px reflow checks are in `audits/compatibility.json`. Firefox and WebKit passed four routes at 390 and 1440 px in reduced-motion mode, including diagram tab keyboard interaction. CSS `zoom` on the root element produced misleading overflow because it scales coordinates without changing the layout viewport, so it was not accepted as a native browser zoom test. Native 200%/400% browser zoom, real screen-reader interaction and physical touch devices remain untested. Automated zero-violation results do not establish full WCAG 2.2 AA compliance.

Known project routes and the homepage returned 200. Fresh invalid project URLs returned 404 with `noindex`; the global not-found route returned 404. The proxy is scoped to `/projects/:path*`. Installed Next.js guidance says `dynamicParams` is incompatible with Cache Components, so route-level `notFound()` cannot guarantee cold response status before streaming.

## Security, privacy and content

`npm audit --omit=dev` found zero published vulnerabilities. A bounded tracked-file scan found no environment files or matching private-key, GitHub-token or AWS-key patterns. `.gitignore` excludes `.env*` and PEM files. This is not a complete secret-history audit. No external repository was accessed. The previously reported RENTFLIX `.env` concern remains a separate external issue.

The portfolio still needs confirmed institution and degree dates, CGPA, location, experience, achievements, certifications, verified email and social contact, a public resume and project screenshots. RENTFLIX source/schema/live URL and AUV source/datasets/evaluation evidence are unavailable. The site marks unavailable contact and resume details without inventing them. These missing facts and the unresolved mobile homepage blocking task are the main public release concerns.

## Repeatable checks

Run `npm run build` and `npm run start -- --port 3100`, then `node scripts/audit.mjs docs/audits/after.json`, `node scripts/lifecycle-check.mjs`, `node scripts/gpu-lifecycle.mjs`, `node scripts/compatibility-check.mjs` and `node scripts/progressive-check.mjs`. Run `npm run lint`, `npx tsc --noEmit` and `npm audit --omit=dev` separately. The browser scripts use locally installed Playwright, axe-core and browser binaries. Final lint, TypeScript and production build passed.

# Production Lighthouse measurements

Single-run local Lighthouse 13.9.1 measurements using installed Edge and software WebGL. Mobile uses Lighthouse simulated throttling. These are laboratory results, not real-user measurements. All runs precede the final container-query-only diagram reflow fix. The earlier observer baseline and after samples are in baseline.json and after.json. No pre-change Lighthouse scores were collected.

| Mode / page | Performance | Accessibility | Best Practices | SEO | FCP ms | LCP ms | TBT ms | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-auv-network-security | 100 | 100 | 100 | 100 | 214 | 214 | 0 | 0 |
| desktop-blogflow-ai | 90 | 100 | 100 | 100 | 316 | 316 | 254 | 0 |
| desktop-home | 70 | 100 | 100 | 100 | 232 | 232 | 964 | 0 |
| desktop-rentflix | 100 | 100 | 100 | 100 | 221 | 221 | 5 | 0 |
| mobile-auv-network-security | 78 | 100 | 100 | 100 | 1059 | 1059 | 1037 | 0 |
| mobile-blogflow-ai | 75 | 100 | 100 | 100 | 1163 | 1163 | 1278 | 0 |
| mobile-home | 62 | 100 | 100 | 100 | 798 | 798 | 10838 | 0 |
| mobile-rentflix | 74 | 100 | 100 | 100 | 990 | 990 | 1568 | 0 |

## Transferred resources

Sizes are bytes reported by Lighthouse, including HTML. Inline SVG is part of the document.

| Mode / page | JavaScript | Fonts | Images | CSS | Document | Other | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-auv-network-security | 155453 | 68028 | 0 | 12117 | 10859 | 11279 | 257736 |
| desktop-blogflow-ai | 155453 | 68028 | 0 | 12117 | 17262 | 11279 | 264139 |
| desktop-home | 287050 | 68028 | 0 | 12117 | 14430 | 3673 | 385298 |
| desktop-rentflix | 155453 | 68028 | 0 | 12117 | 11589 | 11279 | 258466 |
| mobile-auv-network-security | 155453 | 68028 | 0 | 12117 | 10859 | 11279 | 257736 |
| mobile-blogflow-ai | 155453 | 68028 | 0 | 12117 | 17262 | 11279 | 264139 |
| mobile-home | 147288 | 68028 | 0 | 12117 | 14430 | 3673 | 245536 |
| mobile-rentflix | 155453 | 68028 | 0 | 12117 | 11589 | 11279 | 258466 |

The mobile homepage trace reports an unattributed 10,000ms task. Its root cause remains unresolved. Do not interpret the score as a proven code regression or a physical-device result. The first mobile reports named lighthouse-mobile-* were collected during overlapping audit work and are retained only as diagnostic evidence. Final reports were run sequentially after the other browser checks completed.

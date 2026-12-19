# Portfolio Content Structure

## Source of truth

Portfolio copy, case studies, expertise associations, and navigation metadata live in `lib/content.ts`. Live public GitHub repositories are fetched server-side in `lib/github.ts`, and résumé availability is checked from `public/resume.pdf` in `lib/resume.ts`. UI components render that data directly; unavailable details remain omitted or explicitly marked until verified.

## Homepage sections

1. **Navigation** — `CM.` wordmark and cross-route links (`/#about`, `/#work`, `/#expertise`, `/#path`, `/#recognition`, `/#github`, `/#contact`).
2. **Hero** — FORM & FUNCTION title, introduction, selected work link, conditional résumé links (shown only when `public/resume.pdf` exists; otherwise `RÉSUMÉ UNAVAILABLE`), location placeholder text, and the signature Three.js sculpture with CSS fallback.
3. **About** — Short introduction and education summary. Institution name and education dates remain unavailable.
4. **Selected work** — BlogFlow AI, RENTFLIX, and AUV Network Security, each linking to its dedicated case-study route under `/projects/[slug]`.
5. **Expertise** — Four practical categories (`Intelligent systems`, `Product engineering`, `Data & platforms`, `Interface & spatial`) associating verified technologies with case-study links. No arbitrary skill percentages are used.
6. **Education and experience** — Undergraduate program shown; institution and dates are unavailable. Work history is not supplied.
7. **Recognition** — Empty until verified achievements and certifications are provided.
8. **Open source** — Link to `https://github.com/Chiraag17` plus up to six curated public repositories fetched server-side from the GitHub API with caching (`use cache`, `cacheLife`, `cacheTag`) and graceful offline/rate-limit fallback. Empty repository descriptions on GitHub are omitted rather than invented.
9. **Contact and footer** — Verified contact details are unavailable; no email destination is presented.

## Case-study routes

- **`/projects/blogflow-ai`** — Verified from `https://github.com/Chiraag17/BlogFlow-AI` and live deployment `https://blogflow-ai-ivory.vercel.app`. Documents the modular AI service architecture, 7-stage LangGraph workflow (`research`, `writer`, `quality`, conditional `revision`, `humanApproval` interrupt gate, and gated `publisher`), PostgreSQL/Prisma data model, SSRF/prompt-boundary/XSS/AES-256-GCM security guardrails, WordPress REST API integration, and test-suite verification scope. Production usage metrics, individual contribution breakdown, and screenshots are not yet published.
- **`/projects/rentflix`** — Verified against `https://github.com/Chiraag17/Rentflix` (`package.json` and `README.md`). Note: the earlier portfolio summary listed Next.js, Node.js, and Google Maps, whereas the pushed public repository uses **Vite, React 18, TypeScript, Tailwind CSS, shadcn-ui / Radix UI, TanStack React Query, React Hook Form, Zod, Mapbox GL, Supabase, and Stripe Payment Links**. Application source files (`src/`), database SQL schema, live demo URL, outcomes, and screenshots are not present in the public repository and are omitted.
- **`/projects/auv-network-security`** — Documented conceptually from project summaries (layered defense: encryption layer, behavioral monitoring, and Python ML anomaly detection using autoencoders and Isolation Forest on established security datasets). No public repository, dataset names, cipher suite specification, evaluation metrics, or screenshots are available yet; those fields remain omitted.

## Unavailable assets and details

Still awaiting verified user input or assets:

- Institution name, degree title/duration, CGPA, and location
- Professional experience / internship history
- Achievements, awards, and certifications
- Verified contact email and social links
- `public/resume.pdf`
- Project screenshots (optional `screenshots` arrays in `lib/content.ts`)
- RENTFLIX application source code / schema / live URL (and confirmation of the Google Maps vs. Mapbox GL discrepancy)
- AUV Network Security repository, dataset names, encryption specification, and evaluation metrics
- Repository descriptions on GitHub (currently `null` for the six featured repositories)

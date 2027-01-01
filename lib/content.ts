export type ProjectSlug = "blogflow-ai" | "rentflix" | "auv-network-security";

export const atelierIntroduction = "Computer science undergraduate exploring software engineering, artificial intelligence, and thoughtful digital experiences.";

// Short exhibition copy derived from the verified case-study records below.
export const projectExhibition = {
  "blogflow-ai": { domain: "AI + publishing", description: "Research, drafting, and human review in a durable publishing workflow." },
  rentflix: { domain: "Web + spatial interfaces", description: "A rental discovery project connecting React, Mapbox GL, and managed data." },
  "auv-network-security": { domain: "Machine learning + security", description: "Exploring layered communication protection and unsupervised anomaly detection." },
} satisfies Record<ProjectSlug, { domain: string; description: string }>;

export const siteMeta = {
  name: "Chiraag Mutupuri",
  monogram: "CM",
  title: "Chiraag Mutupuri — Software, AI & Interactive Systems",
  description:
    "Chiraag Mutupuri is a computer science undergraduate focused on artificial intelligence and machine learning, building intelligent systems, web software, and interactive experiences.",
  githubProfileUrl: "https://github.com/Chiraag17",
  githubUsername: "Chiraag17",
} as const;

export const portfolioSections = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Open Source", id: "github" },
  { label: "Contact", id: "contact" },
] as const;

export type FieldNote = {
  title: string;
  description: string;
  topic: string;
  publishedAt?: string;
  projectSlug?: ProjectSlug;
  href?: string;
};

// Publish entries only after the writing and its destination are approved.
export const fieldNotes: FieldNote[] = [];

export const contact = {
  email: null as string | null,
};

export const education = {
  institution: null as string | null,
  program: "Computer Science · Artificial Intelligence & Machine Learning",
  duration: null as string | null,
  status: "Undergraduate",
};

export const curatedGitHubRepos = [
  "BlogFlow-AI",
  "Rentflix",
  "Cinefind",
  "ConcreteStrength",
  "AI-Career-Navigator",
  "Divide_AND_Conquer_Visualizer",
  "DClabs22",
  "Traffic_light_detector",
  "Ai_study_Assistant",
] as const;

export const excludedGitHubRepos = new Set([
  "Portfolio",
  "Portfolio1",
  "portfolio_chiraag",
  "HelloApp",
  "PalindromeCheckerApp",
]);

export const repoToProjectSlug: Record<string, ProjectSlug> = {
  "BlogFlow-AI": "blogflow-ai",
  Rentflix: "rentflix",
};

export type ArchitectureNode = {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  layer: string;
  summary: string;
  inputs?: string;
  outputs?: string;
  technologies: string[];
  note?: string;
  accent?: "default" | "gate" | "branch";
};

export type ArchitectureBranch = {
  from: string;
  to: string;
  condition: string;
};

export type ArchitectureDiagram = {
  title: string;
  caption: string;
  layout: "flow" | "layered";
  nodes: ArchitectureNode[];
  branches?: ArchitectureBranch[];
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
  sourceUrl?: string;
  capturedAt?: string;
  width: number;
  height: number;
  role?: "primary" | "detail";
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectImplementationItem = {
  title: string;
  detail: string;
};

export type ProjectDecision = {
  challenge: string;
  decision: string;
  rationale: string;
};

export type ProjectStackGroup = {
  category: string;
  items: { name: string; role: string }[];
};

export type ProjectCaseStudy = {
  slug: ProjectSlug;
  number: string;
  name: string;
  shortName: string;
  category: string;
  themeClass: "project-1" | "project-2" | "project-3";
  summary: string;
  seoDescription: string;
  artworkAlt: string;
  homepageStack: string[];
  metadata: { label: string; value: string }[];
  links?: {
    repo?: ProjectLink;
    demo?: ProjectLink;
  };
  contextNote?: string;
  overview: string[];
  problem: string;
  solution: string;
  diagram: ArchitectureDiagram;
  features: ProjectFeature[];
  implementation: ProjectImplementationItem[];
  stackGroups: ProjectStackGroup[];
  contribution?: string[];
  decisions: ProjectDecision[];
  outcomes?: {
    heading: string;
    items: string[];
  };
  screenshots?: ProjectScreenshot[];
};

export const projects: ProjectCaseStudy[] = [
  {
    slug: "blogflow-ai",
    number: "01",
    name: "BlogFlow AI",
    shortName: "BlogFlow AI",
    category: "AI / CONTENT SYSTEMS",
    themeClass: "project-1",
    summary:
      "An AI-powered content creation and publishing platform orchestrating web research, multi-stage drafting, SEO and quality audits, mandatory human approval, and WordPress REST API dispatch.",
    seoDescription:
      "Case study for BlogFlow AI: a Next.js, LangGraph, Gemini, Tavily, PostgreSQL, and WordPress REST API platform with durable human-in-the-loop approval.",
    artworkAlt:
      "Abstract layered editorial panels connected along curved workflow nodes representing automated content stages",
    homepageStack: ["Next.js", "TypeScript", "LangGraph", "Gemini", "PostgreSQL"],
    metadata: [
      { label: "Domain", value: "AI workflow & CMS automation" },
      { label: "Stack", value: "Next.js · TypeScript · LangGraph · PostgreSQL" },
      { label: "Deployment", value: "Live web application (Vercel)" },
      { label: "Repository", value: "Public on GitHub" },
    ],
    links: {
      repo: {
        label: "View GitHub repository",
        href: "https://github.com/Chiraag17/BlogFlow-AI",
      },
      demo: {
        label: "Open live deployment",
        href: "https://blogflow-ai-ivory.vercel.app",
      },
    },
    screenshots: [
      {
        src: "/images/projects/blogflow/public-landing.webp",
        alt: "Public BlogFlow AI landing page showing its research, think, publish introduction and editorial desk illustration",
        caption: "Public landing page captured 25 December 2026. The authenticated generator was unavailable for capture.",
        sourceUrl: "https://blogflow-ai-ivory.vercel.app/",
        capturedAt: "2026-12-25",
        width: 1440,
        height: 620,
        role: "primary",
      },
    ],
    overview: [
      "BlogFlow AI structures the full lifecycle of website blog production as a stateful, auditable pipeline rather than a single prompt-to-publish call. Given a target website, the system analyzes brand voice and audience context, discovers candidate topics, synthesizes multi-source web research, drafts structured Markdown with SEO metadata, audits quality, pauses for explicit human review, and dispatches approved articles to WordPress.",
      "The codebase separates API routes, LangGraph workflow orchestration, AI provider wrappers, research services, content analysis, database services, security utilities, and CMS publishing into single-responsibility modules under services/ and app/api/.",
    ],
    problem:
      "Single-pass LLM content generators routinely produce generic drafts detached from a site's audience, blend untrusted web text directly into prompts, and risk publishing unreviewed or low-quality copy directly to a live CMS.",
    solution:
      "A durable LangGraph StateGraph coordinates research, writing, quality auditing, optional revision, a mandatory human-in-the-loop interrupt checkpoint persisted in PostgreSQL, and a gated WordPress REST API publisher protected by SSRF checks, prompt boundary isolation, XSS sanitization, and encrypted CMS credentials.",
    diagram: {
      title: "LangGraph Content Automation Workflow",
      caption:
        "Select any stage to inspect its verified responsibility, state handoffs, and guardrails from services/langgraph/workflow.graph.ts and adjacent service modules.",
      layout: "flow",
      nodes: [
        {
          id: "context",
          step: "01",
          label: "Website Context & Topic Discovery",
          shortLabel: "Context",
          layer: "Ingestion & Guardrails",
          summary:
            "Extracts homepage context through an SSRF-protected URL validator before Gemini infers brand voice, target persona, and candidate blog topics using Tavily queries.",
          inputs: "Target website URL, niche, audience configuration",
          outputs: "Website context JSON, topic candidates",
          technologies: ["validateExternalUrl", "Google Gemini", "Tavily Search"],
          note: "Blocks localhost, loopback, RFC1918 private subnets, link-local metadata endpoints (169.254.169.254), numeric IP encodings, and non-HTTP(S) schemes.",
        },
        {
          id: "research",
          step: "02",
          label: "Web Research Node",
          shortLabel: "Research",
          layer: "LangGraph · research",
          summary:
            "Executes multi-source web search via Tavily with URL normalization and deduplication, then isolates external text inside <research_data> boundary tags while Gemini synthesizes a structured report.",
          inputs: "Topic, website context",
          outputs: "ResearchReport (overview, insights, facts, headings, keywords, sources)",
          technologies: ["Tavily API", "Google Gemini", "Prisma"],
          note: "Researched content is treated strictly as untrusted reference text to limit prompt-injection risk.",
        },
        {
          id: "writer",
          step: "03",
          label: "Blog Writer Node",
          shortLabel: "Writer",
          layer: "LangGraph · writer",
          summary:
            "Builds a structured outline and generates the full draft with introduction, Markdown body, conclusion, FAQs, reading time, and SEO metadata persisted to the Blog table.",
          inputs: "ResearchReport, brand tone, keyword hints",
          outputs: "Blog draft record & metadata",
          technologies: ["Google Gemini", "Output validator", "PostgreSQL"],
          note: "OutputValidatorService sanitizes dangerous tags (<script>, <iframe>, javascript: URIs) before persistence or rendering.",
        },
        {
          id: "quality",
          step: "04",
          label: "SEO & Quality Audit Node",
          shortLabel: "Quality",
          layer: "LangGraph · quality",
          summary:
            "Independently evaluates grammar status, readability, keyword density, heading hierarchy, meta lengths, content quality score, and fact-checking consistency.",
          inputs: "Generated Blog draft & research facts",
          outputs: "QualityReport with contentQuality.score, issues, suggestions",
          technologies: ["Quality service", "SEO analyzer", "Prisma"],
          note: "Routes to Revision when content quality score is below 70 and revisionCount < 1; otherwise advances to Human Approval.",
        },
        {
          id: "revision",
          step: "05",
          label: "Targeted Revision Node",
          shortLabel: "Revision",
          layer: "LangGraph · revision (conditional)",
          summary:
            "Applies scoped editorial improvements—rewrite, expand, shorten, tone adjustment, hook refinement, or SEO tuning—and loops back to the Quality node for re-checking.",
          inputs: "Draft content, audit issues or reviewer feedback",
          outputs: "Updated draft, incremented revisionCount",
          technologies: ["ContentRevisionService", "Google Gemini"],
          accent: "branch",
          note: "Automated low-score revisions are capped at one pass before handing off to human review; human reviewers can also trigger REQUEST_REVISION.",
        },
        {
          id: "humanApproval",
          step: "06",
          label: "Human Approval Interrupt",
          shortLabel: "Approval",
          layer: "LangGraph · humanApproval (gate)",
          summary:
            "Updates BlogStatus to PENDING_APPROVAL, writes a PENDING Approval record, and calls LangGraph interrupt() so execution freezes cleanly in the PostgreSQL-backed checkpointer until resumed.",
          inputs: "Blog draft & QualityReport",
          outputs: "APPROVE, REQUEST_REVISION, or REJECT via Command({ resume })",
          technologies: ["LangGraph interrupt()", "PostgresCheckpointSaver", "Prisma"],
          accent: "gate",
          note: "Direct automated publishing is blocked here and re-verified inside the publisher node.",
        },
        {
          id: "publisher",
          step: "07",
          label: "WordPress REST Publisher",
          shortLabel: "Publish",
          layer: "LangGraph · publisher",
          summary:
            "Re-checks database approval status (APPROVED, SCHEDULED, or latest approved record), decrypts stored WordPress Application Passwords with AES-256-GCM, and dispatches drafts or scheduled posts to /wp-json/wp/v2/posts.",
          inputs: "Approved Blog ID, CMSIntegration record",
          outputs: "PublishingRecord (externalPostId, publishedUrl, status)",
          technologies: ["WordPress REST API", "AES-256-GCM", "validateExternalUrl"],
          note: "If no CMS integration is connected yet, the article remains APPROVED and ready for remote publishing.",
        },
      ],
      branches: [
        {
          from: "quality",
          to: "revision",
          condition: "If quality score < 70 and revisionCount < 1, revise once and re-audit.",
        },
        {
          from: "humanApproval",
          to: "revision",
          condition: "If a human editor returns REQUEST_REVISION, loop back to Revision with comments.",
        },
        {
          from: "humanApproval",
          to: "publisher",
          condition: "Only APPROVE unlocks WordPress REST API dispatch; REJECT terminates the graph.",
        },
      ],
    },
    features: [
      {
        title: "Modular AI & research services",
        description:
          "Single-responsibility services isolate Gemini calls, safe prompt templates, output validation, Tavily deduplication, website analysis, SEO scoring, and revision actions.",
      },
      {
        title: "Stateful multi-step graph",
        description:
          "LangGraph StateGraph manages execution state across research, writer, quality, revision, humanApproval, and publisher nodes with database-tracked WorkflowExecution records.",
      },
      {
        title: "Mandatory editorial checkpoint",
        description:
          "Human review pauses graph execution using LangGraph interrupt() and resumes through Command({ resume }) for approval, rejection, or requested revisions.",
      },
      {
        title: "Relational audit trail",
        description:
          "Prisma and PostgreSQL store users, websites, research reports, blog drafts, quality reports, approval decisions, CMS integrations, publishing records, and automation schedules.",
      },
      {
        title: "WordPress REST integration",
        description:
          "Supports connection testing (/wp-json/wp/v2/users/me), categories, tags, and draft, publish, or scheduled future posts over authenticated Basic Auth requests.",
      },
      {
        title: "Layered application security",
        description:
          "Combines server-only API keys, SSRF URL validation, prompt boundary tags (<research_data>), XSS sanitization, and AES-256-GCM encryption for stored CMS credentials.",
      },
    ],
    implementation: [
      {
        title: "Durable checkpointing with fallback",
        detail:
          "PostgresCheckpointSaver extends MemorySaver and lazily initializes @langchain/langgraph-checkpoint-postgres against DATABASE_URL or LANGGRAPH_CHECKPOINT_DATABASE_URL (with SSL settings normalized for Neon). If PostgreSQL is unavailable during local or degraded execution, it falls back to in-memory checkpointing rather than crashing.",
      },
      {
        title: "Defense-in-depth publishing gate",
        detail:
          "Approval is enforced in two places: the conditional edge leaving humanApproval only routes APPROVE decisions to publisher, and publisherNode independently fetches the database record and rejects any post lacking APPROVED or SCHEDULED status.",
      },
      {
        title: "Scoped API & service surface",
        detail:
          "Next.js App Router route handlers expose dedicated endpoints under /api/ai/*, /api/approvals/*, /api/workflows/*, /api/blogs/*, /api/automation/*, /api/analytics/*, /api/auth/*, and /api/integrations/wordpress/*, keeping provider secrets strictly server-side.",
      },
      {
        title: "Credential & outbound URL hardening",
        detail:
          "WordPress application passwords are encrypted as iv:authTag:ciphertext using AES-256-GCM (with secret masking for logs), while both website ingestion and WordPress endpoint URLs pass validateExternalUrl before any server fetch occurs.",
      },
    ],
    stackGroups: [
      {
        category: "Orchestration & AI",
        items: [
          { name: "LangGraph", role: "Stateful workflow graph, conditional routing, and human interrupt checkpoints" },
          { name: "Google Gemini", role: "Website context analysis, research synthesis, drafting, revisions, and quality checks" },
          { name: "Tavily Search API", role: "Multi-source web search with URL normalization and deduplication" },
        ],
      },
      {
        category: "Web & API layer",
        items: [
          { name: "Next.js", role: "App Router dashboard UI and server-side API route handlers" },
          { name: "React & TypeScript", role: "Typed UI components, workflow state definitions, and service contracts" },
          { name: "Tailwind CSS", role: "Styling across the editorial dashboard and workflow views" },
          { name: "NextAuth & Zod", role: "Authentication routes and structured schema validation" },
        ],
      },
      {
        category: "Persistence & integrations",
        items: [
          { name: "PostgreSQL (Neon)", role: "Primary relational store and durable LangGraph checkpoint backend" },
          { name: "Prisma", role: "Schema modeling, migrations, and driver-adapter database access" },
          { name: "WordPress REST API", role: "Connection verification, taxonomy lookup, and gated post publishing" },
        ],
      },
    ],
    decisions: [
      {
        challenge: "Automated pipelines can stall or loop endlessly when LLM self-critique scores stay low.",
        decision: "Cap automatic low-quality revisions at a single pass (revisionCount < 1).",
        rationale:
          "Guarantees bounded API spend and ensures persistent quality issues escalate to a human editor instead of spinning indefinitely.",
      },
      {
        challenge: "Human review may take hours or days, outliving a single serverless HTTP request.",
        decision: "Use LangGraph interrupt() with a PostgreSQL-backed checkpointer.",
        rationale:
          "Freezes graph state durably between startWorkflowExecution and resumeWorkflowDecision so approvals survive restarts and deployments.",
      },
      {
        challenge: "Fetching arbitrary user-supplied website and WordPress URLs introduces SSRF risk.",
        decision: "Centralize validation in validateExternalUrl for both ingestion and CMS dispatch.",
        rationale:
          "Prevents requests to loopback hosts, private RFC1918 ranges, IPv6 local addresses, numeric IP encodings, and cloud metadata services.",
      },
      {
        challenge: "CMS credentials must remain usable server-side without sitting in plaintext.",
        decision: "Encrypt WordPress application passwords with AES-256-GCM at rest.",
        rationale:
          "Provides authenticated encryption (iv:authTag:ciphertext) and isolates decryption inside the WordPress service boundary.",
      },
    ],
    outcomes: {
      heading: "Verified engineering artifacts",
      items: [
        "Public repository includes automated service verification scripts (scripts/test-services.mjs) covering XSS output sanitization, Tavily URL deduplication, SEO keyword/heading analysis, Markdown assembly, and SSRF URL blocking.",
        "Live deployment responds cleanly at blogflow-ai-ivory.vercel.app alongside dedicated database, auth, checkpoint, and WordPress integration scripts in the repository.",
        "Production traffic metrics, user counts, and editorial throughput benchmarks are not published and are intentionally omitted here.",
      ],
    },
  },
  {
    slug: "rentflix",
    number: "02",
    name: "RENTFLIX",
    shortName: "RENTFLIX",
    category: "PRODUCT / WEB APPLICATION",
    themeClass: "project-2",
    summary:
      "A student rental finder web application focused on making property discovery and evaluation more straightforward, backed by Supabase, Mapbox GL, and Stripe Payment Links.",
    seoDescription:
      "Case study for RENTFLIX: a student rental finder using Vite, React, TypeScript, Tailwind CSS, shadcn-ui, Supabase, Mapbox GL, and Stripe Payment Links.",
    artworkAlt:
      "Minimal geometric architectural elevation lines with a location pin representing rental property discovery",
    homepageStack: ["React", "TypeScript", "Vite", "Supabase", "Mapbox GL"],
    metadata: [
      { label: "Domain", value: "Rental discovery web app" },
      { label: "Verified repo stack", value: "Vite · React · TypeScript · Tailwind CSS" },
      { label: "Integrations listed", value: "Supabase · Mapbox GL · Stripe Payment Link" },
      { label: "Repository", value: "Public on GitHub (config & manifest)" },
    ],
    links: {
      repo: {
        label: "View GitHub repository",
        href: "https://github.com/Chiraag17/Rentflix",
      },
    },
    contextNote:
      "Scope note: the public RENTFLIX repository currently includes root configuration, package.json, and README documentation, without the src/ directory or SQL schema files. Details below reflect only what is verified in those repository files.",
    overview: [
      "RENTFLIX is titled \"Smart Student Rental Finder\" in its public repository README and is designed to simplify finding and evaluating places to rent. Rather than building every primitive from scratch, the project combines a typed React and Vite frontend with Radix-based shadcn-ui components, client-side routing, data-fetching hooks, mapping dependencies, and hosted backend/payment integrations.",
    ],
    problem:
      "Students searching for housing often juggle scattered listings, repetitive filter forms, unclear spatial context around campus or neighborhoods, and disconnected payment or booking links.",
    solution:
      "A structured single-page web application manifest pairs accessible UI primitives (shadcn-ui / Radix UI) with Zod-validated forms, TanStack React Query for async state, Mapbox GL for map-driven discovery, Supabase for backend services, and a configurable Stripe Payment Link environment variable for checkout handoff.",
    diagram: {
      title: "Verified Application & Integration Boundaries",
      caption:
        "Derived strictly from package.json and README.md in Chiraag17/Rentflix. Internal component trees and database table schemas are omitted because src/ files are not pushed to the public repository.",
      layout: "layered",
      nodes: [
        {
          id: "ui",
          step: "01",
          label: "Presentation & Routing Shell",
          shortLabel: "UI Shell",
          layer: "Client · Vite + React 18",
          summary:
            "Bundles a TypeScript single-page application styled with Tailwind CSS, Radix UI / shadcn-ui primitives, Lucide icons, Embla carousel support, and React Router DOM.",
          inputs: "Browser navigation & user interactions",
          outputs: "Accessible views, dialogs, filters, and navigation states",
          technologies: ["Vite", "React 18", "TypeScript", "Tailwind CSS", "shadcn-ui", "React Router"],
        },
        {
          id: "state",
          step: "02",
          label: "Forms, Validation & Async State",
          shortLabel: "State & Forms",
          layer: "Client · Data Coordination",
          summary:
            "Coordinates form inputs and validation through React Hook Form and Zod, manages remote request caching and states via TanStack React Query, and includes Recharts for visualization support.",
          inputs: "User search inputs, form submissions, remote responses",
          outputs: "Validated payloads and synchronized client cache state",
          technologies: ["TanStack React Query", "React Hook Form", "Zod", "Recharts"],
        },
        {
          id: "maps",
          step: "03",
          label: "Spatial Map Integration",
          shortLabel: "Mapbox GL",
          layer: "Client SDK · Mapping",
          summary:
            "Includes mapbox-gl and its TypeScript definitions directly in package.json for interactive map rendering alongside property discovery views.",
          inputs: "Viewport and location data (implementation not in public repo)",
          outputs: "Interactive map layer inside the client shell",
          technologies: ["Mapbox GL", "@types/mapbox-gl"],
          note: "An earlier portfolio draft referenced Google Maps, but the pushed repository manifest specifies mapbox-gl.",
        },
        {
          id: "supabase",
          step: "04",
          label: "Supabase Backend Connection",
          shortLabel: "Supabase",
          layer: "External Service · Data & Auth",
          summary:
            "Connects via @supabase/supabase-js configured through VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables documented in the README.",
          inputs: "Client queries via Supabase SDK",
          outputs: "Database-backed records and hosted API responses",
          technologies: ["@supabase/supabase-js", "Environment config"],
          note: "Database schema SQL and row-level security policies are not included in the public repository.",
        },
        {
          id: "payments",
          step: "05",
          label: "Stripe Payment Link Handoff",
          shortLabel: "Stripe",
          layer: "External Service · Payments",
          summary:
            "Documents VITE_STRIPE_PAYMENT_LINK_URL in README.md to hand off checkout to a hosted Stripe Payment Link rather than handling card details directly in the client.",
          inputs: "User checkout action",
          outputs: "Redirect/handoff to hosted Stripe Payment Link",
          technologies: ["Stripe Payment Links"],
        },
      ],
    },
    features: [
      {
        title: "Accessible component foundation",
        description:
          "Uses a broad Radix UI primitive suite (dialogs, popovers, accordions, tabs, tooltips, selects) paired with Tailwind CSS and shadcn-ui conventions for keyboard-friendly interfaces.",
      },
      {
        title: "Typed forms & query lifecycle",
        description:
          "Pairs React Hook Form with Zod schemas and TanStack React Query to keep client-side validation and asynchronous server requests structured and predictable.",
      },
      {
        title: "Map-ready dependency setup",
        description:
          "Configures Mapbox GL (mapbox-gl v3.15) with TypeScript typings to support spatial browsing of rental locations.",
      },
      {
        title: "Managed backend & checkout config",
        description:
          "Targets Supabase for backend integration and Stripe Payment Links for hosted payment flows via environment variables documented in the README.",
      },
    ],
    implementation: [
      {
        title: "Vite SPA toolchain",
        detail:
          "Configured with Vite, @vitejs/plugin-react-swc, TypeScript 5.8, PostCSS, Autoprefixer, and Tailwind CSS v3.4 with typography and animation plugins for fast local development and static dist/ builds.",
      },
      {
        title: "Static-host deployment model",
        detail:
          "The README documents standard static build output (npm run build → dist/) deployable to static hosts, keeping backend persistence and payments offloaded to Supabase and Stripe.",
      },
    ],
    stackGroups: [
      {
        category: "Frontend & UI",
        items: [
          { name: "React 18 & TypeScript", role: "Component architecture and static typing" },
          { name: "Vite (SWC)", role: "Development server and static production bundling" },
          { name: "Tailwind CSS & shadcn-ui", role: "Utility styling and Radix-based accessible UI primitives" },
          { name: "React Router DOM", role: "Client-side navigation across views" },
        ],
      },
      {
        category: "State, validation & mapping",
        items: [
          { name: "TanStack React Query", role: "Remote data fetching and cache coordination" },
          { name: "React Hook Form & Zod", role: "Structured form handling and schema validation" },
          { name: "Mapbox GL", role: "Client mapping dependency listed in package.json" },
        ],
      },
      {
        category: "Backend & payments",
        items: [
          { name: "Supabase", role: "Hosted backend-as-a-service via @supabase/supabase-js" },
          { name: "Stripe Payment Links", role: "Hosted checkout link documented in README.md" },
        ],
      },
    ],
    decisions: [
      {
        challenge: "Handling payment flows in a static SPA carries significant security and compliance complexity.",
        decision: "Document a hosted Stripe Payment Link (VITE_STRIPE_PAYMENT_LINK_URL).",
        rationale:
          "Delegates payment capture to Stripe's hosted surface instead of introducing custom card-handling code in the browser.",
      },
      {
        challenge: "Earlier portfolio copy diverged from the public repository manifest.",
        decision: "Align this case study strictly with package.json and README.md in Chiraag17/Rentflix.",
        rationale:
          "Keeps public claims verifiable—documenting Vite, React, Mapbox GL, Supabase, and Stripe Payment Links rather than asserting unverified Next.js or Google Maps source code.",
      },
    ],
  },
  {
    slug: "auv-network-security",
    number: "03",
    name: "AUV Network Security",
    shortName: "AUV Network Security",
    category: "MACHINE LEARNING / SECURITY",
    themeClass: "project-3",
    summary:
      "A machine learning exploration of cyberattack and anomaly detection for Autonomous Underwater Vehicle (AUV) communications using a layered defense model with Python, autoencoders, and Isolation Forest.",
    seoDescription:
      "Case study for AUV Network Security: layered underwater communication defense exploring Python, autoencoders, and Isolation Forest for anomaly detection.",
    artworkAlt:
      "Concentric sonar wave arcs intersecting a mesh of connected network nodes representing underwater communication security",
    homepageStack: ["Python", "Autoencoders", "Isolation Forest", "Security datasets"],
    metadata: [
      { label: "Domain", value: "Cybersecurity & ML anomaly detection" },
      { label: "Core methods", value: "Autoencoders · Isolation Forest" },
      { label: "Language", value: "Python" },
      { label: "Source material", value: "Concept & stack documented; repo not public" },
    ],
    contextNote:
      "Scope note: source code, dataset identifiers, cryptographic algorithm specifications, and quantitative evaluation metrics are not yet present in this workspace or on the public GitHub profile. This case study describes only the documented problem framing and verified ML approach without fabricating results.",
    overview: [
      "AUV Network Security investigates how layered cybersecurity controls and unsupervised machine learning can monitor Autonomous Underwater Vehicle communications for cyberattacks and anomalous traffic. The study centers on Python-based anomaly detection using autoencoders alongside Isolation Forest evaluated on established security datasets.",
    ],
    problem:
      "Underwater communication links between AUVs and surface or relay nodes operate under constrained bandwidth, latency, and intermittent connectivity. Because labeled records of novel underwater attacks are scarce and nodes may be exposed to spoofing or abnormal traffic patterns, relying on static signatures alone leaves blind spots.",
    solution:
      "Frame defense in layers: protect traffic confidentiality and integrity at the communication layer, observe ongoing node and traffic behavior over time, and score deviations with complementary unsupervised detectors—reconstruction-error autoencoders and partition-based Isolation Forest—using established security datasets.",
    diagram: {
      title: "Layered Underwater Security & Anomaly Detection Model",
      caption:
        "Conceptual layered view reflecting the documented project direction (encryption, behavioral monitoring, and Python ML anomaly detection). Specific cipher suites, protocols, and benchmark scores are omitted until source artifacts are added.",
      layout: "layered",
      nodes: [
        {
          id: "comms",
          step: "01",
          label: "Cryptographic Protection Layer",
          shortLabel: "Encryption",
          layer: "Layer 1 · Link Protection",
          summary:
            "Establishes protected message exchange across underwater communication links before packets are processed by downstream services. Exact cipher and key-exchange choices are awaiting project documentation.",
          inputs: "Telemetry, command, and inter-node AUV messages",
          outputs: "Protected traffic envelopes for transit",
          technologies: ["Encryption layer (algorithm not yet documented)"],
          note: "No specific cipher name or key length is asserted until verified from implementation files.",
        },
        {
          id: "behavior",
          step: "02",
          label: "Behavioral Monitoring Layer",
          shortLabel: "Monitoring",
          layer: "Layer 2 · Traffic Observation",
          summary:
            "Tracks communication and traffic patterns across network records to surface feature distributions suitable for downstream anomaly modeling rather than relying strictly on known attack signatures.",
          inputs: "Network flow records and established security datasets",
          outputs: "Structured feature vectors for unsupervised detection",
          technologies: ["Python", "Security datasets"],
        },
        {
          id: "autoencoder",
          step: "03",
          label: "Autoencoder Reconstruction Detector",
          shortLabel: "Autoencoders",
          layer: "Layer 3A · Deep Anomaly Detection",
          summary:
            "Learns compact latent representations of baseline traffic and uses reconstruction error to flag inputs whose patterns diverge substantially from normal behavior.",
          inputs: "Normalized traffic feature vectors",
          outputs: "Reconstruction error scores indicating potential anomalies",
          technologies: ["Python", "Autoencoders"],
        },
        {
          id: "isolation-forest",
          step: "04",
          label: "Isolation Forest Outlier Detector",
          shortLabel: "Isolation Forest",
          layer: "Layer 3B · Tree-Based Detection",
          summary:
            "Complements neural reconstruction modeling by isolating unusual records through randomized feature splits—anomalies generally require shorter average path lengths to separate from dense normal clusters.",
          inputs: "Traffic feature vectors",
          outputs: "Unsupervised anomaly scores / outlier labels",
          technologies: ["Python", "Isolation Forest"],
        },
      ],
    },
    features: [
      {
        title: "Defense-in-depth framing",
        description:
          "Separates message protection, ongoing behavioral observation, and ML-based anomaly detection so detection acts as a secondary safeguard when traffic deviates from normal patterns.",
      },
      {
        title: "Complementary unsupervised detectors",
        description:
          "Pairs representation-based autoencoders with partition-based Isolation Forest to examine anomalies from two distinct modeling assumptions without requiring every attack class to be labeled upfront.",
      },
      {
        title: "Dataset-grounded evaluation plan",
        description:
          "Uses established industry security datasets as a reproducible baseline for testing detection pipelines in Python before claiming domain-specific underwater results.",
      },
    ],
    implementation: [
      {
        title: "Two-perspective anomaly modeling",
        detail:
          "Autoencoders focus on non-linear feature correlations via reconstruction error, whereas Isolation Forest focuses on geometric isolation in feature space via random partitioning. Exploring both avoids depending on a single inductive bias.",
      },
      {
        title: "Evidence discipline",
        detail:
          "Because trained notebooks, dataset versions, preprocessing code, and evaluation splits are not yet published in this workspace, this page records the documented modeling architecture without asserting accuracy, precision, recall, F1, or latency numbers.",
      },
    ],
    stackGroups: [
      {
        category: "Modeling & analysis",
        items: [
          { name: "Python", role: "Data preparation, modeling, and experiment scripting" },
          { name: "Autoencoders", role: "Reconstruction-based unsupervised anomaly detection" },
          { name: "Isolation Forest", role: "Tree-based unsupervised outlier detection" },
        ],
      },
      {
        category: "Evaluation context",
        items: [
          { name: "Established security datasets", role: "Baseline source data for cyberattack and anomaly experiments" },
        ],
      },
    ],
    decisions: [
      {
        challenge: "Novel or altered attack traffic is often absent from labeled training sets.",
        decision: "Prioritize unsupervised anomaly detection (autoencoders and Isolation Forest).",
        rationale:
          "Models baseline normal behavior rather than memorizing only predefined signatures, making them suited to exploratory threat detection.",
      },
      {
        challenge: "Single anomaly detectors can miss outliers with different geometric or correlational signatures.",
        decision: "Explore two distinct model families alongside layered communication controls.",
        rationale:
          "Combines neural reconstruction sensitivity with tree-based isolation while keeping communication protection independent of ML scoring.",
      },
      {
        challenge: "Public evaluation numbers and exact implementation files are not yet supplied.",
        decision: "Withhold quantitative metrics, specific dataset names, and cipher claims.",
        rationale:
          "Prevents unverified research claims; metrics and code links can be added cleanly once source notebooks or reports are shared.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: projects[(index - 1 + projects.length) % projects.length] ?? null,
    next: projects[(index + 1) % projects.length] ?? null,
  };
}

export type ExpertiseItem = {
  name: string;
  projects?: { slug: ProjectSlug; label: string }[];
};

export type ExpertiseGroup = {
  number: string;
  title: string;
  application: string;
  items: ExpertiseItem[];
};

export const expertise: ExpertiseGroup[] = [
  {
    number: "01",
    title: "Intelligent systems",
    application: "Multi-step LLM workflows, grounded research pipelines, and unsupervised anomaly modeling.",
    items: [
      { name: "LangGraph", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Google Gemini", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Tavily Search", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Autoencoders", projects: [{ slug: "auv-network-security", label: "AUV Security" }] },
      { name: "Isolation Forest", projects: [{ slug: "auv-network-security", label: "AUV Security" }] },
    ],
  },
  {
    number: "02",
    title: "Product engineering",
    application: "Typed web applications, REST API integration, and modular service architecture.",
    items: [
      {
        name: "TypeScript",
        projects: [
          { slug: "blogflow-ai", label: "BlogFlow AI" },
          { slug: "rentflix", label: "RENTFLIX" },
        ],
      },
      { name: "Next.js", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      {
        name: "React",
        projects: [
          { slug: "blogflow-ai", label: "BlogFlow AI" },
          { slug: "rentflix", label: "RENTFLIX" },
        ],
      },
      { name: "Vite", projects: [{ slug: "rentflix", label: "RENTFLIX" }] },
      { name: "WordPress REST API", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
    ],
  },
  {
    number: "03",
    title: "Data & platforms",
    application: "Relational schemas, durable state checkpoints, validation, and managed backends.",
    items: [
      { name: "PostgreSQL", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Prisma", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Supabase", projects: [{ slug: "rentflix", label: "RENTFLIX" }] },
      { name: "Python", projects: [{ slug: "auv-network-security", label: "AUV Security" }] },
      {
        name: "Zod",
        projects: [
          { slug: "blogflow-ai", label: "BlogFlow AI" },
          { slug: "rentflix", label: "RENTFLIX" },
        ],
      },
    ],
  },
  {
    number: "04",
    title: "Interface & spatial",
    application: "Accessible component systems, responsive editorial layout, and map-driven UX.",
    items: [
      {
        name: "Tailwind CSS",
        projects: [
          { slug: "blogflow-ai", label: "BlogFlow AI" },
          { slug: "rentflix", label: "RENTFLIX" },
        ],
      },
      { name: "Mapbox GL", projects: [{ slug: "rentflix", label: "RENTFLIX" }] },
      { name: "NextAuth", projects: [{ slug: "blogflow-ai", label: "BlogFlow AI" }] },
      { name: "Responsive UI" },
      { name: "Accessibility" },
    ],
  },
];

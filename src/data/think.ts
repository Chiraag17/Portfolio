// ============================================================================
// THINK Data — Verified Engineering Reasoning, Trade-offs & System Lenses
// ============================================================================

import type { ThinkLens, ThinkLensId } from '@/types/think';

/**
 * Five analytical lenses inside 04 / THINK — Systems & Architecture.
 *
 * Truthfulness rules:
 * - Only facts grounded in BlogFlow AI, Rentflix, and AUV Cyberattack Detection
 *   are marked `IMPLEMENTED`.
 * - Architectural rationale not backed by inspected decision logs is marked
 *   `ENGINEERING CONSIDERATION` or `DESIGN PRINCIPLE`.
 * - Post-v1 architectural capabilities are marked `ENGINEERING DIRECTION`.
 * - Zero invented benchmarks, coverage numbers, latency figures, or traffic claims.
 */
export const THINK_LENSES: ThinkLens[] = [
  {
    id: 'decompose',
    number: '01',
    title: 'Decompose',
    question: 'How do I turn a vague problem into an engineering system?',
    shortCue: 'Problem → Boundaries',
    summary:
      'Before choosing a framework or writing code, I isolate what the system must accomplish, who interacts with it, what moves through it, what constraints govern it, and where each responsibility lives.',
    statusLabel: 'DESIGN PRINCIPLE',
    principle:
      'Clarity on boundaries comes before tooling. Separating workflow state, external APIs, and persistence prevents downstream coupling.',
    diagram: {
      caption: 'Problem decomposition sequence prior to implementation',
      steps: [
        { id: 'problem', label: 'Problem', sublabel: 'Core friction to resolve' },
        { id: 'requirements', label: 'Requirements', sublabel: 'Required capabilities' },
        { id: 'constraints', label: 'Constraints', sublabel: 'Trust, data, integration limits' },
        { id: 'boundaries', label: 'System Boundaries', sublabel: 'State, UI, external services' },
        { id: 'components', label: 'Components', sublabel: 'Focused modules with clear roles' },
      ],
    },
    considerations: [
      'What the system must accomplish end-to-end without silent failure modes',
      'Who interacts with it — operators, tenants, landlords, or security analysts',
      'What information moves across boundaries (sources, listings, traffic features)',
      'What constraints exist — human review requirements, real-time updates, model evaluation',
      'Where responsibility should live — client UI, server runtime, stateful graph, or relational database',
    ],
  },
  {
    id: 'architect',
    number: '02',
    title: 'Architect',
    question: 'How do I turn requirements into a system?',
    shortCue: 'Input → State → Output',
    summary:
      'Once boundaries are defined, requirements map onto five structural layers: input capture, processing logic, durable or workflow state, external integrations, and verified output.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Keep orchestration, state, and external adapters explicit so each layer performs one clear architectural role.',
    diagram: {
      caption: 'Five-layer architectural flow across systems',
      steps: [
        { id: 'input', label: 'Input', sublabel: 'Domain context or request' },
        { id: 'processing', label: 'Processing', sublabel: 'Analysis, logic, or inference' },
        { id: 'state', label: 'State', sublabel: 'Workflow & persistent data' },
        { id: 'integration', label: 'Integration', sublabel: 'External APIs or datasets' },
        { id: 'output', label: 'Output', sublabel: 'Verified actionable result' },
      ],
    },
    architectureExamples: [
      {
        id: 'blogflow-ai',
        projectTitle: 'BlogFlow AI',
        truthLabel: 'IMPLEMENTED',
        layers: {
          input: 'Website / brand information',
          processing: 'Research + generation + quality / SEO / factuality evaluation',
          state: 'LangGraph workflow state persisted with PostgreSQL + Prisma',
          integration: 'Tavily API + Gemini API + WordPress REST API',
          output: 'Human-approved published or scheduled WordPress content',
        },
      },
      {
        id: 'rentflix',
        projectTitle: 'Rentflix',
        truthLabel: 'IMPLEMENTED',
        layers: {
          input: 'Property search criteria, location queries, and account role requests',
          processing: 'Next.js server-side components + Node.js API handlers',
          state: 'PostgreSQL / Supabase SQL schema with real-time listing updates',
          integration: 'Google Maps API + Stripe / Razorpay payment workflows',
          output: 'Role-based rental dashboards and synchronized listing views',
        },
      },
      {
        id: 'auv-cyberattack-detection',
        projectTitle: 'AUV Cyberattack Detection',
        truthLabel: 'IMPLEMENTED',
        layers: {
          input: 'Network traffic records from benchmark AUV / ICS / IoT datasets',
          processing: 'Pandas / NumPy preprocessing + feature representation',
          state: 'Autoencoder and Isolation Forest model representations',
          integration: 'SWaT, UNSW-NB15, and ToN-IoT datasets via Scikit-learn pipeline',
          output: 'Anomaly detections evaluated by precision, recall, F1-score, and confusion matrix',
        },
      },
    ],
  },
  {
    id: 'decide',
    number: '03',
    title: 'Decide',
    question: 'Which technology is appropriate for these constraints?',
    shortCue: 'Constraint → Choice',
    summary:
      'Engineering decisions are rarely "which technology is best?" They evaluate which mechanism satisfies workflow, consistency, and evaluation constraints while accepting explicit trade-offs.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Every architectural selection trades simplicity in one dimension for control, consistency, or safety in another.',
    diagram: {
      caption: 'Constraint-driven engineering trade-off model',
      steps: [
        { id: 'constraint', label: 'Constraint', sublabel: 'Real system requirement' },
        { id: 'options', label: 'Options', sublabel: 'Viable structural approaches' },
        { id: 'tradeoff', label: 'Trade-off', sublabel: 'Complexity vs. control' },
        { id: 'decision', label: 'Decision', sublabel: 'Appropriate fit chosen' },
        { id: 'consequence', label: 'Consequence', sublabel: 'Operational result' },
      ],
    },
    decisions: [
      {
        id: 'langgraph-vs-linear',
        title: 'LangGraph vs. Linear Orchestration',
        truthLabel: 'IMPLEMENTED',
        projectId: 'blogflow-ai',
        projectLabel: 'BlogFlow AI',
        constraintContext:
          'BlogFlow requires conditional quality evaluation, iterative revision loops, persistent workflow state, and pausing cleanly for human approval before resuming to publish.',
        options: [
          {
            label: 'Simple Linear Function Pipeline',
            summary: 'Lower setup complexity; suited to fixed step-1 → step-N scripts without conditional branching.',
          },
          {
            label: 'LangGraph Stateful Orchestration',
            summary: 'Models explicit state transitions, conditional loops, and pause/resume checkpoints.',
            selected: true,
          },
        ],
        decisionStatement:
          'LangGraph provides a stateful graph-based orchestration model suited to cyclic quality evaluation and human-in-the-loop pause/resume control.',
        tradeoff:
          'Introduces greater architectural complexity than a simple sequential function pipeline.',
        consequence:
          'Revision loops and human approval states live as explicit, inspectable graph boundaries rather than ad-hoc nested conditionals.',
      },
      {
        id: 'postgresql-vs-document',
        title: 'PostgreSQL Relational Modeling vs. Document-Oriented Storage',
        truthLabel: 'ENGINEERING CONSIDERATION',
        projectLabel: 'BlogFlow AI & Rentflix',
        constraintContext:
          'Both BlogFlow AI (PostgreSQL + Prisma) and Rentflix (Supabase / PostgreSQL) manage structured records, multi-entity relationships, and role/workflow state consistency.',
        options: [
          {
            label: 'Document-Oriented Storage',
            summary: 'Flexible schema-less iteration for loosely structured records, with less built-in relational enforcement.',
          },
          {
            label: 'Relational PostgreSQL (Prisma / Supabase)',
            summary: 'Enforces explicit SQL schema design, relational integrity, structured queries, and operational predictability.',
            selected: true,
          },
        ],
        decisionStatement:
          'Relational storage fits structured user roles, persistent workflow records, and multi-entity listing queries cleanly.',
        tradeoff:
          'Requires upfront SQL / Prisma schema design and explicit schema migrations rather than arbitrary JSON writes.',
        consequence:
          'Maintains consistent relationships and reliable queries across workflow stages and role-based application views.',
      },
      {
        id: 'dual-anomaly-models',
        title: 'Dual Unsupervised Models vs. Single-Model Evaluation',
        truthLabel: 'IMPLEMENTED',
        projectId: 'auv-cyberattack-detection',
        projectLabel: 'AUV Cyberattack Detection',
        constraintContext:
          'Evaluating intrusion detection on AUV network traffic across diverse datasets (SWaT, UNSW-NB15, ToN-IoT) demands comparing complementary anomaly assumptions.',
        options: [
          {
            label: 'Single Anomaly Detector',
            summary: 'Simpler experiment scope, but risks overfitting assumptions to one detection mechanism.',
          },
          {
            label: 'Autoencoder + Isolation Forest Evaluation',
            summary: 'Compares two distinct anomaly-based models under shared preprocessing and metrics.',
            selected: true,
          },
        ],
        decisionStatement:
          'Implementing both Autoencoder and Isolation Forest inside a consistent preprocessing and Scikit-learn evaluation pipeline.',
        tradeoff:
          'Requires aligned feature preparation and standardized evaluation harnesses across both model types.',
        consequence:
          'Enables direct comparison via precision, recall, F1-score, and confusion matrix across SWaT, UNSW-NB15, and ToN-IoT.',
      },
    ],
  },
  {
    id: 'validate',
    number: '04',
    title: 'Validate',
    question: 'How do I know the system actually works?',
    shortCue: 'Build → Measure → Iterate',
    summary:
      'Systems are validated through observable behavior rather than assumption—closing feedback loops from outputs back to requirements, criteria, or datasets.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Validation belongs inside the workflow itself—whether via automated content audits, dataset confusion matrices, or end-to-end API checks.',
    diagram: {
      caption: 'Closed-loop system validation & failure refinement cycle',
      isLoop: true,
      steps: [
        { id: 'build', label: 'Build', sublabel: 'Assemble system boundary' },
        { id: 'test', label: 'Test', sublabel: 'Execute against real inputs' },
        { id: 'observe', label: 'Observe', sublabel: 'Inspect state & outputs' },
        { id: 'measure', label: 'Measure', sublabel: 'Score or metric evaluation' },
        { id: 'identify', label: 'Identify Failure', sublabel: 'Isolate threshold or logic gap' },
        { id: 'improve', label: 'Improve', sublabel: 'Revise model, prompt, or code' },
        { id: 'repeat', label: 'Repeat', sublabel: 'Re-verify until gate passes' },
      ],
    },
    validationExamples: [
      {
        id: 'blogflow-ai',
        projectTitle: 'BlogFlow AI',
        truthLabel: 'IMPLEMENTED',
        steps: [
          'Generation',
          'Quality / SEO / Factuality Evaluation',
          'Revision',
          'Evaluation Again',
        ],
        note: 'Automated threshold gating catches weak drafts before human approval.',
      },
      {
        id: 'auv-cyberattack-detection',
        projectTitle: 'AUV Cyberattack Detection',
        truthLabel: 'IMPLEMENTED',
        steps: [
          'Model (Autoencoder / Isolation Forest)',
          'Test Dataset (SWaT / UNSW-NB15 / ToN-IoT)',
          'Predictions',
          'Precision / Recall / F1 / Confusion Matrix',
          'Evaluation',
        ],
        note: 'Model performance is inspected quantitatively per metric without relying on accuracy alone.',
      },
      {
        id: 'rentflix',
        projectTitle: 'Rentflix',
        truthLabel: 'IMPLEMENTED',
        steps: [
          'Application UI',
          'Server-Side API',
          'PostgreSQL / Supabase',
          'Maps & Payment Integration',
          'User-Facing Result',
        ],
        note: 'Validates end-to-end role state, real-time listing sync, and transaction paths.',
      },
    ],
  },
  {
    id: 'evolve',
    number: '05',
    title: 'Evolve',
    question: 'What happens after version one?',
    shortCue: 'Implemented vs. Direction',
    summary:
      'Long-lived software distinguishes foundations already in place from architectural investments designed to grow cleanly as scale and operational demands expand.',
    statusLabel: 'ENGINEERING DIRECTION',
    principle:
      'Design clear internal seams today so new models, integrations, or operational safeguards plug in tomorrow without rewriting core logic.',
    diagram: {
      caption: 'Architectural evolution path from version one boundaries',
      steps: [
        { id: 'v1', label: 'Modular v1', sublabel: 'Clean boundaries & state' },
        { id: 'adapters', label: 'Replaceable Adapters', sublabel: 'Swappable APIs & models' },
        { id: 'observability', label: 'Observability', sublabel: 'Traces, logs, diagnostics' },
        { id: 'scale', label: 'Maintainability & Scale', sublabel: 'Sustained post-v1 growth' },
      ],
    },
    evolutionItems: [
      {
        id: 'modular-boundaries',
        concept: 'Modular Architecture & Clear Boundaries',
        truthLabel: 'IMPLEMENTED',
        detail:
          'Orchestration, database persistence, external APIs, and UI layers stay separated across BlogFlow AI, Rentflix, and The Observatory.',
        groundedIn: 'BlogFlow AI · Rentflix · The Observatory',
      },
      {
        id: 'replaceable-integrations',
        concept: 'Replaceable Integrations',
        truthLabel: 'IMPLEMENTED',
        detail:
          'External providers (Tavily, Gemini, WordPress REST API, Google Maps, Stripe/Razorpay) sit behind discrete integration boundaries rather than UI components.',
        groundedIn: 'BlogFlow AI · Rentflix',
      },
      {
        id: 'persistent-state',
        concept: 'Persistent State & Checkpoints',
        truthLabel: 'IMPLEMENTED',
        detail:
          'PostgreSQL with Prisma / Supabase anchors workflow state and schema relationships durably across sessions and approval gates.',
        groundedIn: 'BlogFlow AI · Rentflix',
      },
      {
        id: 'observability-direction',
        concept: 'Structured Telemetry & Trace Observability',
        truthLabel: 'ENGINEERING DIRECTION',
        detail:
          'Expanding workflow-level execution tracing, evaluation drift monitoring, and integration health diagnostics beyond initial system validation.',
      },
      {
        id: 'scalability-maintainability',
        concept: 'Queue-Backed Concurrency & Extended Maintainability',
        truthLabel: 'ENGINEERING DIRECTION',
        detail:
          'Decoupling long-running AI pipelines into background workers and expanding automated integration suites as multi-user workload grows.',
      },
    ],
  },
];

export function getThinkLensById(
  id: ThinkLensId | string | null | undefined
): ThinkLens | undefined {
  if (!id) return undefined;
  return THINK_LENSES.find((lens) => lens.id === id);
}

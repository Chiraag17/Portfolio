// ============================================================================
// Project Data — The Observatory (Verified Systems Built by Chiraag Mutupuri)
// ============================================================================

import type { Project, ProjectId } from '@/types/project';

/**
 * Architectural project records for 03 / BUILD.
 *
 * Hierarchy:
 *   PRIMARY   -> BlogFlow AI (Flagship Engineering Project)
 *   SECONDARY -> Rentflix (Full-Stack Rental Finder Platform)
 *   SECONDARY -> Cyberattack Detection & Anomaly Identification for AUV Networks
 *
 * Strictly grounded: no invented metrics, no fabricated links, no fictional systems.
 */
export const PROJECTS: Project[] = [
  {
    id: 'blogflow-ai',
    title: 'BlogFlow AI',
    shortTitle: 'BlogFlow AI',
    stationIndex: '01',
    tier: 'primary',
    category: 'AI Content Automation Platform',
    hierarchyNote: 'Flagship Engineering Project',
    tagline: 'AI-Powered Content Creation & Automation Platform',
    shortDescription:
      'Stateful multi-stage content workflow from brand analysis and Tavily web research through quality evaluation, iterative revision, human approval, and WordPress publishing.',
    description:
      'An AI-powered content creation and automation platform built to automate repetitive content production workflows while preserving a strict quality evaluation loop and human-in-the-loop approval before WordPress publishing or scheduling.',
    zone: 'build',
    technologies: [
      { name: 'Next.js', role: 'Full-stack web application' },
      { name: 'TypeScript', role: 'End-to-end static typing' },
      { name: 'Node.js', role: 'Backend runtime and workflow execution' },
      { name: 'PostgreSQL', role: 'Relational persistence layer' },
      { name: 'Prisma', role: 'Database ORM and schema management' },
      { name: 'LangGraph', role: 'Stateful orchestration and workflow control' },
      { name: 'Gemini API', role: 'Content generation and evaluation tasks' },
      { name: 'Tavily API', role: 'Live web research and source gathering' },
      { name: 'WordPress REST API', role: 'WordPress publishing and scheduling' },
    ],
    problem: {
      summary:
        'Content teams repeatedly move through fragmented manual stages—researching topics, gathering sources, drafting, optimizing, verifying factuality, revising, and publishing. BlogFlow automates this end-to-end pipeline while keeping a human approval boundary before anything goes live.',
      manualWorkflow: [
        'Research topics',
        'Gather sources',
        'Write',
        'Optimize',
        'Verify',
        'Revise',
        'Publish',
      ],
    },
    system: {
      summary:
        'A linear-plus-cyclic workflow graph moving from brand understanding into live research, structured drafting, automated auditing, human sign-off, and CMS delivery.',
      nodes: [
        {
          id: 'brand',
          label: 'Website / Brand',
          detail: 'Website and brand context analysis',
        },
        {
          id: 'topic',
          label: 'Topic Discovery',
          detail: 'Identifying candidate topics aligned to the brand',
        },
        {
          id: 'research',
          label: 'Web Research',
          detail: 'Web research conducted through the Tavily API',
        },
        {
          id: 'generation',
          label: 'Content Generation',
          detail: 'Drafting article content via Gemini',
        },
        {
          id: 'evaluation',
          label: 'Quality Evaluation',
          detail: 'Quality, SEO, and factuality evaluation',
        },
        {
          id: 'revision',
          label: 'Iterative Revision',
          detail: 'Targeted revision cycles when quality checks flag gaps',
        },
        {
          id: 'approval',
          label: 'Human Approval',
          detail: 'Human-in-the-loop review pause prior to release',
        },
        {
          id: 'wordpress',
          label: 'WordPress',
          detail: 'WordPress publishing and scheduling via REST API',
        },
      ],
    },
    architecture: {
      summary:
        'Each layer separates stateful workflow orchestration, external research, model inference, relational persistence, and CMS publishing.',
      components: [
        {
          name: 'LangGraph',
          role: 'Stateful orchestration and workflow control across stages and revision cycles',
        },
        {
          name: 'Tavily API',
          role: 'Web research and source retrieval feeding article generation',
        },
        {
          name: 'Gemini API',
          role: 'Content generation as well as quality, SEO, and factuality evaluation tasks',
        },
        {
          name: 'PostgreSQL + Prisma',
          role: 'Persistent application data, workflow state, and content records',
        },
        {
          name: 'Next.js + TypeScript + Node.js',
          role: 'Application interface, server execution, and API orchestration',
        },
        {
          name: 'WordPress REST API',
          role: 'Publishing and scheduling approved articles directly to WordPress',
        },
      ],
    },
    qualityLoop: {
      summary:
        'Rather than treating generation as a single-shot prompt, BlogFlow enforces an explicit audit, scoring, and threshold-gated revision cycle before reaching human approval.',
      contrastStatement: 'Designed as a controlled workflow—not "send prompt -> get blog".',
      nodes: [
        {
          id: 'generate',
          label: 'Generate',
          kind: 'process',
          detail: 'Initial draft synthesized from brand analysis and Tavily research',
        },
        {
          id: 'audit',
          label: 'Audit',
          kind: 'process',
          detail: 'Evaluates quality, SEO, and factuality criteria',
        },
        {
          id: 'score',
          label: 'Score',
          kind: 'process',
          detail: 'Assigns structured evaluation scores against quality criteria',
        },
        {
          id: 'threshold',
          label: 'Below Threshold?',
          kind: 'decision',
          detail: 'Routes low-scoring drafts back into targeted revision',
        },
        {
          id: 'revise',
          label: 'Revise',
          kind: 'revision',
          branchLabel: 'YES',
          detail: 'Rewrites weak sections based on evaluation feedback',
        },
        {
          id: 'audit-again',
          label: 'Audit Again',
          kind: 'revision',
          detail: 'Re-evaluates revised output against the threshold',
        },
        {
          id: 'approval-gate',
          label: 'Approval',
          kind: 'gate',
          branchLabel: 'PASS',
          detail: 'Pauses workflow for human-in-the-loop review',
        },
        {
          id: 'publish',
          label: 'Publish',
          kind: 'terminal',
          detail: 'Commits approved content via WordPress REST API',
        },
      ],
    },
    humanApproval: {
      summary:
        'Automation stops short of autonomous publishing. The workflow pauses cleanly at the human approval checkpoint so an operator validates output before release.',
      pauseNote: 'Execution pauses cleanly prior to WordPress dispatch.',
      checkpoints: [
        {
          label: 'Pipeline Pause State',
          detail: 'LangGraph transitions halt at the approval boundary with persistent PostgreSQL state.',
        },
        {
          label: 'Editorial Review Boundary',
          detail: 'Ensures BlogFlow operates as a controlled automation workflow rather than blindly publishing generated content.',
        },
        {
          label: 'Controlled Release',
          detail: 'Once approved, the WordPress REST API executes publishing or scheduled release.',
        },
      ],
    },
    workflow: [
      'Website / Brand Analysis',
      'Topic Discovery',
      'Web Research (Tavily)',
      'Article Generation',
      'Quality / SEO / Factuality Evaluation',
      'Iterative Revision',
      'Human Approval',
      'WordPress Publishing / Scheduling',
    ],
    technicalDecisions: [
      {
        title: 'Stateful Orchestration over Single-Shot Prompts',
        rationale:
          'LangGraph manages explicit transitions, quality evaluation loops, and pause states for human approval.',
      },
      {
        title: 'Grounded External Research',
        rationale:
          'Tavily supplies web research context prior to generation instead of relying solely on ungrounded model recall.',
      },
      {
        title: 'Persistent Relational State',
        rationale:
          'PostgreSQL with Prisma persists application records across multi-stage workflows and approval checkpoints.',
      },
    ],
    result: {
      summary:
        'An automated content workflow from research through generation, quality evaluation, human approval, and WordPress publishing.',
    },
    links: [],
  },
  {
    id: 'rentflix',
    title: 'Rentflix',
    shortTitle: 'Rentflix',
    stationIndex: '02',
    tier: 'secondary',
    category: 'Full-Stack Platform',
    tagline: 'Full-Stack Rental Finder Platform',
    shortDescription:
      'Rental property discovery platform integrating role-based dashboards, Google Maps location search, real-time listing updates, and payment workflows.',
    description:
      'A full-stack rental finder platform built with Next.js, TypeScript, Supabase/PostgreSQL, Node.js, Google Maps API, and Stripe/Razorpay to unify property search, account roles, real-time listing updates, and payment workflows.',
    zone: 'build',
    technologies: [
      { name: 'Next.js', role: 'Application & server-side components' },
      { name: 'TypeScript', role: 'End-to-end type safety' },
      { name: 'Tailwind CSS', role: 'UI styling system' },
      { name: 'Supabase / PostgreSQL', role: 'SQL schema, data layer & real-time updates' },
      { name: 'Node.js', role: 'Backend and API functionality' },
      { name: 'Google Maps API', role: 'Location search' },
      { name: 'Stripe / Razorpay', role: 'Payment integration' },
    ],
    problem: {
      summary:
        'Finding rental properties involves fragmented listings, location discovery, distinct account roles, and payment workflows.',
    },
    architecture: {
      summary:
        'Full-stack architecture pairing Next.js server-side components with Supabase/PostgreSQL persistence, mapping APIs, and payment gateways.',
      components: [
        {
          name: 'Next.js',
          role: 'Application framework with server-side components and role-based dashboards',
        },
        {
          name: 'Node.js',
          role: 'Backend and API integration layer',
        },
        {
          name: 'Supabase / PostgreSQL',
          role: 'SQL schema design, PostgreSQL-backed data layer, and real-time listing updates',
        },
        {
          name: 'Google Maps API',
          role: 'Location search across rental listings',
        },
        {
          name: 'Stripe / Razorpay',
          role: 'Payment integration workflows',
        },
      ],
    },
    engineeringDetails: [
      'Role-based dashboards',
      'SQL schema design',
      'Server-side components',
      'API integrations',
      'Real-time listing updates',
      'Payment integration',
      'Google Maps location search',
    ],
    links: [],
  },
  {
    id: 'auv-cyberattack-detection',
    title: 'Cyberattack Detection & Anomaly Identification for AUV Networks',
    shortTitle: 'AUV Anomaly Detection',
    stationIndex: '03',
    tier: 'secondary',
    category: 'Security Investigation',
    tagline: 'Anomaly-Based Intrusion Detection for Autonomous Underwater Vehicles',
    shortDescription:
      'Network traffic preprocessing and anomaly-based intrusion detection evaluating Autoencoder and Isolation Forest models across SWaT, UNSW-NB15, and ToN-IoT.',
    description:
      'An anomaly-based intrusion detection investigation for autonomous underwater vehicle (AUV) networks, covering traffic preprocessing, feature representation, Autoencoder and Isolation Forest models, and structured evaluation across SWaT, UNSW-NB15, and ToN-IoT.',
    zone: 'build',
    technologies: [
      { name: 'Python', role: 'Core analysis and modeling language' },
      { name: 'Scikit-learn', role: 'Preprocessing, Isolation Forest, and evaluation metrics' },
      { name: 'Autoencoders', role: 'Anomaly detection model' },
      { name: 'Isolation Forest', role: 'Anomaly detection model' },
      { name: 'Pandas', role: 'Dataset preprocessing and tabular traffic analysis' },
      { name: 'NumPy', role: 'Numerical feature processing' },
      { name: 'Matplotlib', role: 'Evaluation and result visualization' },
    ],
    securityInvestigation: {
      pipeline: [
        'Network Traffic',
        'Preprocessing',
        'Feature Representation',
        'Anomaly Detection',
        'Model Evaluation',
      ],
      models: [
        {
          name: 'Autoencoder',
          classification: 'Anomaly-based intrusion detection model',
        },
        {
          name: 'Isolation Forest',
          classification: 'Anomaly-based intrusion detection model',
        },
      ],
      evaluationMetrics: ['Precision', 'Recall', 'F1-Score', 'Confusion Matrix'],
      datasets: ['SWaT', 'UNSW-NB15', 'ToN-IoT'],
      observatoryNote:
        'Security investigation craft anchored here connects directly with 05 / SECURE — Perimeter Bastion.',
    },
    links: [],
  },
];

export function getProjectById(id: ProjectId | string | null | undefined): Project | undefined {
  if (!id) return undefined;
  return PROJECTS.find((p) => p.id === id);
}

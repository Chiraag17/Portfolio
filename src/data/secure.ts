// ============================================================================
// SECURE Data — Verified Security Engineering, Boundaries & Resilience Lenses
// ============================================================================

import type { SecureLens, SecureLensId } from '@/types/secure';

/**
 * Five defensive engineering lenses for 05 / SECURE — Resilience & Depth.
 *
 * Truthfulness rules:
 * - Only facts grounded in AUV Cyberattack Detection, BlogFlow AI, Rentflix,
 *   and The Observatory are marked `IMPLEMENTED`.
 * - Defensive architecture practices not audited across all production code
 *   are explicitly marked `DESIGN PRINCIPLE` or `ENGINEERING DIRECTION`.
 * - Zero invented benchmark scores, CVEs, incidents, or deployment claims.
 */
export const SECURE_LENSES: SecureLens[] = [
  {
    id: 'threat',
    number: '01',
    title: 'Threat',
    question: 'What can go wrong?',
    shortCue: 'Surface → Failure Signal',
    perimeterState: 'SURFACE EXPOSURE',
    summary:
      'Security engineering starts by mapping how normal behavior diverges into anomalous traffic, exposed trust boundaries, and observable failure conditions before writing defensive controls.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Understanding normal operating baselines makes abnormal signals, boundary abuse, and failure modes observable.',
    diagram: {
      caption: 'Threat & failure signal propagation model',
      steps: [
        { id: 'system', label: 'System', sublabel: 'Normal operational baseline' },
        { id: 'surface', label: 'Attack Surface', sublabel: 'Exposed interfaces & paths' },
        { id: 'failure', label: 'Failure Mode', sublabel: 'Abuse or fault condition' },
        { id: 'signal', label: 'Observable Signal', sublabel: 'Traffic or state deviation' },
      ],
    },
    signalStates: [
      {
        id: 'normal-behavior',
        state: 'NORMAL',
        label: 'Normal Behavior',
        detail:
          'Baseline traffic and expected workflow transitions operating within defined schema and protocol constraints.',
        truthLabel: 'IMPLEMENTED',
      },
      {
        id: 'anomalous-behavior',
        state: 'ANOMALY',
        label: 'Anomalous Behavior',
        detail:
          'Statistical or reconstruction deviations in network traffic features captured in AUV cyberattack-detection experiments.',
        truthLabel: 'IMPLEMENTED',
      },
      {
        id: 'exploitable-boundary',
        state: 'DETECTED',
        label: 'Exploitable Boundary',
        detail:
          'Untrusted input, privilege crossing, or third-party adapter assumptions that break when callers act adversarially.',
        truthLabel: 'DESIGN PRINCIPLE',
      },
      {
        id: 'failure-condition',
        state: 'CONTAINED',
        label: 'Failure Condition',
        detail:
          'External service failure, malformed state, or GPU/WebGL context loss where silent propagation must be prevented.',
        truthLabel: 'DESIGN PRINCIPLE',
      },
    ],
    projectConnections: [
      {
        projectId: 'auv-cyberattack-detection',
        projectTitle: 'AUV Cyberattack Detection',
        context:
          'Models network traffic deviations across AUV / cyber-physical and IoT datasets rather than assuming benign traffic.',
        truthLabel: 'IMPLEMENTED',
        highlights: [
          'Network traffic preprocessing and feature representation before classification',
          'Models abnormal traffic signatures across SWaT, UNSW-NB15, and ToN-IoT',
        ],
      },
    ],
  },
  {
    id: 'boundary',
    number: '02',
    title: 'Boundary',
    question: 'Where should trust stop?',
    shortCue: 'Input → Trust Boundary',
    perimeterState: 'TRUST PERIMETER',
    summary:
      'A secure system is not simply one with security features; it is one where responsibilities and trust boundaries are explicit before data reaches core state.',
    statusLabel: 'DESIGN PRINCIPLE',
    principle:
      'Every external caller, generated model output, and third-party integration sits outside the trusted core until validated.',
    diagram: {
      caption: 'Explicit perimeter validation boundary',
      steps: [
        { id: 'input', label: 'Input', sublabel: 'Untrusted payload or signal' },
        { id: 'boundary', label: 'Trust Boundary', sublabel: 'Explicit perimeter stop' },
        { id: 'validation', label: 'Validation', sublabel: 'Schema, role, or audit gate' },
        { id: 'system', label: 'Controlled System', sublabel: 'Protected core state' },
      ],
    },
    boundaries: [
      {
        id: 'human-gate',
        plane: 'AI Automation → Publishing Gate',
        controlFocus:
          'LangGraph workflow pauses at a human approval checkpoint before invoking WordPress REST API publishing.',
        projectRef: 'BlogFlow AI',
        truthLabel: 'IMPLEMENTED',
      },
      {
        id: 'role-boundary',
        plane: 'Client Roles → Persistence Layer',
        controlFocus:
          'Server-side Next.js components, Node.js endpoints, role-based dashboards, and PostgreSQL / Supabase SQL schema separation.',
        projectRef: 'Rentflix',
        truthLabel: 'IMPLEMENTED',
      },
      {
        id: 'external-input',
        plane: 'External Input → Application Logic',
        controlFocus:
          'Strict boundary validation separating caller inputs from internal domain state and SQL queries.',
        truthLabel: 'DESIGN PRINCIPLE',
      },
      {
        id: 'integrations',
        plane: 'Third-Party APIs & Webhooks',
        controlFocus:
          'Isolating Tavily, Gemini, WordPress REST, Google Maps, and Stripe/Razorpay integrations behind server adapters.',
        projectRef: 'BlogFlow AI · Rentflix',
        truthLabel: 'IMPLEMENTED',
      },
      {
        id: 'privileged-ops',
        plane: 'Privileged Actions & Fine-Grained Quotas',
        controlFocus:
          'Deeper policy enforcement, scoped service credentials, and perimeter audit logging for multi-tenant deployments.',
        truthLabel: 'ENGINEERING DIRECTION',
      },
    ],
  },
  {
    id: 'detect',
    number: '03',
    title: 'Detect',
    question: 'How do I know something is wrong?',
    shortCue: 'Model → Evaluate Signals',
    perimeterState: 'ANOMALY TELEMETRY',
    summary:
      'Detection is only useful when it can be evaluated rigorously. In the AUV cyberattack-detection work, complementary unsupervised models are measured across balanced classification metrics rather than guesswork.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Combine preprocessed network features with dual anomaly models and measurable evaluation metrics across benchmark intrusion datasets.',
    diagram: {
      caption: 'AUV anomaly detection & evaluation pipeline',
      steps: [
        { id: 'data', label: 'Data', sublabel: 'SWaT · UNSW-NB15 · ToN-IoT' },
        { id: 'model', label: 'Model', sublabel: 'Autoencoder + Isolation Forest' },
        { id: 'prediction', label: 'Prediction', sublabel: 'Traffic anomaly scoring' },
        { id: 'anomaly', label: 'Anomaly', sublabel: 'Flagged intrusion event' },
        { id: 'evaluation', label: 'Evaluation', sublabel: 'Precision · Recall · F1 · Matrix' },
      ],
    },
    detectionSystem: {
      models: [
        {
          name: 'Autoencoder',
          focus: 'Unsupervised neural anomaly detection trained to surface abnormal network traffic patterns.',
        },
        {
          name: 'Isolation Forest',
          focus: 'Tree-based anomaly isolation identifying outlier traffic records without signature rules.',
        },
      ],
      metrics: [
        {
          id: 'precision',
          name: 'Precision',
          role: 'Measures how many flagged anomalies are genuine intrusions rather than false alarms.',
        },
        {
          id: 'recall',
          name: 'Recall',
          role: 'Measures how effectively actual attack traffic is captured without silent misses.',
        },
        {
          id: 'f1',
          name: 'F1-Score',
          role: 'Balances precision and recall when attack and normal traffic classes are imbalanced.',
        },
        {
          id: 'confusion-matrix',
          name: 'Confusion Matrix',
          role: 'Exposes exact true/false positive and negative distributions across classes.',
        },
      ],
      datasets: [
        { name: 'SWaT', context: 'Secure Water Treatment operational attack & traffic benchmark' },
        { name: 'UNSW-NB15', context: 'Network intrusion detection dataset with modern attack families' },
        { name: 'ToN-IoT', context: 'Telemetry, OS, and IoT/IIoT network intrusion benchmark' },
      ],
      stack: [
        'Python',
        'Scikit-learn',
        'Autoencoders',
        'Isolation Forest',
        'Pandas',
        'NumPy',
        'Matplotlib',
      ],
    },
  },
  {
    id: 'contain',
    number: '04',
    title: 'Contain',
    question: 'What happens after detection?',
    shortCue: 'Isolate → Limit Impact',
    perimeterState: 'CONTAINMENT PROTOCOL',
    summary:
      'Detection without a response strategy is incomplete. Once abnormal behavior or threshold failure surfaces, the architecture must classify impact, isolate the boundary, and preserve consistent state.',
    statusLabel: 'DESIGN PRINCIPLE',
    principle:
      'Stop error propagation at the boundary so one failing stage, anomaly, or integration cannot corrupt downstream state.',
    diagram: {
      caption: 'Defensive containment sequence',
      steps: [
        { id: 'detect', label: 'Detect', sublabel: 'Anomaly or audit failure' },
        { id: 'classify', label: 'Classify', sublabel: 'Assess severity & scope' },
        { id: 'isolate', label: 'Isolate', sublabel: 'Halt unsafe execution path' },
        { id: 'limit', label: 'Limit Impact', sublabel: 'Prevent blast-radius spread' },
        { id: 'preserve', label: 'Preserve State', sublabel: 'Protect persisted data' },
      ],
    },
    resilienceItems: [
      {
        id: 'auv-scope-truth',
        title: 'AUV Detection Scope Boundary',
        detail:
          'The AUV cyberattack-detection system establishes traffic preprocessing, anomaly detection (Autoencoder & Isolation Forest), and evaluation—without claiming autonomous live vessel mitigation hardware.',
        truthLabel: 'IMPLEMENTED',
        groundedIn: 'AUV Cyberattack Detection',
      },
      {
        id: 'blogflow-workflow-stop',
        title: 'Quality Loop & Approval Isolation Gate',
        detail:
          'Quality/SEO/factuality failures are contained in revision loops, and execution halts cleanly before publishing until human approval is granted.',
        truthLabel: 'IMPLEMENTED',
        groundedIn: 'BlogFlow AI',
      },
      {
        id: 'blast-radius',
        title: 'Subsystem Blast-Radius Limiting',
        detail:
          'Decoupling external APIs, database state, and workflow checkpoints ensures localized failures do not cascade silently across unrelated modules.',
        truthLabel: 'DESIGN PRINCIPLE',
      },
      {
        id: 'runtime-quarantine',
        title: 'Queue-Backed Isolation & Automated Circuit Breakers',
        detail:
          'Automated traffic quarantine, adaptive rate throttling, and worker-level isolation pools for production multi-tenant deployment.',
        truthLabel: 'ENGINEERING DIRECTION',
      },
    ],
  },
  {
    id: 'recover',
    number: '05',
    title: 'Recover',
    question: 'How does the system return to a known-good state?',
    shortCue: 'Observe → Verify → Resume',
    perimeterState: 'STABILIZED STATE',
    summary:
      'Resilience extends beyond preventing failure—it defines how a system fails gracefully, preserves valid state, verifies integrity, resumes safely, and learns from what broke.',
    statusLabel: 'ENGINEERING DIRECTION',
    principle:
      'Verify integrity before resuming normal operation, and capture clear failure signals so weaknesses inform subsequent iterations.',
    diagram: {
      caption: 'Failure recovery & operational learning loop',
      isLoop: true,
      steps: [
        { id: 'failure', label: 'Failure', sublabel: 'Context loss or fault' },
        { id: 'observe', label: 'Observe', sublabel: 'Detect degraded state' },
        { id: 'recover', label: 'Recover', sublabel: 'Restore clean baseline' },
        { id: 'verify', label: 'Verify', sublabel: 'Confirm valid behavior' },
        { id: 'resume', label: 'Resume', sublabel: 'Re-enter normal execution' },
        { id: 'learn', label: 'Learn', sublabel: 'Harden boundaries & tests' },
      ],
    },
    resilienceItems: [
      {
        id: 'webgl-context-recovery',
        title: 'Graceful Viewport & Context-Loss Handling',
        detail:
          'The Observatory handles webglcontextlost / webglcontextrestored events explicitly ("Restoring Observatory Viewport") and adapts CPU software WebGL safely.',
        truthLabel: 'IMPLEMENTED',
        groundedIn: 'The Observatory (SceneCanvas)',
      },
      {
        id: 'checkpoint-resume',
        title: 'Persistent Workflow Checkpoints',
        detail:
          'PostgreSQL + Prisma persistence in BlogFlow AI preserves workflow state across pause/resume human-approval boundaries.',
        truthLabel: 'IMPLEMENTED',
        groundedIn: 'BlogFlow AI',
      },
      {
        id: 'verify-before-resume',
        title: 'Verify State Integrity Prior to Resumption',
        detail:
          'Recovery pathways check invariants and valid state rather than blindly replaying potentially unsafe side effects.',
        truthLabel: 'DESIGN PRINCIPLE',
      },
      {
        id: 'observability-recovery',
        title: 'Structured Telemetry, Observability & Automated Recovery',
        detail:
          'Structured trace telemetry, automated health probes, replayable job queues, and operational alerting feedback—not yet deployed as active infrastructure.',
        truthLabel: 'ENGINEERING DIRECTION',
      },
    ],
  },
];

export function getSecureLensById(
  id: SecureLensId | string | null | undefined
): SecureLens | undefined {
  if (!id) return undefined;
  return SECURE_LENSES.find((lens) => lens.id === id);
}

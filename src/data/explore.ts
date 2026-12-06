// ============================================================================
// EXPLORE Data — Curiosity, Hypotheses, Experiments & Open Questions
// ============================================================================

import type { ExploreLens, ExploreLensId } from '@/types/explore';

/**
 * Current primary inquiry signal displayed on the Observatory research deck.
 * Framed strictly as an active engineering question, never fabricated telemetry.
 */
export const CURRENT_RESEARCH_SIGNAL = {
  eyebrow: 'Current Signal',
  topic: 'Stateful AI Systems',
  question: 'How do autonomous workflows remain observable and interruptible?',
  status: 'EXPLORING' as const,
  next: 'Evaluate stronger audit checkpoints + trace inspection patterns.',
};

/**
 * Five cyclical lenses forming the 06 / EXPLORE research chamber:
 *   01 QUESTION -> 02 HYPOTHESIS -> 03 EXPERIMENT -> 04 DISCOVER -> 05 NEXT -> ↺
 *
 * Truthfulness rules:
 * - Only verified project structures are marked `IMPLEMENTED` or `OBSERVED`.
 * - Open questions and untested areas are explicitly marked `EXPLORATION` or `UNRESOLVED`.
 * - Zero fabricated metrics, results, benchmarks, publications, or mastered claims.
 */
export const EXPLORE_LENSES: ExploreLens[] = [
  {
    id: 'question',
    number: '01',
    title: 'Question',
    question: 'What am I trying to understand?',
    shortCue: 'Open Inquiry → Boundaries',
    signalState: 'SIGNAL · OPEN INQUIRY',
    summary:
      'Exploration begins by articulating the specific technical question behind a limitation—before choosing tools or assuming an implementation works at broader scale.',
    statusLabel: 'EXPLORATION',
    principle:
      'The next useful question is often more valuable than the next technology.',
    diagram: {
      caption: 'Framing an architectural unknown into a bounded question',
      steps: [
        { id: 'observe', label: 'Observe', sublabel: 'Existing system friction' },
        { id: 'question', label: 'Open Question', sublabel: 'What remains unknown' },
        { id: 'scope', label: 'Scope', sublabel: 'Isolate variables & risks' },
        { id: 'inquiry', label: 'Inquiry', sublabel: 'Ready for hypothesis' },
      ],
    },
    questions: [
      {
        id: 'q-agent-coord',
        domain: 'Multi-Agent & Stateful AI',
        question: 'How should AI agents coordinate when tasks become stateful rather than one-shot prompts?',
        contextNote: 'Informed by multi-stage graph transitions in BlogFlow AI.',
        status: 'EXPLORATION',
      },
      {
        id: 'q-observability',
        domain: 'Controllability & Observability',
        question: 'How can autonomous workflows remain observable, inspectable, and safely interruptible?',
        contextNote: 'Human approval pauses execution in BlogFlow AI; deep execution traces remain open.',
        status: 'UNRESOLVED',
      },
      {
        id: 'q-drift',
        domain: 'Anomaly Detection & Security',
        question: 'How do anomaly-detection models behave when normal network traffic baselines shift over time?',
        contextNote: 'AUV experiments evaluated static datasets (SWaT, UNSW-NB15, ToN-IoT); continuous drift is untested.',
        status: 'UNRESOLVED',
      },
      {
        id: 'q-trustworthy-content',
        domain: 'Evaluation & Quality',
        question: 'How should automated content evaluation stay trustworthy across varied domains and sources?',
        contextNote: 'Explores reliability boundaries beyond single-threshold quality checks.',
        status: 'EXPLORATION',
      },
      {
        id: 'q-decision-clarity',
        domain: 'Intelligent Decision Systems',
        question: 'How can predictive or data-intensive systems surface actionable judgment without hiding rationale?',
        contextNote: 'Connects model predictions, developer infrastructure, and human-AI clarity.',
        status: 'ENGINEERING DIRECTION',
      },
    ],
  },
  {
    id: 'hypothesis',
    number: '02',
    title: 'Hypothesis',
    question: 'What do I currently believe might work?',
    shortCue: 'Question → Testable Belief',
    signalState: 'SIGNAL · HYPOTHESIS',
    summary:
      'Instead of adopting new frameworks for their own sake, exploration turns an engineering question into an explicit, falsifiable architectural belief.',
    statusLabel: 'EXPLORATION',
    principle:
      'A hypothesis states why a structural mechanism should improve control, evaluation clarity, or resilience—and leaves room to be proven wrong.',
    diagram: {
      caption: 'Translating open questions into testable engineering beliefs',
      steps: [
        { id: 'question', label: 'Question', sublabel: 'Defined unknown' },
        { id: 'hypothesis', label: 'Hypothesis', sublabel: 'Proposed mechanism' },
        { id: 'boundary', label: 'Testable Boundary', sublabel: 'Where to evaluate' },
        { id: 'criteria', label: 'Criteria', sublabel: 'What confirms or refutes it' },
      ],
    },
    hypotheses: [
      {
        id: 'h-stateful-control',
        theme: 'Stateful Workflow Orchestration',
        question:
          'Can stateful graph orchestration make autonomous AI workflows more controllable than linear chains?',
        hypothesis:
          'Explicit state transitions, threshold audit loops, and human pause checkpoints can make multi-step AI pipelines easier to reason about and inspect.',
        projectId: 'blogflow-ai',
        projectLabel: 'BlogFlow AI',
        foundationStatus: 'IMPLEMENTED',
        directionNote:
          'Grounded in BlogFlow AI (LangGraph + PostgreSQL/Prisma); generalized telemetry remains an engineering direction.',
      },
      {
        id: 'h-dual-detectors',
        theme: 'Complementary Anomaly Signals',
        question:
          'Does pairing distinct unsupervised models expose intrusion characteristics missed by a single assumption?',
        hypothesis:
          'Evaluating Autoencoder and Isolation Forest models over shared traffic preprocessing provides clearer sensitivity across varied network datasets.',
        projectId: 'auv-cyberattack-detection',
        projectLabel: 'AUV Cyberattack Detection',
        foundationStatus: 'IMPLEMENTED',
        directionNote:
          'Implemented on SWaT, UNSW-NB15, and ToN-IoT; online adaptation under traffic drift remains unverified.',
      },
      {
        id: 'h-schema-clarity',
        theme: 'Boundary-First Application State',
        question:
          'Do explicit relational boundaries prevent complexity leakage across multi-role real-time applications?',
        hypothesis:
          'Separating server-side logic, relational SQL schemas, mapping, and payment adapters keeps client dashboards predictable as workflows expand.',
        projectId: 'rentflix',
        projectLabel: 'Rentflix',
        foundationStatus: 'IMPLEMENTED',
        directionNote:
          'Observed cleanly at v1 platform scope; high-concurrency queue behavior stays an open engineering direction.',
      },
    ],
  },
  {
    id: 'experiment',
    number: '03',
    title: 'Experiment',
    question: 'How would I test the idea?',
    shortCue: 'Control → Measurement',
    signalState: 'SIGNAL · EXPERIMENT DESIGN',
    summary:
      'An engineering belief stays speculative until tested against controls, real inputs, and explicit measurement dimensions rather than intuition alone.',
    statusLabel: 'IMPLEMENTED',
    principle:
      'Define what counts as measurement—latency, accuracy, reliability, cost, quality, or failure rate—before judging whether a design succeeds.',
    diagram: {
      caption: 'Controlled experiment & measurement pipeline',
      steps: [
        { id: 'question', label: 'Question', sublabel: 'Focused target' },
        { id: 'hypothesis', label: 'Hypothesis', sublabel: 'Expected behavior' },
        { id: 'control', label: 'Control', sublabel: 'Baseline comparison' },
        { id: 'experiment', label: 'Experiment', sublabel: 'Controlled run' },
        { id: 'observation', label: 'Observation', sublabel: 'Captured signals' },
        { id: 'measurement', label: 'Measurement', sublabel: 'Structured metrics' },
      ],
    },
    experiments: {
      dimensions: [
        {
          id: 'latency',
          label: 'Latency',
          focus: 'Execution duration across orchestration stages, queries, and API boundaries.',
        },
        {
          id: 'accuracy',
          label: 'Accuracy',
          focus: 'Alignment between predictions, classifications, or factual checks and ground truth.',
        },
        {
          id: 'reliability',
          label: 'Reliability',
          focus: 'Consistency under repeated inputs, partial dependency faults, or state pauses.',
        },
        {
          id: 'cost',
          label: 'Cost',
          focus: 'Model token consumption, research API usage, and compute overhead across retries.',
        },
        {
          id: 'quality',
          label: 'Quality',
          focus: 'Adherence to structural, SEO, and factuality criteria across revision cycles.',
        },
        {
          id: 'failure-rate',
          label: 'Failure Rate',
          focus: 'Frequency of missed thresholds, malformed outputs, or unrecovered errors.',
        },
      ],
      projectAnchors: [
        {
          projectId: 'auv-cyberattack-detection',
          projectTitle: 'AUV Cyberattack Detection',
          truthLabel: 'IMPLEMENTED',
          methodSummary:
            'Evaluates Autoencoder and Isolation Forest predictions against benchmark intrusion datasets under shared preprocessing.',
          signals: ['Precision', 'Recall', 'F1-Score', 'Confusion Matrix', 'SWaT · UNSW-NB15 · ToN-IoT'],
        },
        {
          projectId: 'blogflow-ai',
          projectTitle: 'BlogFlow AI',
          truthLabel: 'IMPLEMENTED',
          methodSummary:
            'Applies structured quality, SEO, and factuality evaluation inside the graph to gate revision and human approval.',
          signals: ['Quality / SEO / Factuality Audit', 'Threshold Revision Loop', 'Human Approval Pause'],
        },
      ],
    },
  },
  {
    id: 'discover',
    number: '04',
    title: 'Discover',
    question: 'What changed after the experiment?',
    shortCue: 'Evidence → Honest Lesson',
    signalState: 'SIGNAL · OBSERVED',
    summary:
      'Discovering what actually happened requires separating observed system structure from what remains unresolved or untested—without exaggerating conclusions.',
    statusLabel: 'OBSERVED',
    principle:
      'Strong engineering judgment is comfortable stating both what was learned and "I do not know yet."',
    diagram: {
      caption: 'Evidence-first interpretation cycle',
      steps: [
        { id: 'observation', label: 'Observation', sublabel: 'Raw system behavior' },
        { id: 'evidence', label: 'Evidence', sublabel: 'Measurable artifacts' },
        { id: 'interpretation', label: 'Interpretation', sublabel: 'Separate signal from bias' },
        { id: 'lesson', label: 'Engineering Lesson', sublabel: 'Informs next inquiry' },
      ],
    },
    observations: [
      {
        id: 'obs-workflow-visibility',
        label: 'OBSERVED',
        title: 'Explicit Checkpoints Expose AI Workflow Boundaries',
        projectRef: 'BlogFlow AI',
        detail:
          'Separating research, quality evaluation, iterative revision, and human approval into stateful LangGraph stages prevents silent single-prompt publishing.',
      },
      {
        id: 'obs-eval-metrics',
        label: 'LEARNED',
        title: 'Aggregate Accuracy Masks Intrusion Trade-offs',
        projectRef: 'AUV Cyberattack Detection',
        detail:
          'Evaluating Precision, Recall, F1-Score, and the Confusion Matrix together is essential for understanding false alarms vs. missed detections across SWaT, UNSW-NB15, and ToN-IoT.',
      },
      {
        id: 'obs-unresolved-drift',
        label: 'UNRESOLVED',
        title: 'Live Baseline Drift & Streaming Behavior Not Yet Verified',
        detail:
          'Current AUV work uses benchmark datasets offline; how Autoencoder or Isolation Forest thresholds hold up under continuous real-world underwater traffic drift remains unknown.',
      },
      {
        id: 'obs-next-cost-loop',
        label: 'NEXT INVESTIGATION',
        title: 'Cost-vs.-Quality Balance Across Revision Cycles',
        detail:
          'Measuring how iterative audit-and-revision cycles trade API latency and cost against output quality improvements under real operator workloads.',
      },
    ],
  },
  {
    id: 'next',
    number: '05',
    title: 'Next',
    question: 'What should I investigate next?',
    shortCue: 'Known Edge → Next Question',
    signalState: 'HORIZON · CYCLICAL LOOP',
    summary:
      'The Observatory does not end at what has already been built. These directions define active areas of curiosity to investigate carefully rather than claimed mastery.',
    statusLabel: 'EXPLORATION',
    principle:
      'Every completed system surfaces sharper questions—returning inquiry cleanly back to Question.',
    diagram: {
      caption: 'Cyclical exploration horizon returning to the next question',
      isLoop: true,
      steps: [
        { id: 'known', label: 'Known System', sublabel: 'Verified foundation' },
        { id: 'edge', label: 'Edge Question', sublabel: 'Where assumptions stop' },
        { id: 'experiment', label: 'Open Experiment', sublabel: 'Hypothesis & test' },
        { id: 'next-question', label: 'Next Question', sublabel: 'Loop restarts ↺' },
      ],
    },
    nextDirections: [
      {
        id: 'dir-ai-systems',
        area: 'AI Systems',
        status: 'EXPLORATION',
        focus:
          'Stateful multi-agent coordination, evaluation harnesses, human-AI interaction, controllability, and workflow observability.',
        openQuestion: 'How do multi-agent graphs expose state clearly when tasks branch or stall?',
      },
      {
        id: 'dir-security',
        area: 'Security',
        status: 'ENGINEERING DIRECTION',
        focus:
          'Adaptive anomaly detection under changing baselines, defensive automation, and fault-tolerant perimeter engineering.',
        openQuestion: 'How should intrusion detection respond cleanly as normal network behavior evolves?',
      },
      {
        id: 'dir-data-systems',
        area: 'Data Systems',
        status: 'EXPLORATION',
        focus:
          'Streaming data pipelines, event-driven processing, and reliable data-intensive architectures.',
        openQuestion: 'Where do batch schemas break down under real-time telemetry and event streams?',
      },
      {
        id: 'dir-intelligent-apps',
        area: 'Intelligent Applications',
        status: 'EXPLORATION',
        focus:
          'Decision systems—including financial intelligence and domain tools—combining prediction with interpretable recommendations.',
        openQuestion: 'How can decision support software communicate uncertainty alongside predictions?',
      },
      {
        id: 'dir-dev-infra',
        area: 'Developer Infrastructure',
        status: 'ENGINEERING DIRECTION',
        focus:
          'Developer tooling and automation systems that improve engineering quality through structured, intelligent feedback loops.',
        openQuestion: 'Which verification signals catch systemic failure modes earliest in development?',
      },
    ],
  },
];

export function getExploreLensById(
  id: ExploreLensId | string | null | undefined
): ExploreLens | undefined {
  if (!id) return undefined;
  return EXPLORE_LENSES.find((lens) => lens.id === id);
}

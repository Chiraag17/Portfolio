// ============================================================================
// Project Data Types — The Observatory Engineering Inspection Model
// ============================================================================

export type ProjectId =
  | 'blogflow-ai'
  | 'rentflix'
  | 'auv-cyberattack-detection';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'live' | 'demo' | 'paper' | 'other';
}

export interface ProjectTechnology {
  name: string;
  role?: string;
}

export interface PipelineStep {
  id: string;
  label: string;
  detail?: string;
}

export interface QualityLoopNode {
  id: string;
  label: string;
  kind: 'process' | 'decision' | 'revision' | 'gate' | 'terminal';
  branchLabel?: string;
  detail?: string;
}

export interface ArchitectureComponent {
  name: string;
  role: string;
}

export interface TechnicalDecision {
  title: string;
  rationale: string;
}

export interface Project {
  /** Unique slug */
  id: ProjectId;
  /** Display title */
  title: string;
  /** Concise short title for breadcrumbs & spatial station indices */
  shortTitle: string;
  /** Station order index inside BUILD */
  stationIndex: string;
  /** Project hierarchy weight inside BUILD */
  tier: 'primary' | 'secondary';
  /** Architectural category label */
  category: string;
  /** Optional explicit hierarchy callout (e.g., Flagship project) */
  hierarchyNote?: string;
  /** Short one-line tagline */
  tagline: string;
  /** Concise verified system description */
  shortDescription: string;
  /** Full description (verified facts only) */
  description: string;
  /** Observatory zone this project belongs to */
  zone: 'build' | 'think' | 'secure' | 'explore';
  /** Verified technology names */
  technologies: ProjectTechnology[];
  /** Problem framing (verified only) */
  problem?: {
    summary: string;
    manualWorkflow?: string[];
  };
  /** Core system pipeline */
  system?: {
    summary: string;
    nodes: PipelineStep[];
  };
  /** Component-level architecture rationale */
  architecture?: {
    summary: string;
    components: ArchitectureComponent[];
  };
  /** Controlled quality audit & revision loop (when present in project) */
  qualityLoop?: {
    summary: string;
    contrastStatement?: string;
    nodes: QualityLoopNode[];
  };
  /** Human-in-the-loop approval checkpoint (when present in project) */
  humanApproval?: {
    summary: string;
    pauseNote: string;
    checkpoints: { label: string; detail: string }[];
  };
  /** Engineering details list (verified system capabilities) */
  engineeringDetails?: string[];
  /** Security investigation structure (for intrusion/anomaly systems) */
  securityInvestigation?: {
    pipeline: string[];
    models: { name: string; classification: string }[];
    evaluationMetrics: string[];
    datasets: string[];
    observatoryNote?: string;
  };
  /** Verified technical workflow/control rationale */
  technicalDecisions?: TechnicalDecision[];
  /** Verified workflow stages summary */
  workflow?: string[];
  /** Verified system outcome (no invented numeric claims) */
  result?: {
    summary: string;
    verifiedMetrics?: string[];
  };
  /** External links (left empty unless verified URL exists) */
  links?: ProjectLink[];
}

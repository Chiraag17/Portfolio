// ============================================================================
// SECURE Types — Resilience, Boundaries & Intrusion Detection Model
// ============================================================================

import type { ProjectId } from './project';
import type { TruthStatus } from './think';

export type SecureLensId =
  | 'threat'
  | 'boundary'
  | 'detect'
  | 'contain'
  | 'recover';

export interface SecureDiagramStep {
  id: string;
  label: string;
  sublabel?: string;
}

export interface SecureSignalState {
  id: string;
  state: 'NORMAL' | 'ANOMALY' | 'DETECTED' | 'CONTAINED' | 'VERIFIED';
  label: string;
  detail: string;
  truthLabel: TruthStatus;
}

export interface SecureBoundaryLayer {
  id: string;
  plane: string;
  controlFocus: string;
  projectRef?: string;
  truthLabel: TruthStatus;
}

export interface SecureDetectionMetric {
  id: string;
  name: string;
  role: string;
}

export interface SecureProjectConnection {
  projectId: ProjectId;
  projectTitle: string;
  context: string;
  truthLabel: TruthStatus;
  highlights: string[];
}

export interface SecureResilienceItem {
  id: string;
  title: string;
  detail: string;
  truthLabel: TruthStatus;
  groundedIn?: string;
}

export interface SecureLens {
  id: SecureLensId;
  number: string;
  title: string;
  question: string;
  shortCue: string;
  perimeterState: string;
  summary: string;
  statusLabel: TruthStatus;
  principle: string;
  diagram: {
    caption: string;
    isLoop?: boolean;
    steps: SecureDiagramStep[];
  };
  signalStates?: SecureSignalState[];
  boundaries?: SecureBoundaryLayer[];
  detectionSystem?: {
    models: { name: string; focus: string }[];
    metrics: SecureDetectionMetric[];
    datasets: { name: string; context: string }[];
    stack: string[];
  };
  projectConnections?: SecureProjectConnection[];
  resilienceItems?: SecureResilienceItem[];
}

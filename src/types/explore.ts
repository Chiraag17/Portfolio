// ============================================================================
// EXPLORE Types — Curiosity, Experimentation & Engineering Direction Model
// ============================================================================

import type { ProjectId } from './project';

export type ExploreLensId =
  | 'question'
  | 'hypothesis'
  | 'experiment'
  | 'discover'
  | 'next';

export type ExploreTruthStatus =
  | 'IMPLEMENTED'
  | 'OBSERVED'
  | 'LEARNED'
  | 'ENGINEERING DIRECTION'
  | 'EXPLORATION'
  | 'UNRESOLVED'
  | 'NEXT INVESTIGATION';

export interface ExploreDiagramStep {
  id: string;
  label: string;
  sublabel?: string;
}

export interface ExploreQuestionItem {
  id: string;
  domain: string;
  question: string;
  contextNote: string;
  status: Extract<ExploreTruthStatus, 'EXPLORATION' | 'UNRESOLVED' | 'ENGINEERING DIRECTION'>;
}

export interface ExploreHypothesisPair {
  id: string;
  theme: string;
  question: string;
  hypothesis: string;
  projectId?: ProjectId;
  projectLabel?: string;
  foundationStatus: Extract<ExploreTruthStatus, 'IMPLEMENTED' | 'EXPLORATION'>;
  directionNote: string;
}

export interface ExploreMeasurementDimension {
  id: string;
  label: string;
  focus: string;
}

export interface ExploreProjectExperimentAnchor {
  projectId: ProjectId;
  projectTitle: string;
  truthLabel: Extract<ExploreTruthStatus, 'IMPLEMENTED'>;
  methodSummary: string;
  signals: string[];
}

export interface ExploreDiscoveryRecord {
  id: string;
  label: Extract<ExploreTruthStatus, 'OBSERVED' | 'LEARNED' | 'UNRESOLVED' | 'NEXT INVESTIGATION'>;
  title: string;
  projectRef?: string;
  detail: string;
}

export interface ExploreDirectionItem {
  id: string;
  area: string;
  status: Extract<ExploreTruthStatus, 'EXPLORATION' | 'ENGINEERING DIRECTION'>;
  focus: string;
  openQuestion: string;
}

export interface ExploreLens {
  id: ExploreLensId;
  number: string;
  title: string;
  question: string;
  shortCue: string;
  signalState: string;
  summary: string;
  statusLabel: ExploreTruthStatus;
  principle: string;
  diagram: {
    caption: string;
    isLoop?: boolean;
    steps: ExploreDiagramStep[];
  };
  questions?: ExploreQuestionItem[];
  hypotheses?: ExploreHypothesisPair[];
  experiments?: {
    dimensions: ExploreMeasurementDimension[];
    projectAnchors: ExploreProjectExperimentAnchor[];
  };
  observations?: ExploreDiscoveryRecord[];
  nextDirections?: ExploreDirectionItem[];
}

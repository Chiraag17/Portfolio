// ============================================================================
// THINK Types — Systems & Architecture Reasoning Data Model
// ============================================================================

import type { ProjectId } from './project';

export type ThinkLensId =
  | 'decompose'
  | 'architect'
  | 'decide'
  | 'validate'
  | 'evolve';

export type TruthStatus =
  | 'IMPLEMENTED'
  | 'ENGINEERING CONSIDERATION'
  | 'ENGINEERING DIRECTION'
  | 'DESIGN PRINCIPLE';

export interface ThinkDiagramStep {
  id: string;
  label: string;
  sublabel?: string;
}

export interface ThinkArchitectureExample {
  id: ProjectId;
  projectTitle: string;
  truthLabel: TruthStatus;
  layers: {
    input: string;
    processing: string;
    state: string;
    integration: string;
    output: string;
  };
}

export interface ThinkDecisionRecord {
  id: string;
  title: string;
  truthLabel: Extract<TruthStatus, 'IMPLEMENTED' | 'ENGINEERING CONSIDERATION'>;
  projectId?: ProjectId;
  projectLabel?: string;
  constraintContext: string;
  options: {
    label: string;
    summary: string;
    selected?: boolean;
  }[];
  decisionStatement: string;
  tradeoff: string;
  consequence: string;
}

export interface ThinkValidationExample {
  id: ProjectId;
  projectTitle: string;
  truthLabel: TruthStatus;
  steps: string[];
  note: string;
}

export interface ThinkEvolutionItem {
  id: string;
  concept: string;
  truthLabel: Extract<TruthStatus, 'IMPLEMENTED' | 'ENGINEERING DIRECTION'>;
  detail: string;
  groundedIn?: string;
}

export interface ThinkLens {
  id: ThinkLensId;
  number: string;
  title: string;
  question: string;
  shortCue: string;
  summary: string;
  statusLabel: TruthStatus;
  principle: string;
  diagram: {
    caption: string;
    isLoop?: boolean;
    steps: ThinkDiagramStep[];
  };
  considerations?: string[];
  architectureExamples?: ThinkArchitectureExample[];
  decisions?: ThinkDecisionRecord[];
  validationExamples?: ThinkValidationExample[];
  evolutionItems?: ThinkEvolutionItem[];
}

/**
 * LegalLens — Explainable Bilingual Legal Meaning Preservation
 * TypeScript Data Contracts for Research & Academic Evaluation
 */

import type { LegalDomain, LegalErrorCategory } from './analysis';

export interface ModelMetricRow {
  modelName: string;
  isBaseline: boolean;
  pearson: number | null;
  spearman: number | null;
  rmse: number | null;
  mae: number | null;
  decisionF1: number | null;
  description?: string;
}

export interface LanguageEvalResult {
  language: 'English' | 'Hindi' | 'Bilingual (Joint)' | 'Zero-Shot Cross-Lingual';
  isZeroShot: boolean;
  pearson: number | null;
  spearman: number | null;
  mae: number | null;
  decisionF1: number | null;
  testSetSize: number | null;
}

export interface DomainEvalResult {
  domainSetting: 'Tenancy (In-Domain)' | 'Employment (Out-of-Domain)' | 'Sentence Only' | 'Sentence + Clause Context';
  domain: LegalDomain | 'mixed';
  hasContext: boolean;
  pearson: number | null;
  spearman: number | null;
  mae: number | null;
  decisionF1: number | null;
}

export interface CounterfactualCategoryResult {
  category: LegalErrorCategory;
  categoryLabel: string;
  totalProbes: number;
  sensitivityRate: number | null; // % of deliberate alterations correctly flagged
  falseNegativeRate: number | null;
}

export interface AblationVariantResult {
  variantName: string;
  description: string;
  pearson: number | null;
  spearman: number | null;
  decisionF1: number | null;
  maeDelta: number | null; // Change vs Full Model
}

export interface ResearchDatasetImport {
  schemaVersion: '1.0';
  experimentMetadata: {
    runTitle: string;
    datasetName: string;
    evaluatedAt: string;
    author: string;
    notes?: string;
  };
  modelComparison: ModelMetricRow[];
  languageEvaluation: LanguageEvalResult[];
  domainGeneralization: DomainEvalResult[];
  counterfactualTesting: CounterfactualCategoryResult[];
  ablationStudies: AblationVariantResult[];
  isUserImported: boolean;
}

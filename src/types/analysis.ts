/**
 * LegalLens — Explainable Bilingual Legal Meaning Preservation
 * TypeScript Data Contracts for Analysis & Verification
 */

export type LegalLanguage = 'en' | 'hi';

export type LegalDomain = 'tenancy' | 'employment';

export type LMPDecision = 'Preserved' | 'Partially Preserved' | 'Not Preserved';

export type LegalRiskLevel = 'CRITICAL LEGAL DIVERGENCE' | 'MODERATE RISK' | 'LOW / PRESERVED';

export type LegalErrorCategory =
  | 'obligation_permission_shift'
  | 'negation_contradiction'
  | 'omitted_exception'
  | 'changed_condition'
  | 'changed_date_deadline'
  | 'changed_monetary_amount'
  | 'changed_entity_party'
  | 'scope_change'
  | 'unsupported_addition';

export interface LegalErrorTypeInfo {
  id: LegalErrorCategory;
  name: string;
  shortDescription: string;
  severity: 'high' | 'medium' | 'low';
}

export interface HighlightSpan {
  start: number;
  end: number;
  text?: string;
  category: LegalErrorCategory | 'neutral';
  explanation?: string;
}

export interface BaselineSimilarity {
  tfidf: number | null;
  sbert: number | null;
  nyaya_lmp?: number | null;
  bert_score?: number | null;
}

export interface AuditFinding {
  category: string;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  finding: string;
  statutory_basis: string;
  impact: string;
}

/**
 * Model inference and analytical evaluation contract.
 */
export interface LMPPrediction {
  lmp_score: number | null; // 1.0 to 10.0 scale
  decision: LMPDecision | null;
  risk_level?: LegalRiskLevel;
  error_types: LegalErrorCategory[];
  explanation: string | null;
  audit_findings?: AuditFinding[];
  highlights: {
    original: HighlightSpan[];
    simplified: HighlightSpan[];
  };
  baseline_similarity: BaselineSimilarity | null;
  uncertainty?: number | null;
  inference_status: 'unavailable' | 'ready_for_model' | 'computed';
  model_version?: string;
}

export interface LegalPair {
  id: string;
  title: string;
  original: string;
  simplified: string;
  context?: string;
  language: LegalLanguage;
  domain: LegalDomain;
  targetCategory?: LegalErrorCategory;
  statutoryReference?: string;
  description?: string;
  expertAnnotations?: string;
}

export interface BatchRow {
  id: string;
  original: string;
  simplified: string;
  language: LegalLanguage;
  domain: LegalDomain;
  context?: string;
  human_score?: number;
  prediction?: LMPPrediction | null;
  status: 'Awaiting Model' | 'Validated' | 'Validation Error';
  validationError?: string;
}

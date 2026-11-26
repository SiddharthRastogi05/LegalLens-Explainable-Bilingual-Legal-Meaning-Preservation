import type { LegalErrorCategory, LegalErrorTypeInfo } from '../types/analysis';

export const ERROR_CATEGORIES: Record<LegalErrorCategory, LegalErrorTypeInfo> = {
  obligation_permission_shift: {
    id: 'obligation_permission_shift',
    name: 'Obligation vs Permission Shift',
    shortDescription: 'Substituted binding mandate ("shall", "must") with discretionary option ("may", "can") or vice versa.',
    severity: 'high',
  },
  negation_contradiction: {
    id: 'negation_contradiction',
    name: 'Negation or Contradiction',
    shortDescription: 'Inverted legal effect through added or removed negatives, creating opposite legal mandates.',
    severity: 'high',
  },
  omitted_exception: {
    id: 'omitted_exception',
    name: 'Omitted Exception / Proviso',
    shortDescription: 'Dropped qualifying condition, "unless", "except where", or statutory safe harbor.',
    severity: 'high',
  },
  changed_condition: {
    id: 'changed_condition',
    name: 'Altered Contingency / Condition',
    shortDescription: 'Modified prerequisite clause (e.g. "upon 15 days notice" simplified to "after notice").',
    severity: 'medium',
  },
  changed_date_deadline: {
    id: 'changed_date_deadline',
    name: 'Modified Date or Statutory Deadline',
    shortDescription: 'Changed notice period, cure period, or filing deadline (e.g. 30 days altered to 15 days).',
    severity: 'high',
  },
  changed_monetary_amount: {
    id: 'changed_monetary_amount',
    name: 'Modified Monetary Sum or Penalty',
    shortDescription: 'Altered currency figure, interest rate, deposit ceiling, or liquidation damage amount.',
    severity: 'high',
  },
  changed_entity_party: {
    id: 'changed_entity_party',
    name: 'Shifted Legal Entity or Beneficiary',
    shortDescription: 'Confused or substituted Lessor, Lessee, Sub-tenant, Guarantor, or Competent Authority.',
    severity: 'high',
  },
  scope_change: {
    id: 'scope_change',
    name: 'Alteration of Legal Scope',
    shortDescription: 'Broadened or narrowed the scope of premises, permitted usage, or indemnification extent.',
    severity: 'medium',
  },
  unsupported_addition: {
    id: 'unsupported_addition',
    name: 'Unsupported Addition / Hallucination',
    shortDescription: 'Introduced terms, covenants, or warranties not present or implied in the original text.',
    severity: 'medium',
  },
};

export function getErrorCategoryInfo(cat: LegalErrorCategory): LegalErrorTypeInfo {
  return ERROR_CATEGORIES[cat] || {
    id: cat,
    name: cat.replace(/_/g, ' '),
    shortDescription: 'Identified variation in legal meaning.',
    severity: 'medium',
  };
}

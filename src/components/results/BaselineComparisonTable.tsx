import React from 'react';
import type { BaselineSimilarity } from '../../types/analysis';
import { BarChart2, HelpCircle } from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';

interface BaselineComparisonTableProps {
  baseline?: BaselineSimilarity | null;
  isUnavailable?: boolean;
}

export const BaselineComparisonTable: React.FC<BaselineComparisonTableProps> = ({
  baseline,
  isUnavailable = true,
}) => {
  const rows = [
    {
      name: 'TF-IDF Lexical Similarity',
      key: 'tfidf',
      value: baseline?.tfidf,
      description: 'N-gram lexical overlap baseline (insensitive to modal verbs & negations).',
    },
    {
      name: 'Sentence-BERT (all-MiniLM-L6-v2)',
      key: 'sbert',
      value: baseline?.sbert,
      description: 'Generic dense embedding cosine similarity (over-estimates semantic equivalence).',
    },
    {
      name: 'BERTScore (F1)',
      key: 'bert_score',
      value: baseline?.bert_score,
      description: 'Token-level alignment across contextual representations.',
    },
    {
      name: 'LegalLens (JUDGEBERT Dual-Head)',
      key: 'nyaya_lmp',
      value: baseline?.nyaya_lmp,
      description: 'Domain-adapted legal meaning preservation estimator.',
    },
  ];

  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-primary" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Generic Baseline vs. LegalLens Metric Comparison
          </h4>
        </div>
        <Tooltip content="Compares generic NLP semantic-similarity scores against legal-meaning preservation scores.">
          <HelpCircle className="w-3.5 h-3.5 text-text-muted hover:text-text-primary cursor-help" />
        </Tooltip>
      </div>

      <div className="pt-3 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border/70 text-text-muted text-[11px] uppercase font-mono">
              <th className="py-2 pr-4 font-medium">Evaluation Method</th>
              <th className="py-2 px-4 font-medium text-right">Similarity / Score</th>
              <th className="py-2 pl-4 font-medium hidden sm:table-cell">Baseline Behavior</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {rows.map((row) => (
              <tr key={row.key} className="hover:bg-surface-subtle/30">
                <td className="py-2.5 pr-4 font-medium text-text-primary">
                  {row.name}
                </td>
                <td className="py-2.5 px-4 text-right font-mono font-medium">
                  {isUnavailable || row.value === undefined || row.value === null ? (
                    <span className="text-text-muted">--</span>
                  ) : (
                    <span className="text-primary font-semibold">
                      {(row.value * 10).toFixed(1)} / 10.0
                    </span>
                  )}
                </td>
                <td className="py-2.5 pl-4 text-text-secondary text-[11px] hidden sm:table-cell">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isUnavailable && (
        <div className="mt-3 p-2.5 rounded bg-surface-subtle/60 border border-border/70 text-[11px] text-text-secondary text-center">
          Baseline comparisons will populate concurrently once the inference endpoint is configured.
        </div>
      )}
    </div>
  );
};

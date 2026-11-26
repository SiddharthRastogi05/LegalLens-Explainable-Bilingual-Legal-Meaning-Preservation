import React from 'react';
import type { AblationVariantResult } from '../../types/research';
import { GitFork } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface AblationStudySectionProps {
  data: AblationVariantResult[];
  hasData: boolean;
}

export const AblationStudySection: React.FC<AblationStudySectionProps> = ({
  data,
  hasData,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <GitFork className="w-4 h-4 text-primary" />
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Component Ablation Experiments
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Quantifying empirical performance drops when systematically stripping synthetic data, multi-task heads, and context
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border self-start sm:self-auto">
          Component Contribution Analysis
        </span>
      </div>

      {!hasData ? (
        <div className="p-8 text-center text-xs text-text-secondary border border-dashed border-border rounded-lg bg-surface-subtle/30">
          Ablation experiment results have not been imported.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-border">
            <thead className="bg-surface-subtle/50 text-[11px] font-mono uppercase text-text-muted">
              <tr>
                <th className="py-2.5 px-3">Ablation Architecture</th>
                <th className="py-2.5 px-3 text-right">Pearson (r)</th>
                <th className="py-2.5 px-3 text-right">Spearman (ρ)</th>
                <th className="py-2.5 px-3 text-right">Decision F1</th>
                <th className="py-2.5 px-3 text-right">Δ MAE (Degradation)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {data.map((row, idx) => {
                const isFull = idx === 0;

                return (
                  <tr
                    key={row.variantName}
                    className={`hover:bg-surface-subtle/40 transition-colors ${
                      isFull ? 'bg-primary-subtle/20 font-medium' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="text-text-primary font-medium">{row.variantName}</span>
                        {isFull && (
                          <Badge variant="subtle" size="sm">
                            Reference Baseline
                          </Badge>
                        )}
                      </div>
                      <p className="text-[11px] text-text-secondary mt-0.5">{row.description}</p>
                    </td>

                    <td className="py-3 px-3 text-right font-mono font-medium">
                      {row.pearson !== null ? row.pearson.toFixed(3) : '--'}
                    </td>

                    <td className="py-3 px-3 text-right font-mono font-medium">
                      {row.spearman !== null ? row.spearman.toFixed(3) : '--'}
                    </td>

                    <td className="py-3 px-3 text-right font-mono font-bold text-primary">
                      {row.decisionF1 !== null ? row.decisionF1.toFixed(3) : '--'}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {isFull ? (
                        <span className="text-text-muted">0.00 (Anchor)</span>
                      ) : row.maeDelta !== null ? (
                        <span className="text-status-red inline-flex items-center gap-0.5">
                          +{row.maeDelta.toFixed(2)} error
                        </span>
                      ) : (
                        '--'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import type { ModelMetricRow } from '../../types/research';
import { Badge } from '../ui/Badge';
import { ModelComparisonChart } from './ResearchCharts';

interface ModelComparisonTableProps {
  data: ModelMetricRow[];
  hasData: boolean;
}

export const ModelComparisonTable: React.FC<ModelComparisonTableProps> = ({
  data,
  hasData,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">
            Generic Semantic Baselines vs. LegalLens Performance
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Evaluating correlation against expert-annotated legal meaning preservation labels (1–10 scale)
          </p>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border self-start sm:self-auto">
          {hasData ? `${data.length} Models Benchmarked` : 'Awaiting Experiment Run'}
        </span>
      </div>

      {!hasData ? (
        <div className="p-8 text-center text-xs text-text-secondary border border-dashed border-border rounded-lg bg-surface-subtle/30">
          No model comparison metrics available. Import experimental JSON results or run the Colab evaluation pipeline.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs divide-y divide-border">
              <thead className="bg-surface-subtle/50 text-[11px] font-mono uppercase text-text-muted">
                <tr>
                  <th className="py-2.5 px-3">Model Architecture</th>
                  <th className="py-2.5 px-3 text-right">Pearson (r)</th>
                  <th className="py-2.5 px-3 text-right">Spearman (ρ)</th>
                  <th className="py-2.5 px-3 text-right">RMSE</th>
                  <th className="py-2.5 px-3 text-right">MAE</th>
                  <th className="py-2.5 px-3 text-right">Decision F1</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {data.map((row) => (
                  <tr
                    key={row.modelName}
                    className={`hover:bg-surface-subtle/40 transition-colors ${
                      !row.isBaseline ? 'bg-primary-subtle/20 font-medium' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <span className="text-text-primary font-medium">{row.modelName}</span>
                        {!row.isBaseline && (
                          <Badge variant="subtle" size="sm">
                            Proposed System
                          </Badge>
                        )}
                      </div>
                      {row.description && (
                        <p className="text-[11px] text-text-secondary mt-0.5">{row.description}</p>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {row.pearson !== null ? (
                        <span className={!row.isBaseline ? 'text-primary font-bold' : ''}>
                          {row.pearson.toFixed(3)}
                        </span>
                      ) : (
                        '--'
                      )}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {row.spearman !== null ? (
                        <span className={!row.isBaseline ? 'text-primary font-bold' : ''}>
                          {row.spearman.toFixed(3)}
                        </span>
                      ) : (
                        '--'
                      )}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {row.rmse !== null ? row.rmse.toFixed(2) : '--'}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {row.mae !== null ? row.mae.toFixed(2) : '--'}
                    </td>

                    <td className="py-3 px-3 text-right font-mono">
                      {row.decisionF1 !== null ? (
                        <span className={!row.isBaseline ? 'text-primary font-bold' : ''}>
                          {row.decisionF1.toFixed(3)}
                        </span>
                      ) : (
                        '--'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2">
            <h4 className="text-xs font-semibold text-text-primary mb-1">
              Comparative Metric Profile
            </h4>
            <ModelComparisonChart data={data} />
          </div>
        </>
      )}
    </div>
  );
};

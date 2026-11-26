import React from 'react';
import type { CounterfactualCategoryResult } from '../../types/research';
import { CounterfactualChart } from './ResearchCharts';
import { Sliders } from 'lucide-react';

interface CounterfactualSectionProps {
  data: CounterfactualCategoryResult[];
  hasData: boolean;
}

export const CounterfactualSection: React.FC<CounterfactualSectionProps> = ({
  data,
  hasData,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-primary" />
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Targeted Counterfactual Perturbation Stress Tests
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Evaluating model sensitivity on deliberately engineered legal mutations (modal verbs, negations, deadlines, monetary sums)
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border self-start sm:self-auto">
          Adversarial & Contrastive Evaluation
        </span>
      </div>

      {!hasData ? (
        <div className="p-8 text-center text-xs text-text-secondary border border-dashed border-border rounded-lg bg-surface-subtle/30">
          Counterfactual perturbation results have not been imported.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              {data.map((item) => (
                <div
                  key={item.category}
                  className="p-3 rounded-lg border border-border bg-surface-subtle/30 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-text-primary">{item.categoryLabel}</span>
                    <span className="font-mono text-primary font-bold">
                      {item.sensitivityRate !== null ? `${item.sensitivityRate.toFixed(1)}%` : '--'}{' '}
                      sensitivity
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-text-muted">
                    <span>
                      Tested Probes:{' '}
                      <strong className="text-text-primary font-mono">{item.totalProbes}</strong>
                    </span>
                    <span>
                      False Negative Rate:{' '}
                      <strong className="text-status-red font-mono">
                        {item.falseNegativeRate !== null
                          ? `${item.falseNegativeRate.toFixed(1)}%`
                          : '--'}
                      </strong>
                    </span>
                  </div>
                  {/* Visual Bar */}
                  <div className="w-full bg-border h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${item.sensitivityRate ?? 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-semibold text-text-primary mb-1">
                Category Sensitivity vs. False Negative Distribution
              </h4>
              <CounterfactualChart data={data} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

import React from 'react';
import type { DomainEvalResult } from '../../types/research';
import { Building2, Layers } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface DomainGeneralizationSectionProps {
  data: DomainEvalResult[];
  hasData: boolean;
}

export const DomainGeneralizationSection: React.FC<DomainGeneralizationSectionProps> = ({
  data,
  hasData,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary" />
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Domain Generalization & Contextual Encoding Impact
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Evaluating robustness between Tenancy Law (In-Domain) vs. Employment Agreements (Out-of-Domain), and with surrounding clause context
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border self-start sm:self-auto">
          Contextual Encoder Sensitivity
        </span>
      </div>

      {!hasData ? (
        <div className="p-8 text-center text-xs text-text-secondary border border-dashed border-border rounded-lg bg-surface-subtle/30">
          Domain generalization metrics have not been imported.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs divide-y divide-border">
            <thead className="bg-surface-subtle/50 text-[11px] font-mono uppercase text-text-muted">
              <tr>
                <th className="py-2.5 px-3">Evaluation Setting</th>
                <th className="py-2.5 px-3">Domain Type</th>
                <th className="py-2.5 px-3">Neighbour Context</th>
                <th className="py-2.5 px-3 text-right">Pearson (r)</th>
                <th className="py-2.5 px-3 text-right">Spearman (ρ)</th>
                <th className="py-2.5 px-3 text-right">MAE</th>
                <th className="py-2.5 px-3 text-right">Decision F1</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {data.map((row) => (
                <tr key={row.domainSetting} className="hover:bg-surface-subtle/40 transition-colors">
                  <td className="py-3 px-3 font-medium text-text-primary">
                    {row.domainSetting}
                  </td>
                  <td className="py-3 px-3">
                    <Badge
                      variant={row.domain === 'employment' ? 'warning' : 'subtle'}
                      size="sm"
                    >
                      {row.domain === 'employment' ? 'Out-of-Domain' : 'In-Domain (Tenancy)'}
                    </Badge>
                  </td>
                  <td className="py-3 px-3 text-text-secondary">
                    {row.hasContext ? (
                      <span className="text-primary font-medium inline-flex items-center gap-1">
                        <Layers className="w-3 h-3" /> Encoded
                      </span>
                    ) : (
                      <span className="text-text-muted">Isolated Sentence</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-medium">
                    {row.pearson !== null ? row.pearson.toFixed(3) : '--'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-medium">
                    {row.spearman !== null ? row.spearman.toFixed(3) : '--'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono">
                    {row.mae !== null ? row.mae.toFixed(2) : '--'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-primary">
                    {row.decisionF1 !== null ? row.decisionF1.toFixed(3) : '--'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

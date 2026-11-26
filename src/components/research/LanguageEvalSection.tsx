import React from 'react';
import type { LanguageEvalResult } from '../../types/research';
import { Badge } from '../ui/Badge';
import { Globe, ArrowRightLeft } from 'lucide-react';

interface LanguageEvalSectionProps {
  data: LanguageEvalResult[];
  hasData: boolean;
}

export const LanguageEvalSection: React.FC<LanguageEvalSectionProps> = ({
  data,
  hasData,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-primary" />
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Bilingual & Cross-Lingual Transfer Evaluation
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Evaluating generalization across English common law syntax and Hindi statutory provisions
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border self-start sm:self-auto">
          IndoXLM Multilingual Backbone
        </span>
      </div>

      {!hasData ? (
        <div className="p-8 text-center text-xs text-text-secondary border border-dashed border-border rounded-lg bg-surface-subtle/30">
          Cross-lingual metrics have not been imported.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.map((item) => (
            <div
              key={item.language}
              className={`p-4 rounded-lg border flex flex-col justify-between ${
                item.isZeroShot
                  ? 'bg-status-amber-subtle/40 border-status-amber-border'
                  : 'bg-surface-subtle/40 border-border'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-xs text-text-primary">{item.language}</h4>
                  {item.isZeroShot ? (
                    <Badge variant="warning" size="sm" icon={<ArrowRightLeft className="w-3 h-3" />}>
                      Zero-Shot Transfer
                    </Badge>
                  ) : (
                    <Badge variant="subtle" size="sm">
                      Supervised
                    </Badge>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Pearson r:</span>
                    <span className="font-mono font-semibold text-text-primary">
                      {item.pearson !== null ? item.pearson.toFixed(3) : '--'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Spearman ρ:</span>
                    <span className="font-mono font-semibold text-text-primary">
                      {item.spearman !== null ? item.spearman.toFixed(3) : '--'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Mean Abs. Error:</span>
                    <span className="font-mono text-text-primary">
                      {item.mae !== null ? item.mae.toFixed(2) : '--'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Decision F1:</span>
                    <span className="font-mono font-semibold text-primary">
                      {item.decisionF1 !== null ? item.decisionF1.toFixed(3) : '--'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-2 border-t border-border/60 text-[11px] text-text-muted flex justify-between">
                <span>Evaluated subset:</span>
                <span className="font-mono font-medium text-text-primary">{item.testSetSize ?? '--'} pairs</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

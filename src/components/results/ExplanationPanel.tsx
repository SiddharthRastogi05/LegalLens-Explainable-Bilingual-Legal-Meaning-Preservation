import React from 'react';
import { BookOpen, Sparkles, AlertCircle } from 'lucide-react';

interface ExplanationPanelProps {
  explanation: string | null;
  isUnavailable?: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  explanation,
  isUnavailable = true,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Evidence-Based Legal Meaning Rationale
          </h4>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border">
          Explainable NLP Head
        </span>
      </div>

      <div className="pt-4">
        {isUnavailable || !explanation ? (
          <div className="p-4 bg-surface-subtle/50 rounded-lg border border-border/80 text-xs text-text-secondary space-y-2">
            <div className="flex items-start gap-2 text-text-primary font-medium">
              <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>Grounded Explanation Synthesizer (Pending Model Inference)</span>
            </div>
            <p className="leading-relaxed">
              When connected to the trained JUDGEBERT backbone, this panel synthesizes a natural language rationale linking highlighted clause spans directly to Indian tenancy and contract statutory principles (such as Section 106 Transfer of Property Act or Maharashtra Rent Control Act).
            </p>
          </div>
        ) : (
          <div className="p-4 bg-primary-subtle/50 rounded-lg border border-primary-border text-xs leading-relaxed text-text-primary">
            <div className="flex items-start gap-2 mb-1.5 font-semibold text-primary">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Model Justification:</span>
            </div>
            <p>{explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

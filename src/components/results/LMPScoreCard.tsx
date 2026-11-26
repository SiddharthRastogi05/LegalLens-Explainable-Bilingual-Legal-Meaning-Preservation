import React from 'react';
import { Tooltip } from '../ui/Tooltip';
import { HelpCircle, Sparkles } from 'lucide-react';
import type { LMPDecision } from '../../types/analysis';
import { PreservationDecisionBadge } from './PreservationDecisionBadge';

interface LMPScoreCardProps {
  score: number | null; // 1-10 scale
  decision: LMPDecision | null;
  uncertainty?: number | null;
  isUnavailable?: boolean;
}

export const LMPScoreCard: React.FC<LMPScoreCardProps> = ({
  score,
  decision,
  uncertainty,
  isUnavailable = true,
}) => {
  const percentage = score !== null ? Math.min(Math.max((score / 10) * 100, 0), 100) : 0;

  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            LMP Score (1–10)
          </span>
          <Tooltip content="Legal Meaning Preservation (LMP) Score: 10 indicates identical legal rights, liabilities, and exceptions; 1 indicates fundamental contradiction or liability shift.">
            <HelpCircle className="w-3.5 h-3.5 text-text-muted hover:text-text-primary cursor-help" />
          </Tooltip>
        </div>
        <PreservationDecisionBadge decision={decision} size="sm" />
      </div>

      {isUnavailable || score === null ? (
        <div className="py-6 text-center space-y-2">
          <div className="text-3xl font-mono text-text-muted/60 tracking-wider">-- / 10.0</div>
          <p className="text-xs text-text-secondary max-w-xs mx-auto">
            Awaiting model inference. The score will be calculated by the fine-tuned IndoXLM/JUDGEBERT model.
          </p>
        </div>
      ) : (
        <div className="py-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-serif font-bold text-text-primary">
              {score.toFixed(1)}
              <span className="text-sm font-sans font-normal text-text-muted ml-1">/ 10.0</span>
            </span>
            {uncertainty !== undefined && uncertainty !== null && (
              <span className="text-xs text-text-secondary font-mono">
                σ: ±{uncertainty.toFixed(2)}
              </span>
            )}
          </div>

          {/* Restrained progress bar */}
          <div className="w-full bg-surface-subtle h-2 rounded-full overflow-hidden border border-border/80">
            <div
              className={`h-full transition-all duration-500 ${
                score >= 8
                  ? 'bg-primary'
                  : score >= 5
                  ? 'bg-status-amber'
                  : 'bg-status-red'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="flex justify-between text-[10px] text-text-muted font-mono pt-1">
            <span>1.0 (Not Preserved)</span>
            <span>5.0 (Partial)</span>
            <span>10.0 (Preserved)</span>
          </div>
        </div>
      )}

      <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-text-secondary">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-primary" /> Metric: Dual-Head Regression
        </span>
        <span className="font-mono text-text-muted">Target Scale: [1.0, 10.0]</span>
      </div>
    </div>
  );
};

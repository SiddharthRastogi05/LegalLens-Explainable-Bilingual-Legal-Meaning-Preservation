import React from 'react';
import { Cpu, ShieldAlert, Sparkles } from 'lucide-react';
import { Badge } from './Badge';

interface UnavailableStateProps {
  title?: string;
  reason?: string;
  featureName?: string;
  showResearchTag?: boolean;
  className?: string;
  action?: React.ReactNode;
}

export const UnavailableState: React.FC<UnavailableStateProps> = ({
  title = 'Model Inference Unavailable in Frontend Scope',
  reason = 'The LegalLens research model (fine-tuned JUDGEBERT/IndoXLM) is trained separately in Google Colab. The frontend displays data contracts and layouts without fabricating predictions.',
  featureName = 'Deep Legal Meaning Analysis',
  showResearchTag = true,
  className = '',
  action,
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-legal border border-border bg-surface-subtle/50 p-6 text-center ${className}`}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary-subtle text-primary mb-3.5">
        <Cpu className="w-5 h-5" />
      </div>

      {showResearchTag && (
        <div className="mb-2">
          <Badge variant="subtle" size="sm" icon={<Sparkles className="w-3 h-3 text-primary" />}>
            Research Prototype · Phase 1 Frontend
          </Badge>
        </div>
      )}

      <h4 className="text-sm font-semibold text-text-primary mb-1.5">{title}</h4>
      <p className="text-xs text-text-secondary max-w-lg mx-auto leading-relaxed mb-4">
        {reason}
      </p>

      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface rounded-md border border-border text-[11px] text-text-secondary mb-4 shadow-subtle">
        <ShieldAlert className="w-3.5 h-3.5 text-status-amber" />
        <span>Feature: <strong className="text-text-primary font-medium">{featureName}</strong> awaits authorized backend integration</span>
      </div>

      {action && <div>{action}</div>}
    </div>
  );
};

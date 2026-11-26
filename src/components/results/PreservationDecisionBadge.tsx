import React from 'react';
import type { LMPDecision } from '../../types/analysis';
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle } from 'lucide-react';

interface PreservationDecisionBadgeProps {
  decision: LMPDecision | null;
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const PreservationDecisionBadge: React.FC<PreservationDecisionBadgeProps> = ({
  decision,
  className = '',
  showIcon = true,
  size = 'md',
}) => {
  if (!decision) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-surface-subtle text-text-muted border border-border">
        {showIcon && <HelpCircle className="w-3.5 h-3.5" />}
        <span>Awaiting Evaluation</span>
      </span>
    );
  }

  const config = {
    Preserved: {
      text: 'Preserved',
      style: 'bg-primary-subtle text-primary border-primary-border',
      icon: <CheckCircle2 className="w-3.5 h-3.5 text-primary" />,
      subtext: 'Core legal duties and exceptions intact',
    },
    'Partially Preserved': {
      text: 'Partially Preserved',
      style: 'bg-status-amber-subtle text-status-amber border-status-amber-border',
      icon: <AlertTriangle className="w-3.5 h-3.5 text-status-amber" />,
      subtext: 'Minor nuance or procedural drift detected',
    },
    'Not Preserved': {
      text: 'Not Preserved',
      style: 'bg-status-red-subtle text-status-red border-status-red-border',
      icon: <XCircle className="w-3.5 h-3.5 text-status-red" />,
      subtext: 'Substantive obligation, condition, or negation change',
    },
  }[decision];

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3.5 py-1.5 font-semibold',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium tracking-tight ${sizeClasses} ${config.style} ${className}`}
    >
      {showIcon && <span className="shrink-0">{config.icon}</span>}
      <span>{config.text}</span>
    </span>
  );
};

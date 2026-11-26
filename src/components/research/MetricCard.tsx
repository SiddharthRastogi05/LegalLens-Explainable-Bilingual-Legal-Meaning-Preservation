import React from 'react';
import { Tooltip } from '../ui/Tooltip';
import { HelpCircle } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: number | string | null;
  delta?: string;
  tooltip?: string;
  target?: string;
  isBaseline?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  delta,
  tooltip,
  target,
  isBaseline = false,
}) => {
  return (
    <div className="bg-surface rounded-legal border border-border p-4 shadow-subtle flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-text-secondary pb-1">
        <span className="font-medium text-text-primary">{label}</span>
        {tooltip && (
          <Tooltip content={tooltip}>
            <HelpCircle className="w-3.5 h-3.5 text-text-muted hover:text-text-primary cursor-help" />
          </Tooltip>
        )}
      </div>

      <div className="py-2">
        <div className="text-2xl font-mono font-bold text-text-primary">
          {value !== null && value !== undefined
            ? typeof value === 'number'
              ? value.toFixed(3)
              : value
            : '--'}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-text-muted pt-1 border-t border-border/60">
        <span>{delta || (isBaseline ? 'Baseline Reference' : 'Primary Metric')}</span>
        {target && <span className="font-mono">{target}</span>}
      </div>
    </div>
  );
};

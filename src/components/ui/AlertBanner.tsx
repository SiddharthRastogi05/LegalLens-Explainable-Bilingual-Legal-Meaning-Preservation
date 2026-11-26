import React from 'react';
import { AlertCircle, Info, AlertTriangle, CheckCircle2, X } from 'lucide-react';

export interface AlertBannerProps {
  type?: 'info' | 'warning' | 'error' | 'success';
  title?: string;
  message: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
  action?: React.ReactNode;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  type = 'info',
  title,
  message,
  onDismiss,
  className = '',
  action,
}) => {
  const config = {
    info: {
      bg: 'bg-primary-subtle',
      border: 'border-primary-border',
      text: 'text-primary',
      icon: <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />,
    },
    warning: {
      bg: 'bg-status-amber-subtle',
      border: 'border-status-amber-border',
      text: 'text-status-amber',
      icon: <AlertTriangle className="w-4 h-4 text-status-amber shrink-0 mt-0.5" />,
    },
    error: {
      bg: 'bg-status-red-subtle',
      border: 'border-status-red-border',
      text: 'text-status-red',
      icon: <AlertCircle className="w-4 h-4 text-status-red shrink-0 mt-0.5" />,
    },
    success: {
      bg: 'bg-primary-subtle',
      border: 'border-primary-border',
      text: 'text-primary',
      icon: <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />,
    },
  }[type];

  return (
    <div
      role="alert"
      className={`rounded-legal border p-3.5 transition-all text-sm flex items-start gap-3 ${config.bg} ${config.border} ${className}`}
    >
      {config.icon}
      <div className="flex-1 min-w-0">
        {title && <h5 className={`font-semibold mb-0.5 ${config.text}`}>{title}</h5>}
        <div className="text-text-primary text-xs leading-relaxed">{message}</div>
        {action && <div className="mt-2">{action}</div>}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-text-secondary hover:text-text-primary p-0.5 rounded transition-colors"
          aria-label="Dismiss alert"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

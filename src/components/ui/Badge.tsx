import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'subtle' | 'warning' | 'error' | 'gray' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'subtle',
  size = 'md',
  className = '',
  icon,
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';

  const variantClasses = {
    primary: 'bg-primary text-white border-transparent',
    subtle: 'bg-primary-subtle text-primary border-primary-border',
    warning: 'bg-status-amber-subtle text-status-amber border-status-amber-border',
    error: 'bg-status-red-subtle text-status-red border-status-red-border',
    gray: 'bg-surface-subtle text-text-secondary border-border',
    outline: 'bg-transparent text-text-primary border-border',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium tracking-tight ${sizeClasses} ${variantClasses} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  header,
  footer,
  noPadding = false,
}) => {
  return (
    <div className={`bg-surface border border-border rounded-legal shadow-subtle ${className}`}>
      {header && <div className="border-b border-border px-5 py-3.5">{header}</div>}
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
      {footer && <div className="border-t border-border px-5 py-3 bg-surface-subtle/40 rounded-b-legal">{footer}</div>}
    </div>
  );
};

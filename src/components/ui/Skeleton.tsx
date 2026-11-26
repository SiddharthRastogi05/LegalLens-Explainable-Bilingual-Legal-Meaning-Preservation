import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rectangular',
}) => {
  const variantClasses = {
    text: 'h-4 w-full rounded',
    rectangular: 'rounded-legal',
    circular: 'rounded-full',
  }[variant];

  return (
    <div
      className={`animate-pulse bg-border/60 ${variantClasses} ${className}`}
      aria-hidden="true"
    />
  );
};

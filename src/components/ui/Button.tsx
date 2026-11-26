import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-1 select-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1.5 rounded-lg gap-1.5',
    md: 'text-sm px-3.5 py-2 rounded-legal gap-2',
    lg: 'text-base px-5 py-2.5 rounded-legal gap-2.5',
  }[size];

  const variantClasses = {
    primary:
      'bg-primary text-white hover:bg-primary-hover shadow-subtle border border-primary/20 active:translate-y-[0.5px]',
    secondary:
      'bg-primary-subtle text-primary hover:bg-[#E2ECE2] border border-primary-border/60 active:translate-y-[0.5px]',
    outline:
      'bg-surface text-text-primary border border-border hover:bg-surface-subtle hover:border-border-dark active:translate-y-[0.5px] shadow-subtle',
    ghost:
      'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-subtle border border-transparent',
    danger:
      'bg-status-red text-white hover:bg-[#9E453E] border border-status-red shadow-subtle',
  }[variant];

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
          <span>{children}</span>
          {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
        </>
      )}
    </button>
  );
};

import React from 'react';

export function Badge({ children, className, variant = 'default' }) {
  const variants = {
    default: 'bg-primary/10 text-primary',
    secondary: 'bg-card text-text/80',
    outline: 'border border-border text-text/80',
  };

  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
        variants[variant],
        className
      ].filter(Boolean).join(' ')}
    >
      {children}
    </span>
  );
}

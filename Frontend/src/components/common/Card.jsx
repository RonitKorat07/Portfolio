import React from 'react';

export function Card({ className, children, ...props }) {
  return (
    <div
      className={`rounded-xl border border-border bg-card shadow-sm ${className || ''}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

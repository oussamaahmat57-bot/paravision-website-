import React from 'react';

type BadgeVariant = 'navy' | 'medical' | 'cyan' | 'neutral' | 'amber';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  navy: 'bg-navy text-white border-navy',
  medical: 'bg-medical-light text-medical border-medical-soft',
  cyan: 'bg-cyanTech-light text-cyanTech-dark border-cyanTech/30',
  neutral: 'bg-surface-muted text-charcoal-muted border-surface-border',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${variantClasses[variant]} ${className}`}
  >
    {children}
  </span>
);

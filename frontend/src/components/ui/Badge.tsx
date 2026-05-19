import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'gold' | 'purple' | 'success' | 'error';
  children: ReactNode;
}

const variants = {
  default: 'bg-rose-gold/15 text-rose-gold border border-rose-gold/20',
  gold: 'bg-soft-gold/15 text-soft-gold border border-soft-gold/20',
  purple: 'bg-premium-purple/15 text-premium-purple border border-premium-purple/20',
  success: 'bg-emerald/15 text-emerald border border-emerald/20',
  error: 'bg-error/15 text-error border border-error/20',
};

export default function Badge({
  variant = 'default',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

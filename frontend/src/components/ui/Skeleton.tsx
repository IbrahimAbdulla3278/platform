import { cn } from '@/lib/utils';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'product-card';
  width?: string | number;
  height?: string | number;
  className?: string;
}

const variants: Record<string, string> = {
  text: 'h-4 w-full rounded-md',
  circular: 'rounded-full',
  rectangular: 'rounded-2xl',
  card: 'h-48 w-full rounded-2xl',
  'product-card': 'aspect-[3/4] w-full rounded-2xl',
};

export default function Skeleton({
  variant = 'rectangular',
  width,
  height,
  className,
}: SkeletonProps) {
  return (
    <div
      className={cn(
        'skeleton',
        variant !== 'circular' && variant !== 'text' && variants[variant],
        variant === 'circular' && 'rounded-full',
        variant === 'text' && 'h-4 rounded-md',
        className
      )}
      style={{
        width: width ?? (variant === 'circular' ? (height || 40) : undefined),
        height: height ?? (variant === 'circular' ? (width || 40) : undefined),
      }}
      aria-hidden="true"
    />
  );
}

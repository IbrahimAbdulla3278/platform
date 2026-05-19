'use client';

import { useState } from 'react';
import { FiStar } from 'react-icons/fi';
import { cn } from '@/lib/utils';

interface RatingProps {
  value: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (value: number) => void;
  className?: string;
}

const sizes = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-xl',
};

export default function Rating({
  value,
  count,
  size = 'md',
  interactive = false,
  onChange,
  className,
}: RatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;

  const stars = Array.from({ length: 5 }, (_, i) => {
    const starValue = i + 1;
    const filled = displayValue >= starValue;
    const halfFilled = !filled && displayValue >= starValue - 0.5;

    return (
      <button
        key={i}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onChange?.(starValue)}
        onMouseEnter={() => interactive && setHovered(starValue)}
        onMouseLeave={() => interactive && setHovered(null)}
        className={cn(
          'relative transition-colors',
          interactive
            ? 'cursor-pointer hover:scale-110'
            : 'cursor-default',
          filled || halfFilled
            ? 'text-soft-gold'
            : 'text-muted-gray/40'
        )}
      >
        <span className="relative inline-block">
          <FiStar
            size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18}
            className={cn(
              filled ? 'fill-current' : 'fill-none',
              halfFilled && 'fill-none'
            )}
          />
          {halfFilled && (
            <span className="absolute inset-0 overflow-hidden w-1/2 text-soft-gold">
              <FiStar
                size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18}
                className="fill-current"
              />
            </span>
          )}
        </span>
      </button>
    );
  });

  return (
    <div
      className={cn('inline-flex items-center gap-0.5', sizes[size], className)}
    >
      <div className="flex items-center">{stars}</div>
      {count !== undefined && (
        <span className="ml-1.5 text-xs text-muted-gray">({count})</span>
      )}
    </div>
  );
}

'use client';

import { FiMinus, FiPlus } from 'react-icons/fi';
import { cn } from '@/lib/utils';

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
}

export default function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
  className,
}: QuantitySelectorProps) {
  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl border border-white/10 bg-dark-graphite overflow-hidden',
        className
      )}
    >
      <button
        type="button"
        disabled={atMin}
        onClick={() => onChange(value - 1)}
        className={cn(
          'p-2 text-muted-gray hover:text-warm-white hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer'
        )}
      >
        <FiMinus size={14} />
      </button>
      <span className="w-10 text-center text-sm font-medium text-warm-white select-none">
        {value}
      </span>
      <button
        type="button"
        disabled={atMax}
        onClick={() => onChange(value + 1)}
        className={cn(
          'p-2 text-muted-gray hover:text-warm-white hover:bg-white/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer'
        )}
      >
        <FiPlus size={14} />
      </button>
    </div>
  );
}

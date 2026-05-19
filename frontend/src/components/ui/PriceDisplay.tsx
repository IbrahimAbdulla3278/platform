import { cn } from '@/lib/utils';

interface PriceDisplayProps {
  price: number;
  discountPrice?: number | null;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: { current: 'text-sm', original: 'text-xs', badge: 'text-[10px] px-1.5 py-0.5' },
  md: { current: 'text-lg', original: 'text-sm', badge: 'text-xs px-2 py-0.5' },
  lg: { current: 'text-2xl', original: 'text-base', badge: 'text-sm px-2.5 py-1' },
};

export default function PriceDisplay({
  price,
  discountPrice,
  currency = '₹',
  size = 'md',
  className,
}: PriceDisplayProps) {
  const hasDiscount = discountPrice != null && discountPrice < price;
  const displayPrice = hasDiscount ? discountPrice! : price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discountPrice!) / price) * 100)
    : 0;

  return (
    <div className={cn('flex items-center gap-2 flex-wrap', className)}>
      <span
        className={cn(
          'font-semibold text-warm-white',
          sizes[size].current
        )}
      >
        {currency}
        {displayPrice.toLocaleString('en-IN')}
      </span>
      {hasDiscount && (
        <>
          <span
            className={cn(
              'text-muted-gray line-through',
              sizes[size].original
            )}
          >
            {currency}
            {price.toLocaleString('en-IN')}
          </span>
          <span
            className={cn(
              'bg-error/15 text-error font-semibold rounded-full border border-error/20',
              sizes[size].badge
            )}
          >
            -{discountPercent}%
          </span>
        </>
      )}
    </div>
  );
}

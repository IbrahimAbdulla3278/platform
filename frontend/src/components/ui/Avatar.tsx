'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline';
  className?: string;
}

const sizeMap = {
  sm: { container: 'w-8 h-8', text: 'text-xs', dot: 'w-2 h-2' },
  md: { container: 'w-10 h-10', text: 'text-sm', dot: 'w-2.5 h-2.5' },
  lg: { container: 'w-14 h-14', text: 'text-lg', dot: 'w-3 h-3' },
  xl: { container: 'w-20 h-20', text: 'text-2xl', dot: 'w-3.5 h-3.5' },
};

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function Avatar({
  src,
  alt = '',
  name,
  size = 'md',
  status,
  className,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const dims = sizeMap[size];
  const showImage = src && !imgError;

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      <div
        className={cn(
          dims.container,
          'relative rounded-full overflow-hidden ring-2 ring-white/10 hover:ring-rose-gold/50 transition-all duration-300'
        )}
      >
        {showImage ? (
          <Image
            src={src!}
            alt={alt || name || 'Avatar'}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-dark-graphite text-muted-gray font-semibold">
            <span className={dims.text}>{getInitials(name)}</span>
          </div>
        )}
      </div>
      {status && (
        <span
          className={cn(
            dims.dot,
            'absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-dark-primary',
            status === 'online' ? 'bg-emerald' : 'bg-muted-gray'
          )}
        />
      )}
    </div>
  );
}

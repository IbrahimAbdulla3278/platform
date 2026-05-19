'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  glass?: boolean;
  className?: string;
  children?: ReactNode;
}

const paddings = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-7',
};

export default function Card({
  padding = 'md',
  hover = true,
  glass = true,
  className,
  children,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'rounded-2xl transition-all duration-300',
        glass &&
          'bg-dark-card/80 backdrop-blur-xl border border-white/5 shadow-lg',
        hover &&
          'hover:border-rose-gold/30 hover:shadow-xl hover:shadow-rose-gold/5 hover:-translate-y-1',
        paddings[padding],
        className
      )}
    >
      {children}
    </motion.div>
  );
}

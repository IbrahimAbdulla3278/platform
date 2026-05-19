'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '@/services/category.service';
import {
  FiMonitor,
  FiSmartphone,
  FiWatch,
  FiCamera,
  FiHeadphones,
  FiGift,
  FiGrid,
} from 'react-icons/fi';
import Skeleton from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  electronics: FiMonitor,
  phones: FiSmartphone,
  watches: FiWatch,
  cameras: FiCamera,
  audio: FiHeadphones,
  monitors: FiMonitor,
  gifts: FiGift,
  other: FiGrid,
};

const gradients = [
  'from-premium-purple/30 to-royal-blue/20',
  'from-rose-gold/30 to-soft-gold/20',
  'from-royal-blue/30 to-emerald/20',
  'from-soft-gold/30 to-rose-gold/20',
  'from-emerald/30 to-premium-purple/20',
  'from-premium-purple/30 to-soft-gold/20',
];

function CategoryCardSkeleton() {
  return (
    <div className="shrink-0 w-28 md:w-32">
      <Skeleton variant="rectangular" width={112} height={112} className="md:w-32 md:h-32" />
    </div>
  );
}

export default function CategorySection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  return (
    <section className="py-10 md:py-14">
      <div className="container-main">
        <div className="mb-7">
          <h2 className="text-xl md:text-2xl font-bold text-warm-white font-poppins">
            Shop by Category
          </h2>
          <div className="h-0.5 w-12 bg-gradient-to-r from-soft-gold to-rose-gold rounded-full mt-1.5" />
        </div>

        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-none pb-3 -mx-1.5 px-1.5"
        >
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <CategoryCardSkeleton key={i} />
              ))
            : categories?.map((cat, idx) => {
                const Icon = iconMap[cat.slug] || FiGrid;
                const grad = gradients[idx % gradients.length];
                return (
                  <Link key={cat.id} href={`/category/${cat.slug}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      className={cn(
                        'shrink-0 w-28 md:w-32 h-28 md:h-32 rounded-2xl bg-gradient-to-br border border-white/5 flex flex-col items-center justify-center gap-2 hover:border-rose-gold/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer',
                        grad
                      )}
                    >
                      <Icon size={28} />
                      <span className="text-xs font-medium text-warm-white text-center leading-tight px-1">
                        {cat.name}
                      </span>
                    </motion.div>
                  </Link>
                );
              })}
        </div>
      </div>
    </section>
  );
}

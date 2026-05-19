'use client';

import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getTrendingProducts } from '@/services/product.service';
import ProductCard from '@/components/product/ProductCard';
import Skeleton from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton variant="product-card" />
      <Skeleton variant="text" className="w-3/4" />
      <Skeleton variant="text" className="w-1/2" />
    </div>
  );
}

export default function TrendingProducts() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products', 'trending'],
    queryFn: getTrendingProducts,
  });

  return (
    <section className="py-10 md:py-14">
      <div className="container-main">
        <div className="mb-7">
          <h2 className="text-xl md:text-2xl font-bold text-warm-white font-poppins">
            Trending Now
          </h2>
          <div className="h-0.5 w-12 bg-gradient-to-r from-soft-gold to-rose-gold rounded-full mt-1.5" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products?.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}

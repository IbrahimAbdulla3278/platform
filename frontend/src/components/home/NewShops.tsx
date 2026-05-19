'use client';

import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getNewShops } from '@/services/shop.service';
import ShopCard from '@/components/shop/ShopCard';
import Skeleton from '@/components/ui/Skeleton';

function ShopCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton variant="rectangular" className="aspect-video w-full" />
      <div className="flex items-center gap-3 px-1">
        <Skeleton variant="circular" width={44} height={44} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" className="w-3/4" />
          <Skeleton variant="text" className="w-1/2" />
        </div>
      </div>
    </div>
  );
}

export default function NewShops() {
  const { data: shops, isLoading } = useQuery({
    queryKey: ['shops', 'new'],
    queryFn: getNewShops,
  });

  return (
    <section className="py-10 md:py-14">
      <div className="container-main">
        <div className="mb-7">
          <h2 className="text-xl md:text-2xl font-bold text-warm-white font-poppins">
            New on Digital City
          </h2>
          <div className="h-0.5 w-12 bg-gradient-to-r from-soft-gold to-rose-gold rounded-full mt-1.5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <ShopCardSkeleton key={i} />
              ))
            : shops?.map((shop, idx) => (
                <motion.div
                  key={shop.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <ShopCard shop={shop} newBadge />
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}

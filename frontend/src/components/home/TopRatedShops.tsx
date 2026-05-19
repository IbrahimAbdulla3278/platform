'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useQuery } from '@tanstack/react-query';
import { getTopRatedShops } from '@/services/shop.service';
import Card from '@/components/ui/Card';
import Skeleton from '@/components/ui/Skeleton';
import Rating from '@/components/ui/Rating';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

function ShopCardSkeleton() {
  return (
    <div className="shrink-0 w-48 md:w-56 space-y-3">
      <Skeleton variant="circular" width={64} height={64} className="mx-auto" />
      <Skeleton variant="text" className="w-3/4 mx-auto" />
      <Skeleton variant="text" className="w-1/2 mx-auto" />
    </div>
  );
}

export default function TopRatedShops() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: shops, isLoading } = useQuery({
    queryKey: ['shops', 'top-rated'],
    queryFn: getTopRatedShops,
  });

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = direction === 'left' ? -320 : 320;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="py-10 md:py-14">
      <div className="container-main">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-warm-white font-poppins">
              Top Rated Shops
            </h2>
            <div className="h-0.5 w-12 bg-gradient-to-r from-soft-gold to-rose-gold rounded-full mt-1.5" />
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-xl bg-dark-card/80 border border-white/10 text-muted-gray hover:text-warm-white hover:border-rose-gold/30 transition-all cursor-pointer"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-xl bg-dark-card/80 border border-white/10 text-muted-gray hover:text-warm-white hover:border-rose-gold/30 transition-all cursor-pointer"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-none pb-3 -mx-1.5 px-1.5"
        >
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <ShopCardSkeleton key={i} />
              ))
            : shops?.map((shop, idx) => (
                <motion.a
                  key={shop.id}
                  href={`/shop/${shop.slug}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="shrink-0"
                >
                  <Card
                    padding="md"
                    className="w-48 md:w-56 text-center group cursor-pointer"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-dark-graphite border-2 border-white/5 group-hover:border-rose-gold/40 transition-all overflow-hidden flex items-center justify-center mb-3">
                      {shop.logo ? (
                        <img
                          src={shop.logo}
                          alt={shop.shopName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-lg font-bold text-rose-gold">
                          {shop.shopName.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-warm-white mb-1 truncate">
                      {shop.shopName}
                    </h3>
                    <Rating value={shop.rating} count={shop.totalReviews} size="sm" />
                    <div className="flex items-center justify-center gap-2 mt-2.5">
                      <Badge variant="default">{shop.category}</Badge>
                      {shop.deliveryAvailable && (
                        <Badge variant="success">Free Delivery</Badge>
                      )}
                    </div>
                  </Card>
                </motion.a>
              ))}
        </div>
      </div>
    </section>
  );
}

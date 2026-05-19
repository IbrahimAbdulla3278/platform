'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/auth-store';
import * as userService from '@/services/user.service';
import * as productService from '@/services/product.service';
import { cn } from '@/lib/utils';
import { FiHeart, FiTrash2, FiStar, FiArrowRight } from 'react-icons/fi';

export default function WishlistPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to view your wishlist');
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const { data: wishlistIds, isLoading: idsLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: userService.getWishlist,
    enabled: isAuthenticated,
  });

  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ['wishlist-products', wishlistIds],
    queryFn: async () => {
      const results = await Promise.allSettled(
        (wishlistIds || []).map((id) => productService.getProduct(id))
      );
      return results
        .filter((r) => r.status === 'fulfilled')
        .map((r) => (r as PromiseFulfilledResult<unknown>).value) as Awaited<
          ReturnType<typeof productService.getProduct>
        >[];
    },
    enabled: !!wishlistIds && wishlistIds.length > 0,
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => userService.removeFromWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Removed from wishlist');
    },
    onError: () => toast.error('Failed to remove item'),
  });

  const isLoading = idsLoading || (wishlistIds && wishlistIds.length > 0 ? productsLoading : false);

  if (!isAuthenticated) return null;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="skeleton h-8 w-48 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-72 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!wishlistIds || wishlistIds.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-dark-card border border-white/5 flex items-center justify-center mx-auto mb-6">
            <FiHeart className="w-8 h-8 text-muted-gray" />
          </div>
          <h2 className="text-2xl font-semibold text-warm-white mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-muted-gray mb-8 max-w-sm">
            Save your favorite items here and come back to them later.
          </p>
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 gradient-gold text-dark-primary font-semibold px-6 py-3 rounded-xl hover:shadow-glow-gold transition-all"
          >
            Explore Products <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  const wishlistProducts = products || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-warm-white">
            My Wishlist
          </h1>
          <p className="text-muted-gray text-sm mt-1">
            {wishlistIds.length} saved items
          </p>
        </div>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-gray">Some items may no longer be available.</p>
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 text-rose-gold hover:text-soft-gold transition-colors mt-3"
          >
            Explore Products <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="group bg-dark-card border border-white/5 rounded-xl overflow-hidden hover:border-rose-gold/20 transition-all duration-300"
            >
              <Link href={`/product/${product.id}`}>
                <div className="aspect-square bg-dark-graphite overflow-hidden relative">
                  <img
                    src={product.images[0] || '/placeholder.svg'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      removeMutation.mutate(product.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-muted-gray hover:text-error transition-colors"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/product/${product.id}`}>
                  <p className="text-xs text-muted-gray uppercase tracking-wider">
                    {product.category}
                  </p>
                  <h3 className="font-medium text-warm-white truncate mt-0.5 group-hover:text-rose-gold transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    {product.discountPrice ? (
                      <>
                        <span className="text-rose-gold font-semibold">
                          ${product.discountPrice.toFixed(2)}
                        </span>
                        <span className="text-muted-gray text-sm line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span className="text-rose-gold font-semibold">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-soft-gold">
                    <FiStar className="w-3 h-3 fill-current" />
                    {product.ratings.toFixed(1)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

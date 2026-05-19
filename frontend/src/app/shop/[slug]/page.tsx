'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import * as shopService from '@/services/shop.service';
import * as productService from '@/services/product.service';
import { cn } from '@/lib/utils';
import {
  FiStar,
  FiMapPin,
  FiTruck,
  FiClock,
  FiPackage,
  FiSearch,
  FiChevronDown,
} from 'react-icons/fi';

function ShopSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="skeleton h-64 w-full rounded-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="skeleton w-28 h-28 rounded-2xl" />
          <div className="flex-1 space-y-3 mt-4 sm:mt-8">
            <div className="skeleton h-8 w-64" />
            <div className="skeleton h-4 w-96" />
            <div className="flex gap-4">
              <div className="skeleton h-4 w-20" />
              <div className="skeleton h-4 w-20" />
              <div className="skeleton h-4 w-20" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton h-72 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  const { data: shop, isLoading: shopLoading, error: shopError } = useQuery({
    queryKey: ['shop', slug],
    queryFn: () => shopService.getShopBySlug(slug),
    enabled: !!slug,
  });

  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['shop-products', shop?.id, selectedCategory],
    queryFn: () =>
      productService.getShopProducts(shop!.id, {
        category: selectedCategory || undefined,
      }),
    enabled: !!shop?.id,
  });

  if (shopLoading) return <ShopSkeleton />;

  if (shopError || !shop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FiPackage className="w-16 h-16 text-muted-gray mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-warm-white">Shop not found</h2>
          <p className="text-muted-gray mt-2">The shop you&apos;re looking for doesn&apos;t exist.</p>
        </div>
      </div>
    );
  }

  const products = productsData?.data || [];
  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <div
        className="h-64 w-full bg-cover bg-center relative"
        style={{
          backgroundImage: shop.banner
            ? `url(${shop.banner})`
            : 'linear-gradient(135deg, #1B1F27, #0F1115)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-dark-primary via-dark-primary/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-white/10 shrink-0 bg-dark-graphite"
          >
            {shop.logo ? (
              <img src={shop.logo} alt={shop.shopName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-gradient-gold">
                {shop.shopName.charAt(0)}
              </div>
            )}
          </motion.div>

          <div className="flex-1 min-w-0 mt-2 sm:mt-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-warm-white truncate">
              {shop.shopName}
            </h1>
            <p className="text-muted-gray mt-1 line-clamp-2">{shop.description}</p>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
              <span className="flex items-center gap-1 text-soft-gold">
                <FiStar className="w-4 h-4 fill-current" />
                {shop.rating.toFixed(1)} ({shop.totalReviews})
              </span>
              <span className="flex items-center gap-1 text-muted-gray">
                <FiPackage className="w-4 h-4" />
                {shop.totalProducts} products
              </span>
              <span className="flex items-center gap-1 text-muted-gray">
                <FiMapPin className="w-4 h-4" />
                {typeof shop.address === 'string' ? shop.address : `${shop.address.city}, ${shop.address.country}`}
              </span>
              {shop.deliveryAvailable && (
                <span className="flex items-center gap-1 text-emerald">
                  <FiTruck className="w-4 h-4" />
                  Delivery {shop.deliveryFee > 0 ? `$${shop.deliveryFee.toFixed(2)}` : 'Free'}
                </span>
              )}
              <span
                className={cn(
                  'flex items-center gap-1',
                  shop.isOpen ? 'text-emerald' : 'text-muted-gray'
                )}
              >
                <FiClock className="w-4 h-4" />
                {shop.isOpen ? 'Open' : 'Closed'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-10 mb-6">
          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-gray w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in this shop..."
              className="w-full bg-dark-graphite border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-warm-white placeholder-muted-gray/60 outline-none focus:border-rose-gold/50 transition-all"
            />
          </div>

          {categories.length > 1 && (
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-dark-graphite border border-white/10 rounded-xl px-4 py-2.5 text-sm text-soft-gray hover:border-rose-gold/30 transition-all"
              >
                {selectedCategory || 'All Categories'}
                <FiChevronDown className={cn('w-4 h-4 transition-transform', showFilters && 'rotate-180')} />
              </button>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-48 bg-dark-card border border-white/10 rounded-xl overflow-hidden z-20"
                >
                  <button
                    onClick={() => { setSelectedCategory(''); setShowFilters(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-soft-gray hover:bg-white/5 transition-colors"
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setShowFilters(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-soft-gray hover:bg-white/5 transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          )}
        </div>

        {productsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton h-72 rounded-xl" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage className="w-12 h-12 text-muted-gray mx-auto mb-3" />
            <p className="text-muted-gray">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
            {filteredProducts.map((product, idx) => (
              <motion.a
                key={product.id}
                href={`/product/${product.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="group bg-dark-card border border-white/5 rounded-xl overflow-hidden hover:border-rose-gold/20 transition-all duration-300 hover:shadow-glow-gold"
              >
                <div className="aspect-square bg-dark-graphite overflow-hidden">
                  <img
                    src={product.images[0] || '/placeholder.svg'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-warm-white truncate group-hover:text-rose-gold transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      {product.discountPrice ? (
                        <>
                          <span className="text-rose-gold font-semibold">${product.discountPrice.toFixed(2)}</span>
                          <span className="text-muted-gray text-sm line-through">${product.price.toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="text-rose-gold font-semibold">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-soft-gold">
                      <FiStar className="w-3 h-3 fill-current" />
                      {product.ratings.toFixed(1)}
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

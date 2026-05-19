'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import * as shopService from '@/services/shop.service';
import * as productService from '@/services/product.service';
import * as categoryService from '@/services/category.service';
import { cn } from '@/lib/utils';
import {
  FiArrowRight,
  FiStar,
  FiTrendingUp,
  FiCompass,
} from 'react-icons/fi';

const collections = [
  {
    title: 'Summer Collection',
    description: 'Light, elegant pieces for the season',
    gradient: 'from-rose-gold/20 to-premium-purple/20',
  },
  {
    title: 'Tech Essentials',
    description: 'Cutting-edge gadgets and accessories',
    gradient: 'from-royal-blue/20 to-premium-purple/20',
  },
  {
    title: 'Home & Living',
    description: 'Curated pieces for your space',
    gradient: 'from-emerald/20 to-soft-gold/20',
  },
];

export default function DiscoverPage() {
  const { data: topShops } = useQuery({
    queryKey: ['top-shops'],
    queryFn: shopService.getTopRatedShops,
  });

  const { data: trendingProducts } = useQuery({
    queryKey: ['trending-products'],
    queryFn: productService.getTrendingProducts,
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: categoryService.getCategories,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 gradient-purple opacity-5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-gold/10 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-6">
              <FiCompass className="w-7 h-7 text-dark-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              <span className="text-gradient-gold">Discover</span>
            </h1>
            <p className="text-muted-gray text-lg max-w-2xl mx-auto mt-4">
              Explore premium stores, trending products, and curated collections
              tailored for you.
            </p>
          </motion.div>
        </div>
      </section>

      {categories && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none">
            {categories.map((cat, idx) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.4 }}
                className="flex items-center gap-2 px-5 py-2.5 bg-dark-card border border-white/5 rounded-full text-sm text-soft-gray hover:border-rose-gold/30 hover:text-warm-white transition-all whitespace-nowrap shrink-0"
              >
                {cat.icon && <span>{cat.icon}</span>}
                {cat.name}
              </motion.button>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-warm-white flex items-center gap-2">
              <FiTrendingUp className="w-5 h-5 text-rose-gold" />
              Trending Stores
            </h2>
            <p className="text-muted-gray text-sm mt-1">Top-rated shops this month</p>
          </div>
          <Link
            href="/shops"
            className="text-sm text-rose-gold hover:text-soft-gold transition-colors flex items-center gap-1"
          >
            View All <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topShops?.slice(0, 4).map((shop, idx) => (
            <motion.a
              key={shop.id}
              href={`/shop/${shop.slug}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="group bg-dark-card border border-white/5 rounded-xl p-5 hover:border-rose-gold/20 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-dark-graphite shrink-0">
                  {shop.logo ? (
                    <img src={shop.logo} alt={shop.shopName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl font-bold text-gradient-gold">
                      {shop.shopName.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-warm-white truncate group-hover:text-rose-gold transition-colors">
                    {shop.shopName}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-soft-gold mt-0.5">
                    <FiStar className="w-3 h-3 fill-current" />
                    {shop.rating.toFixed(1)}
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-gray mt-3 line-clamp-2">
                {shop.description}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      {trendingProducts && trendingProducts.length > 0 && (
        <section className="bg-dark-card/50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-warm-white">
                  Trending Now
                </h2>
                <p className="text-muted-gray text-sm mt-1">
                  Most popular products right now
                </p>
              </div>
              <Link
                href="/products"
                className="text-sm text-rose-gold hover:text-soft-gold transition-colors flex items-center gap-1"
              >
                View All <FiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {trendingProducts.slice(0, 6).map((product, idx) => (
                <motion.a
                  key={product.id}
                  href={`/product/${product.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="group bg-dark-primary border border-white/5 rounded-xl overflow-hidden hover:border-rose-gold/20 transition-all duration-300"
                >
                  <div className="aspect-square bg-dark-graphite overflow-hidden">
                    <img
                      src={product.images[0] || '/placeholder.svg'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-muted-gray uppercase tracking-wider">
                      {product.category}
                    </p>
                    <p className="text-sm font-medium text-warm-white truncate mt-0.5 group-hover:text-rose-gold transition-colors">
                      {product.name}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-rose-gold font-semibold text-sm">
                        ${(product.discountPrice ?? product.price).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-soft-gold">
                        <FiStar className="w-3 h-3 fill-current" />
                        {product.ratings.toFixed(1)}
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-warm-white">
            Featured Collections
          </h2>
          <p className="text-muted-gray text-sm mt-1">
            Curated selections for every taste
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, idx) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={cn(
                'relative rounded-2xl overflow-hidden p-8 border border-white/5 group cursor-pointer',
                'bg-gradient-to-br',
                collection.gradient
              )}
            >
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-warm-white">
                  {collection.title}
                </h3>
                <p className="text-sm text-soft-gray mt-2">
                  {collection.description}
                </p>
                <button className="mt-4 text-sm text-rose-gold group-hover:text-soft-gold transition-colors flex items-center gap-1">
                  Explore <FiArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

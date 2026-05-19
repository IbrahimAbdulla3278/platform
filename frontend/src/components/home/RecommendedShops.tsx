'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';

const placeholderShops = [
  {
    id: '1',
    shopName: 'Luxe Electronics',
    slug: 'luxe-electronics',
    logo: null,
    category: 'Electronics',
    rating: 4.8,
    totalReviews: 342,
    deliveryAvailable: true,
  },
  {
    id: '2',
    shopName: 'Precious Gems',
    slug: 'precious-gems',
    logo: null,
    category: 'Jewelry',
    rating: 4.9,
    totalReviews: 189,
    deliveryAvailable: true,
  },
  {
    id: '3',
    shopName: 'Urban Threads',
    slug: 'urban-threads',
    logo: null,
    category: 'Fashion',
    rating: 4.7,
    totalReviews: 521,
    deliveryAvailable: false,
  },
  {
    id: '4',
    shopName: 'Home Elegance',
    slug: 'home-elegance',
    logo: null,
    category: 'Home & Living',
    rating: 4.6,
    totalReviews: 267,
    deliveryAvailable: true,
  },
];

export default function RecommendedShops() {
  return (
    <section className="py-10 md:py-14">
      <div className="container-main">
        <div className="mb-7">
          <h2 className="text-xl md:text-2xl font-bold text-warm-white font-poppins">
            Recommended for You
          </h2>
          <div className="h-0.5 w-12 bg-gradient-to-r from-soft-gold to-rose-gold rounded-full mt-1.5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {placeholderShops.map((shop, idx) => (
            <motion.a
              key={shop.id}
              href={`/shop/${shop.slug}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="group"
            >
              <Card padding="md" className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-dark-graphite border-2 border-white/5 group-hover:border-rose-gold/40 transition-all flex items-center justify-center mb-3">
                  <span className="text-lg font-bold text-rose-gold">
                    {shop.shopName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-warm-white mb-1">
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

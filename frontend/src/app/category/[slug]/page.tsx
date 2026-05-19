'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiTag, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { getProductsByCategory } from '@/services/product.service';
import { getCategories } from '@/services/category.service';
import Button from '@/components/ui/Button';
import ProductCard from '@/components/product/ProductCard';
import Skeleton from '@/components/ui/Skeleton';

const promoMessages: Record<string, string> = {
  fashion: '🔥 Fashion Frenzy! Up to 70% off on premium designer wear - Limited time offer!',
  electronics: '⚡ Electronics Mega Sale! Get up to 40% off on latest gadgets + Free shipping!',
  perfumes: '✨ Luxury Fragrance Fest! Buy 2 Get 1 Free on all premium perfumes!',
  watches: '⌚ Watch Collector\'s Deal! Up to 50% off on luxury timepieces - This week only!',
  shoes: '👟 Shoe Carnival! Flat 30% off on all styles + Extra 10% on first order!',
  jewelry: '💎 Jewelry Bonanza! Starting at 80% off - Exclusive gold & diamond collection!',
};

const categoryImages: Record<string, string> = {
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800',
  electronics: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800',
  perfumes: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
  watches: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800',
  shoes: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
  jewelry: 'https://images.unsplash.com/photo-1515562141589-677acb0d3c7b?w=800',
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const category = categories?.find((c) => c.slug === slug);
  const promoMessage = promoMessages[slug] || '🎉 Special offer on this category! Grab your deal now!';
  const promoImage = categoryImages[slug] || '';

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', 'category', slug],
    queryFn: () => getProductsByCategory(category?.name || slug),
    enabled: !!category,
  });

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-dark-card border border-white/10 flex items-center justify-center mx-auto mb-4">
            <FiTag size={32} className="text-muted-gray" />
          </div>
          <h1 className="text-2xl font-bold text-warm-white mb-2">Category Not Found</h1>
          <p className="text-muted-gray mb-6">This category doesn&apos;t exist yet.</p>
          <Link href="/">
            <Button variant="primary">
              <FiArrowLeft size={16} />
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {promoImage && (
        <div className="relative h-48 md:h-64 overflow-hidden">
          <img
            src={promoImage}
            alt={category.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-primary via-dark-primary/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl md:text-5xl font-bold text-warm-white mb-2">
                {category.name}
              </h1>
              {category.description && (
                <p className="text-soft-gray/80 text-sm md:text-base">
                  {category.description}
                </p>
              )}
            </motion.div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!promoImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-warm-white">{category.name}</h1>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-r from-rose-gold/20 via-soft-gold/10 to-dark-card border border-rose-gold/20 rounded-2xl p-4 md:p-6 mb-8 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-rose-gold/20 flex items-center justify-center shrink-0">
            <span className="text-lg">🎉</span>
          </div>
          <p className="text-sm md:text-base text-soft-gold font-medium">
            {promoMessage}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton variant="product-card" />
                <Skeleton variant="text" className="w-3/4" />
                <Skeleton variant="text" className="w-1/2" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-dark-card border border-white/5 flex items-center justify-center mx-auto mb-4">
              <FiTag size={24} className="text-muted-gray" />
            </div>
            <p className="text-muted-gray">No products in this category yet.</p>
            <p className="text-muted-gray text-sm mt-1">Check back soon for new arrivals!</p>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import * as productService from '@/services/product.service';
import * as reviewService from '@/services/review.service';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';
import { cn } from '@/lib/utils';
import {
  FiStar,
  FiShoppingCart,
  FiHeart,
  FiMinus,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiPackage,
} from 'react-icons/fi';

function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="skeleton aspect-square rounded-2xl" />
        <div className="space-y-4">
          <div className="skeleton h-8 w-3/4" />
          <div className="skeleton h-6 w-1/3" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-12 w-48 mt-6" />
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem } = useCartStore();
  const { user } = useAuthStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProduct(id),
    enabled: !!id,
  });

  const { data: reviews } = useQuery({
    queryKey: ['product-reviews', id],
    queryFn: () => reviewService.getProductReviews(id),
    enabled: !!id,
  });

  const { data: relatedProducts } = useQuery({
    queryKey: ['related-products', product?.category],
    queryFn: () => productService.getProductsByCategory(product!.category),
    enabled: !!product?.category,
  });

  if (isLoading) return <ProductSkeleton />;

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FiPackage className="w-16 h-16 text-muted-gray mx-auto mb-4" />
          <h2 className="text-2xl font-semibold">Product not found</h2>
          <p className="text-muted-gray mt-2">This product may have been removed.</p>
        </div>
      </div>
    );
  }

  const currentPrice = product.discountPrice ?? product.price;
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = async () => {
    await addItem({
      productId: product.id,
      shopId: product.shopId,
      name: product.name,
      price: currentPrice,
      quantity,
      image: product.images[0] || '',
      stock: product.stock,
    });
    toast.success('Added to cart!');
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    window.location.href = '/cart';
  };

  const handleToggleWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    toast.success('Added to wishlist!');
  };

  const reviewList = reviews || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="aspect-square rounded-2xl overflow-hidden bg-dark-card border border-white/5 mb-4">
            <img
              src={product.images[selectedImage] || '/placeholder.svg'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    'w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-200',
                    idx === selectedImage
                      ? 'border-rose-gold'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <div>
            <span className="text-xs uppercase tracking-wider text-muted-gray">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-warm-white mt-1">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-soft-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar
                  key={i}
                  className={cn(
                    'w-4 h-4',
                    i < Math.round(product.ratings) ? 'fill-current' : 'opacity-30'
                  )}
                />
              ))}
              <span className="text-sm text-muted-gray ml-2">
                {product.ratings.toFixed(1)} ({product.totalReviews} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-rose-gold">
              ${currentPrice.toFixed(2)}
            </span>
            {product.discountPrice && (
              <>
                <span className="text-lg text-muted-gray line-through">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-emerald bg-emerald/10 px-2.5 py-0.5 rounded-full">
                  -{discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-soft-gray leading-relaxed">{product.description}</p>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-dark-graphite text-muted-gray px-3 py-1 rounded-full border border-white/5"
              >
                #{tag}
              </span>
            ))}
          </div>

          {product.variants && product.variants.length > 0 && (
            <div>
              <p className="text-sm font-medium text-soft-gray mb-2">
                {product.variants[0].name}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const isSelected = selectedVariant === v.value;
                  return (
                    <button
                      key={v.value}
                      onClick={() => setSelectedVariant(v.value)}
                      disabled={v.stock !== undefined && v.stock <= 0}
                      className={cn(
                        'px-4 py-2 rounded-lg border text-sm transition-all',
                        isSelected
                          ? 'border-rose-gold bg-rose-gold/10 text-rose-gold'
                          : 'border-white/10 text-soft-gray hover:border-white/20',
                        v.stock !== undefined && v.stock <= 0 && 'opacity-40 cursor-not-allowed'
                      )}
                    >
                      {v.value}
                      {v.price && v.price !== currentPrice && (
                        <span className="ml-1 text-xs text-muted-gray">
                          (+${(v.price - currentPrice).toFixed(2)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-dark-graphite border border-white/10 rounded-xl">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:text-rose-gold transition-colors"
              >
                <FiMinus className="w-4 h-4" />
              </button>
              <span className="px-4 py-3 font-medium min-w-[3ch] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="p-3 hover:text-rose-gold transition-colors"
              >
                <FiPlus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleToggleWishlist}
              className="p-3 border border-white/10 rounded-xl text-muted-gray hover:text-rose-gold hover:border-rose-gold/30 transition-all"
            >
              <FiHeart className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex-1 gradient-gold text-dark-primary font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-glow-gold transition-all duration-200"
            >
              <FiShoppingCart className="w-5 h-5" />
              Add to Cart
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleBuyNow}
              className="flex-1 bg-dark-graphite border border-rose-gold/30 text-rose-gold font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-rose-gold/10 transition-all"
            >
              Buy Now
            </motion.button>
          </div>

          <div className="text-sm text-muted-gray flex items-center gap-2">
            <FiPackage className="w-4 h-4" />
            {product.stock > 0 ? (
              <span>
                {product.stock > 10
                  ? 'In Stock'
                  : `Only ${product.stock} left`}
              </span>
            ) : (
              <span className="text-error">Out of Stock</span>
            )}
          </div>
        </motion.div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-16"
      >
        <h2 className="text-2xl font-bold text-warm-white mb-6">
          Reviews ({reviewList.length})
        </h2>

        {reviewList.length === 0 ? (
          <div className="text-center py-12 bg-dark-card rounded-2xl border border-white/5">
            <FiStar className="w-10 h-10 text-muted-gray mx-auto mb-2" />
            <p className="text-muted-gray">No reviews yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewList.map((review) => (
              <div
                key={review.id}
                className="bg-dark-card border border-white/5 rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center text-xs font-bold text-dark-primary">
                      {review.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-warm-white">
                        {review.user.name}
                      </p>
                      <p className="text-xs text-muted-gray flex items-center gap-1">
                        <FiClock className="w-3 h-3" />
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-soft-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar
                        key={i}
                        className={cn(
                          'w-4 h-4',
                          i < review.rating ? 'fill-current' : 'opacity-30'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-soft-gray text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {relatedProducts && relatedProducts.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-warm-white mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p, idx) => (
                <motion.a
                  key={p.id}
                  href={`/product/${p.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className="group bg-dark-card border border-white/5 rounded-xl overflow-hidden hover:border-rose-gold/20 transition-all duration-300 hover:shadow-glow-gold"
                >
                  <div className="aspect-square bg-dark-graphite overflow-hidden">
                    <img
                      src={p.images[0] || '/placeholder.svg'}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-warm-white truncate group-hover:text-rose-gold transition-colors">
                      {p.name}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-rose-gold font-semibold text-sm">
                        ${(p.discountPrice ?? p.price).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-soft-gold">
                        <FiStar className="w-3 h-3 fill-current" />
                        {p.ratings.toFixed(1)}
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
          </div>
        </motion.section>
      )}
    </motion.div>
  );
}

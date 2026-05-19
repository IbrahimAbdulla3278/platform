'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { useAuthStore } from '@/store/auth-store';
import { useCartStore } from '@/store/cart-store';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import PriceDisplay from '@/components/ui/PriceDisplay';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { user, updateUser } = useAuthStore();
  const addItem = useCartStore((s) => s.addItem);
  const isWishlisted = user?.wishlist?.includes(product.id) ?? false;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error('Please sign in to add to wishlist');
      return;
    }
    const updated = isWishlisted
      ? user.wishlist.filter((id) => id !== product.id)
      : [...user.wishlist, product.id];
    updateUser({ wishlist: updated });
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await addItem({
      productId: product.id,
      shopId: product.shopId,
      name: product.name,
      price: product.discountPrice ?? product.price,
      quantity: 1,
      image: product.images[0] ?? '',
      stock: product.stock,
    });
    toast.success('Added to cart');
  };

  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const hasDiscount = !!product.discountPrice;
  const outOfStock = product.stock <= 0;

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <Card padding="none" className="overflow-hidden h-full">
        <div className="relative aspect-[3/4] bg-dark-graphite overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-dark-graphite to-dark-card">
            <img
              src={product.images[0] || `https://picsum.photos/seed/${product.id}/400/600`}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>

          <button
            onClick={handleWishlist}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer',
              isWishlisted
                ? 'bg-rose-gold/20 border-rose-gold/40 text-rose-gold'
                : 'bg-black/30 border-white/10 text-white/70 hover:text-rose-gold hover:border-rose-gold/30'
            )}
          >
            <FiHeart size={15} className={isWishlisted ? 'fill-current' : ''} />
          </button>

          {hasDiscount && (
            <Badge
              variant="error"
              className="absolute top-3 left-3"
            >
              -{discountPercent}%
            </Badge>
          )}

          {outOfStock && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <Badge variant="default" className="text-sm px-4 py-1.5">
                Out of Stock
              </Badge>
            </div>
          )}

          {!outOfStock && (
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                className="w-full py-2.5 bg-gradient-to-r from-rose-gold to-soft-gold text-dark-primary text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>

        <div className="p-3.5 space-y-1.5">
          <h3 className="text-sm font-medium text-warm-white line-clamp-2 leading-snug group-hover:text-rose-gold transition-colors">
            {product.name}
          </h3>
          <Rating value={product.ratings} count={product.totalReviews} size="sm" />
          <PriceDisplay
            price={product.price}
            discountPrice={product.discountPrice}
            size="sm"
          />
          {!outOfStock && product.stock <= 5 && (
            <p className="text-[11px] text-soft-gold">
              Only {product.stock} left
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}

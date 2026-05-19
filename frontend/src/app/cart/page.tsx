'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';
import { cn } from '@/lib/utils';
import {
  FiTrash2,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiArrowRight,
  FiTruck,
  FiPercent,
} from 'react-icons/fi';

export default function CartPage() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart, syncWithServer } =
    useCartStore();
  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    syncWithServer().finally(() => setIsLoading(false));
  }, [syncWithServer]);

  const groupedItems = items.reduce(
    (acc, item) => {
      if (!acc[item.shopId]) acc[item.shopId] = [];
      acc[item.shopId].push(item);
      return acc;
    },
    {} as Record<string, typeof items>
  );

  const deliveryFee = totalPrice >= 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + deliveryFee + tax;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="skeleton h-8 w-48 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-28 rounded-xl" />
            ))}
          </div>
          <div className="skeleton h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-dark-card border border-white/5 flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag className="w-8 h-8 text-muted-gray" />
          </div>
          <h2 className="text-2xl font-semibold text-warm-white mb-2">
            Your cart is empty
          </h2>
          <p className="text-muted-gray mb-8 max-w-sm">
            Looks like you haven&apos;t added anything yet. Explore our curated collection.
          </p>
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 gradient-gold text-dark-primary font-semibold px-6 py-3 rounded-xl hover:shadow-glow-gold transition-all"
          >
            Start Shopping <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Shopping Cart ({totalItems} items)
        </h1>
        <button
          onClick={() => {
            clearCart();
            toast.success('Cart cleared');
          }}
          className="text-sm text-muted-gray hover:text-error transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {Object.entries(groupedItems).map(([shopId, shopItems]) => (
              <motion.div
                key={shopId}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-dark-card border border-white/5 rounded-2xl overflow-hidden"
              >
                <div className="px-5 py-3 border-b border-white/5">
                  <p className="text-sm font-medium text-soft-gray">
                    {shopItems[0]?.shopId ? `Shop` : 'Store'}
                  </p>
                </div>

                {shopItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0"
                  >
                    <div className="w-20 h-20 rounded-xl bg-dark-graphite overflow-hidden shrink-0">
                      <img
                        src={item.image || '/placeholder.svg'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${item.productId}`}
                        className="text-sm font-medium text-warm-white hover:text-rose-gold transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <p className="text-rose-gold font-semibold mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center bg-dark-graphite border border-white/10 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                        className="p-2 hover:text-rose-gold transition-colors"
                      >
                        <FiMinus className="w-3 h-3" />
                      </button>
                      <span className="px-3 py-2 text-sm font-medium min-w-[2ch] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, Math.min(item.stock, item.quantity + 1))
                        }
                        className="p-2 hover:text-rose-gold transition-colors"
                      >
                        <FiPlus className="w-3 h-3" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-warm-white w-20 text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => {
                        removeItem(item.productId);
                        toast.success('Item removed');
                      }}
                      className="p-2 text-muted-gray hover:text-error transition-colors"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-dark-card border border-white/5 rounded-2xl p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-warm-white mb-5">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-soft-gray">
                <span>Subtotal</span>
                <span className="text-warm-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-soft-gray">
                <span className="flex items-center gap-1.5">
                  <FiTruck className="w-3.5 h-3.5" />
                  Delivery
                </span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald">Free</span>
                ) : (
                  <span className="text-warm-white">${deliveryFee.toFixed(2)}</span>
                )}
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-muted-gray">
                  Free delivery on orders over $100
                </p>
              )}
              <div className="flex items-center justify-between text-soft-gray">
                <span className="flex items-center gap-1.5">
                  <FiPercent className="w-3.5 h-3.5" />
                  Tax (8%)
                </span>
                <span className="text-warm-white">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-white/10 mt-4 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-warm-white">Total</span>
                <span className="text-xl font-bold text-rose-gold">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <Link
              href={isAuthenticated ? '/checkout' : '/login'}
              className="mt-6 w-full gradient-gold text-dark-primary font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-glow-gold transition-all"
            >
              Proceed to Checkout
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/discover"
              className="mt-3 w-full text-center block text-sm text-muted-gray hover:text-rose-gold transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

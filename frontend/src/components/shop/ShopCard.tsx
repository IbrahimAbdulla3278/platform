'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import type { Shop } from '@/types';
import { cn } from '@/lib/utils';

interface ShopCardProps {
  shop: Shop;
  newBadge?: boolean;
}

export default function ShopCard({ shop, newBadge }: ShopCardProps) {
  return (
    <Link href={`/shop/${shop.slug}`} className="group block">
      <Card padding="none" className="overflow-hidden h-full">
        <div className="relative aspect-video bg-dark-graphite overflow-hidden">
          {shop.banner ? (
            <img
              src={shop.banner}
              alt={shop.shopName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-dark-graphite to-dark-card" />
          )}
          {newBadge && (
            <Badge
              variant="gold"
              className="absolute top-3 left-3"
            >
              NEW
            </Badge>
          )}
          {!shop.isOpen && (
            <div className="absolute top-3 right-3">
              <Badge variant="error">Closed</Badge>
            </div>
          )}
          <div className="absolute -bottom-6 left-4">
            <div className="w-12 h-12 rounded-full bg-dark-card border-2 border-dark-primary overflow-hidden flex items-center justify-center shadow-lg">
              {shop.logo ? (
                <img
                  src={shop.logo}
                  alt={shop.shopName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold text-rose-gold">
                  {shop.shopName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 pb-4 px-4">
          <h3 className="text-sm font-semibold text-warm-white mb-0.5 truncate group-hover:text-rose-gold transition-colors">
            {shop.shopName}
          </h3>
          <p className="text-xs text-muted-gray line-clamp-2 mb-3 leading-relaxed">
            {shop.description}
          </p>
          <Rating value={shop.rating} count={shop.totalReviews} size="sm" />
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Badge variant="default">{shop.category}</Badge>
            {shop.deliveryAvailable ? (
              <Badge variant="success">
                {shop.deliveryFee === 0 ? 'Free Delivery' : `$${shop.deliveryFee}`}
              </Badge>
            ) : (
              <Badge variant="default">Pickup Only</Badge>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}

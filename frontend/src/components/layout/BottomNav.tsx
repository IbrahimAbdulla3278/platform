'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiHome, FiGrid, FiCompass, FiHeart, FiUser } from 'react-icons/fi';
import { cn } from '@/lib/utils';

const tabs = [
  { href: '/', icon: FiHome, label: 'Home' },
  { href: '/categories', icon: FiGrid, label: 'Categories' },
  { href: '/discover', icon: FiCompass, label: 'Discover' },
  { href: '/wishlist', icon: FiHeart, label: 'Wishlist' },
  { href: '/profile', icon: FiUser, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-dark-primary/90 backdrop-blur-2xl border-t border-white/5 safe-area-bottom">
      <div className="flex items-center justify-around h-16">
        {tabs.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="relative flex flex-col items-center justify-center gap-0.5 py-1 w-full"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute -top-0.5 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-rose-gold to-soft-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className={cn(
                  'transition-colors',
                  isActive ? 'text-rose-gold' : 'text-muted-gray'
                )}
              />
              <span
                className={cn(
                  'text-[10px] transition-colors',
                  isActive ? 'text-rose-gold font-medium' : 'text-muted-gray'
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

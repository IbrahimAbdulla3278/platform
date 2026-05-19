'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMenu,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiLogOut,
  FiPackage,
  FiGrid,
} from 'react-icons/fi';
import { useAuthStore } from '@/store/auth-store';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';
import SearchBar from '@/components/ui/SearchBar';
import { cn } from '@/lib/utils';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const totalItems = useCartStore((s) => s.totalItems);
  const wishlistCount = user?.wishlist?.length ?? 0;
  const { toggleMobileMenu, toggleSearch, isSearchOpen } = useUIStore();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-dark-primary/80 backdrop-blur-xl border-b border-white/5">
      <div className="container-main flex items-center justify-between h-16 md:h-18">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-muted-gray hover:text-warm-white transition-colors cursor-pointer rounded-xl hover:bg-white/5"
          >
            <FiMenu size={22} />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-gradient-gold font-poppins">
              Digital City
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <SearchBar />
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <div className="md:hidden">
            <SearchBar />
          </div>

          <Link
            href="/wishlist"
            className="relative p-2.5 text-muted-gray hover:text-warm-white transition-colors rounded-xl hover:bg-white/5"
          >
            <FiHeart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center bg-rose-gold text-white text-[9px] font-bold rounded-full">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative p-2.5 text-muted-gray hover:text-warm-white transition-colors rounded-xl hover:bg-white/5"
          >
            <FiShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center bg-rose-gold text-white text-[9px] font-bold rounded-full">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setUserMenuOpen((prev) => !prev)}
              className="p-2.5 text-muted-gray hover:text-warm-white transition-colors rounded-xl hover:bg-white/5 cursor-pointer"
            >
              <FiUser size={20} />
            </button>
            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-52 bg-dark-card/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-xl shadow-black/30 overflow-hidden"
                >
                  {isAuthenticated && user ? (
                    <div className="py-1.5">
                      <div className="px-4 py-2.5 border-b border-white/5">
                        <p className="text-sm font-medium text-warm-white truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-gray truncate">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-soft-gray hover:text-warm-white hover:bg-white/5 transition-colors"
                      >
                        <FiUser size={16} />
                        Profile
                      </Link>
                      {user.role === 'seller' && (
                        <Link
                          href="/my-shop"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-soft-gray hover:text-warm-white hover:bg-white/5 transition-colors"
                        >
                          <FiGrid size={16} />
                          My Shop
                        </Link>
                      )}
                      <Link
                        href="/orders"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-soft-gray hover:text-warm-white hover:bg-white/5 transition-colors"
                      >
                        <FiPackage size={16} />
                        Orders
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-soft-gray hover:text-error hover:bg-error/5 transition-colors cursor-pointer"
                      >
                        <FiLogOut size={16} />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 space-y-2">
                      <Link
                        href="/login"
                        onClick={() => setUserMenuOpen(false)}
                        className="block w-full text-center py-2.5 bg-gradient-to-r from-rose-gold to-soft-gold text-dark-primary font-semibold text-sm rounded-xl hover:opacity-90 transition-opacity"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => setUserMenuOpen(false)}
                        className="block w-full text-center py-2.5 border border-white/10 text-soft-gray text-sm rounded-xl hover:bg-white/5 transition-colors"
                      >
                        Register
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHome, FiGrid, FiCompass, FiHeart, FiUser, FiPackage, FiShield, FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '@/store/auth-store';
import { useUIStore } from '@/store/ui-store';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home', icon: FiHome },
  { href: '/shops', label: 'Browse Shops', icon: FiGrid },
  { href: '/discover', label: 'Discover', icon: FiCompass },
  { href: '/wishlist', label: 'Wishlist', icon: FiHeart },
  { href: '/orders', label: 'Orders', icon: FiPackage },
  { href: '/about', label: 'About Us', icon: FiShield },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, toggleMobileMenu } = useUIStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleNavClick = () => {
    toggleMobileMenu();
  };

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            onClick={toggleMobileMenu}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 bottom-0 w-72 max-w-[80vw] z-50 md:hidden bg-dark-card/95 backdrop-blur-2xl border-r border-white/5 shadow-2xl shadow-black/40"
          >
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <span className="text-lg font-bold text-gradient-gold font-poppins">
                Digital City
              </span>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-xl text-muted-gray hover:text-warm-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <FiX size={20} />
              </button>
            </div>

            {isAuthenticated && user && (
              <div className="mx-4 mt-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-dark-graphite flex items-center justify-center text-sm font-semibold text-rose-gold">
                    {user.name
                      ?.split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()
                      .slice(0, 2) || '?'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-warm-white truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-gray truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <nav className="mt-4 px-3 space-y-0.5">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={handleNavClick}
                  className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm text-soft-gray hover:text-warm-white hover:bg-white/5 transition-all"
                >
                  <Icon size={18} />
                  {label}
                </Link>
              ))}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    logout();
                    toggleMobileMenu();
                  }}
                  className="flex items-center justify-center gap-2.5 w-full py-3 rounded-xl text-sm text-soft-gray hover:text-error hover:bg-error/5 transition-colors cursor-pointer"
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              ) : (
                <div className="space-y-2.5">
                  <Link
                    href="/login"
                    onClick={handleNavClick}
                    className="block w-full text-center py-3 bg-gradient-to-r from-rose-gold to-soft-gold text-dark-primary font-semibold text-sm rounded-xl"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={handleNavClick}
                    className="block w-full text-center py-3 border border-white/10 text-soft-gray text-sm rounded-xl"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

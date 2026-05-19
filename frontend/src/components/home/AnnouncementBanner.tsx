'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiBell } from 'react-icons/fi';
import { cn } from '@/lib/utils';

const announcements = [
  {
    id: 1,
    text: '🎉 Welcome to Digital City! Get 10% off on your first order - Use code: FIRST10',
    gradient: 'from-rose-gold/20 via-soft-gold/10 to-transparent',
  },
  {
    id: 2,
    text: '⚡ Flash Sale: Luxury Fashion up to 70% off! Limited stock - Grab yours now!',
    gradient: 'from-premium-purple/20 via-royal-blue/10 to-transparent',
  },
  {
    id: 3,
    text: '🚚 Free shipping on all orders above ₹999! Shop from premium vendors today.',
    gradient: 'from-emerald/20 via-dark-card to-transparent',
  },
];

export default function AnnouncementBanner() {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  const announcement = announcements[current];

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-r transition-all duration-500',
        announcement.gradient
      )}
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcement.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center gap-2 text-sm text-warm-white/90"
          >
            <FiBell size={14} className="text-soft-gold shrink-0" />
            <span>{announcement.text}</span>
          </motion.div>
        </AnimatePresence>
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 p-1 text-muted-gray hover:text-warm-white transition-colors cursor-pointer"
        >
          <FiX size={16} />
        </button>
      </div>
    </div>
  );
}

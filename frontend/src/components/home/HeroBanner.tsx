'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface Slide {
  id: number;
  heading: string;
  subheading: string;
  cta: string;
  href: string;
  gradient: string;
}

const slides: Slide[] = [
  {
    id: 1,
    heading: 'Discover Luxury Shopping',
    subheading: 'Explore premium stores in the Digital City',
    cta: 'Explore Now',
    href: '/shops',
    gradient: 'from-premium-purple/60 via-dark-primary/80 to-dark-primary',
  },
  {
    id: 2,
    heading: 'Shop from Top Vendors',
    subheading: 'Curated collections from the best shops',
    cta: 'View Vendors',
    href: '/shops',
    gradient: 'from-rose-gold/40 via-dark-primary/80 to-dark-primary',
  },
  {
    id: 3,
    heading: 'Exclusive Deals Await',
    subheading: 'Limited-time offers from premium stores',
    cta: 'Shop Deals',
    href: '/deals',
    gradient: 'from-royal-blue/50 via-dark-primary/80 to-dark-primary',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const { heading, subheading, cta, href, gradient } = slides[current];

  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className={cn(
            'absolute inset-0 bg-gradient-to-r',
            gradient
          )}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 container-main h-full flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 font-poppins text-warm-white">
              {heading}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-soft-gray/80 mb-8 max-w-lg mx-auto">
              {subheading}
            </p>
            <Link href={href}>
              <Button size="lg" variant="primary">
                {cta}
                <FiChevronRight size={18} />
              </Button>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            className={cn(
              'rounded-full transition-all duration-300 cursor-pointer',
              idx === current
                ? 'w-8 h-2.5 bg-rose-gold shadow-glow-gold'
                : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
            )}
          />
        ))}
      </div>
    </section>
  );
}

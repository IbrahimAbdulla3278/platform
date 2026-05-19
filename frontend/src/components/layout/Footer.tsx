'use client';

import Link from 'next/link';
import { FiInstagram, FiTwitter, FiYoutube, FiLinkedin, FiSend } from 'react-icons/fi';
import Button from '@/components/ui/Button';

const footerLinks = {
  about: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Browse Shops', href: '/shops' },
    { label: 'Trending', href: '/trending' },
    { label: 'New Arrivals', href: '/new-arrivals' },
  ],
  customer: [
    { label: 'Help Center', href: '/help' },
    { label: 'Returns & Refunds', href: '/returns' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Contact Us', href: '/contact' },
  ],
};

const socialLinks = [
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiYoutube, href: '#', label: 'Youtube' },
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-secondary border-t border-white/5 pb-20 md:pb-0">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight text-gradient-gold font-poppins">
                Digital City
              </span>
            </Link>
            <p className="text-sm text-muted-gray leading-relaxed mb-6 max-w-xs">
              Discover curated luxury products from premium vendors. Your
              destination for exclusive shopping experiences.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2.5 rounded-xl bg-white/5 text-muted-gray hover:text-rose-gold hover:bg-rose-gold/10 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-warm-white mb-4">
              About
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-gray hover:text-rose-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-warm-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-gray hover:text-rose-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-warm-white mb-4">
              Customer Service
            </h4>
            <ul className="space-y-2.5 mb-6">
              {footerLinks.customer.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-gray hover:text-rose-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <h5 className="text-xs font-medium text-muted-gray uppercase tracking-wider">
                Newsletter
              </h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-dark-graphite text-warm-white placeholder:text-muted-gray text-sm rounded-xl border border-white/10 px-3.5 py-2.5 outline-none focus:border-rose-gold/40 transition-colors"
                />
                <Button size="sm" variant="primary">
                  <FiSend size={14} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-gray">
            &copy; {new Date().getFullYear()} Digital City. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-gray">
            <Link href="/privacy" className="hover:text-rose-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-rose-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

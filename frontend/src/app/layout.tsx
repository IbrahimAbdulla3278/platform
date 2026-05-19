import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from '@/providers/providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BottomNav from '@/components/layout/BottomNav';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Digital City - Premium Multi-Vendor Marketplace',
  description:
    'Discover curated luxury products from premium vendors. Experience exclusive shopping with Digital City.',
  keywords: ['luxury', 'marketplace', 'e-commerce', 'premium', 'shopping'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-dark-primary text-warm-white font-sans antialiased">
        <Providers>
          <Header />
          <div className="pt-16 md:pt-18 pb-16 md:pb-0">{children}</div>
          <Footer />
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}

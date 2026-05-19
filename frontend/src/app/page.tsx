import HeroBanner from '@/components/home/HeroBanner';
import TopRatedShops from '@/components/home/TopRatedShops';
import TrendingProducts from '@/components/home/TrendingProducts';
import CategorySection from '@/components/home/CategorySection';
import NewShops from '@/components/home/NewShops';
import RecommendedShops from '@/components/home/RecommendedShops';
import AnnouncementBanner from '@/components/home/AnnouncementBanner';

export default function Home() {
  return (
    <>
      <AnnouncementBanner />
      <HeroBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        <CategorySection />
        <TopRatedShops />
        <TrendingProducts />
        <NewShops />
        <RecommendedShops />
      </div>
    </>
  );
}

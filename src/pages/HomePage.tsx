import HomeHero from '../components/HomeHero';
import HomePerks from '../components/HomePerks';
import HomeCategoryGrid from '../components/HomeCategoryGrid';
import HomeFeatured from '../components/HomeFeatured';
import HomePromoBanner from '../components/HomePromoBanner';

export default function HomePage() {
  return (
    <div className="home">
      <HomeHero />
      <HomePerks />
      <HomeCategoryGrid />
      <HomeFeatured />
      <HomePromoBanner />
    </div>
  );
}

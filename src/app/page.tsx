// Home page - All components are in @/components/home/ folder
import HeroSection from '@/components/home/hero-section';
import MissionSection from '@/components/home/mission-section';
import ImpactStats from '@/components/home/impact-stats';
import RecentProjects from '@/components/home/recent-projects';
import GalleryPreview from '@/components/home/gallery-preview';
import CTASection from '@/components/home/cta-section';

const Home = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MissionSection />
      <ImpactStats />
      <RecentProjects />
      <GalleryPreview />
      <CTASection />
       </div>
  );
};

export default Home;


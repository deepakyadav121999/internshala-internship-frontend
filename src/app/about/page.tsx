// About page - All components are in @/components/about/ folder
import AboutHero from '@/components/about/hero-section';
import OurStory from '@/components/about/our-story';
import TeamSection from '@/components/about/team-section';
import MilestonesSection from '@/components/about/milestones-section';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <AboutHero />
      <OurStory />
      <TeamSection />
      <MilestonesSection />
    </div>
  );
};

export default About;

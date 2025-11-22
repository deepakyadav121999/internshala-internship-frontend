// Projects page - All components are in @/components/projects/ folder
import ProjectsHero from '@/components/projects/hero-section';
import ProjectsGrid from '@/components/projects/projects-grid';
import ProjectsCTA from '@/components/projects/cta-section';

const Projects = () => {
  return (
    <div className="min-h-screen bg-white">
      <ProjectsHero />
      <ProjectsGrid />
      <ProjectsCTA />
    </div>
  );
};

export default Projects;

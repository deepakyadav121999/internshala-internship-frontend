// Gallery page - All components are in @/components/gallery/ folder
import GalleryHero from '@/components/gallery/hero-section';
import GallerySections from '@/components/gallery/gallery-sections';

const Gallery = () => {
  return (
    <div className="min-h-screen bg-white">
      <GalleryHero />
      <GallerySections />
    </div>
  );
};

export default Gallery;


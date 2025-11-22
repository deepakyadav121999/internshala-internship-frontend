import Link from 'next/link';
import PhotoGallery from '@/components/gallery/photo-gallery';

const GalleryPreview = () => {
  const featuredPhotos = [
    { id: 1, src: '', alt: 'Donation event 1', title: 'Donation Drive', category: 'Donations' },
    { id: 2, src: '', alt: 'Event 1', title: 'Community Health Fair', category: 'Events' },
    { id: 3, src: '', alt: 'Project 1', title: 'School Construction', category: 'Projects' },
    { id: 4, src: '', alt: 'Volunteer 1', title: 'Volunteers in Action', category: 'Volunteers' },
    { id: 5, src: '', alt: 'Community 1', title: 'Community Meeting', category: 'Community' },
    { id: 6, src: '', alt: 'Donation event 2', title: 'Food Distribution', category: 'Donations' },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Photo Gallery</h2>
            <p className="text-xl text-gray-600">
              Explore moments from our events, projects, and community impact
            </p>
          </div>
          <Link
            href="/gallery"
            className="text-green-600 hover:text-green-700 font-semibold text-lg"
          >
            View All Photos →
          </Link>
        </div>
        <PhotoGallery photos={featuredPhotos} columns={3} />
      </div>
    </section>
  );
};

export default GalleryPreview;


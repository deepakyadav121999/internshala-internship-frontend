import PhotoGallery from '@/components/gallery/photo-gallery';

const DonationPhotos = () => {
  const donationPhotos = [
    { id: 1, src: '', alt: 'Donation event 1', title: 'Donation Drive - January 2024', category: 'Donations' },
    { id: 2, src: '', alt: 'Donation event 2', title: 'Community Donation Event', category: 'Donations' },
    { id: 3, src: '', alt: 'Donation event 3', title: 'Corporate Donation Ceremony', category: 'Donations' },
    { id: 4, src: '', alt: 'Donation event 4', title: 'School Supplies Donation', category: 'Donations' },
    { id: 5, src: '', alt: 'Donation event 5', title: 'Medical Equipment Donation', category: 'Donations' },
    { id: 6, src: '', alt: 'Donation event 6', title: 'Food Distribution Drive', category: 'Donations' },
    { id: 7, src: '', alt: 'Donation event 7', title: 'Clothing Donation Campaign', category: 'Donations' },
    { id: 8, src: '', alt: 'Donation event 8', title: 'Book Donation Program', category: 'Donations' },
    { id: 9, src: '', alt: 'Donation event 9', title: 'Fundraising Event', category: 'Donations' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Donation Events Gallery</h2>
          <p className="text-xl text-gray-600">
            See the impact of your donations through our recent events and campaigns
          </p>
        </div>
        <PhotoGallery photos={donationPhotos} columns={3} />
      </div>
    </section>
  );
};

export default DonationPhotos;


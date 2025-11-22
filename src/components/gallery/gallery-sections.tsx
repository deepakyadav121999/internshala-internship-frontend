'use client';

import { useState } from 'react';
import PhotoGallery from '@/components/gallery/photo-gallery';

const GallerySections = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Donations', 'Events', 'Projects', 'Volunteers', 'Community'];

  const allPhotos = {
    Donations: [
      { id: 1, src: '', alt: 'Donation event 1', title: 'Donation Drive - January 2024', category: 'Donations' },
      { id: 2, src: '', alt: 'Donation event 2', title: 'Community Donation Event', category: 'Donations' },
      { id: 3, src: '', alt: 'Donation event 3', title: 'Corporate Donation Ceremony', category: 'Donations' },
      { id: 4, src: '', alt: 'Donation event 4', title: 'School Supplies Donation', category: 'Donations' },
      { id: 5, src: '', alt: 'Donation event 5', title: 'Medical Equipment Donation', category: 'Donations' },
      { id: 6, src: '', alt: 'Donation event 6', title: 'Food Distribution Drive', category: 'Donations' },
    ],
    Events: [
      { id: 7, src: '', alt: 'Event 1', title: 'Annual Fundraising Gala', category: 'Events' },
      { id: 8, src: '', alt: 'Event 2', title: 'Community Health Fair', category: 'Events' },
      { id: 9, src: '', alt: 'Event 3', title: 'Environmental Awareness Day', category: 'Events' },
      { id: 10, src: '', alt: 'Event 4', title: 'Education Fair 2024', category: 'Events' },
      { id: 11, src: '', alt: 'Event 5', title: 'Volunteer Recognition Ceremony', category: 'Events' },
      { id: 12, src: '', alt: 'Event 6', title: 'Children\'s Day Celebration', category: 'Events' },
    ],
    Projects: [
      { id: 13, src: '', alt: 'Project 1', title: 'School Construction Project', category: 'Projects' },
      { id: 14, src: '', alt: 'Project 2', title: 'Water Well Installation', category: 'Projects' },
      { id: 15, src: '', alt: 'Project 3', title: 'Tree Plantation Drive', category: 'Projects' },
      { id: 16, src: '', alt: 'Project 4', title: 'Health Clinic Setup', category: 'Projects' },
      { id: 17, src: '', alt: 'Project 5', title: 'Digital Learning Center', category: 'Projects' },
      { id: 18, src: '', alt: 'Project 6', title: 'Women Skill Development', category: 'Projects' },
    ],
    Volunteers: [
      { id: 19, src: '', alt: 'Volunteer 1', title: 'Volunteers in Action', category: 'Volunteers' },
      { id: 20, src: '', alt: 'Volunteer 2', title: 'Community Service Day', category: 'Volunteers' },
      { id: 21, src: '', alt: 'Volunteer 3', title: 'Volunteer Training Session', category: 'Volunteers' },
      { id: 22, src: '', alt: 'Volunteer 4', title: 'Team Building Activity', category: 'Volunteers' },
      { id: 23, src: '', alt: 'Volunteer 5', title: 'Volunteer Appreciation', category: 'Volunteers' },
      { id: 24, src: '', alt: 'Volunteer 6', title: 'Field Work Volunteers', category: 'Volunteers' },
    ],
    Community: [
      { id: 25, src: '', alt: 'Community 1', title: 'Community Meeting', category: 'Community' },
      { id: 26, src: '', alt: 'Community 2', title: 'Village Development Program', category: 'Community' },
      { id: 27, src: '', alt: 'Community 3', title: 'Community Health Camp', category: 'Community' },
      { id: 28, src: '', alt: 'Community 4', title: 'Local Engagement Event', category: 'Community' },
      { id: 29, src: '', alt: 'Community 5', title: 'Community Celebration', category: 'Community' },
      { id: 30, src: '', alt: 'Community 6', title: 'Rural Development Initiative', category: 'Community' },
    ],
  };

  const getPhotosToShow = () => {
    if (activeCategory === 'All') {
      return Object.values(allPhotos).flat();
    }
    return allPhotos[activeCategory as keyof typeof allPhotos] || [];
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full border-2 transition-colors duration-200 font-medium ${
                activeCategory === category
                  ? 'bg-green-600 text-white border-green-600'
                  : 'border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <PhotoGallery photos={getPhotosToShow()} columns={3} />
      </div>
    </section>
  );
};

export default GallerySections;


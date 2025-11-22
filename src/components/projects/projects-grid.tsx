'use client';

import { useState } from 'react';
import Link from 'next/link';

const ProjectsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Social Welfare', 'Infrastructure'];

  const projects = [
    {
      id: 1,
      title: 'Education for All',
      category: 'Education',
      description: 'Providing quality education to underprivileged children in rural areas through scholarship programs and school infrastructure development.',
      status: 'Ongoing',
      impact: '500+ students benefited',
      photos: [
        { id: 1, src: '', alt: 'Education project photo 1', title: 'School Setup' },
        { id: 2, src: '', alt: 'Education project photo 2', title: 'Students Learning' },
        { id: 3, src: '', alt: 'Education project photo 3', title: 'Scholarship Distribution' },
      ],
    },
    {
      id: 2,
      title: 'Healthcare Access Initiative',
      category: 'Healthcare',
      description: 'Establishing mobile health clinics and organizing health camps to provide medical services to remote communities.',
      status: 'Ongoing',
      impact: '2000+ patients served',
      photos: [
        { id: 1, src: '', alt: 'Healthcare photo 1', title: 'Health Camp' },
        { id: 2, src: '', alt: 'Healthcare photo 2', title: 'Medical Checkup' },
      ],
    },
    {
      id: 3,
      title: 'Green Earth Campaign',
      category: 'Environment',
      description: 'Tree plantation drives and environmental awareness programs to combat climate change and promote sustainability.',
      status: 'Completed',
      impact: '10,000+ trees planted',
      photos: [
        { id: 1, src: '', alt: 'Environment photo 1', title: 'Tree Plantation' },
        { id: 2, src: '', alt: 'Environment photo 2', title: 'Awareness Program' },
      ],
    },
    {
      id: 4,
      title: 'Women Empowerment Program',
      category: 'Social Welfare',
      description: 'Skill development and entrepreneurship training for women to achieve financial independence and self-reliance.',
      status: 'Ongoing',
      impact: '300+ women trained',
      photos: [
        { id: 1, src: '', alt: 'Women empowerment photo 1', title: 'Training Session' },
        { id: 2, src: '', alt: 'Women empowerment photo 2', title: 'Workshop' },
      ],
    },
    {
      id: 5,
      title: 'Clean Water Initiative',
      category: 'Infrastructure',
      description: 'Installing water purification systems and wells in communities lacking access to clean drinking water.',
      status: 'Completed',
      impact: '15 villages benefited',
      photos: [
        { id: 1, src: '', alt: 'Water project photo 1', title: 'Well Installation' },
        { id: 2, src: '', alt: 'Water project photo 2', title: 'Water Purification' },
      ],
    },
    {
      id: 6,
      title: 'Digital Literacy Program',
      category: 'Education',
      description: 'Teaching computer skills and digital literacy to youth and adults to bridge the digital divide.',
      status: 'Ongoing',
      impact: '800+ individuals trained',
      photos: [
        { id: 1, src: '', alt: 'Digital literacy photo 1', title: 'Computer Training' },
        { id: 2, src: '', alt: 'Digital literacy photo 2', title: 'Students Learning' },
      ],
    },
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full border-2 transition-colors duration-200 font-medium ${
                selectedCategory === category
                  ? 'bg-green-600 text-white border-green-600'
                  : 'border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200"
            >
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 relative">
                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold ${
                    project.status === 'Ongoing'
                      ? 'bg-yellow-400 text-yellow-900'
                      : 'bg-green-400 text-green-900'
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <div className="p-6">
                <span className="text-sm text-green-600 font-semibold">{project.category}</span>
                <h3 className="text-2xl font-bold text-gray-800 mt-2 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                {/* Project Photos Preview */}
                {project.photos && project.photos.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Project Photos: {project.photos.length}</p>
                    <div className="flex gap-2">
                      {project.photos.slice(0, 3).map((photo) => (
                        <div key={photo.id} className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded"></div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 font-medium">{project.impact}</span>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-green-600 hover:text-green-700 font-semibold"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;


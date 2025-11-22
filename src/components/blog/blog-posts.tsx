'use client';

import { useState } from 'react';
import Link from 'next/link';

const BlogPosts = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Updates', 'Education', 'Healthcare', 'Environment', 'Volunteers', 'Partnerships'];

  const blogPosts = [
    {
      id: 1,
      title: 'Celebrating 15 Years of Impact',
      excerpt: 'Reflecting on our journey and the positive changes we\'ve made in communities across the region.',
      author: 'Team NGO',
      date: 'March 15, 2024',
      category: 'Updates',
      image: 'bg-gradient-to-br from-green-400 to-green-600',
    },
    {
      id: 2,
      title: 'Education Program Success Stories',
      excerpt: 'Hear from students who have benefited from our scholarship and educational support programs.',
      author: 'Education Team',
      date: 'March 10, 2024',
      category: 'Education',
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      id: 3,
      title: 'Environmental Conservation: Our Commitment',
      excerpt: 'Learn about our latest initiatives in environmental protection and sustainable practices.',
      author: 'Environment Team',
      date: 'March 5, 2024',
      category: 'Environment',
      image: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
    },
    {
      id: 4,
      title: 'Healthcare Camp: Reaching Remote Communities',
      excerpt: 'A report on our recent mobile health clinic that served over 500 patients in rural areas.',
      author: 'Healthcare Team',
      date: 'February 28, 2024',
      category: 'Healthcare',
      image: 'bg-gradient-to-br from-red-400 to-red-600',
    },
    {
      id: 5,
      title: 'Volunteer Spotlight: Making a Difference',
      excerpt: 'Meet our dedicated volunteers and learn about their inspiring contributions to our mission.',
      author: 'Volunteer Team',
      date: 'February 20, 2024',
      category: 'Volunteers',
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      id: 6,
      title: 'Partnership Announcement: New Collaboration',
      excerpt: 'We\'re excited to announce a new partnership that will help us expand our reach and impact.',
      author: 'Partnership Team',
      date: 'February 15, 2024',
      category: 'Partnerships',
      image: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
    },
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts[0];
  const regularPosts = filteredPosts.slice(1);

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

        {/* Featured Post */}
        {selectedCategory === 'All' && (
          <div className="mb-12">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className={`h-64 lg:h-auto ${featuredPost.image}`}></div>
                <div className="p-8">
                  <span className="text-sm text-green-600 font-semibold">{featuredPost.category}</span>
                  <h2 className="text-3xl font-bold text-gray-800 mt-2 mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-600 mb-4">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <span>{featuredPost.author}</span>
                      <span className="mx-2">•</span>
                      <span>{featuredPost.date}</span>
                    </div>
                    <Link
                      href={`/blog/${featuredPost.id}`}
                      className="text-green-600 hover:text-green-700 font-semibold"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-200">
              <div className={`h-48 ${post.image}`}></div>
              <div className="p-6">
                <span className="text-sm text-green-600 font-semibold">{post.category}</span>
                <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-green-600 hover:text-green-700 font-semibold"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;


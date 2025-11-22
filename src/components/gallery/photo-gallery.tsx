'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Photo {
  id: number;
  src: string;
  alt: string;
  title?: string;
  category?: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  title?: string;
  columns?: 2 | 3 | 4;
}

const PhotoGallery = ({ photos, title, columns = 3 }: PhotoGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className="w-full">
      {title && (
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{title}</h3>
      )}
      <div className={`grid ${gridCols[columns]} gap-4`}>
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="aspect-square bg-gradient-to-br from-green-400 to-green-600 relative">
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-200 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-lg font-semibold">
                  {photo.title || 'View Photo'}
                </span>
              </div>
            </div>
            {photo.title && (
              <div className="p-3 bg-white">
                <p className="text-sm font-medium text-gray-800">{photo.title}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal for full-size photo */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-white rounded-lg p-4">
              <div className="aspect-video bg-gradient-to-br from-green-400 to-green-600 rounded-lg mb-4"></div>
              {selectedPhoto.title && (
                <h4 className="text-xl font-semibold text-gray-800">{selectedPhoto.title}</h4>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;


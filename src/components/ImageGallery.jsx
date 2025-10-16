import React, { useEffect, useState } from 'react';
import ImageCard from './ImageCard';

const imagesPerLoad = 6;

// Create array of image objects using Picsum IDs from 10 to 39
const allImages = Array.from({ length: 30 }, (_, i) => ({
  id: i + 10,
  url: `https://picsum.photos/id/${i + 10}/300/200`,
}));

const ImageGallery = () => {
  const [visibleImages, setVisibleImages] = useState([]);

  const loadMoreImages = () => {
    const next = allImages.slice(visibleImages.length, visibleImages.length + imagesPerLoad);
    setVisibleImages(prev => [...prev, ...next]);
  };

  useEffect(() => {
    loadMoreImages();
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 300) {
        loadMoreImages();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleImages]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
      {visibleImages.map((img) => (
        <ImageCard key={img.id} url={img.url} />
      ))}
    </div>
  );
};

export default ImageGallery;

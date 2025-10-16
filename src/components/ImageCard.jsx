import React from 'react';

const ImageCard = ({ url }) => {
  return (
    <div className="overflow-hidden rounded-lg shadow bg-white hover:shadow-lg transition duration-300">
      <img
        src={url}
        alt="Gallery"
        loading="lazy"
        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
};

export default ImageCard;

import React from 'react';
import ScrollingContent from './ScrollingContent';
import ImageDisplay from './ImageDisplay';

function HomePage({ sections, activeImage, setActiveImage }) {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
      <ScrollingContent sections={sections} setActiveImage={setActiveImage} />
      <ImageDisplay activeImage={activeImage} />
    </div>
  );
}

export default HomePage;


import React, { Suspense } from 'react';
const ImageGallery = React.lazy(() => import('./components/ImageGallery'));

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">📸 Lazy Image Gallery</h1>
      <Suspense fallback={<div className="text-center">Loading Gallery...</div>}>
        <ImageGallery />
      </Suspense>
    </div>
  );
}

export default App;

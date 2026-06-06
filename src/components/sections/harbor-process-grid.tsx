import { useState } from 'react';
import { siteContent } from '../../lib/siteContent';

export function HarborProcessGrid() {
  const visualGallery = siteContent.visualGallery ?? { title: '', images: [] };
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const getImageSpan = (type: string) => {
    switch (type) {
      case 'panorama': return 'lg:col-span-3 lg:row-span-2';
      case 'slider': return 'lg:col-span-2 lg:row-span-2';
      case 'detail': return 'lg:col-span-1 lg:row-span-1';
      default: return 'lg:col-span-1 lg:row-span-1';
    }
  };

  return (
    <section id="process-gallery" className="section-padding bg-bg">
      <div className="container">
        <h2 className="text-display-medium text-text mb-12">
          {visualGallery.title}
        </h2>
        
        {/* Masonry-like grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {(visualGallery.images ?? []).map((image) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${getImageSpan(image.type)}`}
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
              onClick={() => {
                // Simple lightbox behavior could be added here
                console.log('Image clicked:', image.id);
              }}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              {hoveredImage === image.id && (
                <div className="absolute inset-0 bg-bg opacity-90 flex items-end p-6 transition-opacity duration-300">
                  <div>
                    <p className="text-body text-text text-sm">
                      {image.caption}
                    </p>
                    <span className="text-caption text-accent mt-2 inline-block">
                      Click to enlarge →
                    </span>
                  </div>
                </div>
              )}
              
              {/* Type indicator */}
              <div className="absolute top-4 right-4">
                <div className="text-caption text-accent bg-accent/10 px-2 py-1 rounded">
                  {image.type}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Before/After slider note */}
        <div className="mt-12 pt-8 border-t border-accent/20">
          <p className="text-caption text-text/70">
            Note: Before/after images may be presented as interactive sliders on desktop
          </p>
        </div>
      </div>
    </section>
  );
}
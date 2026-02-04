import React, { useState } from 'react';

const categories = ["All", "Vibe", "Drinks", "Exterior"];

const photos = [
  {
    category: "Vibe",
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop",
    alt: "Warm bar interior"
  },
  {
    category: "Drinks",
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop",
    alt: "Craft cocktails"
  },
  {
    category: "Vibe",
    src: "https://images.unsplash.com/photo-1572116469696-958721b7d6ca?q=80&w=800&auto=format&fit=crop",
    alt: "Bartender serving"
  },
  {
    category: "Exterior",
    src: "https://images.unsplash.com/photo-1482355347028-1295551f9242?q=80&w=800&auto=format&fit=crop",
    alt: "Winter night view"
  },
  {
    category: "Drinks",
    src: "https://images.unsplash.com/photo-1436076863939-06870fe779c2?q=80&w=800&auto=format&fit=crop",
    alt: "Pint of beer"
  },
  {
    category: "Vibe",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop",
    alt: "Live music atmosphere"
  }
];

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPhotos = activeCategory === "All" 
    ? photos 
    : photos.filter(photo => photo.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-midnight relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-gold-rush font-medium tracking-widest uppercase text-sm">Visuals</span>
          <h2 className="text-4xl font-display font-bold text-white mt-2">Gallery</h2>
        </div>

        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gold-rush text-midnight"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-lg bg-slate-800">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-display font-bold text-lg tracking-wide">{photo.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
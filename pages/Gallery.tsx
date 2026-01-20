
import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { GALLERY_ITEMS } from '../constants';
import { Maximize2, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-[#FDFBF7] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Portfolio" title="Our Furnished Spaces" />
        
        <p className="text-center text-stone-500 max-w-2xl mx-auto mb-16 font-light">
          A glimpse into some of the most beautiful homes and offices we have furnished across Ghana. Every project is unique, every design is intentional.
        </p>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item) => (
            <div 
              key={item.id} 
              className="relative group overflow-hidden rounded-xl shadow-sm cursor-pointer break-inside-avoid"
              onClick={() => setSelectedImage(item.image)}
            >
              <img src={item.image} alt={item.title} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-widest mb-1">{item.category}</span>
                <h3 className="text-white text-xl font-bold serif mb-4">{item.title}</h3>
                <div className="flex items-center text-white text-[10px] font-bold uppercase tracking-widest">
                  <Maximize2 size={14} className="mr-2" /> View Full Image
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-6 right-6 text-white hover:text-[#C5A059] transition-colors">
            <X size={32} />
          </button>
          <img src={selectedImage} alt="Large preview" className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
        </div>
      )}

      {/* Instagram Feed Link */}
      <section className="mt-24 border-t border-stone-200 pt-24 pb-12">
        <div className="text-center">
          <h3 className="text-2xl font-bold serif mb-4">Follow Our Journey</h3>
          <p className="text-stone-400 mb-8 uppercase text-xs tracking-[0.3em]">@aura_interior_ghana</p>
          <div className="flex justify-center space-x-2">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="w-12 sm:w-20 md:w-32 aspect-square bg-stone-200 overflow-hidden">
                <img src={`https://picsum.photos/400/400?random=${i}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all cursor-pointer" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;


import React from 'react';
import SectionTitle from '../components/SectionTitle';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#2D2D2D]/80"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <SectionTitle subtitle="Our Story" title="The Soul of Aura Interior" light />
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl font-bold serif mb-8 leading-tight">Elevating Living Standards Across Ghana</h2>
            <div className="space-y-6 text-stone-500 leading-relaxed font-light">
              <p>
                Founded on the belief that everyone deserves to live in a space that inspires them, Aura Interior Ghana has grown from a boutique sourcing project into a premier destination for modern furnishings in Accra.
              </p>
              <p>
                Our philosophy is simple: **Dream. Create. Live.** We help you dream of a better space, we help you create it with our curated collections, and we ensure you live in comfort for years to come.
              </p>
              <p>
                With a deep focus on craftsmanship, we partner with world-class manufacturers and local artisans to bring you pieces that are as durable as they are beautiful.
              </p>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-3xl"></div>
             <img src="https://images.unsplash.com/photo-1616486341353-c9ecff050096?auto=format&fit=crop&q=80&w=1200" className="relative z-10 rounded-3xl shadow-2xl" alt="About Aura Interior" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold serif text-[#C5A059] mb-2">500+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Homes Furnished</div>
            </div>
            <div>
              <div className="text-4xl font-bold serif text-[#C5A059] mb-2">120+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Design Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold serif text-[#C5A059] mb-2">10+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold serif text-[#C5A059] mb-2">16</div>
              <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Regions Reached</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-12 bg-white border border-stone-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
              <h3 className="text-3xl font-bold serif mb-6 text-[#C5A059]">Our Mission</h3>
              <p className="text-stone-500 leading-relaxed font-light">To redefine interior aesthetics in Ghana by providing accessible, high-quality, and modern furnishings that transform houses into homes and offices into centers of excellence.</p>
            </div>
            <div className="p-12 bg-[#2D2D2D] text-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
              <h3 className="text-3xl font-bold serif mb-6 text-[#C5A059]">Our Vision</h3>
              <p className="text-stone-300 leading-relaxed font-light">To be the most trusted and sought-after interior lifestyle brand in West Africa, recognized for our commitment to elegance, quality, and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

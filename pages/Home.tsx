
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Quote } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import StyleAssistant from '../components/StyleAssistant';
import { PRODUCTS, SERVICES, GALLERY_ITEMS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxurious Interior" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white">
            <span className="inline-block text-[#C5A059] text-xs font-bold tracking-[0.4em] uppercase mb-4 animate-in slide-in-from-bottom duration-700 delay-100">Dream • Create • Live</span>
            <h1 className="text-5xl md:text-7xl font-bold serif leading-tight mb-6 animate-in slide-in-from-bottom duration-700 delay-200">
              Premium Interior Furnishings for Modern Living
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-10 animate-in slide-in-from-bottom duration-700 delay-300 font-light leading-relaxed">
              Curated furniture and décor pieces designed to transform your Ghanaian home and office into a sanctuary of elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom duration-700 delay-400">
              <Link to="/shop" className="bg-[#C5A059] text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#b08e4d] transition-colors flex items-center justify-center group">
                Shop Collection <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-[#2D2D2D] transition-all text-center">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="Curated Collections" 
            title="Design Your Sanctuary"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative h-96 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800" alt="Living Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold serif mb-4">Living Room</h3>
                  <Link to="/shop?cat=Sofas" className="text-xs font-bold uppercase tracking-widest border-b border-[#C5A059] pb-1 hover:text-[#C5A059] transition-colors">Explore</Link>
                </div>
              </div>
            </div>
            <div className="group relative h-96 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Office Furniture" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold serif mb-4">Workspace</h3>
                  <Link to="/shop?cat=Office" className="text-xs font-bold uppercase tracking-widest border-b border-[#C5A059] pb-1 hover:text-[#C5A059] transition-colors">Explore</Link>
                </div>
              </div>
            </div>
            <div className="group relative h-96 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1577145946468-6c0f4c2989d4?auto=format&fit=crop&q=80&w=800" alt="Dining Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="text-center text-white">
                  <h3 className="text-3xl font-bold serif mb-4">Dining Area</h3>
                  <Link to="/shop?cat=Tables" className="text-xs font-bold uppercase tracking-widest border-b border-[#C5A059] pb-1 hover:text-[#C5A059] transition-colors">Explore</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            subtitle="Trending Now" 
            title="Best Sellers"
            align="left"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product) => (
              <Link key={product.id} to={`/shop/${product.id}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden mb-4 bg-stone-200">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    GHS {product.price.toLocaleString()}
                  </div>
                </div>
                <h3 className="text-lg font-bold serif group-hover:text-[#C5A059] transition-colors">{product.name}</h3>
                <p className="text-stone-500 text-xs uppercase tracking-widest mt-1">{product.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-24 bg-[#2D2D2D] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#C5A059]/5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle 
                subtitle="The Aura Way" 
                title="Craftsmanship Meets Modern Elegance"
                align="left"
                light
              />
              <p className="text-stone-400 text-lg leading-relaxed mb-8 font-light">
                At Aura Interior Ghana, we believe your surroundings dictate your state of mind. Every piece we curate is a testament to quality, durability, and timeless aesthetic.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#C5A059]/10 p-3 rounded-lg"><Star className="text-[#C5A059]" /></div>
                  <div>
                    <h4 className="font-bold serif text-xl mb-1">Curated Excellence</h4>
                    <p className="text-stone-400 text-sm">We don't just sell furniture; we curate masterpieces from around the globe.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#C5A059]/10 p-3 rounded-lg"><Quote className="text-[#C5A059]" /></div>
                  <div>
                    <h4 className="font-bold serif text-xl mb-1">Tailored Service</h4>
                    <p className="text-stone-400 text-sm">Our stylists work closely with you to understand your lifestyle and needs.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1616486341353-c9ecff050096?auto=format&fit=crop&q=80&w=800" alt="Interior Detail" className="rounded-2xl" />
              <img src="https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?auto=format&fit=crop&q=80&w=800" alt="Interior Detail" className="rounded-2xl mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <SectionTitle 
            subtitle="Our Services" 
            title="More Than Just Furnishings"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {SERVICES.map((service) => (
              <div key={service.id} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-[#FDFBF7] flex items-center justify-center rounded-full mb-6 border border-stone-100 text-[#C5A059]">
                  {service.title === 'Décor Consultation' && <Star size={32} />}
                  {service.title === 'Full Furnishing' && <ArrowRight size={32} />}
                  {service.title === 'Nationwide Delivery' && <ArrowRight size={32} />}
                  {service.title === 'Custom Sourcing' && <ArrowRight size={32} />}
                </div>
                <h3 className="text-xl font-bold serif mb-3">{service.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant */}
      <StyleAssistant />
    </div>
  );
};

export default Home;

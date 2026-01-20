
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { PRODUCTS, COLORS } from '../constants';
import { Category } from '../types';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const categories = ['All', ...Object.values(Category)];

  const filteredProducts = PRODUCTS.filter(p => {
    const categoryMatch = activeCategory === 'All' || p.category === activeCategory;
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Our Collection" title="Curated Interior Selection" align="left" />
        
        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12 border-b border-stone-200 pb-8">
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchParams(cat === 'All' ? {} : { cat });
                }}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 border ${
                  activeCategory === cat 
                  ? 'bg-[#2D2D2D] text-white border-[#2D2D2D]' 
                  : 'bg-white text-stone-500 border-stone-200 hover:border-[#C5A059]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-full py-3 pl-12 pr-6 text-sm focus:ring-1 focus:ring-[#C5A059] outline-none transition-all"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-12">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Link key={product.id} to={`/shop/${product.id}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 mb-4 rounded-sm shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm text-[#2D2D2D] shadow-sm">
                    GHS {product.price.toLocaleString()}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <button className="w-full bg-[#2D2D2D] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] transition-colors shadow-2xl">
                      View Details
                    </button>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-[0.2em] mb-1 block">{product.category}</span>
                  <h3 className="text-lg font-bold serif group-hover:text-[#C5A059] transition-colors">{product.name}</h3>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <p className="text-stone-400 text-lg serif italic">No products found matching your search.</p>
              <button onClick={() => {setActiveCategory('All'); setSearchQuery('');}} className="mt-4 text-[#C5A059] text-sm font-bold uppercase tracking-widest hover:underline">Clear Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;

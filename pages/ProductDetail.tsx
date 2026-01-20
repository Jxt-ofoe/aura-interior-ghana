
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, MessageCircle, Truck, ShieldCheck, Heart } from 'lucide-react';
import { PRODUCTS, CONTACT_INFO } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <h2 className="text-4xl font-bold serif mb-4">Product Not Found</h2>
          <p className="text-stone-500 mb-8">The product you are looking for does not exist or has been removed.</p>
          <Link to="/shop" className="bg-[#C5A059] text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    const message = encodeURIComponent(`Hi Aura Interior Ghana, I'm interested in the *${product.name}* (GHS ${product.price.toLocaleString()}). Could you provide more details?`);
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-stone-500 hover:text-[#C5A059] transition-colors text-xs font-bold uppercase tracking-widest mb-12"
        >
          <ChevronLeft size={16} className="mr-1" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-stone-100 shadow-sm">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="aspect-square bg-stone-50 rounded-md overflow-hidden border border-stone-100 cursor-pointer hover:border-[#C5A059] transition-all">
                  <img src={product.image} alt={`${product.name} thumbnail`} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <span className="text-[#C5A059] text-xs font-bold tracking-[0.3em] uppercase mb-4">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold serif mb-6 leading-tight">{product.name}</h1>
            <div className="text-3xl font-light text-[#2D2D2D] mb-8">
              GHS {product.price.toLocaleString()}
            </div>
            
            <div className="border-t border-b border-stone-100 py-8 mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Description</h3>
              <p className="text-stone-500 leading-relaxed font-light">
                {product.description}
                <br /><br />
                Aura Interior Ghana specializes in providing premium quality furnishings that bring a touch of class to your space. This piece is meticulously crafted with attention to detail, ensuring it serves both functional needs and aesthetic excellence.
              </p>
            </div>

            <div className="space-y-4 mb-12">
              <div className="flex items-center text-xs text-stone-600 space-x-2">
                <Truck size={16} className="text-[#C5A059]" />
                <span>Available for nationwide delivery in Ghana.</span>
              </div>
              <div className="flex items-center text-xs text-stone-600 space-x-2">
                <ShieldCheck size={16} className="text-[#C5A059]" />
                <span>12-month quality guarantee on all furniture.</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleOrder}
                className="flex-grow bg-[#25D366] text-white py-5 px-8 font-bold uppercase tracking-widest text-sm flex items-center justify-center space-x-3 hover:bg-[#20ba59] transition-all shadow-xl hover:-translate-y-1"
              >
                <MessageCircle size={20} fill="currentColor" />
                <span>Order via WhatsApp</span>
              </button>
              <button className="bg-stone-100 text-stone-400 p-5 hover:text-red-500 hover:bg-stone-200 transition-all rounded-sm">
                <Heart size={24} />
              </button>
            </div>

            <div className="mt-12 p-6 bg-[#FDFBF7] border border-stone-100 rounded-xl">
              <p className="text-xs font-bold uppercase tracking-widest mb-3 text-[#C5A059]">Same Day Delivery</p>
              <p className="text-stone-500 text-xs">Orders placed before 10 AM in Accra qualify for same-day delivery. Contact us for custom sizing or color requests.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

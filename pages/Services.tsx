
import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { SERVICES, CONTACT_INFO } from '../constants';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#2D2D2D] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle subtitle="What We Do" title="Comprehensive Interior Solutions" light />
        </div>
      </section>

      {/* Service Details */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1618219908412-a29a1bb7b86e' : index === 1 ? '1497366754035-f200968a6e72' : index === 2 ? '1586528116311-ad8dd3c8310d' : '1581092160562-40aa08e78837'}?auto=format&fit=crop&q=80&w=1200`} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-[#C5A059] text-3xl font-serif">0{index + 1}</span>
                  <h2 className="text-4xl font-bold serif text-[#2D2D2D]">{service.title}</h2>
                  <p className="text-stone-500 text-lg leading-relaxed font-light">
                    {service.description} Aura Interior Ghana provides high-end, tailored solutions designed to bring your vision to life. Whether you are starting from scratch or looking to refresh an existing space, our professional team is here to guide you.
                  </p>
                  <ul className="space-y-3 pt-4">
                    {['Professional standards', 'Timely delivery', 'Premium quality materials'].map((check) => (
                      <li key={check} className="flex items-center text-sm text-stone-700">
                        <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full mr-3"></div>
                        {check}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-8">
                    <Link to="/contact" className="inline-block border-b-2 border-[#C5A059] pb-1 text-xs font-bold uppercase tracking-widest hover:text-[#C5A059] transition-all">Book a Consultation</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#FDFBF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold serif mb-6">Ready to Transform Your Space?</h2>
          <p className="text-stone-500 mb-10 text-lg">Speak with our designers today and let's create something extraordinary together.</p>
          <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="bg-[#2D2D2D] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#C5A059] transition-all shadow-xl">Start Your Project</a>
        </div>
      </section>
    </div>
  );
};

export default Services;

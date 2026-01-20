
import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Mail, Instagram, Facebook, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    setTimeout(() => setIsSent(true), 1000);
  };

  return (
    <div className="bg-[#FDFBF7]">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Get In Touch" title="We'd Love to Hear From You" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold serif mb-8">Visit Our Showroom</h3>
              <p className="text-stone-500 mb-12 font-light leading-relaxed">
                Step into the world of Aura Interior Ghana. Browse our physical collections and speak with our consultants in person at our Accra location.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-white p-4 rounded-xl shadow-sm text-[#C5A059] border border-stone-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-xs tracking-widest text-stone-400 mb-1">Our Location</h4>
                    <p className="text-[#2D2D2D] font-medium">{CONTACT_INFO.address}, Atico, Accra</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-white p-4 rounded-xl shadow-sm text-[#C5A059] border border-stone-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-xs tracking-widest text-stone-400 mb-1">Call Us</h4>
                    <p className="text-[#2D2D2D] font-medium">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-white p-4 rounded-xl shadow-sm text-[#C5A059] border border-stone-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-xs tracking-widest text-stone-400 mb-1">Email Us</h4>
                    <p className="text-[#2D2D2D] font-medium">{CONTACT_INFO.email}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex space-x-4">
                <a href="#" className="p-4 bg-white rounded-full text-stone-400 hover:text-[#C5A059] hover:shadow-md transition-all border border-stone-100"><Instagram size={20} /></a>
                <a href="#" className="p-4 bg-white rounded-full text-stone-400 hover:text-[#C5A059] hover:shadow-md transition-all border border-stone-100"><Facebook size={20} /></a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-stone-100">
              {isSent ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 animate-in fade-in zoom-in duration-500">
                  <CheckCircle size={64} className="text-[#C5A059] mb-4" />
                  <h3 className="text-3xl font-bold serif">Message Sent!</h3>
                  <p className="text-stone-500">Thank you for reaching out. Our team will get back to you shortly.</p>
                  <button onClick={() => setIsSent(false)} className="text-[#C5A059] text-xs font-bold uppercase tracking-widest underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold serif mb-6">Send an Inquiry</h3>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Your Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-stone-50 border border-stone-100 rounded-lg p-4 text-sm focus:ring-1 focus:ring-[#C5A059] outline-none transition-all"
                      placeholder="Enter your name"
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-stone-50 border border-stone-100 rounded-lg p-4 text-sm focus:ring-1 focus:ring-[#C5A059] outline-none transition-all"
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Your Message</label>
                    <textarea 
                      required
                      rows={5}
                      className="w-full bg-stone-50 border border-stone-100 rounded-lg p-4 text-sm focus:ring-1 focus:ring-[#C5A059] outline-none transition-all resize-none"
                      placeholder="How can we help you transform your space?"
                      value={formState.message}
                      onChange={e => setFormState({...formState, message: e.target.value})}
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-[#C5A059] text-white py-4 rounded-lg font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 hover:bg-[#b08e4d] transition-colors"
                  >
                    <Send size={16} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[450px] w-full relative grayscale hover:grayscale-0 transition-all duration-1000">
         <iframe 
          title="Google Map"
          className="w-full h-full border-0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.9239851724036!2d-0.24584742501438997!3d5.57827829440212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf992120000001%3A0x6a0a09e0787a4b85!2sAtico%20Junction!5e0!3m2!1sen!2sgh!4v1709425000000!5m2!1sen!2sgh" 
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;

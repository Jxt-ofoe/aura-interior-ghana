
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Instagram, Facebook, Phone, MessageCircle } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Shop from './pages/Shop';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
import { CONTACT_INFO, COLORS } from './constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex-shrink-0 flex flex-col">
            <span className="text-2xl font-bold tracking-widest text-[#2D2D2D] serif uppercase">Aura Interior</span>
            <span className="text-[10px] tracking-[0.3em] text-[#C5A059] font-medium uppercase -mt-1 ml-1">Ghana</span>
          </Link>

          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  location.pathname === link.path ? 'text-[#C5A059]' : 'text-[#2D2D2D] hover:text-[#C5A059]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/shop" className="p-2 text-[#2D2D2D] hover:text-[#C5A059] transition-colors">
              <ShoppingCart size={22} />
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#2D2D2D]">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-[#2D2D2D] hover:bg-stone-50 border-b border-stone-50 last:border-none"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D2D2D] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-xl font-bold serif tracking-widest">AURA INTERIOR</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Premium furnishings and curated décor for the discerning Ghanaian home and office. Dream, Create, Live.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-stone-400 hover:text-[#C5A059] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-stone-400 hover:text-[#C5A059] transition-colors"><Facebook size={20} /></a>
              <a href={`tel:${CONTACT_INFO.phone}`} className="text-stone-400 hover:text-[#C5A059] transition-colors"><Phone size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-[#C5A059]">Quick Links</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Our Gallery</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-[#C5A059]">Categories</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li><Link to="/shop?cat=Sofas" className="hover:text-white transition-colors">Sofas</Link></li>
              <li><Link to="/shop?cat=Tables" className="hover:text-white transition-colors">Tables</Link></li>
              <li><Link to="/shop?cat=Office" className="hover:text-white transition-colors">Office</Link></li>
              <li><Link to="/shop?cat=Decor" className="hover:text-white transition-colors">Décor</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6 text-[#C5A059]">Contact</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li>{CONTACT_INFO.address}</li>
              <li>Accra, Ghana</li>
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 text-center text-xs text-stone-500 tracking-wider">
          &copy; {new Date().getFullYear()} AURA INTERIOR GHANA. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
    >
      <MessageCircle size={30} fill="currentColor" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-[#2D2D2D] text-xs font-bold py-2 px-4 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
        Chat with us on WhatsApp
      </span>
    </a>
  );
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<ProductDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;

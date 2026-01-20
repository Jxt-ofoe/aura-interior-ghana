
import React from 'react';
import { Category, Product, Service, GalleryItem } from './types';
import { Sofa, Table, Lamp, Briefcase, Sparkles, Truck, Search, ShieldCheck } from 'lucide-react';

export const COLORS = {
  beige: '#FDFBF7',
  charcoal: '#2D2D2D',
  gold: '#C5A059',
  mutedEarth: '#8B735B'
};

export const CONTACT_INFO = {
  address: '16 Agbon Close, Atico, Accra',
  phone: '026 758 8288',
  whatsapp: '233267588288',
  email: 'info@aurainteriorghana.com',
  instagram: 'aura_interior_ghana',
  facebook: 'AuraInteriorGhana'
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Velvet Sofa',
    price: 4500,
    category: Category.SOFAS,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    description: 'A luxurious 3-seater sofa upholstered in premium emerald velvet with gold-finished legs.'
  },
  {
    id: '2',
    name: 'Marble Top Dining Table',
    price: 3200,
    category: Category.TABLES,
    image: 'https://images.unsplash.com/photo-1577145946468-6c0f4c2989d4?auto=format&fit=crop&q=80&w=800',
    description: 'Genuine Carrara marble dining table with a brushed brass pedestal base.'
  },
  {
    id: '3',
    name: 'Abstract Gold Wall Art',
    price: 850,
    category: Category.DECOR,
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-painted abstract piece featuring gold leaf accents and earthy textures.'
  },
  {
    id: '4',
    name: 'Executive Walnut Desk',
    price: 2800,
    category: Category.OFFICE,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f81395018c?auto=format&fit=crop&q=80&w=800',
    description: 'Crafted from solid walnut with integrated cable management and leather inlay.'
  },
  {
    id: '5',
    name: 'Scandi Accent Chair',
    price: 1200,
    category: Category.ACCENT,
    image: 'https://images.unsplash.com/photo-1598191310641-35694b473530?auto=format&fit=crop&q=80&w=800',
    description: 'Minimalist oak-framed chair with breathable linen cushions.'
  },
  {
    id: '6',
    name: 'Arched Vanity Mirror',
    price: 650,
    category: Category.DECOR,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800',
    description: 'A timeless arched mirror with a thin charcoal gray metal frame.'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Décor Consultation',
    description: 'Expert advice on color palettes, furniture selection, and space optimization.',
    icon: 'Sparkles'
  },
  {
    id: 's2',
    title: 'Full Furnishing',
    description: 'Turnkey solutions for homes, offices, and commercial real estate projects.',
    icon: 'Briefcase'
  },
  {
    id: 's3',
    title: 'Nationwide Delivery',
    description: 'Secure and professional delivery across Ghana, with same-day options in Accra.',
    icon: 'Truck'
  },
  {
    id: 's4',
    title: 'Custom Sourcing',
    description: 'Can’t find what you need? We source unique pieces globally just for you.',
    icon: 'Search'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', image: 'https://images.unsplash.com/photo-1616486341353-c9ecff050096?auto=format&fit=crop&q=80&w=1200', title: 'Modern Living Room', category: 'Residential' },
  { id: 'g2', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200', title: 'Executive Boardroom', category: 'Office' },
  { id: 'g3', image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80&w=1200', title: 'Luxury Penthouse', category: 'Residential' },
  { id: 'g4', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200', title: 'Minimalist Studio', category: 'Accent' },
  { id: 'g5', image: 'https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?auto=format&fit=crop&q=80&w=1200', title: 'Cozy Bedroom Set', category: 'Residential' },
  { id: 'g6', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200', title: 'Creative Workspace', category: 'Office' }
];

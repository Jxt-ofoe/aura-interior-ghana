
export enum Category {
  SOFAS = 'Sofas',
  TABLES = 'Tables',
  DECOR = 'Home Décor',
  OFFICE = 'Office Furniture',
  ACCENT = 'Accent Pieces'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
}

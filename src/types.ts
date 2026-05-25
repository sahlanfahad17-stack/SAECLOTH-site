export type Category = 'T-Shirts' | 'Shirts' | 'Pants' | 'Caps & Bags' | 'Jackets';

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  sizePurchased: string;
  fitsWell: 'Sesuai' | 'Kekecilan' | 'Kebesaran';
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  images: string[];
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviewsCount: number;
  tags: string[];
  details: string[];
  stock: Record<string, number>;
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface LookbookItem {
  id: string;
  title: string;
  image: string;
  description: string;
  activeProducts: string[]; // Product IDs
}

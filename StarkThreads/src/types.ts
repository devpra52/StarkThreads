export type Category =
  | 'T-Shirts'
  | 'Oversized T-Shirts'
  | 'Shirts'
  | 'Bottoms'
  | 'Hoodies'
  | 'Sweatshirts'
  | 'Co-ords'
  | 'Shorts'
  | 'Jerseys'
  | 'Watches'
  | 'Shoes'
  | 'Sneakers'
  | 'Premium Socks';

export type Gender = 'Men' | 'Women' | 'Unisex';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'UK6' | 'UK7' | 'UK8' | 'UK9' | 'UK10' | 'UK11' | 'Free' | '28' | '30' | '32' | '34' | '36' | '38' | '40';

export type Color =
  | 'Black'
  | 'White'
  | 'Navy'
  | 'Blue'
  | 'Grey'
  | 'Brown'
  | 'Olive'
  | 'Beige'
  | 'Red'
  | 'Green'
  | 'Pink'
  | 'Yellow'
  | 'Orange'
  | 'Purple'
  | 'Maroon'
  | 'Khaki'
  | 'Silver'
  | 'Rose Gold'
  | 'Gold'
  | 'Tan'
  | 'Light Blue'
  | 'Multi';

export interface Product {
  id: string;
  name: string;
  category: Category;
  gender: Gender;
  price: number;
  mrp: number;
  description: string;
  material: string;
  sizes: Size[];
  colors: Color[];
  rating: number;
  reviewCount: number;
  images: string[];
  badges?: string[];
  inStock: boolean;
  isNewArrival?: boolean;
  frequentlyBoughtTogether?: string[];
  sku?: string;
}

export interface CartItem {
  productId: string;
  size: Size;
  color: Color;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  isDefault?: boolean;
}


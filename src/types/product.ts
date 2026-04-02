export type ProductCategory = 'roses' | 'tulips' | 'bouquets' | 'plants' | 'gifts';
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string; // URL or emoji
  category: ProductCategory;
  inStock: boolean;
  rating: number;
}
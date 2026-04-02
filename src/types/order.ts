import { Product } from './product';
export interface CartItem {
  product: Product;
  quantity: number;
}
export type OrderStatus = 'pending' | 'processing' | 'delivered' | 'cancelled';
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  deliveryAddress: string;
  recipientName: string;
  recipientPhone: string;
  note?: string;
  status: OrderStatus;
  createdAt: string;
  deliveryDate: string;
}
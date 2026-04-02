import React, { useEffect, useState, createContext } from 'react';
import { Order } from '../types/order';
interface OrderContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  getUserOrders: (userId: string) => Order[];
}
export const OrderContext = createContext<OrderContextType | undefined>(undefined);
export function OrderProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    const stored = localStorage.getItem('flower_orders');
    if (stored) {
      setOrders(JSON.parse(stored));
    }
  }, []);
  const addOrder = (order: Order) => {
    const newOrders = [order, ...orders];
    setOrders(newOrders);
    localStorage.setItem('flower_orders', JSON.stringify(newOrders));
  };
  const getUserOrders = (userId: string) => {
    return orders.filter(o => o.userId === userId);
  };
  return <OrderContext.Provider value={{
    orders,
    addOrder,
    getUserOrders
  }}>
      {children}
    </OrderContext.Provider>;
}
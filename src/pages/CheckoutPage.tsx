import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useOrders } from '../hooks/useOrders';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Order } from '../types/order';
export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    totalPrice,
    clearCart
  } = useCart();
  const {
    user
  } = useAuth();
  const {
    addOrder
  } = useOrders();
  const [formData, setFormData] = useState({
    recipientName: user?.name || '',
    recipientPhone: user?.phone || '',
    address: '',
    note: '',
    paymentMethod: 'card'
  });
  if (items.length === 0) {
    navigate('/cart');
    return null;
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: Order = {
      id: crypto.randomUUID(),
      userId: user?.id || 'guest',
      items: [...items],
      totalPrice,
      deliveryAddress: formData.address,
      recipientName: formData.recipientName,
      recipientPhone: formData.recipientPhone,
      note: formData.note,
      status: 'pending',
      createdAt: new Date().toISOString(),
      deliveryDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString() // +2 hours default
    };
    addOrder(newOrder);
    clearCart();
    // In real app, redirect to success/payment page
    alert('Buyurtmangiz qabul qilindi!');
    navigate('/profile');
  };
  return <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center">
        Buyurtmani Rasmiylashtirish
      </h1>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg space-y-8">
        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            Qabul qiluvchi
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Ism" required value={formData.recipientName} onChange={e => setFormData({
            ...formData,
            recipientName: e.target.value
          })} />
            <Input label="Telefon" required value={formData.recipientPhone} onChange={e => setFormData({
            ...formData,
            recipientPhone: e.target.value
          })} />
          </div>
        </div>

        {/* Delivery Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            Yetkazib berish
          </h3>
          <Input label="Manzil" placeholder="Toshkent sh, Chilonzor tumani..." required value={formData.address} onChange={e => setFormData({
          ...formData,
          address: e.target.value
        })} />
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Izoh (ixtiyoriy)
            </label>
            <textarea className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500" rows={3} value={formData.note} onChange={e => setFormData({
            ...formData,
            note: e.target.value
          })} />
          </div>
        </div>

        {/* Payment */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2">
            To'lov turi
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button type="button" onClick={() => setFormData({
            ...formData,
            paymentMethod: 'card'
          })} className={`p-4 rounded-xl border-2 text-center font-medium transition-all ${formData.paymentMethod === 'card' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              💳 Karta orqali
            </button>
            <button type="button" onClick={() => setFormData({
            ...formData,
            paymentMethod: 'cash'
          })} className={`p-4 rounded-xl border-2 text-center font-medium transition-all ${formData.paymentMethod === 'cash' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
              💵 Naqd pul
            </button>
          </div>
        </div>

        {/* Total */}
        <div className="bg-gray-50 p-6 rounded-xl flex justify-between items-center">
          <span className="text-lg font-medium text-gray-700">
            Jami to'lov:
          </span>
          <span className="text-2xl font-bold text-gray-900">
            {totalPrice.toLocaleString()} so'm
          </span>
        </div>

        <Button type="submit" size="lg" className="w-full rounded-xl">
          Buyurtmani tasdiqlash
        </Button>
      </form>
    </div>;
}
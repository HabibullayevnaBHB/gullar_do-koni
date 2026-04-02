import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/ui/Button';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
export function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    clearCart
  } = useCart();
  if (items.length === 0) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Savatingiz bo'sh
        </h2>
        <p className="text-gray-500 mb-8">
          Hozircha hech narsa tanlamadingiz. Katalogdan ajoyib gullarni tanlang.
        </p>
        <Link to="/flowers">
          <Button size="lg">Gullarni ko'rish</Button>
        </Link>
      </div>;
  }
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">
        Savat
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map(item => <div key={item.product.id} className="flex gap-6 p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center text-4xl shrink-0">
                {item.product.image}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {item.product.category}
                    </p>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-gray-50 text-gray-600">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 hover:bg-gray-50 text-gray-600">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-bold text-lg text-gray-900">
                    {(item.product.price * item.quantity).toLocaleString()} so'm
                  </span>
                </div>
              </div>
            </div>)}

          <div className="flex justify-end">
            <Button variant="ghost" onClick={clearCart} className="text-red-500 hover:text-red-600 hover:bg-red-50">
              Savatni tozalash
            </Button>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Buyurtma ma'lumotlari
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Mahsulotlar narxi</span>
                <span>{totalPrice.toLocaleString()} so'm</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Yetkazib berish</span>
                <span className="text-green-600 font-medium">Bepul</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between text-xl font-bold text-gray-900">
                <span>Jami</span>
                <span>{totalPrice.toLocaleString()} so'm</span>
              </div>
            </div>

            <Link to="/checkout">
              <Button size="lg" className="w-full rounded-xl">
                Rasmiylashtirish <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <p className="text-xs text-gray-400 text-center mt-4">
              Xavfsiz to'lov va 100% sifat kafolati
            </p>
          </div>
        </div>
      </div>
    </div>;
}
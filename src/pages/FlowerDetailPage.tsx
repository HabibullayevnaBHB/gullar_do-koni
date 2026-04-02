import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useCart } from '../hooks/useCart';
import { Product } from '../types/product';
import { Minus, Plus, Star, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
// Mock Data (Ideally fetched by ID)
const PRODUCTS: Product[] = [{
  id: '1',
  name: 'Qizil Atirgullar',
  description: "Sevgi va ehtiros ramzi bo'lgan 15 ta qizil atirgul. Bu guldasta eng yuqori sifatli Gollandiya atirgullaridan tayyorlangan. Har bir gul alohida tanlab olingan va maxsus o'ramda yetkaziladi. Tug'ilgan kun, uchrashuv yoki shunchaki e'tibor belgisi sifatida ajoyib tanlov.",
  price: 150000,
  image: '🌹',
  category: 'roses',
  inStock: true,
  rating: 5
}
// ... add others if needed for demo
];
export function FlowerDetailPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    addToCart
  } = useCart();
  const [quantity, setQuantity] = useState(1);
  // Find product or use mock fallback
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  if (!product) return <div>Mahsulot topilmadi</div>;
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/flowers" className="inline-flex items-center text-gray-500 hover:text-rose-500 mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Katalogga qaytish
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="bg-gray-50 rounded-3xl aspect-square flex items-center justify-center text-[200px] shadow-inner">
          {product.image}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <span className="text-rose-500 font-bold uppercase tracking-wider text-sm">
              {product.category}
            </span>
            <h1 className="text-4xl font-serif font-bold text-gray-900 mt-2 mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />)}
              </div>
              <span className="text-gray-500 text-sm">
                ({product.rating} reyting)
              </span>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          <div className="border-t border-b border-gray-100 py-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-bold text-gray-900">
                {product.price.toLocaleString()} so'm
              </span>
              {product.inStock ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Sotuvda bor
                </span> : <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                  Sotuvda yo'q
                </span>}
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50 text-gray-600">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50 text-gray-600">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button size="lg" className="flex-1 rounded-lg" onClick={handleAddToCart} disabled={!product.inStock}>
                Savatga qo'shish
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="bg-rose-50 p-2 rounded-full text-rose-500">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Tezkor yetkazish</h4>
                <p className="text-sm text-gray-500">
                  2 soat ichida yetkazamiz
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-rose-50 p-2 rounded-full text-rose-500">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Sifat kafolati</h4>
                <p className="text-sm text-gray-500">100% yangi gullar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
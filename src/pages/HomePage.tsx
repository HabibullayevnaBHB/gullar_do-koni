import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ProductGrid } from '../components/product/ProductGrid';
import { Product } from '../types/product';
import { Truck, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import oqAtirgul from "../img/oq.webp";
// Mock Data
const FEATURED_PRODUCTS: Product[] = [{
  id: '1',
  name: 'Qizil Atirgullar',
  description: "Sevgi va ehtiros ramzi bo'lgan 15 ta qizil atirgul.",
  price: 150000,
  image: '🌹',
  category: 'roses',
  inStock: true,
  rating: 5
}, {
  id: '2',
  name: 'Bahor Nafasi',
  description: 'Rang-barang lolalar guldastasi.',
  price: 120000,
  image: '🌷',
  category: 'tulips',
  inStock: true,
  rating: 4.8
}, {
  id: '3',
  name: 'Aralash Guldasta',
  description: 'Har xil turdagi yangi uzilgan gullar.',
  price: 200000,
  image: '💐',
  category: 'bouquets',
  inStock: true,
  rating: 4.9
}, {
  id: '4',
  name: 'Oq Atirgullar',
  description: 'Soflik va samimiyat ramzi.',
  price: 180000,
  image: '',
  category: 'roses',
  inStock: true,
  rating: 5
}];
export function HomePage() {
  return <div className="pb-20 space-y-20">
      {/* Hero Section */}
      <section className="relative bg-rose-50 h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1490750967868-58cb75069ed6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center"></div>
        <div className="relative z-10 w-full px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block mb-4 font-bold tracking-wider uppercase text-rose-500">
              Premium Gul Yetkazib Berish
            </span>
            <h1 className="mb-6 font-serif text-5xl font-bold leading-tight text-gray-900 md:text-7xl">
              Tuyg'ularingizni gullar bilan izhor eting
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-gray-600">
              Eng yangi va xushbo'y gullarni yaqinlaringizga yetkazib beramiz.
              Har bir guldasta o'zgacha mehr bilan tayyorlanadi.
            </p>
            <div className="flex gap-4">
              <Link to="/flowers">
                <Button size="lg" className="px-10 rounded-full">
                  Buyurtma berish
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="px-10 rounded-full">
                  Batafsil
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative Element */}
        <div className="absolute right-0 bottom-0 text-[300px] leading-none opacity-20 select-none pointer-events-none">
          🌺
        </div>
      </section>

      {/* Features */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="p-8 text-center transition-shadow bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-rose-100 text-rose-600">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="mb-3 text-xl font-bold">Tezkor Yetkazib Berish</h3>
            <p className="text-gray-500">
              Toshkent shahri bo'ylab 2 soat ichida yetkazib beramiz.
            </p>
          </div>
          <div className="p-8 text-center transition-shadow bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-100 text-emerald-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="mb-3 text-xl font-bold">100% Yangilik Kafolati</h3>
            <p className="text-gray-500">
              Gullarimiz har kuni yangi uzilgan holda keltiriladi.
            </p>
          </div>
          <div className="p-8 text-center transition-shadow bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-amber-100 text-amber-600">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="mb-3 text-xl font-bold">24/7 Xizmat</h3>
            <p className="text-gray-500">
              Istalgan vaqtda buyurtma bering, biz doim aloqadamiz.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="mb-2 font-serif text-3xl font-bold text-gray-900">
              Mashhur Guldastalar
            </h2>
            <p className="text-gray-500">
              Mijozlarimiz tomonidan eng ko'p tanlangan gullar
            </p>
          </div>
          <Link to="/flowers" className="flex items-center gap-1 font-medium text-rose-500 hover:text-rose-600">
            Barchasini ko'rish <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={FEATURED_PRODUCTS} />
      </section>

      {/* CTA Section */}
      <section className="py-20 text-white bg-gray-900">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-4xl font-bold">
            Maxsus takliflar va yangiliklar
          </h2>
          <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-400">
            Ro'yxatdan o'ting va birinchi buyurtmangiz uchun 10% chegirmaga ega
            bo'ling.
          </p>
          <Link to="/register">
            <Button size="lg" className="px-12 text-gray-900 bg-white rounded-full hover:bg-gray-100">
              Ro'yxatdan o'tish
            </Button>
          </Link>
        </div>
      </section>
    </div>;
}
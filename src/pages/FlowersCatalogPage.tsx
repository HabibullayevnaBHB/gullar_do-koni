import React, { useState } from 'react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Product, ProductCategory } from '../types/product';
import { Button } from '../components/ui/Button';
import { Search } from 'lucide-react';
import { Input } from '../components/ui/Input';
// Extended Mock Data
const PRODUCTS: Product[] = [{
  id: '1',
  name: 'Qizil Atirgullar',
  description: '15 ta qizil atirgul',
  price: 150000,
  image: '🌹',
  category: 'roses',
  inStock: true,
  rating: 5
}, {
  id: '2',
  name: 'Bahor Nafasi',
  description: 'Rang-barang lolalar',
  price: 120000,
  image: '🌷',
  category: 'tulips',
  inStock: true,
  rating: 4.8
}, {
  id: '3',
  name: 'Aralash Guldasta',
  description: 'Yangi uzilgan gullar',
  price: 200000,
  image: '💐',
  category: 'bouquets',
  inStock: true,
  rating: 4.9
}, {
  id: '4',
  name: 'Oq Atirgullar',
  description: 'Soflik ramzi',
  price: 180000,
  image: '🤍',
  category: 'roses',
  inStock: true,
  rating: 5
}, {
  id: '5',
  name: 'Pushti Piyozlar',
  description: "Noyob go'zallik",
  price: 250000,
  image: '🌸',
  category: 'plants',
  inStock: true,
  rating: 4.7
}, {
  id: '6',
  name: 'Kungaboqar',
  description: 'Quyoshli kayfiyat',
  price: 90000,
  image: '🌻',
  category: 'plants',
  inStock: true,
  rating: 4.6
}, {
  id: '7',
  name: "Sovg'a To'plami",
  description: 'Gullar va shokolad',
  price: 300000,
  image: '🎁',
  category: 'gifts',
  inStock: true,
  rating: 5
}, {
  id: '8',
  name: 'Sariq Atirgullar',
  description: "Do'stlik ramzi",
  price: 140000,
  image: '💛',
  category: 'roses',
  inStock: false,
  rating: 4.5
}];
const CATEGORIES: {
  id: ProductCategory | 'all';
  label: string;
}[] = [{
  id: 'all',
  label: 'Barchasi'
}, {
  id: 'roses',
  label: 'Atirgullar'
}, {
  id: 'tulips',
  label: 'Lolalar'
}, {
  id: 'bouquets',
  label: 'Guldastalar'
}, {
  id: 'plants',
  label: "O'simliklar"
}, {
  id: 'gifts',
  label: "Sovg'alar"
}];
export function FlowersCatalogPage() {
  const [filter, setFilter] = useState<ProductCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  return <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="mb-4 font-serif text-4xl font-bold text-gray-900">
          Bizning Gullarimiz
        </h1>
        <p className="text-lg text-gray-500">
          Har bir vaziyat uchun mos keladigan eng go'zal gullar to'plami.
        </p>
      </div>

      <div className="flex flex-col items-center justify-between gap-6 mb-10 md:flex-row">
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map(cat => <button key={cat.id} onClick={() => setFilter(cat.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat.id ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
              {cat.label}
            </button>)}
        </div>

        <div className="relative w-full md:w-72">
          <Input placeholder="Gullarni qidirish..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
          <Search className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
        </div>
      </div>

      {filteredProducts.length > 0 ? <ProductGrid products={filteredProducts} /> : <div className="py-20 text-center bg-gray-50 rounded-2xl">
          <p className="text-lg text-gray-500">
            Afsuski, hech narsa topilmadi.
          </p>
          <Button variant="ghost" onClick={() => {
        setFilter('all');
        setSearch('');
      }} className="mt-4">
            Filtrlarni tozalash
          </Button>
        </div>}
    </div>;
}





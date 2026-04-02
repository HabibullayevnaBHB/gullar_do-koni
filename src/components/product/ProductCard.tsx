import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
interface ProductCardProps {
  product: Product;
}
export function ProductCard({
  product
}: ProductCardProps) {
  const {
    addToCart
  } = useCart();
  return <Card hover className="h-full flex flex-col">
      <Link to={`/flower/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100 group">
        <div className="absolute inset-0 flex items-center justify-center text-8xl transition-transform duration-500 group-hover:scale-110">
          {product.image}
        </div>
        {!product.inStock && <div className="absolute top-2 right-2 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">
            Sotuvda yo'q
          </div>}
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-2 text-xs font-bold text-rose-500 uppercase tracking-wider">
          {product.category}
        </div>
        <Link to={`/flower/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-rose-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <span className="text-xl font-bold text-gray-900">
            {product.price.toLocaleString()} so'm
          </span>
          <Button size="sm" variant="secondary" onClick={() => addToCart(product)} disabled={!product.inStock} className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
            <ShoppingBag className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </Card>;
}
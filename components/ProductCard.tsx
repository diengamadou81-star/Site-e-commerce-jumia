'use client';

import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { Product, formatPrice } from '@/data/products';
import { useCart } from './CartContext';

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const badgeColor =
    product.badge === 'PROMO'
      ? 'bg-accent'
      : product.badge === 'NOUVEAU'
      ? 'bg-green-600'
      : 'bg-blue-600';

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.badge && (
            <span className={`absolute top-2 left-2 ${badgeColor} text-white text-[10px] font-bold px-2 py-0.5 rounded`}>
              {product.badge}
            </span>
          )}
          {product.discount > 0 && (
            <span className="absolute top-2 right-2 bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded">
              -{product.discount}%
            </span>
          )}
          {/* Add to cart overlay on hover */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-0 left-0 right-0 bg-primary text-white py-2 text-xs font-semibold flex items-center justify-center gap-1 translate-y-full group-hover:translate-y-0 transition-transform duration-200"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Ajouter au panier
          </button>
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col flex-1">
          <p className="text-xs text-gray-400 mb-1">{product.category}</p>
          <h3 className="text-sm text-gray-800 font-medium leading-tight line-clamp-2 mb-2 flex-1">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <StarRating rating={product.rating} />
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-primary font-bold text-base">{formatPrice(product.price)}</span>
            </div>
            {product.discount > 0 && (
              <span className="text-gray-400 text-xs line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          {product.freeDelivery && (
            <span className="text-green-600 text-xs mt-1.5 font-medium">🚚 Livraison gratuite</span>
          )}

          {!product.inStock && (
            <span className="text-red-500 text-xs mt-1 font-medium">Rupture de stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export { StarRating };

'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Zap, ShoppingCart } from 'lucide-react';
import { products, formatPrice } from '@/data/products';
import { useCart } from './CartContext';
import { StarRating } from './ProductCard';

function useCountdown() {
  const getTimeLeft = () => {
    const now = new Date();
    const end = new Date();
    end.setHours(23, 59, 59, 0);
    const diff = end.getTime() - now.getTime();
    if (diff <= 0) return { h: 0, m: 0, s: 0 };
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return { h, m, s };
  };

  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

const flashProducts = products.filter((p) => p.discount >= 20).slice(0, 6);

export default function FlashSale() {
  const { addToCart } = useCart();
  const { h, m, s } = useCountdown();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
    }
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-500 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-white fill-white" />
          <span className="text-white font-bold text-lg">VENTES FLASH</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-white/80 text-xs mr-1">Fin dans :</span>
          {[pad(h), pad(m), pad(s)].map((unit, i) => (
            <span key={i} className="flex items-center">
              <span className="bg-gray-900 text-white font-mono font-bold text-sm px-2 py-1 rounded min-w-[32px] text-center">
                {unit}
              </span>
              {i < 2 && <span className="text-white font-bold mx-0.5">:</span>}
            </span>
          ))}
        </div>
        <Link href="/" className="text-white text-xs underline hidden md:block">
          Voir tout →
        </Link>
      </div>

      {/* Carousel */}
      <div className="relative px-2 py-4">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-1.5 hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scroll-smooth pb-2 px-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {flashProducts.map((product) => (
            <div key={product.id} className="min-w-[180px] bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow group">
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute top-2 left-2 bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    -{product.discount}% OFF
                  </span>
                </div>
                <div className="p-2">
                  <p className="text-xs text-gray-700 font-medium line-clamp-2 mb-1">{product.name}</p>
                  <StarRating rating={product.rating} />
                  <div className="mt-1">
                    <p className="text-primary font-bold text-sm">{formatPrice(product.price)}</p>
                    <p className="text-gray-400 text-xs line-through">{formatPrice(product.originalPrice)}</p>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => addToCart(product, 1)}
                className="w-full bg-primary hover:bg-primary-dark text-white py-1.5 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Ajouter
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-1.5 hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </section>
  );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Méga Soldes Électronique',
    subtitle: 'Jusqu\'à -40% sur smartphones, laptops & accessoires',
    cta: 'Acheter maintenant',
    href: '/?category=Électronique',
    bg: 'from-orange-600 to-orange-400',
    badge: 'JUSQU\'À -40%',
    image: 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?w=700&q=80',
    accent: '#F37629',
  },
  {
    id: 2,
    title: 'Mode & Style Africain',
    subtitle: 'Robes Wax, Boubous et tenues tendance pour tous',
    cta: 'Découvrir la collection',
    href: '/?category=Mode',
    bg: 'from-purple-700 to-pink-500',
    badge: 'NOUVELLE COLLECTION',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80',
    accent: '#9C27B0',
  },
  {
    id: 3,
    title: 'Ventes Flash du Jour',
    subtitle: 'Des centaines de produits à prix cassés — offres valables 24h seulement',
    cta: 'Voir les offres',
    href: '/',
    bg: 'from-red-600 to-orange-500',
    badge: '⚡ FLASH VENTE',
    image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=700&q=80',
    accent: '#E53935',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);
  const next = () => setCurrent((current + 1) % slides.length);

  return (
    <div className="relative w-full overflow-hidden rounded-none md:rounded-lg" style={{ height: '320px' }}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <div className={`w-full h-full bg-gradient-to-r ${slide.bg} flex items-center`}>
            <div className="flex-1 px-8 md:px-16 z-20">
              <span className="inline-block bg-white text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ color: slide.accent }}>
                {slide.badge}
              </span>
              <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight mb-2 max-w-md">
                {slide.title}
              </h2>
              <p className="text-white/90 text-sm md:text-base mb-5 max-w-sm">
                {slide.subtitle}
              </p>
              <Link
                href={slide.href}
                className="inline-block bg-white text-gray-900 font-bold px-6 py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                {slide.cta} →
              </Link>
            </div>
            <div className="hidden md:block w-64 h-full relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover opacity-40"
              />
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-1.5 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-1.5 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${i === current ? 'bg-white w-6 h-2' : 'bg-white/50 w-2 h-2'}`}
          />
        ))}
      </div>
    </div>
  );
}

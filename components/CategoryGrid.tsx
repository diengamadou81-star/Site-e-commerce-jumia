'use client';

import Link from 'next/link';
import { categories } from '@/data/products';

export default function CategoryGrid() {
  return (
    <section className="bg-white rounded-lg shadow-sm p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Parcourir par catégorie</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={`/?category=${encodeURIComponent(cat.name)}`}
            className="flex flex-col items-center gap-2 min-w-[80px] group"
          >
            <div className="w-16 h-16 rounded-full bg-orange-50 group-hover:bg-orange-100 flex items-center justify-center text-3xl transition-colors border-2 border-transparent group-hover:border-primary">
              {cat.icon}
            </div>
            <span className="text-xs text-gray-600 group-hover:text-primary font-medium text-center leading-tight whitespace-nowrap">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

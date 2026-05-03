'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import HeroBanner from '@/components/HeroBanner';
import CategoryGrid from '@/components/CategoryGrid';
import FlashSale from '@/components/FlashSale';
import ProductGrid from '@/components/ProductGrid';
import { products, Product } from '@/data/products';
import { TrendingUp, Star, Package } from 'lucide-react';

function HomeContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || '';

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [activeCategory, setActiveCategory] = useState('Tous');

  useEffect(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (categoryFilter && categoryFilter !== 'Toutes') {
      result = result.filter((p) => p.category === categoryFilter);
      setActiveCategory(categoryFilter);
    }

    setFilteredProducts(result);
  }, [searchQuery, categoryFilter]);

  const isFiltered = searchQuery || (categoryFilter && categoryFilter !== 'Toutes');
  const featured = products.slice(0, 12);
  const bestSellers = products.filter((p) => p.badge === 'TOP VENTE' || p.reviews > 200);

  const categories = ['Tous', 'Électronique', 'Mode', 'Maison', 'Beauté', 'Sport'];

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'Tous') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === cat));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-6">
      {/* Hero */}
      {!isFiltered && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <HeroBanner />
          </div>
          <div className="hidden lg:flex flex-col gap-3">
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-4 text-white flex-1 flex flex-col justify-end cursor-pointer hover:opacity-90 transition-opacity" style={{ minHeight: '148px' }}>
              <p className="text-xs font-semibold opacity-80 mb-1">LIVRAISON EXPRESS</p>
              <p className="font-bold text-base leading-tight">En 24h dans votre ville</p>
              <p className="text-xs opacity-80 mt-1">Dakar · Abidjan · Accra</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-4 text-white flex-1 flex flex-col justify-end cursor-pointer hover:opacity-90 transition-opacity" style={{ minHeight: '148px' }}>
              <p className="text-xs font-semibold opacity-80 mb-1">PAIEMENT MOBILE</p>
              <p className="font-bold text-base leading-tight">MTN · Orange · Wave</p>
              <p className="text-xs opacity-80 mt-1">Paiement en toute sécurité</p>
            </div>
          </div>
        </div>
      )}

      {/* Search results header */}
      {isFiltered && (
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">
            {searchQuery ? `Résultats pour "${searchQuery}"` : `Catégorie : ${categoryFilter}`}
          </h2>
          <p className="text-sm text-gray-500">{filteredProducts.length} produit(s) trouvé(s)</p>
        </div>
      )}

      {/* Category Grid */}
      {!isFiltered && <CategoryGrid />}

      {/* Flash Sale */}
      {!isFiltered && <FlashSale />}

      {/* Filtered Results */}
      {isFiltered ? (
        <section className="bg-white rounded-lg p-4 shadow-sm">
          <ProductGrid products={filteredProducts} columns={4} />
        </section>
      ) : (
        <>
          {/* Featured Products */}
          <section className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-gray-800">Produits en Vedette</h2>
              </div>
              {/* Category filter tabs */}
              <div className="hidden md:flex items-center gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      activeCategory === cat
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4">
              <ProductGrid
                products={activeCategory === 'Tous' ? featured : filteredProducts.slice(0, 12)}
                columns={4}
              />
            </div>
          </section>

          {/* Promo Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-green-600 to-teal-500 rounded-lg p-6 text-white flex items-center justify-between cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <p className="text-sm opacity-80 mb-1">OFFRE SPÉCIALE</p>
                <p className="text-xl font-bold mb-1">Mode Africaine</p>
                <p className="text-sm opacity-90">Wax, Boubous, Pagnes...</p>
                <button className="mt-3 bg-white text-green-700 font-bold px-4 py-1.5 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  Découvrir
                </button>
              </div>
              <span className="text-6xl">👗</span>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-500 rounded-lg p-6 text-white flex items-center justify-between cursor-pointer hover:opacity-95 transition-opacity">
              <div>
                <p className="text-sm opacity-80 mb-1">NOUVEAUTÉS</p>
                <p className="text-xl font-bold mb-1">High-Tech & Gadgets</p>
                <p className="text-sm opacity-90">Smartphones, laptops, audio</p>
                <button className="mt-3 bg-white text-blue-700 font-bold px-4 py-1.5 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                  Explorer
                </button>
              </div>
              <span className="text-6xl">📱</span>
            </div>
          </div>

          {/* Best Sellers */}
          <section className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-gray-800">Meilleures Ventes</h2>
              <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full ml-2">Tendance</span>
            </div>
            <div className="p-4">
              <ProductGrid products={bestSellers.slice(0, 8)} columns={4} />
            </div>
          </section>

          {/* Testimonials / Trust */}
          <section className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 text-center mb-6">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 inline mr-2" />
              Ce que disent nos clients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Aminata S.', city: 'Dakar', text: 'Livraison ultra rapide en 24h ! Produits conformes à la description. Je recommande vivement JumiClone.', stars: 5 },
                { name: 'Kwame A.', city: 'Accra', text: 'Paiement via Mobile Money très pratique. Le suivi de commande est excellent. Très satisfait !', stars: 5 },
                { name: 'Fatou D.', city: 'Abidjan', text: 'Le service client est réactif et professionnel. Ma robe Wax était exactement comme sur la photo.', stars: 4 },
              ].map((review, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-0.5 mb-2">
                    {Array.from({ length: review.stars }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-3 italic">&ldquo;{review.text}&rdquo;</p>
                  <p className="text-sm font-semibold text-gray-800">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.city}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Chargement...</div>}>
      <HomeContent />
    </Suspense>
  );
}

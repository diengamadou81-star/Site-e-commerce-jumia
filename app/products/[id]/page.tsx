'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { ShoppingCart, Zap, Truck, Shield, RefreshCw, Star, ChevronRight, Minus, Plus } from 'lucide-react';
import { getProductById, getSimilarProducts, formatPrice, products } from '@/data/products';
import { useCart } from '@/components/CartContext';
import { StarRating } from '@/components/ProductCard';
import ProductGrid from '@/components/ProductGrid';

const mockReviews = [
  { name: 'Kofi M.', city: 'Accra', rating: 5, date: '12 Avr 2024', text: 'Produit excellent, conforme à la description. Livraison en 2 jours. Très satisfait !' },
  { name: 'Fatima B.', city: 'Dakar', rating: 4, date: '8 Mar 2024', text: 'Bon produit rapport qualité/prix. L\'emballage était parfait. Je recommande.' },
  { name: 'Emmanuel N.', city: 'Lagos', rating: 5, date: '15 Fév 2024', text: 'Superbe ! Exactement comme sur la photo. Service client très réactif.' },
];

export default function ProductPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = getProductById(id);
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    notFound();
  }

  const similar = getSimilarProducts(product, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const savings = product.originalPrice - product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-primary">Accueil</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-800 line-clamp-1">{product.name}</span>
      </nav>

      {/* Main Product */}
      <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === activeImage ? 'border-primary' : 'border-gray-200'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 ${
                product.badge === 'PROMO' ? 'bg-red-100 text-red-600' :
                product.badge === 'NOUVEAU' ? 'bg-green-100 text-green-600' :
                'bg-blue-100 text-blue-600'
              }`}>
                {product.badge}
              </span>
            )}

            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} />
              <span className="text-sm text-gray-600 font-medium">{product.rating}/5</span>
              <span className="text-sm text-gray-400">({product.reviews} avis)</span>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-bold text-primary">{formatPrice(product.price)}</span>
                {product.discount > 0 && (
                  <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </div>
              {product.discount > 0 && (
                <div className="flex items-center gap-2">
                  <span className="bg-accent text-white text-sm font-bold px-2 py-0.5 rounded">
                    -{product.discount}%
                  </span>
                  <span className="text-green-600 text-sm font-medium">
                    Vous économisez {formatPrice(savings)}
                  </span>
                </div>
              )}
            </div>

            {/* Stock */}
            <div className="mb-4">
              {product.inStock ? (
                <span className="text-green-600 font-semibold text-sm">✓ En stock — Expédié sous 24h</span>
              ) : (
                <span className="text-red-500 font-semibold text-sm">✗ Rupture de stock</span>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-sm font-medium text-gray-700">Quantité :</span>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-2 font-semibold min-w-[48px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-colors ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-primary hover:bg-primary-dark text-white'
                } disabled:bg-gray-300 disabled:cursor-not-allowed`}
              >
                <ShoppingCart className="w-5 h-5" />
                {addedToCart ? '✓ Ajouté au panier !' : 'Ajouter au panier'}
              </button>
              <Link
                href="/checkout"
                onClick={() => addToCart(product, quantity)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm bg-orange-100 text-primary hover:bg-orange-200 border border-primary transition-colors"
              >
                <Zap className="w-5 h-5" />
                Acheter maintenant
              </Link>
            </div>

            {/* Delivery Info */}
            <div className="space-y-2 border-t border-gray-100 pt-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="w-4 h-4 text-primary shrink-0" />
                <span>
                  {product.freeDelivery
                    ? 'Livraison GRATUITE · Arrive dans 24-48h'
                    : 'Livraison standard 1 500 FCFA · Arrives dans 2-3 jours'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span>Paiement 100% sécurisé · SSL 256-bit</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <RefreshCw className="w-4 h-4 text-primary shrink-0" />
                <span>Retour gratuit sous 30 jours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm mt-4">
        <div className="flex border-b border-gray-100">
          {(['description', 'specs', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3.5 text-sm font-medium transition-colors capitalize border-b-2 ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab === 'description' ? 'Description' : tab === 'specs' ? 'Caractéristiques' : `Avis (${product.reviews})`}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'description' && (
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {product.specs.map((spec, i) => {
                const [key, value] = spec.split(':');
                return (
                  <div key={i} className={`flex py-2 px-3 text-sm rounded ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <span className="font-medium text-gray-700 w-44 shrink-0">{key}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {/* Summary */}
              <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-lg mb-4">
                <div className="text-center">
                  <p className="text-5xl font-bold text-gray-900">{product.rating}</p>
                  <StarRating rating={product.rating} />
                  <p className="text-xs text-gray-400 mt-1">{product.reviews} avis</p>
                </div>
                <div className="flex-1 space-y-1">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-4">{stars}</span>
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ width: `${stars === 5 ? 65 : stars === 4 ? 20 : stars === 3 ? 10 : 3 : 2}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Individual reviews */}
              {mockReviews.map((review, i) => (
                <div key={i} className="border-b border-gray-100 pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                        {review.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.city}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <StarRating rating={review.rating} />
                  <p className="text-sm text-gray-700 mt-2">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similar.length > 0 && (
        <section className="bg-white rounded-lg shadow-sm mt-4 p-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Produits similaires</h2>
          <ProductGrid products={similar} columns={4} />
        </section>
      )}
    </div>
  );
}

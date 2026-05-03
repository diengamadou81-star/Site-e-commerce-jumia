'use client';

import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ChevronRight, ArrowRight } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { formatPrice, products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const SHIPPING_THRESHOLD = 50000;
const SHIPPING_COST = 1500;

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  const shippingCost = totalPrice >= SHIPPING_THRESHOLD ? 0 : items.length > 0 ? SHIPPING_COST : 0;
  const total = totalPrice + shippingCost;

  const suggestions = products.filter(
    (p) => !items.some((item) => item.product.id === p.id)
  ).slice(0, 3);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-lg shadow-sm p-12 max-w-md mx-auto">
          <ShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Votre panier est vide</h2>
          <p className="text-gray-500 mb-6">Découvrez nos produits et ajoutez-en à votre panier !</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-lg transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Continuer mes achats
          </Link>
        </div>

        {/* Suggestions */}
        <div className="mt-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Vous pourriez aimer</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-primary">Accueil</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-800">Panier ({totalItems} article{totalItems > 1 ? 's' : ''})</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h1 className="text-lg font-bold text-gray-800">Mon Panier</h1>
              <span className="text-sm text-gray-500">{totalItems} article{totalItems > 1 ? 's' : ''}</span>
            </div>

            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                {/* Image */}
                <Link href={`/products/${item.product.id}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg bg-gray-100"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product.id}`}>
                    <h3 className="text-sm font-medium text-gray-800 hover:text-primary transition-colors line-clamp-2 mb-1">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-400 mb-2">{item.product.category}</p>

                  {item.product.discount > 0 && (
                    <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                      -{item.product.discount}%
                    </span>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold min-w-[36px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                    </div>

                    {/* Price + Delete */}
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-primary">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="text-base font-bold text-gray-800 mb-3">Vous aimerez aussi</h3>
            <div className="grid grid-cols-3 gap-3">
              {suggestions.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-4">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Récapitulatif</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Sous-total ({totalItems} article{totalItems > 1 ? 's' : ''})</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Livraison</span>
                <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
                  {shippingCost === 0 ? 'GRATUITE' : formatPrice(shippingCost)}
                </span>
              </div>
              {totalPrice < SHIPPING_THRESHOLD && (
                <p className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                  Ajoutez {formatPrice(SHIPPING_THRESHOLD - totalPrice)} pour la livraison gratuite !
                </p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-lg transition-colors"
            >
              Commander <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 mt-3 text-primary text-sm hover:underline"
            >
              ← Continuer mes achats
            </Link>

            {/* Payment methods */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center mb-2">Paiements acceptés</p>
              <div className="flex flex-wrap justify-center gap-1">
                {['MTN Money', 'Orange Money', 'Wave', 'Visa', 'Mastercard'].map((method) => (
                  <span key={method} className="bg-gray-100 text-gray-500 text-[10px] px-2 py-1 rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

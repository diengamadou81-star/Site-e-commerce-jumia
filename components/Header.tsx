'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Search, Heart, User, Menu, X, ChevronDown, ShoppingBag } from 'lucide-react';
import { useCart } from './CartContext';
import { categories } from '@/data/products';

export default function Header() {
  const { totalItems } = useCart();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}&category=${encodeURIComponent(selectedCategory)}`);
    }
  };

  const navLinks = [
    { label: 'Catégories', href: '/' },
    { label: 'Offres du Jour', href: '/' },
    { label: '⚡ Ventes Flash', href: '/' },
    { label: 'Top Vendeurs', href: '/' },
    { label: 'Mode', href: '/?category=Mode' },
    { label: 'Électronique', href: '/?category=Électronique' },
  ];

  return (
    <header className={`w-full z-50 ${isSticky ? 'fixed top-0 left-0 right-0 shadow-md' : 'relative'}`}>
      {/* Top Bar */}
      <div className="bg-primary text-white py-1 px-4 text-center text-xs hidden md:block">
        🚚 Livraison gratuite dès 50 000 FCFA · Paiement Mobile Money accepté · Service client 24h/7j
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-primary rounded-lg p-1.5">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-primary tracking-tight">
              Jumi<span className="text-gray-800">Clone</span>
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 hidden md:flex items-center border-2 border-primary rounded-lg overflow-hidden max-w-2xl">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-100 text-gray-700 text-sm px-3 py-2.5 border-r border-gray-300 outline-none cursor-pointer"
            >
              <option value="Toutes">Toutes</option>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Que cherchez-vous ?"
              className="flex-1 px-4 py-2.5 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark px-5 py-2.5 text-white transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-3 ml-auto md:ml-0 shrink-0">
            <button className="hidden md:flex flex-col items-center text-gray-600 hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-xs mt-0.5">Favoris</span>
            </button>
            <button className="hidden md:flex flex-col items-center text-gray-600 hover:text-primary transition-colors">
              <User className="w-5 h-5" />
              <span className="text-xs mt-0.5">Compte</span>
            </button>
            <Link href="/cart" className="relative flex flex-col items-center text-gray-600 hover:text-primary transition-colors">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </div>
              <span className="text-xs mt-0.5 hidden md:block">Panier</span>
            </Link>
            <button
              className="md:hidden text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="flex items-center border-2 border-primary rounded-lg overflow-hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Que cherchez-vous ?"
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            <button type="submit" className="bg-primary px-4 py-2 text-white">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Nav Bar */}
      <div className="bg-gray-800 text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-4 py-2.5 text-sm hover:bg-primary hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center py-3 border-b border-gray-100 text-gray-700 hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-4 py-3">
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary">
                <Heart className="w-5 h-5" /> Favoris
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary">
                <User className="w-5 h-5" /> Mon Compte
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

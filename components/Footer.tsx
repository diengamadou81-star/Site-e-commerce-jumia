'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, CreditCard, Smartphone, Truck, Shield } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Trust badges */}
      <div className="bg-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck className="w-6 h-6 text-primary" />, title: 'Livraison Rapide', desc: 'En 24-48h dans votre ville' },
            { icon: <Shield className="w-6 h-6 text-primary" />, title: 'Paiement Sécurisé', desc: 'SSL 256-bit encryption' },
            { icon: <Smartphone className="w-6 h-6 text-primary" />, title: 'Mobile Money', desc: 'MTN, Orange, Wave acceptés' },
            { icon: <CreditCard className="w-6 h-6 text-primary" />, title: 'Retour Facile', desc: '30 jours pour changer d\'avis' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              {item.icon}
              <div>
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className="text-gray-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-primary rounded-lg p-1.5">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">JumiClone</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            La marketplace africaine de référence. Des milliers de produits au meilleur prix, livrés partout en Afrique.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +221 77 000 00 00</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> support@jumiclone.com</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Dakar, Sénégal</div>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Liens Utiles</h3>
          <ul className="space-y-2 text-sm">
            {['À propos de nous', 'Nos partenaires', 'Devenez vendeur', 'Blog & Actualités', 'Programme fidélité', 'Offres entreprises'].map((link) => (
              <li key={link}>
                <Link href="/" className="hover:text-primary transition-colors">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support Client</h3>
          <ul className="space-y-2 text-sm">
            {['FAQ', 'Suivre ma commande', 'Politique de retour', 'Conditions générales', 'Politique de confidentialité', 'Livraison & Frais'].map((link) => (
              <li key={link}>
                <Link href="/" className="hover:text-primary transition-colors">{link}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-3">
            Recevez nos meilleures offres directement dans votre boîte mail.
          </p>
          {subscribed ? (
            <div className="bg-green-800 text-green-200 p-3 rounded-lg text-sm">
              ✅ Merci ! Vous êtes abonné(e).
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg text-sm border border-gray-700 focus:border-primary outline-none"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                S&apos;abonner
              </button>
            </form>
          )}
          <div className="flex gap-3 mt-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <button key={i} className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} JumiClone. Tous droits réservés.</p>
          <div className="flex items-center gap-3">
            <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">MTN Money</span>
            <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">Orange Money</span>
            <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">Wave</span>
            <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">Visa</span>
            <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/components/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'JumiClone — Marketplace Africaine',
  description: 'La marketplace africaine de référence. Des milliers de produits au meilleur prix, livrés partout en Afrique.',
  keywords: 'marketplace, afrique, ecommerce, acheter en ligne, FCFA',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-100 font-sans">
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

# 🛍️ JumiClone — Marketplace E-commerce Africaine

Une marketplace africaine complète, inspirée de Jumia, construite avec Next.js 14, Tailwind CSS et TypeScript.

![JumiClone Preview](https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&q=80)

## ✨ Fonctionnalités

- 🏠 **Page d'accueil** — Hero slider auto-rotatif, grille de catégories, ventes flash avec compte à rebours
- ⚡ **Ventes Flash** — Countdown timer en temps réel, carousel de produits
- 🛍️ **20 produits** — 5 catégories (Électronique, Mode, Maison, Beauté, Sport) avec prix en FCFA
- 📦 **Page Produit** — Galerie d'images, onglets description/specs/avis, produits similaires
- 🛒 **Panier** — Gestion quantités, récapitulatif, livraison gratuite dès 50 000 FCFA
- 💳 **Checkout** — Formulaire complet, Mobile Money (MTN/Orange/Wave), Carte bancaire, Livraison
- 🔍 **Recherche** — Par mot-clé et catégorie
- 📱 **100% Responsive** — Mobile, tablette, desktop
- 💾 **Persistance** — Panier sauvegardé en localStorage

## 🚀 Installation locale

```bash
# 1. Cloner le projet
git clone https://github.com/VOTRE_USERNAME/jumiclone.git
cd jumiclone

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🌐 Déploiement sur Vercel

### Option A — Interface Vercel (Recommandé)

1. Pushez votre code sur GitHub
2. Allez sur [vercel.com](https://vercel.com) → **New Project**
3. Importez votre repository GitHub
4. Vercel détecte automatiquement Next.js → Cliquez **Deploy**
5. ✅ Votre site est en ligne en ~2 minutes !

### Option B — Vercel CLI

```bash
# Installer la CLI Vercel
npm i -g vercel

# Se connecter
vercel login

# Déployer en production
vercel --prod
```

## 📁 Structure du projet

```
jumiclone/
├── app/
│   ├── layout.tsx          → Layout global (Header + Footer + CartProvider)
│   ├── page.tsx            → Page d'accueil avec hero, catégories, produits
│   ├── globals.css         → Styles globaux Tailwind
│   ├── products/[id]/
│   │   └── page.tsx        → Page détail produit
│   ├── cart/
│   │   └── page.tsx        → Page panier
│   └── checkout/
│       └── page.tsx        → Formulaire checkout + confirmation
├── components/
│   ├── Header.tsx          → Navbar sticky, recherche, panier, menu mobile
│   ├── Footer.tsx          → Footer avec newsletter, réseaux sociaux
│   ├── HeroBanner.tsx      → Slider 3 slides, auto-rotation 4s
│   ├── CategoryGrid.tsx    → Grille catégories scrollable
│   ├── ProductCard.tsx     → Carte produit avec hover, badge, étoiles
│   ├── ProductGrid.tsx     → Grille responsive de produits
│   ├── FlashSale.tsx       → Ventes flash + countdown + carousel
│   └── CartContext.tsx     → Context panier (add/remove/update + localStorage)
├── data/
│   └── products.ts         → 20 produits mock + helpers
├── public/                 → Assets statiques
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── vercel.json
└── README.md
```

## 🎨 Charte graphique

| Élément | Valeur |
|---------|--------|
| Couleur primaire | `#F37629` (Orange Jumia) |
| Couleur accent | `#E53935` (Rouge promo) |
| Fond | `#F5F5F5` (Gris clair) |
| Typographie | System-UI sans-serif |

## 🛠️ Stack technique

- **Framework** : Next.js 14 (App Router)
- **Styling** : Tailwind CSS 3.4
- **Language** : TypeScript 5
- **State** : React Context API + useReducer
- **Icons** : Lucide React
- **Images** : Unsplash (CDN externe)
- **Données** : JSON statique (mock data)
- **Persistance** : localStorage (panier)

## 💳 Modes de paiement supportés (UI)

- 📱 **Mobile Money** : MTN Money, Orange Money, Wave
- 💳 **Carte bancaire** : Visa, Mastercard
- 🚚 **Paiement à la livraison** : Cash

## 🌍 Variables d'environnement

Aucune variable d'environnement requise pour cette version statique.

## 📜 Licence

MIT © JumiClone 2024. Projet open-source à des fins éducatives.

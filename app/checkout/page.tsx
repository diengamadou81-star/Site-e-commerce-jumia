'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, CheckCircle, Smartphone, CreditCard, Truck, Lock, Package } from 'lucide-react';
import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/data/products';

const africanCountries = [
  'Sénégal', 'Côte d\'Ivoire', 'Ghana', 'Nigeria', 'Mali', 'Burkina Faso',
  'Guinée', 'Cameroun', 'Togo', 'Bénin', 'Niger', 'Mauritanie',
  'Maroc', 'Tunisie', 'Algérie', 'Égypte', 'Éthiopie', 'Kenya',
  'Tanzania', 'Uganda', "Côte d'Ivoire", 'RDC', 'Congo', 'Gabon',
];

type PaymentMethod = 'mobile_money' | 'card' | 'on_delivery';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  paymentMethod: PaymentMethod;
  mobileProvider?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

const SHIPPING_THRESHOLD = 50000;
const SHIPPING_COST = 1500;

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [orderNumber, setOrderNumber] = useState('');
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Sénégal',
    paymentMethod: 'mobile_money',
    mobileProvider: 'MTN',
  });

  const shippingCost = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = totalPrice + shippingCost;

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.firstName) newErrors.firstName = 'Requis';
    if (!formData.lastName) newErrors.lastName = 'Requis';
    if (!formData.email || !formData.email.includes('@')) newErrors.email = 'Email invalide';
    if (!formData.phone || formData.phone.length < 8) newErrors.phone = 'Numéro invalide';
    if (!formData.address) newErrors.address = 'Requis';
    if (!formData.city) newErrors.city = 'Requis';
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16)
        newErrors.cardNumber = 'Numéro invalide';
      if (!formData.cardExpiry) newErrors.cardExpiry = 'Requis';
      if (!formData.cardCvv || formData.cardCvv.length < 3) newErrors.cardCvv = 'CVV invalide';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const num = `JC-${Date.now().toString().slice(-8).toUpperCase()}`;
    setOrderNumber(num);
    setStep('confirmed');
    clearCart();
  };

  if (items.length === 0 && step === 'form') {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-800 mb-3">Votre panier est vide</h2>
        <Link href="/" className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors">
          Retour aux achats
        </Link>
      </div>
    );
  }

  if (step === 'confirmed') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Commande confirmée !</h2>
          <p className="text-gray-500 mb-4">Merci pour votre commande. Vous recevrez un email de confirmation.</p>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-500 mb-1">Numéro de commande</p>
            <p className="text-xl font-bold text-primary">{orderNumber}</p>
          </div>

          <div className="text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total payé</span>
              <span className="font-bold text-gray-800">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Livraison estimée</span>
              <span className="font-medium text-gray-700">24 - 48 heures</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Adresse</span>
              <span className="font-medium text-gray-700">{formData.city}, {formData.country}</span>
            </div>
          </div>

          <Link
            href="/"
            className="w-full flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition-colors"
          >
            Continuer mes achats
          </Link>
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
        <Link href="/cart" className="hover:text-primary">Panier</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-800">Paiement</span>
      </nav>

      {/* Security badge */}
      <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2 mb-4">
        <Lock className="w-4 h-4 text-green-600" />
        <span className="text-sm text-green-700 font-medium">Paiement 100% sécurisé — Données cryptées SSL 256-bit</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
          {/* Delivery Info */}
          <div className="bg-white rounded-lg shadow-sm p-5">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" /> Informations de livraison
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'firstName', label: 'Prénom', placeholder: 'Ex: Aminata', type: 'text' },
                { key: 'lastName', label: 'Nom', placeholder: 'Ex: Diallo', type: 'text' },
                { key: 'email', label: 'Email', placeholder: 'exemple@email.com', type: 'email' },
                { key: 'phone', label: 'Téléphone', placeholder: '+221 77 000 00 00', type: 'tel' },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label} *</label>
                  <input
                    type={type}
                    value={formData[key as keyof FormData] as string}
                    onChange={(e) => update(key as keyof FormData, e.target.value)}
                    placeholder={placeholder}
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${
                      errors[key as keyof FormData]
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-gray-300 focus:border-primary'
                    }`}
                  />
                  {errors[key as keyof FormData] && (
                    <p className="text-red-500 text-xs mt-1">{errors[key as keyof FormData]}</p>
                  )}
                </div>
              ))}

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Adresse complète *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => update('address', e.target.value)}
                  placeholder="Rue, numéro, quartier..."
                  className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${
                    errors.address ? 'border-red-400' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => update('city', e.target.value)}
                  placeholder="Ex: Dakar"
                  className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${
                    errors.city ? 'border-red-400' : 'border-gray-300 focus:border-primary'
                  }`}
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pays *</label>
                <select
                  value={formData.country}
                  onChange={(e) => update('country', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-primary"
                >
                  {africanCountries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-sm p-5">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" /> Mode de paiement
            </h2>

            <div className="space-y-3">
              {/* Mobile Money */}
              <label className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.paymentMethod === 'mobile_money' ? 'border-primary bg-orange-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="mobile_money"
                  checked={formData.paymentMethod === 'mobile_money'}
                  onChange={() => update('paymentMethod', 'mobile_money')}
                  className="mt-0.5 accent-primary"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-gray-800">Mobile Money</span>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Recommandé</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">Payez avec votre téléphone — rapide et sécurisé</p>
                  {formData.paymentMethod === 'mobile_money' && (
                    <div className="flex gap-2 mt-2">
                      {['MTN', 'Orange', 'Wave'].map((provider) => (
                        <label key={provider} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border cursor-pointer text-sm ${
                          formData.mobileProvider === provider ? 'border-primary bg-white text-primary font-semibold' : 'border-gray-200 text-gray-600'
                        }`}>
                          <input
                            type="radio"
                            name="provider"
                            value={provider}
                            checked={formData.mobileProvider === provider}
                            onChange={() => update('mobileProvider', provider)}
                            className="hidden"
                          />
                          {provider}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </label>

              {/* Carte bancaire */}
              <label className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.paymentMethod === 'card' ? 'border-primary bg-orange-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={() => update('paymentMethod', 'card')}
                  className="mt-0.5 accent-primary"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-gray-800">Carte bancaire</span>
                    <span className="text-xs text-gray-400">Visa / Mastercard</span>
                  </div>
                  {formData.paymentMethod === 'card' && (
                    <div className="mt-3 space-y-3">
                      <div>
                        <input
                          type="text"
                          maxLength={19}
                          value={formData.cardNumber || ''}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/\D/g, '');
                            const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
                            update('cardNumber', formatted);
                          }}
                          placeholder="0000 0000 0000 0000"
                          className={`w-full border rounded-lg px-3 py-2 text-sm outline-none ${errors.cardNumber ? 'border-red-400' : 'border-gray-300 focus:border-primary'}`}
                        />
                        {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input
                            type="text"
                            placeholder="MM/AA"
                            maxLength={5}
                            value={formData.cardExpiry || ''}
                            onChange={(e) => {
                              let v = e.target.value.replace(/\D/g, '');
                              if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2, 4);
                              update('cardExpiry', v);
                            }}
                            className={`w-full border rounded-lg px-3 py-2 text-sm outline-none ${errors.cardExpiry ? 'border-red-400' : 'border-gray-300 focus:border-primary'}`}
                          />
                          {errors.cardExpiry && <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>}
                        </div>
                        <div>
                          <input
                            type="text"
                            placeholder="CVV"
                            maxLength={4}
                            value={formData.cardCvv || ''}
                            onChange={(e) => update('cardCvv', e.target.value.replace(/\D/g, ''))}
                            className={`w-full border rounded-lg px-3 py-2 text-sm outline-none ${errors.cardCvv ? 'border-red-400' : 'border-gray-300 focus:border-primary'}`}
                          />
                          {errors.cardCvv && <p className="text-red-500 text-xs mt-1">{errors.cardCvv}</p>}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </label>

              {/* Paiement à la livraison */}
              <label className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.paymentMethod === 'on_delivery' ? 'border-primary bg-orange-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="on_delivery"
                  checked={formData.paymentMethod === 'on_delivery'}
                  onChange={() => update('paymentMethod', 'on_delivery')}
                  className="mt-0.5 accent-primary"
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-gray-800">Paiement à la livraison</span>
                  </div>
                  <p className="text-sm text-gray-500">Payez en cash à la réception de votre commande</p>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg text-base flex items-center justify-center gap-2 transition-colors"
          >
            <Lock className="w-5 h-5" />
            Confirmer la commande — {formatPrice(total)}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-4 sticky top-4">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Ma commande</h2>

            <div className="space-y-3 mb-4 max-h-72 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded-lg bg-gray-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 line-clamp-2 font-medium">{item.product.name}</p>
                    <p className="text-xs text-gray-400">Qté: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold text-primary shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Sous-total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Livraison</span>
                <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
                  {shippingCost === 0 ? 'GRATUITE' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

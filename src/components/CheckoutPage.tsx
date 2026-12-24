import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Award,
  Clock,
  RefreshCw,
  Server,
  Globe,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Building2,
  CheckCircle2,
  Wrench,
  FileText,
} from 'lucide-react';
import type { CartItem } from './CartDrawer';
import { BrandBadge } from './BrandBadge';

interface CheckoutPageProps {
  items: CartItem[];
  onBack: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onAddInstallService: () => void;
  onClearCart: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onBack,
  onUpdateQty,
  onRemove,
  onAddInstallService,
  onClearCart,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [domain, setDomain] = useState('');
  const [serverType, setServerType] = useState('Apache / cPanel');
  const [country, setCountry] = useState('United States');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'invoice'>('card');
  const [orderId, setOrderId] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.variant.totalPrice * i.quantity, 0);
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const hasInstallService = items.some((i) => i.product.slug === 'ssl-installation-service');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `TVC-${Date.now().toString().slice(-6)}`;
    setOrderId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderId) {
    return (
      <section className="py-16 colorful-mesh-bg min-h-[75vh]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-indigo-100 shadow-xl p-8 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/25">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
              Order Reference #{orderId}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Order Received Successfully!
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
              Thank you, <strong className="text-slate-900">{fullName || 'Valued Customer'}</strong>. Your order for{' '}
              <strong className="text-indigo-700">${subtotal.toFixed(2)} USD</strong> has been logged with{' '}
              <strong>TechVerse LLC (techversecerts.com)</strong>.
              {domain && (
                <>
                  {' '}
                  Primary domain: <strong className="text-slate-900">{domain}</strong>.
                </>
              )}
            </p>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-left text-xs text-slate-600 space-y-1.5">
              <div>
                <strong className="text-slate-900">Confirmation Email:</strong> {email}
              </div>
              <div>
                <strong className="text-slate-900">Payment Method:</strong>{' '}
                {paymentMethod === 'card'
                  ? 'Credit / Debit Card (Stripe)'
                  : paymentMethod === 'paypal'
                    ? 'PayPal Express'
                    : 'Enterprise Invoice / Bank Transfer'}
              </div>
              <div>
                <strong className="text-slate-900">Server Environment:</strong> {serverType}
              </div>
            </div>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  onBack();
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white text-sm font-extrabold shadow-md cursor-pointer"
              >
                Return to TechVerseCerts Store
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 colorful-mesh-bg min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Certificates Catalog
            </button>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
              Secure Checkout
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Review complete certificate specifications, domain provisioning details, and billing information.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <Lock className="w-4 h-4 text-emerald-600" />
            256-Bit Encrypted Checkout · TechVerse LLC
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-indigo-100 p-12 text-center shadow-sm space-y-4">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              Your checkout cart is empty
            </h2>
            <p className="text-sm text-slate-500">
              Select any SSL/TLS certificate, Code Signing, or website security plan to proceed.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-sm font-extrabold cursor-pointer"
            >
              Browse All 106 Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Complete Product Details + Provisioning + Billing Form */}
            <div className="lg:col-span-8 space-y-6">
              {/* 1. Complete Product & Certificate Specifications Breakdown */}
              <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gradient-to-r from-indigo-950 via-violet-950 to-slate-900 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <h2 className="font-display font-bold text-base">
                      1. Selected Products &amp; Complete Specifications ({totalQty})
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-cyan-300">All Details Included</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <div key={item.key} className="p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <BrandBadge brand={item.product.brand} size="sm" />
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-extrabold">
                              {item.product.validationType}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                              {item.product.category}
                            </span>
                          </div>
                          <h3 className="font-display font-extrabold text-lg text-slate-900">
                            {item.product.name}
                          </h3>
                          <div className="text-xs font-semibold text-indigo-700">
                            Selected Plan / Term: <span className="font-extrabold">{item.variant.label}</span>
                            {item.variant.pricePerYear && item.variant.months > 12 && (
                              <span className="text-emerald-700 ml-2">
                                (${item.variant.pricePerYear.toFixed(2)}/yr effective rate)
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                          <div className="font-display text-2xl font-extrabold text-slate-900">
                            ${(item.variant.totalPrice * item.quantity).toFixed(2)}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="text-slate-600 hover:text-slate-900 cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-extrabold w-5 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="text-slate-600 hover:text-slate-900 cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Full Technical Specs Grid for this item */}
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <Award className="w-3 h-3 text-emerald-600" />
                            Warranty
                          </div>
                          <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                            {item.product.warranty && item.product.warranty !== 'N/A'
                              ? item.product.warranty
                              : 'Included'}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <Clock className="w-3 h-3 text-cyan-600" />
                            Issuance
                          </div>
                          <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                            {item.product.issuanceTime || 'Fast'}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <RefreshCw className="w-3 h-3 text-violet-600" />
                            Reissues
                          </div>
                          <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                            {item.product.reissue || 'Unlimited'}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <Server className="w-3 h-3 text-indigo-600" />
                            Licensing
                          </div>
                          <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                            {item.product.serverLicensing || 'Unlimited'}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 col-span-2 sm:col-span-1">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <ShieldCheck className="w-3 h-3 text-sky-600" />
                            Site Seal
                          </div>
                          <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                            {item.product.siteSeal || '256-Bit SSL'}
                          </div>
                        </div>
                      </div>

                      {item.product.sanPricing && (
                        <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-2 text-xs text-indigo-950">
                          <Globe className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Domain / SAN Coverage:</strong> {item.product.sanPricing}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Optional Installation Upsell */}
                {!hasInstallService && (
                  <div className="px-6 py-4 bg-gradient-to-r from-cyan-50 to-indigo-50 border-t border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Wrench className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Add Managed SSL Installation Service ($89.99 one-time)
                        </div>
                        <div className="text-xs text-slate-600">
                          Our security engineers configure CSR, install your certificate, and verify A+ HTTPS rating.
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onAddInstallService}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shrink-0 cursor-pointer"
                    >
                      + Add Installation ($89.99)
                    </button>
                  </div>
                )}
              </div>

              {/* 2. Domain Provisioning & Customer Billing Form */}
              <form id="full-checkout-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 space-y-4">
                  <h2 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-indigo-600" />
                    2. Domain &amp; Certificate Provisioning Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Primary Domain Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        placeholder="e.g. yourcompany.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Web Server / Hosting Type
                      </label>
                      <select
                        value={serverType}
                        onChange={(e) => setServerType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      >
                        <option>Apache / cPanel</option>
                        <option>Nginx</option>
                        <option>Microsoft IIS / Exchange</option>
                        <option>Cloudflare / AWS / GCP</option>
                        <option>Plesk / DirectAdmin</option>
                        <option>Other / Not Sure Yet</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 space-y-4">
                  <h2 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-600" />
                    3. Customer &amp; Billing Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Smith"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Company / Organization Name (Required for OV/EV)
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="TechVerse LLC"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Billing Street Address
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street address, suite or unit"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="ZIP / Postcode"
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Country
                        </label>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Payment Method */}
                <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 space-y-4">
                  <h2 className="font-display font-extrabold text-base text-slate-900 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-indigo-600" />
                    4. Select Payment Method
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Amex' },
                      { id: 'paypal', label: 'PayPal', sub: 'Fast Express Checkout' },
                      { id: 'invoice', label: 'Invoice / Wire', sub: 'Enterprise PO & Bank' },
                    ].map((pm) => {
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id as 'card' | 'paypal' | 'invoice')}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                              : 'border-slate-200 hover:border-indigo-300 bg-white'
                          }`}
                        >
                          <div className="text-sm font-extrabold text-slate-900">{pm.label}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{pm.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </form>
            </div>

            {/* Right Sticky Order Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white rounded-2xl border border-indigo-100 shadow-lg overflow-hidden">
                <div className="p-5 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white">
                  <h3 className="font-display font-extrabold text-lg">Order Summary</h3>
                  <p className="text-xs text-white/85 mt-0.5">
                    {totalQty} {totalQty === 1 ? 'item' : 'items'} · Instant digital delivery
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-2.5 text-sm">
                    {items.map((item) => (
                      <div key={item.key} className="flex items-start justify-between gap-2">
                        <div className="text-xs text-slate-700">
                          <span className="font-bold text-slate-900">{item.product.name}</span>
                          <div className="text-[11px] text-slate-500">
                            {item.variant.label} × {item.quantity}
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-slate-900 shrink-0">
                          ${(item.variant.totalPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Certificate Issuance &amp; Reissues</span>
                      <span className="font-bold text-emerald-600">FREE</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Processing Fee</span>
                      <span className="font-bold text-slate-900">$0.00</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-baseline justify-between">
                    <span className="text-sm font-extrabold text-slate-900">Total (USD)</span>
                    <span className="font-display text-3xl font-extrabold text-indigo-700">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    form="full-checkout-form"
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                  >
                    Complete Secure Order · ${subtotal.toFixed(2)}
                  </button>

                  <div className="space-y-2 pt-2 text-[11px] text-slate-500">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      30-Day Money-Back Guarantee
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-indigo-600 shrink-0" />
                      Authorized CA Reseller — TechVerse LLC
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

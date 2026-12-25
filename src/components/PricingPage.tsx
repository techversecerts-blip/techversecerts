import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ShieldCheck,
  Zap,
  ShoppingCart,
  Search,
  Award,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, type Product, type ProductVariant } from '../data/catalog';
import { BrandBadge } from './BrandBadge';

interface PricingPageProps {
  onBack: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onBuyNow: (product: Product, variant: ProductVariant) => void;
}

const FEATURED_PLANS = [
  {
    badge: 'STARTER · DV SSL',
    name: 'PositiveSSL (DV)',
    brand: 'Comodo',
    slug: 'positivessl',
    price: '$16.00',
    unit: '/year (multi-year)',
    oneYear: '$20.00 for 1 Year',
    desc: 'Fastest automated HTTPS encryption for blogs, landing pages, and small business websites.',
    grad: 'from-cyan-500 to-blue-600',
    btn: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500',
    features: [
      'Issued in under 5 minutes',
      '256-Bit SHA-256 Encryption',
      '$50,000 Relying Party Warranty',
      'Unlimited Free Reissues & Server Licenses',
      'Static Trust Site Seal Included',
    ],
  },
  {
    badge: 'MOST POPULAR · WILDCARD',
    name: 'Sectigo SSL Wildcard',
    brand: 'Sectigo',
    slug: 'sectigo-ssl-wildcard',
    price: '$172.00',
    unit: '/year (multi-year)',
    oneYear: '$215.00 for 1 Year',
    desc: 'Secure your primary domain plus unlimited subdomains (*.yourdomain.com) on one certificate.',
    grad: 'from-indigo-600 via-violet-600 to-purple-600',
    btn: 'from-indigo-600 via-violet-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500',
    popular: true,
    features: [
      'Covers Unlimited Subdomains (*)',
      'Instant Automated Domain Validation',
      '$500,000 Relying Party Warranty',
      'Dynamic Clickable Site Seal',
      '30-Day Money-Back Guarantee',
    ],
  },
  {
    badge: 'ENTERPRISE · EV SSL',
    name: 'DigiCert Secure Site EV SSL',
    brand: 'DigiCert',
    slug: 'secure-site-ev-ssl',
    price: '$910.72',
    unit: '/year (multi-year)',
    oneYear: '$993.51 for 1 Year',
    desc: 'Maximum enterprise trust for e-commerce, banking, fintech, and high-volume corporate portals.',
    grad: 'from-emerald-500 to-teal-600',
    btn: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500',
    features: [
      'Full Extended Validation (EV) Vetting',
      '$1,750,000 Enterprise Warranty',
      'Dynamic DigiCert Smart Seal',
      'Priority 1-Day Validation & Support',
      'Unlimited Server Licenses & Reissues',
    ],
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({
  onBack,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCat !== 'All' && p.category !== selectedCat) return false;
      if (q && !`${p.name} ${p.brand} ${p.category} ${p.validationType}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => a.minPrice - b.minPrice);
  }, [selectedCat, query]);

  const triggerFeaturedBuy = (slug: string) => {
    const prod = PRODUCTS.find((p) => p.slug === slug);
    if (prod && prod.variants[0]) {
      onBuyNow(prod, prod.variants[0]);
    }
  };

  return (
    <section className="py-12 sm:py-16 colorful-mesh-bg min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 hover:text-indigo-900 mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider ml-3">
              <Sparkles className="w-3.5 h-3.5" />
              Transparent USD Pricing
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 mt-2">
              SSL/TLS &amp; Security{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
                Pricing Plans
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Direct wholesale partner pricing on all {PRODUCTS.length} certificates and security products from DigiCert, Sectigo, Comodo, GeoTrust, Thawte, RapidSSL, SiteLock, CodeGuard &amp; TrustedSite. All plans include our 30-Day Money-Back Guarantee.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            No Hidden Fees · 30-Day Refund Policy
          </div>
        </div>

        {/* 3 Highlighted Flagship Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_PLANS.map((plan) => (
            <div
              key={plan.slug}
              className={`rounded-3xl bg-white border overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 ${
                plan.popular
                  ? 'border-indigo-400 ring-2 ring-indigo-500/20 shadow-xl'
                  : 'border-indigo-100 shadow-md'
              }`}
            >
              <div className={`p-6 bg-gradient-to-r ${plan.grad} text-white`}>
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider">
                  {plan.badge}
                </span>
                <h2 className="font-display text-2xl font-extrabold mt-3">{plan.name}</h2>
                <p className="text-xs text-white/85 mt-1">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-xs font-semibold text-white/85">{plan.unit}</span>
                </div>
                <div className="text-[11px] text-white/80 mt-1">{plan.oneYear}</div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => triggerFeaturedBuy(plan.slug)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r ${plan.btn} text-white text-sm font-extrabold shadow-md cursor-pointer transition-all`}
                >
                  <Zap className="w-4 h-4" />
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Complete 106-Product Transparent Pricing Table */}
        <div className="bg-white rounded-3xl border border-indigo-100 shadow-lg overflow-hidden">
          <div className="p-6 border-b border-indigo-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Complete Price List ({filtered.length} Products)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                All prices in USD · Instant digital provisioning after validation
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-indigo-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter products..."
                  className="pl-9 pr-3 py-2 text-xs bg-slate-50 border border-indigo-100 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                />
              </div>
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                className="px-3 py-2 text-xs font-bold bg-slate-50 border border-indigo-100 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="All">All Categories ({PRODUCTS.length})</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Product &amp; Brand</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Warranty</th>
                  <th className="py-3.5 px-4">Issuance</th>
                  <th className="py-3.5 px-4">Starting Price</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((p) => {
                  const defaultVariant = p.variants[0];
                  return (
                    <tr key={p.slug} className="hover:bg-indigo-50/40 transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <BrandBadge brand={p.brand} size="sm" />
                          <span className="text-[11px] text-slate-500">{p.category}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold">
                          {p.validationType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-semibold text-slate-700">
                        <span className="inline-flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-emerald-500" />
                          {p.warranty && p.warranty !== 'N/A' ? p.warranty : 'Included'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{p.issuanceTime || 'Fast'}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-display font-extrabold text-slate-900">
                          {p.startingPrice}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {defaultVariant.label}: ${defaultVariant.totalPrice.toFixed(2)}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onAddToCart(p, defaultVariant)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold cursor-pointer"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => onBuyNow(p, defaultVariant)}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-extrabold cursor-pointer"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            Buy Now
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

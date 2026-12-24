import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  RefreshCw,
  ShoppingCart,
  Info,
  Check,
  Award,
  Zap,
} from 'lucide-react';
import type { Product, ProductVariant } from '../data/catalog';
import { BrandBadge } from './BrandBadge';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onBuyNow: (product: Product, variant: ProductVariant) => void;
  onOpenDetails: (product: Product) => void;
}

const TIER_ACCENT: Record<string, { bar: string; badge: string; btn: string }> = {
  DV: {
    bar: 'from-cyan-400 via-sky-500 to-blue-600',
    badge: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    btn: 'from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500',
  },
  OV: {
    bar: 'from-indigo-500 via-violet-500 to-purple-600',
    badge: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    btn: 'from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500',
  },
  'OV/IV': {
    bar: 'from-amber-400 via-orange-500 to-rose-500',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    btn: 'from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500',
  },
  EV: {
    bar: 'from-emerald-400 via-teal-500 to-cyan-600',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    btn: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500',
  },
  VMC: {
    bar: 'from-fuchsia-500 via-purple-500 to-indigo-600',
    badge: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    btn: 'from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500',
  },
  CMC: {
    bar: 'from-fuchsia-500 via-purple-500 to-indigo-600',
    badge: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
    btn: 'from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500',
  },
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onOpenDetails,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const variant = product.variants[selectedIdx] ?? product.variants[0];
  const baseFirst = product.variants[0];

  let savingsPct = 0;
  if (
    variant.pricePerYear &&
    baseFirst.pricePerYear &&
    variant.months > baseFirst.months &&
    variant.pricePerYear < baseFirst.pricePerYear
  ) {
    savingsPct = Math.round(
      ((baseFirst.pricePerYear - variant.pricePerYear) / baseFirst.pricePerYear) * 100
    );
  }

  const displayRate =
    variant.pricePerYear !== null
      ? `$${variant.pricePerYear.toFixed(2)}`
      : variant.pricePerMonth !== null
        ? `$${variant.pricePerMonth.toFixed(2)}`
        : `$${variant.totalPrice.toFixed(2)}`;

  const displayUnit =
    variant.months === 0 ? 'one-time' : variant.pricePerYear !== null ? '/yr' : '/mo';

  const tier = TIER_ACCENT[product.validationType] ?? {
    bar: 'from-rose-500 via-orange-500 to-amber-500',
    badge: 'bg-rose-50 text-rose-800 border-rose-200',
    btn: 'from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500',
  };

  const handleAdd = () => {
    onAddToCart(product, variant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="group bg-white rounded-2xl border border-indigo-100/90 hover:border-indigo-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden">
      <div className={`h-1.5 w-full bg-gradient-to-r ${tier.bar}`} />

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3">
          <BrandBadge brand={product.brand} size="sm" />
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold uppercase tracking-wide ${tier.badge}`}
          >
            {product.validationType}
          </span>
        </div>

        <h3 className="font-display font-extrabold text-base text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
          {product.name}
        </h3>
        <div className="text-xs font-medium text-slate-500 mt-1">{product.category}</div>

        <div className="grid grid-cols-2 gap-2 mt-4 py-3 border-y border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate font-medium" title={product.warranty || 'Standard'}>
              {product.warranty && product.warranty !== 'N/A' ? product.warranty : 'Verified Trust'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <Clock className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
            <span className="truncate font-medium">{product.issuanceTime || 'Fast Issuance'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <RefreshCw className="w-3.5 h-3.5 text-violet-500 shrink-0" />
            <span className="truncate">{product.reissue || 'Unlimited'} Reissues</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span className="truncate">{product.siteSeal || '256-Bit SSL'}</span>
          </div>
        </div>

        {product.variants.length > 1 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1.5">
              <span>Select Term / Plan</span>
              {savingsPct > 0 && (
                <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-extrabold">
                  Save {savingsPct}%
                </span>
              )}
            </div>
            {product.variants.length <= 5 &&
            product.variants.every((v) => v.label.length <= 10) ? (
              <div className="flex flex-wrap gap-1.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      idx === selectedIdx
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    {v.label.replace(' Years', 'Y').replace(' Year', 'Y')}
                  </button>
                ))}
              </div>
            ) : (
              <select
                value={selectedIdx}
                onChange={(e) => setSelectedIdx(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs font-bold bg-indigo-50/50 border border-indigo-200/80 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {product.variants.map((v, idx) => (
                  <option key={v.id} value={idx}>
                    {v.label} — ${v.totalPrice.toFixed(2)}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
      </div>

      <div className="px-5 py-4 bg-gradient-to-b from-slate-50/60 to-indigo-50/40 border-t border-indigo-100/70">
        <div className="flex items-end justify-between gap-2 mb-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-2xl font-extrabold text-slate-900">
                {displayRate}
              </span>
              <span className="text-xs font-bold text-indigo-600">{displayUnit}</span>
            </div>
            {variant.months > 12 && (
              <div className="text-[11px] text-slate-500">
                Total:{' '}
                <span className="font-bold text-slate-800">${variant.totalPrice.toFixed(2)}</span> (
                {variant.label})
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-indigo-100 text-xs font-bold text-indigo-600 hover:bg-indigo-50 cursor-pointer transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            Details
          </button>
        </div>

        {/* Separate Add to Cart & Buy Now Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
              justAdded
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white hover:bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-400'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                Add to Cart
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onBuyNow(product, variant)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r ${tier.btn} shadow-sm transition-all cursor-pointer`}
          >
            <Zap className="w-3.5 h-3.5" />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

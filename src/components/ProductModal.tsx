import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Award,
  Clock,
  RefreshCw,
  Server,
  Globe,
  ShoppingCart,
  Check,
  Zap,
} from 'lucide-react';
import type { Product, ProductVariant } from '../data/catalog';
import { BrandBadge } from './BrandBadge';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onBuyNow: (product: Product, variant: ProductVariant) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const variant = product.variants[selectedIdx] ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, variant);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  const handleBuy = () => {
    onBuyNow(product, variant);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BrandBadge brand={product.brand} size="md" />
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
                {product.validationType}
              </span>
            </div>
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {product.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{product.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase">
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                Warranty
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {product.warranty && product.warranty !== 'N/A' ? product.warranty : 'Included'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                Issuance Time
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {product.issuanceTime || 'Fast Issuance'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase">
                <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
                Reissues
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {product.reissue || 'Unlimited'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase">
                <Server className="w-3.5 h-3.5 text-slate-600" />
                Server Licensing
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {product.serverLicensing || 'Unlimited'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 col-span-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                Site Seal
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {product.siteSeal || 'Trusted Encryption Seal'}
              </div>
            </div>
          </div>

          {product.sanPricing && (
            <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200/80">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 mb-1">
                <Globe className="w-4 h-4 text-indigo-600" />
                Domain &amp; SAN Coverage
              </div>
              <p className="text-xs text-indigo-900/80 leading-relaxed">{product.sanPricing}</p>
            </div>
          )}

          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
              Select Duration / Plan Tier
            </h4>
            <div className="space-y-2">
              {product.variants.map((v, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-4 transition-all cursor-pointer ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-indigo-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          active ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                        }`}
                      >
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{v.label}</div>
                        {v.note && <div className="text-xs text-slate-500">{v.note}</div>}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-slate-900">
                        ${v.totalPrice.toFixed(2)}
                      </div>
                      {v.pricePerYear && v.months > 12 && (
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          ${v.pricePerYear.toFixed(2)}/yr
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer with separate Add to Cart & Buy Now */}
        <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-500">Selected Total</div>
            <div className="font-display text-2xl font-extrabold text-slate-900">
              ${variant.totalPrice.toFixed(2)}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold border transition-all cursor-pointer ${
                added
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white hover:bg-indigo-50 text-indigo-700 border-indigo-200'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleBuy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-md transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

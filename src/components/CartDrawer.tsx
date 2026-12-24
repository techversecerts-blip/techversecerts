import React from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ShieldCheck,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import type { Product, ProductVariant } from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onAddInstallService: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onAddInstallService,
  onProceedToCheckout,
}) => {
  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.variant.totalPrice * i.quantity, 0);
  const hasInstallService = items.some((i) => i.product.slug === 'ssl-installation-service');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h3 className="font-display font-extrabold text-lg text-slate-900">
              Your Security Cart
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-display font-bold text-slate-900">Your cart is empty</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Add SSL/TLS certificates, Code Signing, or website security services from our catalog.
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.key}
                  className="p-4 rounded-xl border border-indigo-100 bg-slate-50/70 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                        {item.product.brand} · {item.product.validationType}
                      </div>
                      <div className="text-sm font-bold text-slate-900 leading-snug">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {item.variant.label}
                        {item.product.warranty && item.product.warranty !== 'N/A'
                          ? ` · Warranty: ${item.product.warranty}`
                          : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                    <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      ${(item.variant.totalPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}

              {!hasInstallService && (
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Wrench className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Add Managed SSL Installation?
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        Our engineers install &amp; verify your certificate for $89.99 one-time.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onAddInstallService}
                    className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-600">Subtotal (USD)</span>
              <span className="font-display text-2xl font-extrabold text-slate-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer"
            >
              Proceed to Full Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              30-Day Money-Back Guarantee · TechVerse LLC
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';

interface BrandBadgeProps {
  brand: string;
  size?: 'sm' | 'md' | 'lg';
}

const BRAND_STYLES: Record<string, { bg: string; text: string; dot: string; border: string }> = {
  DigiCert: { bg: 'bg-blue-50', text: 'text-blue-800', dot: 'bg-blue-600', border: 'border-blue-200' },
  Sectigo: { bg: 'bg-emerald-50', text: 'text-emerald-800', dot: 'bg-emerald-500', border: 'border-emerald-200' },
  Comodo: { bg: 'bg-rose-50', text: 'text-rose-800', dot: 'bg-rose-600', border: 'border-rose-200' },
  GeoTrust: { bg: 'bg-sky-50', text: 'text-sky-800', dot: 'bg-sky-600', border: 'border-sky-200' },
  Thawte: { bg: 'bg-violet-50', text: 'text-violet-800', dot: 'bg-violet-600', border: 'border-violet-200' },
  RapidSSL: { bg: 'bg-amber-50', text: 'text-amber-800', dot: 'bg-amber-500', border: 'border-amber-200' },
  SiteLock: { bg: 'bg-red-50', text: 'text-red-800', dot: 'bg-red-600', border: 'border-red-200' },
  CodeGuard: { bg: 'bg-teal-50', text: 'text-teal-800', dot: 'bg-teal-600', border: 'border-teal-200' },
  TrustedSite: { bg: 'bg-indigo-50', text: 'text-indigo-800', dot: 'bg-indigo-600', border: 'border-indigo-200' },
  'TechVerse LLC': { bg: 'bg-slate-900', text: 'text-white', dot: 'bg-sky-400', border: 'border-slate-700' },
};

export const BrandBadge: React.FC<BrandBadgeProps> = ({ brand, size = 'sm' }) => {
  const style = BRAND_STYLES[brand] ?? {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    dot: 'bg-slate-500',
    border: 'border-slate-200',
  };

  const sizeClass =
    size === 'lg'
      ? 'px-3.5 py-1.5 text-sm gap-2'
      : size === 'md'
        ? 'px-2.5 py-1 text-xs gap-1.5'
        : 'px-2 py-0.5 text-[11px] gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border ${style.bg} ${style.text} ${style.border} ${sizeClass}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {brand}
    </span>
  );
};

import React from 'react';
import {
  Shield,
  Building2,
  Award,
  Asterisk,
  Layers,
  Code2,
  Mail,
  FileCheck2,
  BadgeCheck,
  RefreshCw,
  ShieldAlert,
  ArrowUpRight,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

interface CategoryGridProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

interface CategoryTile {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconGrad: string;
  hoverBorder: string;
  priceBadge: string;
}

const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'Domain Validation (DV)',
    title: 'Domain Validation (DV)',
    description: 'Automated issuance in minutes for blogs, startups & standard websites.',
    icon: <Shield className="w-5 h-5 text-white" />,
    iconGrad: 'from-cyan-500 to-blue-600 shadow-cyan-500/30',
    hoverBorder: 'hover:border-cyan-400 hover:shadow-cyan-500/10',
    priceBadge: 'bg-cyan-50 text-cyan-700',
  },
  {
    id: 'Organization Validation (OV)',
    title: 'Organization Validation (OV)',
    description: 'Verified company identity with dynamic trust seals & up to $2M warranty.',
    icon: <Building2 className="w-5 h-5 text-white" />,
    iconGrad: 'from-indigo-500 to-violet-600 shadow-indigo-500/30',
    hoverBorder: 'hover:border-indigo-400 hover:shadow-indigo-500/10',
    priceBadge: 'bg-indigo-50 text-indigo-700',
  },
  {
    id: 'Extended Validation (EV)',
    title: 'Extended Validation (EV)',
    description: 'Highest enterprise vetting for e-commerce, fintech & critical portals.',
    icon: <Award className="w-5 h-5 text-white" />,
    iconGrad: 'from-emerald-500 to-teal-600 shadow-emerald-500/30',
    hoverBorder: 'hover:border-emerald-400 hover:shadow-emerald-500/10',
    priceBadge: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'Wildcard SSL',
    title: 'Wildcard SSL',
    description: 'Protect your primary domain plus unlimited subdomains under one cert.',
    icon: <Asterisk className="w-5 h-5 text-white" />,
    iconGrad: 'from-sky-500 to-indigo-600 shadow-sky-500/30',
    hoverBorder: 'hover:border-sky-400 hover:shadow-sky-500/10',
    priceBadge: 'bg-sky-50 text-sky-700',
  },
  {
    id: 'Multi-Domain (SAN)',
    title: 'Multi-Domain (SAN / UCC)',
    description: 'Secure up to 250–1,000 unique domains and servers in one unified cert.',
    icon: <Layers className="w-5 h-5 text-white" />,
    iconGrad: 'from-purple-500 to-fuchsia-600 shadow-purple-500/30',
    hoverBorder: 'hover:border-purple-400 hover:shadow-purple-500/10',
    priceBadge: 'bg-purple-50 text-purple-700',
  },
  {
    id: 'Code Signing',
    title: 'Code Signing (OV & EV)',
    description: 'Digitally sign apps, scripts & drivers to remove OS security warnings.',
    icon: <Code2 className="w-5 h-5 text-white" />,
    iconGrad: 'from-amber-500 to-orange-600 shadow-amber-500/30',
    hoverBorder: 'hover:border-amber-400 hover:shadow-amber-500/10',
    priceBadge: 'bg-amber-50 text-amber-800',
  },
  {
    id: 'Email (S/MIME)',
    title: 'Email Security (S/MIME)',
    description: 'Encrypt and digitally sign corporate & personal emails against spoofing.',
    icon: <Mail className="w-5 h-5 text-white" />,
    iconGrad: 'from-rose-500 to-pink-600 shadow-rose-500/30',
    hoverBorder: 'hover:border-rose-400 hover:shadow-rose-500/10',
    priceBadge: 'bg-rose-50 text-rose-700',
  },
  {
    id: 'Mark Certificates (BIMI)',
    title: 'Mark Certificates (VMC / CMC)',
    description: 'Display your verified brand logo directly inside customer email inboxes.',
    icon: <BadgeCheck className="w-5 h-5 text-white" />,
    iconGrad: 'from-fuchsia-500 to-violet-600 shadow-fuchsia-500/30',
    hoverBorder: 'hover:border-fuchsia-400 hover:shadow-fuchsia-500/10',
    priceBadge: 'bg-fuchsia-50 text-fuchsia-700',
  },
  {
    id: 'Automated SSL (ACME)',
    title: 'Automated SSL (ACME)',
    description: 'Zero-touch certificate lifecycle automation for DevOps & cloud fleets.',
    icon: <RefreshCw className="w-5 h-5 text-white" />,
    iconGrad: 'from-teal-500 to-cyan-600 shadow-teal-500/30',
    hoverBorder: 'hover:border-teal-400 hover:shadow-teal-500/10',
    priceBadge: 'bg-teal-50 text-teal-700',
  },
  {
    id: 'Web Security & Services',
    title: 'Web Security, PCI & Backup',
    description: 'SiteLock malware defense, CodeGuard backups, PCI scans & installation.',
    icon: <ShieldAlert className="w-5 h-5 text-white" />,
    iconGrad: 'from-orange-500 to-red-600 shadow-orange-500/30',
    hoverBorder: 'hover:border-orange-400 hover:shadow-orange-500/10',
    priceBadge: 'bg-orange-50 text-orange-700',
  },
];

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const getStats = (catId: string) => {
    const matching = PRODUCTS.filter((p) => p.category === catId);
    const min = matching.length > 0 ? Math.min(...matching.map((p) => p.minPrice)) : null;
    return { count: matching.length, min };
  };

  return (
    <section id="categories" className="py-16 bg-white border-b border-indigo-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
              Explore By Category
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Tailored Security for{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
                Every Digital Asset
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
              Choose from {PRODUCTS.length} verified certificates and security services across 10 trusted global brands.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-sm font-bold text-indigo-700 cursor-pointer shrink-0 transition-colors"
          >
            View All {PRODUCTS.length} Plans
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORY_TILES.map((cat) => {
            const { count, min } = getStats(cat.id);
            const active = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group text-left p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-lg'
                    : `border-slate-200/90 bg-white shadow-xs hover:shadow-xl ${cat.hoverBorder}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cat.iconGrad} shadow-md flex items-center justify-center`}
                    >
                      {cat.icon}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {count} plans
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${cat.priceBadge}`}>
                    {min !== null ? `From $${min.toFixed(2)}` : 'Explore'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {['Multi-Domain Wildcard', 'Document Signing', 'Enterprise SSL'].map((extra) => {
            const { count } = getStats(extra);
            return (
              <button
                key={extra}
                type="button"
                onClick={() => {
                  onSelectCategory(extra);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-50 to-cyan-50 hover:from-indigo-100 hover:to-cyan-100 border border-indigo-200/70 text-xs font-bold text-indigo-800 transition-all cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-indigo-600" />
                {extra} ({count})
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

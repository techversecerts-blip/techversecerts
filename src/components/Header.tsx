import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Logo } from './Logo';
import { VIEW_TO_PATH, type ViewState } from '../App';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onSelectCategory: (category: string) => void;
  onSelectBrand: (brand: string) => void;
  onNavigate: (view: ViewState) => void;
}

const NAV_CATEGORIES = [
  { label: 'Domain Validation (DV)', value: 'Domain Validation (DV)', desc: 'Instant issuance in minutes', color: 'from-cyan-500 to-blue-600' },
  { label: 'Organization Validation (OV)', value: 'Organization Validation (OV)', desc: 'Verified company identity', color: 'from-indigo-500 to-violet-600' },
  { label: 'Extended Validation (EV)', value: 'Extended Validation (EV)', desc: 'Max trust & up to $2M warranty', color: 'from-emerald-500 to-teal-600' },
  { label: 'Wildcard SSL', value: 'Wildcard SSL', desc: 'Unlimited subdomains (*.domain)', color: 'from-sky-500 to-indigo-600' },
  { label: 'Multi-Domain (SAN)', value: 'Multi-Domain (SAN)', desc: 'Up to 1,000 domains in 1 cert', color: 'from-purple-500 to-fuchsia-600' },
  { label: 'Code Signing', value: 'Code Signing', desc: 'Sign apps & remove OS warnings', color: 'from-amber-500 to-orange-600' },
  { label: 'Email (S/MIME) & BIMI', value: 'Email (S/MIME)', desc: 'Encrypted email & inbox logos', color: 'from-rose-500 to-pink-600' },
  { label: 'Web Security & Backups', value: 'Web Security & Services', desc: 'SiteLock, CodeGuard & PCI', color: 'from-teal-500 to-emerald-600' },
];

const TOP_BRANDS = ['DigiCert', 'Sectigo', 'Comodo', 'GeoTrust', 'Thawte', 'RapidSSL', 'SiteLock', 'CodeGuard'];

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  cartTotal,
  onOpenCart,
  onSelectCategory,
  onSelectBrand,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [brandDropdownOpen, setBrandDropdownOpen] = useState(false);

  const jumpToCatalog = (fn: () => void) => {
    fn();
    setCatDropdownOpen(false);
    setBrandDropdownOpen(false);
    setMobileMenuOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-indigo-100 shadow-sm">
      {/* Vibrant Gradient Announcement Bar */}
      <div className="bg-gradient-to-r from-[#1E1B4B] via-[#312E81] to-[#0F172A] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 text-cyan-300 font-semibold whitespace-nowrap">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Authorized Partner: DigiCert · Sectigo · Comodo · GeoTrust · Thawte
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-indigo-200 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              30-Day Money-Back Guarantee · Instant DV Issuance
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+12819046776"
              className="hidden md:inline-flex items-center gap-1.5 text-indigo-100 hover:text-cyan-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              +1 (281) 904-6776
            </a>
            <a
              href="mailto:support@techversecerts.com"
              className="hidden sm:inline-flex items-center gap-1.5 text-indigo-100 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              support@techversecerts.com
            </a>
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 font-bold text-[11px] text-white">
              TechVerse LLC
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="/"
          className="shrink-0 focus:outline-none"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('store');
          }}
        >
          <Logo variant="light" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setCatDropdownOpen(true)}
            onMouseLeave={() => setCatDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              Certificates
              <ChevronDown className="w-4 h-4 opacity-70" />
            </button>
            {catDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-[560px] z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-indigo-100 p-4 grid grid-cols-2 gap-2.5">
                  {NAV_CATEGORIES.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => jumpToCatalog(() => onSelectCategory(item.value))}
                      className="text-left p-3 rounded-xl hover:bg-indigo-50/70 transition-all group cursor-pointer flex items-start gap-3"
                    >
                      <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${item.color} mt-1.5 shrink-0`} />
                      <div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setBrandDropdownOpen(true)}
            onMouseLeave={() => setBrandDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setBrandDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              Brands
              <ChevronDown className="w-4 h-4 opacity-70" />
            </button>
            {brandDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-indigo-100 p-2 grid grid-cols-1 gap-0.5">
                  {TOP_BRANDS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => jumpToCatalog(() => onSelectBrand(b))}
                      className="text-left px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer"
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href={VIEW_TO_PATH.pricing}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('pricing');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            Pricing
          </a>
          <a
            href={VIEW_TO_PATH.about}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
          >
            About
          </a>
          <a
            href={VIEW_TO_PATH.contact}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Search + Vibrant Cart CTA */}
        <div className="flex items-center gap-3 flex-1 lg:flex-initial justify-end">
          <div className="relative hidden sm:block w-full max-w-xs lg:w-64">
            <Search className="w-4 h-4 text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder="Search SSL, Wildcard, DigiCert..."
              className="w-full pl-10 pr-8 py-2.5 text-sm bg-indigo-50/60 border border-indigo-100 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:via-violet-500 hover:to-cyan-500 text-white text-sm font-bold shadow-md shadow-indigo-500/25 transition-all cursor-pointer shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white text-indigo-700 text-xs font-extrabold">
                {cartCount} · ${cartTotal.toFixed(2)}
              </span>
            ) : (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-white text-xs font-bold">
                0
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-indigo-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-indigo-100 bg-white px-4 py-4 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-indigo-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search SSL certificates, brands..."
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-indigo-50/60 border border-indigo-100 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_CATEGORIES.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => jumpToCatalog(() => onSelectCategory(item.value))}
                className="text-left p-2.5 rounded-xl bg-indigo-50/50 hover:bg-indigo-100/70 text-xs font-bold text-slate-800"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

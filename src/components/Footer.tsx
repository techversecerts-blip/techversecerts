import React from 'react';
import { Logo } from './Logo';
import { Mail, Globe, ShieldCheck, Lock, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
  onSelectBrand: (brand: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onSelectBrand }) => {
  const jump = (fn: () => void) => {
    fn();
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#0F0B2E] via-[#171342] to-[#0A192F] text-slate-300 overflow-hidden">
      {/* Top colorful gradient divider */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark" showTagline />
            <p className="text-sm text-indigo-100/75 leading-relaxed max-w-sm">
              <strong className="text-white">TechVerse LLC</strong> (<span className="text-cyan-300">techversecerts.com</span>) delivers enterprise SSL/TLS certificates, Code Signing, BIMI Mark Certificates, and proactive cloud security at wholesale partner pricing.
            </p>
            <div className="space-y-2 pt-2 text-xs text-indigo-200">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href="mailto:support@techversecerts.com" className="hover:text-white transition-colors">
                  support@techversecerts.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-violet-400" />
                <span>https://techversecerts.com</span>
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              SSL &amp; Security
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                'Domain Validation (DV)',
                'Organization Validation (OV)',
                'Extended Validation (EV)',
                'Wildcard SSL',
                'Multi-Domain (SAN)',
                'Code Signing',
                'Email (S/MIME)',
                'Web Security & Services',
              ].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => jump(() => onSelectCategory(cat))}
                    className="text-indigo-200/80 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Trusted Brands
            </h4>
            <ul className="space-y-2.5 text-sm">
              {['DigiCert', 'Sectigo', 'Comodo', 'GeoTrust', 'Thawte', 'RapidSSL', 'SiteLock', 'CodeGuard'].map(
                (brand) => (
                  <li key={brand}>
                    <button
                      type="button"
                      onClick={() => jump(() => onSelectBrand(brand))}
                      className="text-indigo-200/80 hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {brand}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Assurance Card */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Enterprise Guarantee
            </h4>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
              <div className="flex items-center gap-2.5 text-xs text-emerald-300 font-bold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                256-Bit Encrypted Storefront
              </div>
              <div className="flex items-center gap-2.5 text-xs text-cyan-300 font-bold">
                <Lock className="w-4 h-4 shrink-0" />
                30-Day Full Refund Guarantee
              </div>
              <div className="flex items-center gap-2.5 text-xs text-amber-300 font-bold">
                <Sparkles className="w-4 h-4 shrink-0" />
                Bulk &amp; Agency Volume Pricing
              </div>
              <p className="text-xs text-indigo-200/75 leading-relaxed pt-1">
                Need custom enterprise quotes? Email{' '}
                <a href="mailto:sales@techversecerts.com" className="text-cyan-300 hover:underline font-semibold">
                  sales@techversecerts.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-indigo-300/70">
          <div>
            &copy; {new Date().getFullYear()}{' '}
            <span className="text-white font-semibold">TechVerse LLC</span> (techversecerts.com). All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <a href="#top" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#top" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#top" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

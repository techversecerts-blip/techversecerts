import React from 'react';
import {
  ShieldCheck,
  Clock,
  Headphones,
  RotateCcw,
  Check,
  ArrowRight,
} from 'lucide-react';

interface ComparisonSectionProps {
  onSelectCategory: (cat: string) => void;
}

const TIERS = [
  {
    badge: 'DV',
    name: 'Domain Validation',
    tagline: 'Best for blogs, portfolios & fast launches',
    price: '$16.00',
    period: '/year',
    issuance: 'Instant – 5 Min',
    warranty: '$10,000 – $500,000',
    category: 'Domain Validation (DV)',
    topGrad: 'from-cyan-500 to-blue-600',
    btnGrad: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500',
    features: [
      'Automated domain ownership verification',
      '256-bit HTTPS encryption & padlock',
      'Unlimited free reissues & server licenses',
      'Static or Dynamic Trust Site Seal',
      'Zero paperwork required',
    ],
  },
  {
    badge: 'OV',
    name: 'Organization Validation',
    tagline: 'Best for businesses, SaaS & corporate portals',
    price: '$32.80',
    period: '/year',
    issuance: '1 – 3 Business Days',
    warranty: '$50,000 – $2,000,000',
    category: 'Organization Validation (OV)',
    topGrad: 'from-indigo-600 via-violet-600 to-purple-600',
    btnGrad: 'from-indigo-600 via-violet-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500',
    popular: true,
    features: [
      'Verified legal company name in certificate',
      'Dynamic clickable Trust Site Seal',
      'High relying-party warranty protection',
      'Available in Wildcard & Multi-Domain SAN',
      'Ideal for B2B & login-protected apps',
    ],
  },
  {
    badge: 'EV',
    name: 'Extended Validation',
    tagline: 'Best for e-commerce, banking & enterprise',
    price: '$79.98',
    period: '/year',
    issuance: '1 – 5 Business Days',
    warranty: '$1,000,000 – $2,000,000',
    category: 'Extended Validation (EV)',
    topGrad: 'from-emerald-500 to-teal-600',
    btnGrad: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500',
    features: [
      'Strictest CA/Browser Forum vetting standard',
      'Maximum customer confidence & conversion lift',
      'Up to $2,000,000 enterprise warranty',
      'Priority DigiCert / Sectigo Smart Seal',
      'Anti-phishing brand identity protection',
    ],
  },
];

const PILLARS = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    grad: 'from-cyan-500 to-blue-600',
    title: 'Authorized Wholesale Pricing',
    desc: 'Direct partner pricing on DigiCert, Sectigo, Comodo, GeoTrust, Thawte & RapidSSL with multi-year savings.',
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    grad: 'from-emerald-500 to-teal-600',
    title: 'Rapid Automated Issuance',
    desc: 'DV certificates issue in minutes; OV and EV validation is expedited with dedicated CA guidance.',
  },
  {
    icon: <RotateCcw className="w-6 h-6 text-white" />,
    grad: 'from-indigo-500 to-violet-600',
    title: '30-Day Money-Back Guarantee',
    desc: 'Every certificate purchased through TechVerseCerts.com is backed by a full 30-day refund policy.',
  },
  {
    icon: <Headphones className="w-6 h-6 text-white" />,
    grad: 'from-amber-500 to-orange-600',
    title: '24/7 Expert Installation Support',
    desc: 'Need hands-off deployment? Add our managed SSL installation service for Apache, Nginx, IIS & cPanel.',
  },
];

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ onSelectCategory }) => {
  const go = (cat: string) => {
    onSelectCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="compare" className="py-18 bg-white border-t border-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
            SSL Validation Guide
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Compare DV, OV &amp; EV Certificates
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Pick the exact trust tier your business requires — from rapid 5-minute DV encryption to $2M-warranted Extended Validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <div
              key={tier.badge}
              className={`relative rounded-2xl border overflow-hidden flex flex-col justify-between bg-white transition-all hover:-translate-y-1 ${
                tier.popular
                  ? 'border-indigo-400 ring-2 ring-indigo-500/20 shadow-xl'
                  : 'border-slate-200 shadow-sm hover:shadow-lg'
              }`}
            >
              {/* Colorful Gradient Header */}
              <div className={`p-6 bg-gradient-to-r ${tier.topGrad} text-white`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-extrabold">
                    {tier.badge} SSL
                  </span>
                  <span className="text-xs font-semibold text-white/90">{tier.issuance}</span>
                </div>
                <h3 className="font-display text-xl font-extrabold mt-4">{tier.name}</h3>
                <p className="text-xs text-white/85 mt-1">{tier.tagline}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-xs text-white/80 mr-1">From</span>
                  <span className="font-display text-3xl font-extrabold">{tier.price}</span>
                  <span className="text-xs font-semibold text-white/85">{tier.period}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                    <span className="text-slate-500">Warranty Coverage</span>
                    <span className="text-slate-900 font-extrabold">{tier.warranty}</span>
                  </div>

                  <ul className="space-y-2.5 mt-5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => go(tier.category)}
                  className={`mt-7 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r ${tier.btnGrad} shadow-md transition-all cursor-pointer`}
                >
                  Shop {tier.badge} Certificates
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Colorful Pillars */}
        <div className="mt-16 pt-14 border-t border-indigo-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="p-5 rounded-2xl bg-gradient-to-b from-white to-indigo-50/40 border border-indigo-100 shadow-xs"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.grad} flex items-center justify-center shadow-md mb-4`}
              >
                {p.icon}
              </div>
              <h4 className="font-display font-extrabold text-sm text-slate-900">{p.title}</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

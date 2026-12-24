import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Zap,
} from 'lucide-react';

interface HeroSliderProps {
  onFilterAction: (opts: { category?: string; brand?: string }) => void;
}

interface Slide {
  id: string;
  image: string;
  tabLabel: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  priceBadge: string;
  primaryCta: string;
  secondaryCta: string;
  action: { category?: string; brand?: string };
  highlights: string[];
  gradientText: string;
  ctaGradient: string;
  badgeStyle: string;
  barGradient: string;
}

const SLIDES: Slide[] = [
  {
    id: 'global-ssl',
    image: '/images/slide-1-ssl.jpg',
    tabLabel: 'Global SSL / TLS',
    badge: 'Trusted Global Certificate Authorities',
    title: 'Next-Gen SSL/TLS Security for',
    highlight: 'Every Modern Website',
    subtitle:
      'Instant 256-bit HTTPS encryption, higher Google rankings, and rock-solid visitor trust from DigiCert, Sectigo, Comodo, GeoTrust, Thawte & RapidSSL.',
    priceBadge: 'SSL Starting at $16.00/yr',
    primaryCta: 'Shop SSL Certificates',
    secondaryCta: 'Compare DV · OV · EV',
    action: { category: 'All' },
    highlights: ['Issued in Minutes', '99.9% Browser Trust', 'Up to $2M Warranty'],
    gradientText: 'from-cyan-300 via-sky-300 to-fuchsia-300',
    ctaGradient: 'from-cyan-400 via-sky-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950',
    badgeStyle: 'bg-violet-500/25 border-cyan-400/40 text-cyan-200',
    barGradient: 'from-cyan-400 to-fuchsia-500',
  },
  {
    id: 'ev-trust',
    image: '/images/slide-2-ev.jpg',
    tabLabel: 'Extended Validation EV',
    badge: 'Maximum E-Commerce & Enterprise Trust',
    title: 'DigiCert & GeoTrust',
    highlight: 'Extended Validation (EV)',
    subtitle:
      'Protect checkouts, financial portals, and corporate brands with the highest identity verification standard and dynamic smart site seals.',
    priceBadge: 'EV SSL Starting at $79.98/yr',
    primaryCta: 'Explore EV Certificates',
    secondaryCta: 'View DigiCert Suite',
    action: { category: 'Extended Validation (EV)' },
    highlights: ['$2,000,000 Max Warranty', 'Dynamic Smart Seal', 'Priority Validation'],
    gradientText: 'from-emerald-300 via-teal-200 to-amber-300',
    ctaGradient: 'from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950',
    badgeStyle: 'bg-emerald-500/25 border-emerald-400/40 text-emerald-200',
    barGradient: 'from-emerald-400 to-amber-400',
  },
  {
    id: 'cloud-code-security',
    image: '/images/slide-3-security.jpg',
    tabLabel: 'Wildcard, Code & Security',
    badge: 'Full-Stack Cyber Defense Suite',
    title: 'Wildcard, Code Signing &',
    highlight: 'Cloud Malware Defense',
    subtitle:
      'Secure unlimited subdomains, eliminate Windows SmartScreen warnings with EV Code Signing, display BIMI email logos, and run daily SiteLock & CodeGuard protection.',
    priceBadge: 'Cloud Backups from $1.67/mo',
    primaryCta: 'Shop Security & Signing',
    secondaryCta: 'Shop Wildcard SSL',
    action: { category: 'Code Signing' },
    highlights: ['Unlimited Subdomains (*)', 'EV Code Signing & BIMI', 'SiteLock & CodeGuard'],
    gradientText: 'from-amber-300 via-pink-300 to-cyan-300',
    ctaGradient: 'from-amber-400 via-orange-500 to-pink-500 hover:from-amber-300 hover:to-pink-400 text-white',
    badgeStyle: 'bg-fuchsia-500/25 border-amber-400/40 text-amber-200',
    barGradient: 'from-amber-400 via-pink-500 to-cyan-400',
  },
];

const PARTNER_BRANDS = [
  'DigiCert',
  'Sectigo',
  'Comodo',
  'GeoTrust',
  'Thawte',
  'RapidSSL',
  'SiteLock',
  'CodeGuard',
  'TrustedSite',
];

export const HeroSlider: React.FC<HeroSliderProps> = ({ onFilterAction }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[current];

  const handleAction = (action: { category?: string; brand?: string }) => {
    onFilterAction(action);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative bg-[#0B0D24] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Bleed Pictorial 3D Banner Stage */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Slides (Crossfade) */}
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover object-right md:object-center"
            />
            {/* Smooth left-to-right readability scrim while keeping right 3D art vivid */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#090B20]/95 via-[#0D1030]/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B20]/80 via-transparent to-transparent" />
          </div>
        ))}

        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-6">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold backdrop-blur-md ${slide.badgeStyle}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {slide.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-extrabold text-white backdrop-blur-md">
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                {slide.priceBadge}
              </span>
            </div>

            {/* Bold Headline */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] drop-shadow-sm">
              {slide.title}{' '}
              <span
                className={`bg-gradient-to-r ${slide.gradientText} bg-clip-text text-transparent`}
              >
                {slide.highlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>

            {/* Quick Feature Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {slide.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white backdrop-blur-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {h}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => handleAction(slide.action)}
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r ${slide.ctaGradient} font-extrabold text-sm shadow-xl transition-all cursor-pointer`}
              >
                {slide.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#compare"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all"
              >
                {slide.secondaryCta}
              </a>
            </div>
          </div>

          {/* Interactive Pictorial Slide Switcher Bar */}
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto sm:min-w-[460px]">
              {SLIDES.map((s, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    className={`group text-left p-2.5 rounded-xl border backdrop-blur-md transition-all cursor-pointer ${
                      active
                        ? 'bg-white/15 border-white/40 shadow-lg'
                        : 'bg-black/30 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={s.image}
                        alt=""
                        className="w-9 h-6 rounded-md object-cover border border-white/20 shrink-0 hidden sm:block"
                      />
                      <span
                        className={`text-[11px] font-bold truncate ${
                          active ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {s.tabLabel}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-white/15 rounded-full mt-2 overflow-hidden">
                      {active && (
                        <div
                          key={`${s.id}-${current}`}
                          className={`h-full rounded-full bg-gradient-to-r ${s.barGradient} ${
                            paused ? 'w-full' : 'animate-slide-progress'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Colorful Authorized Partner Strip */}
      <div className="bg-gradient-to-r from-[#13113A] via-[#1E1B4B] to-[#0F172A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-cyan-300 shrink-0">
            <ShieldCheck className="w-4 h-4" />
            Official Partner Brands
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {PARTNER_BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => handleAction({ brand })}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-indigo-100 hover:text-white bg-white/8 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500 border border-white/10 transition-all cursor-pointer"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

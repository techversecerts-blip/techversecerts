import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Clock,
  Building2,
  CheckCircle2,
  Send,
} from 'lucide-react';

export type LegalPageType = 'about' | 'contact' | 'privacy' | 'terms' | 'refund';

interface LegalPagesProps {
  page: LegalPageType;
  onBack: () => void;
  onNavigate: (page: LegalPageType) => void;
}

export const COMPANY_INFO = {
  legalName: 'TechVerse LLC',
  brandName: 'TechVerseCerts',
  domain: 'https://techversecerts.com',
  email: 'support@techversecerts.com',
  phoneDisplay: '+1 (281) 904-6776',
  phoneHref: 'tel:+12819046776',
  address: '6346 Cresterrace Dr, Pasadena, TX 77505, USA',
  jurisdiction: 'State of Montana, United States',
};

export const LegalPages: React.FC<LegalPagesProps> = ({ page, onBack, onNavigate }) => {
  const [contactSent, setContactSent] = useState(false);

  const tabs: { id: LegalPageType; label: string }[] = [
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'refund', label: 'Refund Policy' },
    { id: 'terms', label: 'Terms of Service' },
    { id: 'privacy', label: 'Privacy Policy' },
  ];

  return (
    <section className="py-12 sm:py-16 colorful-mesh-bg min-h-[78vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 hover:text-indigo-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </button>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setContactSent(false);
                  onNavigate(t.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  page === t.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-indigo-100 hover:border-indigo-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-indigo-100 shadow-lg p-7 sm:p-10 space-y-6">
          {page === 'about' && (
            <>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
                  About {COMPANY_INFO.legalName}
                </span>
                <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-3">
                  Enterprise Digital Trust &amp; Web Security
                </h1>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong>{COMPANY_INFO.legalName}</strong> (operating <strong>{COMPANY_INFO.brandName}</strong> at{' '}
                <span className="text-indigo-700 font-semibold">techversecerts.com</span>) is a U.S.-registered Limited Liability Company dedicated to providing enterprise-grade SSL/TLS certificates, Code Signing certificates, S/MIME email encryption, BIMI Verified Mark Certificates, and proactive website security solutions.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We partner with globally recognized Certificate Authorities and security providers — including <strong>DigiCert, Sectigo, Comodo, GeoTrust, Thawte, RapidSSL, SiteLock, CodeGuard, and TrustedSite</strong> — to deliver wholesale pricing, rapid digital provisioning, and expert technical support for businesses, developers, and agencies worldwide.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-700 uppercase">
                    <Building2 className="w-4 h-4" />
                    Registered Entity
                  </div>
                  <div className="text-sm font-bold text-slate-900">{COMPANY_INFO.legalName}</div>
                  <div className="text-xs text-slate-600">
                    Domestic Limited Liability Company registered in the {COMPANY_INFO.jurisdiction}.
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 uppercase">
                    <MapPin className="w-4 h-4" />
                    Principal Office
                  </div>
                  <div className="text-sm font-bold text-slate-900">{COMPANY_INFO.address}</div>
                  <div className="text-xs text-slate-600">
                    {COMPANY_INFO.email} · {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </div>
            </>
          )}

          {page === 'contact' && (
            <>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-extrabold uppercase tracking-wider">
                  24/7 Support &amp; Sales
                </span>
                <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-3">
                  Contact {COMPANY_INFO.legalName}
                </h1>
                <p className="text-sm text-slate-600 mt-2">
                  Questions about SSL validation, multi-domain SAN quotes, certificate installation, or billing? Reach our team directly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 hover:border-indigo-300 transition-colors"
                >
                  <Mail className="w-5 h-5 text-indigo-600 mb-2" />
                  <div className="text-xs font-bold text-slate-500 uppercase">Email Support</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5 break-all">
                    {COMPANY_INFO.email}
                  </div>
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 hover:border-emerald-300 transition-colors"
                >
                  <Phone className="w-5 h-5 text-emerald-600 mb-2" />
                  <div className="text-xs font-bold text-slate-500 uppercase">Phone Support</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </a>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <MapPin className="w-5 h-5 text-violet-600 mb-2" />
                  <div className="text-xs font-bold text-slate-500 uppercase">Business Office</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5 leading-snug">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>

              {contactSent ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className="font-display font-extrabold text-slate-900">Message Sent!</div>
                  <p className="text-xs text-slate-600">
                    Thank you for contacting {COMPANY_INFO.legalName}. Our team responds within 2–4 business hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                  }}
                  className="space-y-4 pt-2"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="SSL Certificate Inquiry / Order Support"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your domain, certificate requirement, or order..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white text-sm font-extrabold shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                <Clock className="w-4 h-4 text-indigo-500" />
                Support Hours: Monday – Sunday, 24/7 Email &amp; Ticket Support · Phone: Mon–Fri 9:00 AM – 6:00 PM CST
              </div>
            </>
          )}

          {page === 'refund' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
                  30-Day Money-Back Guarantee
                </span>
                <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-3">
                  Refund &amp; Cancellation Policy
                </h1>
                <p className="text-xs text-slate-400 mt-1">Effective Date: July 18, 2026 · {COMPANY_INFO.legalName}</p>
              </div>
              <p>
                At <strong>{COMPANY_INFO.legalName}</strong> ({COMPANY_INFO.domain}), customer satisfaction is our top priority. Every SSL/TLS certificate, Code Signing certificate, S/MIME email certificate, and website security plan purchased through our platform is backed by a clear <strong>30-Day Money-Back Guarantee</strong>.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">1. Eligibility for Full Refund</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>You may request a full 100% refund within <strong>30 calendar days</strong> of your original purchase date.</li>
                <li>If a certificate has already been issued, it will be revoked upon refund approval in accordance with Certificate Authority (CA/Browser Forum) rules.</li>
                <li>One-time Managed SSL Installation Services are refundable in full if cancelled prior to engineering work starting.</li>
              </ul>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">2. How to Request a Refund</h2>
              <p>
                Email us at <a href={`mailto:${COMPANY_INFO.email}`} className="text-indigo-700 font-semibold underline">{COMPANY_INFO.email}</a> or call <strong>{COMPANY_INFO.phoneDisplay}</strong> with your Order Reference ID and primary domain name. Approved refunds are processed back to your original payment method within <strong>5–7 business days</strong>.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">3. Free Reissues &amp; Replacements</h2>
              <p>
                Need to change servers or regenerate your private key? All SSL/TLS certificates include <strong>unlimited free reissues</strong> throughout the active validity period at no additional cost.
              </p>
            </div>
          )}

          {page === 'terms' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider">
                  Legal Agreement
                </span>
                <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-3">
                  Terms of Service
                </h1>
                <p className="text-xs text-slate-400 mt-1">Effective Date: July 18, 2026 · {COMPANY_INFO.legalName}</p>
              </div>
              <p>
                Welcome to <strong>{COMPANY_INFO.brandName}</strong>, operated by <strong>{COMPANY_INFO.legalName}</strong> ({COMPANY_INFO.address}). By accessing or purchasing digital security products from {COMPANY_INFO.domain}, you agree to be bound by these Terms of Service.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">1. Digital Product Delivery &amp; Validation</h2>
              <p>
                All SSL/TLS certificates, Code Signing certificates, S/MIME certificates, and security subscriptions are delivered electronically. Issuance times depend on the validation level selected (DV: minutes; OV/EV/Code Signing: 1–5 business days) and require completion of Certificate Authority verification checks (domain control validation and/or organization verification).
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">2. Pricing, Billing &amp; Taxes</h2>
              <p>
                All prices are listed in U.S. Dollars (USD). Multi-year certificate subscriptions are billed upfront for the selected term length. Applicable sales taxes or VAT may be calculated at checkout depending on your jurisdiction.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">3. Acceptable Use</h2>
              <p>
                Certificates and security services may only be used for lawful websites, applications, and domains that you own or are explicitly authorized to manage. Any fraudulent, phishing, or malicious use results in immediate certificate revocation without refund.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">4. Governing Law &amp; Contact</h2>
              <p>
                These Terms are governed by the laws of the {COMPANY_INFO.jurisdiction}. For legal or support inquiries, contact {COMPANY_INFO.legalName} at <a href={`mailto:${COMPANY_INFO.email}`} className="text-indigo-700 font-semibold underline">{COMPANY_INFO.email}</a> or {COMPANY_INFO.phoneDisplay}.
              </p>
            </div>
          )}

          {page === 'privacy' && (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-extrabold uppercase tracking-wider">
                  Data Protection
                </span>
                <h1 className="font-display text-3xl font-extrabold text-slate-900 mt-3">
                  Privacy Policy
                </h1>
                <p className="text-xs text-slate-400 mt-1">Effective Date: July 18, 2026 · {COMPANY_INFO.legalName}</p>
              </div>
              <p>
                <strong>{COMPANY_INFO.legalName}</strong> respects your privacy and is committed to protecting personal and business data collected through <strong>{COMPANY_INFO.domain}</strong>.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">1. Information We Collect</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Contact &amp; billing details: name, business email, phone number, company name, and billing address.</li>
                <li>Certificate provisioning data: domain names, Certificate Signing Requests (CSRs), and server type.</li>
                <li>Payment information: processed securely via PCI-DSS compliant third-party payment processors; we do not store raw credit card numbers on our servers.</li>
              </ul>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">2. How We Use Information</h2>
              <p>
                We use your data strictly to fulfill and validate digital certificate orders with the selected Certificate Authority (e.g., DigiCert, Sectigo, GeoTrust, Comodo, Thawte), provide customer support, send renewal notices, and comply with legal obligations. We never sell your personal information.
              </p>
              <h2 className="font-display font-bold text-lg text-slate-900 pt-2">3. Your Rights &amp; Contact</h2>
              <p>
                You may request access to, correction of, or deletion of your personal data at any time by contacting <strong>{COMPANY_INFO.legalName}</strong> at <a href={`mailto:${COMPANY_INFO.email}`} className="text-indigo-700 font-semibold underline">{COMPANY_INFO.email}</a> or writing to {COMPANY_INFO.address}.
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {COMPANY_INFO.legalName} · {COMPANY_INFO.address} · {COMPANY_INFO.phoneDisplay}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

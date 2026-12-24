// Auto-generated from TechVerse LLC product catalog CSV
export interface ProductVariant {
  id: string;
  label: string;
  months: number;
  pricePerYear: number | null;
  pricePerMonth: number | null;
  totalPrice: number;
  note: string;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  rawCategory: string;
  category: string;
  validationType: string;
  startingPrice: string;
  minPrice: number;
  sanPricing: string;
  warranty: string;
  issuanceTime: string;
  reissue: string;
  serverLicensing: string;
  siteSeal: string;
  notes: string;
  featured: boolean;
  variants: ProductVariant[];
}

export const PRODUCTS: Product[] = [
  {
    "slug": "backup",
    "name": "CodeGuard Backup",
    "brand": "CodeGuard",
    "rawCategory": "Website Backup",
    "category": "Web Security & Services",
    "validationType": "Standard",
    "startingPrice": "$1.67/mo",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "backup-1",
        "label": "Basic Plan (Monthly)",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 1.67,
        "totalPrice": 1.67,
        "note": ""
      },
      {
        "id": "backup-2",
        "label": "Professional Plan (Monthly)",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 4.17,
        "totalPrice": 4.17,
        "note": ""
      },
      {
        "id": "backup-3",
        "label": "Premium Plan (Monthly)",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 7.5,
        "totalPrice": 7.5,
        "note": ""
      },
      {
        "id": "backup-4",
        "label": "Business Plan (Monthly)",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 15,
        "totalPrice": 15,
        "note": ""
      },
      {
        "id": "backup-5",
        "label": "Enterprise Plan (Monthly)",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 48.33,
        "totalPrice": 48.33,
        "note": ""
      }
    ],
    "minPrice": 1.67,
    "featured": true
  },
  {
    "slug": "codesigning",
    "name": "Comodo Code Signing",
    "brand": "Comodo",
    "rawCategory": "Code Signing",
    "category": "Code Signing",
    "validationType": "OV",
    "startingPrice": "$287.50/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "codesigning-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 345,
        "pricePerMonth": null,
        "totalPrice": 345,
        "note": ""
      },
      {
        "id": "codesigning-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 301.88,
        "pricePerMonth": null,
        "totalPrice": 603.76,
        "note": ""
      },
      {
        "id": "codesigning-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 287.5,
        "pricePerMonth": null,
        "totalPrice": 862.5,
        "note": ""
      }
    ],
    "minPrice": 287.5,
    "featured": false
  },
  {
    "slug": "comodo-domian-validated-ucc-ssl",
    "name": "Comodo DV UCC",
    "brand": "Comodo",
    "rawCategory": "DV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "DV",
    "startingPrice": "$128.00/yr",
    "sanPricing": "Each Additional Domain: $29.60/year (2 SAN Incl.) Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$250,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "comodo-domian-validated-ucc-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 160,
        "pricePerMonth": null,
        "totalPrice": 160,
        "note": ""
      },
      {
        "id": "comodo-domian-validated-ucc-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 140,
        "pricePerMonth": null,
        "totalPrice": 280,
        "note": ""
      },
      {
        "id": "comodo-domian-validated-ucc-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 133.33,
        "pricePerMonth": null,
        "totalPrice": 399.99,
        "note": ""
      },
      {
        "id": "comodo-domian-validated-ucc-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 130,
        "pricePerMonth": null,
        "totalPrice": 520,
        "note": ""
      },
      {
        "id": "comodo-domian-validated-ucc-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 128,
        "pricePerMonth": null,
        "totalPrice": 640,
        "note": ""
      }
    ],
    "minPrice": 128,
    "featured": false
  },
  {
    "slug": "ev-code-signing",
    "name": "Comodo EV Code Signing",
    "brand": "Comodo",
    "rawCategory": "EV Code Signing",
    "category": "Code Signing",
    "validationType": "EV",
    "startingPrice": "$377.50/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "ev-code-signing-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 453,
        "pricePerMonth": null,
        "totalPrice": 453,
        "note": ""
      },
      {
        "id": "ev-code-signing-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 396.38,
        "pricePerMonth": null,
        "totalPrice": 792.76,
        "note": ""
      },
      {
        "id": "ev-code-signing-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 377.5,
        "pricePerMonth": null,
        "totalPrice": 1132.5,
        "note": ""
      }
    ],
    "minPrice": 377.5,
    "featured": false
  },
  {
    "slug": "ev-ssl-mdc",
    "name": "Comodo EV Multi-Domain",
    "brand": "Comodo",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$256.00/yr",
    "sanPricing": "Each Additional Domain: $81.60/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$1,750,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "ev-ssl-mdc-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 320,
        "pricePerMonth": null,
        "totalPrice": 320,
        "note": ""
      },
      {
        "id": "ev-ssl-mdc-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 280,
        "pricePerMonth": null,
        "totalPrice": 560,
        "note": ""
      },
      {
        "id": "ev-ssl-mdc-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 266.67,
        "pricePerMonth": null,
        "totalPrice": 800.01,
        "note": ""
      },
      {
        "id": "ev-ssl-mdc-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 260,
        "pricePerMonth": null,
        "totalPrice": 1040,
        "note": ""
      },
      {
        "id": "ev-ssl-mdc-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 256,
        "pricePerMonth": null,
        "totalPrice": 1280,
        "note": ""
      }
    ],
    "minPrice": 256,
    "featured": false
  },
  {
    "slug": "comodo-ev-ssl",
    "name": "Comodo EV SSL",
    "brand": "Comodo",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$169.60/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "comodo-ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 212,
        "pricePerMonth": null,
        "totalPrice": 212,
        "note": ""
      },
      {
        "id": "comodo-ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 185.5,
        "pricePerMonth": null,
        "totalPrice": 371,
        "note": ""
      },
      {
        "id": "comodo-ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 176.67,
        "pricePerMonth": null,
        "totalPrice": 530.01,
        "note": ""
      },
      {
        "id": "comodo-ev-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 172.25,
        "pricePerMonth": null,
        "totalPrice": 689,
        "note": ""
      },
      {
        "id": "comodo-ev-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 169.6,
        "pricePerMonth": null,
        "totalPrice": 848,
        "note": ""
      }
    ],
    "minPrice": 169.6,
    "featured": false
  },
  {
    "slug": "elite-ssl-certificate",
    "name": "Comodo Elite SSL (OV)",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$170.34/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$750,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "elite-ssl-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 212.93,
        "pricePerMonth": null,
        "totalPrice": 212.93,
        "note": ""
      },
      {
        "id": "elite-ssl-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 186.32,
        "pricePerMonth": null,
        "totalPrice": 372.64,
        "note": ""
      },
      {
        "id": "elite-ssl-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 177.44,
        "pricePerMonth": null,
        "totalPrice": 532.32,
        "note": ""
      },
      {
        "id": "elite-ssl-certificate-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 173.01,
        "pricePerMonth": null,
        "totalPrice": 692.04,
        "note": ""
      },
      {
        "id": "elite-ssl-certificate-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 170.34,
        "pricePerMonth": null,
        "totalPrice": 851.7,
        "note": ""
      }
    ],
    "minPrice": 170.34,
    "featured": false
  },
  {
    "slug": "comodo-multi-domain-ssl",
    "name": "Comodo Multi-Domain SSL (OV)",
    "brand": "Comodo",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$128.00/yr",
    "sanPricing": "Each Additional Domain: $29.60/year (4 SAN Incl.) Maximum Total # of Domains: 1000; Default Domains: 5",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "comodo-multi-domain-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 160,
        "pricePerMonth": null,
        "totalPrice": 160,
        "note": ""
      },
      {
        "id": "comodo-multi-domain-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 140,
        "pricePerMonth": null,
        "totalPrice": 280,
        "note": ""
      },
      {
        "id": "comodo-multi-domain-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 133.33,
        "pricePerMonth": null,
        "totalPrice": 399.99,
        "note": ""
      },
      {
        "id": "comodo-multi-domain-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 130,
        "pricePerMonth": null,
        "totalPrice": 520,
        "note": ""
      },
      {
        "id": "comodo-multi-domain-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 128,
        "pricePerMonth": null,
        "totalPrice": 640,
        "note": ""
      }
    ],
    "minPrice": 128,
    "featured": false
  },
  {
    "slug": "multi-domain-wildcard-ssl",
    "name": "Comodo Multi-Domain Wildcard SSL (OV)",
    "brand": "Comodo",
    "rawCategory": "OV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "OV",
    "startingPrice": "$300.00/yr",
    "sanPricing": "2 additional SAN included; Additional Domain/SAN Info:; Each Additional Domain: $128.00/year (2 SAN Incl.); Maximum Total # of Domains: 1000; Default Domains: 3",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "multi-domain-wildcard-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 375,
        "pricePerMonth": null,
        "totalPrice": 375,
        "note": ""
      },
      {
        "id": "multi-domain-wildcard-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 328.13,
        "pricePerMonth": null,
        "totalPrice": 656.26,
        "note": ""
      },
      {
        "id": "multi-domain-wildcard-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 312.5,
        "pricePerMonth": null,
        "totalPrice": 937.5,
        "note": ""
      },
      {
        "id": "multi-domain-wildcard-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 304.69,
        "pricePerMonth": null,
        "totalPrice": 1218.76,
        "note": ""
      },
      {
        "id": "multi-domain-wildcard-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 300,
        "pricePerMonth": null,
        "totalPrice": 1500,
        "note": ""
      }
    ],
    "minPrice": 300,
    "featured": false
  },
  {
    "slug": "personal-authentication-certificate",
    "name": "Comodo Personal Authentication Certificates",
    "brand": "Comodo",
    "rawCategory": "S/MIME Email",
    "category": "Email (S/MIME)",
    "validationType": "Standard",
    "startingPrice": "$12.25/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "personal-authentication-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 14,
        "pricePerMonth": null,
        "totalPrice": 14,
        "note": ""
      },
      {
        "id": "personal-authentication-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 12.25,
        "pricePerMonth": null,
        "totalPrice": 24.5,
        "note": ""
      }
    ],
    "minPrice": 12.25,
    "featured": false
  },
  {
    "slug": "comodo-ssl",
    "name": "Comodo SSL Certificate (DV)",
    "brand": "Comodo",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$60.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$250,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "comodo-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 75,
        "pricePerMonth": null,
        "totalPrice": 75,
        "note": ""
      },
      {
        "id": "comodo-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 65.63,
        "pricePerMonth": null,
        "totalPrice": 131.26,
        "note": ""
      },
      {
        "id": "comodo-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 62.5,
        "pricePerMonth": null,
        "totalPrice": 187.5,
        "note": ""
      },
      {
        "id": "comodo-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 60.94,
        "pricePerMonth": null,
        "totalPrice": 243.76,
        "note": ""
      },
      {
        "id": "comodo-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 60,
        "pricePerMonth": null,
        "totalPrice": 300,
        "note": ""
      }
    ],
    "minPrice": 60,
    "featured": false
  },
  {
    "slug": "comodo-wildcard-ssl",
    "name": "Comodo SSL Wildcard Certificate (DV)",
    "brand": "Comodo",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$172.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$250,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "comodo-wildcard-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 215,
        "pricePerMonth": null,
        "totalPrice": 215,
        "note": ""
      },
      {
        "id": "comodo-wildcard-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 188.13,
        "pricePerMonth": null,
        "totalPrice": 376.26,
        "note": ""
      },
      {
        "id": "comodo-wildcard-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 179.17,
        "pricePerMonth": null,
        "totalPrice": 537.51,
        "note": ""
      },
      {
        "id": "comodo-wildcard-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 174.69,
        "pricePerMonth": null,
        "totalPrice": 698.76,
        "note": ""
      },
      {
        "id": "comodo-wildcard-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 172,
        "pricePerMonth": null,
        "totalPrice": 860,
        "note": ""
      }
    ],
    "minPrice": 172,
    "featured": false
  },
  {
    "slug": "comodo-ucc-ssl",
    "name": "Comodo UCC (OV)",
    "brand": "Comodo",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$128.00/yr",
    "sanPricing": "Each Additional Domain: $29.60/year (4 SAN Incl.) Maximum Total # of Domains: 250; Default Domains: 5",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "comodo-ucc-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 160,
        "pricePerMonth": null,
        "totalPrice": 160,
        "note": ""
      },
      {
        "id": "comodo-ucc-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 140,
        "pricePerMonth": null,
        "totalPrice": 280,
        "note": ""
      },
      {
        "id": "comodo-ucc-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 133.33,
        "pricePerMonth": null,
        "totalPrice": 399.99,
        "note": ""
      },
      {
        "id": "comodo-ucc-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 130,
        "pricePerMonth": null,
        "totalPrice": 520,
        "note": ""
      },
      {
        "id": "comodo-ucc-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 128,
        "pricePerMonth": null,
        "totalPrice": 640,
        "note": ""
      }
    ],
    "minPrice": 128,
    "featured": false
  },
  {
    "slug": "uc-wildcard-certificate",
    "name": "Comodo UCC Wildcard (OV)",
    "brand": "Comodo",
    "rawCategory": "OV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "OV",
    "startingPrice": "$300.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $128.00/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "uc-wildcard-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 375,
        "pricePerMonth": null,
        "totalPrice": 375,
        "note": ""
      },
      {
        "id": "uc-wildcard-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 328.13,
        "pricePerMonth": null,
        "totalPrice": 656.26,
        "note": ""
      },
      {
        "id": "uc-wildcard-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 312.5,
        "pricePerMonth": null,
        "totalPrice": 937.5,
        "note": ""
      },
      {
        "id": "uc-wildcard-certificate-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 304.69,
        "pricePerMonth": null,
        "totalPrice": 1218.76,
        "note": ""
      },
      {
        "id": "uc-wildcard-certificate-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 300,
        "pricePerMonth": null,
        "totalPrice": 1500,
        "note": ""
      }
    ],
    "minPrice": 300,
    "featured": false
  },
  {
    "slug": "enterprise-ssl-certificates",
    "name": "EnterpriseSSL",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$257.88/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "enterprise-ssl-certificates-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 322.35,
        "pricePerMonth": null,
        "totalPrice": 322.35,
        "note": ""
      },
      {
        "id": "enterprise-ssl-certificates-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 282.06,
        "pricePerMonth": null,
        "totalPrice": 564.12,
        "note": ""
      },
      {
        "id": "enterprise-ssl-certificates-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 268.63,
        "pricePerMonth": null,
        "totalPrice": 805.89,
        "note": ""
      },
      {
        "id": "enterprise-ssl-certificates-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 261.91,
        "pricePerMonth": null,
        "totalPrice": 1047.64,
        "note": ""
      },
      {
        "id": "enterprise-ssl-certificates-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 257.88,
        "pricePerMonth": null,
        "totalPrice": 1289.4,
        "note": ""
      }
    ],
    "minPrice": 257.88,
    "featured": false
  },
  {
    "slug": "enterprise-ssl-pro-certificates",
    "name": "EnterpriseSSL Pro",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$567.20/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "enterprise-ssl-pro-certificates-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 709,
        "pricePerMonth": null,
        "totalPrice": 709,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-certificates-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 620.38,
        "pricePerMonth": null,
        "totalPrice": 1240.76,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-certificates-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 590.83,
        "pricePerMonth": null,
        "totalPrice": 1772.49,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-certificates-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 576.06,
        "pricePerMonth": null,
        "totalPrice": 2304.24,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-certificates-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 567.2,
        "pricePerMonth": null,
        "totalPrice": 2836,
        "note": ""
      }
    ],
    "minPrice": 567.2,
    "featured": false
  },
  {
    "slug": "enterprise-ssl-pro-wildcard",
    "name": "EnterpriseSSL Pro Wildcard",
    "brand": "Comodo",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$1039.20/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "enterprise-ssl-pro-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1299,
        "pricePerMonth": null,
        "totalPrice": 1299,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1136.63,
        "pricePerMonth": null,
        "totalPrice": 2273.26,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1082.5,
        "pricePerMonth": null,
        "totalPrice": 3247.5,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 1055.44,
        "pricePerMonth": null,
        "totalPrice": 4221.76,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 1039.2,
        "pricePerMonth": null,
        "totalPrice": 5196,
        "note": ""
      }
    ],
    "minPrice": 1039.2,
    "featured": false
  },
  {
    "slug": "enterprise-ssl-pro-ev",
    "name": "EnterpriseSSL Pro with EV",
    "brand": "Comodo",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$879.20/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$2,000,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "enterprise-ssl-pro-ev-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1099,
        "pricePerMonth": null,
        "totalPrice": 1099,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 961.63,
        "pricePerMonth": null,
        "totalPrice": 1923.26,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 915.83,
        "pricePerMonth": null,
        "totalPrice": 2747.49,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 892.94,
        "pricePerMonth": null,
        "totalPrice": 3571.76,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 879.2,
        "pricePerMonth": null,
        "totalPrice": 4396,
        "note": ""
      }
    ],
    "minPrice": 879.2,
    "featured": false
  },
  {
    "slug": "enterprise-ssl-pro-ev-multi-domain",
    "name": "EnterpriseSSL Pro with EV Multi-Domain",
    "brand": "Comodo",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$2399.20/yr",
    "sanPricing": "Each Additional Domain: $799.20/year (3 SAN Incl.) Maximum Total # of Domains: 250; Default Domains: 4",
    "warranty": "$2,000,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "enterprise-ssl-pro-ev-multi-domain-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 2999,
        "pricePerMonth": null,
        "totalPrice": 2999,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-multi-domain-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 2624.13,
        "pricePerMonth": null,
        "totalPrice": 5248.26,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-multi-domain-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 2499.17,
        "pricePerMonth": null,
        "totalPrice": 7497.51,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-multi-domain-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 2436.69,
        "pricePerMonth": null,
        "totalPrice": 9746.76,
        "note": ""
      },
      {
        "id": "enterprise-ssl-pro-ev-multi-domain-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 2399.2,
        "pricePerMonth": null,
        "totalPrice": 11996,
        "note": ""
      }
    ],
    "minPrice": 2399.2,
    "featured": false
  },
  {
    "slug": "essentialssl",
    "name": "EssentialSSL (DV)",
    "brand": "Comodo",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$26.40/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Immediate",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "essentialssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 33,
        "pricePerMonth": null,
        "totalPrice": 33,
        "note": ""
      },
      {
        "id": "essentialssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 28.88,
        "pricePerMonth": null,
        "totalPrice": 57.76,
        "note": ""
      },
      {
        "id": "essentialssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 27.5,
        "pricePerMonth": null,
        "totalPrice": 82.5,
        "note": ""
      },
      {
        "id": "essentialssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 26.81,
        "pricePerMonth": null,
        "totalPrice": 107.24,
        "note": ""
      },
      {
        "id": "essentialssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 26.4,
        "pricePerMonth": null,
        "totalPrice": 132,
        "note": ""
      }
    ],
    "minPrice": 26.4,
    "featured": false
  },
  {
    "slug": "essentialssl-wildcard",
    "name": "EssentialSSL Wildcard (DV)",
    "brand": "Comodo",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$140.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Immediate",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "essentialssl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 175,
        "pricePerMonth": null,
        "totalPrice": 175,
        "note": ""
      },
      {
        "id": "essentialssl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 153.13,
        "pricePerMonth": null,
        "totalPrice": 306.26,
        "note": ""
      },
      {
        "id": "essentialssl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 145.83,
        "pricePerMonth": null,
        "totalPrice": 437.49,
        "note": ""
      },
      {
        "id": "essentialssl-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 142.19,
        "pricePerMonth": null,
        "totalPrice": 568.76,
        "note": ""
      },
      {
        "id": "essentialssl-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 140,
        "pricePerMonth": null,
        "totalPrice": 700,
        "note": ""
      }
    ],
    "minPrice": 140,
    "featured": false
  },
  {
    "slug": "hacker-guardian-pci-scan-control-center",
    "name": "HackerGuardian PCI Scan Control Center",
    "brand": "Comodo",
    "rawCategory": "PCI Scanning & Vulnerability",
    "category": "Web Security & Services",
    "validationType": "Standard",
    "startingPrice": "$81.96/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "hacker-guardian-pci-scan-control-center-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 98.35,
        "pricePerMonth": null,
        "totalPrice": 98.35,
        "note": ""
      },
      {
        "id": "hacker-guardian-pci-scan-control-center-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 86.06,
        "pricePerMonth": null,
        "totalPrice": 172.12,
        "note": ""
      },
      {
        "id": "hacker-guardian-pci-scan-control-center-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 81.96,
        "pricePerMonth": null,
        "totalPrice": 245.88,
        "note": ""
      }
    ],
    "minPrice": 81.96,
    "featured": false
  },
  {
    "slug": "instantssl",
    "name": "InstantSSL (OV)",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$32.80/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$50,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "instantssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 41,
        "pricePerMonth": null,
        "totalPrice": 41,
        "note": ""
      },
      {
        "id": "instantssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 35.88,
        "pricePerMonth": null,
        "totalPrice": 71.76,
        "note": ""
      },
      {
        "id": "instantssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 34.17,
        "pricePerMonth": null,
        "totalPrice": 102.51,
        "note": ""
      },
      {
        "id": "instantssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 33.31,
        "pricePerMonth": null,
        "totalPrice": 133.24,
        "note": ""
      },
      {
        "id": "instantssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 32.8,
        "pricePerMonth": null,
        "totalPrice": 164,
        "note": ""
      }
    ],
    "minPrice": 32.8,
    "featured": false
  },
  {
    "slug": "premiumssl",
    "name": "InstantSSL Premium (OV)",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$76.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "premiumssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 95,
        "pricePerMonth": null,
        "totalPrice": 95,
        "note": ""
      },
      {
        "id": "premiumssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 83.13,
        "pricePerMonth": null,
        "totalPrice": 166.26,
        "note": ""
      },
      {
        "id": "premiumssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 79.17,
        "pricePerMonth": null,
        "totalPrice": 237.51,
        "note": ""
      },
      {
        "id": "premiumssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 77.19,
        "pricePerMonth": null,
        "totalPrice": 308.76,
        "note": ""
      },
      {
        "id": "premiumssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 76,
        "pricePerMonth": null,
        "totalPrice": 380,
        "note": ""
      }
    ],
    "minPrice": 76,
    "featured": false
  },
  {
    "slug": "premiumssl-wildcard",
    "name": "InstantSSL Premium Wildcard (OV)",
    "brand": "Comodo",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$164.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "premiumssl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 205,
        "pricePerMonth": null,
        "totalPrice": 205,
        "note": ""
      },
      {
        "id": "premiumssl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 179.38,
        "pricePerMonth": null,
        "totalPrice": 358.76,
        "note": ""
      },
      {
        "id": "premiumssl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 170.83,
        "pricePerMonth": null,
        "totalPrice": 512.49,
        "note": ""
      },
      {
        "id": "premiumssl-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 166.56,
        "pricePerMonth": null,
        "totalPrice": 666.24,
        "note": ""
      },
      {
        "id": "premiumssl-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 164,
        "pricePerMonth": null,
        "totalPrice": 820,
        "note": ""
      }
    ],
    "minPrice": 164,
    "featured": false
  },
  {
    "slug": "instantssl-pro",
    "name": "InstantSSL Pro (OV)",
    "brand": "Comodo",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$48.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$100,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "instantssl-pro-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 60,
        "pricePerMonth": null,
        "totalPrice": 60,
        "note": ""
      },
      {
        "id": "instantssl-pro-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 52.5,
        "pricePerMonth": null,
        "totalPrice": 105,
        "note": ""
      },
      {
        "id": "instantssl-pro-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 50,
        "pricePerMonth": null,
        "totalPrice": 150,
        "note": ""
      },
      {
        "id": "instantssl-pro-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 48.75,
        "pricePerMonth": null,
        "totalPrice": 195,
        "note": ""
      },
      {
        "id": "instantssl-pro-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 48,
        "pricePerMonth": null,
        "totalPrice": 240,
        "note": ""
      }
    ],
    "minPrice": 48,
    "featured": false
  },
  {
    "slug": "pci-scanning-enterprise-edition",
    "name": "PCI Scanning Enterprise Edition",
    "brand": "Comodo",
    "rawCategory": "PCI Scanning & Vulnerability",
    "category": "Web Security & Services",
    "validationType": "Standard",
    "startingPrice": "$249.17/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "pci-scanning-enterprise-edition-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 299,
        "pricePerMonth": null,
        "totalPrice": 299,
        "note": ""
      },
      {
        "id": "pci-scanning-enterprise-edition-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 261.63,
        "pricePerMonth": null,
        "totalPrice": 523.26,
        "note": ""
      },
      {
        "id": "pci-scanning-enterprise-edition-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 249.17,
        "pricePerMonth": null,
        "totalPrice": 747.51,
        "note": ""
      }
    ],
    "minPrice": 249.17,
    "featured": false
  },
  {
    "slug": "positivessl",
    "name": "PositiveSSL (DV)",
    "brand": "Comodo",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$16.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$50,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "positivessl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 20,
        "pricePerMonth": null,
        "totalPrice": 20,
        "note": ""
      },
      {
        "id": "positivessl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 17.5,
        "pricePerMonth": null,
        "totalPrice": 35,
        "note": ""
      },
      {
        "id": "positivessl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 16.67,
        "pricePerMonth": null,
        "totalPrice": 50.01,
        "note": ""
      },
      {
        "id": "positivessl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 16.25,
        "pricePerMonth": null,
        "totalPrice": 65,
        "note": ""
      },
      {
        "id": "positivessl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 16,
        "pricePerMonth": null,
        "totalPrice": 80,
        "note": ""
      }
    ],
    "minPrice": 16,
    "featured": true
  },
  {
    "slug": "positivessl-ev",
    "name": "PositiveSSL EV",
    "brand": "Comodo",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$79.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,000,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "positivessl-ev-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 99.98,
        "pricePerMonth": null,
        "totalPrice": 99.98,
        "note": ""
      },
      {
        "id": "positivessl-ev-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 87.49,
        "pricePerMonth": null,
        "totalPrice": 174.98,
        "note": ""
      },
      {
        "id": "positivessl-ev-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 83.32,
        "pricePerMonth": null,
        "totalPrice": 249.96,
        "note": ""
      },
      {
        "id": "positivessl-ev-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 81.24,
        "pricePerMonth": null,
        "totalPrice": 324.96,
        "note": ""
      },
      {
        "id": "positivessl-ev-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 79.98,
        "pricePerMonth": null,
        "totalPrice": 399.9,
        "note": ""
      }
    ],
    "minPrice": 79.98,
    "featured": false
  },
  {
    "slug": "positivessl-ev-multidomain",
    "name": "PositiveSSL EV Multi-Domain",
    "brand": "Comodo",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$144.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $60.00/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$1,000,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "positivessl-ev-multidomain-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 180,
        "pricePerMonth": null,
        "totalPrice": 180,
        "note": ""
      },
      {
        "id": "positivessl-ev-multidomain-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 157.5,
        "pricePerMonth": null,
        "totalPrice": 315,
        "note": ""
      },
      {
        "id": "positivessl-ev-multidomain-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 150,
        "pricePerMonth": null,
        "totalPrice": 450,
        "note": ""
      },
      {
        "id": "positivessl-ev-multidomain-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 146.25,
        "pricePerMonth": null,
        "totalPrice": 585,
        "note": ""
      },
      {
        "id": "positivessl-ev-multidomain-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 144,
        "pricePerMonth": null,
        "totalPrice": 720,
        "note": ""
      }
    ],
    "minPrice": 144,
    "featured": false
  },
  {
    "slug": "positive-multidomain-ssl",
    "name": "PositiveSSL Multi-Domain (DV)",
    "brand": "Comodo",
    "rawCategory": "DV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "DV",
    "startingPrice": "$120.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $46.00/year (2 SAN Incl.); Maximum Total # of Domains: 1000; Default Domains: 3",
    "warranty": "$50,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "positive-multidomain-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 150,
        "pricePerMonth": null,
        "totalPrice": 150,
        "note": ""
      },
      {
        "id": "positive-multidomain-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 131.25,
        "pricePerMonth": null,
        "totalPrice": 262.5,
        "note": ""
      },
      {
        "id": "positive-multidomain-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 125,
        "pricePerMonth": null,
        "totalPrice": 375,
        "note": ""
      },
      {
        "id": "positive-multidomain-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 121.88,
        "pricePerMonth": null,
        "totalPrice": 487.52,
        "note": ""
      },
      {
        "id": "positive-multidomain-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 120,
        "pricePerMonth": null,
        "totalPrice": 600,
        "note": ""
      }
    ],
    "minPrice": 120,
    "featured": false
  },
  {
    "slug": "positive-multi-domain-wildcard-certificate",
    "name": "PositiveSSL Multi-Domain Wildcard (DV)",
    "brand": "Comodo",
    "rawCategory": "DV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "DV",
    "startingPrice": "$215.20/yr",
    "sanPricing": "2 additional SAN included; Additional Domain/SAN Info:; Each Additional Domain: $76.00/year (2 SAN Incl.); Maximum Total # of Domains: 1000; Default Domains: 3",
    "warranty": "$50,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "positive-multi-domain-wildcard-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 269,
        "pricePerMonth": null,
        "totalPrice": 269,
        "note": ""
      },
      {
        "id": "positive-multi-domain-wildcard-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 235.38,
        "pricePerMonth": null,
        "totalPrice": 470.76,
        "note": ""
      },
      {
        "id": "positive-multi-domain-wildcard-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 224.17,
        "pricePerMonth": null,
        "totalPrice": 672.51,
        "note": ""
      },
      {
        "id": "positive-multi-domain-wildcard-certificate-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 218.56,
        "pricePerMonth": null,
        "totalPrice": 874.24,
        "note": ""
      },
      {
        "id": "positive-multi-domain-wildcard-certificate-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 215.2,
        "pricePerMonth": null,
        "totalPrice": 1076,
        "note": ""
      }
    ],
    "minPrice": 215.2,
    "featured": false
  },
  {
    "slug": "positivessl-wildcard",
    "name": "PositiveSSL Wildcard (DV)",
    "brand": "Comodo",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$128.00/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$50,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "positivessl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 160,
        "pricePerMonth": null,
        "totalPrice": 160,
        "note": ""
      },
      {
        "id": "positivessl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 140,
        "pricePerMonth": null,
        "totalPrice": 280,
        "note": ""
      },
      {
        "id": "positivessl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 133.33,
        "pricePerMonth": null,
        "totalPrice": 399.99,
        "note": ""
      },
      {
        "id": "positivessl-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 130,
        "pricePerMonth": null,
        "totalPrice": 520,
        "note": ""
      },
      {
        "id": "positivessl-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 128,
        "pricePerMonth": null,
        "totalPrice": 640,
        "note": ""
      }
    ],
    "minPrice": 128,
    "featured": false
  },
  {
    "slug": "basic",
    "name": "DigiCert Basic SSL/TLS Certificates",
    "brand": "DigiCert",
    "rawCategory": "SSL Certificate",
    "category": "Enterprise SSL",
    "validationType": "Standard",
    "startingPrice": "$243.65/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "basic-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 243.65,
        "pricePerMonth": null,
        "totalPrice": 243.65,
        "note": ""
      }
    ],
    "minPrice": 243.65,
    "featured": false
  },
  {
    "slug": "secure-site",
    "name": "DigiCert Secure Site SSL/TLS",
    "brand": "DigiCert",
    "rawCategory": "SSL Certificate",
    "category": "Enterprise SSL",
    "validationType": "Standard",
    "startingPrice": "$408.45/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 408.45,
        "pricePerMonth": null,
        "totalPrice": 408.45,
        "note": ""
      }
    ],
    "minPrice": 408.45,
    "featured": false
  },
  {
    "slug": "basic-ev-ssl",
    "name": "Basic EV (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$356.35/yr",
    "sanPricing": "Standard Domain: $175.07/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "2-24 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "basic-ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 381.8,
        "pricePerMonth": null,
        "totalPrice": 381.8,
        "note": ""
      },
      {
        "id": "basic-ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 362.71,
        "pricePerMonth": null,
        "totalPrice": 725.42,
        "note": ""
      },
      {
        "id": "basic-ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 356.35,
        "pricePerMonth": null,
        "totalPrice": 1069.05,
        "note": ""
      }
    ],
    "minPrice": 356.35,
    "featured": false
  },
  {
    "slug": "basic-ov-ssl",
    "name": "Basic OV (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$239.37/yr",
    "sanPricing": "Standard Domain: $158.81/year; Wildcard Domain: $678.61/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "2 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "basic-ov-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 256.47,
        "pricePerMonth": null,
        "totalPrice": 256.47,
        "note": ""
      },
      {
        "id": "basic-ov-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 243.65,
        "pricePerMonth": null,
        "totalPrice": 487.3,
        "note": ""
      },
      {
        "id": "basic-ov-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 239.37,
        "pricePerMonth": null,
        "totalPrice": 718.11,
        "note": ""
      }
    ],
    "minPrice": 239.37,
    "featured": false
  },
  {
    "slug": "code-signing-certificate",
    "name": "DigiCert Code Signing Certificate",
    "brand": "DigiCert",
    "rawCategory": "Code Signing",
    "category": "Code Signing",
    "validationType": "OV",
    "startingPrice": "$438.24/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "0-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "code-signing-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 438.24,
        "pricePerMonth": null,
        "totalPrice": 438.24,
        "note": ""
      }
    ],
    "minPrice": 438.24,
    "featured": false
  },
  {
    "slug": "bimi-common-mark-certificate",
    "name": "DigiCert Common Mark Certificate (CMC)",
    "brand": "DigiCert",
    "rawCategory": "Mark Certificate",
    "category": "Mark Certificates (BIMI)",
    "validationType": "CMC",
    "startingPrice": "$1052.80/yr",
    "sanPricing": "Each Additional Domain: $1,089.00/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "",
    "issuanceTime": "3-7 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "bimi-common-mark-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1128,
        "pricePerMonth": null,
        "totalPrice": 1128,
        "note": ""
      },
      {
        "id": "bimi-common-mark-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1072,
        "pricePerMonth": null,
        "totalPrice": 2144,
        "note": ""
      },
      {
        "id": "bimi-common-mark-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1052.8,
        "pricePerMonth": null,
        "totalPrice": 3158.4,
        "note": ""
      }
    ],
    "minPrice": 1052.8,
    "featured": false
  },
  {
    "slug": "document-signing",
    "name": "DigiCert Document Signing Certificate",
    "brand": "DigiCert",
    "rawCategory": "Document Signing",
    "category": "Document Signing",
    "validationType": "Standard",
    "startingPrice": "$300.00/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "document-signing-1",
        "label": "Individual 500 - 1 Year",
        "months": 12,
        "pricePerYear": 329.73,
        "pricePerMonth": null,
        "totalPrice": 329.73,
        "note": ""
      },
      {
        "id": "document-signing-2",
        "label": "Individual 500 - 2 Years",
        "months": 24,
        "pricePerYear": 313.24,
        "pricePerMonth": null,
        "totalPrice": 626.48,
        "note": ""
      },
      {
        "id": "document-signing-3",
        "label": "Individual 500 - 3 Years",
        "months": 36,
        "pricePerYear": 307.75,
        "pricePerMonth": null,
        "totalPrice": 923.24,
        "note": ""
      },
      {
        "id": "document-signing-4",
        "label": "Individual 2000 - 1 Year",
        "months": 12,
        "pricePerYear": 503.73,
        "pricePerMonth": null,
        "totalPrice": 503.73,
        "note": ""
      },
      {
        "id": "document-signing-5",
        "label": "Individual 2000 - 2 Years",
        "months": 24,
        "pricePerYear": 478.54,
        "pricePerMonth": null,
        "totalPrice": 957.08,
        "note": ""
      },
      {
        "id": "document-signing-6",
        "label": "Individual 2000 - 3 Years",
        "months": 36,
        "pricePerYear": 470.15,
        "pricePerMonth": null,
        "totalPrice": 1410.44,
        "note": ""
      },
      {
        "id": "document-signing-7",
        "label": "Organization 2000 - 1 Year",
        "months": 12,
        "pricePerYear": 503.73,
        "pricePerMonth": null,
        "totalPrice": 503.73,
        "note": ""
      },
      {
        "id": "document-signing-8",
        "label": "Organization 2000 - 2 Years",
        "months": 24,
        "pricePerYear": 478.54,
        "pricePerMonth": null,
        "totalPrice": 957.08,
        "note": ""
      },
      {
        "id": "document-signing-9",
        "label": "Organization 2000 - 3 Years",
        "months": 36,
        "pricePerYear": 470.15,
        "pricePerMonth": null,
        "totalPrice": 1410.44,
        "note": ""
      },
      {
        "id": "document-signing-10",
        "label": "Organization 5000 - 1 Year",
        "months": 12,
        "pricePerYear": 778.65,
        "pricePerMonth": null,
        "totalPrice": 778.65,
        "note": ""
      },
      {
        "id": "document-signing-11",
        "label": "Organization 5000 - 2 Years",
        "months": 24,
        "pricePerYear": 739.72,
        "pricePerMonth": null,
        "totalPrice": 1479.43,
        "note": ""
      },
      {
        "id": "document-signing-12",
        "label": "Organization 5000 - 3 Years",
        "months": 36,
        "pricePerYear": 726.74,
        "pricePerMonth": null,
        "totalPrice": 2180.22,
        "note": ""
      }
    ],
    "minPrice": 307.75,
    "featured": false
  },
  {
    "slug": "code-signing-ev-certificate",
    "name": "DigiCert EV Code Signing Certificate",
    "brand": "DigiCert",
    "rawCategory": "EV Code Signing",
    "category": "Code Signing",
    "validationType": "EV",
    "startingPrice": "$617.52/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "0-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "code-signing-ev-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 617.52,
        "pricePerMonth": null,
        "totalPrice": 617.52,
        "note": ""
      }
    ],
    "minPrice": 617.52,
    "featured": false
  },
  {
    "slug": "smime-certificate",
    "name": "DigiCert Secure Email Certificate for Individuals (S/MIME Class 1)",
    "brand": "DigiCert",
    "rawCategory": "S/MIME Email",
    "category": "Email (S/MIME)",
    "validationType": "Mailbox-Validated",
    "startingPrice": "$18.05/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "N/A",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "smime-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 19,
        "pricePerMonth": null,
        "totalPrice": 19,
        "note": ""
      },
      {
        "id": "smime-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 18.05,
        "pricePerMonth": null,
        "totalPrice": 36.1,
        "note": ""
      }
    ],
    "minPrice": 18.05,
    "featured": false
  },
  {
    "slug": "email-certificate",
    "name": "DigiCert Secure Email for Business (Premium)",
    "brand": "DigiCert",
    "rawCategory": "S/MIME Email",
    "category": "Email (S/MIME)",
    "validationType": "OV",
    "startingPrice": "$36.10/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "N/A",
    "issuanceTime": "0-2 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "email-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 38,
        "pricePerMonth": null,
        "totalPrice": 38,
        "note": ""
      },
      {
        "id": "email-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 36.1,
        "pricePerMonth": null,
        "totalPrice": 72.2,
        "note": ""
      }
    ],
    "minPrice": 36.1,
    "featured": false
  },
  {
    "slug": "secure-site-ev-ssl-flex",
    "name": "DigiCert Secure Site EV (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$910.72/yr",
    "sanPricing": "Standard Domain: $821.70/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "2-24 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-ev-ssl-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 993.51,
        "pricePerMonth": null,
        "totalPrice": 993.51,
        "note": ""
      },
      {
        "id": "secure-site-ev-ssl-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 943.84,
        "pricePerMonth": null,
        "totalPrice": 1887.68,
        "note": ""
      },
      {
        "id": "secure-site-ev-ssl-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 910.72,
        "pricePerMonth": null,
        "totalPrice": 2732.16,
        "note": ""
      }
    ],
    "minPrice": 910.72,
    "featured": false
  },
  {
    "slug": "secure-site-ev-multi-domain-ssl",
    "name": "DigiCert Secure Site EV Multi-Domain SSL",
    "brand": "DigiCert",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$2554.12/yr",
    "sanPricing": "Each Additional Domain: $821.70/year (2 SAN Incl.); Maximum Total # of Domains: 248; Default Domains: 3",
    "warranty": "$1,750,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-ev-multi-domain-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 2786.31,
        "pricePerMonth": null,
        "totalPrice": 2786.31,
        "note": ""
      },
      {
        "id": "secure-site-ev-multi-domain-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 2647,
        "pricePerMonth": null,
        "totalPrice": 5294,
        "note": ""
      },
      {
        "id": "secure-site-ev-multi-domain-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 2554.12,
        "pricePerMonth": null,
        "totalPrice": 7662.36,
        "note": ""
      }
    ],
    "minPrice": 2554.12,
    "featured": false
  },
  {
    "slug": "secure-site-ev-ssl",
    "name": "DigiCert Secure Site EV SSL",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$910.72/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 993.51,
        "pricePerMonth": null,
        "totalPrice": 993.51,
        "note": ""
      },
      {
        "id": "secure-site-ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 943.84,
        "pricePerMonth": null,
        "totalPrice": 1887.68,
        "note": ""
      },
      {
        "id": "secure-site-ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 910.72,
        "pricePerMonth": null,
        "totalPrice": 2732.16,
        "note": ""
      }
    ],
    "minPrice": 910.72,
    "featured": true
  },
  {
    "slug": "secure-site-multi-domain-ssl",
    "name": "DigiCert Secure Site Multi-Domain SSL",
    "brand": "DigiCert",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$1288.85/yr",
    "sanPricing": "Each Additional Domain: $298.25/year (3 SAN Incl.); Maximum Total # of Domains: 249; Default Domains: 4",
    "warranty": "$1,750,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-multi-domain-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1406.02,
        "pricePerMonth": null,
        "totalPrice": 1406.02,
        "note": ""
      },
      {
        "id": "secure-site-multi-domain-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1335.72,
        "pricePerMonth": null,
        "totalPrice": 2671.44,
        "note": ""
      },
      {
        "id": "secure-site-multi-domain-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1288.85,
        "pricePerMonth": null,
        "totalPrice": 3866.55,
        "note": ""
      }
    ],
    "minPrice": 1288.85,
    "featured": false
  },
  {
    "slug": "secure-site-ssl-flex",
    "name": "DigiCert Secure Site OV (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$394.11/yr",
    "sanPricing": "Standard Domain: $298.25/year; Wildcard Domain: $1,783.39/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "2 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-ssl-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 429.94,
        "pricePerMonth": null,
        "totalPrice": 429.94,
        "note": ""
      },
      {
        "id": "secure-site-ssl-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 408.44,
        "pricePerMonth": null,
        "totalPrice": 816.88,
        "note": ""
      },
      {
        "id": "secure-site-ssl-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 394.11,
        "pricePerMonth": null,
        "totalPrice": 1182.33,
        "note": ""
      }
    ],
    "minPrice": 394.11,
    "featured": false
  },
  {
    "slug": "secure-site-pro-ev-ssl-flex",
    "name": "DigiCert Secure Site Pro EV (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$1406.78/yr",
    "sanPricing": "Each Additional Domain: $1,406.78/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$2,000,000",
    "issuanceTime": "2-24 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-pro-ev-ssl-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1534.67,
        "pricePerMonth": null,
        "totalPrice": 1534.67,
        "note": ""
      },
      {
        "id": "secure-site-pro-ev-ssl-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1457.94,
        "pricePerMonth": null,
        "totalPrice": 2915.88,
        "note": ""
      },
      {
        "id": "secure-site-pro-ev-ssl-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1406.78,
        "pricePerMonth": null,
        "totalPrice": 4220.34,
        "note": ""
      }
    ],
    "minPrice": 1406.78,
    "featured": false
  },
  {
    "slug": "secure-site-pro-ev-ssl",
    "name": "DigiCert Secure Site Pro EV SSL",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$1406.78/yr",
    "sanPricing": "Each Additional Domain: $1,406.78/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$2,000,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-pro-ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1534.67,
        "pricePerMonth": null,
        "totalPrice": 1534.67,
        "note": ""
      },
      {
        "id": "secure-site-pro-ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1457.94,
        "pricePerMonth": null,
        "totalPrice": 2915.88,
        "note": ""
      },
      {
        "id": "secure-site-pro-ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1406.78,
        "pricePerMonth": null,
        "totalPrice": 4220.34,
        "note": ""
      }
    ],
    "minPrice": 1406.78,
    "featured": true
  },
  {
    "slug": "secure-site-pro-ssl",
    "name": "DigiCert Secure Site Pro SSL",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$982.24/yr",
    "sanPricing": "Each Additional Domain: $982.24/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$2,000,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-pro-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1071.53,
        "pricePerMonth": null,
        "totalPrice": 1071.53,
        "note": ""
      },
      {
        "id": "secure-site-pro-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1017.96,
        "pricePerMonth": null,
        "totalPrice": 2035.92,
        "note": ""
      },
      {
        "id": "secure-site-pro-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 982.24,
        "pricePerMonth": null,
        "totalPrice": 2946.72,
        "note": ""
      }
    ],
    "minPrice": 982.24,
    "featured": false
  },
  {
    "slug": "secure-site-pro-ssl-flex",
    "name": "DigiCert Secure Site Pro SSL (FLEX)",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$982.24/yr",
    "sanPricing": "Standard Domain: $982.24/year; Wildcard Domain: $3,744.06/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$2,000,000",
    "issuanceTime": "2 hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-pro-ssl-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1071.53,
        "pricePerMonth": null,
        "totalPrice": 1071.53,
        "note": ""
      },
      {
        "id": "secure-site-pro-ssl-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1017.96,
        "pricePerMonth": null,
        "totalPrice": 2035.92,
        "note": ""
      },
      {
        "id": "secure-site-pro-ssl-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 982.24,
        "pricePerMonth": null,
        "totalPrice": 2946.72,
        "note": ""
      }
    ],
    "minPrice": 982.24,
    "featured": false
  },
  {
    "slug": "secure-site-ssl",
    "name": "DigiCert Secure Site SSL",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$394.11/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 429.94,
        "pricePerMonth": null,
        "totalPrice": 429.94,
        "note": ""
      },
      {
        "id": "secure-site-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 408.45,
        "pricePerMonth": null,
        "totalPrice": 816.9,
        "note": ""
      },
      {
        "id": "secure-site-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 394.11,
        "pricePerMonth": null,
        "totalPrice": 1182.33,
        "note": ""
      }
    ],
    "minPrice": 394.11,
    "featured": false
  },
  {
    "slug": "secure-site-wildcard-ssl",
    "name": "DigiCert Secure Site SSL Wildcard",
    "brand": "DigiCert",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$1879.26/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,750,000",
    "issuanceTime": "1 Day",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-wildcard-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 2050.1,
        "pricePerMonth": null,
        "totalPrice": 2050.1,
        "note": ""
      },
      {
        "id": "secure-site-wildcard-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1947.6,
        "pricePerMonth": null,
        "totalPrice": 3895.2,
        "note": ""
      },
      {
        "id": "secure-site-wildcard-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1879.26,
        "pricePerMonth": null,
        "totalPrice": 5637.78,
        "note": ""
      }
    ],
    "minPrice": 1879.26,
    "featured": false
  },
  {
    "slug": "bimi-verified-mark-certificate",
    "name": "DigiCert Verified Mark Certificates (VMC)",
    "brand": "DigiCert",
    "rawCategory": "Mark Certificate",
    "category": "Mark Certificates (BIMI)",
    "validationType": "VMC",
    "startingPrice": "$1425.76/yr",
    "sanPricing": "Each Additional Domain: $1,425.76/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "",
    "issuanceTime": "3-7 days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "bimi-verified-mark-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1527.6,
        "pricePerMonth": null,
        "totalPrice": 1527.6,
        "note": ""
      },
      {
        "id": "bimi-verified-mark-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 1451.22,
        "pricePerMonth": null,
        "totalPrice": 2902.44,
        "note": ""
      },
      {
        "id": "bimi-verified-mark-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 1425.76,
        "pricePerMonth": null,
        "totalPrice": 4277.28,
        "note": ""
      }
    ],
    "minPrice": 1425.76,
    "featured": true
  },
  {
    "slug": "ev-multi-domain",
    "name": "EV Multi-Domain SSL",
    "brand": "DigiCert",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$715.79/yr",
    "sanPricing": "Each Additional Domain: $175.07/year (2 SAN Incl.); Maximum Total # of Domains: 249; Default Domains: 3",
    "warranty": "$1,000,000",
    "issuanceTime": "Hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "ev-multi-domain-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 766.92,
        "pricePerMonth": null,
        "totalPrice": 766.92,
        "note": ""
      },
      {
        "id": "ev-multi-domain-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 728.58,
        "pricePerMonth": null,
        "totalPrice": 1457.16,
        "note": ""
      },
      {
        "id": "ev-multi-domain-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 715.79,
        "pricePerMonth": null,
        "totalPrice": 2147.37,
        "note": ""
      }
    ],
    "minPrice": 715.79,
    "featured": false
  },
  {
    "slug": "ev-ssl",
    "name": "Extended Validation SSL",
    "brand": "DigiCert",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$356.35/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,000,000",
    "issuanceTime": "Hours",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 381.8,
        "pricePerMonth": null,
        "totalPrice": 381.8,
        "note": ""
      },
      {
        "id": "ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 362.71,
        "pricePerMonth": null,
        "totalPrice": 725.42,
        "note": ""
      },
      {
        "id": "ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 356.35,
        "pricePerMonth": null,
        "totalPrice": 1069.05,
        "note": ""
      }
    ],
    "minPrice": 356.35,
    "featured": false
  },
  {
    "slug": "multi-domain-ssl",
    "name": "Multi-Domain SSL",
    "brand": "DigiCert",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$715.79/yr",
    "sanPricing": "Each Additional Domain: $158.81/year (3 SAN Incl.); Maximum Total # of Domains: 249; Default Domains: 4",
    "warranty": "$1,000,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "multi-domain-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 766.92,
        "pricePerMonth": null,
        "totalPrice": 766.92,
        "note": ""
      },
      {
        "id": "multi-domain-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 728.58,
        "pricePerMonth": null,
        "totalPrice": 1457.16,
        "note": ""
      },
      {
        "id": "multi-domain-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 715.79,
        "pricePerMonth": null,
        "totalPrice": 2147.37,
        "note": ""
      }
    ],
    "minPrice": 715.79,
    "featured": false
  },
  {
    "slug": "standard-ssl",
    "name": "Standard SSL",
    "brand": "DigiCert",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$239.37/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,000,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "standard-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 256.47,
        "pricePerMonth": null,
        "totalPrice": 256.47,
        "note": ""
      },
      {
        "id": "standard-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 243.65,
        "pricePerMonth": null,
        "totalPrice": 487.3,
        "note": ""
      },
      {
        "id": "standard-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 239.37,
        "pricePerMonth": null,
        "totalPrice": 718.11,
        "note": ""
      }
    ],
    "minPrice": 239.37,
    "featured": false
  },
  {
    "slug": "secure-site-pro",
    "name": "DigiCert Secure Site Pro",
    "brand": "DigiCert",
    "rawCategory": "SSL Certificate",
    "category": "Enterprise SSL",
    "validationType": "Standard",
    "startingPrice": "$1017.96/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "secure-site-pro-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1017.96,
        "pricePerMonth": null,
        "totalPrice": 1017.96,
        "note": ""
      }
    ],
    "minPrice": 1017.96,
    "featured": false
  },
  {
    "slug": "wildcard-ssl",
    "name": "Wildcard SSL",
    "brand": "DigiCert",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$759.17/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,000,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic, Digicert Seal",
    "notes": "",
    "variants": [
      {
        "id": "wildcard-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 813.4,
        "pricePerMonth": null,
        "totalPrice": 813.4,
        "note": ""
      },
      {
        "id": "wildcard-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 772.73,
        "pricePerMonth": null,
        "totalPrice": 1545.46,
        "note": ""
      },
      {
        "id": "wildcard-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 759.17,
        "pricePerMonth": null,
        "totalPrice": 2277.51,
        "note": ""
      }
    ],
    "minPrice": 759.17,
    "featured": false
  },
  {
    "slug": "geotrust-dv-automate",
    "name": "GeoTrust DV Plan + Automate",
    "brand": "GeoTrust",
    "rawCategory": "Automated SSL / ACME",
    "category": "Automated SSL (ACME)",
    "validationType": "DV",
    "startingPrice": "$89.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "geotrust-dv-automate-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 89.98,
        "pricePerMonth": null,
        "totalPrice": 89.98,
        "note": ""
      }
    ],
    "minPrice": 89.98,
    "featured": false
  },
  {
    "slug": "geotrust-dv-ssl-flex",
    "name": "GeoTrust DV SSL (FLEX)",
    "brand": "GeoTrust",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$79.31/yr",
    "sanPricing": "Standard Domain: $32.18/year; Wildcard Domain: $232.85/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "geotrust-dv-ssl-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 84.98,
        "pricePerMonth": null,
        "totalPrice": 84.98,
        "note": ""
      },
      {
        "id": "geotrust-dv-ssl-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 80.73,
        "pricePerMonth": null,
        "totalPrice": 161.46,
        "note": ""
      },
      {
        "id": "geotrust-dv-ssl-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 79.31,
        "pricePerMonth": null,
        "totalPrice": 237.93,
        "note": ""
      }
    ],
    "minPrice": 79.31,
    "featured": false
  },
  {
    "slug": "geotrust-wildcard-dv-automate",
    "name": "GeoTrust DV Wildcard Plan + Automate",
    "brand": "GeoTrust",
    "rawCategory": "Automated SSL / Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$299.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "geotrust-wildcard-dv-automate-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 299.98,
        "pricePerMonth": null,
        "totalPrice": 299.98,
        "note": ""
      }
    ],
    "minPrice": 299.98,
    "featured": false
  },
  {
    "slug": "quickssl-premium",
    "name": "GeoTrust QuickSSL Premium",
    "brand": "GeoTrust",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$79.31/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "quickssl-premium-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 84.98,
        "pricePerMonth": null,
        "totalPrice": 84.98,
        "note": ""
      },
      {
        "id": "quickssl-premium-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 80.73,
        "pricePerMonth": null,
        "totalPrice": 161.46,
        "note": ""
      },
      {
        "id": "quickssl-premium-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 79.31,
        "pricePerMonth": null,
        "totalPrice": 237.93,
        "note": ""
      }
    ],
    "minPrice": 79.31,
    "featured": false
  },
  {
    "slug": "quicksslpremium-san-certificate",
    "name": "GeoTrust QuickSSL Premium SAN",
    "brand": "GeoTrust",
    "rawCategory": "DV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "DV",
    "startingPrice": "$177.33/yr",
    "sanPricing": "4 additional SAN included; Default Domains: 5",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "quicksslpremium-san-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 190,
        "pricePerMonth": null,
        "totalPrice": 190,
        "note": ""
      },
      {
        "id": "quicksslpremium-san-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 180.5,
        "pricePerMonth": null,
        "totalPrice": 361,
        "note": ""
      },
      {
        "id": "quicksslpremium-san-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 177.33,
        "pricePerMonth": null,
        "totalPrice": 531.99,
        "note": ""
      }
    ],
    "minPrice": 177.33,
    "featured": false
  },
  {
    "slug": "quickssl-premium-wildcard",
    "name": "GeoTrust QuickSSL Premium Wildcard",
    "brand": "GeoTrust",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$279.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "quickssl-premium-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 299.98,
        "pricePerMonth": null,
        "totalPrice": 299.98,
        "note": ""
      },
      {
        "id": "quickssl-premium-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 284.98,
        "pricePerMonth": null,
        "totalPrice": 569.96,
        "note": ""
      },
      {
        "id": "quickssl-premium-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 279.98,
        "pricePerMonth": null,
        "totalPrice": 839.94,
        "note": ""
      }
    ],
    "minPrice": 279.98,
    "featured": false
  },
  {
    "slug": "true-businessid",
    "name": "GeoTrust True BusinessID",
    "brand": "GeoTrust",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$111.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 119.98,
        "pricePerMonth": null,
        "totalPrice": 119.98,
        "note": ""
      },
      {
        "id": "true-businessid-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 113.98,
        "pricePerMonth": null,
        "totalPrice": 227.96,
        "note": ""
      },
      {
        "id": "true-businessid-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 111.98,
        "pricePerMonth": null,
        "totalPrice": 335.94,
        "note": ""
      }
    ],
    "minPrice": 111.98,
    "featured": false
  },
  {
    "slug": "true-businessid-multi-domain",
    "name": "GeoTrust True BusinessID Multi-Domain",
    "brand": "GeoTrust",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$317.31/yr",
    "sanPricing": "4 additional SAN included; Each Additional Domain: $40.58/year (4 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 5",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-multi-domain-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 339.98,
        "pricePerMonth": null,
        "totalPrice": 339.98,
        "note": ""
      },
      {
        "id": "true-businessid-multi-domain-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 322.98,
        "pricePerMonth": null,
        "totalPrice": 645.96,
        "note": ""
      },
      {
        "id": "true-businessid-multi-domain-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 317.31,
        "pricePerMonth": null,
        "totalPrice": 951.93,
        "note": ""
      }
    ],
    "minPrice": 317.31,
    "featured": false
  },
  {
    "slug": "true-businessid-multi-domain-wildcard",
    "name": "GeoTrust True BusinessID Multi-Domain Wildcard",
    "brand": "GeoTrust",
    "rawCategory": "OV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "OV",
    "startingPrice": "$562.36/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $223.51/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-multi-domain-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 602.53,
        "pricePerMonth": null,
        "totalPrice": 602.53,
        "note": ""
      },
      {
        "id": "true-businessid-multi-domain-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 572.4,
        "pricePerMonth": null,
        "totalPrice": 1144.8,
        "note": ""
      },
      {
        "id": "true-businessid-multi-domain-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 562.36,
        "pricePerMonth": null,
        "totalPrice": 1687.08,
        "note": ""
      }
    ],
    "minPrice": 562.36,
    "featured": false
  },
  {
    "slug": "true-businessid-wildcard",
    "name": "GeoTrust True BusinessID Wildcard",
    "brand": "GeoTrust",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$429.31/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 459.98,
        "pricePerMonth": null,
        "totalPrice": 459.98,
        "note": ""
      },
      {
        "id": "true-businessid-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 436.98,
        "pricePerMonth": null,
        "totalPrice": 873.96,
        "note": ""
      },
      {
        "id": "true-businessid-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 429.31,
        "pricePerMonth": null,
        "totalPrice": 1287.93,
        "note": ""
      }
    ],
    "minPrice": 429.31,
    "featured": false
  },
  {
    "slug": "true-businessid-with-ev-multi-domain",
    "name": "GeoTrust True BusinessID w/ EV Multi-Domain",
    "brand": "GeoTrust",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$465.64/yr",
    "sanPricing": "4 additional SAN included; Each Additional Domain: $63.91/year (4 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 5",
    "warranty": "$1,500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-with-ev-multi-domain-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 498.9,
        "pricePerMonth": null,
        "totalPrice": 498.9,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-multi-domain-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 473.96,
        "pricePerMonth": null,
        "totalPrice": 947.92,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-multi-domain-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 465.64,
        "pricePerMonth": null,
        "totalPrice": 1396.92,
        "note": ""
      }
    ],
    "minPrice": 465.64,
    "featured": false
  },
  {
    "slug": "true-businessid-with-ev",
    "name": "GeoTrust True BusinessID with EV",
    "brand": "GeoTrust",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$205.31/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-with-ev-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 219.98,
        "pricePerMonth": null,
        "totalPrice": 219.98,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 208.98,
        "pricePerMonth": null,
        "totalPrice": 417.96,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 205.31,
        "pricePerMonth": null,
        "totalPrice": 615.93,
        "note": ""
      }
    ],
    "minPrice": 205.31,
    "featured": true
  },
  {
    "slug": "true-businessid-with-ev-flex",
    "name": "GeoTrust TrueBusiness ID EV (FLEX)",
    "brand": "GeoTrust",
    "rawCategory": "EV",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$205.24/yr",
    "sanPricing": "Standard Domain: $40.58/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-with-ev-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 219.9,
        "pricePerMonth": null,
        "totalPrice": 219.9,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 208.91,
        "pricePerMonth": null,
        "totalPrice": 417.82,
        "note": ""
      },
      {
        "id": "true-businessid-with-ev-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 205.24,
        "pricePerMonth": null,
        "totalPrice": 615.72,
        "note": ""
      }
    ],
    "minPrice": 205.24,
    "featured": false
  },
  {
    "slug": "true-businessid-flex",
    "name": "GeoTrust TrueBusiness ID OV (FLEX)",
    "brand": "GeoTrust",
    "rawCategory": "OV",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$111.98/yr",
    "sanPricing": "Standard Domain: $40.58/year; Wildcard Domain: $358.85/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "true-businessid-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 119.98,
        "pricePerMonth": null,
        "totalPrice": 119.98,
        "note": ""
      },
      {
        "id": "true-businessid-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 113.98,
        "pricePerMonth": null,
        "totalPrice": 227.96,
        "note": ""
      },
      {
        "id": "true-businessid-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 111.98,
        "pricePerMonth": null,
        "totalPrice": 335.94,
        "note": ""
      }
    ],
    "minPrice": 111.98,
    "featured": false
  },
  {
    "slug": "rapidssl-certificates",
    "name": "RapidSSL Certificate",
    "brand": "RapidSSL",
    "rawCategory": "DV",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$18.65/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "rapidssl-certificates-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 19.98,
        "pricePerMonth": null,
        "totalPrice": 19.98,
        "note": ""
      },
      {
        "id": "rapidssl-certificates-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 18.98,
        "pricePerMonth": null,
        "totalPrice": 37.96,
        "note": ""
      },
      {
        "id": "rapidssl-certificates-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 18.65,
        "pricePerMonth": null,
        "totalPrice": 55.95,
        "note": ""
      }
    ],
    "minPrice": 18.65,
    "featured": true
  },
  {
    "slug": "rapidssl-automate",
    "name": "RapidSSL Plan + Automate",
    "brand": "RapidSSL",
    "rawCategory": "Automated SSL / ACME",
    "category": "Automated SSL (ACME)",
    "validationType": "DV",
    "startingPrice": "$24.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "rapidssl-automate-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 24.98,
        "pricePerMonth": null,
        "totalPrice": 24.98,
        "note": ""
      }
    ],
    "minPrice": 24.98,
    "featured": false
  },
  {
    "slug": "rapidssl-wildcard",
    "name": "RapidSSL Wildcard Certificate",
    "brand": "RapidSSL",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$149.31/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "rapidssl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 159.98,
        "pricePerMonth": null,
        "totalPrice": 159.98,
        "note": ""
      },
      {
        "id": "rapidssl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 151.98,
        "pricePerMonth": null,
        "totalPrice": 303.96,
        "note": ""
      },
      {
        "id": "rapidssl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 149.31,
        "pricePerMonth": null,
        "totalPrice": 447.93,
        "note": ""
      }
    ],
    "minPrice": 149.31,
    "featured": false
  },
  {
    "slug": "rapidssl-wildcard-automate",
    "name": "RapidSSL Wildcard Plan + Automate",
    "brand": "RapidSSL",
    "rawCategory": "Automated SSL / Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$164.98/yr",
    "sanPricing": "Default Domains: 1",
    "warranty": "$10,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "rapidssl-wildcard-automate-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 164.98,
        "pricePerMonth": null,
        "totalPrice": 164.98,
        "note": ""
      }
    ],
    "minPrice": 164.98,
    "featured": false
  },
  {
    "slug": "acme-certificate-as-a-service",
    "name": "Sectigo ACME Certificate-as-a-Service (CaaS)",
    "brand": "Sectigo",
    "rawCategory": "Automated SSL / ACME",
    "category": "Automated SSL (ACME)",
    "validationType": "DV",
    "startingPrice": "$75.00/yr",
    "sanPricing": "Standard Domain: $75.00/year; Wildcard Domain: $215.00/year; Maximum Total # of Domains: 101; Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "acme-certificate-as-a-service-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 75,
        "pricePerMonth": null,
        "totalPrice": 75,
        "note": ""
      }
    ],
    "minPrice": 75,
    "featured": false
  },
  {
    "slug": "hackerguardian",
    "name": "HackerGuardian PCI Compliance Scanning",
    "brand": "Sectigo",
    "rawCategory": "PCI Scanning & Vulnerability",
    "category": "Web Security & Services",
    "validationType": "Standard",
    "startingPrice": "$81.96/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "hackerguardian-1",
        "label": "Standard — 1 Year",
        "months": 12,
        "pricePerYear": 98.35,
        "pricePerMonth": null,
        "totalPrice": 98.35,
        "note": ""
      },
      {
        "id": "hackerguardian-2",
        "label": "Standard — 2 Years",
        "months": 24,
        "pricePerYear": 86.06,
        "pricePerMonth": null,
        "totalPrice": 172.11,
        "note": ""
      },
      {
        "id": "hackerguardian-3",
        "label": "Standard — 3 Years",
        "months": 36,
        "pricePerYear": 81.96,
        "pricePerMonth": null,
        "totalPrice": 245.88,
        "note": ""
      },
      {
        "id": "hackerguardian-4",
        "label": "Enterprise — 1 Year",
        "months": 12,
        "pricePerYear": 299,
        "pricePerMonth": null,
        "totalPrice": 299,
        "note": ""
      },
      {
        "id": "hackerguardian-5",
        "label": "Enterprise — 2 Years",
        "months": 24,
        "pricePerYear": 261.63,
        "pricePerMonth": null,
        "totalPrice": 523.25,
        "note": ""
      },
      {
        "id": "hackerguardian-6",
        "label": "Enterprise — 3 Years",
        "months": 36,
        "pricePerYear": 249.17,
        "pricePerMonth": null,
        "totalPrice": 747.5,
        "note": ""
      }
    ],
    "minPrice": 81.96,
    "featured": false
  },
  {
    "slug": "positivessl-acme-certificate-as-a-service",
    "name": "PositiveSSL ACME Certificate-as-a-Service (CaaS)",
    "brand": "Sectigo",
    "rawCategory": "Automated SSL / ACME",
    "category": "Automated SSL (ACME)",
    "validationType": "DV",
    "startingPrice": "$25.00/yr",
    "sanPricing": "Standard Domain: $25.00/year; Wildcard Domain: $170.00/year; Maximum Total # of Domains: 101; Default Domains: 1",
    "warranty": "$50,000",
    "issuanceTime": "Minutes",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "positivessl-acme-certificate-as-a-service-1",
        "label": "Annual Subscription",
        "months": 12,
        "pricePerYear": 25,
        "pricePerMonth": null,
        "totalPrice": 25,
        "note": ""
      }
    ],
    "minPrice": 25,
    "featured": false
  },
  {
    "slug": "sectigo-code-signing-certificate",
    "name": "Sectigo Code Signing Certificates",
    "brand": "Sectigo",
    "rawCategory": "Code Signing",
    "category": "Code Signing",
    "validationType": "OV/IV",
    "startingPrice": "$287.50/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-code-signing-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 345,
        "pricePerMonth": null,
        "totalPrice": 345,
        "note": ""
      },
      {
        "id": "sectigo-code-signing-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 301.88,
        "pricePerMonth": null,
        "totalPrice": 603.76,
        "note": ""
      },
      {
        "id": "sectigo-code-signing-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 287.5,
        "pricePerMonth": null,
        "totalPrice": 862.5,
        "note": ""
      }
    ],
    "minPrice": 287.5,
    "featured": false
  },
  {
    "slug": "sectigo-ev-code-signing-certificate",
    "name": "Sectigo EV Code Signing Certificates",
    "brand": "Sectigo",
    "rawCategory": "EV Code Signing",
    "category": "Code Signing",
    "validationType": "EV",
    "startingPrice": "$377.50/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ev-code-signing-certificate-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 453,
        "pricePerMonth": null,
        "totalPrice": 453,
        "note": ""
      },
      {
        "id": "sectigo-ev-code-signing-certificate-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 396.38,
        "pricePerMonth": null,
        "totalPrice": 792.76,
        "note": ""
      },
      {
        "id": "sectigo-ev-code-signing-certificate-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 377.5,
        "pricePerMonth": null,
        "totalPrice": 1132.5,
        "note": ""
      }
    ],
    "minPrice": 377.5,
    "featured": true
  },
  {
    "slug": "sectigo-ev-ssl-multi-domain-ucc",
    "name": "Sectigo EV Multi-Domain/UCC",
    "brand": "Sectigo",
    "rawCategory": "EV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "EV",
    "startingPrice": "$256.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $81.60/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$1,750,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ev-ssl-multi-domain-ucc-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 320,
        "pricePerMonth": null,
        "totalPrice": 320,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-multi-domain-ucc-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 280,
        "pricePerMonth": null,
        "totalPrice": 560,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-multi-domain-ucc-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 266.67,
        "pricePerMonth": null,
        "totalPrice": 800.01,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-multi-domain-ucc-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 260,
        "pricePerMonth": null,
        "totalPrice": 1040,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-multi-domain-ucc-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 256,
        "pricePerMonth": null,
        "totalPrice": 1280,
        "note": ""
      }
    ],
    "minPrice": 256,
    "featured": false
  },
  {
    "slug": "sectigo-ev-ssl",
    "name": "Sectigo EV SSL",
    "brand": "Sectigo",
    "rawCategory": "EV SSL",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$169.60/yr",
    "sanPricing": "",
    "warranty": "$1,750,000",
    "issuanceTime": "1-5 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ev-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 212,
        "pricePerMonth": null,
        "totalPrice": 212,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 185.5,
        "pricePerMonth": null,
        "totalPrice": 371,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 176.67,
        "pricePerMonth": null,
        "totalPrice": 530.01,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 172.25,
        "pricePerMonth": null,
        "totalPrice": 689,
        "note": ""
      },
      {
        "id": "sectigo-ev-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 169.6,
        "pricePerMonth": null,
        "totalPrice": 848,
        "note": ""
      }
    ],
    "minPrice": 169.6,
    "featured": false
  },
  {
    "slug": "sectigo-ssl-multi-domain-ucc-wildcard",
    "name": "Sectigo Multi-Domain/UCC Wildcard (DV)",
    "brand": "Sectigo",
    "rawCategory": "DV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "DV",
    "startingPrice": "$292.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $128.00/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ssl-multi-domain-ucc-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 365,
        "pricePerMonth": null,
        "totalPrice": 365,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 319.38,
        "pricePerMonth": null,
        "totalPrice": 638.76,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 304.17,
        "pricePerMonth": null,
        "totalPrice": 912.51,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 296.56,
        "pricePerMonth": null,
        "totalPrice": 1186.24,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 292,
        "pricePerMonth": null,
        "totalPrice": 1460,
        "note": ""
      }
    ],
    "minPrice": 292,
    "featured": false
  },
  {
    "slug": "sectigo-ov-ssl",
    "name": "Sectigo OV SSL",
    "brand": "Sectigo",
    "rawCategory": "OV SSL",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$84.00/yr",
    "sanPricing": "",
    "warranty": "$1,000,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ov-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 105,
        "pricePerMonth": null,
        "totalPrice": 105,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 91.88,
        "pricePerMonth": null,
        "totalPrice": 183.76,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 87.5,
        "pricePerMonth": null,
        "totalPrice": 262.5,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 85.31,
        "pricePerMonth": null,
        "totalPrice": 341.24,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 84,
        "pricePerMonth": null,
        "totalPrice": 420,
        "note": ""
      }
    ],
    "minPrice": 84,
    "featured": false
  },
  {
    "slug": "sectigo-ov-ssl-multi-domain-wildcard",
    "name": "Sectigo OV SSL Multi-Domain Wildcard",
    "brand": "Sectigo",
    "rawCategory": "OV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "OV",
    "startingPrice": "$300.00/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $128.00/year (2 SAN Incl.); Maximum Total # of Domains: 1000; Default Domains: 3",
    "warranty": "$1,000,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ov-ssl-multi-domain-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 375,
        "pricePerMonth": null,
        "totalPrice": 375,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 328.13,
        "pricePerMonth": null,
        "totalPrice": 656.26,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 312.5,
        "pricePerMonth": null,
        "totalPrice": 937.5,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 304.69,
        "pricePerMonth": null,
        "totalPrice": 1218.76,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 300,
        "pricePerMonth": null,
        "totalPrice": 1500,
        "note": ""
      }
    ],
    "minPrice": 300,
    "featured": false
  },
  {
    "slug": "sectigo-ov-ssl-multi-domain-ucc",
    "name": "Sectigo OV SSL Multi-Domain/UCC",
    "brand": "Sectigo",
    "rawCategory": "OV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "OV",
    "startingPrice": "$103.20/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $28.80/year (2 SAN Incl.); Maximum Total # of Domains: 1000; Default Domains: 3",
    "warranty": "$1,000,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ov-ssl-multi-domain-ucc-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 129,
        "pricePerMonth": null,
        "totalPrice": 129,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-ucc-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 112.88,
        "pricePerMonth": null,
        "totalPrice": 225.76,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-ucc-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 107.5,
        "pricePerMonth": null,
        "totalPrice": 322.5,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-ucc-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 104.81,
        "pricePerMonth": null,
        "totalPrice": 419.24,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-multi-domain-ucc-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 103.2,
        "pricePerMonth": null,
        "totalPrice": 516,
        "note": ""
      }
    ],
    "minPrice": 103.2,
    "featured": false
  },
  {
    "slug": "sectigo-ov-ssl-wildcard",
    "name": "Sectigo OV Wildcard SSL",
    "brand": "Sectigo",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$428.00/yr",
    "sanPricing": "",
    "warranty": "$1,000,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ov-ssl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 535,
        "pricePerMonth": null,
        "totalPrice": 535,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 468.13,
        "pricePerMonth": null,
        "totalPrice": 936.26,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 445.83,
        "pricePerMonth": null,
        "totalPrice": 1337.49,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 434.69,
        "pricePerMonth": null,
        "totalPrice": 1738.76,
        "note": ""
      },
      {
        "id": "sectigo-ov-ssl-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 428,
        "pricePerMonth": null,
        "totalPrice": 2140,
        "note": ""
      }
    ],
    "minPrice": 428,
    "featured": false
  },
  {
    "slug": "sectigo-ssl",
    "name": "Sectigo SSL",
    "brand": "Sectigo",
    "rawCategory": "DV SSL",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$60.00/yr",
    "sanPricing": "",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ssl-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 75,
        "pricePerMonth": null,
        "totalPrice": 75,
        "note": ""
      },
      {
        "id": "sectigo-ssl-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 65.63,
        "pricePerMonth": null,
        "totalPrice": 131.26,
        "note": ""
      },
      {
        "id": "sectigo-ssl-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 62.5,
        "pricePerMonth": null,
        "totalPrice": 187.5,
        "note": ""
      },
      {
        "id": "sectigo-ssl-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 60.94,
        "pricePerMonth": null,
        "totalPrice": 243.76,
        "note": ""
      },
      {
        "id": "sectigo-ssl-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 60,
        "pricePerMonth": null,
        "totalPrice": 300,
        "note": ""
      }
    ],
    "minPrice": 60,
    "featured": true
  },
  {
    "slug": "sectigo-ssl-multi-domain-ucc",
    "name": "Sectigo SSL Multi-Domain/UCC",
    "brand": "Sectigo",
    "rawCategory": "DV Multi-Domain SAN",
    "category": "Multi-Domain (SAN)",
    "validationType": "DV",
    "startingPrice": "$103.20/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $29.60/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Static",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ssl-multi-domain-ucc-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 129,
        "pricePerMonth": null,
        "totalPrice": 129,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 112.88,
        "pricePerMonth": null,
        "totalPrice": 225.76,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 107.5,
        "pricePerMonth": null,
        "totalPrice": 322.5,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 104.81,
        "pricePerMonth": null,
        "totalPrice": 419.24,
        "note": ""
      },
      {
        "id": "sectigo-ssl-multi-domain-ucc-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 103.2,
        "pricePerMonth": null,
        "totalPrice": 516,
        "note": ""
      }
    ],
    "minPrice": 103.2,
    "featured": false
  },
  {
    "slug": "sectigo-ssl-wildcard",
    "name": "Sectigo SSL Wildcard",
    "brand": "Sectigo",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$172.00/yr",
    "sanPricing": "",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "sectigo-ssl-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 215,
        "pricePerMonth": null,
        "totalPrice": 215,
        "note": ""
      },
      {
        "id": "sectigo-ssl-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 188.13,
        "pricePerMonth": null,
        "totalPrice": 376.26,
        "note": ""
      },
      {
        "id": "sectigo-ssl-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 179.17,
        "pricePerMonth": null,
        "totalPrice": 537.51,
        "note": ""
      },
      {
        "id": "sectigo-ssl-wildcard-4",
        "label": "4 Years",
        "months": 48,
        "pricePerYear": 174.69,
        "pricePerMonth": null,
        "totalPrice": 698.76,
        "note": ""
      },
      {
        "id": "sectigo-ssl-wildcard-5",
        "label": "5 Years",
        "months": 60,
        "pricePerYear": 172,
        "pricePerMonth": null,
        "totalPrice": 860,
        "note": ""
      }
    ],
    "minPrice": 172,
    "featured": true
  },
  {
    "slug": "sitelock",
    "name": "SiteLock Website Security",
    "brand": "SiteLock",
    "rawCategory": "Anti-Malware & Vulnerability Scanning",
    "category": "Web Security & Services",
    "validationType": "Malware Scanning",
    "startingPrice": "$112.43/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "$9.37/mo",
    "variants": [
      {
        "id": "sitelock-1",
        "label": "Basic - Annual",
        "months": 12,
        "pricePerYear": 112.43,
        "pricePerMonth": null,
        "totalPrice": 112.43,
        "note": "$9.37/mo"
      },
      {
        "id": "sitelock-2",
        "label": "Pro - Annual",
        "months": 12,
        "pricePerYear": 187.43,
        "pricePerMonth": null,
        "totalPrice": 187.43,
        "note": "$15.62/mo"
      },
      {
        "id": "sitelock-3",
        "label": "Business - Annual",
        "months": 12,
        "pricePerYear": 262.43,
        "pricePerMonth": null,
        "totalPrice": 262.43,
        "note": "$21.87/mo"
      }
    ],
    "minPrice": 112.43,
    "featured": true
  },
  {
    "slug": "ssl-webserver-certificates",
    "name": "Thawte SSL Web Server",
    "brand": "Thawte",
    "rawCategory": "OV SSL",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$118.51/yr",
    "sanPricing": "Each Additional Domain: $111.51/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-certificates-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 126.98,
        "pricePerMonth": null,
        "totalPrice": 126.98,
        "note": ""
      },
      {
        "id": "ssl-webserver-certificates-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 120.63,
        "pricePerMonth": null,
        "totalPrice": 241.26,
        "note": ""
      },
      {
        "id": "ssl-webserver-certificates-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 118.51,
        "pricePerMonth": null,
        "totalPrice": 355.53,
        "note": ""
      }
    ],
    "minPrice": 118.51,
    "featured": false
  },
  {
    "slug": "ssl-webserver-multi-domain-wildcard",
    "name": "Thawte SSL Web Server Multi-Domain Wildcard",
    "brand": "Thawte",
    "rawCategory": "OV Multi-Domain Wildcard",
    "category": "Multi-Domain Wildcard",
    "validationType": "OV",
    "startingPrice": "$944.49/yr",
    "sanPricing": "2 additional SAN included; Each Additional Domain: $419.51/year (2 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 3",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-multi-domain-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 1011.96,
        "pricePerMonth": null,
        "totalPrice": 1011.96,
        "note": ""
      },
      {
        "id": "ssl-webserver-multi-domain-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 961.36,
        "pricePerMonth": null,
        "totalPrice": 1922.72,
        "note": ""
      },
      {
        "id": "ssl-webserver-multi-domain-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 944.49,
        "pricePerMonth": null,
        "totalPrice": 2833.47,
        "note": ""
      }
    ],
    "minPrice": 944.49,
    "featured": false
  },
  {
    "slug": "ssl-webserver-ev",
    "name": "Thawte SSL Web Server with EV",
    "brand": "Thawte",
    "rawCategory": "EV SSL",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$209.98/yr",
    "sanPricing": "Each Additional Domain: $193.65/year (0 SAN Incl.); Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-ev-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 224.98,
        "pricePerMonth": null,
        "totalPrice": 224.98,
        "note": ""
      },
      {
        "id": "ssl-webserver-ev-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 213.73,
        "pricePerMonth": null,
        "totalPrice": 427.46,
        "note": ""
      },
      {
        "id": "ssl-webserver-ev-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 209.98,
        "pricePerMonth": null,
        "totalPrice": 629.94,
        "note": ""
      }
    ],
    "minPrice": 209.98,
    "featured": false
  },
  {
    "slug": "ssl-webserver-ev-flex",
    "name": "Thawte SSL Webserver EV (FLEX)",
    "brand": "Thawte",
    "rawCategory": "EV SSL",
    "category": "Extended Validation (EV)",
    "validationType": "EV",
    "startingPrice": "$209.98/yr",
    "sanPricing": "Standard Domain: $193.65/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,500,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-ev-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 224.98,
        "pricePerMonth": null,
        "totalPrice": 224.98,
        "note": ""
      },
      {
        "id": "ssl-webserver-ev-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 213.73,
        "pricePerMonth": null,
        "totalPrice": 427.46,
        "note": ""
      },
      {
        "id": "ssl-webserver-ev-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 209.98,
        "pricePerMonth": null,
        "totalPrice": 629.94,
        "note": ""
      }
    ],
    "minPrice": 209.98,
    "featured": false
  },
  {
    "slug": "ssl-webserver-flex",
    "name": "Thawte SSL Webserver OV (FLEX)",
    "brand": "Thawte",
    "rawCategory": "OV SSL",
    "category": "Organization Validation (OV)",
    "validationType": "OV",
    "startingPrice": "$118.51/yr",
    "sanPricing": "Standard Domain: $111.51/year; Wildcard Domain: $419.51/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$1,250,000",
    "issuanceTime": "1-3 Days",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 126.98,
        "pricePerMonth": null,
        "totalPrice": 126.98,
        "note": ""
      },
      {
        "id": "ssl-webserver-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 120.63,
        "pricePerMonth": null,
        "totalPrice": 241.26,
        "note": ""
      },
      {
        "id": "ssl-webserver-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 118.51,
        "pricePerMonth": null,
        "totalPrice": 355.53,
        "note": ""
      }
    ],
    "minPrice": 118.51,
    "featured": false
  },
  {
    "slug": "ssl123",
    "name": "Thawte SSL123",
    "brand": "Thawte",
    "rawCategory": "DV SSL",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$54.11/yr",
    "sanPricing": "",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl123-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 57.98,
        "pricePerMonth": null,
        "totalPrice": 57.98,
        "note": ""
      },
      {
        "id": "ssl123-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 55.08,
        "pricePerMonth": null,
        "totalPrice": 110.16,
        "note": ""
      },
      {
        "id": "ssl123-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 54.11,
        "pricePerMonth": null,
        "totalPrice": 162.33,
        "note": ""
      }
    ],
    "minPrice": 54.11,
    "featured": false
  },
  {
    "slug": "ssl123-flex",
    "name": "Thawte SSL123 DV (FLEX)",
    "brand": "Thawte",
    "rawCategory": "DV SSL",
    "category": "Domain Validation (DV)",
    "validationType": "DV",
    "startingPrice": "$54.11/yr",
    "sanPricing": "Standard Domain: $51.78/year; Wildcard Domain: $298.18/year; Maximum Total # of Domains: 250; Default Domains: 1",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl123-flex-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 57.98,
        "pricePerMonth": null,
        "totalPrice": 57.98,
        "note": ""
      },
      {
        "id": "ssl123-flex-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 55.08,
        "pricePerMonth": null,
        "totalPrice": 110.16,
        "note": ""
      },
      {
        "id": "ssl123-flex-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 54.11,
        "pricePerMonth": null,
        "totalPrice": 162.33,
        "note": ""
      }
    ],
    "minPrice": 54.11,
    "featured": false
  },
  {
    "slug": "ssl123-wildcard",
    "name": "Thawte SSL123 Wildcard",
    "brand": "Thawte",
    "rawCategory": "DV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "DV",
    "startingPrice": "$303.31/yr",
    "sanPricing": "",
    "warranty": "$500,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl123-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 324.98,
        "pricePerMonth": null,
        "totalPrice": 324.98,
        "note": ""
      },
      {
        "id": "ssl123-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 308.73,
        "pricePerMonth": null,
        "totalPrice": 617.46,
        "note": ""
      },
      {
        "id": "ssl123-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 303.31,
        "pricePerMonth": null,
        "totalPrice": 909.93,
        "note": ""
      }
    ],
    "minPrice": 303.31,
    "featured": false
  },
  {
    "slug": "ssl-webserver-wildcard",
    "name": "Thawte Wildcard SSL",
    "brand": "Thawte",
    "rawCategory": "OV Wildcard",
    "category": "Wildcard SSL",
    "validationType": "OV",
    "startingPrice": "$429.31/yr",
    "sanPricing": "",
    "warranty": "$1,250,000",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "Dynamic",
    "notes": "",
    "variants": [
      {
        "id": "ssl-webserver-wildcard-1",
        "label": "1 Year",
        "months": 12,
        "pricePerYear": 459.98,
        "pricePerMonth": null,
        "totalPrice": 459.98,
        "note": ""
      },
      {
        "id": "ssl-webserver-wildcard-2",
        "label": "2 Years",
        "months": 24,
        "pricePerYear": 436.98,
        "pricePerMonth": null,
        "totalPrice": 873.96,
        "note": ""
      },
      {
        "id": "ssl-webserver-wildcard-3",
        "label": "3 Years",
        "months": 36,
        "pricePerYear": 429.31,
        "pricePerMonth": null,
        "totalPrice": 1287.93,
        "note": ""
      }
    ],
    "minPrice": 429.31,
    "featured": false
  },
  {
    "slug": "ssl-installation-service",
    "name": "SSL Installation Service",
    "brand": "TechVerse LLC",
    "rawCategory": "Installation Service",
    "category": "Web Security & Services",
    "validationType": "Standard",
    "startingPrice": "$89.99",
    "sanPricing": "+$40.00 per additional server",
    "warranty": "",
    "issuanceTime": "Fast Issuance",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "+$40.00 per additional server",
    "variants": [
      {
        "id": "ssl-installation-service-1",
        "label": "One-Time Service (1 Server)",
        "months": 0,
        "pricePerYear": 89.99,
        "pricePerMonth": null,
        "totalPrice": 89.99,
        "note": "+$40.00 per additional server"
      }
    ],
    "minPrice": 89.99,
    "featured": true
  },
  {
    "slug": "trustedsite",
    "name": "TrustedSite",
    "brand": "TrustedSite",
    "rawCategory": "Website Trust & Security",
    "category": "Web Security & Services",
    "validationType": "Trustmark / Site Scan",
    "startingPrice": "$29.99/yr",
    "sanPricing": "",
    "warranty": "",
    "issuanceTime": "Instant",
    "reissue": "Unlimited",
    "serverLicensing": "Unlimited",
    "siteSeal": "",
    "notes": "$2.50/mo billed annually",
    "variants": [
      {
        "id": "trustedsite-1",
        "label": "Standard - Annual",
        "months": 12,
        "pricePerYear": 29.99,
        "pricePerMonth": null,
        "totalPrice": 29.99,
        "note": "$2.50/mo billed annually"
      },
      {
        "id": "trustedsite-2",
        "label": "Premium - Annual",
        "months": 12,
        "pricePerYear": 99.99,
        "pricePerMonth": null,
        "totalPrice": 99.99,
        "note": "$8.33/mo billed annually"
      },
      {
        "id": "trustedsite-3",
        "label": "Pro - Annual",
        "months": 12,
        "pricePerYear": 348,
        "pricePerMonth": null,
        "totalPrice": 348,
        "note": "$29.00/mo billed annually"
      },
      {
        "id": "trustedsite-4",
        "label": "Standard - Monthly",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 2.99,
        "totalPrice": 2.99,
        "note": ""
      },
      {
        "id": "trustedsite-5",
        "label": "Premium - Monthly",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 8.33,
        "totalPrice": 8.33,
        "note": ""
      },
      {
        "id": "trustedsite-6",
        "label": "Pro - Monthly",
        "months": 1,
        "pricePerYear": null,
        "pricePerMonth": 29,
        "totalPrice": 29,
        "note": ""
      }
    ],
    "minPrice": 2.99,
    "featured": false
  }
];

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));

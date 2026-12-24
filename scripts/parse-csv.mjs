import fs from 'node:fs';
import path from 'node:path';

const csvPath = path.resolve('data/products.csv');
const outPath = path.resolve('src/data/catalog.ts');

const raw = fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '').trim();

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

const lines = raw.split(/\r?\n/).filter(Boolean);
const headers = parseCSVLine(lines[0]);

function normalizeCategoryGroup(cat) {
  const c = cat.toLowerCase();
  if (c.includes('wildcard') && c.includes('multi-domain')) return 'Multi-Domain Wildcard';
  if (c.includes('wildcard')) return 'Wildcard SSL';
  if (c.includes('multi-domain') || c.includes('san')) return 'Multi-Domain (SAN)';
  if (c.includes('ev code') || c.includes('code signing')) return 'Code Signing';
  if (c.includes('document signing')) return 'Document Signing';
  if (c.includes('s/mime') || c.includes('email')) return 'Email (S/MIME)';
  if (c.includes('mark certificate')) return 'Mark Certificates (BIMI)';
  if (c.includes('automated') || c.includes('acme')) return 'Automated SSL (ACME)';
  if (c === 'ev' || c === 'ev ssl') return 'Extended Validation (EV)';
  if (c === 'ov' || c === 'ov ssl') return 'Organization Validation (OV)';
  if (c === 'dv' || c === 'dv ssl') return 'Domain Validation (DV)';
  if (c.includes('ssl certificate')) return 'Enterprise SSL';
  return 'Web Security & Services';
}

const codeGuardLabels = [
  'Basic Plan (Monthly)',
  'Professional Plan (Monthly)',
  'Premium Plan (Monthly)',
  'Business Plan (Monthly)',
  'Enterprise Plan (Monthly)',
];

const productsMap = new Map();

for (let i = 1; i < lines.length; i++) {
  const cols = parseCSVLine(lines[i]);
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = cols[idx] ?? '';
  });

  const slug = row.product_slug;
  let name = row.product_name;
  if (slug === 'secure-site') name = 'DigiCert Secure Site SSL/TLS';
  let brand = row.brand === 'The SSL Store' ? 'TechVerse LLC' : row.brand;
  const rawCategory = row.category;
  const categoryGroup = normalizeCategoryGroup(rawCategory);

  if (!productsMap.has(slug)) {
    productsMap.set(slug, {
      slug,
      name,
      brand,
      rawCategory,
      category: categoryGroup,
      validationType: row.validation_type || (categoryGroup.includes('DV') ? 'DV' : categoryGroup.includes('OV') ? 'OV' : categoryGroup.includes('EV') ? 'EV' : 'Standard'),
      startingPrice: row.starting_price,
      sanPricing: row.san_pricing || '',
      warranty: row.warranty || '',
      issuanceTime: row.issuance_time || 'Fast Issuance',
      reissue: row.reissue || 'Unlimited',
      serverLicensing: row.server_licensing || 'Unlimited',
      siteSeal: row.site_seal || '',
      notes: row.notes || '',
      variants: [],
    });
  }

  const product = productsMap.get(slug);
  const pricePerYear = row.price_per_year_usd ? parseFloat(row.price_per_year_usd) : null;
  const pricePerMonth = row.price_per_month_usd ? parseFloat(row.price_per_month_usd) : null;
  const totalPrice = row.total_price_usd ? parseFloat(row.total_price_usd) : (pricePerYear ?? pricePerMonth ?? 0);
  const months = row.variant_months ? parseInt(row.variant_months, 10) : 12;

  let label = row.variant_duration || '1 Year';
  if (slug === 'backup') {
    label = codeGuardLabels[product.variants.length] || `Plan ${product.variants.length + 1} (Monthly)`;
  } else if (slug === 'hackerguardian') {
    const idx = product.variants.length;
    label = idx < 3 ? `Standard — ${label}` : `Enterprise — ${label}`;
  }

  product.variants.push({
    id: `${slug}-${product.variants.length + 1}`,
    label,
    months,
    pricePerYear,
    pricePerMonth,
    totalPrice,
    note: row.notes || '',
  });
}

const products = Array.from(productsMap.values()).map((p) => {
  // Calculate lowest numeric price for sorting
  const minPrice = Math.min(
    ...p.variants.map((v) => v.pricePerYear ?? v.pricePerMonth ?? v.totalPrice)
  );
  // Featured flag for standout products
  const featuredSlugs = new Set([
    'positivessl',
    'rapidssl-certificates',
    'sectigo-ssl',
    'sectigo-ssl-wildcard',
    'true-businessid-with-ev',
    'secure-site-ev-ssl',
    'secure-site-pro-ev-ssl',
    'sectigo-ev-code-signing-certificate',
    'bimi-verified-mark-certificate',
    'sitelock',
    'backup',
    'ssl-installation-service',
  ]);
  return {
    ...p,
    minPrice,
    featured: featuredSlugs.has(p.slug),
  };
});

fs.mkdirSync(path.dirname(outPath), { recursive: true });

const tsContent = `// Auto-generated from TechVerse LLC product catalog CSV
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

export const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand)));
export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
`;

fs.writeFileSync(outPath, tsContent, 'utf8');
console.log(`Generated ${products.length} products across ${new Set(products.map(p => p.brand)).size} brands and ${new Set(products.map(p => p.category)).size} categories.`);

import React, { useMemo, useState } from 'react';
import { Filter, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { PRODUCTS, BRANDS, CATEGORIES, type Product, type ProductVariant } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  selectedCategory: string;
  selectedBrand: string;
  searchQuery: string;
  onSelectCategory: (c: string) => void;
  onSelectBrand: (b: string) => void;
  onSearchChange: (q: string) => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onBuyNow: (product: Product, variant: ProductVariant) => void;
  onOpenDetails: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  selectedCategory,
  selectedBrand,
  searchQuery,
  onSelectCategory,
  onSelectBrand,
  onSearchChange,
  onAddToCart,
  onBuyNow,
  onOpenDetails,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.rawCategory} ${p.validationType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'featured') {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.minPrice - b.minPrice);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.minPrice - b.minPrice);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.minPrice - a.minPrice);
    } else {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  const hasFilters = selectedCategory !== 'All' || selectedBrand !== 'All' || searchQuery.trim() !== '';

  const resetAll = () => {
    onSelectCategory('All');
    onSelectBrand('All');
    onSearchChange('');
    setVisibleCount(12);
  };

  return (
    <section id="catalog" className="py-16 colorful-mesh-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-extrabold uppercase tracking-wider">
              Live SSL &amp; Security Store
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {selectedCategory === 'All' ? 'All SSL & Web Security Products' : selectedCategory}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Showing <span className="font-extrabold text-indigo-700">{filtered.length}</span> of{' '}
              {PRODUCTS.length} products · Switch term length on any card to unlock multi-year discounts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-indigo-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedBrand}
                onChange={(e) => {
                  onSelectBrand(e.target.value);
                  setVisibleCount(12);
                }}
                aria-label="Filter by brand"
                className="pl-8 pr-8 py-2.5 text-xs font-bold bg-white border border-indigo-200 rounded-xl text-slate-800 shadow-xs focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="All">All Brands ({BRANDS.length})</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="pl-8 pr-8 py-2.5 text-xs font-bold bg-white border border-indigo-200 rounded-xl text-slate-800 shadow-xs focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold border border-rose-200 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {['All', ...CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onSelectCategory(cat);
                  setVisibleCount(12);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white border-transparent shadow-md shadow-indigo-500/20'
                    : 'bg-white text-slate-700 border-indigo-100 hover:border-indigo-400 hover:text-indigo-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-indigo-100 p-12 text-center shadow-sm">
            <h3 className="font-display font-bold text-lg text-slate-900">
              No matching certificates found
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search query or switching brand/category filters.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-sm font-bold cursor-pointer"
            >
              Show All {PRODUCTS.length} Products
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.slice(0, visibleCount).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                  onOpenDetails={onOpenDetails}
                />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 16)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-sm font-extrabold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  Load More Products ({filtered.length - visibleCount} remaining)
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

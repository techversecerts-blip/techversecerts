import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { ComparisonSection } from './components/ComparisonSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { LegalPages, type LegalPageType } from './components/LegalPages';
import { PricingPage } from './components/PricingPage';
import { PRODUCTS, type Product, type ProductVariant } from './data/catalog';

export type ViewState = 'store' | 'pricing' | 'checkout' | LegalPageType;

export const VIEW_TO_PATH: Record<ViewState, string> = {
  store: '/',
  pricing: '/pricing',
  checkout: '/checkout',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  refund: '/refund-policy',
};

function pathToView(pathname: string): ViewState {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/pricing') return 'pricing';
  if (clean === '/checkout') return 'checkout';
  if (clean === '/about' || clean === '/about-us') return 'about';
  if (clean === '/contact' || clean === '/contact-us') return 'contact';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (clean === '/terms' || clean === '/terms-of-service' || clean === '/terms-and-conditions') return 'terms';
  if (clean === '/refund' || clean === '/refund-policy') return 'refund';
  return 'store';
}

export default function App() {
  const [view, setView] = useState<ViewState>(() => pathToView(window.location.pathname));
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const onPop = () => setView(pathToView(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateTo = (nextView: ViewState) => {
    const targetPath = VIEW_TO_PATH[nextView];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    const key = `${product.slug}__${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, variant, quantity: 1 }];
    });
  };

  const handleBuyNow = (product: Product, variant: ProductVariant) => {
    const key = `${product.slug}__${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) return prev;
      return [...prev, { key, product, variant, quantity: 1 }];
    });
    navigateTo('checkout');
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleAddInstallService = () => {
    const svc = PRODUCTS.find((p) => p.slug === 'ssl-installation-service');
    if (svc && svc.variants[0]) {
      handleAddToCart(svc, svc.variants[0]);
    }
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.variant.totalPrice * i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (view !== 'store') navigateTo('store');
        }}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={(c) => {
          navigateTo('store');
          setSelectedCategory(c);
          setSelectedBrand('All');
        }}
        onSelectBrand={(b) => {
          navigateTo('store');
          setSelectedBrand(b);
          setSelectedCategory('All');
        }}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {view === 'pricing' ? (
          <PricingPage
            onBack={() => navigateTo('store')}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        ) : view === 'checkout' ? (
          <CheckoutPage
            items={cart}
            onBack={() => navigateTo('store')}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemove}
            onAddInstallService={handleAddInstallService}
            onClearCart={() => setCart([])}
          />
        ) : view !== 'store' ? (
          <LegalPages
            page={view}
            onBack={() => navigateTo('store')}
            onNavigate={(p) => navigateTo(p)}
          />
        ) : (
          <>
            <HeroSlider
              onFilterAction={({ category, brand }) => {
                if (category) {
                  setSelectedCategory(category);
                  setSelectedBrand('All');
                }
                if (brand) {
                  setSelectedBrand(brand);
                  setSelectedCategory('All');
                }
              }}
            />

            <CategoryGrid
              selectedCategory={selectedCategory}
              onSelectCategory={(c) => {
                setSelectedCategory(c);
                setSelectedBrand('All');
              }}
            />

            <ProductCatalog
              selectedCategory={selectedCategory}
              selectedBrand={selectedBrand}
              searchQuery={searchQuery}
              onSelectCategory={setSelectedCategory}
              onSelectBrand={setSelectedBrand}
              onSearchChange={setSearchQuery}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onOpenDetails={(p) => setActiveProduct(p)}
            />

            <ComparisonSection
              onSelectCategory={(c) => {
                setSelectedCategory(c);
                setSelectedBrand('All');
              }}
            />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={(c) => {
          navigateTo('store');
          setSelectedCategory(c);
          setSelectedBrand('All');
        }}
        onSelectBrand={(b) => {
          navigateTo('store');
          setSelectedBrand(b);
          setSelectedCategory('All');
        }}
        onNavigate={navigateTo}
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onAddInstallService={handleAddInstallService}
        onProceedToCheckout={() => navigateTo('checkout')}
      />
    </div>
  );
}

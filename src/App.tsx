import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { ComparisonSection } from './components/ComparisonSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { PRODUCTS, type Product, type ProductVariant } from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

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
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={(c) => {
          setSelectedCategory(c);
          setSelectedBrand('All');
        }}
        onSelectBrand={(b) => {
          setSelectedBrand(b);
          setSelectedCategory('All');
        }}
      />

      <main className="flex-1">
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
          onOpenDetails={(p) => setActiveProduct(p)}
        />

        <ComparisonSection
          onSelectCategory={(c) => {
            setSelectedCategory(c);
            setSelectedBrand('All');
          }}
        />
      </main>

      <Footer
        onSelectCategory={(c) => {
          setSelectedCategory(c);
          setSelectedBrand('All');
        }}
        onSelectBrand={(b) => {
          setSelectedBrand(b);
          setSelectedCategory('All');
        }}
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
        onAddInstallService={handleAddInstallService}
      />
    </div>
  );
}

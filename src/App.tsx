import { useEffect, useMemo, useState } from 'react';
import { AmazingOffers } from './components/AmazingOffers';
import { AccountModal, AuthModal } from './components/AuthAndAccountModal';
import { BestsellerGrid } from './components/BestsellerGrid';
import { BrandStrip } from './components/BrandStrip';
import { CartDrawer, PlacedOrder } from './components/CartDrawer';
import { HeroSlider } from './components/HeroSlider';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ServiceModal } from './components/ServiceModal';
import { StoreBenefits, StoreFooter } from './components/StoreBenefitsAndFooter';
import { StoreHeader } from './components/StoreHeader';
import { TopPromoBar } from './components/TopPromoBar';
import {
  ALL_PRODUCTS,
  BESTSELLER_PRODUCTS,
  BrandKey,
  CartItem,
  FilterGroup,
  INITIAL_CART_ITEMS,
  PriceTier,
  Product,
  UsageTag,
} from './data/storeData';

const CART_STORAGE_KEY = 'amir_mobile_cart_v1';
const WISHLIST_STORAGE_KEY = 'amir_mobile_wishlist_v1';
const ORDERS_STORAGE_KEY = 'amir_mobile_orders_v1';
const USER_STORAGE_KEY = 'amir_mobile_user_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [activePriceTier, setActivePriceTier] = useState<PriceTier>('all');
  const [activeUsage, setActiveUsage] = useState<UsageTag>('all');
  const [activeBrandExact, setActiveBrandExact] = useState<BrandKey | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [servicePage, setServicePage] = useState<'shipping' | 'warranty' | 'tracking' | 'privacy' | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore invalid stored cart
    }
    return INITIAL_CART_ITEMS;
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return [];
  });

  const [orders, setOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PlacedOrder[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return [];
  });

  const [user, setUser] = useState<{ name: string; phone: string } | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as { name: string; phone: string };
    } catch {
      // Ignore
    }
    return null;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }, [user]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const isFilteringSubsets =
      query.length > 0 ||
      activeFilter !== 'all' ||
      activePriceTier !== 'all' ||
      activeUsage !== 'all' ||
      activeBrandExact !== null;

    const pool = isFilteringSubsets ? ALL_PRODUCTS : BESTSELLER_PRODUCTS;

    return pool.filter((product) => {
      if (activeFilter !== 'all' && product.filterGroup !== activeFilter) return false;
      if (activeBrandExact && product.brand !== activeBrandExact) return false;
      if (activePriceTier !== 'all' && product.priceTier !== activePriceTier) return false;
      if (activeUsage !== 'all' && !product.usageTags.includes(activeUsage)) return false;

      if (query.length > 0) {
        const matches =
          product.title.toLowerCase().includes(query) ||
          product.shortName.toLowerCase().includes(query) ||
          product.brandLabel.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query);
        if (!matches) return false;
      }

      return true;
    });
  }, [searchQuery, activeFilter, activePriceTier, activeUsage, activeBrandExact]);

  const handleSelectCategory = (opts: {
    filter?: FilterGroup;
    priceTier?: PriceTier;
    usage?: UsageTag;
    brandExact?: string;
    scrollTo?: string;
  }) => {
    setActiveFilter(opts.filter ?? 'all');
    setActivePriceTier(opts.priceTier ?? 'all');
    setActiveUsage(opts.usage ?? 'all');
    setActiveBrandExact((opts.brandExact as BrandKey) ?? null);

    const targetId = opts.scrollTo ?? 'bestsellers';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveFilter('all');
    setActivePriceTier('all');
    setActiveUsage('all');
    setActiveBrandExact(null);
  };

  const handleAddToCart = (product: Product, colorName?: string) => {
    const color = colorName ?? product.colors[0].name;
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.selectedColor === color
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedColor: color }];
    });
  };

  const handleUpdateQty = (productId: string, selectedColor: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, selectedColor: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedColor === selectedColor)
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface">
      <TopPromoBar />

      <StoreHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={setSelectedProduct}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        userPhone={user?.phone ?? null}
        userName={user?.name ?? null}
      />

      <main id="top" className="flex-1">
        <HeroSlider
          onExplore={(opts) => {
            handleSelectCategory({
              filter: opts.filter,
              priceTier: opts.priceTier,
            });
          }}
        />

        <BrandStrip
          activeBrandExact={activeBrandExact}
          onSelectBrand={(filterGroup, brandExact) => {
            handleSelectCategory({
              filter: filterGroup,
              brandExact,
            });
          }}
        />

        <AmazingOffers
          onAddToCart={(product) => handleAddToCart(product)}
          onSelectProduct={setSelectedProduct}
          onViewAllOffers={() => handleSelectCategory({ filter: 'all', priceTier: 'all' })}
        />

        <BestsellerGrid
          products={filteredProducts}
          activeFilter={activeFilter}
          activePriceTier={activePriceTier}
          activeUsage={activeUsage}
          activeBrandExact={activeBrandExact}
          searchQuery={searchQuery}
          onFilterChange={(filter) => {
            setActiveFilter(filter);
            setActiveBrandExact(null);
            setActivePriceTier('all');
            setActiveUsage('all');
          }}
          onResetFilters={handleResetFilters}
          onAddToCart={(product) => handleAddToCart(product)}
          onSelectProduct={setSelectedProduct}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        <StoreBenefits />
      </main>

      <StoreFooter
        onSelectBrand={(filter) => handleSelectCategory({ filter })}
        onOpenServicePage={setServicePage}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onOrderComplete={(order) => setOrders((prev) => [order, ...prev])}
        defaultCustomerName={user?.name ?? null}
        defaultCustomerPhone={user?.phone ?? null}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLoginSuccess={(name, phone) => setUser({ name, phone })}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        userName={user?.name ?? null}
        userPhone={user?.phone ?? null}
        onLogout={() => setUser(null)}
        onRequestAuth={() => setAuthOpen(true)}
        wishlistIds={wishlistIds}
        orders={orders}
        onSelectProduct={setSelectedProduct}
      />

      <ServiceModal pageKey={servicePage} onClose={() => setServicePage(null)} />
    </div>
  );
}

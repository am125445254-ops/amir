import { useEffect, useRef, useState } from 'react';
import {
  ALL_PRODUCTS,
  FilterGroup,
  POPULAR_SEARCHES,
  PriceTier,
  Product,
  UsageTag,
} from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

interface StoreHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (opts: {
    filter?: FilterGroup;
    priceTier?: PriceTier;
    usage?: UsageTag;
    brandExact?: string;
    scrollTo?: string;
  }) => void;
  onSelectProduct: (product: Product) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAccount: () => void;
  userPhone: string | null;
  userName: string | null;
}

export function StoreHeader({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectProduct,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onOpenAccount,
  userPhone,
  userName,
}: StoreHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const searchContainerRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const liveMatches =
    searchQuery.trim().length > 0
      ? ALL_PRODUCTS.filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            p.shortName.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            p.brandLabel.includes(searchQuery.trim())
        ).slice(0, 4)
      : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuggestionsOpen(false);
    const el = document.getElementById('bestsellers');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateAndCloseDrawer = (opts: Parameters<StoreHeaderProps['onSelectCategory']>[0]) => {
    setMobileMenuOpen(false);
    onSelectCategory(opts);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant shadow-sm">
      {/* هدر اصلی */}
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg py-3 flex items-center justify-between gap-gutter-md">
        {/* لوگو و دکمه منوی موبایل */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={mobileMenuOpen ? 'بستن منوی دسته‌بندی' : 'باز کردن منوی دسته‌بندی'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSearchChange('');
              onSelectCategory({ filter: 'all', priceTier: 'all', usage: 'all', scrollTo: 'top' });
            }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary shadow-sm">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" strokeWidth="2" />
                <path d="M10 5.5H14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <circle cx="12" cy="18" r="1" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-primary leading-none tracking-tight whitespace-nowrap">
                امیر موبایل
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tracking-wider mt-0.5 whitespace-nowrap">
                AMIR MOBILE
              </span>
            </div>
          </a>
        </div>

        {/* کادر جستجوی پیشرفته */}
        <div className="hidden md:block flex-1 max-w-2xl">
          <form
            ref={searchContainerRef}
            id="header-search-form"
            role="search"
            onSubmit={handleSearchSubmit}
            className="relative w-full"
          >
            <div className="flex items-center bg-light-surface-container rounded px-gutter-md py-2 border border-transparent focus-within:border-light-primary focus-within:bg-light-surface transition-colors duration-150">
              <button
                type="submit"
                aria-label="جستجو"
                className="text-light-on-surface-variant hover:text-light-primary ml-gutter-sm flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">search</span>
              </button>
              <input
                id="header-search-input"
                type="search"
                value={searchQuery}
                onFocus={() => setSuggestionsOpen(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSuggestionsOpen(true);
                }}
                aria-label="جستجو در امیر موبایل"
                placeholder="جستجوی مدل گوشی، برند یا ظرفیت (مثلاً آیفون ۱۶، Galaxy، شیائومی)..."
                role="combobox"
                aria-expanded={suggestionsOpen}
                aria-autocomplete="list"
                aria-controls="header-search-suggestions"
                className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="پاک کردن جستجو"
                  className="text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center mr-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              )}
            </div>

            {suggestionsOpen && (
              <ul
                id="header-search-suggestions"
                role="listbox"
                aria-label="پیشنهادهای جستجو"
                className="absolute right-0 left-0 top-full mt-1.5 bg-light-surface border border-light-outline-variant rounded-md shadow-lg p-gutter-sm flex flex-col gap-1 z-50"
              >
                {searchQuery.trim().length > 0 ? (
                  <>
                    <li className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">
                      نتایج مرتبط با «{searchQuery}»
                    </li>
                    {liveMatches.length > 0 ? (
                      liveMatches.map((product) => (
                        <li
                          key={product.id}
                          role="option"
                          onClick={() => {
                            setSuggestionsOpen(false);
                            onSelectProduct(product);
                          }}
                          className="px-gutter-sm py-2 rounded hover:bg-light-surface-container-low cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ProductImage
                              src={product.image}
                              alt={product.shortName}
                              className="w-9 h-9 object-contain shrink-0 rounded bg-light-surface-container-low p-0.5"
                            />
                            <span className="font-body text-body-md text-light-on-surface truncate">
                              {product.title}
                            </span>
                          </div>
                          <span className="font-label text-label-sm text-light-primary tabular-nums whitespace-nowrap shrink-0">
                            {formatToman(product.price)} تومان
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="px-gutter-sm py-2 font-body text-body-sm text-light-on-surface-variant">
                        مدلی با این عبارت یافت نشد؛ سایر کلمات را امتحان کنید.
                      </li>
                    )}
                  </>
                ) : (
                  <>
                    <li className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">
                      جستجوهای پرطرفدار
                    </li>
                    {POPULAR_SEARCHES.map((item) => (
                      <li
                        key={item.query}
                        role="option"
                        onClick={() => {
                          onSearchChange(item.query);
                          setSuggestionsOpen(false);
                          const el = document.getElementById('bestsellers');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="search-suggestion-item px-gutter-sm py-2 rounded hover:bg-light-surface-container-low cursor-pointer flex items-center justify-between font-body text-body-md text-light-on-surface"
                      >
                        <span>{item.label}</span>
                        <span className="font-label text-label-sm text-light-primary">{item.brand}</span>
                      </li>
                    ))}
                  </>
                )}
              </ul>
            )}
          </form>
        </div>

        {/* دکمه ورود و ثبت‌نام + حساب کاربری + سبد خرید */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {userPhone ? (
            <button
              type="button"
              onClick={onOpenAccount}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded border border-light-primary/30 bg-light-secondary-container text-light-on-secondary-container hover:bg-light-secondary-container/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label text-label-lg hidden sm:inline">
                {userName || toPersianDigits(userPhone)}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">
                login
              </span>
              <span className="font-label text-label-lg hidden sm:inline">ورود | ثبت‌نام</span>
            </button>
          )}

          {/* دسترسی به حساب کاربری */}
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="حساب کاربری"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
          </button>

          {/* آیکون سبد خرید و شمارنده */}
          <button
            id="cart-button"
            type="button"
            onClick={onOpenCart}
            aria-label={`سبد خرید — ${toPersianDigits(cartCount)} کالا`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_cart</span>
            <span
              id="cart-count-badge"
              role="status"
              aria-hidden="true"
              className="absolute -top-1.5 -left-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary tabular-nums shadow-sm"
            >
              <span id="cart-count-text" className="font-label text-label-sm">
                {toPersianDigits(cartCount)}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* جستجوی موبایل */}
      <div className="md:hidden px-gutter-md pb-3">
        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="flex items-center bg-light-surface-container rounded px-gutter-md py-2"
        >
          <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant ml-2">search</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="جستجو"
            placeholder="جستجو در امیر موبایل..."
            className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
        </form>
      </div>

      {/* منوی دسته‌بندی اصلی با زیرمنو */}
      <nav aria-label="دسته‌بندی محصولات" className="hidden lg:block border-t border-light-surface-container bg-light-surface">
        <div className="max-w-[1360px] mx-auto px-gutter-lg flex items-center justify-between">
          <ul className="flex items-center gap-0.5 whitespace-nowrap">
            <li>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onSearchChange('');
                  onSelectCategory({ filter: 'all', priceTier: 'all', usage: 'all', scrollTo: 'top' });
                }}
                className="inline-flex items-center gap-1 px-2 py-2.5 font-label text-label-md text-light-primary border-b-2 border-light-primary"
              >
                صفحه اصلی
              </a>
            </li>

            {/* همه موبایل‌ها با زیرمنو */}
            <li className="relative group">
              <a
                href="#bestsellers"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory({ filter: 'all', priceTier: 'all', usage: 'all' });
                }}
                className="inline-flex items-center gap-1 px-2 py-2.5 font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  menu
                </span>
                <span>همه موبایل‌ها</span>
              </a>
              <div className="hidden group-hover:grid grid-cols-3 gap-gutter-md absolute right-0 top-full w-[540px] bg-light-surface border border-light-outline-variant rounded-b-md shadow-lg p-gutter-md z-50">
                <div className="flex flex-col gap-1.5">
                  <span className="font-title text-title-md text-light-primary mb-1">بر اساس برند</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ filter: 'apple' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    گوشی‌های اپل (iPhone)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ filter: 'samsung' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    گوشی‌های سامسونگ (Galaxy)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ filter: 'xiaomi' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    گوشی‌های شیائومی و پوکو
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ filter: 'other' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    گوشی‌های آنر و موتورولا
                  </button>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-title text-title-md text-light-primary mb-1">بر اساس رده قیمتی</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ priceTier: 'budget' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    تا ۱۰ میلیون تومان
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ priceTier: 'midrange' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    ۱۰ تا ۱۲۵ میلیون تومان
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ priceTier: 'flagship' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    پرچم‌داران بالای ۱۳۰ میلیون
                  </button>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-title text-title-md text-light-primary mb-1">کاربری</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ usage: 'gaming' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    گوشی‌های گیمینگ
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ usage: 'camera' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    مناسب عکاسی و تولید محتوا
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory({ usage: 'battery' })}
                    className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    باتری قدرتمند و شارژ سریع
                  </button>
                </div>
              </div>
            </li>

            {/* گوشی‌های اپل با زیرمنو */}
            <li className="relative group">
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'apple' })}
                className="inline-flex items-center gap-0.5 px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                <span>گوشی‌های اپل</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              <div className="hidden group-hover:flex flex-col gap-1.5 absolute right-0 top-full w-52 bg-light-surface border border-light-outline-variant rounded-b-md shadow-lg p-gutter-sm z-50">
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('iPhone 16');
                    onSelectCategory({ filter: 'apple' });
                  }}
                  className="text-right px-2 py-1.5 rounded hover:bg-light-surface-container-low font-body text-body-sm text-light-on-surface cursor-pointer"
                >
                  سری iPhone 16 Pro / Max
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCategory({ filter: 'apple' })}
                  className="text-right px-2 py-1.5 rounded hover:bg-light-surface-container-low font-body text-body-sm text-light-on-surface cursor-pointer"
                >
                  سری iPhone 15 و 14
                </button>
              </div>
            </li>

            {/* گوشی‌های سامسونگ با زیرمنو */}
            <li className="relative group">
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'samsung' })}
                className="inline-flex items-center gap-0.5 px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                <span>گوشی‌های سامسونگ</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              <div className="hidden group-hover:flex flex-col gap-1.5 absolute right-0 top-full w-56 bg-light-surface border border-light-outline-variant rounded-b-md shadow-lg p-gutter-sm z-50">
                <button
                  type="button"
                  onClick={() => onSelectCategory({ filter: 'samsung', priceTier: 'flagship' })}
                  className="text-right px-2 py-1.5 rounded hover:bg-light-surface-container-low font-body text-body-sm text-light-on-surface cursor-pointer"
                >
                  سری پرچم‌دار Galaxy S
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCategory({ filter: 'samsung', priceTier: 'midrange' })}
                  className="text-right px-2 py-1.5 rounded hover:bg-light-surface-container-low font-body text-body-sm text-light-on-surface cursor-pointer"
                >
                  سری اقتصادی و میان‌رده Galaxy A
                </button>
              </div>
            </li>

            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'xiaomi' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های شیائومی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'xiaomi', brandExact: 'poco' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های پوکو
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'other', brandExact: 'honor' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های آنر
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'other', brandExact: 'motorola' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های موتورولا
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ priceTier: 'budget' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های اقتصادی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ priceTier: 'flagship' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                گوشی‌های پرچم‌دار
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory({ filter: 'all', priceTier: 'all', usage: 'all' })}
                className="inline-flex items-center px-2 py-2.5 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
              >
                پرفروش‌ترین‌ها
              </button>
            </li>
            <li>
              <a
                href="#amazing-offers"
                className="inline-flex items-center gap-1 px-2 py-2.5 font-label text-label-md text-offer-crimson hover:opacity-80 transition-opacity duration-150"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  local_offer
                </span>
                <span>تخفیف‌های ویژه</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* منوی کشویی موبایل */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md"
        >
          <ul className="grid grid-cols-2 gap-gutter-sm">
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'all', priceTier: 'all', usage: 'all', scrollTo: 'top' })}
                className="w-full text-right block px-3 py-2 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-md cursor-pointer"
              >
                صفحه اصلی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'all', priceTier: 'all' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                همه موبایل‌ها
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'apple' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های اپل
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'samsung' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های سامسونگ
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'xiaomi' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های شیائومی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'xiaomi', brandExact: 'poco' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های پوکو
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'other', brandExact: 'honor' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های آنر
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'other', brandExact: 'motorola' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های موتورولا
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ priceTier: 'budget' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های اقتصادی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ priceTier: 'flagship' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                گوشی‌های پرچم‌دار
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateAndCloseDrawer({ filter: 'all' })}
                className="w-full text-right block px-3 py-2 rounded hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer"
              >
                پرفروش‌ترین‌ها
              </button>
            </li>
            <li>
              <a
                href="#amazing-offers"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md"
              >
                تخفیف‌های ویژه
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

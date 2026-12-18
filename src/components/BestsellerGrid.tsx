import { useState } from 'react';
import { BrandKey, FilterGroup, PriceTier, Product, UsageTag } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

interface BestsellerGridProps {
  products: Product[];
  activeFilter: FilterGroup;
  activePriceTier: PriceTier;
  activeUsage: UsageTag;
  activeBrandExact: BrandKey | null;
  searchQuery: string;
  onFilterChange: (filter: FilterGroup) => void;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
}

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'apple', label: 'اپل' },
  { id: 'samsung', label: 'سامسونگ' },
  { id: 'xiaomi', label: 'شیائومی و پوکو' },
  { id: 'other', label: 'آنر و موتورولا' },
];

export function BestsellerGrid({
  products,
  activeFilter,
  activePriceTier,
  activeUsage,
  activeBrandExact,
  searchQuery,
  onFilterChange,
  onResetFilters,
  onAddToCart,
  onSelectProduct,
  wishlistIds,
  onToggleWishlist,
}: BestsellerGridProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  const hasSubFilter =
    activePriceTier !== 'all' ||
    activeUsage !== 'all' ||
    activeBrandExact !== null ||
    searchQuery.trim().length > 0;

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1000);
  };

  return (
    <section
      id="bestsellers"
      aria-label="پرفروش‌ترین گوشی‌های موبایل"
      className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg pt-section"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-md">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            پرفروش‌ترین گوشی‌های امیر موبایل
          </h2>
          {hasSubFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-85 cursor-pointer"
            >
              <span>حذف فیلترها</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`brand-filter-btn px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-secondary-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[40px] text-light-primary" aria-hidden="true">
            search_off
          </span>
          <h3 className="font-title text-title-lg text-light-on-surface">
            گوشی موبایلی با این مشخصات یافت نشد
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            فیلترهای فعال را پاک کنید تا تمامی مدل‌های موجود نمایش داده شوند.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
          >
            نمایش همه گوشی‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {products.map((product) => {
            const justAdded = addedId === product.id;
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <article
                key={product.id}
                data-brand={product.filterGroup}
                className="product-item h-full bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-light-primary hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="font-label text-label-sm text-on-offer-crimson bg-offer-crimson px-2 py-0.5 rounded-full tabular-nums">
                      ٪{toPersianDigits(product.discountPercent)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors cursor-pointer ${
                        isWishlisted
                          ? 'text-offer-crimson bg-light-tertiary-container'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-0.5 font-label text-label-sm text-light-on-surface tabular-nums">
                    <span
                      className="material-symbols-outlined text-[15px] text-light-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    {toPersianDigits(product.rating)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full h-44 flex items-center justify-center p-2 cursor-pointer group"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.title}
                    fallbackLabel={product.shortName}
                    className="max-h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </button>

                <div className="flex flex-col gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-right cursor-pointer hover:text-light-primary transition-colors"
                  >
                    <h3 className="font-title text-title-md text-light-on-surface line-clamp-2">
                      {product.title}
                    </h3>
                  </button>
                  <p className="font-body text-body-sm text-light-primary">{product.deliveryBadge}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-light-surface-container">
                    <div className="flex flex-col">
                      <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                        {formatToman(product.originalPrice)}
                      </span>
                      <span className="font-title text-title-md text-light-primary tabular-nums">
                        {formatToman(product.price)} تومان
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`add-to-cart-btn inline-flex items-center justify-center w-9 h-9 rounded transition-colors duration-150 cursor-pointer ${
                        justAdded
                          ? 'bg-success text-on-success'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                      aria-label={justAdded ? 'اضافه شد' : 'افزودن به سبد خرید'}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {justAdded ? 'check' : 'add_shopping_cart'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

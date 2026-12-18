import { BRAND_CARDS, BrandKey, FilterGroup } from '../data/storeData';
import { ProductImage } from './ProductImage';

interface BrandStripProps {
  activeBrandExact: BrandKey | null;
  onSelectBrand: (filterGroup: FilterGroup, brandExact?: BrandKey) => void;
}

export function BrandStrip({ activeBrandExact, onSelectBrand }: BrandStripProps) {
  return (
    <section
      aria-label="دسته‌بندی سریع برندهای موبایل"
      className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg pt-section"
    >
      <div className="flex items-center justify-between mb-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">خرید بر اساس برند</h2>
        <button
          type="button"
          onClick={() => onSelectBrand('all')}
          className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:underline cursor-pointer"
        >
          <span>مشاهده همه برندها</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_left
          </span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-md items-stretch">
        {BRAND_CARDS.map((brand) => {
          const isSelected = activeBrandExact === brand.brandKey;
          const isOtherTile = Boolean(brand.icon);

          return (
            <button
              key={brand.id}
              id={brand.id}
              type="button"
              onClick={() =>
                onSelectBrand(
                  brand.filterGroup,
                  brand.brandKey === 'other' ? undefined : brand.brandKey
                )
              }
              className={`h-full border rounded-md p-gutter-md flex flex-col items-center justify-between gap-gutter-sm transition-colors duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-light-secondary-container border-light-primary'
                  : isOtherTile
                  ? 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary hover:bg-light-secondary-container'
                  : 'bg-light-surface border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low'
              }`}
            >
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center overflow-hidden ${
                  isOtherTile
                    ? 'bg-light-surface border border-light-outline-variant text-light-primary'
                    : 'bg-light-surface-container-low border border-light-surface-container p-2'
                }`}
              >
                {brand.image ? (
                  <ProductImage
                    src={brand.image}
                    alt={`گوشی‌های ${brand.nameFa}`}
                    fallbackLabel={brand.nameFa}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                    {brand.icon}
                  </span>
                )}
              </div>
              <div className="text-center">
                <h3 className="font-title text-title-md text-light-on-surface">{brand.nameFa}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{brand.nameEn}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

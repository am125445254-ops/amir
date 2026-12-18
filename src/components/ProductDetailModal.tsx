import { useState } from 'react';
import { Product } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, selectedColor: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0]?.name ?? '');
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const activeColor =
    product.colors.find((c) => c.name === selectedColor)?.name ?? product.colors[0].name;

  const handleAdd = () => {
    onAddToCart(product, activeColor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-gutter-md border-b border-light-surface-container">
          <div className="flex items-center gap-2">
            <span className="font-label text-label-sm text-light-primary bg-light-secondary-container px-2.5 py-0.5 rounded-full">
              {product.brandLabel}
            </span>
            <span className="font-label text-label-sm text-on-offer-crimson bg-offer-crimson px-2.5 py-0.5 rounded-full tabular-nums">
              ٪{toPersianDigits(product.discountPercent)} تخفیف
            </span>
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
            onClick={onClose}
            aria-label="بستن پنجره محصول"
            className="w-9 h-9 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg pt-gutter-md items-start">
          <div className="md:col-span-5 bg-light-surface-container-low rounded-md p-gutter-md flex items-center justify-center h-64 md:h-80">
            <ProductImage
              src={product.image}
              alt={product.title}
              fallbackLabel={product.shortName}
              className="max-h-full object-contain"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-gutter-md">
            <h2 id="pdp-title" className="font-headline text-headline-md text-light-on-surface">
              {product.title}
            </h2>

            {/* انتخاب رنگ */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                رنگ انتخابی: <strong className="text-light-on-surface">{activeColor}</strong>
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {product.colors.map((color) => {
                  const active = activeColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded border font-label text-label-sm transition-colors cursor-pointer ${
                        active
                          ? 'border-light-primary bg-light-secondary-container text-light-on-secondary-container'
                          : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* مشخصات کلیدی */}
            <div className="bg-light-surface-container-low rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-body-sm">
              <div>
                <span className="text-light-on-surface-variant">صفحه‌نمایش: </span>
                <span className="font-medium text-light-on-surface">{product.specs.display}</span>
              </div>
              <div>
                <span className="text-light-on-surface-variant">پردازنده: </span>
                <span className="font-medium text-light-on-surface">{product.specs.processor}</span>
              </div>
              <div>
                <span className="text-light-on-surface-variant">دوربین: </span>
                <span className="font-medium text-light-on-surface">{product.specs.camera}</span>
              </div>
              <div>
                <span className="text-light-on-surface-variant">باتری: </span>
                <span className="font-medium text-light-on-surface">{product.specs.battery}</span>
              </div>
              <div>
                <span className="text-light-on-surface-variant">سیستم‌عامل: </span>
                <span className="font-medium text-light-on-surface">{product.specs.os}</span>
              </div>
              <div>
                <span className="text-light-on-surface-variant">سیم‌کارت: </span>
                <span className="font-medium text-light-on-surface">{product.specs.sim}</span>
              </div>
            </div>

            {/* گارانتی و رجیستری */}
            <div className="flex items-center gap-4 flex-wrap text-body-sm text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1 text-light-primary font-medium">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                {product.warranty}
              </span>
              <span className="inline-flex items-center gap-1 text-success font-medium">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                {product.registry}
              </span>
            </div>

            {/* ماژول قیمت و خرید */}
            <div className="flex items-center justify-between gap-4 pt-gutter-md border-t border-light-surface-container flex-wrap">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                  {formatToman(product.originalPrice)} تومان
                </span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {formatToman(product.price)} تومان
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="افزودن به علاقه‌مندی‌ها"
                  className={`w-11 h-11 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'border-offer-crimson bg-light-tertiary-container text-offer-crimson'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    favorite
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded font-label text-label-lg transition-colors cursor-pointer ${
                    justAdded
                      ? 'bg-success text-on-success'
                      : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {justAdded ? 'check' : 'add_shopping_cart'}
                  </span>
                  <span>{justAdded ? 'به سبد خرید اضافه شد' : 'افزودن به سبد خرید'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

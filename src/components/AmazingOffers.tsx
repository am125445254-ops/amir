import { useEffect, useState } from 'react';
import { AMAZING_OFFERS, Product } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

interface AmazingOffersProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onViewAllOffers: () => void;
}

export function AmazingOffers({
  onAddToCart,
  onSelectProduct,
  onViewAllOffers,
}: AmazingOffersProps) {
  const [totalSeconds, setTotalSeconds] = useState(4 * 3600 + 28 * 60 + 15);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => (n < 10 ? `0${n}` : String(n));

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="amazing-offers"
      aria-label="پیشنهادهای شگفت‌انگیز"
      className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg pt-section"
    >
      <div className="bg-light-primary rounded-lg p-gutter-md lg:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
        {/* ستون معرفی و تایمر شگفت‌انگیز */}
        <div className="lg:col-span-3 flex flex-col justify-between items-start text-light-on-primary p-gutter-sm">
          <div className="flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-2 bg-offer-crimson text-on-offer-crimson px-3 py-1 rounded-full w-fit">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                timer
              </span>
              <span className="font-label text-label-md">شگفت‌انگیز امروز</span>
            </div>
            <h2 className="font-headline text-headline-lg text-light-on-primary text-balance">
              پیشنهادهای شگفت‌انگیز امیر موبایل
            </h2>
            <p className="font-body text-body-sm text-light-inverse-on-surface">
              تخفیف‌های محدود روزانه روی پرفروش‌ترین گوشی‌های بازار با ارسال فوری.
            </p>
          </div>

          {/* شمارش معکوس */}
          <div className="w-full pt-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-2 font-title text-title-lg tabular-nums" dir="ltr">
              <span id="timer-hours" className="bg-light-surface text-light-primary px-2.5 py-1.5 rounded font-headline">
                {toPersianDigits(pad(hours))}
              </span>
              <span className="text-light-on-primary">:</span>
              <span id="timer-mins" className="bg-light-surface text-light-primary px-2.5 py-1.5 rounded font-headline">
                {toPersianDigits(pad(mins))}
              </span>
              <span className="text-light-on-primary">:</span>
              <span id="timer-secs" className="bg-light-surface text-light-primary px-2.5 py-1.5 rounded font-headline">
                {toPersianDigits(pad(secs))}
              </span>
            </div>
            <button
              type="button"
              onClick={onViewAllOffers}
              className="inline-flex items-center gap-1 font-label text-label-md text-light-on-primary hover:underline pt-1 cursor-pointer"
            >
              <span>مشاهده همه شگفت‌انگیزها</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
            </button>
          </div>
        </div>

        {/* کارت‌های شگفت‌انگیز */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-sm items-stretch">
          {AMAZING_OFFERS.map((product) => {
            const justAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className="h-full bg-light-surface rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-sm text-light-primary bg-light-secondary-container px-2 py-0.5 rounded-full">
                    {product.deliveryBadge}
                  </span>
                  <span className="font-label text-label-sm text-on-offer-crimson bg-offer-crimson px-2 py-0.5 rounded-full tabular-nums">
                    ٪{toPersianDigits(product.discountPercent)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full h-40 bg-light-surface rounded flex items-center justify-center p-2 cursor-pointer group"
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
                  <div className="flex flex-col items-end gap-0.5 pt-1">
                    <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                      {formatToman(product.originalPrice)}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {formatToman(product.price)} تومان
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className={`add-to-cart-btn mt-1 w-full py-2 rounded font-label text-label-md transition-colors duration-150 cursor-pointer ${
                      justAdded
                        ? 'bg-success text-on-success'
                        : 'bg-light-surface-container-low text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                    }`}
                  >
                    {justAdded ? 'به سبد خرید اضافه شد' : 'افزودن به سبد خرید'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

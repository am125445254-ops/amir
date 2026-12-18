import { FilterGroup } from '../data/storeData';

export function StoreBenefits() {
  return (
    <section
      aria-label="مزایای خرید از امیر موبایل"
      className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg pt-section pb-section"
    >
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">verified</span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface">ضمانت اصالت و رجیستری</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">۱۸ ماه گارانتی معتبر شرکتی</p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">local_shipping</span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface">ارسال سریع به سراسر ایران</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">تحویل ۳ ساعته در تهران</p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">assignment_return</span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface">۷ روز ضمانت بازگشت</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">تعویض بی‌قید و شرط کالا</p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">support_agent</span>
          </div>
          <div>
            <h3 className="font-title text-title-md text-light-on-surface">مشاوره تخصصی خرید</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">پشتیبانی ۷ روز هفته</p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface StoreFooterProps {
  onSelectBrand: (filter: FilterGroup) => void;
  onOpenServicePage: (key: 'shipping' | 'warranty' | 'tracking' | 'privacy') => void;
}

export function StoreFooter({ onSelectBrand, onOpenServicePage }: StoreFooterProps) {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant text-light-on-surface">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl grid grid-cols-1 md:grid-cols-4 gap-gutter-lg">
        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-2">
            <span className="font-headline text-headline-md text-light-primary">
              AMIR MOBILE | امیر موبایل
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-md text-pretty">
            فروشگاه اینترنتی تخصصی گوشی موبایل در ایران با تمرکز بر ارائه جدیدترین محصولات اپل، سامسونگ، شیائومی، پوکو، آنر و موتورولا با بهترین قیمت و ضمانت رسمی.
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            تلفن پشتیبانی: ۰۲۱-۸۸۰۰۴۴۰۰ | ساعت پاسخگویی: ۹ الی ۲۱ (ساعت رسمی تهران)
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-md text-light-on-surface">دسته‌بندی‌های محبوب</h3>
          <button
            type="button"
            onClick={() => onSelectBrand('apple')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            گوشی‌های اپل
          </button>
          <button
            type="button"
            onClick={() => onSelectBrand('samsung')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            گوشی‌های سامسونگ
          </button>
          <button
            type="button"
            onClick={() => onSelectBrand('xiaomi')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            گوشی‌های شیائومی و پوکو
          </button>
          <a
            href="#amazing-offers"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
          >
            پیشنهادهای شگفت‌انگیز
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-title text-title-md text-light-on-surface">خدمات مشتریان</h3>
          <button
            type="button"
            onClick={() => onOpenServicePage('shipping')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            شرایط ارسال و تحویل فوری
          </button>
          <button
            type="button"
            onClick={() => onOpenServicePage('warranty')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            رویه بازگشت کالا و گارانتی
          </button>
          <button
            type="button"
            onClick={() => onOpenServicePage('tracking')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            پیگیری سفارشات
          </button>
          <button
            type="button"
            onClick={() => onOpenServicePage('privacy')}
            className="text-right font-body text-body-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
          >
            حریم خصوصی و قوانین
          </button>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-gutter-md text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          تمامی حقوق مادی و معنوی این فروشگاه متعلق به AMIR MOBILE | امیر موبایل است — ۱۴۰۵
        </p>
      </div>
    </footer>
  );
}

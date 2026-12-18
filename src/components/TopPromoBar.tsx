export function TopPromoBar() {
  return (
    <div id="top-promo-bar" className="bg-light-primary text-light-on-primary">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg py-2 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md overflow-x-auto no-scrollbar">
          <span className="inline-flex items-center gap-1.5 shrink-0 font-label text-label-md">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              bolt
            </span>
            <span>تخفیف‌های ویژه موبایل تا ۲۰٪</span>
          </span>
          <span className="hidden sm:inline text-light-inverse-primary opacity-60">|</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 shrink-0 font-body text-body-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              local_shipping
            </span>
            <span>ارسال رایگان و فوری به سراسر ایران برای سفارش‌های بالای ۵ میلیون تومان</span>
          </span>
          <span className="hidden lg:inline text-light-inverse-primary opacity-60">|</span>
          <span className="hidden lg:inline-flex items-center gap-1.5 shrink-0 font-body text-body-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              verified_user
            </span>
            <span>پیشنهادهای روز با گارانتی ۱۸ ماهه و کد رجیستری همتا</span>
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#amazing-offers"
            className="font-label text-label-sm bg-light-surface text-light-primary px-2.5 py-0.5 rounded-full hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            مشاهده تخفیف‌ها
          </a>
        </div>
      </div>
    </div>
  );
}

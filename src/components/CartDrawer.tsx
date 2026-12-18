import { useState } from 'react';
import { CartItem } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

export interface PlacedOrder {
  orderCode: string;
  dateLabel: string;
  totalAmount: number;
  itemCount: number;
  customerName: string;
  paymentMethod: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, selectedColor: string, delta: number) => void;
  onRemoveItem: (productId: string, selectedColor: string) => void;
  onClearCart: () => void;
  onOrderComplete: (order: PlacedOrder) => void;
  defaultCustomerName: string | null;
  defaultCustomerPhone: string | null;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderComplete,
  defaultCustomerName,
  defaultCustomerPhone,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState(defaultCustomerName ?? '');
  const [customerPhone, setCustomerPhone] = useState(defaultCustomerPhone ?? '');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [formError, setFormError] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalDiscount = items.reduce(
    (acc, item) => acc + (item.product.originalPrice - item.product.price) * item.quantity,
    0
  );
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= 5000000 || subtotal === 0;
  const shippingCost = qualifiesFreeShipping ? 0 : 120000;
  const grandTotal = subtotal + shippingCost;

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerPhone.trim().length < 10 || !address.trim()) {
      setFormError('لطفاً نام و نام خانوادگی، شماره موبایل معتبر و نشانی تحویل را وارد کنید.');
      return;
    }
    setFormError(null);
    const code = `AM-${Math.floor(140500 + Math.random() * 89999)}`;
    const newOrder: PlacedOrder = {
      orderCode: code,
      dateLabel: 'امروز — در حال آماده‌سازی ارسال',
      totalAmount: grandTotal,
      itemCount: totalItems,
      customerName: customerName.trim(),
      paymentMethod: paymentMethod === 'online' ? 'پرداخت اینترنتی امن' : 'پرداخت در محل (تهران)',
    };
    setLastOrder(newOrder);
    onOrderComplete(newOrder);
    onClearCart();
    setStep('success');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید امیر موبایل"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-light-surface h-full shadow-2xl border-r border-light-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* سرصفحه سبد خرید */}
        <div className="px-gutter-md py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-light-primary">
              shopping_bag
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {step === 'cart' && `سبد خرید (${toPersianDigits(totalItems)} کالا)`}
              {step === 'checkout' && 'تکمیل اطلاعات ارسال و پرداخت'}
              {step === 'success' && 'سفارش شما با موفقیت ثبت شد'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* بدنه سبد خرید */}
        <div className="flex-1 overflow-y-auto p-gutter-md flex flex-col gap-gutter-md">
          {step === 'success' && lastOrder ? (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col items-center text-center gap-3 my-auto">
              <div className="w-14 h-14 rounded-full bg-success text-on-success flex items-center justify-center">
                <span className="material-symbols-outlined text-[30px]">check_circle</span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                سفارش #{toPersianDigits(lastOrder.orderCode)} تایید شد
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {lastOrder.customerName} عزیز، سفارش شما با موفقیت ثبت گردید و کد رجیستری همتا همراه فاکتور برایتان ارسال خواهد شد.
              </p>
              <div className="w-full bg-light-surface rounded border border-light-outline-variant p-gutter-md flex flex-col gap-2 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">تعداد اقلام:</span>
                  <span className="font-medium tabular-nums">{toPersianDigits(lastOrder.itemCount)} عدد</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">روش پرداخت:</span>
                  <span className="font-medium">{lastOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between border-t border-light-surface-container pt-2">
                  <span className="text-light-on-surface-variant">مبلغ کل:</span>
                  <span className="font-title text-title-md text-light-primary tabular-nums">
                    {formatToman(lastOrder.totalAmount)} تومان
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full mt-2 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="my-auto text-center flex flex-col items-center gap-3 py-10">
              <span className="material-symbols-outlined text-[48px] text-light-outline" aria-hidden="true">
                remove_shopping_cart
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">سبد خرید شما خالی است</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                از پیشنهادهای شگفت‌انگیز و پرفروش‌ترین گوشی‌های امروز دیدن کنید.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
              >
                مشاهده گوشی‌ها
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              <div className="bg-light-secondary-container text-light-on-secondary-container rounded px-3 py-2 flex items-center gap-2 text-body-sm">
                <span className="material-symbols-outlined text-[18px] text-light-primary">
                  local_shipping
                </span>
                <span>
                  {qualifiesFreeShipping
                    ? 'سفارش شما مشمول ارسال رایگان و فوری به سراسر ایران است.'
                    : 'با خرید بالای ۵ میلیون تومان از ارسال رایگان بهره‌مند شوید.'}
                </span>
              </div>

              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-3 flex gap-3"
                >
                  <div className="w-20 h-20 rounded bg-light-surface-container-low flex items-center justify-center p-1.5 shrink-0">
                    <ProductImage
                      src={item.product.image}
                      alt={item.product.shortName}
                      className="max-h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div>
                      <h3 className="font-title text-body-md font-semibold text-light-on-surface line-clamp-2">
                        {item.product.title}
                      </h3>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        رنگ: {item.selectedColor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-low">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.selectedColor, 1)}
                          aria-label="افزایش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-light-primary hover:bg-light-secondary-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">add</span>
                        </button>
                        <span className="px-2.5 font-label text-label-md tabular-nums">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.selectedColor, -1)}
                          aria-label="کاهش تعداد"
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {item.quantity === 1 ? 'delete' : 'remove'}
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-title text-title-md text-light-primary tabular-nums">
                          {formatToman(item.product.price * item.quantity)} تومان
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                          aria-label="حذف کالا"
                          className="text-light-on-surface-variant hover:text-offer-crimson cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-3">
              {formError && (
                <div className="bg-light-error-container text-light-on-error-container px-3 py-2 rounded text-body-sm">
                  {formError}
                </div>
              )}

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">نام و نام خانوادگی تحویل‌گیرنده</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثلاً امیرحسین رضایی"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">شماره موبایل (جهت کد رجیستری همتا)</span>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="09123456789"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-left focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">نشانی دقیق پستی</span>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="استان، شهر، خیابان، پلاک و واحد..."
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">کد پستی ۱۰ رقمی</span>
                <input
                  type="text"
                  dir="ltr"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="1415512345"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-left focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-2 pt-1">
                <span className="font-label text-label-md text-light-on-surface">شیوه پرداخت</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('online')}
                    className={`py-2 px-3 rounded border font-label text-label-sm cursor-pointer ${
                      paymentMethod === 'online'
                        ? 'border-light-primary bg-light-secondary-container text-light-on-secondary-container'
                        : 'border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    پرداخت اینترنتی امن
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2 px-3 rounded border font-label text-label-sm cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-light-primary bg-light-secondary-container text-light-on-secondary-container'
                        : 'border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    پرداخت در محل
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* فوتر سبد خرید */}
        {items.length > 0 && step !== 'success' && (
          <div className="p-gutter-md border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-2.5">
            {totalDiscount > 0 && (
              <div className="flex items-center justify-between text-body-sm text-offer-crimson">
                <span>سود شما از این خرید:</span>
                <span className="font-semibold tabular-nums">{formatToman(totalDiscount)} تومان</span>
              </div>
            )}
            <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
              <span>هزینه ارسال:</span>
              <span className="font-medium text-success">
                {qualifiesFreeShipping ? 'رایگان' : `${formatToman(shippingCost)} تومان`}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant">
              <span className="font-title text-title-md text-light-on-surface">مبلغ قابل پرداخت:</span>
              <span className="font-headline text-title-lg text-light-primary tabular-nums">
                {formatToman(grandTotal)} تومان
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                ادامه و ثبت سفارش
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md cursor-pointer"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  تایید و ثبت نهایی سفارش
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ALL_PRODUCTS, Product } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { PlacedOrder } from './CartDrawer';
import { ProductImage } from './ProductImage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, phone: string) => void;
}

export function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 10) {
      setError('لطفاً شماره موبایل ۱۱ رقمی خود را وارد کنید.');
      return;
    }
    setError(null);
    setOtpStep(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.trim().length < 4) {
      setError('کد تایید ۴ رقمی را وارد کنید.');
      return;
    }
    setError(null);
    onLoginSuccess(name.trim() || 'کاربر امیر موبایل', phone.trim());
    setOtpStep(false);
    setOtpCode('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ورود یا ثبت‌نام در امیر موبایل"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-xl max-w-md w-full p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-gutter-md border-b border-light-surface-container">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-light-primary">login</span>
            <h2 className="font-headline text-title-lg text-light-on-surface">ورود | ثبت‌نام</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {!otpStep ? (
          <form onSubmit={handleRequestOtp} className="pt-gutter-md flex flex-col gap-3">
            <p className="font-body text-body-md text-light-on-surface-variant">
              سلام! برای ورود یا ثبت‌نام در فروشگاه امیر موبایل، شماره موبایل خود را وارد کنید.
            </p>
            {error && (
              <div className="bg-light-error-container text-light-on-error-container px-3 py-2 rounded text-body-sm">
                {error}
              </div>
            )}
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">نام و نام خانوادگی (اختیاری)</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="امیرحسین رضایی"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">شماره موبایل</span>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09123456789"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md text-left focus:border-light-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-2 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
            >
              دریافت کد تایید
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="pt-gutter-md flex flex-col gap-3">
            <p className="font-body text-body-md text-light-on-surface-variant">
              کد تایید به شماره <strong dir="ltr">{toPersianDigits(phone)}</strong> ارسال شد. (برای تست می‌توانید هر کد ۴ رقمی مانند <strong dir="ltr">۱۲۳۴</strong> را وارد کنید)
            </p>
            {error && (
              <div className="bg-light-error-container text-light-on-error-container px-3 py-2 rounded text-body-sm">
                {error}
              </div>
            )}
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">کد تایید ۴ رقمی</span>
              <input
                type="text"
                required
                dir="ltr"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="1234"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-title-lg text-center tracking-widest focus:border-light-primary focus:outline-none"
              />
            </label>
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => setOtpStep(false)}
                className="px-4 py-2.5 rounded border border-light-outline-variant font-label text-label-md cursor-pointer"
              >
                ویرایش شماره
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                ورود به حساب
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string | null;
  userPhone: string | null;
  onLogout: () => void;
  onRequestAuth: () => void;
  wishlistIds: string[];
  orders: PlacedOrder[];
  onSelectProduct: (product: Product) => void;
}

export function AccountModal({
  isOpen,
  onClose,
  userName,
  userPhone,
  onLogout,
  onRequestAuth,
  wishlistIds,
  orders,
  onSelectProduct,
}: AccountModalProps) {
  const [tab, setTab] = useState<'profile' | 'orders' | 'wishlist'>('profile');

  if (!isOpen) return null;

  const wishlistedProducts = ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری امیر موبایل"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-gutter-md border-b border-light-surface-container">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-light-primary">person</span>
            <h2 className="font-headline text-title-lg text-light-on-surface">حساب کاربری</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex items-center gap-2 py-3 border-b border-light-surface-container">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer ${
              tab === 'profile'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface-variant'
            }`}
          >
            مشخصات
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer ${
              tab === 'orders'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface-variant'
            }`}
          >
            سفارش‌ها ({toPersianDigits(orders.length)})
          </button>
          <button
            type="button"
            onClick={() => setTab('wishlist')}
            className={`px-3 py-1.5 rounded font-label text-label-md cursor-pointer ${
              tab === 'wishlist'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low text-light-on-surface-variant'
            }`}
          >
            علاقه‌مندی‌ها ({toPersianDigits(wishlistedProducts.length)})
          </button>
        </div>

        <div className="pt-gutter-md">
          {tab === 'profile' && (
            <div className="flex flex-col gap-3">
              {userPhone ? (
                <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col gap-2">
                  <div className="flex justify-between text-body-md">
                    <span className="text-light-on-surface-variant">نام کاربر:</span>
                    <span className="font-semibold text-light-on-surface">{userName}</span>
                  </div>
                  <div className="flex justify-between text-body-md">
                    <span className="text-light-on-surface-variant">شماره موبایل:</span>
                    <span className="font-semibold text-light-on-surface tabular-nums" dir="ltr">
                      {toPersianDigits(userPhone)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="mt-2 py-2 rounded border border-offer-crimson text-offer-crimson font-label text-label-md hover:bg-light-tertiary-container cursor-pointer"
                  >
                    خروج از حساب کاربری
                  </button>
                </div>
              ) : (
                <div className="bg-light-surface-container-low rounded-md p-gutter-md text-center flex flex-col items-center gap-3">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    برای ذخیره سفارش‌ها و پیگیری مرسولات، وارد حساب کاربری خود شوید.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestAuth();
                    }}
                    className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
                  >
                    ورود | ثبت‌نام
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'orders' && (
            <div className="flex flex-col gap-2.5">
              {orders.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant text-center py-6">
                  هنوز سفارشی ثبت نشده است.
                </p>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.orderCode}
                    className="border border-light-outline-variant rounded-md p-3 flex flex-col gap-1.5"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-title text-title-md text-light-primary tabular-nums">
                        سفارش #{toPersianDigits(order.orderCode)}
                      </span>
                      <span className="font-label text-label-sm text-success">
                        {order.dateLabel}
                      </span>
                    </div>
                    <div className="flex justify-between text-body-sm text-light-on-surface-variant">
                      <span>{toPersianDigits(order.itemCount)} کالا — {order.paymentMethod}</span>
                      <span className="font-semibold text-light-on-surface tabular-nums">
                        {formatToman(order.totalAmount)} تومان
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="flex flex-col gap-2.5">
              {wishlistedProducts.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant text-center py-6">
                  لیست علاقه‌مندی‌های شما خالی است.
                </p>
              ) : (
                wishlistedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="border border-light-outline-variant rounded-md p-2.5 flex items-center gap-3 text-right hover:border-light-primary cursor-pointer"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.shortName}
                      className="w-12 h-12 object-contain shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-body-md text-light-on-surface truncate">
                        {product.title}
                      </p>
                      <p className="font-label text-label-md text-light-primary tabular-nums">
                        {formatToman(product.price)} تومان
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

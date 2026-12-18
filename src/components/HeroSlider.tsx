import { useEffect, useState } from 'react';
import { FilterGroup, HERO_SLIDES, PriceTier } from '../data/storeData';
import { toPersianDigits } from '../utils/format';
import { ProductImage } from './ProductImage';

interface HeroSliderProps {
  onExplore: (opts: { filter?: FilterGroup; priceTier?: PriceTier }) => void;
}

export function HeroSlider({ onExplore }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[currentSlide];

  const slideWrapperClasses =
    slide.theme === 'primary'
      ? 'bg-light-primary text-light-on-primary'
      : slide.theme === 'surface'
      ? 'bg-light-surface-container-low text-light-on-surface'
      : 'bg-light-primary-container text-light-on-primary';

  const badgeClasses =
    slide.theme === 'primary'
      ? 'bg-light-surface text-light-primary'
      : slide.theme === 'surface'
      ? 'bg-light-primary text-light-on-primary'
      : 'bg-offer-crimson text-on-offer-crimson';

  const titleClasses =
    slide.theme === 'surface' ? 'text-light-on-surface' : 'text-light-on-primary';

  const descClasses =
    slide.theme === 'surface' ? 'text-light-on-surface-variant' : 'text-light-inverse-on-surface';

  const ctaClasses =
    slide.theme === 'surface'
      ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
      : 'bg-light-surface text-light-primary hover:bg-light-secondary-container';

  return (
    <section
      aria-label="اسلایدر ویژه امیر موبایل"
      className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg pt-gutter-md"
    >
      <div
        id="hero-slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low"
      >
        <div
          className={`hero-slide relative min-h-[340px] md:min-h-[400px] grid grid-cols-1 md:grid-cols-12 items-center transition-colors duration-300 ${slideWrapperClasses}`}
        >
          <div className="md:col-span-6 py-gutter-lg pl-gutter-lg pr-16 md:py-gutter-xl md:pl-gutter-xl md:pr-20 flex flex-col items-start gap-gutter-md z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-md ${badgeClasses}`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {slide.badgeIcon}
              </span>
              <span>{slide.badgeText}</span>
            </span>

            {currentSlide === 0 ? (
              <h1 className={`font-display text-display-lg-mobile md:text-display-lg text-balance ${titleClasses}`}>
                {slide.title}
              </h1>
            ) : (
              <h2 className={`font-display text-display-lg-mobile md:text-display-lg text-balance ${titleClasses}`}>
                {slide.title}
              </h2>
            )}

            <p className={`font-body text-body-md max-w-prose text-pretty ${descClasses}`}>
              {slide.description}
            </p>

            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() =>
                  onExplore({
                    filter: slide.ctaFilter ?? 'all',
                    priceTier: slide.ctaPriceTier ?? 'all',
                  })
                }
                className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded transition-colors duration-150 cursor-pointer whitespace-nowrap ${ctaClasses}`}
              >
                <span className="font-label text-label-lg">{slide.ctaText}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            </div>
          </div>

          <div
            className={`md:col-span-6 h-56 md:h-[400px] w-full overflow-hidden ${
              slide.imageFit === 'contain' ? 'bg-light-surface flex items-center justify-center p-gutter-lg' : ''
            }`}
          >
            <ProductImage
              src={slide.image}
              alt={slide.imageAlt}
              fallbackLabel={slide.badgeText}
              className={
                slide.imageFit === 'contain'
                  ? 'h-full max-h-[340px] object-contain'
                  : 'w-full h-full object-cover'
              }
            />
          </div>
        </div>

        {/* دکمه‌های قبلی و بعدی */}
        <button
          id="slider-prev"
          type="button"
          onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="اسلاید قبلی"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container hover:text-light-primary flex items-center justify-center shadow-sm transition-colors duration-150 cursor-pointer z-20"
        >
          <span className="material-symbols-outlined text-[22px]">chevron_right</span>
        </button>

        <button
          id="slider-next"
          type="button"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="اسلاید بعدی"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container hover:text-light-primary flex items-center justify-center shadow-sm transition-colors duration-150 cursor-pointer z-20"
        >
          <span className="material-symbols-outlined text-[22px]">chevron_left</span>
        </button>

        {/* نشانگر تعداد اسلایدها */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-light-surface/90 px-3 py-1.5 rounded-full border border-light-outline-variant z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`اسلاید ${toPersianDigits(idx + 1)}`}
              className={`slider-dot h-2 rounded-full transition-all duration-150 cursor-pointer ${
                idx === currentSlide
                  ? 'w-6 bg-light-primary'
                  : 'w-2 bg-light-outline-variant hover:bg-light-primary'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

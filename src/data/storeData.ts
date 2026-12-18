export type BrandKey = 'apple' | 'samsung' | 'xiaomi' | 'poco' | 'honor' | 'motorola' | 'other';
export type FilterGroup = 'all' | 'apple' | 'samsung' | 'xiaomi' | 'other';
export type PriceTier = 'all' | 'budget' | 'midrange' | 'flagship';
export type UsageTag = 'all' | 'gaming' | 'camera' | 'battery';

export interface ProductSpecs {
  display: string;
  processor: string;
  camera: string;
  battery: string;
  os: string;
  sim: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  title: string;
  shortName: string;
  brand: BrandKey;
  brandLabel: string;
  filterGroup: Exclude<FilterGroup, 'all'>;
  priceTier: Exclude<PriceTier, 'all'>;
  usageTags: Exclude<UsageTag, 'all'>[];
  image: string;
  originalPrice: number;
  price: number;
  discountPercent: number;
  rating: number;
  isAmazingOffer?: boolean;
  deliveryBadge: string;
  warranty: string;
  registry: string;
  colors: ProductColorOption[];
  specs: ProductSpecs;
}

export interface HeroSlide {
  id: string;
  badgeIcon: string;
  badgeText: string;
  title: string;
  description: string;
  ctaText: string;
  ctaFilter?: FilterGroup;
  ctaPriceTier?: PriceTier;
  image: string;
  imageAlt: string;
  theme: 'primary' | 'surface' | 'primary-container';
  imageFit: 'cover' | 'contain';
}

export interface BrandCardItem {
  id: string;
  brandKey: BrandKey;
  filterGroup: FilterGroup;
  nameFa: string;
  nameEn: string;
  image?: string;
  icon?: string;
}

export const IMAGES = {
  heroFlagship:
    'https://lh3.googleusercontent.com/aida/ALJJyrB3tSCBwDahmIv517BVmgvG1PuOn9HGHUfgG2rVJJj63f9cds5Zmi4x1FzNi4x-QqarQU5nlD0-V9T36nTKqKkpPn4GWXLZYbgoG7AODK6JeYiB4_WBVb66osAa77RjjscOe_ofmG9qdH0pWMh_JAO9WAumR3anx132MbXvJsIzl7m8BfKiT9yuFINuFCHBegARP8ae00dWjXN5g6JDxggfkbt7gzFmhuFo2RKJbvdbOZPIoJg-YZU3lSb5pdGL',
  heroSamsung:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqWPYq81WbtMjv22ruxBUnjKTPxRshm3QpX0swuzHzltpxdTLv2uz63u_sH6vhDFKqdie88VZ1o3S3gAh0z5dKIuIer3ow3aE-5b9isPHCv9wsd95MvcuhSOawHZeX-IdeBPkC6cjU6UMvi7QTB9M2bvWEfWw07pzL6p81vgPA5wlcLl8VsD9qiA-cr6BRedE4AQNIWLDA4PWB_bMVo5NK5B97pBA74yzCUaNyWwbjcfcYKU-gPkiBppKcXKg',
  xiaomi14tPro:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYkR6s2-y5ZTpOHqvg8SoEgGY6sKv4btVO7GiV0tRs9oL8nAhMJoXIE4adq_FHzh3ie2tnHVxL7tTztDrjN9Av7BeK48bC1m3t6bN9cPuKQhbkVaVfZ62hiuPzYwjsgOrBVFDLlkWkaS3EgmHEb0bOLDsU-3Sd0CGlvkdB_ok1rsMqYIKmPK1lm2mqa7HgCKoQEv3UgDUz1v5nLWn2jlAne0HbyPgqKN4qKx5zywxV2eegT90ap6Sg_2jws-By',
  iphone16Pro:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_zsFs24Em55MBC2L88wm_p_wSMqGjjz6CA_Vj8aM8GF9Z1nPoFGFdaZzKUCSgMX61SMhN-Mp3CLSnoDoOZYwRoTDO4BGJG8qjz_BQV15XJnpTF-hFk6zxilLsCPq3yaDWsUQG5RxJ9EalD4CGIx89Bc2H0kQ5g1nvfFxjF4SgXv716sug6J_o7ACvSqDkOXkKiza-6a5LE_tYkNB00WchSzudHyg7IeUcO2HtDNu3agyTcN8jiYH-azssLqw',
  samsungS24Ultra:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7U9FJmj0ws6j0BX_-bUSaSTlyHvlW_1fmnPDQHsD9q--0DHLv9lDbxZBfN1l1g0fRQ32uNcjod5wJUoD2EhjAZ-hpSNkwK5JTZB2-lu-v5ReIq96OWeg6mtmSAPdPBsl0dySc-S8WTSBAHqNgFl2RK_kuel_7vkANnvGM12b0ypJ9eQ20uuBsN0AohQHJnle_1MbY2SF-qZ65WJ_HugNwf9x4jfbmTAnH0n0KdW6K3ABj9lgBCK2WgeTDOSR21MaD',
  pocoX6Pro:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuD0mg0l5oeyIftqAssbLfdgTK0jkCqm7_EACPNBpF9HHAPZ7x3X1NM4gx0VMaXW-RuhlhEuEJSKWFnzYx_aYH2rEd3h1widhjU7Icy8Z0f61a4Zt127_M8Y4yLkz99v_ls8YaQ-Res4y3FILzJC_pdXleC12UouvUQugCu9VLYYtg0Hia5d63ZpR-oP85vt4sjak_irooDUJynCxxgENdXmj-Vm-7y-aqHe010V1WA-R1jvID0UC0eFdP',
  honor200Pro:
    'https://lh3.googleusercontent.com/aida/ALJJyrBgeBwkt2mAPHCI2C3g7aQ7aoUYRUJCnSyUzkmyUBb4MumOU6anQGRkFP7PAC8Utu9iGSdz7tFsnB9cC7-ZMlGaoorxyP9hLPokSClSrc9fJZiEPbt0evsf5QygNkh7RAGv6y_VnEsVhS0kFiQK7cf9XfY97TW5DVBBCXF8Gh6ZaAoBOjMlAS9qALJvI3l2V2_6YgiXWvc6If-kIj4VIg9Xr7s9Q1wwlZTbfEembsbpcggrAJcXwfBOhEZYXA0',
  motorolaEdge:
    'https://lh3.googleusercontent.com/aida/ALJJyrBy_JHFt81s5n3qDlmJvDpt7P6meuiWW5_laclE8bLNfvT_wzhE3qCu4qlbA7BY8HT-IBMFHygSOymRtgi2xxQIOpFkqvy-jJiYRFX5It6X0U4Ns-Lo-8j8XmWdiuWZlYoTA5ytAw8aiF5zwsj4ni2g6fh-ibXLAlllJBAeND_ZB1LN2d3theuUd0JWBQTw2PmMoxO36MNTIBMq4O3oQG2pOyPWlGOTHM1yjXYH83y4URDUOzlvI2I2ixDwTg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-flagship',
    badgeIcon: 'verified',
    badgeText: 'فروش ویژه پرچم‌داران ۱۴۰۵',
    title: 'آیفون ۱۶ پرو مکس و پرچم‌داران روز دنیا با گارانتی ۱۸ ماهه',
    description:
      'تحویل فوری در تهران و ارسال بیمه‌شده به سراسر کشور همراه با کد رجیستری رسمی همتا و تضمین اصالت کالا.',
    ctaText: 'مشاهده محصولات',
    ctaPriceTier: 'flagship',
    image: IMAGES.heroFlagship,
    imageAlt: 'جدیدترین گوشی‌های پرچم‌دار اپل و سامسونگ در امیر موبایل',
    theme: 'primary',
    imageFit: 'cover',
  },
  {
    id: 'slide-samsung',
    badgeIcon: 'auto_awesome',
    badgeText: 'هوش مصنوعی Galaxy AI',
    title: 'Samsung Galaxy S24 Ultra با قلم هوشمند و تخفیف نقدی',
    description:
      'بهترین قیمت بازار برای مدل‌های ویتنام و هند با بسته‌بندی پلمپ کارخانه و امکان خرید اقساطی.',
    ctaText: 'مشاهده محصولات',
    ctaFilter: 'samsung',
    image: IMAGES.heroSamsung,
    imageAlt: 'گوشی سامسونگ گلکسی S24 اولترا',
    theme: 'surface',
    imageFit: 'cover',
  },
  {
    id: 'slide-budget',
    badgeIcon: 'savings',
    badgeText: 'اقتصادی و خوش‌قیمت',
    title: 'گوشی‌های اقتصادی شیائومی، پوکو و آنر با بیشترین ارزش خرید',
    description:
      'مقایسه تخصصی مشخصات و انتخاب هوشمندانه گوشی متناسب با بودجه شما از ۷ تا ۲۰ میلیون تومان.',
    ctaText: 'مشاهده محصولات',
    ctaPriceTier: 'budget',
    image: IMAGES.xiaomi14tPro,
    imageAlt: 'گوشی‌های شیائومی و پوکو با قیمت اقتصادی',
    theme: 'primary-container',
    imageFit: 'contain',
  },
];

export const BRAND_CARDS: BrandCardItem[] = [
  {
    id: 'brand-apple',
    brandKey: 'apple',
    filterGroup: 'apple',
    nameFa: 'اپل',
    nameEn: 'Apple',
    image: IMAGES.iphone16Pro,
  },
  {
    id: 'brand-samsung',
    brandKey: 'samsung',
    filterGroup: 'samsung',
    nameFa: 'سامسونگ',
    nameEn: 'Samsung',
    image: IMAGES.samsungS24Ultra,
  },
  {
    id: 'brand-xiaomi',
    brandKey: 'xiaomi',
    filterGroup: 'xiaomi',
    nameFa: 'شیائومی',
    nameEn: 'Xiaomi',
    image: IMAGES.xiaomi14tPro,
  },
  {
    id: 'brand-poco',
    brandKey: 'poco',
    filterGroup: 'xiaomi',
    nameFa: 'پوکو',
    nameEn: 'Poco',
    image: IMAGES.pocoX6Pro,
  },
  {
    id: 'brand-honor',
    brandKey: 'honor',
    filterGroup: 'other',
    nameFa: 'آنر',
    nameEn: 'Honor',
    image: IMAGES.honor200Pro,
  },
  {
    id: 'brand-motorola',
    brandKey: 'motorola',
    filterGroup: 'other',
    nameFa: 'موتورولا',
    nameEn: 'Motorola',
    image: IMAGES.motorolaEdge,
  },
  {
    id: 'brand-other',
    brandKey: 'other',
    filterGroup: 'other',
    nameFa: 'سایر برندها',
    nameEn: 'Nokia, Nothing...',
    icon: 'devices',
  },
];

export const AMAZING_OFFERS: Product[] = [
  {
    id: 'offer-tch-lime',
    title: 'گوشی موبایل تی سی اچ مدل Lime دو سیم‌کارت ظرفیت ۴ مگابایت',
    shortName: 'تی سی اچ Lime',
    brand: 'other',
    brandLabel: 'سایر برندها',
    filterGroup: 'other',
    priceTier: 'budget',
    usageTags: ['battery'],
    image: IMAGES.motorolaEdge,
    originalPrice: 3673500,
    price: 3244900,
    discountPercent: 12,
    rating: 4.1,
    isAmazingOffer: true,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'مشکی کلاسیک', hex: '#1F2937' },
      { name: 'نقره‌ای', hex: '#9CA3AF' },
    ],
    specs: {
      display: '۲.۴ اینچ TFT رنگی',
      processor: 'چیپست کم‌مصرف',
      camera: 'دوربین VGA + فلش LED',
      battery: '۱۴۰۰ میلی‌آمپرساعت',
      os: 'سیستم‌عامل استاندارد',
      sim: 'دو سیم‌کارت همزمان',
    },
  },
  {
    id: 'offer-poco-x8-pro',
    title: 'گوشی موبایل شیائومی مدل Poco X8 Pro دو سیم‌کارت ظرفیت ۵۱۲ گیگابایت و رم ۱۲ گیگابایت',
    shortName: 'Poco X8 Pro 512GB',
    brand: 'poco',
    brandLabel: 'پوکو',
    filterGroup: 'xiaomi',
    priceTier: 'flagship',
    usageTags: ['gaming', 'battery'],
    image: IMAGES.pocoX6Pro,
    originalPrice: 191643900,
    price: 174599000,
    discountPercent: 9,
    rating: 4.8,
    isAmazingOffer: true,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'زرد پوکو', hex: '#EAB308' },
      { name: 'مشکی گرافیتی', hex: '#18181B' },
    ],
    specs: {
      display: '۶.۶۷ اینچ CrystalRes AMOLED 120Hz',
      processor: 'Dimensity 8400 Ultra',
      camera: '۵۰ مگاپیکسل OIS + ۸ مگاپیکسل فوق‌عریض',
      battery: '۶۰۰۰ میلی‌آمپرساعت + شارژر ۹۰ وات',
      os: 'HyperOS 2 (اندروید ۱۵)',
      sim: 'دو سیم‌کارت 5G',
    },
  },
  {
    id: 'offer-tch-arc',
    title: 'گوشی موبایل تی سی اچ مدل ARC دو سیم‌کارت ظرفیت ۴ مگابایت',
    shortName: 'تی سی اچ ARC',
    brand: 'other',
    brandLabel: 'سایر برندها',
    filterGroup: 'other',
    priceTier: 'budget',
    usageTags: ['battery'],
    image: IMAGES.honor200Pro,
    originalPrice: 3703800,
    price: 3466100,
    discountPercent: 6,
    rating: 4.0,
    isAmazingOffer: true,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'سرمه‌ای', hex: '#1E3A8A' },
      { name: 'طوسی', hex: '#64748B' },
    ],
    specs: {
      display: '۲.۴ اینچ خوانا در نور روز',
      processor: 'کم‌مصرف و پایدار',
      camera: 'دوربین دیجیتال پایه',
      battery: '۱۵۰۰ میلی‌آمپرساعت با نگهداری شارژ بالا',
      os: 'پشتیبانی کامل از منوی فارسی',
      sim: 'دو سیم‌کارت همزمان',
    },
  },
  {
    id: 'offer-galaxy-a07',
    title: 'گوشی موبایل سامسونگ مدل Galaxy A07 دو سیم کارت ظرفیت ۶۴ گیگابایت و رم ۴ گیگابایت',
    shortName: 'Galaxy A07 64GB',
    brand: 'samsung',
    brandLabel: 'سامسونگ',
    filterGroup: 'samsung',
    priceTier: 'midrange',
    usageTags: ['battery'],
    image: IMAGES.samsungS24Ultra,
    originalPrice: 43345900,
    price: 41516200,
    discountPercent: 4,
    rating: 4.3,
    isAmazingOffer: true,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'مشکی', hex: '#111827' },
      { name: 'آبی روشن', hex: '#60A5FA' },
    ],
    specs: {
      display: '۶.۷ اینچ PLS LCD 90Hz',
      processor: 'Helio G99 هشت‌هسته‌ای',
      camera: '۵۰ مگاپیکسل واید + ۲ مگاپیکسل عمق',
      battery: '۵۰۰۰ میلی‌آمپرساعت + شارژ ۲۵ وات',
      os: 'One UI Core / اندروید ۱۵',
      sim: 'دو سیم‌کارت همزمان',
    },
  },
];

export const BESTSELLER_PRODUCTS: Product[] = [
  {
    id: 'best-galaxy-a17',
    title: 'گوشی موبایل سامسونگ مدل Galaxy A17 4G دو سیم کارت ظرفیت ۱۲۸ گیگابایت و رم ۶ گیگابایت - ویتنام',
    shortName: 'Galaxy A17 4G 128GB',
    brand: 'samsung',
    brandLabel: 'سامسونگ',
    filterGroup: 'samsung',
    priceTier: 'midrange',
    usageTags: ['battery'],
    image: IMAGES.samsungS24Ultra,
    originalPrice: 77645700,
    price: 74540000,
    discountPercent: 4,
    rating: 4.4,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'مشکی مات', hex: '#1E293B' },
      { name: 'آبی یخی', hex: '#93C5FD' },
      { name: 'نقره‌ای', hex: '#CBD5E1' },
    ],
    specs: {
      display: '۶.۷ اینچ Super AMOLED 90Hz',
      processor: 'MediaTek Helio G99',
      camera: '۵۰ مگاپیکسل OIS + ۵ مگاپیکسل اولتراواید',
      battery: '۵۰۰۰ میلی‌آمپرساعت + شارژ سریع ۲۵ وات',
      os: 'One UI 7 (اندروید ۱۵)',
      sim: 'دو سیم‌کارت (ساخت ویتنام)',
    },
  },
  {
    id: 'best-galaxy-s25-fe',
    title: 'گوشی موبایل سامسونگ مدل Galaxy S25 FE دو سیم کارت ظرفیت ۲۵۶ گیگابایت و رم ۸ گیگابایت - ویتنام',
    shortName: 'Galaxy S25 FE 256GB',
    brand: 'samsung',
    brandLabel: 'سامسونگ',
    filterGroup: 'samsung',
    priceTier: 'flagship',
    usageTags: ['camera', 'gaming'],
    image: IMAGES.xiaomi14tPro,
    originalPrice: 226403300,
    price: 217347200,
    discountPercent: 4,
    rating: 4.5,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'آبی تیره', hex: '#1D4ED8' },
      { name: 'گرافیتی', hex: '#334155' },
      { name: 'سفید صدفی', hex: '#F1F5F9' },
    ],
    specs: {
      display: '۶.۷ اینچ Dynamic AMOLED 2X 120Hz',
      processor: 'Exynos 2400e پرچم‌دار',
      camera: '۵۰ مگاپیکسل سه‌گانه با زوم اپتیکال ۳ برابر',
      battery: '۴۷۰۰ میلی‌آمپرساعت + شارژ بی‌سیم',
      os: 'One UI با Galaxy AI',
      sim: 'دو سیم‌کارت 5G (ویتنام)',
    },
  },
  {
    id: 'best-galaxy-a27',
    title: 'گوشی موبایل سامسونگ مدل Galaxy A27 دو سیم کارت ظرفیت ۱۲۸ گیگابایت و رم ۶ گیگابایت - ویتنام',
    shortName: 'Galaxy A27 128GB',
    brand: 'samsung',
    brandLabel: 'سامسونگ',
    filterGroup: 'samsung',
    priceTier: 'midrange',
    usageTags: ['battery', 'camera'],
    image: IMAGES.motorolaEdge,
    originalPrice: 107485200,
    price: 103185800,
    discountPercent: 4,
    rating: 4.2,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'سبز زیتونی', hex: '#4D7C0F' },
      { name: 'مشکی', hex: '#0F172A' },
    ],
    specs: {
      display: '۶.۷ اینچ Super AMOLED 120Hz',
      processor: 'Snapdragon 6 Gen 3',
      camera: '۵۰ مگاپیکسل OIS + ۸ مگاپیکسل اولتراواید',
      battery: '۵۰۰۰ میلی‌آمپرساعت',
      os: 'One UI 7 (اندروید ۱۵)',
      sim: 'دو سیم‌کارت 5G (ویتنام)',
    },
  },
  {
    id: 'best-galaxy-a37',
    title: 'گوشی موبایل سامسونگ مدل Galaxy A37 دو سیم کارت ظرفیت ۲۵۶ گیگابایت و رم ۸ گیگابایت - ویتنام',
    shortName: 'Galaxy A37 256GB',
    brand: 'samsung',
    brandLabel: 'سامسونگ',
    filterGroup: 'samsung',
    priceTier: 'flagship',
    usageTags: ['camera', 'gaming'],
    image: IMAGES.honor200Pro,
    originalPrice: 145615300,
    price: 139790700,
    discountPercent: 4,
    rating: 4.5,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'یاسی', hex: '#A78BFA' },
      { name: 'سرمه‌ای', hex: '#1E3A8A' },
      { name: 'مشکی', hex: '#18181B' },
    ],
    specs: {
      display: '۶.۷ اینچ Super AMOLED 120Hz',
      processor: 'Snapdragon 6 Gen 3',
      camera: '۵۰ مگاپیکسل OIS + ۸ مگاپیکسل اولتراواید + ۵ ماکرو',
      battery: '۵۰۰۰ میلی‌آمپرساعت + شارژ ۴۵ وات',
      os: 'One UI 7 (اندروید ۱۵)',
      sim: 'دو سیم‌کارت 5G (ویتنام)',
    },
  },
  {
    id: 'best-iphone-16-pro-max',
    title: 'گوشی موبایل اپل مدل iPhone 16 Pro Max ZAA دو سیم‌کارت ظرفیت ۲۵۶ گیگابایت و رم ۸ گیگابایت',
    shortName: 'iPhone 16 Pro Max 256GB',
    brand: 'apple',
    brandLabel: 'اپل',
    filterGroup: 'apple',
    priceTier: 'flagship',
    usageTags: ['camera', 'gaming'],
    image: IMAGES.iphone16Pro,
    originalPrice: 412000000,
    price: 394500000,
    discountPercent: 4,
    rating: 4.9,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'تیتانیوم صحرایی', hex: '#C29B7B' },
      { name: 'تیتانیوم مشکی', hex: '#27272A' },
      { name: 'تیتانیوم طبیعی', hex: '#A1A1AA' },
    ],
    specs: {
      display: '۶.۹ اینچ Super Retina XDR ProMotion 120Hz',
      processor: 'Apple A18 Pro (۳ نانومتری)',
      camera: '۴۸ مگاپیکسل Fusion + زوم ۵ برابر تله‌فوتو',
      battery: '۴۶۸۵ میلی‌آمپرساعت + شارژ MagSafe',
      os: 'iOS 18',
      sim: 'دو سیم‌کارت فیزیکی (ZAA)',
    },
  },
  {
    id: 'best-xiaomi-14t-pro',
    title: 'گوشی موبایل شیائومی مدل 14T Pro دو سیم‌کارت ظرفیت ۵۱۲ گیگابایت و رم ۱۲ گیگابایت - لایکا',
    shortName: 'Xiaomi 14T Pro 512GB',
    brand: 'xiaomi',
    brandLabel: 'شیائومی',
    filterGroup: 'xiaomi',
    priceTier: 'flagship',
    usageTags: ['camera', 'gaming'],
    image: IMAGES.xiaomi14tPro,
    originalPrice: 249000000,
    price: 231800000,
    discountPercent: 7,
    rating: 4.7,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'تیتانیوم مشکی', hex: '#1F2937' },
      { name: 'تیتانیوم خاکستری', hex: '#94A3B8' },
    ],
    specs: {
      display: '۶.۶۷ اینچ AMOLED 144Hz با روشنایی ۴۰۰۰ نیت',
      processor: 'Dimensity 9300+',
      camera: '۵۰ مگاپیکسل لنز لایکا + ۵۰ مگاپیکسل تله‌فوتو',
      battery: '۵۰۰۰ میلی‌آمپرساعت + شارژ فوق‌سریع ۱۲۰ وات',
      os: 'HyperOS',
      sim: 'دو سیم‌کارت 5G',
    },
  },
  {
    id: 'best-honor-200-pro',
    title: 'گوشی موبایل آنر مدل Honor 200 Pro دو سیم‌کارت ظرفیت ۵۱۲ گیگابایت و رم ۱۲ گیگابایت',
    shortName: 'Honor 200 Pro 512GB',
    brand: 'honor',
    brandLabel: 'آنر',
    filterGroup: 'other',
    priceTier: 'flagship',
    usageTags: ['camera', 'battery'],
    image: IMAGES.honor200Pro,
    originalPrice: 182500000,
    price: 169900000,
    discountPercent: 7,
    rating: 4.6,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'سبز اقیانوسی', hex: '#0F766E' },
      { name: 'مشکی مخملی', hex: '#18181B' },
    ],
    specs: {
      display: '۶.۷۸ اینچ OLED خمیده 120Hz',
      processor: 'Snapdragon 8s Gen 3',
      camera: '۵۰ مگاپیکسل پرتره Harcourt + تله‌فوتو ۲.۵ برابر',
      battery: '۵۲۰۰ میلی‌آمپرساعت سیلیکون-کربن + ۱۰۰ وات',
      os: 'MagicOS 8',
      sim: 'دو سیم‌کارت 5G',
    },
  },
  {
    id: 'best-motorola-edge-50',
    title: 'گوشی موبایل موتورولا مدل Edge 50 Pro دو سیم‌کارت ظرفیت ۵۱۲ گیگابایت و رم ۱۲ گیگابایت',
    shortName: 'Motorola Edge 50 Pro',
    brand: 'motorola',
    brandLabel: 'موتورولا',
    filterGroup: 'other',
    priceTier: 'midrange',
    usageTags: ['camera', 'battery'],
    image: IMAGES.motorolaEdge,
    originalPrice: 129000000,
    price: 118500000,
    discountPercent: 8,
    rating: 4.5,
    deliveryBadge: 'سریع امروز',
    warranty: '۱۸ ماه گارانتی معتبر شرکتی',
    registry: 'کد رجیستری رسمی همتا',
    colors: [
      { name: 'بنفش پنتون', hex: '#7E22CE' },
      { name: 'مشکی چرمی', hex: '#27272A' },
    ],
    specs: {
      display: '۶.۷ اینچ pOLED 144Hz Pantone Validated',
      processor: 'Snapdragon 7 Gen 3',
      camera: '۵۰ مگاپیکسل f/1.4 + تله‌فوتو ۱۰ مگاپیکسل',
      battery: '۴۵۰۰ میلی‌آمپرساعت + شارژ ۱۲۵ وات',
      os: 'اندروید خالص Hello UI',
      sim: 'دو سیم‌کارت 5G',
    },
  },
];

export const ALL_PRODUCTS: Product[] = [...BESTSELLER_PRODUCTS, ...AMAZING_OFFERS];

export const POPULAR_SEARCHES = [
  { query: 'iPhone 16 Pro Max', label: 'گوشی موبایل اپل مدل iPhone 16 Pro Max', brand: 'اپل' },
  { query: 'Galaxy', label: 'گوشی موبایل سامسونگ سری Galaxy', brand: 'سامسونگ' },
  { query: 'Xiaomi 14T Pro', label: 'گوشی موبایل شیائومی 14T Pro', brand: 'شیائومی' },
  { query: 'Poco X8 Pro', label: 'گوشی موبایل شیائومی مدل Poco X8 Pro', brand: 'پوکو' },
];

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    product: BESTSELLER_PRODUCTS[0],
    quantity: 1,
    selectedColor: BESTSELLER_PRODUCTS[0].colors[0].name,
  },
  {
    product: AMAZING_OFFERS[1],
    quantity: 1,
    selectedColor: AMAZING_OFFERS[1].colors[0].name,
  },
  {
    product: BESTSELLER_PRODUCTS[4],
    quantity: 1,
    selectedColor: BESTSELLER_PRODUCTS[4].colors[0].name,
  },
];

export const SERVICE_PAGES: Record<string, { title: string; subtitle: string; body: string[] }> = {
  shipping: {
    title: 'شرایط ارسال و تحویل فوری',
    subtitle: 'ارسال سریع ۳ ساعته در تهران و پست بیمه‌شده به سراسر کشور',
    body: [
      'سفارش‌های ثبت‌شده در شهر تهران پیش از ساعت ۱۷، همان روز در بازه زمانی ۳ ساعته توسط پیک اختصاصی امیر موبایل تحویل داده می‌شوند.',
      'برای سفارش‌های بالای ۵ میلیون تومان، هزینه ارسال در سراسر ایران کاملاً رایگان است و تمامی مرسولات با بیمه کامل ارزش واقعی کالا ارسال می‌گردند.',
      'ارسال به سایر شهرهای ایران از طریق پست پیشتاز ویژه و تیپاکس ظرف ۲۴ تا ۴۸ ساعت کاری انجام می‌شود.',
    ],
  },
  warranty: {
    title: 'رویه بازگشت کالا و گارانتی ۱۸ ماهه',
    subtitle: 'تضمین اصالت، پلمپ کارخانه و ۷ روز مهلت تست فنی',
    body: [
      'تمامی گوشی‌های موبایل عرضه‌شده در امیر موبایل دارای ۱۸ ماه گارانتی معتبر شرکتی و کد رجیستری قانونی سامانه همتا هستند.',
      'در صورت وجود هرگونه مغایرت فنی یا ظاهری، تا ۷ روز پس از تحویل کالا امکان تعویض بی‌قید و شرط یا عودت کامل وجه برای مشتریان عزیز فراهم است.',
    ],
  },
  tracking: {
    title: 'پیگیری سفارشات امیر موبایل',
    subtitle: 'استعلام وضعیت لحظه‌ای پردازش و ارسال مرسوله',
    body: [
      'بلافاصله پس از ثبت سفارش، پیامک حاوی کد رهگیری اختصاصی برای شماره موبایل شما ارسال می‌شود.',
      'همچنین می‌توانید در بخش حساب کاربری یا با تماس با واحد پشتیبانی ۰۲۱-۸۸۰۰۴۴۰۰ در ساعات ۹ الی ۲۱ از وضعیت لحظه‌ای ارسال مطلع شوید.',
    ],
  },
  privacy: {
    title: 'حریم خصوصی و قوانین فروشگاه',
    subtitle: 'حفظ اطلاعات مشتریان و شفافیت کامل در خرید آنلاین',
    body: [
      'اطلاعات هویتی و نشانی مشتریان صرفاً جهت صدور فاکتور رسمی، فعال‌سازی رجیستری همتا به نام خریدار و ارسال مرسوله استفاده می‌شود.',
      'قیمت‌های درج‌شده در سایت به‌روز بوده و فاقد هرگونه هزینه پنهان مالیاتی یا کارمزد اضافه در مرحله پرداخت هستند.',
    ],
  },
};

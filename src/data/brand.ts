import { BranchInfo, GalleryItem } from '../types';

export const BRAND = {
  name: { en: 'Lavender Restaurants', ar: 'مطاعم لافندر' },
  shortName: { en: 'LAVENDER', ar: 'لافندر' },
  tagline: {
    en: 'Eat More Of What Makes You Happy.',
    ar: 'استمتع بالمزيد مما يسعدك.',
  },
  officialWebsite: 'https://lavender-restaurants.com/',
  foundedYear: 2016,
  foundedLocation: { en: 'Ghazala Bay, North Coast, Egypt', ar: 'خليج غزالة، الساحل الشمالي، مصر' },
  mountainViewYear: 2022,
  primaryPhone: '+20 10 294 76926',
  primaryPhoneRaw: '+201029476926',
  officialHours: {
    en: 'Daily: 08:30 AM – 12:00 AM',
    ar: 'يومياً: ٠٨:٣٠ صباحاً – ١٢:٠٠ منتصف الليل',
  },
  socialLinks: {
    instagram: 'https://lavender-restaurants.com/',
    facebook: '',
  },
};

export const BRANCHES: Record<'zamalek' | 'mountain-view', BranchInfo> = {
  zamalek: {
    id: 'zamalek',
    name: { en: 'Lavender Zamalek', ar: 'لافندر الزمالك' },
    shortName: { en: 'Zamalek', ar: 'الزمالك' },
    address: {
      en: '9 El Gabalaya Street, B-South, Zamalek, Cairo, Egypt',
      ar: '٩ شارع الجبلاية، الزمالك، القاهرة، مصر',
    },
    phone: '+20 10 294 76926',
    whatsappPhone: '201029476926',
    hours: {
      en: 'Monday – Sunday: 08:30 AM – 12:00 AM',
      ar: 'الإثنين – الأحد: ٠٨:٣٠ صباحاً – ١٢:٠٠ منتصف الليل',
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=9+El+Gabalaya+Street+Zamalek+Cairo+Egypt',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9+El+Gabalaya+Street+Zamalek+Cairo+Egypt',
    embedMapUrl: 'https://www.google.com/maps?q=9+El+Gabalaya+Street+Zamalek+Cairo+Egypt&output=embed',
    tagline: {
      en: 'Nile-Side Serenity in the Heart of Cairo',
      ar: 'سحر الضيافة على ضفاف النيل في قلب الزمالك',
    },
    description: {
      en: 'Set at 9 El Gabalaya Street in B-South Zamalek, our Nile-side destination brings together unhurried Cairo mornings, warm hospitality, curated international flavors, and bespoke evening celebrations.',
      ar: 'يقع فرع الزمالك في ٩ شارع الجبلاية ليقدم تجربة ضيافة راقية بإطلالة ساحرة، تجمع بين الإفطار الصباحي الهادئ وأطباق الغداء والعشاء وتنظيم المناسبات الخاصة.',
    },
    features: [
      { en: 'Nile-Side Dining Experience', ar: 'تجربة طعام بإطلالة نيلية' },
      { en: 'Signature Morning & Oriental Breakfast', ar: 'إفطار صباحي وشرقي مميز' },
      { en: 'Dedicated Celebration & Floral Setups', ar: 'تجهيزات احتفالات خاصة وتنسيقات زهور' },
      { en: 'Warm, Attentive Table Hospitality', ar: 'ضيافة دافئة وخدمة استثنائية' },
    ],
    heroImageKey: 'zamalekHero',
    cardImageKey: 'zamalekDining',
    galleryImageKeys: ['zamalekHero', 'zamalekDining', 'zamalekBreakfast'],
  },
  'mountain-view': {
    id: 'mountain-view',
    name: { en: 'Lavender Mountain View', ar: 'لافندر ماونتن فيو' },
    shortName: { en: 'Mountain View', ar: 'ماونتن فيو' },
    address: {
      en: 'Mountain View, New Cairo, Egypt',
      ar: 'ماونتن فيو، القاهرة الجديدة، مصر',
    },
    phone: '+20 10 294 76926',
    whatsappPhone: '201029476926',
    hours: {
      en: 'Monday – Sunday: 08:30 AM – 12:00 AM',
      ar: 'الإثنين – الأحد: ٠٨:٣٠ صباحاً – ١٢:٠٠ منتصف الليل',
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mountain+View+New+Cairo+Egypt',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Mountain+View+New+Cairo+Egypt',
    embedMapUrl: 'https://www.google.com/maps?q=Mountain+View+New+Cairo+Egypt&output=embed',
    tagline: {
      en: 'Lush Greenery & Sunlit Elegance in New Cairo',
      ar: 'إطلالة خضراء وأجواء راقية في القاهرة الجديدة',
    },
    description: {
      en: 'Opened in 2022 as Lavender’s first Cairo expansion, our Mountain View branch in New Cairo pairs tranquil poolside greenery with international dining, sunlit brunches, and intimate evening gatherings.',
      ar: 'افتتح عام ٢٠٢٢ ليكون أول فروع لافندر في القاهرة الجديدة، حيث تلتقي المساحات الخضراء الهادئة بإطلالة المسبح مع المذاق العالمي والأمسيات الرومانسية.',
    },
    features: [
      { en: 'Opened in 2022 in New Cairo', ar: 'افتتح عام ٢٠٢٢ في القاهرة الجديدة' },
      { en: 'Poolside & Lush Greenery Views', ar: 'إطلالة خلابة على المساحات الخضراء والمسبح' },
      { en: 'Relaxed Morning Dates & Family Dining', ar: 'أجواء مثالية للصباح والتجمعات العائلية' },
      { en: 'Romantic Candlelight & Live Evenings', ar: 'أمسيات رومانسية على أضواء الشموع' },
    ],
    heroImageKey: 'mountainViewHero',
    cardImageKey: 'mountainViewPoolside',
    galleryImageKeys: ['mountainViewHero', 'mountainViewPoolside', 'mountainViewMorning'],
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    mediaKey: 'heroOfficial',
    category: 'interiors',
    title: { en: 'Lavender Dining Hall', ar: 'صالة الطعام الرئيسية في لافندر' },
    caption: { en: 'Refined table aesthetics and serene hospitality.', ar: 'تفاصيل ضيافة أنيقة وأجواء هادئة.' },
  },
  {
    id: 'gal-2',
    mediaKey: 'dishShrimpCurry',
    category: 'food',
    title: { en: 'Shrimp With Curry', ar: 'جمبري بالكاري' },
    caption: { en: 'Featured delicacy from the Lavender kitchen.', ar: 'من الأطباق المميزة في مطبخ لافندر.' },
  },
  {
    id: 'gal-3',
    mediaKey: 'dishChickenBbqPizza',
    category: 'food',
    title: { en: 'Chicken BBQ Pizza', ar: 'بيتزا دجاج باربكيو' },
    caption: { en: 'Featured signature pizza selection.', ar: 'من أشهر اختيارات البيتزا لدينا.' },
  },
  {
    id: 'gal-4',
    mediaKey: 'dishSalmonTeppanyaki',
    category: 'food',
    title: { en: 'Salmon Teppanyaki', ar: 'سلمون تيبانياكي' },
    caption: { en: 'Featured signature seafood delicacy.', ar: 'طبق سلمون تيبانياكي المميز.' },
  },
  {
    id: 'gal-5',
    mediaKey: 'zamalekHero',
    category: 'zamalek',
    title: { en: 'Zamalek — 9 El Gabalaya', ar: 'فرع الزمالك — ٩ شارع الجبلاية' },
    caption: { en: 'Nile-side atmosphere in Zamalek, Cairo.', ar: 'أجواء الضيافة الراقية في الزمالك.' },
  },
  {
    id: 'gal-6',
    mediaKey: 'zamalekBreakfast',
    category: 'zamalek',
    title: { en: 'Zamalek Morning Hospitality', ar: 'صباح الزمالك' },
    caption: { en: 'Sunrise dining and morning table setups.', ar: 'إطلالة صباحية وتجربة إفطار مميزة.' },
  },
  {
    id: 'gal-7',
    mediaKey: 'mountainViewHero',
    category: 'mountain-view',
    title: { en: 'Mountain View — New Cairo', ar: 'فرع ماونتن فيو — القاهرة الجديدة' },
    caption: { en: 'Our New Cairo sanctuary opened in 2022.', ar: 'أجواء فرع القاهرة الجديدة منذ عام ٢٠٢٢.' },
  },
  {
    id: 'gal-8',
    mediaKey: 'mountainViewMorning',
    category: 'mountain-view',
    title: { en: 'Mountain View Morning Lounge', ar: 'صباح ولاونج ماونتن فيو' },
    caption: { en: 'Lush views and open-air serenity.', ar: 'إطلالة هادئة وسط المساحات الخضراء.' },
  },
  {
    id: 'gal-9',
    mediaKey: 'drinksCocktail',
    category: 'drinks',
    title: { en: 'Crafted Beverages', ar: 'مشروبات لافندر الخاصة' },
    caption: { en: 'Refreshing blends served throughout the day.', ar: 'توليفات منعشة تقدم طوال اليوم.' },
  },
  {
    id: 'gal-10',
    mediaKey: 'celebrationCandlelight',
    category: 'celebrations',
    title: { en: 'Candlelight & Floral Moments', ar: 'ليالي الشموع وتنسيقات الزهور' },
    caption: { en: 'Bespoke celebrations for anniversaries and birthdays.', ar: 'تجهيزات خاصة لأعياد الميلاد والمناسبات الرومانسية.' },
  },
  {
    id: 'gal-11',
    mediaKey: 'liveEntertainment',
    category: 'atmosphere',
    title: { en: 'Live Musical Evenings', ar: 'أمسيات موسيقية حية' },
    caption: { en: 'Unforgettable nights paired with live entertainment.', ar: 'أمسيات لا تنسى مع عروض موسيقية راقية.' },
  },
  {
    id: 'gal-12',
    mediaKey: 'storyGhazala',
    category: 'atmosphere',
    title: { en: 'Ghazala Bay Heritage', ar: 'تراث خليج غزالة' },
    caption: { en: 'Where Lavender’s Mediterranean warmth began in 2016.', ar: 'حيث بدأت ضيافة لافندر عام ٢٠١٦.' },
  },
];

import { CustomerReview } from '../types';

export const REVIEW_SUMMARY = {
  googleRating: '4.7',
  googleTotalReviews: '2,252',
  googleSourceLabel: {
    en: 'Google Reviews · Lavender Restaurant & Lounge (Zamalek)',
    ar: 'تقييمات جوجل · مطعم ولاونج لافندر (الزمالك)',
  },
};

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Jumana Elbendary',
    text: 'مستر نبيه , المقابله رائعه , ومستر طارق الخدمه ممتازه , والفطار تحفه , والفيو جميل جدا',
    language: 'ar',
    source: 'lavender-restaurants.com',
    branch: 'zamalek',
  },
  {
    id: 'rev-2',
    author: 'Farah Mohamed',
    text: 'Mr Nabil was very friendly and helpful.',
    language: 'en',
    source: 'lavender-restaurants.com',
    branch: 'general',
  },
  {
    id: 'rev-3',
    author: 'Mohammad Alfares',
    text: 'Great food great service and Nabeeh was the best.',
    language: 'en',
    source: 'lavender-restaurants.com',
    branch: 'general',
  },
  {
    id: 'rev-4',
    author: 'mirham abdallah',
    text: 'الفطير حلو اوى اوى والفطار الاورينتال جميل والاسعار حلوه اوى وبشكر مستر نبيه جدا خدمه وحضور وابتسامه واستقبال روعه الفيو يجنن وعجبنى الجولف كار انها دخلتنا لغايه الريستوران بشكر كل الاصطاف وخصوص مستر نبيه ميرسي اوى اوى ليكم بجد',
    language: 'ar',
    source: 'lavender-restaurants.com',
    branch: 'general',
  },
  {
    id: 'rev-5',
    author: 'Ahmed Hassan',
    text: 'The service was exceptional and the food was delicious. I will definitely be coming back!',
    language: 'en',
    source: 'lavender-restaurants.com',
    branch: 'general',
  },
];

import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, Star } from 'lucide-react';
import { REVIEW_SUMMARY, VERIFIED_REVIEWS } from '../data/reviews';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';

export const ReviewsPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-16 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={t(UI_COPY.home.reviewsLabel)}
          title={t(UI_COPY.home.reviewsTitle)}
          subtitle={
            language === 'en'
              ? 'Only verified guest feedback and publicly listed ratings are featured below.'
              : 'نعرض هنا فقط آراء الضيوف الحقيقية والتقييمات الموثقة من المصادر الرسمية.'
          }
        />

        <div className="mt-10 max-w-md mx-auto rounded-2xl bg-white/10 border border-[#C6A66B]/40 p-6 text-center backdrop-blur-sm">
          <div className="flex items-center justify-center gap-1 text-[#C6A66B]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <p className="mt-2 font-display text-4xl font-semibold text-white tabular-nums">
            {REVIEW_SUMMARY.googleRating} <span className="text-lg text-[#B7A2D5]">/ 5</span>
          </p>
          <p className="mt-1 text-sm text-[#F8F5EF]/85 tabular-nums">
            {REVIEW_SUMMARY.googleTotalReviews}{' '}
            {language === 'en' ? 'Google Reviews' : 'تقييم على خرائط جوجل'}
          </p>
          <p className="mt-1 text-xs text-[#C6A66B]">{t(REVIEW_SUMMARY.googleSourceLabel)}</p>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {VERIFIED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl p-8 border border-[#392A46]/10 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-6 h-6 text-[#8F76B2]" />
                  <span className="text-[11px] uppercase tracking-wider text-[#392A46]/60">
                    {language === 'en' ? `Source · ${review.source}` : `المصدر · ${review.source}`}
                  </span>
                </div>
                <p
                  dir={review.language === 'ar' ? 'rtl' : 'ltr'}
                  className="text-base text-[#392A46] leading-relaxed"
                >
                  “{review.text}”
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#392A46]/10">
                <p className="font-display text-xl font-semibold text-[#392A46]">{review.author}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/reservations"
            className="inline-block px-8 py-4 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
          >
            {t(UI_COPY.home.reserveYourTable)}
          </Link>
        </div>
      </section>
    </div>
  );
};

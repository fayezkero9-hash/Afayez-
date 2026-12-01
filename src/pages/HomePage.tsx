import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Sparkles, Star, Utensils } from 'lucide-react';
import { BRAND, BRANCHES, GALLERY_ITEMS } from '../data/brand';
import { MENU_ITEMS } from '../data/menu';
import { REVIEW_SUMMARY, VERIFIED_REVIEWS } from '../data/reviews';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/common/Reveal';

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  const signatureDishes = MENU_ITEMS.filter((item) => item.isSignature);
  const previewGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#392A46]">
        <div className="absolute inset-0">
          <SafeImage mediaKey="heroOfficial" className="w-full h-full object-cover scale-105" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#251A30]/75 via-[#392A46]/60 to-[#251A30]/85" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 pb-12">
          <div className="inline-flex items-center gap-3 mb-6 text-xs tracking-[0.22em] uppercase text-[#F8F5EF]/90">
            <span>{t(BRAND.shortName)}</span>
            <span aria-hidden="true" className="text-[#C6A66B]">·</span>
            <span className="normal-case tracking-wider text-[#B7A2D5]">“{t(BRAND.tagline)}”</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F8F5EF] leading-[1.08] max-w-4xl mx-auto">
            {t(UI_COPY.home.heroHeadline)}
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#F8F5EF]/85 leading-relaxed">
            {t(UI_COPY.home.heroSub)}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/reservations"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C6A66B] text-[#392A46] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#F8F5EF] transition-all shadow-lg"
            >
              {t(UI_COPY.home.reserveYourTable)}
            </Link>
            <Link
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#F8F5EF]/60 text-[#F8F5EF] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#F8F5EF] hover:text-[#392A46] transition-all"
            >
              {t(UI_COPY.home.exploreMenu)}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section className="py-20 lg:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-editorial border border-[#C6A66B]/25">
              <SafeImage mediaKey="storyGhazala" />
              <div className="absolute bottom-5 start-5 bg-[#392A46]/90 backdrop-blur-sm text-[#F8F5EF] px-5 py-3 rounded-xl border border-[#C6A66B]/40">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                  {language === 'en' ? 'Est. 2016 · Ghazala Bay' : 'تأسست ٢٠١٦ · خليج غزالة'}
                </p>
                <p className="font-display text-lg">
                  {language === 'en' ? 'Innovation & Quality' : 'الابتكار والجودة'}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="start"
              eyebrow={t(UI_COPY.home.storyLabel)}
              title={t(UI_COPY.home.storyTitle)}
            />
            <p className="text-[#392A46]/80 text-base sm:text-lg leading-relaxed">
              {t(UI_COPY.home.storyText)}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#392A46]/10">
                <p className="font-display text-3xl text-[#392A46] tabular-nums">2016</p>
                <p className="text-xs text-[#392A46]/70 mt-1">
                  {language === 'en' ? 'Ghazala Bay, North Coast' : 'خليج غزالة، الساحل الشمالي'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#392A46]/10">
                <p className="font-display text-3xl text-[#392A46] tabular-nums">2022</p>
                <p className="text-xs text-[#392A46]/70 mt-1">
                  {language === 'en' ? 'Mountain View, New Cairo' : 'ماونتن فيو، القاهرة الجديدة'}
                </p>
              </div>
            </div>
            <Link
              to="/our-story"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#392A46] hover:text-[#9B7B46] pt-2"
            >
              <span>{t(UI_COPY.home.readFullStory)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. THE LAVENDER EXPERIENCE */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.experienceLabel)}
            title={t(UI_COPY.home.experienceTitle)}
          />
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {[
              {
                key: 'dining',
                media: 'experienceDining',
                icon: Utensils,
                data: UI_COPY.home.pillars.dining,
              },
              {
                key: 'atmosphere',
                media: 'experienceAtmosphere',
                icon: Sparkles,
                data: UI_COPY.home.pillars.atmosphere,
              },
              {
                key: 'celebrations',
                media: 'experienceCelebrations',
                icon: Calendar,
                data: UI_COPY.home.pillars.celebrations,
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.key} delayMs={idx * 100}>
                  <div className="group rounded-2xl overflow-hidden bg-[#F8F5EF] border border-[#392A46]/10 h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden">
                      <SafeImage
                        mediaKey={pillar.media}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7 flex-1 flex flex-col">
                      <div className="w-10 h-10 rounded-full bg-[#B7A2D5]/25 flex items-center justify-center text-[#392A46] mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#392A46]">
                        {t(pillar.data.title)}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#392A46]/75 leading-relaxed">
                        {t(pillar.data.desc)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE DISHES */}
      <section className="py-20 lg:py-28 bg-[#392A46] text-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow={t(UI_COPY.home.signaturesLabel)}
            title={t(UI_COPY.home.signaturesTitle)}
            subtitle={t(UI_COPY.home.signaturesNote)}
          />
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {signatureDishes.map((dish, idx) => (
              <Reveal key={dish.id} delayMs={idx * 100}>
                <div className="group rounded-2xl overflow-hidden bg-[#463456] border border-[#C6A66B]/30 shadow-editorial">
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      mediaKey={dish.imageKey}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                      {language === 'en' ? 'Featured Delicacy' : 'طبق مميز'}
                    </span>
                    <h3 className="mt-2 font-display text-2xl text-white">{t(dish.name)}</h3>
                    <p className="mt-2 text-xs text-[#B7A2D5]">
                      {language === 'en'
                        ? 'Available at Zamalek & Mountain View'
                        : 'متوفر في فرعي الزمالك وماونتن فيو'}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C6A66B] text-[#392A46] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#F8F5EF] transition-colors"
            >
              <span>{t(UI_COPY.home.exploreMenu)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. OUR LOCATIONS */}
      <section className="py-20 lg:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.locationsLabel)}
            title={t(UI_COPY.home.locationsTitle)}
          />
          <div className="mt-14 grid lg:grid-cols-2 gap-8">
            {[BRANCHES.zamalek, BRANCHES['mountain-view']].map((branch, idx) => (
              <Reveal key={branch.id} delayMs={idx * 100}>
                <div className="bg-white rounded-2xl overflow-hidden border border-[#392A46]/10 shadow-editorial flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden">
                    <SafeImage mediaKey={branch.cardImageKey} />
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#9B7B46]">
                        {t(branch.tagline)}
                      </p>
                      <h3 className="mt-2 font-display text-3xl text-[#392A46] font-semibold">
                        {t(branch.name)}
                      </h3>
                      <p className="mt-3 flex items-start gap-2 text-sm text-[#392A46]/70">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#8F76B2]" />
                        <span>{t(branch.address)}</span>
                      </p>
                      <p className="mt-4 text-sm text-[#392A46]/80 leading-relaxed">
                        {t(branch.description)}
                      </p>
                    </div>
                    <div className="mt-7 pt-5 border-t border-[#392A46]/10 flex flex-wrap gap-3">
                      <Link
                        to={`/branches/${branch.id}`}
                        className="px-5 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
                      >
                        {t(UI_COPY.home.exploreBranch)}
                      </Link>
                      <a
                        href={branch.directionsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 hover:border-[#C6A66B] transition-colors"
                      >
                        {t(UI_COPY.home.directions)}
                      </a>
                      <Link
                        to={`/reservations?branch=${branch.id}`}
                        className="px-5 py-2.5 rounded-full bg-[#B7A2D5]/25 text-[#392A46] text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 hover:bg-[#B7A2D5]/45 transition-colors"
                      >
                        {t(UI_COPY.nav.reservations)}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPECIAL MOMENTS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              align="start"
              eyebrow={t(UI_COPY.home.specialMomentsLabel)}
              title={t(UI_COPY.home.specialMomentsTitle)}
            />
            <p className="text-[#392A46]/80 leading-relaxed text-base sm:text-lg">
              {t(UI_COPY.home.specialMomentsDesc)}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-[#392A46]/75">
              {[
                { en: 'Birthdays', ar: 'أعياد الميلاد' },
                { en: 'Anniversaries', ar: 'ذكرى الزواج' },
                { en: 'Floral Setups', ar: 'تنسيقات الزهور' },
                { en: 'Candlelight', ar: 'إضاءة الشموع' },
                { en: 'Live Music', ar: 'الموسيقى الحية' },
              ].map((tag, i) => (
                <React.Fragment key={tag.en}>
                  {i > 0 && <span aria-hidden="true" className="text-[#C6A66B]">·</span>}
                  <span>{t(tag)}</span>
                </React.Fragment>
              ))}
            </div>
            <Link
              to="/special-moments"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#392A46] text-[#F8F5EF] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
            >
              <span>{t(UI_COPY.home.planCelebration)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </Reveal>
          <Reveal delayMs={120} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
              <SafeImage mediaKey="celebrationCandlelight" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-card mt-8">
              <SafeImage mediaKey="liveEntertainment" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.galleryLabel)}
            title={t(UI_COPY.home.galleryTitle)}
          />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card"
              >
                <SafeImage
                  mediaKey={item.mediaKey}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#392A46]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs sm:text-sm font-medium text-white">
                    {t(item.title)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#392A46] hover:text-[#9B7B46]"
            >
              <span>{t(UI_COPY.home.viewGallery)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. AUTHENTIC REVIEWS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.reviewsLabel)}
            title={t(UI_COPY.home.reviewsTitle)}
            subtitle={`${REVIEW_SUMMARY.googleRating} / 5 ★ · ${REVIEW_SUMMARY.googleTotalReviews} ${
              language === 'en' ? 'verified Google reviews' : 'تقييم موثق على جوجل'
            }`}
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {VERIFIED_REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="p-7 rounded-2xl bg-[#F8F5EF] border border-[#392A46]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#9B7B46] mb-4">
                    <Star className="w-4 h-4 fill-current text-[#C6A66B]" />
                    <span className="text-xs uppercase tracking-wider text-[#392A46]/65">
                      {rev.source}
                    </span>
                  </div>
                  <p
                    dir={rev.language === 'ar' ? 'rtl' : 'ltr'}
                    className="text-sm sm:text-base text-[#392A46] leading-relaxed"
                  >
                    “{rev.text}”
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#392A46]/10 font-display text-lg font-semibold text-[#392A46]">
                  — {rev.author}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#392A46] hover:text-[#9B7B46]"
            >
              <span>{t(UI_COPY.home.viewAllReviews)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. RESERVATION CTA */}
      <section className="py-20 bg-[#392A46] text-center px-4">
        <div className="max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A66B]">
            {t(BRAND.shortName)}
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#F8F5EF] font-semibold">
            {t(UI_COPY.home.ctaTitle)}
          </h2>
          <p className="mt-4 text-[#F8F5EF]/80 text-base sm:text-lg">
            {t(UI_COPY.home.ctaSub)}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/reservations"
              className="px-8 py-4 rounded-full bg-[#C6A66B] text-[#392A46] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#F8F5EF] transition-colors"
            >
              {t(UI_COPY.home.reserveYourTable)}
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full border border-white/30 text-[#F8F5EF] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:border-[#C6A66B] transition-colors"
            >
              {t(UI_COPY.nav.contact)}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

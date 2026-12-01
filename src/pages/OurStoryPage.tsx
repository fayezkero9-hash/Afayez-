import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/common/Reveal';

export const OurStoryPage: React.FC = () => {
  const { language, t } = useLanguage();

  const timeline = [
    {
      year: '2016',
      location: { en: 'Ghazala Bay, North Coast', ar: 'خليج غزالة، الساحل الشمالي' },
      title: { en: 'Where Lavender Began', ar: 'بداية الحكاية على شاطئ غزالة' },
      desc: {
        en: 'Lavender was established in 2016 at Ghazala Bay, North Coast. Initially conceived as a beach lounge and restaurant, it quickly earned a stellar reputation for exquisite cuisine and a serene, welcoming coastal atmosphere.',
        ar: 'تأسست مطاعم لافندر عام ٢٠١٦ في خليج غزالة بالساحل الشمالي كوجهة شاطئية ومطعم يقدم أطباقاً فاخرة في أجواء هادئة ومميزة.',
      },
      mediaKey: 'storyGhazala',
    },
    {
      year: '2022',
      location: { en: 'Mountain View, New Cairo', ar: 'ماونتن فيو، القاهرة الجديدة' },
      title: { en: 'Expansion to Cairo', ar: 'التوسع إلى القاهرة الجديدة' },
      desc: {
        en: 'Driven by our commitment to creating memorable moments for our guests, Lavender expanded to Cairo with the opening of our Mountain View branch in New Cairo in 2022.',
        ar: 'انطلاقاً من شغفنا بصناعة لحظات لا تُنسى لضيوفنا، توسعنا إلى القاهرة بافتتاح فرع ماونتن فيو بالقاهرة الجديدة عام ٢٠٢٢.',
      },
      mediaKey: 'mountainViewHero',
    },
    {
      year: language === 'en' ? 'Present' : 'اليوم',
      location: { en: 'Zamalek & New Cairo', ar: 'الزمالك والقاهرة الجديدة' },
      title: { en: 'Dining as a Journey', ar: 'الضيافة كرحلة متكاملة' },
      desc: {
        en: 'Today, across Zamalek and Mountain View, Lavender continues to craft refined breakfasts, international dishes, and bespoke romantic and family celebrations—guided by Innovation and Quality.',
        ar: 'اليوم، في فرعي الزمالك وماونتن فيو، تواصل لافندر تقديم أرقى تجارب الإفطار والغداء والعشاء وتنظيم الاحتفالات الخاصة برؤية تقوم على الابتكار والجودة.',
      },
      mediaKey: 'zamalekHero',
    },
  ];

  return (
    <div className="pt-20 bg-[#F8F5EF]">
      <section className="py-20 bg-[#392A46] text-[#F8F5EF] px-4">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading
            light
            eyebrow={language === 'en' ? 'Since 2016' : 'منذ عام ٢٠١٦'}
            title={language === 'en' ? 'Our Delicious Story' : 'قصتنا مع الضيافة والمذاق'}
            subtitle={`“${t(BRAND.tagline)}”`}
          />
        </div>
      </section>

      <section className="py-16 bg-white border-b border-[#392A46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Sparkles,
              title: { en: 'Innovation', ar: 'الابتكار' },
              desc: { en: 'Innovation is our core value.', ar: 'الابتكار هو قيمتنا الأساسية.' },
            },
            {
              icon: Award,
              title: { en: 'Quality', ar: 'الجودة' },
              desc: { en: 'Quality is our promise.', ar: 'الجودة هي وعدنا الدائم.' },
            },
            {
              icon: HeartHandshake,
              title: { en: 'Hospitality', ar: 'الضيافة' },
              desc: { en: 'Warm service that makes every guest feel at home.', ar: 'استقبال دافئ وخدمة ترحيبية استثنائية.' },
            },
            {
              icon: Compass,
              title: { en: 'Memorable Moments', ar: 'لحظات لا تُنسى' },
              desc: { en: 'Dining crafted around celebration and connection.', ar: 'تجارب طعام مصممة للاحتفالات والذكريات.' },
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title.en} className="p-6 rounded-2xl bg-[#F8F5EF] border border-[#392A46]/10">
                <Icon className="w-6 h-6 text-[#9B7B46] mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#392A46]">{t(item.title)}</h3>
                <p className="mt-2 text-sm text-[#392A46]/75">{t(item.desc)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {timeline.map((step, idx) => (
          <Reveal key={step.year}>
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-editorial border border-[#C6A66B]/25">
                  <SafeImage mediaKey={step.mediaKey} />
                </div>
              </div>
              <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="inline-flex items-center gap-3">
                  <span className="font-display text-4xl font-semibold text-[#9B7B46] tabular-nums">
                    {step.year}
                  </span>
                  <span className="h-[1px] w-8 bg-[#392A46]/25" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#392A46]/70">
                    {t(step.location)}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-[#392A46] font-semibold">
                  {t(step.title)}
                </h3>
                <p className="text-[#392A46]/80 leading-relaxed">{t(step.desc)}</p>
              </div>
            </div>
          </Reveal>
        ))}

        <div className="pt-8 text-center flex flex-wrap justify-center gap-4">
          <Link
            to="/branches"
            className="px-7 py-3.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
          >
            {language === 'en' ? 'Visit Our Branches' : 'تعرّف على فروعنا'}
          </Link>
          <Link
            to="/reservations"
            className="px-7 py-3.5 rounded-full border border-[#392A46]/30 text-[#392A46] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:border-[#C6A66B] transition-colors"
          >
            {language === 'en' ? 'Book Your Table' : 'احجز طاولتك'}
          </Link>
        </div>
      </section>
    </div>
  );
};

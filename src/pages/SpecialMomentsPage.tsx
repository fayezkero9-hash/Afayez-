import React, { useState } from 'react';
import { CalendarHeart, CheckCircle2, Flame, Flower2, Music, Sparkles } from 'lucide-react';
import { BRANCHES } from '../data/brand';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';

export const SpecialMomentsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    branch: 'zamalek',
    occasion: 'Birthday',
    date: '',
    guests: '2',
    arrangement: 'Floral & Candlelight Setup',
    details: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim() || !form.date) {
      setError(
        language === 'en'
          ? 'Please complete your name, phone number, and preferred date.'
          : 'يرجى إدخال الاسم ورقم الهاتف والتاريخ المفضل.'
      );
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const experiences = [
    {
      icon: Sparkles,
      title: { en: 'Birthdays & Milestones', ar: 'أعياد الميلاد والمناسبات السعيدة' },
      desc: {
        en: 'Curated group or intimate tables arranged for joyful birthday gatherings.',
        ar: 'تجهيز طاولات مميزة للاحتفالات العائلية وأعياد الميلاد.',
      },
      media: 'experienceCelebrations',
    },
    {
      icon: CalendarHeart,
      title: { en: 'Anniversaries & Romantic Setups', ar: 'ذكرى الزواج والأجواء الرومانسية' },
      desc: {
        en: 'Tailored romantic date experiences designed for unforgettable evenings.',
        ar: 'تجهيزات رومانسية مصممة خصيصاً لأمسيات لا تُنسى.',
      },
      media: 'celebrationCandlelight',
    },
    {
      icon: Flower2,
      title: { en: 'Floral Arrangements & Candlelight', ar: 'تنسيقات الزهور وضوء الشموع' },
      desc: {
        en: 'Delicate floral styling paired with warm candlelight ambiance.',
        ar: 'لمسات زهور راقية مع إضاءة شموع دافئة وساحرة.',
      },
      media: 'experienceAtmosphere',
    },
    {
      icon: Music,
      title: { en: 'Live Musical Experiences', ar: 'أمسيات موسيقية حية' },
      desc: {
        en: 'Enchanting live entertainment nights elevating your celebration.',
        ar: 'عروض موسيقية حية تضفي أجواءً فنية راقية على مناسبتك.',
      },
      media: 'liveEntertainment',
    },
  ];

  return (
    <div className="pt-20 bg-[#F8F5EF]">
      <section className="py-20 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={language === 'en' ? 'Bespoke Celebrations' : 'احتفالات مصممة لكم'}
          title={language === 'en' ? 'Special Moments at Lavender' : 'لحظات خاصة في لافندر'}
          subtitle={
            language === 'en'
              ? 'From floral and candlelight table styling to birthdays, anniversaries, and live musical evenings.'
              : 'من تنسيقات الزهور والشموع إلى أعياد الميلاد وذكرى الزواج والأمسيات الموسيقية الحية.'
          }
        />
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {experiences.map((exp) => {
          const Icon = exp.icon;
          return (
            <div
              key={exp.title.en}
              className="bg-white rounded-2xl overflow-hidden border border-[#392A46]/10 shadow-card flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage mediaKey={exp.media} />
              </div>
              <div className="p-6 flex-1">
                <Icon className="w-5 h-5 text-[#9B7B46] mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#392A46]">{t(exp.title)}</h3>
                <p className="mt-2 text-sm text-[#392A46]/75 leading-relaxed">{t(exp.desc)}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="pb-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-editorial border border-[#C6A66B]/30">
          <div className="text-center mb-8">
            <Flame className="w-6 h-6 text-[#9B7B46] mx-auto mb-2" />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#392A46]">
              {language === 'en' ? 'Celebration Inquiry Form' : 'نموذج طلب تنظيم مناسبة'}
            </h2>
            <p className="mt-2 text-sm text-[#392A46]/70">
              {language === 'en'
                ? 'Share your celebration details and our hospitality coordinators will contact you to finalize arrangements.'
                : 'شاركنا تفاصيل مناسبتك وسيتواصل معك فريق الضيافة لتنسيق كافة الترتيبات.'}
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#F8F5EF] border border-[#A8B5A0] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#392A46] mx-auto" />
              <h3 className="font-display text-2xl font-semibold text-[#392A46]">
                {language === 'en' ? 'Celebration Inquiry Received' : 'تم استلام طلب المناسبة بنجاح'}
              </h3>
              <p className="text-sm text-[#392A46]/80">
                {language === 'en'
                  ? `Thank you, ${form.name}. Your inquiry for ${form.date} is pending confirmation by our ${BRANCHES[form.branch as 'zamalek' | 'mountain-view'].shortName.en} hospitality team.`
                  : `شكراً لك ${form.name}. تم استلام طلبك لتاريخ ${form.date} وهو قيد المراجعة والتأكيد من فريق فرع ${BRANCHES[form.branch as 'zamalek' | 'mountain-view'].shortName.ar}.`}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 px-6 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                {language === 'en' ? 'Submit Another Inquiry' : 'إرسال طلب آخر'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Full Name *' : 'الاسم الكامل *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Phone Number *' : 'رقم الهاتف *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Branch' : 'الفرع'}
                  </label>
                  <select
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  >
                    <option value="zamalek">{t(BRANCHES.zamalek.name)}</option>
                    <option value="mountain-view">{t(BRANCHES['mountain-view'].name)}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Occasion' : 'نوع المناسبة'}
                  </label>
                  <select
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  >
                    <option value="Birthday">{language === 'en' ? 'Birthday' : 'عيد ميلاد'}</option>
                    <option value="Anniversary">{language === 'en' ? 'Anniversary' : 'ذكرى زواج'}</option>
                    <option value="Romantic Date">{language === 'en' ? 'Romantic Setup' : 'أمسية رومانسية'}</option>
                    <option value="Private Gathering">{language === 'en' ? 'Personalized Celebration' : 'احتفال خاص'}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Preferred Date *' : 'التاريخ المفضل *'}
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Number of Guests' : 'عدد الضيوف'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Arrangement Preferences' : 'تفضيلات التجهيز'}
                  </label>
                  <select
                    value={form.arrangement}
                    onChange={(e) => setForm({ ...form, arrangement: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  >
                    <option value="Floral & Candlelight Setup">
                      {language === 'en' ? 'Floral & Candlelight Setup' : 'تنسيق زهور وشموع'}
                    </option>
                    <option value="Floral Table Centerpiece">
                      {language === 'en' ? 'Floral Table Centerpiece' : 'تنسيق زهور للطاولة'}
                    </option>
                    <option value="Live Music Evening Preference">
                      {language === 'en' ? 'Live Musical Evening' : 'أمسية مع موسيقى حية'}
                    </option>
                    <option value="Custom Personalized Theme">
                      {language === 'en' ? 'Personalized Theme' : 'تجهيز مخصص'}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                  {language === 'en' ? 'Additional Details' : 'تفاصيل إضافية'}
                </label>
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder={
                    language === 'en'
                      ? 'Preferred seating, floral colors, cake notes, or timing requests...'
                      : 'تفضيلات الجلوس، ألوان الزهور، أو أي ملاحظات إضافية...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors disabled:opacity-60"
              >
                {submitting
                  ? language === 'en'
                    ? 'Sending Inquiry...'
                    : 'جارٍ إرسال الطلب...'
                  : language === 'en'
                    ? 'Submit Celebration Inquiry'
                    : 'إرسال طلب المناسبة'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

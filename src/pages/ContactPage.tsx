import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRAND, BRANCHES } from '../data/brand';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';

export const ContactPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', emailOrPhone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.emailOrPhone.trim() || !form.message.trim()) return;
    setSent(true);
  };

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-16 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={t(UI_COPY.nav.contact)}
          title={language === 'en' ? 'Connect With Lavender' : 'تواصل مع مطاعم لافندر'}
          subtitle={
            language === 'en'
              ? 'Reach our Zamalek or Mountain View hospitality teams directly by phone, WhatsApp, or message.'
              : 'تواصل مع فريق الضيافة في الزمالك وماونتن فيو عبر الهاتف أو واتساب أو نموذج التواصل.'
          }
        />
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-[#392A46]/10 shadow-card space-y-5">
            <h2 className="font-display text-3xl text-[#392A46] font-semibold">
              {t(BRANCHES.zamalek.name)}
            </h2>
            <p className="flex items-start gap-3 text-sm text-[#392A46]/80">
              <MapPin className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
              <span>{t(BRANCHES.zamalek.address)}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-[#392A46]/80">
              <Phone className="w-5 h-5 text-[#9B7B46] shrink-0" />
              <a href={`tel:${BRAND.primaryPhoneRaw}`} dir="ltr" className="font-medium tabular-nums hover:text-[#9B7B46]">
                {BRAND.primaryPhone}
              </a>
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${BRAND.primaryPhoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.common.callNow)}</span>
              </a>
              <a
                href={`https://wa.me/${BRANCHES.zamalek.whatsappPhone}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A8B5A0]/30 text-[#392A46] text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.common.whatsapp)}</span>
              </a>
              <a
                href={BRANCHES.zamalek.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.home.directions)}</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#392A46]/10 shadow-card space-y-5">
            <h2 className="font-display text-3xl text-[#392A46] font-semibold">
              {t(BRANCHES['mountain-view'].name)}
            </h2>
            <p className="flex items-start gap-3 text-sm text-[#392A46]/80">
              <MapPin className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
              <span>{t(BRANCHES['mountain-view'].address)}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRANCHES['mountain-view'].googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.common.openMaps)}</span>
              </a>
              <a
                href={BRANCHES['mountain-view'].directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.home.directions)}</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#392A46]/10 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9B7B46]">
                {language === 'en' ? 'Official Website' : 'الموقع الرسمي'}
              </p>
              <a
                href={BRAND.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-[#392A46] hover:text-[#9B7B46]"
              >
                https://lavender-restaurants.com/
              </a>
            </div>
            <ExternalLink className="w-4 h-4 text-[#9B7B46]" />
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 shadow-editorial border border-[#C6A66B]/30">
          <h2 className="font-display text-3xl text-[#392A46] font-semibold mb-2">
            {language === 'en' ? 'Send a Message' : 'أرسل رسالة'}
          </h2>
          <p className="text-sm text-[#392A46]/70 mb-6">
            {language === 'en'
              ? 'Questions about dining, private events, or feedback? Write to our team.'
              : 'لأي استفسار عن الحجوزات أو المناسبات أو المقترحات، يسعدنا تواصلك.'}
          </p>

          {sent ? (
            <div className="p-8 rounded-2xl bg-[#F8F5EF] border border-[#A8B5A0] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#392A46] mx-auto" />
              <h3 className="font-display text-2xl font-semibold text-[#392A46]">
                {language === 'en' ? 'Message Received' : 'تم استلام رسالتك'}
              </h3>
              <p className="text-sm text-[#392A46]/80">
                {language === 'en'
                  ? 'Thank you for reaching out. Our team will respond shortly.'
                  : 'شكراً لتواصلك معنا، وسيرد عليك فريقنا في أقرب وقت.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ name: '', emailOrPhone: '', message: '' });
                }}
                className="px-6 py-2 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                {language === 'en' ? 'Send Another' : 'رسالة جديدة'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                  {language === 'en' ? 'Your Name *' : 'الاسم *'}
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
                  {language === 'en' ? 'Phone or Email *' : 'رقم الهاتف أو البريد الإلكتروني *'}
                </label>
                <input
                  type="text"
                  required
                  value={form.emailOrPhone}
                  onChange={(e) => setForm({ ...form, emailOrPhone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                  {language === 'en' ? 'Message *' : 'الرسالة *'}
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
              >
                {t(UI_COPY.common.submit)}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

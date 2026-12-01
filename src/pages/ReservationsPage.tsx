import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Info, Phone } from 'lucide-react';
import { BRAND, BRANCHES } from '../data/brand';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from '../components/common/SectionHeading';

export const ReservationsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    branch: 'zamalek',
    date: '',
    time: '19:30',
    guests: '2',
    occasion: 'None',
    requests: '',
  });

  useEffect(() => {
    const b = searchParams.get('branch');
    if (b === 'zamalek' || b === 'mountain-view') {
      setForm((prev) => ({ ...prev, branch: b }));
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      setError(
        language === 'en'
          ? 'Please fill in your name, phone number, date, and preferred time.'
          : 'يرجى استكمال الاسم ورقم الهاتف والتاريخ والوقت المطلوب.'
      );
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-16 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={t(UI_COPY.nav.reservations)}
          title={t(UI_COPY.home.ctaTitle)}
          subtitle={
            language === 'en'
              ? 'Submit a table reservation request for Zamalek or Mountain View, New Cairo.'
              : 'أرسل طلب حجز طاولة في فرع الزمالك أو فرع ماونتن فيو بالقاهرة الجديدة.'
          }
        />
      </section>

      <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-editorial border border-[#C6A66B]/30">
          {submitted ? (
            <div className="p-8 rounded-2xl bg-[#F8F5EF] border border-[#A8B5A0] text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#392A46] mx-auto" />
              <h2 className="font-display text-3xl font-semibold text-[#392A46]">
                {language === 'en' ? 'Reservation Request Received' : 'تم استلام طلب الحجز'}
              </h2>
              <p className="text-sm text-[#392A46]/80 max-w-lg mx-auto leading-relaxed">
                {language === 'en'
                  ? `Thank you, ${form.name}. Your request for ${form.guests} guests on ${form.date} at ${form.time} (${BRANCHES[form.branch as 'zamalek' | 'mountain-view'].name.en}) has been logged and is pending confirmation from our reception team.`
                  : `شكراً لك ${form.name}. تم تسجيل طلب الحجز لعدد ${form.guests} ضيوف بتاريخ ${form.date} الساعة ${form.time} (${BRANCHES[form.branch as 'zamalek' | 'mountain-view'].name.ar})، وسيتم التواصل معكم من فريق الاستقبال للتأكيد.`}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={`tel:${BRAND.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span dir="ltr" className="tabular-nums">{BRAND.primaryPhone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#392A46]/25 text-xs uppercase tracking-wider text-[#392A46] whitespace-nowrap shrink-0"
                >
                  {language === 'en' ? 'New Request' : 'طلب جديد'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-xl bg-[#F8F5EF] p-4 flex items-start gap-3 text-xs text-[#392A46]/80 border border-[#392A46]/10">
                <Info className="w-4 h-4 text-[#9B7B46] shrink-0 mt-0.5" />
                <span>
                  {language === 'en'
                    ? 'Reservations submitted online are requests and become confirmed once verified by our branch reception team by phone or WhatsApp.'
                    : 'الطلبات المرسلة عبر الموقع تُعد طلبات حجز مبدئية وتُؤكد عند تواصل فريق الاستقبال معكم.'}
                </span>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Guest Name *' : 'الاسم *'}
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
                    {language === 'en' ? 'Branch *' : 'الفرع *'}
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
                    {language === 'en' ? 'Date *' : 'التاريخ *'}
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Time *' : 'الوقت *'}
                  </label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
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
                    max={40}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                    {language === 'en' ? 'Occasion' : 'المناسبة'}
                  </label>
                  <select
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  >
                    <option value="None">{language === 'en' ? 'Casual Dining' : 'غداء / عشاء'}</option>
                    <option value="Breakfast">{language === 'en' ? 'Morning Breakfast' : 'إفطار صباحي'}</option>
                    <option value="Birthday">{language === 'en' ? 'Birthday' : 'عيد ميلاد'}</option>
                    <option value="Anniversary">{language === 'en' ? 'Anniversary' : 'ذكرى زواج'}</option>
                    <option value="Romantic Date">{language === 'en' ? 'Romantic Setup' : 'أمسية رومانسية'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#392A46] mb-2">
                  {language === 'en' ? 'Special Requests' : 'طلبات خاصة'}
                </label>
                <textarea
                  rows={3}
                  value={form.requests}
                  onChange={(e) => setForm({ ...form, requests: e.target.value })}
                  placeholder={
                    language === 'en'
                      ? 'Outdoor seating, Nile-side preference, dietary notes...'
                      : 'تفضيل جلسة خارجية، ملاحظات غذائية، أو تجهيزات خاصة...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#392A46]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Calendar className="w-4 h-4" />
                <span>
                  {submitting
                    ? t(UI_COPY.common.submitting)
                    : language === 'en'
                      ? 'Request Table Reservation'
                      : 'إرسال طلب الحجز'}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

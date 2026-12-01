import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BRANCHES } from '../data/brand';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';

export const ZamalekBranchPage: React.FC = () => {
  const { language, t } = useLanguage();
  const branch = BRANCHES.zamalek;

  return (
    <div className="pt-20 bg-[#F8F5EF]">
      <section className="relative py-28 bg-[#392A46] text-[#F8F5EF] overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <SafeImage mediaKey={branch.heroImageKey} loading="eager" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#392A46] via-[#392A46]/70 to-[#392A46]/60" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <SectionHeading
            light
            eyebrow={t(branch.tagline)}
            title={t(branch.name)}
            subtitle={t(branch.address)}
          />
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/menu?branch=zamalek"
              className="px-7 py-3.5 rounded-full bg-[#C6A66B] text-[#392A46] text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-white transition-colors"
            >
              {language === 'en' ? 'View Zamalek Menu' : 'قائمة فرع الزمالك'}
            </Link>
            <Link
              to="/reservations?branch=zamalek"
              className="px-7 py-3.5 rounded-full border border-white/50 text-white text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap shrink-0 hover:bg-white hover:text-[#392A46] transition-colors"
            >
              {t(UI_COPY.home.reserveYourTable)}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#392A46]/10 shadow-card">
          <h2 className="font-display text-3xl text-[#392A46] font-semibold">
            {language === 'en' ? 'Nile-Side Hospitality in Zamalek' : 'ضيافة النيل في قلب الزمالك'}
          </h2>
          <p className="text-[#392A46]/80 leading-relaxed">{t(branch.description)}</p>

          <div className="space-y-4 pt-2 border-t border-[#392A46]/10 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#392A46]">{t(UI_COPY.common.address)}</p>
                <p className="text-[#392A46]/75">{t(branch.address)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#392A46]">{t(UI_COPY.common.phone)}</p>
                <a href="tel:+201029476926" dir="ltr" className="tabular-nums text-[#392A46]/80 hover:text-[#9B7B46]">
                  {branch.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#392A46]">{t(UI_COPY.common.hours)}</p>
                <p className="text-[#392A46]/75">{t(branch.hours)}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <a
              href="tel:+201029476926"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t(UI_COPY.common.callNow)}</span>
            </a>
            <a
              href={branch.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 hover:border-[#C6A66B]"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t(UI_COPY.home.directions)}</span>
            </a>
            <a
              href={branch.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 hover:border-[#C6A66B]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t(UI_COPY.common.openMaps)}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {branch.galleryImageKeys.slice(1).map((key) => (
              <div key={key} className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
                <SafeImage mediaKey={key} />
              </div>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#392A46]/15 shadow-card bg-white h-72">
            <iframe
              title="Lavender Zamalek Google Map"
              src={branch.embedMapUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

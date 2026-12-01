import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND, BRANCHES } from '../../data/brand';
import { UI_COPY } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import { LavenderMark } from '../common/LavenderMark';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-[#392A46] text-[#F8F5EF] border-t border-[#C6A66B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LavenderMark className="w-10 h-10 text-[#F8F5EF]" />
              <div>
                <h3 className="font-display text-2xl tracking-[0.16em] uppercase text-white">
                  LAVENDER
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B]">
                  {language === 'en' ? 'Restaurants Egypt · Since 2016' : 'مطاعم لافندر مصر · منذ ٢٠١٦'}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F8F5EF]/75 leading-relaxed">
              “{t(BRAND.tagline)}”
            </p>
            <p className="text-xs text-[#B7A2D5] leading-relaxed">
              {language === 'en'
                ? 'Mediterranean hospitality and refined dining experiences in Zamalek and Mountain View, New Cairo.'
                : 'ضيافة متوسطية وتجارب طعام راقية في الزمالك وماونتن فيو بالقاهرة الجديدة.'}
            </p>
            <a
              href={BRAND.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#C6A66B] hover:underline"
            >
              <span>lavender-restaurants.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-display text-lg text-[#C6A66B] mb-4">
              {language === 'en' ? 'Explore Lavender' : 'استكشف لافندر'}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8F5EF]/80">
              <li><Link to="/" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.home)}</Link></li>
              <li><Link to="/our-story" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.story)}</Link></li>
              <li><Link to="/menu" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.menu)}</Link></li>
              <li><Link to="/special-moments" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.specialMoments)}</Link></li>
              <li><Link to="/gallery" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.gallery)}</Link></li>
              <li><Link to="/reviews" className="hover:text-[#C6A66B] transition-colors">{t(UI_COPY.nav.reviews)}</Link></li>
            </ul>
          </div>

          {/* Branches Column */}
          <div>
            <h4 className="font-display text-lg text-[#C6A66B] mb-4">
              {t(UI_COPY.nav.branches)}
            </h4>
            <div className="space-y-4 text-sm text-[#F8F5EF]/80">
              <div>
                <Link to="/branches/zamalek" className="font-semibold text-white hover:text-[#C6A66B]">
                  {t(BRANCHES.zamalek.name)}
                </Link>
                <p className="mt-1 flex items-start gap-2 text-xs text-[#F8F5EF]/70">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B7A2D5]" />
                  <span>{t(BRANCHES.zamalek.address)}</span>
                </p>
              </div>
              <div>
                <Link to="/branches/mountain-view" className="font-semibold text-white hover:text-[#C6A66B]">
                  {t(BRANCHES['mountain-view'].name)}
                </Link>
                <p className="mt-1 flex items-start gap-2 text-xs text-[#F8F5EF]/70">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B7A2D5]" />
                  <span>{t(BRANCHES['mountain-view'].address)}</span>
                </p>
              </div>
              <Link
                to="/branches"
                className="inline-block text-xs uppercase tracking-wider text-[#C6A66B] hover:underline"
              >
                {language === 'en' ? 'Compare Branches →' : 'استعراض الفروع ←'}
              </Link>
            </div>
          </div>

          {/* Reservations & Contact Column */}
          <div>
            <h4 className="font-display text-lg text-[#C6A66B] mb-4">
              {t(UI_COPY.nav.contact)}
            </h4>
            <div className="space-y-3 text-sm text-[#F8F5EF]/80">
              <a
                href={`tel:${BRAND.primaryPhoneRaw}`}
                className="flex items-center gap-2 hover:text-[#C6A66B]"
              >
                <Phone className="w-4 h-4 text-[#B7A2D5]" />
                <span dir="ltr" className="tabular-nums">{BRAND.primaryPhone}</span>
              </a>
              <p className="flex items-start gap-2 text-xs text-[#F8F5EF]/75">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#B7A2D5]" />
                <span>{t(BRAND.officialHours)}</span>
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <Link
                  to="/reservations"
                  className="px-4 py-2 rounded-full bg-[#C6A66B] text-[#392A46] text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-[#B7A2D5] transition-colors"
                >
                  {t(UI_COPY.nav.reservations)}
                </Link>
                <Link
                  to="/contact"
                  className="px-4 py-2 rounded-full border border-white/25 text-xs uppercase tracking-wider whitespace-nowrap shrink-0 hover:border-[#C6A66B] transition-colors"
                >
                  {t(UI_COPY.nav.contact)}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5EF]/60">
          <p>
            © {new Date().getFullYear()} {t(BRAND.name)}.{' '}
            {language === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
          <p className="text-[#B7A2D5]/80">
            {language === 'en'
              ? 'Ghazala Bay (2016) · Mountain View (2022) · Zamalek'
              : 'خليج غزالة (٢٠١٦) · ماونتن فيو (٢٠٢٢) · الزمالك'}
          </p>
        </div>
      </div>
    </footer>
  );
};

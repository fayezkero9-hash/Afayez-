import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BRANCHES } from '../data/brand';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';

export const BranchesPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-20 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={t(UI_COPY.home.locationsLabel)}
          title={language === 'en' ? 'Our Cairo Destinations' : 'فروعنا في القاهرة'}
          subtitle={
            language === 'en'
              ? 'Each Lavender branch offers its own distinctive setting—from Nile-side heritage in Zamalek to lush poolside calm in Mountain View, New Cairo.'
              : 'يتمتع كل فرع من فروع لافندر بطابعه الخاص، من إطلالة النيل في الزمالك إلى المساحات الخضراء في ماونتن فيو بالقاهرة الجديدة.'
          }
        />
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        {[BRANCHES.zamalek, BRANCHES['mountain-view']].map((branch) => (
          <div
            key={branch.id}
            className="bg-white rounded-3xl overflow-hidden shadow-editorial border border-[#392A46]/10 flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <SafeImage mediaKey={branch.heroImageKey} />
            </div>
            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#9B7B46]">
                  {t(branch.tagline)}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#392A46]">
                  {t(branch.name)}
                </h2>
                <p className="text-sm sm:text-base text-[#392A46]/80 leading-relaxed">
                  {t(branch.description)}
                </p>

                <div className="space-y-2.5 pt-2 text-sm text-[#392A46]/80">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#8F76B2]" />
                    <span>{t(branch.address)}</span>
                  </p>
                  {branch.phone && (
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 shrink-0 text-[#8F76B2]" />
                      <a href={`tel:${branch.phone.replace(/\s+/g, '')}`} dir="ltr" className="tabular-nums hover:text-[#9B7B46]">
                        {branch.phone}
                      </a>
                    </p>
                  )}
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 shrink-0 text-[#8F76B2]" />
                    <span>{t(branch.hours)}</span>
                  </p>
                </div>

                <ul className="pt-3 grid sm:grid-cols-2 gap-2">
                  {branch.features.map((feat) => (
                    <li
                      key={feat.en}
                      className="text-xs px-3 py-2 rounded-lg bg-[#F8F5EF] text-[#392A46] border border-[#392A46]/10"
                    >
                      {t(feat)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#392A46]/10 flex flex-wrap gap-3">
                <Link
                  to={`/branches/${branch.id}`}
                  className="px-6 py-3 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider font-semibold whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
                >
                  {t(UI_COPY.home.exploreBranch)}
                </Link>
                <Link
                  to={`/menu?branch=${branch.id}`}
                  className="px-6 py-3 rounded-full border border-[#392A46]/25 text-[#392A46] text-xs uppercase tracking-wider font-semibold whitespace-nowrap shrink-0 hover:border-[#C6A66B] transition-colors"
                >
                  {t(UI_COPY.nav.menu)}
                </Link>
                <Link
                  to={`/reservations?branch=${branch.id}`}
                  className="px-6 py-3 rounded-full bg-[#B7A2D5]/25 text-[#392A46] text-xs uppercase tracking-wider font-semibold whitespace-nowrap shrink-0 hover:bg-[#B7A2D5]/45 transition-colors"
                >
                  {t(UI_COPY.nav.reservations)}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

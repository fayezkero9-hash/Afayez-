import React, { useMemo, useState } from 'react';
import { GalleryCategory } from '../types';
import { GALLERY_ITEMS } from '../data/brand';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { Lightbox } from '../components/common/Lightbox';

const CATEGORIES: { id: GalleryCategory; label: { en: string; ar: string } }[] = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: 'food', label: { en: 'Food', ar: 'الأطباق' } },
  { id: 'drinks', label: { en: 'Drinks', ar: 'المشروبات' } },
  { id: 'zamalek', label: { en: 'Zamalek', ar: 'الزمالك' } },
  { id: 'mountain-view', label: { en: 'Mountain View', ar: 'ماونتن فيو' } },
  { id: 'interiors', label: { en: 'Interiors', ar: 'التصميم الداخلي' } },
  { id: 'celebrations', label: { en: 'Celebrations', ar: 'الاحتفالات' } },
  { id: 'atmosphere', label: { en: 'Atmosphere', ar: 'الأجواء' } },
];

export const GalleryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => (filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter)),
    [filter]
  );

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-16 bg-[#392A46] text-[#F8F5EF] px-4">
        <SectionHeading
          light
          eyebrow={t(UI_COPY.nav.gallery)}
          title={language === 'en' ? 'Visual Stories of Lavender' : 'معرض صور لافندر'}
          subtitle={
            language === 'en'
              ? 'Explore our dishes, beverages, Zamalek and Mountain View interiors, celebrations, and evening ambiance.'
              : 'استعرض أجواء الزمالك وماونتن فيو والأطباق والمشروبات وتجهيزات الاحتفالات.'
          }
        />
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setFilter(cat.id);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === cat.id
                  ? 'bg-[#392A46] text-white'
                  : 'bg-white text-[#392A46] border border-[#392A46]/15 hover:border-[#C6A66B]'
              }`}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-start bg-white rounded-2xl overflow-hidden border border-[#392A46]/10 shadow-card focus:outline-none focus:ring-2 focus:ring-[#C6A66B]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  mediaKey={item.mediaKey}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-[#392A46]">{t(item.title)}</h3>
                <p className="mt-1 text-xs text-[#392A46]/70">{t(item.caption)}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
};

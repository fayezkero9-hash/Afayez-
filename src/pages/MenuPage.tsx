import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Info, Search } from 'lucide-react';
import { BranchId } from '../types';
import { BRANCHES } from '../data/brand';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { UI_COPY } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { useBranch } from '../context/BranchContext';
import { SafeImage } from '../components/common/SafeImage';
import { SectionHeading } from '../components/common/SectionHeading';

export const MenuPage: React.FC = () => {
  const { language, t } = useLanguage();
  const { selectedBranch, setSelectedBranch } = useBranch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramBranch = searchParams.get('branch');
    if (paramBranch === 'zamalek' || paramBranch === 'mountain-view') {
      setSelectedBranch(paramBranch);
    }
  }, [searchParams, setSelectedBranch]);

  const handleBranchSwitch = (branch: BranchId) => {
    setSelectedBranch(branch);
    setSearchParams({ branch });
  };

  const visibleCategories = useMemo(
    () => MENU_CATEGORIES.filter((cat) => cat.branches.includes(selectedBranch)),
    [selectedBranch]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleCategories.filter((cat) => {
      if (activeCategory !== 'all' && cat.id !== activeCategory) return false;
      if (!q) return true;
      const catMatch =
        cat.name.en.toLowerCase().includes(q) || cat.name.ar.toLowerCase().includes(q);
      const itemMatch = MENU_ITEMS.some(
        (item) =>
          item.categoryId === cat.id &&
          item.branches.includes(selectedBranch) &&
          (item.name.en.toLowerCase().includes(q) || item.name.ar.toLowerCase().includes(q))
      );
      return catMatch || itemMatch;
    });
  }, [visibleCategories, activeCategory, searchQuery, selectedBranch]);

  return (
    <div className="pt-20 bg-[#F8F5EF] min-h-screen">
      <section className="py-16 bg-[#392A46] text-[#F8F5EF] px-4">
        <div className="max-w-5xl mx-auto text-center">
          <SectionHeading
            light
            eyebrow={t(UI_COPY.nav.menu)}
            title={
              language === 'en'
                ? 'Culinary Craft & Seasonal Menus'
                : 'قائمة الطعام والمشروبات'
            }
            subtitle={
              language === 'en'
                ? 'Switch between Zamalek and Mountain View branches and explore our 27 curated menu categories.'
                : 'اختر الفرع وتصفح أقسام المأكولات والمشروبات في الزمالك وماونتن فيو.'
            }
          />

          <div className="mt-8 inline-flex p-1.5 rounded-full bg-white/10 border border-[#C6A66B]/30">
            {(['zamalek', 'mountain-view'] as BranchId[]).map((branchId) => (
              <button
                key={branchId}
                type="button"
                onClick={() => handleBranchSwitch(branchId)}
                className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold whitespace-nowrap shrink-0 transition-all ${
                  selectedBranch === branchId
                    ? 'bg-[#C6A66B] text-[#392A46] shadow'
                    : 'text-[#F8F5EF]/80 hover:text-white'
                }`}
              >
                {t(BRANCHES[branchId].shortName)} {language === 'en' ? 'Menu' : ''}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-[#392A46]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-[#392A46]/50 absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'en'
                    ? 'Search category or signature dish...'
                    : 'ابحث عن قسم أو طبق...'
                }
                className="w-full ps-10 pe-4 py-2 rounded-full bg-[#F8F5EF] border border-[#392A46]/15 text-sm text-[#392A46] focus:outline-none focus:border-[#C6A66B]"
              />
            </div>

            <p className="text-xs text-[#392A46]/65">
              {language === 'en' ? 'Viewing:' : 'العرض الحالي:'}{' '}
              <span className="font-semibold text-[#392A46]">
                {t(BRANCHES[selectedBranch].name)}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#392A46] text-white'
                  : 'bg-[#F8F5EF] text-[#392A46] hover:bg-[#B7A2D5]/25'
              }`}
            >
              {language === 'en' ? 'All Categories (27)' : 'جميع الأقسام (٢٧)'}
            </button>
            {visibleCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#392A46] text-white'
                    : 'bg-[#F8F5EF] text-[#392A46] hover:bg-[#B7A2D5]/25'
                }`}
              >
                {t(cat.name)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-2xl bg-white border border-[#C6A66B]/40 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[#392A46]/80">
          <Info className="w-5 h-5 text-[#9B7B46] shrink-0 mt-0.5" />
          <p>
            {language === 'en'
              ? 'To ensure complete accuracy, only verified signature dishes and verified branch listings display prices/descriptions here. All 27 menu categories are structured and editable in src/data/menu.ts so full seasonal branch items can be populated without placeholder fabrication.'
              : 'حرصاً على الدقة التامة، نعرض فقط الأطباق والأسعار الموثقة حالياً، مع تجهيز جميع الأقسام الـ ٢٧ بشكل منظم وقابل للتحديث الكامل عبر ملف بيانات القائمة دون إضافة أسعار غير موثقة.'}
          </p>
        </div>
      </div>

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {filteredCategories.map((category) => {
          const items = MENU_ITEMS.filter(
            (item) => item.categoryId === category.id && item.branches.includes(selectedBranch)
          );

          return (
            <div key={category.id} className="scroll-mt-48">
              <div className="flex items-center justify-between border-b border-[#392A46]/15 pb-3 mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#392A46]">
                  {t(category.name)}
                </h2>
                <span className="text-xs uppercase tracking-widest text-[#9B7B46]">
                  {t(BRANCHES[selectedBranch].shortName)}
                </span>
              </div>

              {items.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl overflow-hidden border border-[#392A46]/10 shadow-card flex flex-col"
                    >
                      <div className="aspect-[16/10] overflow-hidden relative">
                        <SafeImage mediaKey={item.imageKey} />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          {item.isSignature && (
                            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9B7B46] font-medium mb-1">
                              {language === 'en' ? 'Signature Selection' : 'طبق مميز'}
                            </p>
                          )}
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-2xl font-semibold text-[#392A46]">
                              {t(item.name)}
                            </h3>
                            {item.priceVerified && item.priceEgp !== undefined ? (
                              <span className="shrink-0 font-semibold text-sm text-[#9B7B46] tabular-nums">
                                {item.priceEgp} {t(UI_COPY.common.egp)}
                              </span>
                            ) : (
                              <span className="shrink-0 text-[11px] text-[#392A46]/65">
                                {t(UI_COPY.common.priceOnSite)}
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="mt-2.5 text-sm text-[#392A46]/75 leading-relaxed">
                              {t(item.description)}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#392A46]/10 flex items-center justify-between text-[11px] text-[#392A46]/60 gap-2">
                          <span>
                            {language === 'en' ? 'Branch:' : 'الفرع:'}{' '}
                            {item.branches.map((b) => t(BRANCHES[b].shortName)).join(' · ')}
                          </span>
                          {item.sourceNote && <span className="truncate">{item.sourceNote}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#B7A2D5] bg-white/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block text-[11px] uppercase tracking-widest text-[#9B7B46] font-semibold">
                      {t(UI_COPY.common.editableBadge)}
                    </span>
                    <p className="mt-1 text-sm text-[#392A46]/80">
                      {language === 'en'
                        ? `${category.name.en} selections for ${BRANCHES[selectedBranch].shortName.en} are served daily in-branch and ready for data population in src/data/menu.ts.`
                        : `تُقدم مختارات قسم ${category.name.ar} يومياً في فرع ${BRANCHES[selectedBranch].shortName.ar}، والقسم مهيأ لإضافة الأصناف والأسعار المعتمدة.`}
                    </p>
                  </div>
                  <Link
                    to={`/reservations?branch=${selectedBranch}`}
                    className="shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full bg-[#392A46] text-white text-xs uppercase tracking-wider font-medium hover:bg-[#C6A66B] hover:text-[#392A46] transition-colors"
                  >
                    {t(UI_COPY.nav.reservations)}
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
};

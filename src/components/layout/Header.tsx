import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/translations';
import { LavenderMark } from '../common/LavenderMark';

export const Header: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'branches' | 'experiences' | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHome;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
      solidHeader
        ? isActive
          ? 'text-[#9B7B46] underline underline-offset-8 decoration-[#C6A66B]'
          : 'text-[#392A46] hover:text-[#9B7B46]'
        : isActive
          ? 'text-[#C6A66B] underline underline-offset-8 decoration-[#C6A66B]'
          : 'text-[#F8F5EF]/95 hover:text-[#C6A66B]'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        solidHeader
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#392A46]/10 shadow-sm'
          : 'bg-gradient-to-b from-[#21172B]/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
        >
          <LavenderMark
            className={`w-7 h-7 transition-transform duration-200 group-hover:scale-105 ${
              solidHeader ? 'text-[#392A46]' : 'text-[#F8F5EF]'
            }`}
          />
          <span
            className={`font-display text-xl font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 ${
              solidHeader ? 'text-[#392A46]' : 'text-[#F8F5EF]'
            }`}
          >
            {language === 'en' ? 'LAVENDER' : 'لافندر'}
          </span>
        </Link>

        {/* Zone 2: Concise Single-line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/our-story" className={navLinkClass}>
            {t(UI_COPY.nav.story)}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('branches')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown((p) => (p === 'branches' ? null : 'branches'))}
              className={`inline-flex items-center gap-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                solidHeader ? 'text-[#392A46] hover:text-[#9B7B46]' : 'text-[#F8F5EF]/95 hover:text-[#C6A66B]'
              }`}
            >
              <span>{t(UI_COPY.nav.branches)}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'branches' && (
              <div className="absolute top-full start-0 pt-3 w-56">
                <div className="bg-white rounded-xl shadow-editorial border border-[#392A46]/10 py-2">
                  <Link
                    to="/branches"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {language === 'en' ? 'All Locations' : 'جميع الفروع'}
                  </Link>
                  <Link
                    to="/branches/zamalek"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {t(UI_COPY.nav.zamalek)}
                  </Link>
                  <Link
                    to="/branches/mountain-view"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {t(UI_COPY.nav.mountainView)}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/menu" className={navLinkClass}>
            {t(UI_COPY.nav.menu)}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('experiences')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown((p) => (p === 'experiences' ? null : 'experiences'))}
              className={`inline-flex items-center gap-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                solidHeader ? 'text-[#392A46] hover:text-[#9B7B46]' : 'text-[#F8F5EF]/95 hover:text-[#C6A66B]'
              }`}
            >
              <span>{t(UI_COPY.nav.experiences)}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'experiences' && (
              <div className="absolute top-full start-0 pt-3 w-56">
                <div className="bg-white rounded-xl shadow-editorial border border-[#392A46]/10 py-2">
                  <Link
                    to="/special-moments"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {t(UI_COPY.nav.specialMoments)}
                  </Link>
                  <Link
                    to="/gallery"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {t(UI_COPY.nav.gallery)}
                  </Link>
                  <Link
                    to="/reviews"
                    className="block px-4 py-2.5 text-sm text-[#392A46] hover:bg-[#F8F5EF] hover:text-[#9B7B46]"
                  >
                    {t(UI_COPY.nav.reviews)}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            {t(UI_COPY.nav.contact)}
          </NavLink>
        </nav>

        {/* Zone 3: Language Switch & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
              solidHeader
                ? 'border-[#392A46]/20 text-[#392A46] hover:border-[#C6A66B]'
                : 'border-white/30 text-[#F8F5EF] hover:border-[#C6A66B]'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <Link
            to="/reservations"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#392A46] text-[#F8F5EF] border border-[#C6A66B]/60 text-xs uppercase tracking-widest font-medium whitespace-nowrap shrink-0 hover:bg-[#C6A66B] hover:text-[#392A46] transition-all"
          >
            {t(UI_COPY.nav.reservations)}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 rounded-lg ${
              solidHeader ? 'text-[#392A46]' : 'text-[#F8F5EF]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#392A46]/10 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-6 py-6 flex flex-col gap-3">
            {[
              { to: '/', label: t(UI_COPY.nav.home) },
              { to: '/our-story', label: t(UI_COPY.nav.story) },
              { to: '/branches', label: t(UI_COPY.nav.branches) },
              { to: '/branches/zamalek', label: `— ${t(UI_COPY.nav.zamalek)}` },
              { to: '/branches/mountain-view', label: `— ${t(UI_COPY.nav.mountainView)}` },
              { to: '/menu', label: t(UI_COPY.nav.menu) },
              { to: '/special-moments', label: t(UI_COPY.nav.specialMoments) },
              { to: '/gallery', label: t(UI_COPY.nav.gallery) },
              { to: '/reviews', label: t(UI_COPY.nav.reviews) },
              { to: '/contact', label: t(UI_COPY.nav.contact) },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-2.5 text-base font-medium border-b border-[#392A46]/5 ${
                    isActive ? 'text-[#9B7B46]' : 'text-[#392A46]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/reservations"
              className="mt-3 w-full text-center py-3.5 rounded-full bg-[#392A46] text-[#F8F5EF] text-sm uppercase tracking-widest font-medium"
            >
              {t(UI_COPY.nav.reservations)}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
